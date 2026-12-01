(()=>{var eo="183",$i={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Qi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Eu=0,uc=1,wu=2;var ma=1,Go=2,cs=3,hs=0,cn=1,se=2,li=0,fa=1,dc=2,pc=3,mc=4,Au=5;var us=100,Ru=101,Cu=102,Pu=103,Iu=104,Lu=200,Du=201,Nu=202,Uu=203,Fu=204,Ou=205,Bu=206,zu=207,Gu=208,ku=209,Vu=210,Hu=211,Wu=212,Xu=213,ju=214,fc=0,gc=1,_c=2,ko=3,vc=4,yc=5,xc=6,Mc=7,qu=0,Yu=1,Zu=2,Zn=0,bc=1,Sc=2,Tc=3,ga=4,Ec=5,wc=6,Ac=7;var Rc=300,ds=301,vr=302,Vo=303,Ho=304,_a=306,Qe=1e3,ri=1001,no=1002,on=1003,Ju=1004;var va=1005;var Ye=1006,Wo=1007;var yr=1008;var Pn=1009,Cc=1010,Pc=1011,ps=1012,Xo=1013,Pi=1014,On=1015,ci=1016,jo=1017,qo=1018,ms=1020,Ic=35902,Lc=35899,Ku=1021,$u=1022,Jn=1023,tr=1026,xr=1027,Yo=1028,Zo=1029,fs=1030,Dc=1031;var Nc=1033,Jo=33776,Ko=33777,$o=33778,Qo=33779,Uc=35840,Fc=35841,Oc=35842,Bc=35843,zc=36196,Gc=37492,kc=37496,Vc=37488,Hc=37489,Wc=37490,Xc=37491,jc=37808,qc=37809,Yc=37810,Zc=37811,Jc=37812,Kc=37813,$c=37814,Qc=37815,th=37816,eh=37817,nh=37818,ih=37819,rh=37820,sh=37821,ah=36492,oh=36494,lh=36495,ch=36283,hh=36284,uh=36285,dh=36286;var Hs=2300,io=2301,to=2302,$l=2303,Ql=2400,tc=2401,ec=2402;var Qu=0,td=1,Ii="",Ae="srgb",pr="srgb-linear",Ws="linear",ce="srgb";var dr=7680;var ed=512,nd=513,id=514,tl=515,rd=516,sd=517,el=518,ad=519,nc=35044;var ph="300 es",wi=2e3,Zr=2001;function Mp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Xs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function od(){let i=Xs("canvas");return i.style.display="block",i}var Zh={},Jr=null;function mh(...i){let t="THREE."+i.shift();Jr?Jr("log",t,...i):console.log(t,...i)}function ld(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ft(...i){let t="THREE."+(i=ld(i)).shift();if(Jr)Jr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ut(...i){let t="THREE."+(i=ld(i)).shift();if(Jr)Jr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function js(...i){let t=i.join(" ");t in Zh||(Zh[t]=!0,Ft(...i))}function cd(i,t,e){return new Promise(function(n,r){setTimeout(function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}},e)})}var hd={[fc]:1,[_c]:6,[vc]:7,[ko]:5,[gc]:0,[xc]:2,[Mc]:4,[yc]:3},si=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n!==void 0&&n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let r=n[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Jh=1234567,qr=Math.PI/180,Kr=180/Math.PI;function Mr(){let i=4294967295*Math.random()|0,t=4294967295*Math.random()|0,e=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(rn[255&i]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]+"-"+rn[255&t]+rn[t>>8&255]+"-"+rn[t>>16&15|64]+rn[t>>24&255]+"-"+rn[63&e|128]+rn[e>>8&255]+"-"+rn[e>>16&255]+rn[e>>24&255]+rn[255&n]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function Kt(i,t,e){return Math.max(t,Math.min(e,i))}function ic(i,t){return(i%t+t)%t}function Gs(i,t,e){return(1-e)*i+e*t}function jr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function dn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(4294967295*i);case Uint16Array:return Math.round(65535*i);case Uint8Array:return Math.round(255*i);case Int32Array:return Math.round(2147483647*i);case Int16Array:return Math.round(32767*i);case Int8Array:return Math.round(127*i);default:throw new Error("Invalid component type.")}}var br={DEG2RAD:qr,RAD2DEG:Kr,generateUUID:Mr,clamp:Kt,euclideanModulo:ic,mapLinear:function(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)},inverseLerp:function(i,t,e){return i!==t?(e-i)/(t-i):0},lerp:Gs,damp:function(i,t,e,n){return Gs(i,t,1-Math.exp(-e*n))},pingpong:function(i,t=1){return t-Math.abs(ic(i,2*t)-t)},smoothstep:function(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t))*i*(3-2*i)},smootherstep:function(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t))*i*i*(i*(6*i-15)+10)},randInt:function(i,t){return i+Math.floor(Math.random()*(t-i+1))},randFloat:function(i,t){return i+Math.random()*(t-i)},randFloatSpread:function(i){return i*(.5-Math.random())},seededRandom:function(i){i!==void 0&&(Jh=i);let t=Jh+=1831565813;return t=Math.imul(t^t>>>15,1|t),t^=t+Math.imul(t^t>>>7,61|t),((t^t>>>14)>>>0)/4294967296},degToRad:function(i){return i*qr},radToDeg:function(i){return i*Kr},isPowerOfTwo:function(i){return!(i&i-1)&&i!==0},ceilPowerOfTwo:function(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))},floorPowerOfTwo:function(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))},setQuaternionFromProperEuler:function(i,t,e,n,r){let s=Math.cos,a=Math.sin,o=s(e/2),l=a(e/2),c=s((t+n)/2),h=a((t+n)/2),u=s((t-n)/2),d=a((t-n)/2),m=s((n-t)/2),g=a((n-t)/2);switch(r){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*m,o*c);break;case"YXY":i.set(l*m,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*m,o*h,o*c);break;default:Ft("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}},normalize:dn,denormalize:jr},mt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*r+t.x,this.y=s*r+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ze=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,a,o){let l=n[r+0],c=n[r+1],h=n[r+2],u=n[r+3],d=s[a+0],m=s[a+1],g=s[a+2],p=s[a+3];if(u!==p||l!==d||c!==m||h!==g){let v=l*d+c*m+h*g+u*p;v<0&&(d=-d,m=-m,g=-g,p=-p,v=-v);let f=1-o;if(v<.9995){let _=Math.acos(v),x=Math.sin(_);f=Math.sin(f*_)/x,l=l*f+d*(o=Math.sin(o*_)/x),c=c*f+m*o,h=h*f+g*o,u=u*f+p*o}else{l=l*f+d*o,c=c*f+m*o,h=h*f+g*o,u=u*f+p*o;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],h=n[r+3],u=s[a],d=s[a+1],m=s[a+2],g=s[a+3];return t[e]=o*g+h*u+l*m-c*d,t[e+1]=l*g+h*d+c*u-o*m,t[e+2]=c*g+h*m+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(r/2),u=o(s/2),d=l(n/2),m=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*m*g,this._y=c*m*u-d*h*g,this._z=c*h*g+d*m*u,this._w=c*h*u-d*m*g;break;case"YXZ":this._x=d*h*u+c*m*g,this._y=c*m*u-d*h*g,this._z=c*h*g-d*m*u,this._w=c*h*u+d*m*g;break;case"ZXY":this._x=d*h*u-c*m*g,this._y=c*m*u+d*h*g,this._z=c*h*g+d*m*u,this._w=c*h*u-d*m*g;break;case"ZYX":this._x=d*h*u-c*m*g,this._y=c*m*u+d*h*g,this._z=c*h*g-d*m*u,this._w=c*h*u+d*m*g;break;case"YZX":this._x=d*h*u+c*m*g,this._y=c*m*u+d*h*g,this._z=c*h*g-d*m*u,this._w=c*h*u-d*m*g;break;case"XZY":this._x=d*h*u-c*m*g,this._y=c*m*u-d*h*g,this._z=c*h*g+d*m*u,this._w=c*h*u+d*m*g;break;default:Ft("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-l)*m,this._y=(s-c)*m,this._z=(a-r)*m}else if(n>o&&n>u){let m=2*Math.sqrt(1+n-o-u);this._w=(h-l)/m,this._x=.25*m,this._y=(r+a)/m,this._z=(s+c)/m}else if(o>u){let m=2*Math.sqrt(1+o-n-u);this._w=(s-c)/m,this._x=(r+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+u-n-o);this._w=(a-r)/m,this._x=(s+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-r*o,this._w=a*h-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,r=t._y,s=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Kh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Kh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*r-o*n),h=2*(o*e-s*r),u=2*(s*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=r+l*u+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return El.copy(this).projectOnVector(t),this.sub(El)}reflect(t){return this.sub(El.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,4*e)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,3*e)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=2*Math.random()-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},El=new N,Kh=new Ze,$t=class i{constructor(t,e,n,r,s,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c)}set(t,e,n,r,s,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=r,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],m=n[5],g=n[8],p=r[0],v=r[3],f=r[6],_=r[1],x=r[4],b=r[7],y=r[2],T=r[5],C=r[8];return s[0]=a*p+o*_+l*y,s[3]=a*v+o*x+l*T,s[6]=a*f+o*b+l*C,s[1]=c*p+h*_+u*y,s[4]=c*v+h*x+u*T,s[7]=c*f+h*b+u*C,s[2]=d*p+m*_+g*y,s[5]=d*v+m*x+g*T,s[8]=d*f+m*b+g*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*s*h+n*o*l+r*s*c-r*a*l}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*s,m=c*s-a*l,g=e*u+n*d+r*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let p=1/g;return t[0]=u*p,t[1]=(r*c-h*n)*p,t[2]=(o*n-r*a)*p,t[3]=d*p,t[4]=(h*e-r*l)*p,t[5]=(r*s-o*e)*p,t[6]=m*p,t[7]=(n*l-c*e)*p,t[8]=(a*e-n*s)*p,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-r*c,r*l,-r*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(wl.makeScale(t,e)),this}rotate(t){return this.premultiply(wl.makeRotation(-t)),this}translate(t,e){return this.premultiply(wl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},wl=new $t,$h=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qh=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bp(){let i={enabled:!0,workingColorSpace:pr,spaces:{},convert:function(r,s,a){return this.enabled!==!1&&s!==a&&s&&a&&(this.spaces[s].transfer===ce&&(r.r=Ei(r.r),r.g=Ei(r.g),r.b=Ei(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ce&&(r.r=Yr(r.r),r.g=Yr(r.g),r.b=Yr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?Ws:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return js("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return js("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[pr]:{primaries:t,whitePoint:n,transfer:Ws,toXYZ:$h,fromXYZ:Qh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ae},outputColorSpaceConfig:{drawingBufferColorSpace:Ae}},[Ae]:{primaries:t,whitePoint:n,transfer:ce,toXYZ:$h,fromXYZ:Qh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ae}}}),i}var ae=bp();function Ei(i){return i<.04045?.0773993808*i:Math.pow(.9478672986*i+.0521327014,2.4)}function Yr(i){return i<.0031308?12.92*i:1.055*Math.pow(i,.41666)-.055}var Nr,ro=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Nr===void 0&&(Nr=Xs("canvas")),Nr.width=t.width,Nr.height=t.height;let r=Nr.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=Nr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Xs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=255*Ei(s[a]/255);return n.putImageData(r,0,0),e}if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(255*Ei(e[n]/255)):e[n]=Ei(e[n]);return{data:e,width:t.width,height:t.height}}return Ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Sp=0,$r=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=Mr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Al(r[a].image)):s.push(Al(r[a]))}else s=Al(r);n.url=s}return e||(t.images[this.uuid]=n),n}};function Al(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ro.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ft("Texture: Unable to serialize Texture."),{})}var Tp=0,Rl=new N,pn=class i extends si{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=1001,r=1001,s=1006,a=1008,o=1023,l=1009,c=i.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=Mr(),this.name="",this.source=new $r(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Rl).x}get height(){return this.source.getSize(Rl).y}get depth(){return this.source.getSize(Rl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ft(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];r!==void 0?r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n:Ft(`Texture.setValues(): property '${e}' does not exist.`)}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Rc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qe:t.x=t.x-Math.floor(t.x);break;case ri:t.x=t.x<0?0:1;break;case no:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x)}if(t.y<0||t.y>1)switch(this.wrapT){case Qe:t.y=t.y-Math.floor(t.y);break;case ri:t.y=t.y<0?0:1;break;case no:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y)}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null,pn.DEFAULT_MAPPING=Rc,pn.DEFAULT_ANISOTROPY=1;var be=class i{constructor(t=0,e=0,n=0,r=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*r+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],m=l[5],g=l[9],p=l[2],v=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-p)<.01&&Math.abs(g-v)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+p)<.1&&Math.abs(g+v)<.1&&Math.abs(c+m+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(c+1)/2,b=(m+1)/2,y=(f+1)/2,T=(h+d)/4,C=(u+p)/4,U=(g+v)/4;return x>b&&x>y?x<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(x),r=T/n,s=C/n):b>y?b<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),n=T/r,s=U/r):y<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(y),n=C/s,r=U/s),this.set(n,r,s,e),this}let _=Math.sqrt((v-g)*(v-g)+(u-p)*(u-p)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(v-g)/_,this.y=(u-p)/_,this.z=(d-h)/_,this.w=Math.acos((c+m+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this.w=Kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this.w=Kt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},so=class extends si{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ye,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e),this.textures=[];let r={width:t,height:e,depth:n.depth},s=new pn(r),a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Ye,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new $r(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends so{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},qs=class extends pn{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=on,this.minFilter=on,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ao=class extends pn{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=on,this.minFilter=on,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qt=class i{constructor(t,e,n,r,s,a,o,l,c,h,u,d,m,g,p,v){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c,h,u,d,m,g,p,v)}set(t,e,n,r,s,a,o,l,c,h,u,d,m,g,p,v){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=r,f[1]=s,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=m,f[7]=g,f[11]=p,f[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinant()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinant()===0)return this.identity();let e=this.elements,n=t.elements,r=1/Ur.setFromMatrixColumn(t,0).length(),s=1/Ur.setFromMatrixColumn(t,1).length(),a=1/Ur.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let d=a*h,m=a*u,g=o*h,p=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=m+g*c,e[5]=d-p*c,e[9]=-o*l,e[2]=p-d*c,e[6]=g+m*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,m=l*u,g=c*h,p=c*u;e[0]=d+p*o,e[4]=g*o-m,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=m*o-g,e[6]=p+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,m=l*u,g=c*h,p=c*u;e[0]=d-p*o,e[4]=-a*u,e[8]=g+m*o,e[1]=m+g*o,e[5]=a*h,e[9]=p-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,m=a*u,g=o*h,p=o*u;e[0]=l*h,e[4]=g*c-m,e[8]=d*c+p,e[1]=l*u,e[5]=p*c+d,e[9]=m*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,m=a*c,g=o*l,p=o*c;e[0]=l*h,e[4]=p-d*u,e[8]=g*u+m,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=m*u+g,e[10]=d-p*u}else if(t.order==="XZY"){let d=a*l,m=a*c,g=o*l,p=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+p,e[5]=a*h,e[9]=m*u-g,e[2]=g*u-m,e[6]=o*h,e[10]=p*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ep,t,wp)}lookAt(t,e,n){let r=this.elements;return bn.subVectors(t,e),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Fi.crossVectors(n,bn),Fi.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Fi.crossVectors(n,bn)),Fi.normalize(),Aa.crossVectors(bn,Fi),r[0]=Fi.x,r[4]=Aa.x,r[8]=bn.x,r[1]=Fi.y,r[5]=Aa.y,r[9]=bn.y,r[2]=Fi.z,r[6]=Aa.z,r[10]=bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],m=n[13],g=n[2],p=n[6],v=n[10],f=n[14],_=n[3],x=n[7],b=n[11],y=n[15],T=r[0],C=r[4],U=r[8],w=r[12],G=r[1],F=r[5],P=r[9],R=r[13],O=r[2],J=r[6],V=r[10],E=r[14],X=r[3],nt=r[7],Q=r[11],H=r[15];return s[0]=a*T+o*G+l*O+c*X,s[4]=a*C+o*F+l*J+c*nt,s[8]=a*U+o*P+l*V+c*Q,s[12]=a*w+o*R+l*E+c*H,s[1]=h*T+u*G+d*O+m*X,s[5]=h*C+u*F+d*J+m*nt,s[9]=h*U+u*P+d*V+m*Q,s[13]=h*w+u*R+d*E+m*H,s[2]=g*T+p*G+v*O+f*X,s[6]=g*C+p*F+v*J+f*nt,s[10]=g*U+p*P+v*V+f*Q,s[14]=g*w+p*R+v*E+f*H,s[3]=_*T+x*G+b*O+y*X,s[7]=_*C+x*F+b*J+y*nt,s[11]=_*U+x*P+b*V+y*Q,s[15]=_*w+x*R+b*E+y*H,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],m=t[14],g=t[3],p=t[7],v=t[11],f=t[15],_=l*m-c*d,x=o*m-c*u,b=o*d-l*u,y=a*m-c*h,T=a*d-l*h,C=a*u-o*h;return e*(p*_-v*x+f*b)-n*(g*_-v*y+f*T)+r*(g*x-p*y+f*C)-s*(g*b-p*T+v*C)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],m=t[11],g=t[12],p=t[13],v=t[14],f=t[15],_=e*o-n*a,x=e*l-r*a,b=e*c-s*a,y=n*l-r*o,T=n*c-s*o,C=r*c-s*l,U=h*p-u*g,w=h*v-d*g,G=h*f-m*g,F=u*v-d*p,P=u*f-m*p,R=d*f-m*v,O=_*R-x*P+b*F+y*G-T*w+C*U;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let J=1/O;return t[0]=(o*R-l*P+c*F)*J,t[1]=(r*P-n*R-s*F)*J,t[2]=(p*C-v*T+f*y)*J,t[3]=(d*T-u*C-m*y)*J,t[4]=(l*G-a*R-c*w)*J,t[5]=(e*R-r*G+s*w)*J,t[6]=(v*b-g*C-f*x)*J,t[7]=(h*C-d*b+m*x)*J,t[8]=(a*P-o*G+c*U)*J,t[9]=(n*G-e*P-s*U)*J,t[10]=(g*T-p*b+f*_)*J,t[11]=(u*b-h*T-m*_)*J,t[12]=(o*w-a*F-l*U)*J,t[13]=(e*F-n*w+r*U)*J,t[14]=(p*x-g*y-v*_)*J,t[15]=(h*y-u*x+d*_)*J,this}scale(t){let e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+n,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,a){return this.set(1,n,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,u=o+o,d=s*c,m=s*h,g=s*u,p=a*h,v=a*u,f=o*u,_=l*c,x=l*h,b=l*u,y=n.x,T=n.y,C=n.z;return r[0]=(1-(p+f))*y,r[1]=(m+b)*y,r[2]=(g-x)*y,r[3]=0,r[4]=(m-b)*T,r[5]=(1-(d+f))*T,r[6]=(v+_)*T,r[7]=0,r[8]=(g+x)*C,r[9]=(v-_)*C,r[10]=(1-(d+p))*C,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let s=this.determinant();if(s===0)return n.set(1,1,1),e.identity(),this;let a=Ur.set(r[0],r[1],r[2]).length(),o=Ur.set(r[4],r[5],r[6]).length(),l=Ur.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Xn.copy(this);let c=1/a,h=1/o,u=1/l;return Xn.elements[0]*=c,Xn.elements[1]*=c,Xn.elements[2]*=c,Xn.elements[4]*=h,Xn.elements[5]*=h,Xn.elements[6]*=h,Xn.elements[8]*=u,Xn.elements[9]*=u,Xn.elements[10]*=u,e.setFromRotationMatrix(Xn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,r,s,a,o=2e3,l=!1){let c=this.elements,h=2*s/(e-t),u=2*s/(n-r),d=(e+t)/(e-t),m=(n+r)/(n-r),g,p;if(l)g=s/(a-s),p=a*s/(a-s);else if(o===wi)g=-(a+s)/(a-s),p=-2*a*s/(a-s);else{if(o!==Zr)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);g=-a/(a-s),p=-a*s/(a-s)}return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,r,s,a,o=2e3,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-r),d=-(e+t)/(e-t),m=-(n+r)/(n-r),g,p;if(l)g=1/(a-s),p=a/(a-s);else if(o===wi)g=-2/(a-s),p=-(a+s)/(a-s);else{if(o!==Zr)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);g=-1/(a-s),p=-s/(a-s)}return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=g,c[14]=p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ur=new N,Xn=new Qt,Ep=new N(0,0,0),wp=new N(1,1,1),Fi=new N,Aa=new N,bn=new N,tu=new Qt,eu=new Ze,_n=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],u=r[2],d=r[6],m=r[10];switch(e){case"XYZ":this._y=Math.asin(Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Kt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,m),this._y=0);break;default:Ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return tu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(tu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return eu.setFromEuler(this),this.setFromQuaternion(eu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_n.DEFAULT_ORDER="XYZ";var Qr=class{constructor(){this.mask=1}set(t){this.mask=1<<t>>>0}enable(t){this.mask|=1<<t}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t}disable(t){this.mask&=~(1<<t)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return!!(this.mask&1<<t)}},Ap=0,nu=new N,Fr=new Ze,yi=new Qt,Ra=new N,Ds=new N,Rp=new N,Cp=new Ze,iu=new N(1,0,0),ru=new N(0,1,0),su=new N(0,0,1),au={type:"added"},Pp={type:"removed"},Or={type:"childadded",child:null},Cl={type:"childremoved",child:null},Oe=class i extends si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=Mr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new _n,n=new Ze,r=new N(1,1,1);e._onChange(function(){n.setFromEuler(e,!1)}),n._onChange(function(){e.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Qt},normalMatrix:{value:new $t}}),this.matrix=new Qt,this.matrixWorld=new Qt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Fr.setFromAxisAngle(t,e),this.quaternion.multiply(Fr),this}rotateOnWorldAxis(t,e){return Fr.setFromAxisAngle(t,e),this.quaternion.premultiply(Fr),this}rotateX(t){return this.rotateOnAxis(iu,t)}rotateY(t){return this.rotateOnAxis(ru,t)}rotateZ(t){return this.rotateOnAxis(su,t)}translateOnAxis(t,e){return nu.copy(t).applyQuaternion(this.quaternion),this.position.add(nu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(iu,t)}translateY(t){return this.translateOnAxis(ru,t)}translateZ(t){return this.translateOnAxis(su,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ra.copy(t):Ra.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(Ds,Ra,this.up):yi.lookAt(Ra,Ds,this.up),this.quaternion.setFromRotationMatrix(yi),r&&(yi.extractRotation(r.matrixWorld),Fr.setFromRotationMatrix(yi),this.quaternion.premultiply(Fr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ut("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(au),Or.child=t,this.dispatchEvent(Or),Or.child=null):Ut("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Pp),Cl.child=t,this.dispatchEvent(Cl),Cl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),yi.multiply(t.parent.matrixWorld)),t.applyMatrix4(yi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(au),Or.child=t,this.dispatchEvent(Or),Or.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let s=this.children[n].getObjectByProperty(t,e);if(s!==void 0)return s}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,t,Rp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,Cp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,r=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*r,s[13]+=n-s[1]*e-s[5]*n-s[9]*r,s[14]+=r-s[2]*e-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),this.static!==!1&&(r.static=this.static),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));r.material=o}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),m=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),t.pivot!==null&&(this.pivot=t.pivot.clone()),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}};Oe.DEFAULT_UP=new N(0,1,0),Oe.DEFAULT_MATRIX_AUTO_UPDATE=!0,Oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ce=class extends Oe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ip={type:"move"},ts=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let p of t.hand.values()){let v=e.getJointPose(p,n),f=this._getHandJoint(c,p);v!==null&&(f.matrix.fromArray(v.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=v.radius),f.visible=v!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),m=.02,g=.005;c.inputState.pinching&&d>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ip)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ce;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ud={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oi={h:0,s:0,l:0},Ca={h:0,s:0,l:0};function Pl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+6*(t-i)*e:e<.5?t:e<2/3?i+6*(t-i)*(2/3-e):i}var Vt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ae){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(255&t)/255,ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=ae.workingColorSpace){if(t=ic(t,1),e=Kt(e,0,1),n=Kt(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=Pl(a,s,t+1/3),this.g=Pl(a,s,t),this.b=Pl(a,s,t-1/3)}return ae.colorSpaceToWorking(this,r),this}setStyle(t,e=Ae){function n(s){s!==void 0&&parseFloat(s)<1&&Ft("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Ft("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);Ft("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ae){let n=ud[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ft("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ei(t.r),this.g=Ei(t.g),this.b=Ei(t.b),this}copyLinearToSRGB(t){return this.r=Yr(t.r),this.g=Yr(t.g),this.b=Yr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ae){return ae.workingToColorSpace(sn.copy(this),t),65536*Math.round(Kt(255*sn.r,0,255))+256*Math.round(Kt(255*sn.g,0,255))+Math.round(Kt(255*sn.b,0,255))}getHexString(t=Ae){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.workingToColorSpace(sn.copy(this),e);let n=sn.r,r=sn.g,s=sn.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.workingToColorSpace(sn.copy(this),e),t.r=sn.r,t.g=sn.g,t.b=sn.b,t}getStyle(t=Ae){ae.workingToColorSpace(sn.copy(this),t);let e=sn.r,n=sn.g,r=sn.b;return t!==Ae?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*e)},${Math.round(255*n)},${Math.round(255*r)})`}offsetHSL(t,e,n){return this.getHSL(Oi),this.setHSL(Oi.h+t,Oi.s+e,Oi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Oi),t.getHSL(Ca);let n=Gs(Oi.h,Ca.h,e),r=Gs(Oi.s,Ca.s,e),s=Gs(Oi.l,Ca.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new Vt;Vt.NAMES=ud;var mr=class extends Oe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},jn=new N,xi=new N,Il=new N,Mi=new N,Br=new N,zr=new N,ou=new N,Ll=new N,Dl=new N,Nl=new N,Ul=new be,Fl=new be,Ol=new be,Ti=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),jn.subVectors(t,e),r.cross(jn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){jn.subVectors(r,e),xi.subVectors(n,e),Il.subVectors(t,e);let a=jn.dot(jn),o=jn.dot(xi),l=jn.dot(Il),c=xi.dot(xi),h=xi.dot(Il),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,m=(c*l-o*h)*d,g=(a*h-o*l)*d;return s.set(1-m-g,g,m)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,Mi)!==null&&Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(t,e,n,r,s,a,o,l){return this.getBarycoord(t,e,n,r,Mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Mi.x),l.addScaledVector(a,Mi.y),l.addScaledVector(o,Mi.z),l)}static getInterpolatedAttribute(t,e,n,r,s,a){return Ul.setScalar(0),Fl.setScalar(0),Ol.setScalar(0),Ul.fromBufferAttribute(t,e),Fl.fromBufferAttribute(t,n),Ol.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(Ul,s.x),a.addScaledVector(Fl,s.y),a.addScaledVector(Ol,s.z),a}static isFrontFacing(t,e,n,r){return jn.subVectors(n,e),xi.subVectors(t,e),jn.cross(xi).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return jn.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),.5*jn.cross(xi).length()}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,s=this.c,a,o;Br.subVectors(r,n),zr.subVectors(s,n),Ll.subVectors(t,n);let l=Br.dot(Ll),c=zr.dot(Ll);if(l<=0&&c<=0)return e.copy(n);Dl.subVectors(t,r);let h=Br.dot(Dl),u=zr.dot(Dl);if(h>=0&&u<=h)return e.copy(r);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Br,a);Nl.subVectors(t,s);let m=Br.dot(Nl),g=zr.dot(Nl);if(g>=0&&m<=g)return e.copy(s);let p=m*c-l*g;if(p<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(zr,o);let v=h*g-m*u;if(v<=0&&u-h>=0&&m-g>=0)return ou.subVectors(s,r),o=(u-h)/(u-h+(m-g)),e.copy(r).addScaledVector(ou,o);let f=1/(v+p+d);return a=p*f,o=d*f,e.copy(n).addScaledVector(Br,a).addScaledVector(zr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Be=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,qn):qn.fromBufferAttribute(s,a),qn.applyMatrix4(t.matrixWorld),this.expandByPoint(qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Pa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Pa.copy(n.boundingBox)),Pa.applyMatrix4(t.matrixWorld),this.union(Pa)}let r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,qn),qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ns),Ia.subVectors(this.max,Ns),Gr.subVectors(t.a,Ns),kr.subVectors(t.b,Ns),Vr.subVectors(t.c,Ns),Bi.subVectors(kr,Gr),zi.subVectors(Vr,kr),lr.subVectors(Gr,Vr);let e=[0,-Bi.z,Bi.y,0,-zi.z,zi.y,0,-lr.z,lr.y,Bi.z,0,-Bi.x,zi.z,0,-zi.x,lr.z,0,-lr.x,-Bi.y,Bi.x,0,-zi.y,zi.x,0,-lr.y,lr.x,0];return!!Bl(e,Gr,kr,Vr,Ia)&&(e=[1,0,0,0,1,0,0,0,1],!!Bl(e,Gr,kr,Vr,Ia)&&(La.crossVectors(Bi,zi),e=[La.x,La.y,La.z],Bl(e,Gr,kr,Vr,Ia)))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=.5*this.getSize(qn).length()),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()||(bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(bi)),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},bi=[new N,new N,new N,new N,new N,new N,new N,new N],qn=new N,Pa=new Be,Gr=new N,kr=new N,Vr=new N,Bi=new N,zi=new N,lr=new N,Ns=new N,Ia=new N,La=new N,cr=new N;function Bl(i,t,e,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){cr.fromArray(i,s);let o=r.x*Math.abs(cr.x)+r.y*Math.abs(cr.y)+r.z*Math.abs(cr.z),l=t.dot(cr),c=e.dot(cr),h=n.dot(cr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var h0=Lp();function Lp(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,r[l]=24,r[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,r[l]=13,r[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,r[l]=24,r[256|l]=24):(n[l]=31744,n[256|l]=64512,r[l]=13,r[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}var Fe=new N,Da=new mt,Dp=0,an=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=nc,this.updateRanges=[],this.gpuType=On,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Da.fromBufferAttribute(this,e),Da.applyMatrix3(t),this.setXY(e,Da.x,Da.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=jr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=dn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=jr(e,this.array)),e}setX(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=jr(e,this.array)),e}setY(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=jr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=jr(e,this.array)),e}setW(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=dn(e,this.array),n=dn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=dn(e,this.array),n=dn(n,this.array),r=dn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=dn(e,this.array),n=dn(n,this.array),r=dn(r,this.array),s=dn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==nc&&(t.usage=this.usage),t}};var Ys=class extends an{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Zs=class extends an{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Tt=class extends an{constructor(t,e,n){super(new Float32Array(t),e,n)}},Np=new Be,Us=new N,zl=new N,Un=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Np.setFromPoints(t).getCenter(n);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Us.subVectors(t,this.center);let e=Us.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=.5*(n-this.radius);this.center.addScaledVector(Us,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(zl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Us.copy(t.center).add(zl)),this.expandByPoint(Us.copy(t.center).sub(zl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Up=0,Dn=new Qt,Gl=new Oe,Hr=new N,Sn=new Be,Fs=new Be,qe=new N,ie=class i extends si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=Mr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(function(e){for(let n=e.length-1;n>=0;--n)if(e[n]>=65535)return!0;return!1}(t)?Zs:Ys)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new $t().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Dn.makeRotationFromQuaternion(t),this.applyMatrix4(Dn),this}rotateX(t){return Dn.makeRotationX(t),this.applyMatrix4(Dn),this}rotateY(t){return Dn.makeRotationY(t),this.applyMatrix4(Dn),this}rotateZ(t){return Dn.makeRotationZ(t),this.applyMatrix4(Dn),this}translate(t,e,n){return Dn.makeTranslation(t,e,n),this.applyMatrix4(Dn),this}scale(t,e,n){return Dn.makeScale(t,e,n),this.applyMatrix4(Dn),this}lookAt(t){return Gl.lookAt(t),Gl.updateMatrix(),this.applyMatrix4(Gl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hr).negate(),this.translate(Hr.x,Hr.y,Hr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let r=0,s=t.length;r<s;r++){let a=t[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Tt(n,3))}else{let n=Math.min(t.length,e.count);for(let r=0;r<n;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&Ft("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Be);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)return Ut("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let s=e[n];Sn.setFromBufferAttribute(s),this.morphTargetsRelative?(qe.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(qe),qe.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(qe)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ut('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Un);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)return Ut("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new N,1/0);if(t){let n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];Fs.setFromBufferAttribute(o),this.morphTargetsRelative?(qe.addVectors(Sn.min,Fs.min),Sn.expandByPoint(qe),qe.addVectors(Sn.max,Fs.max),Sn.expandByPoint(qe)):(Sn.expandByPoint(Fs.min),Sn.expandByPoint(Fs.max))}Sn.getCenter(n);let r=0;for(let s=0,a=t.count;s<a;s++)qe.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(qe));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)qe.fromBufferAttribute(o,c),l&&(Hr.fromBufferAttribute(t,c),qe.add(Hr)),r=Math.max(r,n.distanceToSquared(qe))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Ut('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0)return void Ut("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new an(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let U=0;U<n.count;U++)o[U]=new N,l[U]=new N;let c=new N,h=new N,u=new N,d=new mt,m=new mt,g=new mt,p=new N,v=new N;function f(U,w,G){c.fromBufferAttribute(n,U),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,G),d.fromBufferAttribute(s,U),m.fromBufferAttribute(s,w),g.fromBufferAttribute(s,G),h.sub(c),u.sub(c),m.sub(d),g.sub(d);let F=1/(m.x*g.y-g.x*m.y);isFinite(F)&&(p.copy(h).multiplyScalar(g.y).addScaledVector(u,-m.y).multiplyScalar(F),v.copy(u).multiplyScalar(m.x).addScaledVector(h,-g.x).multiplyScalar(F),o[U].add(p),o[w].add(p),o[G].add(p),l[U].add(v),l[w].add(v),l[G].add(v))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let U=0,w=_.length;U<w;++U){let G=_[U],F=G.start;for(let P=F,R=F+G.count;P<R;P+=3)f(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let x=new N,b=new N,y=new N,T=new N;function C(U){y.fromBufferAttribute(r,U),T.copy(y);let w=o[U];x.copy(w),x.sub(y.multiplyScalar(y.dot(w))).normalize(),b.crossVectors(T,w);let G=b.dot(l[U])<0?-1:1;a.setXYZW(U,x.x,x.y,x.z,G)}for(let U=0,w=_.length;U<w;++U){let G=_[U],F=G.start;for(let P=F,R=F+G.count;P<R;P+=3)C(t.getX(P+0)),C(t.getX(P+1)),C(t.getX(P+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new an(new Float32Array(3*e.count),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let r=new N,s=new N,a=new N,o=new N,l=new N,c=new N,h=new N,u=new N;if(t)for(let d=0,m=t.count;d<m;d+=3){let g=t.getX(d+0),p=t.getX(d+1),v=t.getX(d+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,p),a.fromBufferAttribute(e,v),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,p),c.fromBufferAttribute(n,v),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(v,c.x,c.y,c.z)}else for(let d=0,m=e.count;d<m;d+=3)r.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)qe.fromBufferAttribute(t,e),qe.normalize(),t.setXYZ(e,qe.x,qe.y,qe.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),m=0,g=0;for(let p=0,v=l.length;p<v;p++){m=o.isInterleavedBufferAttribute?l[p]*o.data.stride+o.offset:l[p]*h;for(let f=0;f<h;f++)d[g++]=c[m++]}return new an(d,h,u)}if(this.index===null)return Ft("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=t(r[o],n);e.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let d=t(c[h],n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let m=c[u];h.push(m.toJSON(t.data))}h.length>0&&(r[l]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let r=t.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,m=u.length;d<m;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};var u0=new N;var Fp=0,Ai=class extends si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=Mr(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=dr,this.stencilZFail=dr,this.stencilZPass=dr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ft(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];r!==void 0?r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n:Ft(`Material: '${e}' is not a property of THREE.${this.type}.`)}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==dr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==dr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==dr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),e){let s=r(t.textures),a=r(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var d0=new N,p0=new N,m0=new N,f0=new mt,g0=new mt,_0=new Qt,v0=new N,y0=new N,x0=new N,M0=new mt,b0=new mt,S0=new mt;var T0=new N,E0=new N;var Si=new N,kl=new N,Na=new N,Gi=new N,Vl=new N,Ua=new N,Hl=new N,ai=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Si)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Si.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Si.copy(this.origin).addScaledVector(this.direction,e),Si.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){kl.copy(t).add(e).multiplyScalar(.5),Na.copy(e).sub(t).normalize(),Gi.copy(this.origin).sub(kl);let s=.5*t.distanceTo(e),a=-this.direction.dot(Na),o=Gi.dot(this.direction),l=-Gi.dot(Na),c=Gi.lengthSq(),h=Math.abs(1-a*a),u,d,m,g;if(h>0)if(u=a*l-o,d=a*o-l,g=s*h,u>=0)if(d>=-g)if(d<=g){let p=1/h;u*=p,d*=p,m=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),m=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-s,-l),s),m=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),m=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(kl).addScaledVector(Na,d),m}intersectSphere(t,e){Si.subVectors(t.center,this.origin);let n=Si.dot(this.direction),r=Si.dot(Si)-n*n,s=t.radius*t.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return!(t.radius<0)&&this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0?!0:t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,r=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,r=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||s>r?null:((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>r?null:((o>n||n!=n)&&(n=o),(l<r||r!=r)&&(r=l),r<0?null:this.at(n>=0?n:r,e)))}intersectsBox(t){return this.intersectBox(t,Si)!==null}intersectTriangle(t,e,n,r,s){Vl.subVectors(e,t),Ua.subVectors(n,t),Hl.crossVectors(Vl,Ua);let a,o=this.direction.dot(Hl);if(o>0){if(r)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}Gi.subVectors(this.origin,t);let l=a*this.direction.dot(Ua.crossVectors(Gi,Ua));if(l<0)return null;let c=a*this.direction.dot(Vl.cross(Gi));if(c<0||l+c>o)return null;let h=-a*Gi.dot(Hl);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ri=class extends Ai{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},lu=new Qt,hr=new ai,Fa=new Un,cu=new N,Oa=new N,Ba=new N,za=new N,Wl=new N,Ga=new N,hu=new N,ka=new N,Gt=class extends Oe{constructor(t=new ie,e=new Ri){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,e=Object.keys(t);if(e.length>0){let n=t[e[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=n.length;r<s;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(s&&o){Ga.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],u=s[l];h!==0&&(Wl.fromBufferAttribute(u,t),a?Ga.addScaledVector(Wl,h):Ga.addScaledVector(Wl.sub(e),h))}e.add(Ga)}return e}raycast(t,e){let n=this.geometry,r=this.material,s=this.matrixWorld;if(r!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),Fa.copy(n.boundingSphere),Fa.applyMatrix4(s),hr.copy(t.ray).recast(t.near),Fa.containsPoint(hr.origin)===!1&&(hr.intersectSphere(Fa,cu)===null||hr.origin.distanceToSquared(cu)>(t.far-t.near)**2))return;lu.copy(s).invert(),hr.copy(t.ray).applyMatrix4(lu),n.boundingBox!==null&&hr.intersectsBox(n.boundingBox)===!1||this._computeIntersections(t,e,hr)}}_computeIntersections(t,e,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,m=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,p=d.length;g<p;g++){let v=d[g],f=a[v.materialIndex];for(let _=Math.max(v.start,m.start),x=Math.min(o.count,Math.min(v.start+v.count,m.start+m.count));_<x;_+=3)r=Va(this,f,t,n,c,h,u,o.getX(_),o.getX(_+1),o.getX(_+2)),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=v.materialIndex,e.push(r))}else for(let g=Math.max(0,m.start),p=Math.min(o.count,m.start+m.count);g<p;g+=3)r=Va(this,a,t,n,c,h,u,o.getX(g),o.getX(g+1),o.getX(g+2)),r&&(r.faceIndex=Math.floor(g/3),e.push(r));else if(l!==void 0)if(Array.isArray(a))for(let g=0,p=d.length;g<p;g++){let v=d[g],f=a[v.materialIndex];for(let _=Math.max(v.start,m.start),x=Math.min(l.count,Math.min(v.start+v.count,m.start+m.count));_<x;_+=3)r=Va(this,f,t,n,c,h,u,_,_+1,_+2),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=v.materialIndex,e.push(r))}else for(let g=Math.max(0,m.start),p=Math.min(l.count,m.start+m.count);g<p;g+=3)r=Va(this,a,t,n,c,h,u,g,g+1,g+2),r&&(r.faceIndex=Math.floor(g/3),e.push(r))}};function Va(i,t,e,n,r,s,a,o,l,c){i.getVertexPosition(o,Oa),i.getVertexPosition(l,Ba),i.getVertexPosition(c,za);let h=function(u,d,m,g,p,v,f,_){let x;if(x=d.side===1?g.intersectTriangle(f,v,p,!0,_):g.intersectTriangle(p,v,f,d.side===0,_),x===null)return null;ka.copy(_),ka.applyMatrix4(u.matrixWorld);let b=m.ray.origin.distanceTo(ka);return b<m.near||b>m.far?null:{distance:b,point:ka.clone(),object:u}}(i,t,e,n,Oa,Ba,za,hu);if(h){let u=new N;Ti.getBarycoord(hu,Oa,Ba,za,u),r&&(h.uv=Ti.getInterpolatedAttribute(r,o,l,c,u,new mt)),s&&(h.uv1=Ti.getInterpolatedAttribute(s,o,l,c,u,new mt)),a&&(h.normal=Ti.getInterpolatedAttribute(a,o,l,c,u,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new N,materialIndex:0};Ti.getNormal(Oa,Ba,za,d.normal),h.face=d,h.barycoord=u}return h}var w0=new N,A0=new be,R0=new be,C0=new N,P0=new Qt,I0=new N,L0=new Un,D0=new Qt,N0=new ai;var Js=class extends pn{constructor(t=null,e=1,n=1,r,s,a,o,l,c=1003,h=1003,u,d){super(null,a,o,l,c,h,r,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},U0=new Qt,F0=new Qt;var Ks=class extends an{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Wr=new Qt,uu=new Qt,Ha=[],du=new Be,Op=new Qt,Os=new Gt,Bs=new Un,Wi=class extends Gt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ks(new Float32Array(16*n),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Op)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Be),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wr),du.copy(t.boundingBox).applyMatrix4(Wr),this.boundingBox.union(du)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Un),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wr),Bs.copy(t.boundingSphere).applyMatrix4(Wr),this.boundingSphere.union(Bs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=t.previousInstanceMatrix.clone()),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,3*t)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,16*t)}getMorphAt(t,e){let n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=t*(n.length+1)+1;for(let a=0;a<n.length;a++)n[a]=r[s+a]}raycast(t,e){let n=this.matrixWorld,r=this.count;if(Os.geometry=this.geometry,Os.material=this.material,Os.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bs.copy(this.boundingSphere),Bs.applyMatrix4(n),t.ray.intersectsSphere(Bs)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Wr),uu.multiplyMatrices(n,Wr),Os.matrixWorld=uu,Os.raycast(t,Ha);for(let a=0,o=Ha.length;a<o;a++){let l=Ha[a];l.instanceId=s,l.object=this,e.push(l)}Ha.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ks(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),e.toArray(this.instanceColor.array,3*t)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,16*t)}setMorphAt(t,e){let n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Js(new Float32Array(r*this.count),r,this.count,Yo,On));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*t;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Xl=new N,Bp=new N,zp=new $t,Nn=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let r=Xl.subVectors(n,e).cross(Bp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Xl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||zp.getNormalMatrix(t),r=this.coplanarPoint(Xl).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ur=new Un,Gp=new mt(.5,.5),Wa=new N,Xi=class{constructor(t=new Nn,e=new Nn,n=new Nn,r=new Nn,s=new Nn,a=new Nn){this.planes=[t,e,n,r,s,a]}set(t,e,n,r,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2e3,n=!1){let r=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],u=s[5],d=s[6],m=s[7],g=s[8],p=s[9],v=s[10],f=s[11],_=s[12],x=s[13],b=s[14],y=s[15];if(r[0].setComponents(c-a,m-h,f-g,y-_).normalize(),r[1].setComponents(c+a,m+h,f+g,y+_).normalize(),r[2].setComponents(c+o,m+u,f+p,y+x).normalize(),r[3].setComponents(c-o,m-u,f-p,y-x).normalize(),n)r[4].setComponents(l,d,v,b).normalize(),r[5].setComponents(c-l,m-d,f-v,y-b).normalize();else if(r[4].setComponents(c-l,m-d,f-v,y-b).normalize(),e===wi)r[5].setComponents(c+l,m+d,f+v,y+b).normalize();else{if(e!==Zr)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);r[5].setComponents(l,d,v,b).normalize()}return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ur.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ur.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ur)}intersectsSprite(t){ur.center.set(0,0,0);let e=Gp.distanceTo(t.center);return ur.radius=.7071067811865476+e,ur.applyMatrix4(t.matrixWorld),this.intersectsSphere(ur)}intersectsSphere(t){let e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let r=e[n];if(Wa.x=r.normal.x>0?t.max.x:t.min.x,Wa.y=r.normal.y>0?t.max.y:t.min.y,Wa.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Wa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ti=new Qt,ei=new Xi,oo=class i{constructor(){this.coordinateSystem=wi}intersectsObject(t,e){if(!e.isArrayCamera||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let r=e.cameras[n];if(ti.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),ei.setFromProjectionMatrix(ti,r.coordinateSystem,r.reversedDepth),ei.intersectsObject(t))return!0}return!1}intersectsSprite(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let r=e.cameras[n];if(ti.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),ei.setFromProjectionMatrix(ti,r.coordinateSystem,r.reversedDepth),ei.intersectsSprite(t))return!0}return!1}intersectsSphere(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let r=e.cameras[n];if(ti.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),ei.setFromProjectionMatrix(ti,r.coordinateSystem,r.reversedDepth),ei.intersectsSphere(t))return!0}return!1}intersectsBox(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let r=e.cameras[n];if(ti.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),ei.setFromProjectionMatrix(ti,r.coordinateSystem,r.reversedDepth),ei.intersectsBox(t))return!0}return!1}containsPoint(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let r=e.cameras[n];if(ti.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),ei.setFromProjectionMatrix(ti,r.coordinateSystem,r.reversedDepth),ei.containsPoint(t))return!0}return!1}clone(){return new i}};var rc=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,r){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=t,o.count=e,o.z=n,o.index=r}reset(){this.list.length=0,this.index=0}},O0=new Qt,B0=new Vt(1,1,1),z0=new Xi,G0=new oo,k0=new Be,V0=new Un,H0=new N,W0=new N,X0=new N,j0=new rc,q0=new Gt;var Y0=new N,Z0=new N,J0=new Qt,K0=new ai,$0=new Un,Q0=new N,tg=new N;var eg=new N,ng=new N;var ig=new Qt,rg=new ai,sg=new Un,ag=new N;var $s=class extends pn{constructor(t=[],e=301,n,r,s,a,o,l,c,h){super(t,e,n,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},wn=class extends pn{constructor(t,e,n,r,s,a,o,l,c){super(t,e,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ji=class extends pn{constructor(t,e,n=1014,r,s,a,o=1003,l=1003,c,h=1026,u=1){if(h!==tr&&h!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:t,height:e,depth:u},r,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new $r(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},lo=class extends ji{constructor(t,e=1014,n=301,r,s,a=1003,o=1003,l,c=1026){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,r,s,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Qs=class extends pn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},An=class i extends ie{constructor(t=1,e=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,m=0;function g(p,v,f,_,x,b,y,T,C,U,w){let G=b/C,F=y/U,P=b/2,R=y/2,O=T/2,J=C+1,V=U+1,E=0,X=0,nt=new N;for(let Q=0;Q<V;Q++){let H=Q*F-R;for(let Y=0;Y<J;Y++){let j=Y*G-P;nt[p]=j*_,nt[v]=H*x,nt[f]=O,c.push(nt.x,nt.y,nt.z),nt[p]=0,nt[v]=0,nt[f]=T>0?1:-1,h.push(nt.x,nt.y,nt.z),u.push(Y/C),u.push(1-Q/U),E+=1}}for(let Q=0;Q<U;Q++)for(let H=0;H<C;H++){let Y=d+H+J*Q,j=d+H+J*(Q+1),W=d+(H+1)+J*(Q+1),L=d+(H+1)+J*Q;l.push(Y,j,L),l.push(j,W,L),X+=6}o.addGroup(m,X,w),m+=X,d+=E}g("z","y","x",-1,-1,n,e,t,a,s,0),g("z","y","x",1,-1,n,e,-t,a,s,1),g("x","z","y",1,1,t,n,e,r,a,2),g("x","z","y",1,-1,t,n,-e,r,a,3),g("x","y","z",1,-1,t,e,n,r,s,4),g("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Tt(c,3)),this.setAttribute("normal",new Tt(h,3)),this.setAttribute("uv",new Tt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},co=class i extends ie{constructor(t=1,e=1,n=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:r,heightSegments:s},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,d=e,m=2*u+d,g=2*n+s,p=r+1,v=new N,f=new N;for(let _=0;_<=g;_++){let x=0,b=0,y=0,T=0;if(_<=n){let w=_/n,G=w*Math.PI/2;b=-h-t*Math.cos(G),y=t*Math.sin(G),T=-t*Math.cos(G),x=w*u}else if(_<=n+s){let w=(_-n)/s;b=w*e-h,y=t,T=0,x=u+w*d}else{let w=(_-n-s)/n,G=w*Math.PI/2;b=h+t*Math.sin(G),y=t*Math.cos(G),T=t*Math.sin(G),x=u+d+w*u}let C=Math.max(0,Math.min(1,x/m)),U=0;_===0?U=.5/r:_===g&&(U=-.5/r);for(let w=0;w<=r;w++){let G=w/r,F=G*Math.PI*2,P=Math.sin(F),R=Math.cos(F);f.x=-y*R,f.y=b,f.z=y*P,o.push(f.x,f.y,f.z),v.set(-y*R,T,y*P),v.normalize(),l.push(v.x,v.y,v.z),c.push(G+U,C)}if(_>0){let w=(_-1)*p;for(let G=0;G<r;G++){let F=w+G,P=w+G+1,R=_*p+G,O=_*p+G+1;a.push(F,P,R),a.push(P,O,R)}}}this.setIndex(a),this.setAttribute("position",new Tt(o,3)),this.setAttribute("normal",new Tt(l,3)),this.setAttribute("uv",new Tt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},qi=class i extends ie{constructor(t=1,e=32,n=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:r},e=Math.max(3,e);let s=[],a=[],o=[],l=[],c=new N,h=new mt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let m=n+u/e*r;c.x=t*Math.cos(m),c.y=t*Math.sin(m),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Tt(a,3)),this.setAttribute("normal",new Tt(o,3)),this.setAttribute("uv",new Tt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Yn=class i extends ie{constructor(t=1,e=1,n=1,r=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],d=[],m=[],g=0,p=[],v=n/2,f=0;function _(x){let b=g,y=new mt,T=new N,C=0,U=x===!0?t:e,w=x===!0?1:-1;for(let F=1;F<=r;F++)u.push(0,v*w,0),d.push(0,w,0),m.push(.5,.5),g++;let G=g;for(let F=0;F<=r;F++){let P=F/r*l+o,R=Math.cos(P),O=Math.sin(P);T.x=U*O,T.y=v*w,T.z=U*R,u.push(T.x,T.y,T.z),d.push(0,w,0),y.x=.5*R+.5,y.y=.5*O*w+.5,m.push(y.x,y.y),g++}for(let F=0;F<r;F++){let P=b+F,R=G+F;x===!0?h.push(R,R+1,P):h.push(R+1,R,P),C+=3}c.addGroup(f,C,x===!0?1:2),f+=C}(function(){let x=new N,b=new N,y=0,T=(e-t)/n;for(let C=0;C<=s;C++){let U=[],w=C/s,G=w*(e-t)+t;for(let F=0;F<=r;F++){let P=F/r,R=P*l+o,O=Math.sin(R),J=Math.cos(R);b.x=G*O,b.y=-w*n+v,b.z=G*J,u.push(b.x,b.y,b.z),x.set(O,T,J).normalize(),d.push(x.x,x.y,x.z),m.push(P,1-w),U.push(g++)}p.push(U)}for(let C=0;C<r;C++)for(let U=0;U<s;U++){let w=p[U][C],G=p[U+1][C],F=p[U+1][C+1],P=p[U][C+1];(t>0||U!==0)&&(h.push(w,G,P),y+=3),(e>0||U!==s-1)&&(h.push(G,F,P),y+=3)}c.addGroup(f,y,0),f+=y})(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Tt(u,3)),this.setAttribute("normal",new Tt(d,3)),this.setAttribute("uv",new Tt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ho=class i extends Yn{constructor(t=1,e=1,n=32,r=1,s=!1,a=0,o=2*Math.PI){super(0,t,e,n,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Yi=class i extends ie{constructor(t=[],e=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:r};let s=[],a=[];function o(m,g,p,v){let f=v+1,_=[];for(let x=0;x<=f;x++){_[x]=[];let b=m.clone().lerp(p,x/f),y=g.clone().lerp(p,x/f),T=f-x;for(let C=0;C<=T;C++)_[x][C]=C===0&&x===f?b:b.clone().lerp(y,C/T)}for(let x=0;x<f;x++)for(let b=0;b<2*(f-x)-1;b++){let y=Math.floor(b/2);b%2==0?(l(_[x][y+1]),l(_[x+1][y]),l(_[x][y])):(l(_[x][y+1]),l(_[x+1][y+1]),l(_[x+1][y]))}}function l(m){s.push(m.x,m.y,m.z)}function c(m,g){let p=3*m;g.x=t[p+0],g.y=t[p+1],g.z=t[p+2]}function h(m,g,p,v){v<0&&m.x===1&&(a[g]=m.x-1),p.x===0&&p.z===0&&(a[g]=v/2/Math.PI+.5)}function u(m){return Math.atan2(m.z,-m.x)}function d(m){return Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))}(function(m){let g=new N,p=new N,v=new N;for(let f=0;f<e.length;f+=3)c(e[f+0],g),c(e[f+1],p),c(e[f+2],v),o(g,p,v,m)})(r),function(m){let g=new N;for(let p=0;p<s.length;p+=3)g.x=s[p+0],g.y=s[p+1],g.z=s[p+2],g.normalize().multiplyScalar(m),s[p+0]=g.x,s[p+1]=g.y,s[p+2]=g.z}(n),function(){let m=new N;for(let g=0;g<s.length;g+=3){m.x=s[g+0],m.y=s[g+1],m.z=s[g+2];let p=u(m)/2/Math.PI+.5,v=d(m)/Math.PI+.5;a.push(p,1-v)}(function(){let g=new N,p=new N,v=new N,f=new N,_=new mt,x=new mt,b=new mt;for(let y=0,T=0;y<s.length;y+=9,T+=6){g.set(s[y+0],s[y+1],s[y+2]),p.set(s[y+3],s[y+4],s[y+5]),v.set(s[y+6],s[y+7],s[y+8]),_.set(a[T+0],a[T+1]),x.set(a[T+2],a[T+3]),b.set(a[T+4],a[T+5]),f.copy(g).add(p).add(v).divideScalar(3);let C=u(f);h(_,T+0,g,C),h(x,T+2,p,C),h(b,T+4,v,C)}})(),function(){for(let g=0;g<a.length;g+=6){let p=a[g+0],v=a[g+2],f=a[g+4],_=Math.max(p,v,f),x=Math.min(p,v,f);_>.9&&x<.1&&(p<.2&&(a[g+0]+=1),v<.2&&(a[g+2]+=1),f<.2&&(a[g+4]+=1))}}()}(),this.setAttribute("position",new Tt(s,3)),this.setAttribute("normal",new Tt(s.slice(),3)),this.setAttribute("uv",new Tt(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},uo=class i extends Yi{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,r=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Xa=new N,ja=new N,jl=new N,qa=new Ti,po=class extends ie{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let r=Math.pow(10,4),s=Math.cos(qr*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},m=[];for(let g=0;g<l;g+=3){a?(c[0]=a.getX(g),c[1]=a.getX(g+1),c[2]=a.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:p,b:v,c:f}=qa;if(p.fromBufferAttribute(o,c[0]),v.fromBufferAttribute(o,c[1]),f.fromBufferAttribute(o,c[2]),qa.getNormal(jl),u[0]=`${Math.round(p.x*r)},${Math.round(p.y*r)},${Math.round(p.z*r)}`,u[1]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,u[2]=`${Math.round(f.x*r)},${Math.round(f.y*r)},${Math.round(f.z*r)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let _=0;_<3;_++){let x=(_+1)%3,b=u[_],y=u[x],T=qa[h[_]],C=qa[h[x]],U=`${b}_${y}`,w=`${y}_${b}`;w in d&&d[w]?(jl.dot(d[w].normal)<=s&&(m.push(T.x,T.y,T.z),m.push(C.x,C.y,C.z)),d[w]=null):U in d||(d[U]={index0:c[_],index1:c[x],normal:jl.clone()})}}for(let g in d)if(d[g]){let{index0:p,index1:v}=d[g];Xa.fromBufferAttribute(o,p),ja.fromBufferAttribute(o,v),m.push(Xa.x,Xa.y,Xa.z),m.push(ja.x,ja.y,ja.z)}this.setAttribute("position",new Tt(m,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ft("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,r=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),s+=n.distanceTo(r),e.push(s),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),r=0,s=n.length,a;a=e||t*n[s-1];let o,l=0,c=s-1;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),o=n[r]-a,o<0)l=r+1;else{if(!(o>0)){c=r;break}c=r-1}if(r=c,n[r]===a)return r/(s-1);let h=n[r];return(r+(a-h)/(n[r+1]-h))/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=e||(a.isVector2?new mt:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new N,r=[],s=[],a=[],o=new N,l=new Qt;for(let m=0;m<=t;m++){let g=m/t;r[m]=this.getTangentAt(g,new N)}s[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let m=1;m<=t;m++){if(s[m]=s[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(r[m-1],r[m]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Kt(r[m-1].dot(r[m]),-1,1));s[m].applyMatrix4(l.makeRotationAxis(o,g))}a[m].crossVectors(r[m],s[m])}if(e===!0){let m=Math.acos(Kt(s[0].dot(s[t]),-1,1));m/=t,r[0].dot(o.crossVectors(s[0],s[t]))>0&&(m=-m);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],m*g)),a[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},es=class extends Rn{constructor(t=0,e=0,n=1,r=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new mt){let n=e,r=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(s=a?0:r),this.aClockwise!==!0||a||(s===r?s=-r:s-=r);let o=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,m=c-this.aY;l=d*h-m*u+this.aX,c=d*u+m*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},mo=class extends es{constructor(t,e,n,r,s,a){super(t,e,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function fh(){let i=0,t=0,e=0,n=0;function r(s,a,o,l){i=s,t=o,e=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let d=(a-s)/c-(o-s)/(c+h)+(o-a)/h,m=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,m*=h,r(a,o,d,m)},calc:function(s){let a=s*s;return i+t*s+e*a+n*(a*s)}}}var Ya=new N,ql=new fh,Yl=new fh,Zl=new fh,Zi=class extends Rn{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new N){let n=e,r=this.points,s=r.length,a=(s-(this.closed?0:1))*t,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?o=r[(c-1)%s]:(Ya.subVectors(r[0],r[1]).add(r[0]),o=Ya);let u=r[c%s],d=r[(c+1)%s];if(this.closed||c+2<s?l=r[(c+2)%s]:(Ya.subVectors(r[s-1],r[s-2]).add(r[s-1]),l=Ya),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,g=Math.pow(o.distanceToSquared(u),m),p=Math.pow(u.distanceToSquared(d),m),v=Math.pow(d.distanceToSquared(l),m);p<1e-4&&(p=1),g<1e-4&&(g=p),v<1e-4&&(v=p),ql.initNonuniformCatmullRom(o.x,u.x,d.x,l.x,g,p,v),Yl.initNonuniformCatmullRom(o.y,u.y,d.y,l.y,g,p,v),Zl.initNonuniformCatmullRom(o.z,u.z,d.z,l.z,g,p,v)}else this.curveType==="catmullrom"&&(ql.initCatmullRom(o.x,u.x,d.x,l.x,this.tension),Yl.initCatmullRom(o.y,u.y,d.y,l.y,this.tension),Zl.initCatmullRom(o.z,u.z,d.z,l.z,this.tension));return n.set(ql.calc(h),Yl.calc(h),Zl.calc(h)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new N().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function pu(i,t,e,n,r){let s=.5*(n-t),a=.5*(r-e),o=i*i;return(2*e-2*n+s+a)*(i*o)+(-3*e+3*n-2*s-a)*o+s*i+e}function ks(i,t,e,n){return function(r,s){let a=1-r;return a*a*s}(i,t)+function(r,s){return 2*(1-r)*r*s}(i,e)+function(r,s){return r*r*s}(i,n)}function Vs(i,t,e,n,r){return function(s,a){let o=1-s;return o*o*o*a}(i,t)+function(s,a){let o=1-s;return 3*o*o*s*a}(i,e)+function(s,a){return 3*(1-s)*s*s*a}(i,n)+function(s,a){return s*s*s*a}(i,r)}var ta=class extends Rn{constructor(t=new mt,e=new mt,n=new mt,r=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new mt){let n=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Vs(t,r.x,s.x,a.x,o.x),Vs(t,r.y,s.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},fo=class extends Rn{constructor(t=new N,e=new N,n=new N,r=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new N){let n=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Vs(t,r.x,s.x,a.x,o.x),Vs(t,r.y,s.y,a.y,o.y),Vs(t,r.z,s.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ea=class extends Rn{constructor(t=new mt,e=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new mt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ci=class extends Rn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},na=class extends Rn{constructor(t=new mt,e=new mt,n=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new mt){let n=e,r=this.v0,s=this.v1,a=this.v2;return n.set(ks(t,r.x,s.x,a.x),ks(t,r.y,s.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fr=class extends Rn{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,r=this.v0,s=this.v1,a=this.v2;return n.set(ks(t,r.x,s.x,a.x),ks(t,r.y,s.y,a.y),ks(t,r.z,s.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ia=class extends Rn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new mt){let n=e,r=this.points,s=(r.length-1)*t,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],h=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(pu(o,l.x,c.x,h.x,u.x),pu(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new mt().fromArray(r))}return this}},go=Object.freeze({__proto__:null,ArcCurve:mo,CatmullRomCurve3:Zi,CubicBezierCurve:ta,CubicBezierCurve3:fo,EllipseCurve:es,LineCurve:ea,LineCurve3:Ci,QuadraticBezierCurve:na,QuadraticBezierCurve3:fr,SplineCurve:ia}),Ji=class extends Rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new go[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,r=this.curves.length;n<r;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?2*t:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(new go[r.type]().fromJSON(r))}return this}},ra=class extends Ji{constructor(t){super(),this.type="Path",this.currentPoint=new mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ea(this.currentPoint.clone(),new mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,r){let s=new na(this.currentPoint.clone(),new mt(t,e),new mt(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(t,e,n,r,s,a){let o=new ta(this.currentPoint.clone(),new mt(t,e),new mt(n,r),new mt(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ia(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,r,s,a),this}absarc(t,e,n,r,s,a){return this.absellipse(t,e,n,n,r,s,a),this}ellipse(t,e,n,r,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,r,s,a,o,l),this}absellipse(t,e,n,r,s,a,o,l){let c=new es(t,e,n,r,s,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ln=class extends ra{constructor(t){super(t),this.uuid=Mr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,r=this.holes.length;n<r;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(new ra().fromJSON(r))}return this}};function kp(i,t,e=2){let n=t&&t.length,r=n?t[0]*e:i.length,s=mu(i,0,r,e,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(n&&(s=function(h,u,d,m){let g=[];for(let p=0,v=u.length;p<v;p++){let f=mu(h,u[p]*m,p<v-1?u[p+1]*m:h.length,m,!1);f===f.next&&(f.steiner=!0),g.push(Zp(f))}g.sort(jp);for(let p=0;p<g.length;p++)d=qp(g[p],d);return d}(i,t,s,e)),i.length>80*e){o=i[0],l=i[1];let h=o,u=l;for(let d=e;d<r;d+=e){let m=i[d],g=i[d+1];m<o&&(o=m),g<l&&(l=g),m>h&&(h=m),g>u&&(u=g)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return sa(s,a,e,o,l,c,0),a}function mu(i,t,e,n,r){let s;if(r===function(a,o,l,c){let h=0;for(let u=o,d=l-c;u<l;u+=c)h+=(a[d]-a[u])*(a[u+1]+a[d+1]),d=u;return h}(i,t,e,n)>0)for(let a=t;a<e;a+=n)s=fu(a/n|0,i[a],i[a+1],s);else for(let a=e-n;a>=t;a-=n)s=fu(a/n|0,i[a],i[a+1],s);return s&&ns(s,s.next)&&(oa(s),s=s.next),s}function gr(i,t){if(!i)return i;t||(t=i);let e,n=i;do if(e=!1,n.steiner||!ns(n,n.next)&&Re(n.prev,n,n.next)!==0)n=n.next;else{if(oa(n),n=t=n.prev,n===n.next)break;e=!0}while(e||n!==t);return t}function sa(i,t,e,n,r,s,a){if(!i)return;!a&&s&&function(l,c,h,u){let d=l;do d.z===0&&(d.z=sc(d.x,d.y,c,h,u)),d.prevZ=d.prev,d.nextZ=d.next,d=d.next;while(d!==l);d.prevZ.nextZ=null,d.prevZ=null,function(m){let g,p=1;do{let v,f=m;m=null;let _=null;for(g=0;f;){g++;let x=f,b=0;for(let T=0;T<p&&(b++,x=x.nextZ,x);T++);let y=p;for(;b>0||y>0&&x;)b!==0&&(y===0||!x||f.z<=x.z)?(v=f,f=f.nextZ,b--):(v=x,x=x.nextZ,y--),_?_.nextZ=v:m=v,v.prevZ=_,_=v;f=x}_.nextZ=null,p*=2}while(g>1)}(d)}(i,n,r,s);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(s?Hp(i,n,r,s):Vp(i))t.push(l.i,i.i,c.i),oa(i),i=c.next,o=c.next;else if((i=c)===o){a?a===1?sa(i=Wp(gr(i),t),t,e,n,r,s,2):a===2&&Xp(i,t,e,n,r,s):sa(gr(i),t,e,n,r,s,1);break}}}function Vp(i){let t=i.prev,e=i,n=i.next;if(Re(t,e,n)>=0)return!1;let r=t.x,s=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(r,s,a),u=Math.min(o,l,c),d=Math.max(r,s,a),m=Math.max(o,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=m&&zs(r,o,s,l,a,c,g.x,g.y)&&Re(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Hp(i,t,e,n){let r=i.prev,s=i,a=i.next;if(Re(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,h=r.y,u=s.y,d=a.y,m=Math.min(o,l,c),g=Math.min(h,u,d),p=Math.max(o,l,c),v=Math.max(h,u,d),f=sc(m,g,t,e,n),_=sc(p,v,t,e,n),x=i.prevZ,b=i.nextZ;for(;x&&x.z>=f&&b&&b.z<=_;){if(x.x>=m&&x.x<=p&&x.y>=g&&x.y<=v&&x!==r&&x!==a&&zs(o,h,l,u,c,d,x.x,x.y)&&Re(x.prev,x,x.next)>=0||(x=x.prevZ,b.x>=m&&b.x<=p&&b.y>=g&&b.y<=v&&b!==r&&b!==a&&zs(o,h,l,u,c,d,b.x,b.y)&&Re(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;x&&x.z>=f;){if(x.x>=m&&x.x<=p&&x.y>=g&&x.y<=v&&x!==r&&x!==a&&zs(o,h,l,u,c,d,x.x,x.y)&&Re(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;b&&b.z<=_;){if(b.x>=m&&b.x<=p&&b.y>=g&&b.y<=v&&b!==r&&b!==a&&zs(o,h,l,u,c,d,b.x,b.y)&&Re(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Wp(i,t){let e=i;do{let n=e.prev,r=e.next.next;!ns(n,r)&&pd(n,e,e.next,r)&&aa(n,r)&&aa(r,n)&&(t.push(n.i,e.i,r.i),oa(e),oa(e.next),e=i=r),e=e.next}while(e!==i);return gr(e)}function Xp(i,t,e,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Jp(a,o)){let l=md(a,o);return a=gr(a,a.next),l=gr(l,l.next),sa(a,t,e,n,r,s,0),void sa(l,t,e,n,r,s,0)}o=o.next}a=a.next}while(a!==i)}function jp(i,t){let e=i.x-t.x;return e===0&&(e=i.y-t.y,e===0)&&(e=(i.next.y-i.y)/(i.next.x-i.x)-(t.next.y-t.y)/(t.next.x-t.x)),e}function qp(i,t){let e=function(r,s){let a=s,o=r.x,l=r.y,c,h=-1/0;if(ns(r,a))return a;do{if(ns(r,a.next))return a.next;if(l<=a.y&&l>=a.next.y&&a.next.y!==a.y){let p=a.x+(l-a.y)*(a.next.x-a.x)/(a.next.y-a.y);if(p<=o&&p>h&&(h=p,c=a.x<a.next.x?a:a.next,p===o))return c}a=a.next}while(a!==s);if(!c)return null;let u=c,d=c.x,m=c.y,g=1/0;a=c;do{if(o>=a.x&&a.x>=d&&o!==a.x&&dd(l<m?o:h,l,d,m,l<m?h:o,l,a.x,a.y)){let p=Math.abs(l-a.y)/(o-a.x);aa(a,r)&&(p<g||p===g&&(a.x>c.x||a.x===c.x&&Yp(c,a)))&&(c=a,g=p)}a=a.next}while(a!==u);return c}(i,t);if(!e)return t;let n=md(e,i);return gr(n,n.next),gr(e,e.next)}function Yp(i,t){return Re(i.prev,i,t.prev)<0&&Re(t.next,i,i.next)<0}function sc(i,t,e,n,r){return(i=1431655765&((i=858993459&((i=252645135&((i=16711935&((i=(i-e)*r|0)|i<<8))|i<<4))|i<<2))|i<<1))|(t=1431655765&((t=858993459&((t=252645135&((t=16711935&((t=(t-n)*r|0)|t<<8))|t<<4))|t<<2))|t<<1))<<1}function Zp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function dd(i,t,e,n,r,s,a,o){return(r-a)*(t-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(s-o)>=(r-a)*(n-o)}function zs(i,t,e,n,r,s,a,o){return!(i===a&&t===o)&&dd(i,t,e,n,r,s,a,o)}function Jp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!function(e,n){let r=e;do{if(r.i!==e.i&&r.next.i!==e.i&&r.i!==n.i&&r.next.i!==n.i&&pd(r,r.next,e,n))return!0;r=r.next}while(r!==e);return!1}(i,t)&&(aa(i,t)&&aa(t,i)&&function(e,n){let r=e,s=!1,a=(e.x+n.x)/2,o=(e.y+n.y)/2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&a<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(s=!s),r=r.next;while(r!==e);return s}(i,t)&&(Re(i.prev,i,t.prev)||Re(i,t.prev,t))||ns(i,t)&&Re(i.prev,i,i.next)>0&&Re(t.prev,t,t.next)>0)}function Re(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ns(i,t){return i.x===t.x&&i.y===t.y}function pd(i,t,e,n){let r=Ja(Re(i,t,e)),s=Ja(Re(i,t,n)),a=Ja(Re(e,n,i)),o=Ja(Re(e,n,t));return r!==s&&a!==o||!(r!==0||!Za(i,e,t))||!(s!==0||!Za(i,n,t))||!(a!==0||!Za(e,i,n))||!(o!==0||!Za(e,t,n))}function Za(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ja(i){return i>0?1:i<0?-1:0}function aa(i,t){return Re(i.prev,i,i.next)<0?Re(i,t,i.next)>=0&&Re(i,i.prev,t)>=0:Re(i,t,i.prev)<0||Re(i,i.next,t)<0}function md(i,t){let e=ac(i.i,i.x,i.y),n=ac(t.i,t.x,t.y),r=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function fu(i,t,e,n){let r=ac(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function oa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ac(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var oc=class{static triangulate(t,e,n=2){return kp(t,e,n)}},ii=class i{static area(t){let e=t.length,n=0;for(let r=e-1,s=0;s<e;r=s++)n+=t[r].x*t[s].y-t[s].x*t[r].y;return .5*n}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],r=[],s=[];gu(t),_u(n,t);let a=t.length;e.forEach(gu);for(let l=0;l<e.length;l++)r.push(a),a+=e[l].length,_u(n,e[l]);let o=oc.triangulate(n,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function gu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function _u(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var mn=class i extends ie{constructor(t=new ln([new mt(.5,.5),new mt(-.5,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,r=[],s=[];for(let o=0,l=t.length;o<l;o++)a(t[o]);function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled===void 0||e.bevelEnabled,m=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:m-.1,p=e.bevelOffset!==void 0?e.bevelOffset:0,v=e.bevelSegments!==void 0?e.bevelSegments:3,f=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Kp,x,b,y,T,C,U=!1;if(f){x=f.getSpacedPoints(h),U=!0,d=!1;let z=!!f.isCatmullRomCurve3&&f.closed;b=f.computeFrenetFrames(h,z),y=new N,T=new N,C=new N}d||(v=0,m=0,g=0,p=0);let w=o.extractPoints(c),G=w.shape,F=w.holes;if(!ii.isClockWise(G)){G=G.reverse();for(let z=0,M=F.length;z<M;z++){let I=F[z];ii.isClockWise(I)&&(F[z]=I.reverse())}}function P(z){let M=10000000000000001e-36,I=z[0];for(let q=1;q<=z.length;q++){let Z=q%z.length,st=z[Z],lt=st.x-I.x,it=st.y-I.y,dt=lt*lt+it*it,ct=Math.max(Math.abs(st.x),Math.abs(st.y),Math.abs(I.x),Math.abs(I.y));dt<=M*ct*ct?(z.splice(Z,1),q--):I=st}}P(G),F.forEach(P);let R=F.length,O=G;for(let z=0;z<R;z++){let M=F[z];G=G.concat(M)}function J(z,M,I){return M||Ut("ExtrudeGeometry: vec does not exist"),z.clone().addScaledVector(M,I)}let V=G.length;function E(z,M,I){let q,Z,st,lt=z.x-M.x,it=z.y-M.y,dt=I.x-z.x,ct=I.y-z.y,ut=lt*lt+it*it,ht=lt*ct-it*dt;if(Math.abs(ht)>Number.EPSILON){let ft=Math.sqrt(ut),Lt=Math.sqrt(dt*dt+ct*ct),At=M.x-it/ft,Nt=M.y+lt/ft,Jt=((I.x-ct/Lt-At)*ct-(I.y+dt/Lt-Nt)*dt)/(lt*ct-it*dt);q=At+lt*Jt-z.x,Z=Nt+it*Jt-z.y;let St=q*q+Z*Z;if(St<=2)return new mt(q,Z);st=Math.sqrt(St/2)}else{let ft=!1;lt>Number.EPSILON?dt>Number.EPSILON&&(ft=!0):lt<-Number.EPSILON?dt<-Number.EPSILON&&(ft=!0):Math.sign(it)===Math.sign(ct)&&(ft=!0),ft?(q=-it,Z=lt,st=Math.sqrt(ut)):(q=lt,Z=it,st=Math.sqrt(ut/2))}return new mt(q/st,Z/st)}let X=[];for(let z=0,M=O.length,I=M-1,q=z+1;z<M;z++,I++,q++)I===M&&(I=0),q===M&&(q=0),X[z]=E(O[z],O[I],O[q]);let nt=[],Q,H,Y=X.concat();for(let z=0,M=R;z<M;z++){let I=F[z];Q=[];for(let q=0,Z=I.length,st=Z-1,lt=q+1;q<Z;q++,st++,lt++)st===Z&&(st=0),lt===Z&&(lt=0),Q[q]=E(I[q],I[st],I[lt]);nt.push(Q),Y=Y.concat(Q)}if(v===0)H=ii.triangulateShape(O,F);else{let z=[],M=[];for(let I=0;I<v;I++){let q=I/v,Z=m*Math.cos(q*Math.PI/2),st=g*Math.sin(q*Math.PI/2)+p;for(let lt=0,it=O.length;lt<it;lt++){let dt=J(O[lt],X[lt],st);K(dt.x,dt.y,-Z),q===0&&z.push(dt)}for(let lt=0,it=R;lt<it;lt++){let dt=F[lt];Q=nt[lt];let ct=[];for(let ut=0,ht=dt.length;ut<ht;ut++){let ft=J(dt[ut],Q[ut],st);K(ft.x,ft.y,-Z),q===0&&ct.push(ft)}q===0&&M.push(ct)}}H=ii.triangulateShape(z,M)}let j=H.length,W=g+p;for(let z=0;z<V;z++){let M=d?J(G[z],Y[z],W):G[z];U?(T.copy(b.normals[0]).multiplyScalar(M.x),y.copy(b.binormals[0]).multiplyScalar(M.y),C.copy(x[0]).add(T).add(y),K(C.x,C.y,C.z)):K(M.x,M.y,0)}for(let z=1;z<=h;z++)for(let M=0;M<V;M++){let I=d?J(G[M],Y[M],W):G[M];U?(T.copy(b.normals[z]).multiplyScalar(I.x),y.copy(b.binormals[z]).multiplyScalar(I.y),C.copy(x[z]).add(T).add(y),K(C.x,C.y,C.z)):K(I.x,I.y,u/h*z)}for(let z=v-1;z>=0;z--){let M=z/v,I=m*Math.cos(M*Math.PI/2),q=g*Math.sin(M*Math.PI/2)+p;for(let Z=0,st=O.length;Z<st;Z++){let lt=J(O[Z],X[Z],q);K(lt.x,lt.y,u+I)}for(let Z=0,st=F.length;Z<st;Z++){let lt=F[Z];Q=nt[Z];for(let it=0,dt=lt.length;it<dt;it++){let ct=J(lt[it],Q[it],q);U?K(ct.x,ct.y+x[h-1].y,x[h-1].x+I):K(ct.x,ct.y,u+I)}}}function L(z,M){let I=z.length;for(;--I>=0;){let q=I,Z=I-1;Z<0&&(Z=z.length-1);for(let st=0,lt=h+2*v;st<lt;st++){let it=V*st,dt=V*(st+1);S(M+q+it,M+Z+it,M+Z+dt,M+q+dt)}}}function K(z,M,I){l.push(z),l.push(M),l.push(I)}function et(z,M,I){A(z),A(M),A(I);let q=r.length/3,Z=_.generateTopUV(n,r,q-3,q-2,q-1);k(Z[0]),k(Z[1]),k(Z[2])}function S(z,M,I,q){A(z),A(M),A(q),A(M),A(I),A(q);let Z=r.length/3,st=_.generateSideWallUV(n,r,Z-6,Z-3,Z-2,Z-1);k(st[0]),k(st[1]),k(st[3]),k(st[1]),k(st[2]),k(st[3])}function A(z){r.push(l[3*z+0]),r.push(l[3*z+1]),r.push(l[3*z+2])}function k(z){s.push(z.x),s.push(z.y)}(function(){let z=r.length/3;if(d){let M=0,I=V*M;for(let q=0;q<j;q++){let Z=H[q];et(Z[2]+I,Z[1]+I,Z[0]+I)}M=h+2*v,I=V*M;for(let q=0;q<j;q++){let Z=H[q];et(Z[0]+I,Z[1]+I,Z[2]+I)}}else{for(let M=0;M<j;M++){let I=H[M];et(I[2],I[1],I[0])}for(let M=0;M<j;M++){let I=H[M];et(I[0]+V*h,I[1]+V*h,I[2]+V*h)}}n.addGroup(z,r.length/3-z,0)})(),function(){let z=r.length/3,M=0;L(O,M),M+=O.length;for(let I=0,q=F.length;I<q;I++){let Z=F[I];L(Z,M),M+=Z.length}n.addGroup(z,r.length/3-z,1)}()}this.setAttribute("position",new Tt(r,3)),this.setAttribute("uv",new Tt(s,2)),this.computeVertexNormals()}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return function(e,n,r){if(r.shapes=[],Array.isArray(e))for(let s=0,a=e.length;s<a;s++){let o=e[s];r.shapes.push(o.uuid)}else r.shapes.push(e.uuid);return r.options=Object.assign({},n),n.extrudePath!==void 0&&(r.options.extrudePath=n.extrudePath.toJSON()),r}(this.parameters.shapes,this.parameters.options,t)}static fromJSON(t,e){let n=[];for(let s=0,a=t.shapes.length;s<a;s++){let o=e[t.shapes[s]];n.push(o)}let r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new go[r.type]().fromJSON(r)),new i(n,t.options)}},Kp={generateTopUV:function(i,t,e,n,r){let s=t[3*e],a=t[3*e+1],o=t[3*n],l=t[3*n+1],c=t[3*r],h=t[3*r+1];return[new mt(s,a),new mt(o,l),new mt(c,h)]},generateSideWallUV:function(i,t,e,n,r,s){let a=t[3*e],o=t[3*e+1],l=t[3*e+2],c=t[3*n],h=t[3*n+1],u=t[3*n+2],d=t[3*r],m=t[3*r+1],g=t[3*r+2],p=t[3*s],v=t[3*s+1],f=t[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new mt(a,1-l),new mt(c,1-u),new mt(d,1-g),new mt(p,1-f)]:[new mt(o,1-l),new mt(h,1-u),new mt(m,1-g),new mt(v,1-f)]}},_o=class i extends Yi{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},is=class i extends ie{constructor(t=[new mt(0,-.5),new mt(.5,0),new mt(0,.5)],e=12,n=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:r},e=Math.floor(e),r=Kt(r,0,2*Math.PI);let s=[],a=[],o=[],l=[],c=[],h=1/e,u=new N,d=new mt,m=new N,g=new N,p=new N,v=0,f=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:v=t[_+1].x-t[_].x,f=t[_+1].y-t[_].y,m.x=1*f,m.y=-v,m.z=0*f,p.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case t.length-1:l.push(p.x,p.y,p.z);break;default:v=t[_+1].x-t[_].x,f=t[_+1].y-t[_].y,m.x=1*f,m.y=-v,m.z=0*f,g.copy(m),m.x+=p.x,m.y+=p.y,m.z+=p.z,m.normalize(),l.push(m.x,m.y,m.z),p.copy(g)}for(let _=0;_<=e;_++){let x=n+_*h*r,b=Math.sin(x),y=Math.cos(x);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*b,u.y=t[T].y,u.z=t[T].x*y,a.push(u.x,u.y,u.z),d.x=_/e,d.y=T/(t.length-1),o.push(d.x,d.y);let C=l[3*T+0]*b,U=l[3*T+1],w=l[3*T+0]*y;c.push(C,U,w)}}for(let _=0;_<e;_++)for(let x=0;x<t.length-1;x++){let b=x+_*t.length,y=b,T=b+t.length,C=b+t.length+1,U=b+1;s.push(y,T,U),s.push(C,U,T)}this.setIndex(s),this.setAttribute("position",new Tt(a,3)),this.setAttribute("uv",new Tt(o,2)),this.setAttribute("normal",new Tt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},vo=class i extends Yi{constructor(t=1,e=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Je=class i extends ie{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(r),c=o+1,h=l+1,u=t/o,d=e/l,m=[],g=[],p=[],v=[];for(let f=0;f<h;f++){let _=f*d-a;for(let x=0;x<c;x++){let b=x*u-s;g.push(b,-_,0),p.push(0,0,1),v.push(x/o),v.push(1-f/l)}}for(let f=0;f<l;f++)for(let _=0;_<o;_++){let x=_+c*f,b=_+c*(f+1),y=_+1+c*(f+1),T=_+1+c*f;m.push(x,b,T),m.push(b,y,T)}this.setIndex(m),this.setAttribute("position",new Tt(g,3)),this.setAttribute("normal",new Tt(p,3)),this.setAttribute("uv",new Tt(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},yo=class i extends ie{constructor(t=.5,e=1,n=32,r=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:a},n=Math.max(3,n);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/(r=Math.max(1,r)),m=new N,g=new mt;for(let p=0;p<=r;p++){for(let v=0;v<=n;v++){let f=s+v/n*a;m.x=u*Math.cos(f),m.y=u*Math.sin(f),l.push(m.x,m.y,m.z),c.push(0,0,1),g.x=(m.x/e+1)/2,g.y=(m.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let p=0;p<r;p++){let v=p*(n+1);for(let f=0;f<n;f++){let _=f+v,x=_,b=_+n+1,y=_+n+2,T=_+1;o.push(x,b,T),o.push(b,y,T)}}this.setIndex(o),this.setAttribute("position",new Tt(l,3)),this.setAttribute("normal",new Tt(c,3)),this.setAttribute("uv",new Tt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},xo=class i extends ie{constructor(t=new ln([new mt(0,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],r=[],s=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=r.length/3,d=h.extractPoints(e),m=d.shape,g=d.holes;ii.isClockWise(m)===!1&&(m=m.reverse());for(let v=0,f=g.length;v<f;v++){let _=g[v];ii.isClockWise(_)===!0&&(g[v]=_.reverse())}let p=ii.triangulateShape(m,g);for(let v=0,f=g.length;v<f;v++){let _=g[v];m=m.concat(_)}for(let v=0,f=m.length;v<f;v++){let _=m[v];r.push(_.x,_.y,0),s.push(0,0,1),a.push(_.x,_.y)}for(let v=0,f=p.length;v<f;v++){let _=p[v],x=_[0]+u,b=_[1]+u,y=_[2]+u;n.push(x,b,y),l+=3}}this.setIndex(n),this.setAttribute("position",new Tt(r,3)),this.setAttribute("normal",new Tt(s,3)),this.setAttribute("uv",new Tt(a,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return function(e,n){if(n.shapes=[],Array.isArray(e))for(let r=0,s=e.length;r<s;r++){let a=e[r];n.shapes.push(a.uuid)}else n.shapes.push(e.uuid);return n}(this.parameters.shapes,t)}static fromJSON(t,e){let n=[];for(let r=0,s=t.shapes.length;r<s;r++){let a=e[t.shapes[r]];n.push(a)}return new i(n,t.curveSegments)}},rs=class i extends ie{constructor(t=1,e=32,n=16,r=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new N,d=new N,m=[],g=[],p=[],v=[];for(let f=0;f<=n;f++){let _=[],x=f/n,b=0;f===0&&a===0?b=.5/e:f===n&&l===Math.PI&&(b=-.5/e);for(let y=0;y<=e;y++){let T=y/e;u.x=-t*Math.cos(r+T*s)*Math.sin(a+x*o),u.y=t*Math.cos(a+x*o),u.z=t*Math.sin(r+T*s)*Math.sin(a+x*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),p.push(d.x,d.y,d.z),v.push(T+b,1-x),_.push(c++)}h.push(_)}for(let f=0;f<n;f++)for(let _=0;_<e;_++){let x=h[f][_+1],b=h[f][_],y=h[f+1][_],T=h[f+1][_+1];(f!==0||a>0)&&m.push(x,b,T),(f!==n-1||l<Math.PI)&&m.push(b,y,T)}this.setIndex(m),this.setAttribute("position",new Tt(g,3)),this.setAttribute("normal",new Tt(p,3)),this.setAttribute("uv",new Tt(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Mo=class i extends Yi{constructor(t=1,e=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},oi=class i extends ie{constructor(t=1,e=.4,n=12,r=48,s=2*Math.PI,a=0,o=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let l=[],c=[],h=[],u=[],d=new N,m=new N,g=new N;for(let p=0;p<=n;p++){let v=a+p/n*o;for(let f=0;f<=r;f++){let _=f/r*s;m.x=(t+e*Math.cos(v))*Math.cos(_),m.y=(t+e*Math.cos(v))*Math.sin(_),m.z=e*Math.sin(v),c.push(m.x,m.y,m.z),d.x=t*Math.cos(_),d.y=t*Math.sin(_),g.subVectors(m,d).normalize(),h.push(g.x,g.y,g.z),u.push(f/r),u.push(p/n)}}for(let p=1;p<=n;p++)for(let v=1;v<=r;v++){let f=(r+1)*p+v-1,_=(r+1)*(p-1)+v-1,x=(r+1)*(p-1)+v,b=(r+1)*p+v;l.push(f,_,b),l.push(_,x,b)}this.setIndex(l),this.setAttribute("position",new Tt(c,3)),this.setAttribute("normal",new Tt(h,3)),this.setAttribute("uv",new Tt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},bo=class i extends ie{constructor(t=1,e=.4,n=64,r=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:r,p:s,q:a},n=Math.floor(n),r=Math.floor(r);let o=[],l=[],c=[],h=[],u=new N,d=new N,m=new N,g=new N,p=new N,v=new N,f=new N;for(let x=0;x<=n;++x){let b=x/n*s*Math.PI*2;_(b,s,a,t,m),_(b+.01,s,a,t,g),v.subVectors(g,m),f.addVectors(g,m),p.crossVectors(v,f),f.crossVectors(p,v),p.normalize(),f.normalize();for(let y=0;y<=r;++y){let T=y/r*Math.PI*2,C=-e*Math.cos(T),U=e*Math.sin(T);u.x=m.x+(C*f.x+U*p.x),u.y=m.y+(C*f.y+U*p.y),u.z=m.z+(C*f.z+U*p.z),l.push(u.x,u.y,u.z),d.subVectors(u,m).normalize(),c.push(d.x,d.y,d.z),h.push(x/n),h.push(y/r)}}for(let x=1;x<=n;x++)for(let b=1;b<=r;b++){let y=(r+1)*(x-1)+(b-1),T=(r+1)*x+(b-1),C=(r+1)*x+b,U=(r+1)*(x-1)+b;o.push(y,T,U),o.push(T,C,U)}function _(x,b,y,T,C){let U=Math.cos(x),w=Math.sin(x),G=y/b*x,F=Math.cos(G);C.x=T*(2+F)*.5*U,C.y=T*(2+F)*w*.5,C.z=T*Math.sin(G)*.5}this.setIndex(o),this.setAttribute("position",new Tt(l,3)),this.setAttribute("normal",new Tt(c,3)),this.setAttribute("uv",new Tt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},Fn=class i extends ie{constructor(t=new fr(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:r,closed:s};let a=t.computeFrenetFrames(e,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new N,l=new N,c=new mt,h=new N,u=[],d=[],m=[],g=[];function p(v){h=t.getPointAt(v/e,h);let f=a.normals[v],_=a.binormals[v];for(let x=0;x<=r;x++){let b=x/r*Math.PI*2,y=Math.sin(b),T=-Math.cos(b);l.x=T*f.x+y*_.x,l.y=T*f.y+y*_.y,l.z=T*f.z+y*_.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let v=0;v<e;v++)p(v);p(s===!1?e:0),function(){for(let v=0;v<=e;v++)for(let f=0;f<=r;f++)c.x=v/e,c.y=f/r,m.push(c.x,c.y)}(),function(){for(let v=1;v<=e;v++)for(let f=1;f<=r;f++){let _=(r+1)*(v-1)+(f-1),x=(r+1)*v+(f-1),b=(r+1)*v+f,y=(r+1)*(v-1)+f;g.push(_,x,y),g.push(x,b,y)}}()})(),this.setIndex(g),this.setAttribute("position",new Tt(u,3)),this.setAttribute("normal",new Tt(d,3)),this.setAttribute("uv",new Tt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new go[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},So=class extends ie{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,r=new N,s=new N;if(t.index!==null){let a=t.attributes.position,o=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start;for(let m=d,g=d+u.count;m<g;m+=3)for(let p=0;p<3;p++){let v=o.getX(m+p),f=o.getX(m+(p+1)%3);r.fromBufferAttribute(a,v),s.fromBufferAttribute(a,f),vu(r,s,n)===!0&&(e.push(r.x,r.y,r.z),e.push(s.x,s.y,s.z))}}}else{let a=t.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;r.fromBufferAttribute(a,h),s.fromBufferAttribute(a,u),vu(r,s,n)===!0&&(e.push(r.x,r.y,r.z),e.push(s.x,s.y,s.z))}}this.setAttribute("position",new Tt(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function vu(i,t,e){let n=`${i.x},${i.y},${i.z}-${t.x},${t.y},${t.z}`,r=`${t.x},${t.y},${t.z}-${i.x},${i.y},${i.z}`;return e.has(n)!==!0&&e.has(r)!==!0&&(e.add(n),e.add(r),!0)}var og=Object.freeze({__proto__:null,BoxGeometry:An,CapsuleGeometry:co,CircleGeometry:qi,ConeGeometry:ho,CylinderGeometry:Yn,DodecahedronGeometry:uo,EdgesGeometry:po,ExtrudeGeometry:mn,IcosahedronGeometry:_o,LatheGeometry:is,OctahedronGeometry:vo,PlaneGeometry:Je,PolyhedronGeometry:Yi,RingGeometry:yo,ShapeGeometry:xo,SphereGeometry:rs,TetrahedronGeometry:Mo,TorusGeometry:oi,TorusKnotGeometry:bo,TubeGeometry:Fn,WireframeGeometry:So});function Sr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(Ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function hn(i){let t={};for(let e=0;e<i.length;e++){let n=Sr(i[e]);for(let r in n)t[r]=n[r]}return t}function gh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var fd={clone:Sr,merge:hn},Cn=class extends Ai{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Sr(t.uniforms),this.uniformsGroups=function(e){let n=[];for(let r=0;r<e.length;r++)n.push(e[r].clone());return n}(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?e.uniforms[r]={type:"t",value:s.toJSON(t).uuid}:s&&s.isColor?e.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?e.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?e.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?e.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?e.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?e.uniforms[r]={type:"m4",value:s.toArray()}:e.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},To=class extends Cn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},tn=class extends Ai{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Se=class extends tn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new mt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Kt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Vt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Vt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Vt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var la=class extends Ai{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Eo=class extends Ai{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},wo=class extends Ai{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ka(i,t){return i&&i.constructor!==t?typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i):i}var Ki=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],s=e[n-1];n:{t:{let a;e:{i:if(!(t<r)){for(let o=n+2;;){if(r===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=e[++n],t<r)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=e[--n-1],t>=s)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(r=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=t*r;for(let a=0;a!==r;++a)e[a]=n[s+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ao=class extends Ki{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ql,endingEnd:Ql}}intervalChanged_(t,e,n){let r=this.parameterPositions,s=t-2,a=t+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case tc:s=t,o=2*e-n;break;case ec:s=r.length-2,o=e+r[s]-r[s+1];break;default:s=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case tc:a=t,l=2*n-e;break;case ec:a=1,l=n+r[1]-r[0];break;default:a=t-1,l=e}let c=.5*(n-e),h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,m=this._weightNext,g=(n-e)/(r-e),p=g*g,v=p*g,f=-d*v+2*d*p-d*g,_=(1+d)*v+(-1.5-2*d)*p+(-.5+d)*g+1,x=(-1-m)*v+(1.5+m)*p+.5*g,b=m*v-m*p;for(let y=0;y!==o;++y)s[y]=f*a[h+y]+_*a[c+y]+x*a[l+y]+b*a[u+y];return s}},Ro=class extends Ki{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(r-e),u=1-h;for(let d=0;d!==o;++d)s[d]=a[c+d]*u+a[l+d]*h;return s}},Co=class extends Ki{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},Po=class extends Ki{interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.settings||this.DefaultSettings_,u=h.inTangents,d=h.outTangents;if(!u||!d){let p=(n-e)/(r-e),v=1-p;for(let f=0;f!==o;++f)s[f]=a[c+f]*v+a[l+f]*p;return s}let m=2*o,g=t-1;for(let p=0;p!==o;++p){let v=a[c+p],f=a[l+p],_=g*m+2*p,x=d[_],b=d[_+1],y=t*m+2*p,T=u[y],C=u[y+1],U,w,G,F,P,R=(n-e)/(r-e);for(let O=0;O<8;O++){U=R*R,w=U*R,G=1-R,F=G*G,P=F*G;let J=P*e+3*F*R*x+3*G*U*T+w*r-n;if(Math.abs(J)<1e-10)break;let V=3*F*(x-e)+6*G*R*(T-x)+3*U*(r-T);if(Math.abs(V)<1e-10)break;R-=J/V,R=Math.max(0,Math.min(1,R))}s[p]=P*v+3*F*R*b+3*G*U*C+w*f}return s}},Tn=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ka(e,this.TimeBufferType),this.values=Ka(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ka(t.times,Array),values:Ka(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Co(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ro(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ao(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Po(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.settings=this.settings),e}setInterpolation(t){let e;switch(t){case Hs:e=this.InterpolantFactoryMethodDiscrete;break;case io:e=this.InterpolantFactoryMethodLinear;break;case to:e=this.InterpolantFactoryMethodSmooth;break;case $l:e=this.InterpolantFactoryMethodBezier}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(t===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return Ft("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hs;case this.InterpolantFactoryMethodLinear:return io;case this.InterpolantFactoryMethodSmooth:return to;case this.InterpolantFactoryMethodBezier:return $l}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t}return this}trim(t,e){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<t;)++s;for(;a!==-1&&n[a]>e;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ut("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,s=n.length;s===0&&(Ut("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ut("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ut("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(r!==void 0&&Mp(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){Ut("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===to,s=t.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=t[o];if(c!==t[o+1]&&(o!==1||c!==t[0]))if(r)l=!0;else{let h=o*n,u=h-n,d=h+n;for(let m=0;m!==n;++m){let g=e[h+m];if(g!==e[u+m]||g!==e[d+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*n,u=a*n;for(let d=0;d!==n;++d)e[u+d]=e[h+d]}++a}}if(s>0){t[a]=t[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=new this.constructor(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}};Tn.prototype.ValueTypeName="",Tn.prototype.TimeBufferType=Float32Array,Tn.prototype.ValueBufferType=Float32Array,Tn.prototype.DefaultInterpolation=io;var Vi=class extends Tn{constructor(t,e,n){super(t,e,n)}};Vi.prototype.ValueTypeName="bool",Vi.prototype.ValueBufferType=Array,Vi.prototype.DefaultInterpolation=Hs,Vi.prototype.InterpolantFactoryMethodLinear=void 0,Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Io=class extends Tn{constructor(t,e,n,r){super(t,e,n,r)}};Io.prototype.ValueTypeName="color";var Lo=class extends Tn{constructor(t,e,n,r){super(t,e,n,r)}};Lo.prototype.ValueTypeName="number";var Do=class extends Ki{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(r-e),c=t*o;for(let h=c+o;c!==h;c+=4)Ze.slerpFlat(s,0,a,c-o,a,c,l);return s}},ca=class extends Tn{constructor(t,e,n,r){super(t,e,n,r)}InterpolantFactoryMethodLinear(t){return new Do(this.times,this.values,this.getValueSize(),t)}};ca.prototype.ValueTypeName="quaternion",ca.prototype.InterpolantFactoryMethodSmooth=void 0;var Hi=class extends Tn{constructor(t,e,n){super(t,e,n)}};Hi.prototype.ValueTypeName="string",Hi.prototype.ValueBufferType=Array,Hi.prototype.DefaultInterpolation=Hs,Hi.prototype.InterpolantFactoryMethodLinear=void 0,Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var No=class extends Tn{constructor(t,e,n,r){super(t,e,n,r)}};No.prototype.ValueTypeName="vector";var Uo=class{constructor(t,e,n){let r=this,s,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,a===!1&&r.onStart!==void 0&&r.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,l),o===l&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let m=c[u],g=c[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},gd=new Uo,Fo=class{constructor(t){this.manager=t!==void 0?t:gd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Fo.DEFAULT_MATERIAL_NAME="__DEFAULT";var ss=class extends Oe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ha=class extends ss{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Jl=new Qt,yu=new N,xu=new N,Oo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.mapType=Pn,this.map=null,this.mapPass=null,this.matrix=new Qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xi,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;yu.setFromMatrixPosition(t.matrixWorld),e.position.copy(yu),xu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(xu),e.updateMatrixWorld(),Jl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jl,e.coordinateSystem,e.reversedDepth),e.coordinateSystem===Zr||e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Jl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},$a=new N,Qa=new Ze,ni=new N,as=class extends Oe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qt,this.projectionMatrix=new Qt,this.projectionMatrixInverse=new Qt,this.coordinateSystem=wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose($a,Qa,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($a,Qa,ni.set(1,1,1)).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorld.decompose($a,Qa,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($a,Qa,ni.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ki=new N,Mu=new mt,bu=new mt,$e=class extends as{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=2*Kr*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(.5*qr*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return 2*Kr*Math.atan(Math.tan(.5*qr*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ki.x,ki.y).multiplyScalar(-t/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ki.x,ki.y).multiplyScalar(-t/ki.z)}getViewSize(t,e){return this.getViewBounds(t,Mu,bu),e.subVectors(bu,Mu)}setViewOffset(t,e,n,r,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(.5*qr*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,e-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var lc=class extends Oo{constructor(){super(new $e(90,1,.5,500)),this.isPointLightShadow=!0}},ua=class extends ss{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new lc}get power(){return 4*this.intensity*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},os=class extends as{constructor(t=-1,e=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-t,a=n+t,o=r+e,l=r-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},cc=class extends Oo{constructor(){super(new os(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_r=class extends ss{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.shadow=new cc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var lg=new Qt,cg=new Qt,hg=new Qt;var Xr=-90,Bo=class extends Oe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new $e(Xr,1,t,e);r.layers=this.layers,this.add(r);let s=new $e(Xr,1,t,e);s.layers=this.layers,this.add(s);let a=new $e(Xr,1,t,e);a.layers=this.layers,this.add(a);let o=new $e(Xr,1,t,e);o.layers=this.layers,this.add(o);let l=new $e(Xr,1,t,e);l.layers=this.layers,this.add(l);let c=new $e(Xr,1,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,r,s,a,o,l]=e;for(let c of e)this.remove(c);if(t===wi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(t!==Zr)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let p=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let v=!1;v=t.isWebGLRenderer===!0?t.state.buffers.depth.getReversed():t.reversedDepthBuffer,t.setRenderTarget(n,0,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.generateMipmaps=p,t.setRenderTarget(n,5,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,m),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},zo=class extends $e{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var ug=new N,dg=new Ze,pg=new N,mg=new N,fg=new N;var gg=new N,_g=new Ze,vg=new N,yg=new N;var _h="\\[\\]\\.:\\/",$p=new RegExp("["+_h+"]","g"),Kl="[^"+_h+"]",Qp="[^"+_h.replace("\\.","")+"]",tm=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Kl)+/(WCOD+)?/.source.replace("WCOD",Qp)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kl)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kl)+"$"),em=["material","materials","bones","map"],Me=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace($p,"")}static parseTrackName(t){let e=tm.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);em.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t)return void Ft("PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material)return void Ut("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!t.material.materials)return void Ut("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);t=t.material.materials;break;case"bones":if(!t.skeleton)return void Ut("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material)return void Ut("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!t.material.map)return void Ut("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);t=t.material.map;break;default:if(t[n]===void 0)return void Ut("PropertyBinding: Can not bind to objectName of node undefined.",this);t=t[n]}if(c!==void 0){if(t[c]===void 0)return void Ut("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);t=t[c]}}let a=t[r];if(a===void 0)return void Ut("PropertyBinding: Trying to update property for track: "+e.nodeName+"."+r+" but it wasn't found.",t);let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry)return void Ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!t.geometry.morphAttributes)return void Ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Me.Composite=class{constructor(i,t,e){let n=e||Me.parseTrackName(t);this._targetGroup=i,this._bindings=i.subscribe_(t,n)}getValue(i,t){this.bind();let e=this._targetGroup.nCachedObjects_,n=this._bindings[e];n!==void 0&&n.getValue(i,t)}setValue(i,t){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=e.length;n!==r;++n)e[n].setValue(i,t)}bind(){let i=this._bindings;for(let t=this._targetGroup.nCachedObjects_,e=i.length;t!==e;++t)i[t].bind()}unbind(){let i=this._bindings;for(let t=this._targetGroup.nCachedObjects_,e=i.length;t!==e;++t)i[t].unbind()}},Me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Me.prototype.GetterByBindingType=[Me.prototype._getValue_direct,Me.prototype._getValue_array,Me.prototype._getValue_arrayElement,Me.prototype._getValue_toArray],Me.prototype.SetterByBindingTypeAndVersioning=[[Me.prototype._setValue_direct,Me.prototype._setValue_direct_setNeedsUpdate,Me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_array,Me.prototype._setValue_array_setNeedsUpdate,Me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_arrayElement,Me.prototype._setValue_arrayElement_setNeedsUpdate,Me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_fromArray,Me.prototype._setValue_fromArray_setNeedsUpdate,Me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xg=new Float32Array(1);var Su=new Qt,da=class{constructor(t,e,n=0,r=1/0){this.ray=new ai(t,e),this.near=n,this.far=r,this.camera=null,this.layers=new Qr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ut("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Su.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Su),this}intersectObject(t,e=!0,n=[]){return hc(t,this,n,e),n.sort(Tu),n}intersectObjects(t,e=!0,n=[]){for(let r=0,s=t.length;r<s;r++)hc(t[r],this,n,e);return n.sort(Tu),n}};function Tu(i,t){return i.distance-t.distance}function hc(i,t,e,n){let r=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)hc(s[a],t,e,!0)}}var ls=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Kt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Kt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Mg=new mt;var bg=new N,Sg=new N,Tg=new N,Eg=new N,wg=new N,Ag=new N,Rg=new N;var Cg=new N;var Pg=new N,Ig=new Qt,Lg=new Qt;var Dg=new N,Ng=new Vt,Ug=new Vt;var Fg=new N,Og=new N,Bg=new N;var zg=new N,Gg=new as;var kg=new Be;var Vg=new N;var pa=class extends si{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){t!==void 0?(this.domElement!==null&&this.disconnect(),this.domElement=t):Ft("Controls: connect() now requires an element.")}disconnect(){}dispose(){}update(){}};function vh(i,t,e,n){let r=function(s){switch(s){case Pn:case Cc:return{byteLength:1,components:1};case ps:case Pc:case ci:return{byteLength:2,components:1};case jo:case qo:return{byteLength:2,components:4};case Pi:case Xo:case On:return{byteLength:4,components:1};case Ic:case Lc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}(n);switch(e){case 1021:return i*t;case Yo:case Zo:return i*t/r.components*r.byteLength;case 1030:case 1031:return i*t*2/r.components*r.byteLength;case 1022:return i*t*3/r.components*r.byteLength;case Jn:case 1033:return i*t*4/r.components*r.byteLength;case 33776:case 33777:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(i,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(i,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:case 37808:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(i/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(i/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:eo}})),typeof window<"u"&&(window.__THREE__?Ft("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=eo);function zd(){let i=null,t=!1,e=null,n=null;function r(s,a){e(s,a),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function nm(i){let t=new WeakMap;return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(e){e.isInterleavedBufferAttribute&&(e=e.data);let n=t.get(e);n&&(i.deleteBuffer(n.buffer),t.delete(e))},update:function(e,n){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let s=t.get(e);return void((!s||s.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version}))}let r=t.get(e);if(r===void 0)t.set(e,function(s,a){let o=s.array,l=s.usage,c=o.byteLength,h=i.createBuffer(),u;if(i.bindBuffer(a,h),i.bufferData(a,o,l),s.onUploadCallback(),o instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)u=i.HALF_FLOAT;else if(o instanceof Uint16Array)u=s.isFloat16BufferAttribute?i.HALF_FLOAT:i.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=i.SHORT;else if(o instanceof Uint32Array)u=i.UNSIGNED_INT;else if(o instanceof Int32Array)u=i.INT;else if(o instanceof Int8Array)u=i.BYTE;else if(o instanceof Uint8Array)u=i.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=i.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:c}}(e,n));else if(r.version<e.version){if(r.size!==e.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let l=a.array,c=a.updateRanges;if(i.bindBuffer(o,s),c.length===0)i.bufferSubData(o,0,l);else{c.sort((u,d)=>u.start-d.start);let h=0;for(let u=1;u<c.length;u++){let d=c[h],m=c[u];m.start<=d.start+d.count+1?d.count=Math.max(d.count,m.start+m.count-d.start):(++h,c[h]=m)}c.length=h+1;for(let u=0,d=c.length;u<d;u++){let m=c[u];i.bufferSubData(o,m.start*l.BYTES_PER_ELEMENT,l,m.start,m.count)}a.clearUpdateRanges()}a.onUploadCallback()})(r.buffer,e,n),r.version=e.version}}}}var te={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Mt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},ui={basic:{uniforms:hn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:hn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Vt(0)},envMapIntensity:{value:1}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:hn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:hn([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:hn([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:hn([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:hn([Mt.points,Mt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:hn([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:hn([Mt.common,Mt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:hn([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:hn([Mt.sprite,Mt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distance:{uniforms:hn([Mt.common,Mt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distance_vert,fragmentShader:te.distance_frag},shadow:{uniforms:hn([Mt.lights,Mt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};ui.physical={uniforms:hn([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var nl={r:0,b:0,g:0},Tr=new _n,im=new Qt;function rm(i,t,e,n,r,s){let a=new Vt(0),o,l,c=r===!0?0:1,h=null,u=0,d=null;function m(p){let v=p.isScene===!0?p.background:null;if(v&&v.isTexture){let f=p.backgroundBlurriness>0;v=t.get(v,f)}return v}function g(p,v){p.getRGB(nl,gh(i)),e.buffers.color.setClear(nl.r,nl.g,nl.b,v,s)}return{getClearColor:function(){return a},setClearColor:function(p,v=1){a.set(p),c=v,g(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(p){c=p,g(a,c)},render:function(p){let v=!1,f=m(p);f===null?g(a,c):f&&f.isColor&&(g(f,1),v=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?e.buffers.color.setClear(0,0,0,1,s):_==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))},addToRenderList:function(p,v){let f=m(v);f&&(f.isCubeTexture||f.mapping===_a)?(l===void 0&&(l=new Gt(new An(1,1,1),new Cn({name:"BackgroundCubeMaterial",uniforms:Sr(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(_,x,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),Tr.copy(v.backgroundRotation),Tr.x*=-1,Tr.y*=-1,Tr.z*=-1,f.isCubeTexture&&f.isRenderTargetTexture===!1&&(Tr.y*=-1,Tr.z*=-1),l.material.uniforms.envMap.value=f,l.material.uniforms.flipEnvMap.value=f.isCubeTexture&&f.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(im.makeRotationFromEuler(Tr)),l.material.toneMapped=ae.getTransfer(f.colorSpace)!==ce,h===f&&u===f.version&&d===i.toneMapping||(l.material.needsUpdate=!0,h=f,u=f.version,d=i.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null)):f&&f.isTexture&&(o===void 0&&(o=new Gt(new Je(2,2),new Cn({name:"BackgroundMaterial",uniforms:Sr(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:hs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=f,o.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,o.material.toneMapped=ae.getTransfer(f.colorSpace)!==ce,f.matrixAutoUpdate===!0&&f.updateMatrix(),o.material.uniforms.uvTransform.value.copy(f.matrix),h===f&&u===f.version&&d===i.toneMapping||(o.material.needsUpdate=!0,h=f,u=f.version,d=i.toneMapping),o.layers.enableAll(),p.unshift(o,o.geometry,o.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0)}}}function sm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=c(null),s=r,a=!1;function o(f){return i.bindVertexArray(f)}function l(f){return i.deleteVertexArray(f)}function c(f){let _=[],x=[],b=[];for(let y=0;y<e;y++)_[y]=0,x[y]=0,b[y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:_,enabledAttributes:x,attributeDivisors:b,object:f,attributes:{},index:null}}function h(){let f=s.newAttributes;for(let _=0,x=f.length;_<x;_++)f[_]=0}function u(f){d(f,0)}function d(f,_){let x=s.newAttributes,b=s.enabledAttributes,y=s.attributeDivisors;x[f]=1,b[f]===0&&(i.enableVertexAttribArray(f),b[f]=1),y[f]!==_&&(i.vertexAttribDivisor(f,_),y[f]=_)}function m(){let f=s.newAttributes,_=s.enabledAttributes;for(let x=0,b=_.length;x<b;x++)_[x]!==f[x]&&(i.disableVertexAttribArray(x),_[x]=0)}function g(f,_,x,b,y,T,C){C===!0?i.vertexAttribIPointer(f,_,x,y,T):i.vertexAttribPointer(f,_,x,b,y,T)}function p(){v(),a=!0,s!==r&&(s=r,o(s.object))}function v(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(f,_,x,b,y){let T=!1,C=function(U,w,G,F){let P=F.wireframe===!0,R=n[w.id];R===void 0&&(R={},n[w.id]=R);let O=U.isInstancedMesh===!0?U.id:0,J=R[O];J===void 0&&(J={},R[O]=J);let V=J[G.id];V===void 0&&(V={},J[G.id]=V);let E=V[P];return E===void 0&&(E=c(i.createVertexArray()),V[P]=E),E}(f,b,x,_);s!==C&&(s=C,o(s.object)),T=function(U,w,G,F){let P=s.attributes,R=w.attributes,O=0,J=G.getAttributes();for(let V in J)if(J[V].location>=0){let E=P[V],X=R[V];if(X===void 0&&(V==="instanceMatrix"&&U.instanceMatrix&&(X=U.instanceMatrix),V==="instanceColor"&&U.instanceColor&&(X=U.instanceColor)),E===void 0||E.attribute!==X||X&&E.data!==X.data)return!0;O++}return s.attributesNum!==O||s.index!==F}(f,b,x,y),T&&function(U,w,G,F){let P={},R=w.attributes,O=0,J=G.getAttributes();for(let V in J)if(J[V].location>=0){let E=R[V];E===void 0&&(V==="instanceMatrix"&&U.instanceMatrix&&(E=U.instanceMatrix),V==="instanceColor"&&U.instanceColor&&(E=U.instanceColor));let X={};X.attribute=E,E&&E.data&&(X.data=E.data),P[V]=X,O++}s.attributes=P,s.attributesNum=O,s.index=F}(f,b,x,y),y!==null&&t.update(y,i.ELEMENT_ARRAY_BUFFER),(T||a)&&(a=!1,function(U,w,G,F){h();let P=F.attributes,R=G.getAttributes(),O=w.defaultAttributeValues;for(let J in R){let V=R[J];if(V.location>=0){let E=P[J];if(E===void 0&&(J==="instanceMatrix"&&U.instanceMatrix&&(E=U.instanceMatrix),J==="instanceColor"&&U.instanceColor&&(E=U.instanceColor)),E!==void 0){let X=E.normalized,nt=E.itemSize,Q=t.get(E);if(Q===void 0)continue;let H=Q.buffer,Y=Q.type,j=Q.bytesPerElement,W=Y===i.INT||Y===i.UNSIGNED_INT||E.gpuType===Xo;if(E.isInterleavedBufferAttribute){let L=E.data,K=L.stride,et=E.offset;if(L.isInstancedInterleavedBuffer){for(let S=0;S<V.locationSize;S++)d(V.location+S,L.meshPerAttribute);U.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=L.meshPerAttribute*L.count)}else for(let S=0;S<V.locationSize;S++)u(V.location+S);i.bindBuffer(i.ARRAY_BUFFER,H);for(let S=0;S<V.locationSize;S++)g(V.location+S,nt/V.locationSize,Y,X,K*j,(et+nt/V.locationSize*S)*j,W)}else{if(E.isInstancedBufferAttribute){for(let L=0;L<V.locationSize;L++)d(V.location+L,E.meshPerAttribute);U.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=E.meshPerAttribute*E.count)}else for(let L=0;L<V.locationSize;L++)u(V.location+L);i.bindBuffer(i.ARRAY_BUFFER,H);for(let L=0;L<V.locationSize;L++)g(V.location+L,nt/V.locationSize,Y,X,nt*j,nt/V.locationSize*L*j,W)}}else if(O!==void 0){let X=O[J];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(V.location,X);break;case 3:i.vertexAttrib3fv(V.location,X);break;case 4:i.vertexAttrib4fv(V.location,X);break;default:i.vertexAttrib1fv(V.location,X)}}}}m()}(f,_,x,b),y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(y).buffer))},reset:p,resetDefaultState:v,dispose:function(){p();for(let f in n){let _=n[f];for(let x in _){let b=_[x];for(let y in b){let T=b[y];for(let C in T)l(T[C].object),delete T[C];delete b[y]}}delete n[f]}},releaseStatesOfGeometry:function(f){if(n[f.id]===void 0)return;let _=n[f.id];for(let x in _){let b=_[x];for(let y in b){let T=b[y];for(let C in T)l(T[C].object),delete T[C];delete b[y]}}delete n[f.id]},releaseStatesOfObject:function(f){for(let _ in n){let x=n[_],b=f.isInstancedMesh===!0?f.id:0,y=x[b];if(y!==void 0){for(let T in y){let C=y[T];for(let U in C)l(C[U].object),delete C[U];delete y[T]}delete x[b],Object.keys(x).length===0&&delete n[_]}}},releaseStatesOfProgram:function(f){for(let _ in n){let x=n[_];for(let b in x){let y=x[b];if(y[f.id]===void 0)continue;let T=y[f.id];for(let C in T)l(T[C].object),delete T[C];delete y[f.id]}}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:m}}function am(i,t,e){let n;function r(s,a,o){o!==0&&(i.drawArraysInstanced(n,s,a,o),e.update(a,n,o))}this.setMode=function(s){n=s},this.render=function(s,a){i.drawArrays(n,s,a),e.update(a,n,1)},this.renderInstances=r,this.renderMultiDraw=function(s,a,o){if(o===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,s,0,a,0,o);let l=0;for(let c=0;c<o;c++)l+=a[c];e.update(l,n,1)},this.renderMultiDrawInstances=function(s,a,o,l){if(o===0)return;let c=t.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<s.length;h++)r(s[h],a[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(n,s,0,a,0,l,0,o);let h=0;for(let u=0;u<o;u++)h+=a[u]*l[u];e.update(h,n,1)}}}function om(i,t,e,n){let r;function s(l){if(l==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";l="mediump"}return l==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=e.precision!==void 0?e.precision:"highp",o=s(a);return o!==a&&(Ft("WebGLRenderer:",a,"not supported, using",o,"instead."),a=o),{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let l=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(l.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:s,textureFormatReadable:function(l){return l===Jn||n.convert(l)===i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(l){let c=l===ci&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(l!==Pn&&n.convert(l)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&l!==On&&!c)},precision:a,logarithmicDepthBuffer:e.logarithmicDepthBuffer===!0,reversedDepthBuffer:e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),maxTextures:i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),maxVertexTextures:i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),maxTextureSize:i.getParameter(i.MAX_TEXTURE_SIZE),maxCubemapSize:i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:i.getParameter(i.MAX_VERTEX_ATTRIBS),maxVertexUniforms:i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:i.getParameter(i.MAX_VARYING_VECTORS),maxFragmentUniforms:i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),maxSamples:i.getParameter(i.MAX_SAMPLES),samples:i.getParameter(i.SAMPLES)}}function lm(i){let t=this,e=null,n=0,r=!1,s=!1,a=new Nn,o=new $t,l={value:null,needsUpdate:!1};function c(h,u,d,m){let g=h!==null?h.length:0,p=null;if(g!==0){if(p=l.value,m!==!0||p===null){let v=d+4*g,f=u.matrixWorldInverse;o.getNormalMatrix(f),(p===null||p.length<v)&&(p=new Float32Array(v));for(let _=0,x=d;_!==g;++_,x+=4)a.copy(h[_]).applyMatrix4(f,o),a.normal.toArray(p,x),p[x+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,p}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||n!==0||r;return r=u,n=h.length,d},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){e=c(h,u,0)},this.setState=function(h,u,d){let m=h.clippingPlanes,g=h.clipIntersection,p=h.clipShadows,v=i.get(h);if(!r||m===null||m.length===0||s&&!p)s?c(null):function(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}();else{let f=s?0:n,_=4*f,x=v.clippingState||null;l.value=x,x=c(m,u,_,d);for(let b=0;b!==_;++b)x[b]=e[b];v.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=f}}}var _d=[.125,.215,.35,.446,.526,.582],ya=20,xa=new os,vd=new Vt,yh=null,xh=0,Mh=0,bh=!1,cm=new N,vs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,r=100,s={}){let{size:a=256,position:o=cm}=s;yh=this._renderer.getRenderTarget(),xh=this._renderer.getActiveCubeFace(),Mh=this._renderer.getActiveMipmapLevel(),bh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,r,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Md(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(yh,xh,Mh),this._renderer.xr.enabled=bh,t.scissorTest=!1,gs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ds||t.mapping===vr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),yh=this._renderer.getRenderTarget(),xh=this._renderer.getActiveCubeFace(),Mh=this._renderer.getActiveMipmapLevel(),bh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ye,minFilter:Ye,generateMipmaps:!1,type:ci,format:Jn,colorSpace:pr,depthBuffer:!1},r=yd(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yd(t,e,n);let{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=function(a){let o=[],l=[],c=[],h=a,u=a-4+1+_d.length;for(let d=0;d<u;d++){let m=Math.pow(2,h);o.push(m);let g=1/m;d>a-4?g=_d[d-a+4-1]:d===0&&(g=0),l.push(g);let p=1/(m-2),v=-p,f=1+p,_=[v,v,f,v,f,f,v,v,f,f,v,f],x=6,b=6,y=3,T=2,C=1,U=new Float32Array(y*b*x),w=new Float32Array(T*b*x),G=new Float32Array(C*b*x);for(let P=0;P<x;P++){let R=P%3*2/3-1,O=P>2?0:-1,J=[R,O,0,R+2/3,O,0,R+2/3,O+1,0,R,O,0,R+2/3,O+1,0,R,O+1,0];U.set(J,y*b*P),w.set(_,T*b*P);let V=[P,P,P,P,P,P];G.set(V,C*b*P)}let F=new ie;F.setAttribute("position",new an(U,y)),F.setAttribute("uv",new an(w,T)),F.setAttribute("faceIndex",new an(G,C)),c.push(new Gt(F,null)),h>4&&h--}return{lodMeshes:c,sizeLods:o,sigmas:l}}(s)),this._blurMaterial=function(a,o,l){let c=new Float32Array(ya),h=new N(0,1,0);return new Cn({name:"SphericalGaussianBlur",defines:{n:ya,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:rl(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}(s,t,e),this._ggxMaterial=function(a,o,l){return new Cn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:256,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:rl(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}(s,t,e)}return r}_compileMaterial(t){let e=new Gt(new ie,t);this._renderer.compile(e,xa)}_sceneToCubeUV(t,e,n,r,s){let a=new $e(90,1,e,n),o=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],c=this._renderer,h=c.autoClear,u=c.toneMapping;c.getClearColor(vd),c.toneMapping=Zn,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Gt(new An,new Ri({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,m=d.material,g=!1,p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,g=!0):(m.color.copy(vd),g=!0);for(let v=0;v<6;v++){let f=v%3;f===0?(a.up.set(0,o[v],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x+l[v],s.y,s.z)):f===1?(a.up.set(0,0,o[v]),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y+l[v],s.z)):(a.up.set(0,o[v],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y,s.z+l[v]));let _=this._cubeSize;gs(r,f*_,v>2?_:0,_,_),c.setRenderTarget(r),g&&c.render(d,a),c.render(t,a)}c.toneMapping=u,c.autoClear=h,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,r=t.mapping===ds||t.mapping===vr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Md()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xd());let s=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=s,s.uniforms.envMap.value=t;let o=this._cubeSize;gs(e,0,0,3*o,2*o),n.setRenderTarget(e),n.render(a,xa)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(t,s-1,s);e.autoClear=n}_applyGGXFilter(t,e,n){let r=this._renderer,s=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),u=Math.sqrt(c*c-h*h)*(0+1.25*c),{_lodMax:d}=this,m=this._sizeLods[n],g=3*m*(n>d-4?n-d+4:0),p=4*(this._cubeSize-m);l.envMap.value=t.texture,l.roughness.value=u,l.mipInt.value=d-e,gs(s,g,p,3*m,2*m),r.setRenderTarget(s),r.render(o,xa),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=d-n,gs(t,g,p,3*m,2*m),r.setRenderTarget(t),r.render(o,xa)}_blur(t,e,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,r,"latitudinal",s),this._halfBlur(a,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&Ut("blur direction must be either latitudinal or longitudinal!");let h=this._lodMeshes[r];h.material=c;let u=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*d):2*Math.PI/39,g=s/m,p=isFinite(s)?1+Math.floor(3*g):ya;p>ya&&Ft(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to 20`);let v=[],f=0;for(let b=0;b<ya;++b){let y=b/g,T=Math.exp(-y*y/2);v.push(T),b===0?f+=T:b<p&&(f+=2*T)}for(let b=0;b<v.length;b++)v[b]=v[b]/f;u.envMap.value=t.texture,u.samples.value=p,u.weights.value=v,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=m,u.mipInt.value=_-n;let x=this._sizeLods[r];gs(e,3*x*(r>_-4?r-_+4:0),4*(this._cubeSize-x),3*x,2*x),l.setRenderTarget(e),l.render(h,xa)}};function yd(i,t,e){let n=new En(i,t,e);return n.texture.mapping=_a,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function gs(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function xd(){return new Cn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:rl(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function Md(){return new Cn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:li,depthTest:!1,depthWrite:!1})}function rl(){return`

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
	`}var sl=class extends En{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new $s(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new An(5,5,5),s=new Cn({name:"CubemapFromEquirect",uniforms:Sr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:li});s.uniforms.tEquirect.value=e;let a=new Gt(r,s),o=e.minFilter;return e.minFilter===yr&&(e.minFilter=Ye),new Bo(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,r);t.setRenderTarget(s)}};function hm(i){let t=new WeakMap,e=new WeakMap,n=null;function r(o,l){return l===Vo?o.mapping=ds:l===Ho&&(o.mapping=vr),o}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(o){let l=o.target;l.removeEventListener("dispose",a);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}return{get:function(o,l=!1){return o==null?null:l?function(c){if(c&&c.isTexture){let h=c.mapping,u=h===Vo||h===Ho,d=h===ds||h===vr;if(u||d){let m=e.get(c),g=m!==void 0?m.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==g)return n===null&&(n=new vs(i)),m=u?n.fromEquirectangular(c,m):n.fromCubemap(c,m),m.texture.pmremVersion=c.pmremVersion,e.set(c,m),m.texture;if(m!==void 0)return m.texture;{let p=c.image;return u&&p&&p.height>0||d&&p&&function(v){let f=0,_=6;for(let x=0;x<_;x++)v[x]!==void 0&&f++;return f===_}(p)?(n===null&&(n=new vs(i)),m=u?n.fromEquirectangular(c):n.fromCubemap(c),m.texture.pmremVersion=c.pmremVersion,e.set(c,m),c.addEventListener("dispose",a),m.texture):null}}}return c}(o):function(c){if(c&&c.isTexture){let h=c.mapping;if(h===Vo||h===Ho){if(t.has(c))return r(t.get(c).texture,c.mapping);{let u=c.image;if(u&&u.height>0){let d=new sl(u.height);return d.fromEquirectangularTexture(i,c),t.set(c,d),c.addEventListener("dispose",s),r(d.texture,c.mapping)}return null}}}return c}(o)},dispose:function(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}}}function um(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let r=i.getExtension(n);return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let r=e(n);return r===null&&js("WebGLRenderer: "+n+" extension not supported."),r}}}function dm(i,t,e,n){let r={},s=new WeakMap;function a(l){let c=l.target;c.index!==null&&t.remove(c.index);for(let u in c.attributes)t.remove(c.attributes[u]);c.removeEventListener("dispose",a),delete r[c.id];let h=s.get(c);h&&(t.remove(h),s.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,e.memory.geometries--}function o(l){let c=[],h=l.index,u=l.attributes.position,d=0;if(u===void 0)return;if(h!==null){let p=h.array;d=h.version;for(let v=0,f=p.length;v<f;v+=3){let _=p[v+0],x=p[v+1],b=p[v+2];c.push(_,x,x,b,b,_)}}else{let p=u.array;d=u.version;for(let v=0,f=p.length/3-1;v<f;v+=3){let _=v+0,x=v+1,b=v+2;c.push(_,x,x,b,b,_)}}let m=new(u.count>=65535?Zs:Ys)(c,1);m.version=d;let g=s.get(l);g&&t.remove(g),s.set(l,m)}return{get:function(l,c){return r[c.id]===!0||(c.addEventListener("dispose",a),r[c.id]=!0,e.memory.geometries++),c},update:function(l){let c=l.attributes;for(let h in c)t.update(c[h],i.ARRAY_BUFFER)},getWireframeAttribute:function(l){let c=s.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return s.get(l)}}}function pm(i,t,e){let n,r,s;function a(o,l,c){c!==0&&(i.drawElementsInstanced(n,l,r,o*s,c),e.update(l,n,c))}this.setMode=function(o){n=o},this.setIndex=function(o){r=o.type,s=o.bytesPerElement},this.render=function(o,l){i.drawElements(n,l,r,o*s),e.update(l,n,1)},this.renderInstances=a,this.renderMultiDraw=function(o,l,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,r,o,0,c);let h=0;for(let u=0;u<c;u++)h+=l[u];e.update(h,n,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)a(o[d]/s,l[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(n,l,0,r,o,0,h,0,c);let d=0;for(let m=0;m<c;m++)d+=l[m]*h[m];e.update(d,n,1)}}}function mm(i){let t={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:t,programs:null,autoReset:!0,reset:function(){t.calls=0,t.triangles=0,t.points=0,t.lines=0},update:function(e,n,r){switch(t.calls++,n){case i.TRIANGLES:t.triangles+=r*(e/3);break;case i.LINES:t.lines+=r*(e/2);break;case i.LINE_STRIP:t.lines+=r*(e-1);break;case i.LINE_LOOP:t.lines+=r*e;break;case i.POINTS:t.points+=r*e;break;default:Ut("WebGLInfo: Unknown draw mode:",n)}}}}function fm(i,t,e){let n=new WeakMap,r=new be;return{update:function(s,a,o){let l=s.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,u=n.get(a);if(u===void 0||u.count!==h){let U=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",U)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],f=a.morphAttributes.color||[],_=0;d===!0&&(_=1),m===!0&&(_=2),g===!0&&(_=3);let x=a.attributes.position.count*_,b=1;x>t.maxTextureSize&&(b=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let y=new Float32Array(x*b*4*h),T=new qs(y,x,b,h);T.type=On,T.needsUpdate=!0;let C=4*_;for(let w=0;w<h;w++){let G=p[w],F=v[w],P=f[w],R=x*b*4*w;for(let O=0;O<G.count;O++){let J=O*C;d===!0&&(r.fromBufferAttribute(G,O),y[R+J+0]=r.x,y[R+J+1]=r.y,y[R+J+2]=r.z,y[R+J+3]=0),m===!0&&(r.fromBufferAttribute(F,O),y[R+J+4]=r.x,y[R+J+5]=r.y,y[R+J+6]=r.z,y[R+J+7]=0),g===!0&&(r.fromBufferAttribute(P,O),y[R+J+8]=r.x,y[R+J+9]=r.y,y[R+J+10]=r.z,y[R+J+11]=P.itemSize===4?r.w:1)}}u={count:h,texture:T,size:new mt(x,b)},n.set(a,u),a.addEventListener("dispose",U)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",s.morphTexture,e);else{let d=0;for(let g=0;g<l.length;g++)d+=l[g];let m=a.morphTargetsRelative?1:1-d;o.getUniforms().setValue(i,"morphTargetBaseInfluence",m),o.getUniforms().setValue(i,"morphTargetInfluences",l)}o.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),o.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}}}function gm(i,t,e,n,r){let s=new WeakMap;function a(o){let l=o.target;l.removeEventListener("dispose",a),n.releaseStatesOfObject(l),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:function(o){let l=r.render.frame,c=o.geometry,h=t.get(o,c);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),o.isInstancedMesh&&(o.hasEventListener("dispose",a)===!1&&o.addEventListener("dispose",a),s.get(o)!==l&&(e.update(o.instanceMatrix,i.ARRAY_BUFFER),o.instanceColor!==null&&e.update(o.instanceColor,i.ARRAY_BUFFER),s.set(o,l))),o.isSkinnedMesh){let u=o.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return h},dispose:function(){s=new WeakMap}}}var _m={[bc]:"LINEAR_TONE_MAPPING",[Sc]:"REINHARD_TONE_MAPPING",[Tc]:"CINEON_TONE_MAPPING",[ga]:"ACES_FILMIC_TONE_MAPPING",[wc]:"AGX_TONE_MAPPING",[Ac]:"NEUTRAL_TONE_MAPPING",[Ec]:"CUSTOM_TONE_MAPPING"};function vm(i,t,e,n,r){let s=new En(t,e,{type:i,depthBuffer:n,stencilBuffer:r}),a=new En(t,e,{type:ci,depthBuffer:!1,stencilBuffer:!1}),o=new ie;o.setAttribute("position",new Tt([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new Tt([0,2,0,0,2,0],2));let l=new To({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new Gt(o,l),h=new os(-1,1,1,-1,0,1),u,d=null,m=null,g=!1,p=null,v=[],f=!1;this.setSize=function(_,x){s.setSize(_,x),a.setSize(_,x);for(let b=0;b<v.length;b++){let y=v[b];y.setSize&&y.setSize(_,x)}},this.setEffects=function(_){v=_,f=v.length>0&&v[0].isRenderPass===!0;let x=s.width,b=s.height;for(let y=0;y<v.length;y++){let T=v[y];T.setSize&&T.setSize(x,b)}},this.begin=function(_,x){if(g||_.toneMapping===Zn&&v.length===0)return!1;if(p=x,x!==null){let b=x.width,y=x.height;s.width===b&&s.height===y||this.setSize(b,y)}return f===!1&&_.setRenderTarget(s),u=_.toneMapping,_.toneMapping=Zn,!0},this.hasRenderPass=function(){return f},this.end=function(_,x){_.toneMapping=u,g=!0;let b=s,y=a;for(let T=0;T<v.length;T++){let C=v[T];if(C.enabled!==!1&&(C.render(_,y,b,x),C.needsSwap!==!1)){let U=b;b=y,y=U}}if(d!==_.outputColorSpace||m!==_.toneMapping){d=_.outputColorSpace,m=_.toneMapping,l.defines={},ae.getTransfer(d)===ce&&(l.defines.SRGB_TRANSFER="");let T=_m[m];T&&(l.defines[T]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=b.texture,_.setRenderTarget(p),_.render(c,h),p=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){s.dispose(),a.dispose(),o.dispose(),l.dispose()}}var Gd=new pn,Eh=new ji(1,1),kd=new qs,Vd=new ao,Hd=new $s,bd=[],Sd=[],Td=new Float32Array(16),Ed=new Float32Array(9),wd=new Float32Array(4);function ys(i,t,e){let n=i[0];if(n<=0||n>0)return i;let r=t*e,s=bd[r];if(s===void 0&&(s=new Float32Array(r),bd[r]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(s,o)}return s}function We(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Xe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ol(i,t){let e=Sd[t];e===void 0&&(e=new Int32Array(t),Sd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ym(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function xm(i,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y||(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2fv(this.addr,t),Xe(e,t)}}function Mm(i,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z||(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)e[0]===t.r&&e[1]===t.g&&e[2]===t.b||(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(We(e,t))return;i.uniform3fv(this.addr,t),Xe(e,t)}}function bm(i,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z&&e[3]===t.w||(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4fv(this.addr,t),Xe(e,t)}}function Sm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;wd.set(n),i.uniformMatrix2fv(this.addr,!1,wd),Xe(e,n)}}function Tm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;Ed.set(n),i.uniformMatrix3fv(this.addr,!1,Ed),Xe(e,n)}}function Em(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;Td.set(n),i.uniformMatrix4fv(this.addr,!1,Td),Xe(e,n)}}function wm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Am(i,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y||(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2iv(this.addr,t),Xe(e,t)}}function Rm(i,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z||(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;i.uniform3iv(this.addr,t),Xe(e,t)}}function Cm(i,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z&&e[3]===t.w||(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4iv(this.addr,t),Xe(e,t)}}function Pm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Im(i,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y||(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2uiv(this.addr,t),Xe(e,t)}}function Lm(i,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z||(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;i.uniform3uiv(this.addr,t),Xe(e,t)}}function Dm(i,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z&&e[3]===t.w||(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4uiv(this.addr,t),Xe(e,t)}}function Nm(i,t,e){let n=this.cache,r=e.allocateTextureUnit(),s;n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),this.type===i.SAMPLER_2D_SHADOW?(Eh.compareFunction=e.isReversedDepthBuffer()?el:tl,s=Eh):s=Gd,e.setTexture2D(t||s,r)}function Um(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||Vd,r)}function Fm(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||Hd,r)}function Om(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||kd,r)}function Bm(i,t){i.uniform1fv(this.addr,t)}function zm(i,t){let e=ys(t,this.size,2);i.uniform2fv(this.addr,e)}function Gm(i,t){let e=ys(t,this.size,3);i.uniform3fv(this.addr,e)}function km(i,t){let e=ys(t,this.size,4);i.uniform4fv(this.addr,e)}function Vm(i,t){let e=ys(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Hm(i,t){let e=ys(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Wm(i,t){let e=ys(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Xm(i,t){i.uniform1iv(this.addr,t)}function jm(i,t){i.uniform2iv(this.addr,t)}function qm(i,t){i.uniform3iv(this.addr,t)}function Ym(i,t){i.uniform4iv(this.addr,t)}function Zm(i,t){i.uniform1uiv(this.addr,t)}function Jm(i,t){i.uniform2uiv(this.addr,t)}function Km(i,t){i.uniform3uiv(this.addr,t)}function $m(i,t){i.uniform4uiv(this.addr,t)}function Qm(i,t,e){let n=this.cache,r=t.length,s=ol(e,r),a;We(n,s)||(i.uniform1iv(this.addr,s),Xe(n,s)),a=this.type===i.SAMPLER_2D_SHADOW?Eh:Gd;for(let o=0;o!==r;++o)e.setTexture2D(t[o]||a,s[o])}function tf(i,t,e){let n=this.cache,r=t.length,s=ol(e,r);We(n,s)||(i.uniform1iv(this.addr,s),Xe(n,s));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||Vd,s[a])}function ef(i,t,e){let n=this.cache,r=t.length,s=ol(e,r);We(n,s)||(i.uniform1iv(this.addr,s),Xe(n,s));for(let a=0;a!==r;++a)e.setTextureCube(t[a]||Hd,s[a])}function nf(i,t,e){let n=this.cache,r=t.length,s=ol(e,r);We(n,s)||(i.uniform1iv(this.addr,s),Xe(n,s));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||kd,s[a])}var wh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=function(r){switch(r){case 5126:return ym;case 35664:return xm;case 35665:return Mm;case 35666:return bm;case 35674:return Sm;case 35675:return Tm;case 35676:return Em;case 5124:case 35670:return wm;case 35667:case 35671:return Am;case 35668:case 35672:return Rm;case 35669:case 35673:return Cm;case 5125:return Pm;case 36294:return Im;case 36295:return Lm;case 36296:return Dm;case 35678:case 36198:case 36298:case 36306:case 35682:return Nm;case 35679:case 36299:case 36307:return Um;case 35680:case 36300:case 36308:case 36293:return Fm;case 36289:case 36303:case 36311:case 36292:return Om}}(e.type)}},Ah=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=function(r){switch(r){case 5126:return Bm;case 35664:return zm;case 35665:return Gm;case 35666:return km;case 35674:return Vm;case 35675:return Hm;case 35676:return Wm;case 5124:case 35670:return Xm;case 35667:case 35671:return jm;case 35668:case 35672:return qm;case 35669:case 35673:return Ym;case 5125:return Zm;case 36294:return Jm;case 36295:return Km;case 36296:return $m;case 35678:case 36198:case 36298:case 36306:case 35682:return Qm;case 35679:case 36299:case 36307:return tf;case 35680:case 36300:case 36308:case 36293:return ef;case 36289:case 36303:case 36311:case 36292:return nf}}(e.type)}},Rh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(t,e[o.id],n)}}},Sh=/(\w+)(\])?(\[|\.)?/g;function Ad(i,t){i.seq.push(t),i.map[t.id]=t}function rf(i,t,e){let n=i.name,r=n.length;for(Sh.lastIndex=0;;){let s=Sh.exec(n),a=Sh.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===r){Ad(e,c===void 0?new wh(o,i,t):new Ah(o,i,t));break}{let h=e.map[o];h===void 0&&(h=new Rh(o),Ad(e,h)),e=h}}}var _s=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a);rf(o,t.getUniformLocation(e,o.name),this)}let r=[],s=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(t,e,n,r){let s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){let r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,a=e.length;s!==a;++s){let o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,r)}}static seqWithValue(t,e){let n=[];for(let r=0,s=t.length;r!==s;++r){let a=t[r];a.id in e&&n.push(a)}return n}};function Rd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var sf=0,Cd=new $t;function Pd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return e.toUpperCase()+`

`+r+`

`+function(o,l){let c=o.split(`
`),h=[],u=Math.max(l-6,0),d=Math.min(l+6,c.length);for(let m=u;m<d;m++){let g=m+1;h.push(`${g===l?">":" "} ${g}: ${c[m]}`)}return h.join(`
`)}(i.getShaderSource(t),a)}return r}function af(i,t){let e=function(n){ae._getMatrix(Cd,ae.workingColorSpace,n);let r=`mat3( ${Cd.elements.map(s=>s.toFixed(4))} )`;switch(ae.getTransfer(n)){case Ws:return[r,"LinearTransferOETF"];case ce:return[r,"sRGBTransferOETF"];default:return Ft("WebGLProgram: Unsupported color space: ",n),[r,"LinearTransferOETF"]}}(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var of={[bc]:"Linear",[Sc]:"Reinhard",[Tc]:"Cineon",[ga]:"ACESFilmic",[wc]:"AgX",[Ac]:"Neutral",[Ec]:"Custom"};function lf(i,t){let e=of[t];return e===void 0?(Ft("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var il=new N;function cf(){return ae.getLuminanceCoefficients(il),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${il.x.toFixed(4)}, ${il.y.toFixed(4)}, ${il.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ma(i){return i!==""}function Id(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ld(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var hf=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ch(i){return i.replace(hf,df)}var uf=new Map;function df(i,t){let e=te[t];if(e===void 0){let n=uf.get(t);if(n===void 0)throw new Error("Can not resolve #include <"+t+">");e=te[n],Ft('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n)}return Ch(e)}var pf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dd(i){return i.replace(pf,mf)}function mf(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Nd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var ff={[ma]:"SHADOWMAP_TYPE_PCF",[cs]:"SHADOWMAP_TYPE_VSM"},gf={[ds]:"ENVMAP_TYPE_CUBE",[vr]:"ENVMAP_TYPE_CUBE",[_a]:"ENVMAP_TYPE_CUBE_UV"},_f={[vr]:"ENVMAP_MODE_REFRACTION"},vf={[qu]:"ENVMAP_BLENDING_MULTIPLY",[Yu]:"ENVMAP_BLENDING_MIX",[Zu]:"ENVMAP_BLENDING_ADD"};function yf(i,t,e,n){let r=i.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,l=function(F){return ff[F.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}(e),c=function(F){return F.envMap===!1?"ENVMAP_TYPE_CUBE":gf[F.envMapMode]||"ENVMAP_TYPE_CUBE"}(e),h=function(F){return F.envMap===!1?"ENVMAP_MODE_REFLECTION":_f[F.envMapMode]||"ENVMAP_MODE_REFLECTION"}(e),u=function(F){return F.envMap===!1?"ENVMAP_BLENDING_NONE":vf[F.combine]||"ENVMAP_BLENDING_NONE"}(e),d=function(F){let P=F.envMapCubeUVHeight;if(P===null)return null;let R=Math.log2(P)-2,O=1/P;return{texelWidth:1/(3*Math.max(Math.pow(2,R),112)),texelHeight:O,maxMip:R}}(e),m=function(F){return[F.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",F.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ma).join(`
`)}(e),g=function(F){let P=[];for(let R in F){let O=F[R];O!==!1&&P.push("#define "+R+" "+O)}return P.join(`
`)}(s),p=r.createProgram(),v,f,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ma).join(`
`),v.length>0&&(v+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ma).join(`
`),f.length>0&&(f+=`
`)):(v=[Nd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ma).join(`
`),f=[Nd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Zn?"#define TONE_MAPPING":"",e.toneMapping!==Zn?te.tonemapping_pars_fragment:"",e.toneMapping!==Zn?lf("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,af("linearToOutputTexel",e.outputColorSpace),cf(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ma).join(`
`)),a=Ch(a),a=Id(a,e),a=Ld(a,e),o=Ch(o),o=Id(o,e),o=Ld(o,e),a=Dd(a),o=Dd(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,v=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,f=["#define varying in",e.glslVersion===ph?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ph?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let x=_+v+a,b=_+f+o,y=Rd(r,r.VERTEX_SHADER,x),T=Rd(r,r.FRAGMENT_SHADER,b);function C(F){if(i.debug.checkShaderErrors){let P=r.getProgramInfoLog(p)||"",R=r.getShaderInfoLog(y)||"",O=r.getShaderInfoLog(T)||"",J=P.trim(),V=R.trim(),E=O.trim(),X=!0,nt=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,p,y,T);else{let Q=Pd(r,y,"vertex"),H=Pd(r,T,"fragment");Ut("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+J+`
`+Q+`
`+H)}else J!==""?Ft("WebGLProgram: Program Info Log:",J):V!==""&&E!==""||(nt=!1);nt&&(F.diagnostics={runnable:X,programLog:J,vertexShader:{log:V,prefix:v},fragmentShader:{log:E,prefix:f}})}r.deleteShader(y),r.deleteShader(T),U=new _s(r,p),w=function(P,R){let O={},J=P.getProgramParameter(R,P.ACTIVE_ATTRIBUTES);for(let V=0;V<J;V++){let E=P.getActiveAttrib(R,V),X=E.name,nt=1;E.type===P.FLOAT_MAT2&&(nt=2),E.type===P.FLOAT_MAT3&&(nt=3),E.type===P.FLOAT_MAT4&&(nt=4),O[X]={type:E.type,location:P.getAttribLocation(R,X),locationSize:nt}}return O}(r,p)}let U,w;r.attachShader(p,y),r.attachShader(p,T),e.index0AttributeName!==void 0?r.bindAttribLocation(p,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p),this.getUniforms=function(){return U===void 0&&C(this),U},this.getAttributes=function(){return w===void 0&&C(this),w};let G=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return G===!1&&(G=r.getProgramParameter(p,37297)),G},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=sf++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=T,this}var xf=0,Ph=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ih(t),e.set(t,n)),n}},Ih=class{constructor(t){this.id=xf++,this.code=t,this.usedTimes=0}};function Mf(i,t,e,n,r,s){let a=new Qr,o=new Ph,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d=n.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(p){return l.add(p),p===0?"uv":`uv${p}`}return{getParameters:function(p,v,f,_,x){let b=_.fog,y=x.geometry,T=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?_.environment:null,C=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,U=t.get(p.envMap||T,C),w=U&&U.mapping===_a?U.image.height:null,G=m[p.type];p.precision!==null&&(d=n.getMaxPrecision(p.precision),d!==p.precision&&Ft("WebGLProgram.getParameters:",p.precision,"not supported, using",d,"instead."));let F=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,P=F!==void 0?F.length:0,R,O,J,V,E=0;if(y.morphAttributes.position!==void 0&&(E=1),y.morphAttributes.normal!==void 0&&(E=2),y.morphAttributes.color!==void 0&&(E=3),G){let fe=ui[G];R=fe.vertexShader,O=fe.fragmentShader}else R=p.vertexShader,O=p.fragmentShader,o.update(p),J=o.getVertexShaderID(p),V=o.getFragmentShaderID(p);let X=i.getRenderTarget(),nt=i.state.buffers.depth.getReversed(),Q=x.isInstancedMesh===!0,H=x.isBatchedMesh===!0,Y=!!p.map,j=!!p.matcap,W=!!U,L=!!p.aoMap,K=!!p.lightMap,et=!!p.bumpMap,S=!!p.normalMap,A=!!p.displacementMap,k=!!p.emissiveMap,z=!!p.metalnessMap,M=!!p.roughnessMap,I=p.anisotropy>0,q=p.clearcoat>0,Z=p.dispersion>0,st=p.iridescence>0,lt=p.sheen>0,it=p.transmission>0,dt=I&&!!p.anisotropyMap,ct=q&&!!p.clearcoatMap,ut=q&&!!p.clearcoatNormalMap,ht=q&&!!p.clearcoatRoughnessMap,ft=st&&!!p.iridescenceMap,Lt=st&&!!p.iridescenceThicknessMap,At=lt&&!!p.sheenColorMap,Nt=lt&&!!p.sheenRoughnessMap,Jt=!!p.specularMap,St=!!p.specularColorMap,Ot=!!p.specularIntensityMap,Bt=it&&!!p.transmissionMap,ye=it&&!!p.thicknessMap,bt=!!p.gradientMap,jt=!!p.alphaMap,qt=p.alphaTest>0,yn=!!p.alphaHash,nn=!!p.extensions,Ve=Zn;p.toneMapped&&(X!==null&&X.isXRRenderTarget!==!0||(Ve=i.toneMapping));let pe={shaderID:G,shaderType:p.type,shaderName:p.name,vertexShader:R,fragmentShader:O,defines:p.defines,customVertexShaderID:J,customFragmentShaderID:V,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:d,batching:H,batchingColor:H&&x._colorsTexture!==null,instancing:Q,instancingColor:Q&&x.instanceColor!==null,instancingMorph:Q&&x.morphTexture!==null,outputColorSpace:X===null?i.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:pr,alphaToCoverage:!!p.alphaToCoverage,map:Y,matcap:j,envMap:W,envMapMode:W&&U.mapping,envMapCubeUVHeight:w,aoMap:L,lightMap:K,bumpMap:et,normalMap:S,displacementMap:A,emissiveMap:k,normalMapObjectSpace:S&&p.normalMapType===td,normalMapTangentSpace:S&&p.normalMapType===Qu,metalnessMap:z,roughnessMap:M,anisotropy:I,anisotropyMap:dt,clearcoat:q,clearcoatMap:ct,clearcoatNormalMap:ut,clearcoatRoughnessMap:ht,dispersion:Z,iridescence:st,iridescenceMap:ft,iridescenceThicknessMap:Lt,sheen:lt,sheenColorMap:At,sheenRoughnessMap:Nt,specularMap:Jt,specularColorMap:St,specularIntensityMap:Ot,transmission:it,transmissionMap:Bt,thicknessMap:ye,gradientMap:bt,opaque:p.transparent===!1&&p.blending===fa&&p.alphaToCoverage===!1,alphaMap:jt,alphaTest:qt,alphaHash:yn,combine:p.combine,mapUv:Y&&g(p.map.channel),aoMapUv:L&&g(p.aoMap.channel),lightMapUv:K&&g(p.lightMap.channel),bumpMapUv:et&&g(p.bumpMap.channel),normalMapUv:S&&g(p.normalMap.channel),displacementMapUv:A&&g(p.displacementMap.channel),emissiveMapUv:k&&g(p.emissiveMap.channel),metalnessMapUv:z&&g(p.metalnessMap.channel),roughnessMapUv:M&&g(p.roughnessMap.channel),anisotropyMapUv:dt&&g(p.anisotropyMap.channel),clearcoatMapUv:ct&&g(p.clearcoatMap.channel),clearcoatNormalMapUv:ut&&g(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ht&&g(p.clearcoatRoughnessMap.channel),iridescenceMapUv:ft&&g(p.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&g(p.iridescenceThicknessMap.channel),sheenColorMapUv:At&&g(p.sheenColorMap.channel),sheenRoughnessMapUv:Nt&&g(p.sheenRoughnessMap.channel),specularMapUv:Jt&&g(p.specularMap.channel),specularColorMapUv:St&&g(p.specularColorMap.channel),specularIntensityMapUv:Ot&&g(p.specularIntensityMap.channel),transmissionMapUv:Bt&&g(p.transmissionMap.channel),thicknessMapUv:ye&&g(p.thicknessMap.channel),alphaMapUv:jt&&g(p.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(S||I),vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:x.isPoints===!0&&!!y.attributes.uv&&(Y||jt),fog:!!b,useFog:p.fog===!0,fogExp2:!!b&&b.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||y.attributes.normal===void 0&&S===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:nt,skinning:x.isSkinnedMesh===!0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:P,morphTextureStride:E,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&f.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ve,decodeVideoTexture:Y&&p.map.isVideoTexture===!0&&ae.getTransfer(p.map.colorSpace)===ce,decodeVideoTextureEmissive:k&&p.emissiveMap.isVideoTexture===!0&&ae.getTransfer(p.emissiveMap.colorSpace)===ce,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===se,flipSided:p.side===cn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:nn&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nn&&p.extensions.multiDraw===!0||H)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return pe.vertexUv1s=l.has(1),pe.vertexUv2s=l.has(2),pe.vertexUv3s=l.has(3),l.clear(),pe},getProgramCacheKey:function(p){let v=[];if(p.shaderID?v.push(p.shaderID):(v.push(p.customVertexShaderID),v.push(p.customFragmentShaderID)),p.defines!==void 0)for(let f in p.defines)v.push(f),v.push(p.defines[f]);return p.isRawShaderMaterial===!1&&(function(f,_){f.push(_.precision),f.push(_.outputColorSpace),f.push(_.envMapMode),f.push(_.envMapCubeUVHeight),f.push(_.mapUv),f.push(_.alphaMapUv),f.push(_.lightMapUv),f.push(_.aoMapUv),f.push(_.bumpMapUv),f.push(_.normalMapUv),f.push(_.displacementMapUv),f.push(_.emissiveMapUv),f.push(_.metalnessMapUv),f.push(_.roughnessMapUv),f.push(_.anisotropyMapUv),f.push(_.clearcoatMapUv),f.push(_.clearcoatNormalMapUv),f.push(_.clearcoatRoughnessMapUv),f.push(_.iridescenceMapUv),f.push(_.iridescenceThicknessMapUv),f.push(_.sheenColorMapUv),f.push(_.sheenRoughnessMapUv),f.push(_.specularMapUv),f.push(_.specularColorMapUv),f.push(_.specularIntensityMapUv),f.push(_.transmissionMapUv),f.push(_.thicknessMapUv),f.push(_.combine),f.push(_.fogExp2),f.push(_.sizeAttenuation),f.push(_.morphTargetsCount),f.push(_.morphAttributeCount),f.push(_.numDirLights),f.push(_.numPointLights),f.push(_.numSpotLights),f.push(_.numSpotLightMaps),f.push(_.numHemiLights),f.push(_.numRectAreaLights),f.push(_.numDirLightShadows),f.push(_.numPointLightShadows),f.push(_.numSpotLightShadows),f.push(_.numSpotLightShadowsWithMaps),f.push(_.numLightProbes),f.push(_.shadowMapType),f.push(_.toneMapping),f.push(_.numClippingPlanes),f.push(_.numClipIntersection),f.push(_.depthPacking)}(v,p),function(f,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),f.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),f.push(a.mask)}(v,p),v.push(i.outputColorSpace)),v.push(p.customProgramCacheKey),v.join()},getUniforms:function(p){let v=m[p.type],f;if(v){let _=ui[v];f=fd.clone(_.uniforms)}else f=p.uniforms;return f},acquireProgram:function(p,v){let f=h.get(v);return f!==void 0?++f.usedTimes:(f=new yf(i,v,p,r),c.push(f),h.set(v,f)),f},releaseProgram:function(p){if(--p.usedTimes===0){let v=c.indexOf(p);c[v]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}},releaseShaderCache:function(p){o.remove(p)},programs:c,dispose:function(){o.dispose()}}}function bf(){let i=new WeakMap;return{has:function(t){return i.has(t)},get:function(t){let e=i.get(t);return e===void 0&&(e={},i.set(t,e)),e},remove:function(t){i.delete(t)},update:function(t,e,n){i.get(t)[e]=n},dispose:function(){i=new WeakMap}}}function Sf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Ud(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Fd(){let i=[],t=0,e=[],n=[],r=[];function s(o){let l=0;return o.isInstancedMesh&&(l+=2),o.isSkinnedMesh&&(l+=1),l}function a(o,l,c,h,u,d){let m=i[t];return m===void 0?(m={id:o.id,object:o,geometry:l,material:c,materialVariant:s(o),groupOrder:h,renderOrder:o.renderOrder,z:u,group:d},i[t]=m):(m.id=o.id,m.object=o,m.geometry=l,m.material=c,m.materialVariant=s(o),m.groupOrder=h,m.renderOrder=o.renderOrder,m.z=u,m.group=d),t++,m}return{opaque:e,transmissive:n,transparent:r,init:function(){t=0,e.length=0,n.length=0,r.length=0},push:function(o,l,c,h,u,d){let m=a(o,l,c,h,u,d);c.transmission>0?n.push(m):c.transparent===!0?r.push(m):e.push(m)},unshift:function(o,l,c,h,u,d){let m=a(o,l,c,h,u,d);c.transmission>0?n.unshift(m):c.transparent===!0?r.unshift(m):e.unshift(m)},finish:function(){for(let o=t,l=i.length;o<l;o++){let c=i[o];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(o,l){e.length>1&&e.sort(o||Sf),n.length>1&&n.sort(l||Ud),r.length>1&&r.sort(l||Ud)}}}function Tf(){let i=new WeakMap;return{get:function(t,e){let n=i.get(t),r;return n===void 0?(r=new Fd,i.set(t,[r])):e>=n.length?(r=new Fd,n.push(r)):r=n[e],r},dispose:function(){i=new WeakMap}}}function Ef(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new Vt};break;case"SpotLight":e={position:new N,direction:new N,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new N,halfWidth:new N,halfHeight:new N}}return i[t.id]=e,e}}}var wf=0;function Af(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Rf(i){let t=new Ef,e=function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}}(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new N);let r=new N,s=new Qt,a=new Qt;return{setup:function(o){let l=0,c=0,h=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let u=0,d=0,m=0,g=0,p=0,v=0,f=0,_=0,x=0,b=0,y=0;o.sort(Af);for(let C=0,U=o.length;C<U;C++){let w=o[C],G=w.color,F=w.intensity,P=w.distance,R=null;if(w.shadow&&w.shadow.map&&(R=w.shadow.map.texture.format===fs?w.shadow.map.texture:w.shadow.map.depthTexture||w.shadow.map.texture),w.isAmbientLight)l+=G.r*F,c+=G.g*F,h+=G.b*F;else if(w.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(w.sh.coefficients[O],F);y++}else if(w.isDirectionalLight){let O=t.get(w);if(O.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let J=w.shadow,V=e.get(w);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,n.directionalShadow[u]=V,n.directionalShadowMap[u]=R,n.directionalShadowMatrix[u]=w.shadow.matrix,v++}n.directional[u]=O,u++}else if(w.isSpotLight){let O=t.get(w);O.position.setFromMatrixPosition(w.matrixWorld),O.color.copy(G).multiplyScalar(F),O.distance=P,O.coneCos=Math.cos(w.angle),O.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),O.decay=w.decay,n.spot[m]=O;let J=w.shadow;if(w.map&&(n.spotLightMap[x]=w.map,x++,J.updateMatrices(w),w.castShadow&&b++),n.spotLightMatrix[m]=J.matrix,w.castShadow){let V=e.get(w);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,n.spotShadow[m]=V,n.spotShadowMap[m]=R,_++}m++}else if(w.isRectAreaLight){let O=t.get(w);O.color.copy(G).multiplyScalar(F),O.halfWidth.set(.5*w.width,0,0),O.halfHeight.set(0,.5*w.height,0),n.rectArea[g]=O,g++}else if(w.isPointLight){let O=t.get(w);if(O.color.copy(w.color).multiplyScalar(w.intensity),O.distance=w.distance,O.decay=w.decay,w.castShadow){let J=w.shadow,V=e.get(w);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,V.shadowCameraNear=J.camera.near,V.shadowCameraFar=J.camera.far,n.pointShadow[d]=V,n.pointShadowMap[d]=R,n.pointShadowMatrix[d]=w.shadow.matrix,f++}n.point[d]=O,d++}else if(w.isHemisphereLight){let O=t.get(w);O.skyColor.copy(w.color).multiplyScalar(F),O.groundColor.copy(w.groundColor).multiplyScalar(F),n.hemi[p]=O,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Mt.LTC_FLOAT_1,n.rectAreaLTC2=Mt.LTC_FLOAT_2):(n.rectAreaLTC1=Mt.LTC_HALF_1,n.rectAreaLTC2=Mt.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=h;let T=n.hash;T.directionalLength===u&&T.pointLength===d&&T.spotLength===m&&T.rectAreaLength===g&&T.hemiLength===p&&T.numDirectionalShadows===v&&T.numPointShadows===f&&T.numSpotShadows===_&&T.numSpotMaps===x&&T.numLightProbes===y||(n.directional.length=u,n.spot.length=m,n.rectArea.length=g,n.point.length=d,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=f,n.pointShadowMap.length=f,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=f,n.spotLightMatrix.length=_+x-b,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=y,T.directionalLength=u,T.pointLength=d,T.spotLength=m,T.rectAreaLength=g,T.hemiLength=p,T.numDirectionalShadows=v,T.numPointShadows=f,T.numSpotShadows=_,T.numSpotMaps=x,T.numLightProbes=y,n.version=wf++)},setupView:function(o,l){let c=0,h=0,u=0,d=0,m=0,g=l.matrixWorldInverse;for(let p=0,v=o.length;p<v;p++){let f=o[p];if(f.isDirectionalLight){let _=n.directional[c];_.direction.setFromMatrixPosition(f.matrixWorld),r.setFromMatrixPosition(f.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(g),c++}else if(f.isSpotLight){let _=n.spot[u];_.position.setFromMatrixPosition(f.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(f.matrixWorld),r.setFromMatrixPosition(f.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(g),u++}else if(f.isRectAreaLight){let _=n.rectArea[d];_.position.setFromMatrixPosition(f.matrixWorld),_.position.applyMatrix4(g),a.identity(),s.copy(f.matrixWorld),s.premultiply(g),a.extractRotation(s),_.halfWidth.set(.5*f.width,0,0),_.halfHeight.set(0,.5*f.height,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),d++}else if(f.isPointLight){let _=n.point[h];_.position.setFromMatrixPosition(f.matrixWorld),_.position.applyMatrix4(g),h++}else if(f.isHemisphereLight){let _=n.hemi[m];_.direction.setFromMatrixPosition(f.matrixWorld),_.direction.transformDirection(g),m++}}},state:n}}function Od(i){let t=new Rf(i),e=[],n=[],r={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:function(s){r.camera=s,e.length=0,n.length=0},state:r,setupLights:function(){t.setup(e)},setupLightsView:function(s){t.setupView(e,s)},pushLight:function(s){e.push(s)},pushShadow:function(s){n.push(s)}}}function Cf(i){let t=new WeakMap;return{get:function(e,n=0){let r=t.get(e),s;return r===void 0?(s=new Od(i),t.set(e,[s])):n>=r.length?(s=new Od(i),r.push(s)):s=r[n],s},dispose:function(){t=new WeakMap}}}var Pf=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],If=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Bd=new Qt,ba=new N,Th=new N;function Lf(i,t,e){let n=new Xi,r=new mt,s=new mt,a=new be,o=new Eo,l=new wo,c={},h=e.maxTextureSize,u={[hs]:cn,[cn]:hs,[se]:se},d=new Cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:`void main() {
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
}`}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let g=new ie;g.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let p=new Gt(g,d),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ma;let f=this.type;function _(T,C){let U=t.update(p);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new En(r.x,r.y,{format:fs,type:ci})),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(C,null,U,d,p,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(C,null,U,m,p,null)}function x(T,C,U,w){let G=null,F=U.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(F!==void 0)G=F;else if(G=U.isPointLight===!0?l:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let P=G.uuid,R=C.uuid,O=c[P];O===void 0&&(O={},c[P]=O);let J=O[R];J===void 0&&(J=G.clone(),O[R]=J,C.addEventListener("dispose",y)),G=J}return G.visible=C.visible,G.wireframe=C.wireframe,G.side=w===cs?C.shadowSide!==null?C.shadowSide:C.side:C.shadowSide!==null?C.shadowSide:u[C.side],G.alphaMap=C.alphaMap,G.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,G.map=C.map,G.clipShadows=C.clipShadows,G.clippingPlanes=C.clippingPlanes,G.clipIntersection=C.clipIntersection,G.displacementMap=C.displacementMap,G.displacementScale=C.displacementScale,G.displacementBias=C.displacementBias,G.wireframeLinewidth=C.wireframeLinewidth,G.linewidth=C.linewidth,U.isPointLight===!0&&G.isMeshDistanceMaterial===!0&&(i.properties.get(G).light=U),G}function b(T,C,U,w,G){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&G===cs)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,T.matrixWorld);let P=t.update(T),R=T.material;if(Array.isArray(R)){let O=P.groups;for(let J=0,V=O.length;J<V;J++){let E=O[J],X=R[E.materialIndex];if(X&&X.visible){let nt=x(T,X,w,G);T.onBeforeShadow(i,T,C,U,P,nt,E),i.renderBufferDirect(U,null,P,nt,T,E),T.onAfterShadow(i,T,C,U,P,nt,E)}}}else if(R.visible){let O=x(T,R,w,G);T.onBeforeShadow(i,T,C,U,P,O,null),i.renderBufferDirect(U,null,P,O,T,null),T.onAfterShadow(i,T,C,U,P,O,null)}}let F=T.children;for(let P=0,R=F.length;P<R;P++)b(F[P],C,U,w,G)}function y(T){T.target.removeEventListener("dispose",y);for(let C in c){let U=c[C],w=T.target.uuid;w in U&&(U[w].dispose(),delete U[w])}}this.render=function(T,C,U){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||T.length===0)return;this.type===Go&&(Ft("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=ma);let w=i.getRenderTarget(),G=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),P=i.state;P.setBlending(li),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let R=f!==this.type;R&&C.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(J=>J.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,J=T.length;O<J;O++){let V=T[O],E=V.shadow;if(E===void 0){Ft("WebGLShadowMap:",V,"has no shadow.");continue}if(E.autoUpdate===!1&&E.needsUpdate===!1)continue;r.copy(E.mapSize);let X=E.getFrameExtents();r.multiply(X),s.copy(E.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/X.x),r.x=s.x*X.x,E.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/X.y),r.y=s.y*X.y,E.mapSize.y=s.y));let nt=i.state.buffers.depth.getReversed();if(E.camera._reversedDepth=nt,E.map===null||R===!0){if(E.map!==null&&(E.map.depthTexture!==null&&(E.map.depthTexture.dispose(),E.map.depthTexture=null),E.map.dispose()),this.type===cs){if(V.isPointLight){Ft("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}E.map=new En(r.x,r.y,{format:fs,type:ci,minFilter:Ye,magFilter:Ye,generateMipmaps:!1}),E.map.texture.name=V.name+".shadowMap",E.map.depthTexture=new ji(r.x,r.y,On),E.map.depthTexture.name=V.name+".shadowMapDepth",E.map.depthTexture.format=tr,E.map.depthTexture.compareFunction=null,E.map.depthTexture.minFilter=on,E.map.depthTexture.magFilter=on}else V.isPointLight?(E.map=new sl(r.x),E.map.depthTexture=new lo(r.x,Pi)):(E.map=new En(r.x,r.y),E.map.depthTexture=new ji(r.x,r.y,Pi)),E.map.depthTexture.name=V.name+".shadowMap",E.map.depthTexture.format=tr,this.type===ma?(E.map.depthTexture.compareFunction=nt?el:tl,E.map.depthTexture.minFilter=Ye,E.map.depthTexture.magFilter=Ye):(E.map.depthTexture.compareFunction=null,E.map.depthTexture.minFilter=on,E.map.depthTexture.magFilter=on);E.camera.updateProjectionMatrix()}let Q=E.map.isWebGLCubeRenderTarget?6:1;for(let H=0;H<Q;H++){if(E.map.isWebGLCubeRenderTarget)i.setRenderTarget(E.map,H),i.clear();else{H===0&&(i.setRenderTarget(E.map),i.clear());let Y=E.getViewport(H);a.set(s.x*Y.x,s.y*Y.y,s.x*Y.z,s.y*Y.w),P.viewport(a)}if(V.isPointLight){let Y=E.camera,j=E.matrix,W=V.distance||Y.far;W!==Y.far&&(Y.far=W,Y.updateProjectionMatrix()),ba.setFromMatrixPosition(V.matrixWorld),Y.position.copy(ba),Th.copy(Y.position),Th.add(Pf[H]),Y.up.copy(If[H]),Y.lookAt(Th),Y.updateMatrixWorld(),j.makeTranslation(-ba.x,-ba.y,-ba.z),Bd.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),E._frustum.setFromProjectionMatrix(Bd,Y.coordinateSystem,Y.reversedDepth)}else E.updateMatrices(V);n=E.getFrustum(),b(C,U,E.camera,V,this.type)}E.isPointLightShadow!==!0&&this.type===cs&&_(E,U),E.needsUpdate=!1}f=this.type,v.needsUpdate=!1,i.setRenderTarget(w,G,F)}}function Df(i,t){let e=new function(){let M=!1,I=new be,q=null,Z=new be(0,0,0,0);return{setMask:function(st){q===st||M||(i.colorMask(st,st,st,st),q=st)},setLocked:function(st){M=st},setClear:function(st,lt,it,dt,ct){ct===!0&&(st*=dt,lt*=dt,it*=dt),I.set(st,lt,it,dt),Z.equals(I)===!1&&(i.clearColor(st,lt,it,dt),Z.copy(I))},reset:function(){M=!1,q=null,Z.set(-1,0,0,0)}}},n=new function(){let M=!1,I=!1,q=null,Z=null,st=null;return{setReversed:function(lt){if(I!==lt){let it=t.get("EXT_clip_control");lt?it.clipControlEXT(it.LOWER_LEFT_EXT,it.ZERO_TO_ONE_EXT):it.clipControlEXT(it.LOWER_LEFT_EXT,it.NEGATIVE_ONE_TO_ONE_EXT),I=lt;let dt=st;st=null,this.setClear(dt)}},getReversed:function(){return I},setTest:function(lt){lt?W(i.DEPTH_TEST):L(i.DEPTH_TEST)},setMask:function(lt){q===lt||M||(i.depthMask(lt),q=lt)},setFunc:function(lt){if(I&&(lt=hd[lt]),Z!==lt){switch(lt){case fc:i.depthFunc(i.NEVER);break;case gc:i.depthFunc(i.ALWAYS);break;case _c:i.depthFunc(i.LESS);break;case ko:i.depthFunc(i.LEQUAL);break;case vc:i.depthFunc(i.EQUAL);break;case yc:i.depthFunc(i.GEQUAL);break;case xc:i.depthFunc(i.GREATER);break;case Mc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Z=lt}},setLocked:function(lt){M=lt},setClear:function(lt){st!==lt&&(st=lt,I&&(lt=1-lt),i.clearDepth(lt))},reset:function(){M=!1,q=null,Z=null,st=null,I=!1}}},r=new function(){let M=!1,I=null,q=null,Z=null,st=null,lt=null,it=null,dt=null,ct=null;return{setTest:function(ut){M||(ut?W(i.STENCIL_TEST):L(i.STENCIL_TEST))},setMask:function(ut){I===ut||M||(i.stencilMask(ut),I=ut)},setFunc:function(ut,ht,ft){q===ut&&Z===ht&&st===ft||(i.stencilFunc(ut,ht,ft),q=ut,Z=ht,st=ft)},setOp:function(ut,ht,ft){lt===ut&&it===ht&&dt===ft||(i.stencilOp(ut,ht,ft),lt=ut,it=ht,dt=ft)},setLocked:function(ut){M=ut},setClear:function(ut){ct!==ut&&(i.clearStencil(ut),ct=ut)},reset:function(){M=!1,I=null,q=null,Z=null,st=null,lt=null,it=null,dt=null,ct=null}}},s=new WeakMap,a=new WeakMap,o={},l={},c=new WeakMap,h=[],u=null,d=!1,m=null,g=null,p=null,v=null,f=null,_=null,x=null,b=new Vt(0,0,0),y=0,T=!1,C=null,U=null,w=null,G=null,F=null,P=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),R=!1,O=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(J)[1]),R=O>=1):J.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),R=O>=2);let V=null,E={},X=i.getParameter(i.SCISSOR_BOX),nt=i.getParameter(i.VIEWPORT),Q=new be().fromArray(X),H=new be().fromArray(nt);function Y(M,I,q,Z){let st=new Uint8Array(4),lt=i.createTexture();i.bindTexture(M,lt),i.texParameteri(M,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(M,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let it=0;it<q;it++)M===i.TEXTURE_3D||M===i.TEXTURE_2D_ARRAY?i.texImage3D(I,0,i.RGBA,1,1,Z,0,i.RGBA,i.UNSIGNED_BYTE,st):i.texImage2D(I+it,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,st);return lt}let j={};function W(M){o[M]!==!0&&(i.enable(M),o[M]=!0)}function L(M){o[M]!==!1&&(i.disable(M),o[M]=!1)}j[i.TEXTURE_2D]=Y(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=Y(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=Y(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=Y(i.TEXTURE_3D,i.TEXTURE_3D,1,1),e.setClear(0,0,0,1),n.setClear(1),r.setClear(0),W(i.DEPTH_TEST),n.setFunc(ko),A(!1),k(uc),W(i.CULL_FACE),S(li);let K={[us]:i.FUNC_ADD,[Ru]:i.FUNC_SUBTRACT,[Cu]:i.FUNC_REVERSE_SUBTRACT};K[Pu]=i.MIN,K[Iu]=i.MAX;let et={[Lu]:i.ZERO,[Du]:i.ONE,[Nu]:i.SRC_COLOR,[Fu]:i.SRC_ALPHA,[Vu]:i.SRC_ALPHA_SATURATE,[Gu]:i.DST_COLOR,[Bu]:i.DST_ALPHA,[Uu]:i.ONE_MINUS_SRC_COLOR,[Ou]:i.ONE_MINUS_SRC_ALPHA,[ku]:i.ONE_MINUS_DST_COLOR,[zu]:i.ONE_MINUS_DST_ALPHA,[Hu]:i.CONSTANT_COLOR,[Wu]:i.ONE_MINUS_CONSTANT_COLOR,[Xu]:i.CONSTANT_ALPHA,[ju]:i.ONE_MINUS_CONSTANT_ALPHA};function S(M,I,q,Z,st,lt,it,dt,ct,ut){if(M!==li){if(d===!1&&(W(i.BLEND),d=!0),M===Au)st=st||I,lt=lt||q,it=it||Z,I===g&&st===f||(i.blendEquationSeparate(K[I],K[st]),g=I,f=st),q===p&&Z===v&&lt===_&&it===x||(i.blendFuncSeparate(et[q],et[Z],et[lt],et[it]),p=q,v=Z,_=lt,x=it),dt.equals(b)!==!1&&ct===y||(i.blendColor(dt.r,dt.g,dt.b,ct),b.copy(dt),y=ct),m=M,T=!1;else if(M!==m||ut!==T){if(g===us&&f===us||(i.blendEquation(i.FUNC_ADD),g=us,f=us),ut)switch(M){case fa:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dc:i.blendFunc(i.ONE,i.ONE);break;case pc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case mc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ut("WebGLState: Invalid blending: ",M)}else switch(M){case fa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case pc:Ut("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case mc:Ut("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ut("WebGLState: Invalid blending: ",M)}p=null,v=null,_=null,x=null,b.set(0,0,0),y=0,m=M,T=ut}}else d===!0&&(L(i.BLEND),d=!1)}function A(M){C!==M&&(M?i.frontFace(i.CW):i.frontFace(i.CCW),C=M)}function k(M){M!==Eu?(W(i.CULL_FACE),M!==U&&(M===uc?i.cullFace(i.BACK):M===wu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):L(i.CULL_FACE),U=M}function z(M,I,q){M?(W(i.POLYGON_OFFSET_FILL),G===I&&F===q||(G=I,F=q,n.getReversed()&&(I=-I),i.polygonOffset(I,q))):L(i.POLYGON_OFFSET_FILL)}return{buffers:{color:e,depth:n,stencil:r},enable:W,disable:L,bindFramebuffer:function(M,I){return l[M]!==I&&(i.bindFramebuffer(M,I),l[M]=I,M===i.DRAW_FRAMEBUFFER&&(l[i.FRAMEBUFFER]=I),M===i.FRAMEBUFFER&&(l[i.DRAW_FRAMEBUFFER]=I),!0)},drawBuffers:function(M,I){let q=h,Z=!1;if(M){q=c.get(I),q===void 0&&(q=[],c.set(I,q));let st=M.textures;if(q.length!==st.length||q[0]!==i.COLOR_ATTACHMENT0){for(let lt=0,it=st.length;lt<it;lt++)q[lt]=i.COLOR_ATTACHMENT0+lt;q.length=st.length,Z=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,Z=!0);Z&&i.drawBuffers(q)},useProgram:function(M){return u!==M&&(i.useProgram(M),u=M,!0)},setBlending:S,setMaterial:function(M,I){M.side===se?L(i.CULL_FACE):W(i.CULL_FACE);let q=M.side===cn;I&&(q=!q),A(q),M.blending===fa&&M.transparent===!1?S(li):S(M.blending,M.blendEquation,M.blendSrc,M.blendDst,M.blendEquationAlpha,M.blendSrcAlpha,M.blendDstAlpha,M.blendColor,M.blendAlpha,M.premultipliedAlpha),n.setFunc(M.depthFunc),n.setTest(M.depthTest),n.setMask(M.depthWrite),e.setMask(M.colorWrite);let Z=M.stencilWrite;r.setTest(Z),Z&&(r.setMask(M.stencilWriteMask),r.setFunc(M.stencilFunc,M.stencilRef,M.stencilFuncMask),r.setOp(M.stencilFail,M.stencilZFail,M.stencilZPass)),z(M.polygonOffset,M.polygonOffsetFactor,M.polygonOffsetUnits),M.alphaToCoverage===!0?W(i.SAMPLE_ALPHA_TO_COVERAGE):L(i.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:A,setCullFace:k,setLineWidth:function(M){M!==w&&(R&&i.lineWidth(M),w=M)},setPolygonOffset:z,setScissorTest:function(M){M?W(i.SCISSOR_TEST):L(i.SCISSOR_TEST)},activeTexture:function(M){M===void 0&&(M=i.TEXTURE0+P-1),V!==M&&(i.activeTexture(M),V=M)},bindTexture:function(M,I,q){q===void 0&&(q=V===null?i.TEXTURE0+P-1:V);let Z=E[q];Z===void 0&&(Z={type:void 0,texture:void 0},E[q]=Z),Z.type===M&&Z.texture===I||(V!==q&&(i.activeTexture(q),V=q),i.bindTexture(M,I||j[M]),Z.type=M,Z.texture=I)},unbindTexture:function(){let M=E[V];M!==void 0&&M.type!==void 0&&(i.bindTexture(M.type,null),M.type=void 0,M.texture=void 0)},compressedTexImage2D:function(){try{i.compressedTexImage2D(...arguments)}catch(M){Ut("WebGLState:",M)}},compressedTexImage3D:function(){try{i.compressedTexImage3D(...arguments)}catch(M){Ut("WebGLState:",M)}},texImage2D:function(){try{i.texImage2D(...arguments)}catch(M){Ut("WebGLState:",M)}},texImage3D:function(){try{i.texImage3D(...arguments)}catch(M){Ut("WebGLState:",M)}},updateUBOMapping:function(M,I){let q=a.get(I);q===void 0&&(q=new WeakMap,a.set(I,q));let Z=q.get(M);Z===void 0&&(Z=i.getUniformBlockIndex(I,M.name),q.set(M,Z))},uniformBlockBinding:function(M,I){let q=a.get(I).get(M);s.get(I)!==q&&(i.uniformBlockBinding(I,q,M.__bindingPointIndex),s.set(I,q))},texStorage2D:function(){try{i.texStorage2D(...arguments)}catch(M){Ut("WebGLState:",M)}},texStorage3D:function(){try{i.texStorage3D(...arguments)}catch(M){Ut("WebGLState:",M)}},texSubImage2D:function(){try{i.texSubImage2D(...arguments)}catch(M){Ut("WebGLState:",M)}},texSubImage3D:function(){try{i.texSubImage3D(...arguments)}catch(M){Ut("WebGLState:",M)}},compressedTexSubImage2D:function(){try{i.compressedTexSubImage2D(...arguments)}catch(M){Ut("WebGLState:",M)}},compressedTexSubImage3D:function(){try{i.compressedTexSubImage3D(...arguments)}catch(M){Ut("WebGLState:",M)}},scissor:function(M){Q.equals(M)===!1&&(i.scissor(M.x,M.y,M.z,M.w),Q.copy(M))},viewport:function(M){H.equals(M)===!1&&(i.viewport(M.x,M.y,M.z,M.w),H.copy(M))},reset:function(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),n.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),o={},V=null,E={},l={},c=new WeakMap,h=[],u=null,d=!1,m=null,g=null,p=null,v=null,f=null,_=null,x=null,b=new Vt(0,0,0),y=0,T=!1,C=null,U=null,w=null,G=null,F=null,Q.set(0,0,i.canvas.width,i.canvas.height),H.set(0,0,i.canvas.width,i.canvas.height),e.reset(),n.reset(),r.reset()}}}function Nf(i,t,e,n,r,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new mt,h=new WeakMap,u,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(S,A){return m?new OffscreenCanvas(S,A):Xs("canvas")}function p(S,A,k){let z=1,M=et(S);if((M.width>k||M.height>k)&&(z=k/Math.max(M.width,M.height)),z<1){if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let I=Math.floor(z*M.width),q=Math.floor(z*M.height);u===void 0&&(u=g(I,q));let Z=A?g(I,q):u;return Z.width=I,Z.height=q,Z.getContext("2d").drawImage(S,0,0,I,q),Ft("WebGLRenderer: Texture has been resized from ("+M.width+"x"+M.height+") to ("+I+"x"+q+")."),Z}return"data"in S&&Ft("WebGLRenderer: Image in DataTexture is too big ("+M.width+"x"+M.height+")."),S}return S}function v(S){return S.generateMipmaps}function f(S){i.generateMipmap(S)}function _(S){return S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?i.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(S,A,k,z,M=!1){if(S!==null){if(i[S]!==void 0)return i[S];Ft("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let I=A;if(A===i.RED&&(k===i.FLOAT&&(I=i.R32F),k===i.HALF_FLOAT&&(I=i.R16F),k===i.UNSIGNED_BYTE&&(I=i.R8)),A===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(I=i.R8UI),k===i.UNSIGNED_SHORT&&(I=i.R16UI),k===i.UNSIGNED_INT&&(I=i.R32UI),k===i.BYTE&&(I=i.R8I),k===i.SHORT&&(I=i.R16I),k===i.INT&&(I=i.R32I)),A===i.RG&&(k===i.FLOAT&&(I=i.RG32F),k===i.HALF_FLOAT&&(I=i.RG16F),k===i.UNSIGNED_BYTE&&(I=i.RG8)),A===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(I=i.RG8UI),k===i.UNSIGNED_SHORT&&(I=i.RG16UI),k===i.UNSIGNED_INT&&(I=i.RG32UI),k===i.BYTE&&(I=i.RG8I),k===i.SHORT&&(I=i.RG16I),k===i.INT&&(I=i.RG32I)),A===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(I=i.RGB8UI),k===i.UNSIGNED_SHORT&&(I=i.RGB16UI),k===i.UNSIGNED_INT&&(I=i.RGB32UI),k===i.BYTE&&(I=i.RGB8I),k===i.SHORT&&(I=i.RGB16I),k===i.INT&&(I=i.RGB32I)),A===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(I=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(I=i.RGBA16UI),k===i.UNSIGNED_INT&&(I=i.RGBA32UI),k===i.BYTE&&(I=i.RGBA8I),k===i.SHORT&&(I=i.RGBA16I),k===i.INT&&(I=i.RGBA32I)),A===i.RGB&&(k===i.UNSIGNED_INT_5_9_9_9_REV&&(I=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(I=i.R11F_G11F_B10F)),A===i.RGBA){let q=M?Ws:ae.getTransfer(z);k===i.FLOAT&&(I=i.RGBA32F),k===i.HALF_FLOAT&&(I=i.RGBA16F),k===i.UNSIGNED_BYTE&&(I=q===ce?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(I=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(I=i.RGB5_A1)}return I!==i.R16F&&I!==i.R32F&&I!==i.RG16F&&I!==i.RG32F&&I!==i.RGBA16F&&I!==i.RGBA32F||t.get("EXT_color_buffer_float"),I}function b(S,A){let k;return S?A===null||A===Pi||A===ms?k=i.DEPTH24_STENCIL8:A===On?k=i.DEPTH32F_STENCIL8:A===ps&&(k=i.DEPTH24_STENCIL8,Ft("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Pi||A===ms?k=i.DEPTH_COMPONENT24:A===On?k=i.DEPTH_COMPONENT32F:A===ps&&(k=i.DEPTH_COMPONENT16),k}function y(S,A){return v(S)===!0||S.isFramebufferTexture&&S.minFilter!==on&&S.minFilter!==Ye?Math.log2(Math.max(A.width,A.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?A.mipmaps.length:1}function T(S){let A=S.target;A.removeEventListener("dispose",T),function(k){let z=n.get(k);if(z.__webglInit===void 0)return;let M=k.source,I=d.get(M);if(I){let q=I[z.__cacheKey];q.usedTimes--,q.usedTimes===0&&U(k),Object.keys(I).length===0&&d.delete(M)}n.remove(k)}(A),A.isVideoTexture&&h.delete(A)}function C(S){let A=S.target;A.removeEventListener("dispose",C),function(k){let z=n.get(k);if(k.depthTexture&&(k.depthTexture.dispose(),n.remove(k.depthTexture)),k.isWebGLCubeRenderTarget)for(let I=0;I<6;I++){if(Array.isArray(z.__webglFramebuffer[I]))for(let q=0;q<z.__webglFramebuffer[I].length;q++)i.deleteFramebuffer(z.__webglFramebuffer[I][q]);else i.deleteFramebuffer(z.__webglFramebuffer[I]);z.__webglDepthbuffer&&i.deleteRenderbuffer(z.__webglDepthbuffer[I])}else{if(Array.isArray(z.__webglFramebuffer))for(let I=0;I<z.__webglFramebuffer.length;I++)i.deleteFramebuffer(z.__webglFramebuffer[I]);else i.deleteFramebuffer(z.__webglFramebuffer);if(z.__webglDepthbuffer&&i.deleteRenderbuffer(z.__webglDepthbuffer),z.__webglMultisampledFramebuffer&&i.deleteFramebuffer(z.__webglMultisampledFramebuffer),z.__webglColorRenderbuffer)for(let I=0;I<z.__webglColorRenderbuffer.length;I++)z.__webglColorRenderbuffer[I]&&i.deleteRenderbuffer(z.__webglColorRenderbuffer[I]);z.__webglDepthRenderbuffer&&i.deleteRenderbuffer(z.__webglDepthRenderbuffer)}let M=k.textures;for(let I=0,q=M.length;I<q;I++){let Z=n.get(M[I]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),a.memory.textures--),n.remove(M[I])}n.remove(k)}(A)}function U(S){let A=n.get(S);i.deleteTexture(A.__webglTexture);let k=S.source;delete d.get(k)[A.__cacheKey],a.memory.textures--}let w=0;function G(S,A){let k=n.get(S);if(S.isVideoTexture&&function(z){let M=a.render.frame;h.get(z)!==M&&(h.set(z,M),z.update())}(S),S.isRenderTargetTexture===!1&&S.isExternalTexture!==!0&&S.version>0&&k.__version!==S.version){let z=S.image;if(z===null)Ft("WebGLRenderer: Texture marked for update but no image data found.");else{if(z.complete!==!1)return void E(k,S,A);Ft("WebGLRenderer: Texture marked for update but image is incomplete")}}else S.isExternalTexture&&(k.__webglTexture=S.sourceTexture?S.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+A)}let F={[Qe]:i.REPEAT,[ri]:i.CLAMP_TO_EDGE,[no]:i.MIRRORED_REPEAT},P={[on]:i.NEAREST,[Ju]:i.NEAREST_MIPMAP_NEAREST,[va]:i.NEAREST_MIPMAP_LINEAR,[Ye]:i.LINEAR,[Wo]:i.LINEAR_MIPMAP_NEAREST,[yr]:i.LINEAR_MIPMAP_LINEAR},R={[ed]:i.NEVER,[ad]:i.ALWAYS,[nd]:i.LESS,[tl]:i.LEQUAL,[id]:i.EQUAL,[el]:i.GEQUAL,[rd]:i.GREATER,[sd]:i.NOTEQUAL};function O(S,A){if(A.type!==On||t.has("OES_texture_float_linear")!==!1||A.magFilter!==Ye&&A.magFilter!==Wo&&A.magFilter!==va&&A.magFilter!==yr&&A.minFilter!==Ye&&A.minFilter!==Wo&&A.minFilter!==va&&A.minFilter!==yr||Ft("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(S,i.TEXTURE_WRAP_S,F[A.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,F[A.wrapT]),S!==i.TEXTURE_3D&&S!==i.TEXTURE_2D_ARRAY||i.texParameteri(S,i.TEXTURE_WRAP_R,F[A.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,P[A.magFilter]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,P[A.minFilter]),A.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,R[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===on||A.minFilter!==va&&A.minFilter!==yr||A.type===On&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");i.texParameterf(S,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function J(S,A){let k=!1;S.__webglInit===void 0&&(S.__webglInit=!0,A.addEventListener("dispose",T));let z=A.source,M=d.get(z);M===void 0&&(M={},d.set(z,M));let I=function(q){let Z=[];return Z.push(q.wrapS),Z.push(q.wrapT),Z.push(q.wrapR||0),Z.push(q.magFilter),Z.push(q.minFilter),Z.push(q.anisotropy),Z.push(q.internalFormat),Z.push(q.format),Z.push(q.type),Z.push(q.generateMipmaps),Z.push(q.premultiplyAlpha),Z.push(q.flipY),Z.push(q.unpackAlignment),Z.push(q.colorSpace),Z.join()}(A);if(I!==S.__cacheKey){M[I]===void 0&&(M[I]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),M[I].usedTimes++;let q=M[S.__cacheKey];q!==void 0&&(M[S.__cacheKey].usedTimes--,q.usedTimes===0&&U(A)),S.__cacheKey=I,S.__webglTexture=M[I].texture}return k}function V(S,A,k){return Math.floor(Math.floor(S/k)/A)}function E(S,A,k){let z=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(z=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(z=i.TEXTURE_3D);let M=J(S,A),I=A.source;e.bindTexture(z,S.__webglTexture,i.TEXTURE0+k);let q=n.get(I);if(I.version!==q.__version||M===!0){e.activeTexture(i.TEXTURE0+k);let Z=ae.getPrimaries(ae.workingColorSpace),st=A.colorSpace===Ii?null:ae.getPrimaries(A.colorSpace),lt=A.colorSpace===Ii||Z===st?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let it=p(A.image,!1,r.maxTextureSize);it=K(A,it);let dt=s.convert(A.format,A.colorSpace),ct=s.convert(A.type),ut,ht=x(A.internalFormat,dt,ct,A.colorSpace,A.isVideoTexture);O(z,A);let ft=A.mipmaps,Lt=A.isVideoTexture!==!0,At=q.__version===void 0||M===!0,Nt=I.dataReady,Jt=y(A,it);if(A.isDepthTexture)ht=b(A.format===xr,A.type),At&&(Lt?e.texStorage2D(i.TEXTURE_2D,1,ht,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,ht,it.width,it.height,0,dt,ct,null));else if(A.isDataTexture)if(ft.length>0){Lt&&At&&e.texStorage2D(i.TEXTURE_2D,Jt,ht,ft[0].width,ft[0].height);for(let St=0,Ot=ft.length;St<Ot;St++)ut=ft[St],Lt?Nt&&e.texSubImage2D(i.TEXTURE_2D,St,0,0,ut.width,ut.height,dt,ct,ut.data):e.texImage2D(i.TEXTURE_2D,St,ht,ut.width,ut.height,0,dt,ct,ut.data);A.generateMipmaps=!1}else Lt?(At&&e.texStorage2D(i.TEXTURE_2D,Jt,ht,it.width,it.height),Nt&&function(St,Ot,Bt,ye){let bt=St.updateRanges;if(bt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ot.width,Ot.height,Bt,ye,Ot.data);else{bt.sort((Ve,pe)=>Ve.start-pe.start);let jt=0;for(let Ve=1;Ve<bt.length;Ve++){let pe=bt[jt],fe=bt[Ve],Gn=pe.start+pe.count,tt=V(fe.start,Ot.width,4),gi=V(pe.start,Ot.width,4);fe.start<=Gn+1&&tt===gi&&V(fe.start+fe.count-1,Ot.width,4)===tt?pe.count=Math.max(pe.count,fe.start+fe.count-pe.start):(++jt,bt[jt]=fe)}bt.length=jt+1;let qt=i.getParameter(i.UNPACK_ROW_LENGTH),yn=i.getParameter(i.UNPACK_SKIP_PIXELS),nn=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,Ot.width);for(let Ve=0,pe=bt.length;Ve<pe;Ve++){let fe=bt[Ve],Gn=Math.floor(fe.start/4),tt=Math.ceil(fe.count/4),gi=Gn%Ot.width,Ni=Math.floor(Gn/Ot.width),xe=tt;i.pixelStorei(i.UNPACK_SKIP_PIXELS,gi),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ni),e.texSubImage2D(i.TEXTURE_2D,0,gi,Ni,xe,1,Bt,ye,Ot.data)}St.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,qt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,yn),i.pixelStorei(i.UNPACK_SKIP_ROWS,nn)}}(A,it,dt,ct)):e.texImage2D(i.TEXTURE_2D,0,ht,it.width,it.height,0,dt,ct,it.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Lt&&At&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Jt,ht,ft[0].width,ft[0].height,it.depth);for(let St=0,Ot=ft.length;St<Ot;St++)if(ut=ft[St],A.format!==Jn)if(dt!==null)if(Lt){if(Nt)if(A.layerUpdates.size>0){let Bt=vh(ut.width,ut.height,A.format,A.type);for(let ye of A.layerUpdates){let bt=ut.data.subarray(ye*Bt/ut.data.BYTES_PER_ELEMENT,(ye+1)*Bt/ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,St,0,0,ye,ut.width,ut.height,1,dt,bt)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,St,0,0,0,ut.width,ut.height,it.depth,dt,ut.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,St,ht,ut.width,ut.height,it.depth,0,ut.data,0,0);else Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Lt?Nt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,St,0,0,0,ut.width,ut.height,it.depth,dt,ct,ut.data):e.texImage3D(i.TEXTURE_2D_ARRAY,St,ht,ut.width,ut.height,it.depth,0,dt,ct,ut.data)}else{Lt&&At&&e.texStorage2D(i.TEXTURE_2D,Jt,ht,ft[0].width,ft[0].height);for(let St=0,Ot=ft.length;St<Ot;St++)ut=ft[St],A.format!==Jn?dt!==null?Lt?Nt&&e.compressedTexSubImage2D(i.TEXTURE_2D,St,0,0,ut.width,ut.height,dt,ut.data):e.compressedTexImage2D(i.TEXTURE_2D,St,ht,ut.width,ut.height,0,ut.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Lt?Nt&&e.texSubImage2D(i.TEXTURE_2D,St,0,0,ut.width,ut.height,dt,ct,ut.data):e.texImage2D(i.TEXTURE_2D,St,ht,ut.width,ut.height,0,dt,ct,ut.data)}else if(A.isDataArrayTexture)if(Lt){if(At&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Jt,ht,it.width,it.height,it.depth),Nt)if(A.layerUpdates.size>0){let St=vh(it.width,it.height,A.format,A.type);for(let Ot of A.layerUpdates){let Bt=it.data.subarray(Ot*St/it.data.BYTES_PER_ELEMENT,(Ot+1)*St/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ot,it.width,it.height,1,dt,ct,Bt)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,dt,ct,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ht,it.width,it.height,it.depth,0,dt,ct,it.data);else if(A.isData3DTexture)Lt?(At&&e.texStorage3D(i.TEXTURE_3D,Jt,ht,it.width,it.height,it.depth),Nt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,dt,ct,it.data)):e.texImage3D(i.TEXTURE_3D,0,ht,it.width,it.height,it.depth,0,dt,ct,it.data);else if(A.isFramebufferTexture){if(At)if(Lt)e.texStorage2D(i.TEXTURE_2D,Jt,ht,it.width,it.height);else{let St=it.width,Ot=it.height;for(let Bt=0;Bt<Jt;Bt++)e.texImage2D(i.TEXTURE_2D,Bt,ht,St,Ot,0,dt,ct,null),St>>=1,Ot>>=1}}else if(ft.length>0){if(Lt&&At){let St=et(ft[0]);e.texStorage2D(i.TEXTURE_2D,Jt,ht,St.width,St.height)}for(let St=0,Ot=ft.length;St<Ot;St++)ut=ft[St],Lt?Nt&&e.texSubImage2D(i.TEXTURE_2D,St,0,0,dt,ct,ut):e.texImage2D(i.TEXTURE_2D,St,ht,dt,ct,ut);A.generateMipmaps=!1}else if(Lt){if(At){let St=et(it);e.texStorage2D(i.TEXTURE_2D,Jt,ht,St.width,St.height)}Nt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt,ct,it)}else e.texImage2D(i.TEXTURE_2D,0,ht,dt,ct,it);v(A)&&f(z),q.__version=I.version,A.onUpdate&&A.onUpdate(A)}S.__version=A.version}function X(S,A,k,z,M,I){let q=s.convert(k.format,k.colorSpace),Z=s.convert(k.type),st=x(k.internalFormat,q,Z,k.colorSpace),lt=n.get(A),it=n.get(k);if(it.__renderTarget=A,!lt.__hasExternalTextures){let dt=Math.max(1,A.width>>I),ct=Math.max(1,A.height>>I);M===i.TEXTURE_3D||M===i.TEXTURE_2D_ARRAY?e.texImage3D(M,I,st,dt,ct,A.depth,0,q,Z,null):e.texImage2D(M,I,st,dt,ct,0,q,Z,null)}e.bindFramebuffer(i.FRAMEBUFFER,S),L(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,z,M,it.__webglTexture,0,W(A)):(M===i.TEXTURE_2D||M>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&M<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,z,M,it.__webglTexture,I),e.bindFramebuffer(i.FRAMEBUFFER,null)}function nt(S,A,k){if(i.bindRenderbuffer(i.RENDERBUFFER,S),A.depthBuffer){let z=A.depthTexture,M=z&&z.isDepthTexture?z.type:null,I=b(A.stencilBuffer,M),q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;L(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,W(A),I,A.width,A.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,W(A),I,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,I,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,S)}else{let z=A.textures;for(let M=0;M<z.length;M++){let I=z[M],q=s.convert(I.format,I.colorSpace),Z=s.convert(I.type),st=x(I.internalFormat,q,Z,I.colorSpace);L(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,W(A),st,A.width,A.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,W(A),st,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,st,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Q(S,A,k){let z=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,S),!A.depthTexture||!A.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let M=n.get(A.depthTexture);if(M.__renderTarget=A,M.__webglTexture&&A.depthTexture.image.width===A.width&&A.depthTexture.image.height===A.height||(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),z){if(M.__webglInit===void 0&&(M.__webglInit=!0,A.depthTexture.addEventListener("dispose",T)),M.__webglTexture===void 0){M.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,M.__webglTexture),O(i.TEXTURE_CUBE_MAP,A.depthTexture);let lt=s.convert(A.depthTexture.format),it=s.convert(A.depthTexture.type),dt;A.depthTexture.format===tr?dt=i.DEPTH_COMPONENT24:A.depthTexture.format===xr&&(dt=i.DEPTH24_STENCIL8);for(let ct=0;ct<6;ct++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,dt,A.width,A.height,0,lt,it,null)}}else G(A.depthTexture,0);let I=M.__webglTexture,q=W(A),Z=z?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,st=A.depthTexture.format===xr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===tr)L(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,Z,I,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,st,Z,I,0);else{if(A.depthTexture.format!==xr)throw new Error("Unknown depthTexture format");L(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,Z,I,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,st,Z,I,0)}}function H(S){let A=n.get(S),k=S.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==S.depthTexture){let z=S.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),z){let M=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,z.removeEventListener("dispose",M)};z.addEventListener("dispose",M),A.__depthDisposeCallback=M}A.__boundDepthTexture=z}if(S.depthTexture&&!A.__autoAllocateDepthBuffer)if(k)for(let z=0;z<6;z++)Q(A.__webglFramebuffer[z],S,z);else{let z=S.texture.mipmaps;z&&z.length>0?Q(A.__webglFramebuffer[0],S,0):Q(A.__webglFramebuffer,S,0)}else if(k){A.__webglDepthbuffer=[];for(let z=0;z<6;z++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[z]),A.__webglDepthbuffer[z]===void 0)A.__webglDepthbuffer[z]=i.createRenderbuffer(),nt(A.__webglDepthbuffer[z],S,!1);else{let M=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,I=A.__webglDepthbuffer[z];i.bindRenderbuffer(i.RENDERBUFFER,I),i.framebufferRenderbuffer(i.FRAMEBUFFER,M,i.RENDERBUFFER,I)}}else{let z=S.texture.mipmaps;if(z&&z.length>0?e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),nt(A.__webglDepthbuffer,S,!1);else{let M=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,I=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,I),i.framebufferRenderbuffer(i.FRAMEBUFFER,M,i.RENDERBUFFER,I)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}let Y=[],j=[];function W(S){return Math.min(r.maxSamples,S.samples)}function L(S){let A=n.get(S);return S.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function K(S,A){let k=S.colorSpace,z=S.format,M=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||k!==pr&&k!==Ii&&(ae.getTransfer(k)===ce?z===Jn&&M===Pn||Ft("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ut("WebGLTextures: Unsupported texture color space:",k)),A}function et(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(c.width=S.naturalWidth||S.width,c.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(c.width=S.displayWidth,c.height=S.displayHeight):(c.width=S.width,c.height=S.height),c}this.allocateTextureUnit=function(){let S=w;return S>=r.maxTextures&&Ft("WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+r.maxTextures),w+=1,S},this.resetTextureUnits=function(){w=0},this.setTexture2D=G,this.setTexture2DArray=function(S,A){let k=n.get(S);S.isRenderTargetTexture===!1&&S.version>0&&k.__version!==S.version?E(k,S,A):(S.isExternalTexture&&(k.__webglTexture=S.sourceTexture?S.sourceTexture:null),e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+A))},this.setTexture3D=function(S,A){let k=n.get(S);S.isRenderTargetTexture===!1&&S.version>0&&k.__version!==S.version?E(k,S,A):e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+A)},this.setTextureCube=function(S,A){let k=n.get(S);S.isCubeDepthTexture!==!0&&S.version>0&&k.__version!==S.version?function(z,M,I){if(M.image.length!==6)return;let q=J(z,M),Z=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+I);let st=n.get(Z);if(Z.version!==st.__version||q===!0){e.activeTexture(i.TEXTURE0+I);let lt=ae.getPrimaries(ae.workingColorSpace),it=M.colorSpace===Ii?null:ae.getPrimaries(M.colorSpace),dt=M.colorSpace===Ii||lt===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let ct=M.isCompressedTexture||M.image[0].isCompressedTexture,ut=M.image[0]&&M.image[0].isDataTexture,ht=[];for(let bt=0;bt<6;bt++)ht[bt]=ct||ut?ut?M.image[bt].image:M.image[bt]:p(M.image[bt],!0,r.maxCubemapSize),ht[bt]=K(M,ht[bt]);let ft=ht[0],Lt=s.convert(M.format,M.colorSpace),At=s.convert(M.type),Nt=x(M.internalFormat,Lt,At,M.colorSpace),Jt=M.isVideoTexture!==!0,St=st.__version===void 0||q===!0,Ot=Z.dataReady,Bt,ye=y(M,ft);if(O(i.TEXTURE_CUBE_MAP,M),ct){Jt&&St&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ye,Nt,ft.width,ft.height);for(let bt=0;bt<6;bt++){Bt=ht[bt].mipmaps;for(let jt=0;jt<Bt.length;jt++){let qt=Bt[jt];M.format!==Jn?Lt!==null?Jt?Ot&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,jt,0,0,qt.width,qt.height,Lt,qt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,jt,Nt,qt.width,qt.height,0,qt.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Jt?Ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,jt,0,0,qt.width,qt.height,Lt,At,qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,jt,Nt,qt.width,qt.height,0,Lt,At,qt.data)}}}else{if(Bt=M.mipmaps,Jt&&St){Bt.length>0&&ye++;let bt=et(ht[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ye,Nt,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(ut){Jt?Ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,ht[bt].width,ht[bt].height,Lt,At,ht[bt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,Nt,ht[bt].width,ht[bt].height,0,Lt,At,ht[bt].data);for(let jt=0;jt<Bt.length;jt++){let qt=Bt[jt].image[bt].image;Jt?Ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,jt+1,0,0,qt.width,qt.height,Lt,At,qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,jt+1,Nt,qt.width,qt.height,0,Lt,At,qt.data)}}else{Jt?Ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,Lt,At,ht[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,Nt,Lt,At,ht[bt]);for(let jt=0;jt<Bt.length;jt++){let qt=Bt[jt];Jt?Ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,jt+1,0,0,Lt,At,qt.image[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,jt+1,Nt,Lt,At,qt.image[bt])}}}v(M)&&f(i.TEXTURE_CUBE_MAP),st.__version=Z.version,M.onUpdate&&M.onUpdate(M)}z.__version=M.version}(k,S,A):e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+A)},this.rebindTextures=function(S,A,k){let z=n.get(S);A!==void 0&&X(z.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&H(S)},this.setupRenderTarget=function(S){let A=S.texture,k=n.get(S),z=n.get(A);S.addEventListener("dispose",C);let M=S.textures,I=S.isWebGLCubeRenderTarget===!0,q=M.length>1;if(q||(z.__webglTexture===void 0&&(z.__webglTexture=i.createTexture()),z.__version=A.version,a.memory.textures++),I){k.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(A.mipmaps&&A.mipmaps.length>0){k.__webglFramebuffer[Z]=[];for(let st=0;st<A.mipmaps.length;st++)k.__webglFramebuffer[Z][st]=i.createFramebuffer()}else k.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){k.__webglFramebuffer=[];for(let Z=0;Z<A.mipmaps.length;Z++)k.__webglFramebuffer[Z]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(q)for(let Z=0,st=M.length;Z<st;Z++){let lt=n.get(M[Z]);lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture(),a.memory.textures++)}if(S.samples>0&&L(S)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Z=0;Z<M.length;Z++){let st=M[Z];k.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[Z]);let lt=s.convert(st.format,st.colorSpace),it=s.convert(st.type),dt=x(st.internalFormat,lt,it,st.colorSpace,S.isXRRenderTarget===!0),ct=W(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,dt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,k.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),nt(k.__webglDepthRenderbuffer,S,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(I){e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture),O(i.TEXTURE_CUBE_MAP,A);for(let Z=0;Z<6;Z++)if(A.mipmaps&&A.mipmaps.length>0)for(let st=0;st<A.mipmaps.length;st++)X(k.__webglFramebuffer[Z][st],S,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,st);else X(k.__webglFramebuffer[Z],S,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);v(A)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(q){for(let Z=0,st=M.length;Z<st;Z++){let lt=M[Z],it=n.get(lt),dt=i.TEXTURE_2D;(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(dt=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,it.__webglTexture),O(dt,lt),X(k.__webglFramebuffer,S,lt,i.COLOR_ATTACHMENT0+Z,dt,0),v(lt)&&f(dt)}e.unbindTexture()}else{let Z=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(Z=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Z,z.__webglTexture),O(Z,A),A.mipmaps&&A.mipmaps.length>0)for(let st=0;st<A.mipmaps.length;st++)X(k.__webglFramebuffer[st],S,A,i.COLOR_ATTACHMENT0,Z,st);else X(k.__webglFramebuffer,S,A,i.COLOR_ATTACHMENT0,Z,0);v(A)&&f(Z),e.unbindTexture()}S.depthBuffer&&H(S)},this.updateRenderTargetMipmap=function(S){let A=S.textures;for(let k=0,z=A.length;k<z;k++){let M=A[k];if(v(M)){let I=_(S),q=n.get(M).__webglTexture;e.bindTexture(I,q),f(I),e.unbindTexture()}}},this.updateMultisampleRenderTarget=function(S){if(S.samples>0){if(L(S)===!1){let A=S.textures,k=S.width,z=S.height,M=i.COLOR_BUFFER_BIT,I=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=n.get(S),Z=A.length>1;if(Z)for(let lt=0;lt<A.length;lt++)e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,q.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,q.__webglMultisampledFramebuffer);let st=S.texture.mipmaps;st&&st.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,q.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,q.__webglFramebuffer);for(let lt=0;lt<A.length;lt++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(M|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(M|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,q.__webglColorRenderbuffer[lt]);let it=n.get(A[lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,it,0)}i.blitFramebuffer(0,0,k,z,0,0,k,z,M,i.NEAREST),l===!0&&(Y.length=0,j.length=0,Y.push(i.COLOR_ATTACHMENT0+lt),S.depthBuffer&&S.resolveDepthBuffer===!1&&(Y.push(I),j.push(I),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,j)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Y))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let lt=0;lt<A.length;lt++){e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,q.__webglColorRenderbuffer[lt]);let it=n.get(A[lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,q.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,it,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,q.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&l){let A=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}},this.setupDepthRenderbuffer=H,this.setupFrameBufferTexture=X,this.useMultisampledRTT=L,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function Uf(i,t){return{convert:function(e,n=Ii){let r,s=ae.getTransfer(n);if(e===Pn)return i.UNSIGNED_BYTE;if(e===jo)return i.UNSIGNED_SHORT_4_4_4_4;if(e===qo)return i.UNSIGNED_SHORT_5_5_5_1;if(e===Ic)return i.UNSIGNED_INT_5_9_9_9_REV;if(e===Lc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(e===Cc)return i.BYTE;if(e===Pc)return i.SHORT;if(e===ps)return i.UNSIGNED_SHORT;if(e===Xo)return i.INT;if(e===Pi)return i.UNSIGNED_INT;if(e===On)return i.FLOAT;if(e===ci)return i.HALF_FLOAT;if(e===Ku)return i.ALPHA;if(e===$u)return i.RGB;if(e===Jn)return i.RGBA;if(e===tr)return i.DEPTH_COMPONENT;if(e===xr)return i.DEPTH_STENCIL;if(e===Yo)return i.RED;if(e===Zo)return i.RED_INTEGER;if(e===fs)return i.RG;if(e===Dc)return i.RG_INTEGER;if(e===Nc)return i.RGBA_INTEGER;if(e===Jo||e===Ko||e===$o||e===Qo)if(s===ce){if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(e===Jo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(e===Ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(e===$o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(e===Qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=t.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(e===Jo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(e===Ko)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(e===$o)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(e===Qo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(e===Uc||e===Fc||e===Oc||e===Bc){if(r=t.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(e===Uc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(e===Fc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(e===Oc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(e===Bc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(e===zc||e===Gc||e===kc||e===Vc||e===Hc||e===Wc||e===Xc){if(r=t.get("WEBGL_compressed_texture_etc"),r===null)return null;if(e===zc||e===Gc)return s===ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(e===kc)return s===ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(e===Vc)return r.COMPRESSED_R11_EAC;if(e===Hc)return r.COMPRESSED_SIGNED_R11_EAC;if(e===Wc)return r.COMPRESSED_RG11_EAC;if(e===Xc)return r.COMPRESSED_SIGNED_RG11_EAC}if(e===jc||e===qc||e===Yc||e===Zc||e===Jc||e===Kc||e===$c||e===Qc||e===th||e===eh||e===nh||e===ih||e===rh||e===sh){if(r=t.get("WEBGL_compressed_texture_astc"),r===null)return null;if(e===jc)return s===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(e===qc)return s===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(e===Yc)return s===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(e===Zc)return s===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(e===Jc)return s===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(e===Kc)return s===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(e===$c)return s===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(e===Qc)return s===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(e===th)return s===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(e===eh)return s===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(e===nh)return s===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(e===ih)return s===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(e===rh)return s===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(e===sh)return s===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(e===ah||e===oh||e===lh){if(r=t.get("EXT_texture_compression_bptc"),r===null)return null;if(e===ah)return s===ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(e===oh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(e===lh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(e===ch||e===hh||e===uh||e===dh){if(r=t.get("EXT_texture_compression_rgtc"),r===null)return null;if(e===ch)return r.COMPRESSED_RED_RGTC1_EXT;if(e===hh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(e===uh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(e===dh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return e===ms?i.UNSIGNED_INT_24_8:i[e]!==void 0?i[e]:null}}}var Lh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Qs(t.texture);t.depthNear===e.depthNear&&t.depthFar===e.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Cn({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Gt(new Je(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dh=class extends si{constructor(t,e){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,m=null,g=null,p=typeof XRWebGLBinding<"u",v=new Lh,f={},_=e.getContextAttributes(),x=null,b=null,y=[],T=[],C=new mt,U=null,w=new $e;w.viewport=new be;let G=new $e;G.viewport=new be;let F=[w,G],P=new zo,R=null,O=null;function J(j){let W=T.indexOf(j.inputSource);if(W===-1)return;let L=y[W];L!==void 0&&(L.update(j.inputSource,j.frame,c||a),L.dispatchEvent({type:j.type,data:j.inputSource}))}function V(){r.removeEventListener("select",J),r.removeEventListener("selectstart",J),r.removeEventListener("selectend",J),r.removeEventListener("squeeze",J),r.removeEventListener("squeezestart",J),r.removeEventListener("squeezeend",J),r.removeEventListener("end",V),r.removeEventListener("inputsourceschange",E);for(let j=0;j<y.length;j++){let W=T[j];W!==null&&(T[j]=null,y[j].disconnect(W))}R=null,O=null,v.reset();for(let j in f)delete f[j];t.setRenderTarget(x),m=null,d=null,u=null,r=null,b=null,Y.stop(),n.isPresenting=!1,t.setPixelRatio(U),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}function E(j){for(let W=0;W<j.removed.length;W++){let L=j.removed[W],K=T.indexOf(L);K>=0&&(T[K]=null,y[K].disconnect(L))}for(let W=0;W<j.added.length;W++){let L=j.added[W],K=T.indexOf(L);if(K===-1){for(let S=0;S<y.length;S++){if(S>=T.length){T.push(L),K=S;break}if(T[S]===null){T[S]=L,K=S;break}}if(K===-1)break}let et=y[K];et&&et.connect(L)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let W=y[j];return W===void 0&&(W=new ts,y[j]=W),W.getTargetRaySpace()},this.getControllerGrip=function(j){let W=y[j];return W===void 0&&(W=new ts,y[j]=W),W.getGripSpace()},this.getHand=function(j){let W=y[j];return W===void 0&&(W=new ts,y[j]=W),W.getHandSpace()},this.setFramebufferScaleFactor=function(j){s=j,n.isPresenting===!0&&Ft("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&Ft("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return u===null&&p&&(u=new XRWebGLBinding(r,e)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(j){if(r=j,r!==null){if(x=t.getRenderTarget(),r.addEventListener("select",J),r.addEventListener("selectstart",J),r.addEventListener("selectend",J),r.addEventListener("squeeze",J),r.addEventListener("squeezestart",J),r.addEventListener("squeezeend",J),r.addEventListener("end",V),r.addEventListener("inputsourceschange",E),_.xrCompatible!==!0&&await e.makeXRCompatible(),U=t.getPixelRatio(),t.getSize(C),p&&"createProjectionLayer"in XRWebGLBinding.prototype){let W=null,L=null,K=null;_.depth&&(K=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,W=_.stencil?xr:tr,L=_.stencil?ms:Pi);let et={colorFormat:e.RGBA8,depthFormat:K,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(et),r.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new En(d.textureWidth,d.textureHeight,{format:Jn,type:Pn,depthTexture:new ji(d.textureWidth,d.textureHeight,L,void 0,void 0,void 0,void 0,void 0,void 0,W),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let W={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,e,W),r.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),b=new En(m.framebufferWidth,m.framebufferHeight,{format:Jn,type:Pn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Y.setContext(r),Y.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};let X=new N,nt=new N;function Q(j,W){W===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(W.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(r===null)return;let W=j.near,L=j.far;v.texture!==null&&(v.depthNear>0&&(W=v.depthNear),v.depthFar>0&&(L=v.depthFar)),P.near=G.near=w.near=W,P.far=G.far=w.far=L,R===P.near&&O===P.far||(r.updateRenderState({depthNear:P.near,depthFar:P.far}),R=P.near,O=P.far),P.layers.mask=6|j.layers.mask,w.layers.mask=-5&P.layers.mask,G.layers.mask=-3&P.layers.mask;let K=j.parent,et=P.cameras;Q(P,K);for(let S=0;S<et.length;S++)Q(et[S],K);et.length===2?function(S,A,k){X.setFromMatrixPosition(A.matrixWorld),nt.setFromMatrixPosition(k.matrixWorld);let z=X.distanceTo(nt),M=A.projectionMatrix.elements,I=k.projectionMatrix.elements,q=M[14]/(M[10]-1),Z=M[14]/(M[10]+1),st=(M[9]+1)/M[5],lt=(M[9]-1)/M[5],it=(M[8]-1)/M[0],dt=(I[8]+1)/I[0],ct=q*it,ut=q*dt,ht=z/(-it+dt),ft=ht*-it;if(A.matrixWorld.decompose(S.position,S.quaternion,S.scale),S.translateX(ft),S.translateZ(ht),S.matrixWorld.compose(S.position,S.quaternion,S.scale),S.matrixWorldInverse.copy(S.matrixWorld).invert(),M[10]===-1)S.projectionMatrix.copy(A.projectionMatrix),S.projectionMatrixInverse.copy(A.projectionMatrixInverse);else{let Lt=q+ht,At=Z+ht,Nt=ct-ft,Jt=ut+(z-ft),St=st*Z/At*Lt,Ot=lt*Z/At*Lt;S.projectionMatrix.makePerspective(Nt,Jt,St,Ot,Lt,At),S.projectionMatrixInverse.copy(S.projectionMatrix).invert()}}(P,w,G):P.projectionMatrix.copy(w.projectionMatrix),function(S,A,k){k===null?S.matrix.copy(A.matrixWorld):(S.matrix.copy(k.matrixWorld),S.matrix.invert(),S.matrix.multiply(A.matrixWorld)),S.matrix.decompose(S.position,S.quaternion,S.scale),S.updateMatrixWorld(!0),S.projectionMatrix.copy(A.projectionMatrix),S.projectionMatrixInverse.copy(A.projectionMatrixInverse),S.isPerspectiveCamera&&(S.fov=2*Kr*Math.atan(1/S.projectionMatrix.elements[5]),S.zoom=1)}(j,P,K)},this.getCamera=function(){return P},this.getFoveation=function(){if(d!==null||m!==null)return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=j)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(P)},this.getCameraTexture=function(j){return f[j]};let H=null,Y=new zd;Y.setAnimationLoop(function(j,W){if(h=W.getViewerPose(c||a),g=W,h!==null){let L=h.views;m!==null&&(t.setRenderTargetFramebuffer(b,m.framebuffer),t.setRenderTarget(b));let K=!1;L.length!==P.cameras.length&&(P.cameras.length=0,K=!0);for(let S=0;S<L.length;S++){let A=L[S],k=null;if(m!==null)k=m.getViewport(A);else{let M=u.getViewSubImage(d,A);k=M.viewport,S===0&&(t.setRenderTargetTextures(b,M.colorTexture,M.depthStencilTexture),t.setRenderTarget(b))}let z=F[S];z===void 0&&(z=new $e,z.layers.enable(S),z.viewport=new be,F[S]=z),z.matrix.fromArray(A.transform.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale),z.projectionMatrix.fromArray(A.projectionMatrix),z.projectionMatrixInverse.copy(z.projectionMatrix).invert(),z.viewport.set(k.x,k.y,k.width,k.height),S===0&&(P.matrix.copy(z.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),K===!0&&P.cameras.push(z)}let et=r.enabledFeatures;if(et&&et.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&p){u=n.getBinding();let S=u.getDepthInformation(L[0]);S&&S.isValid&&S.texture&&v.init(S,r.renderState)}if(et&&et.includes("camera-access")&&p){t.state.unbindTexture(),u=n.getBinding();for(let S=0;S<L.length;S++){let A=L[S].camera;if(A){let k=f[A];k||(k=new Qs,f[A]=k);let z=u.getCameraImage(A);k.sourceTexture=z}}}}for(let L=0;L<y.length;L++){let K=T[L],et=y[L];K!==null&&et!==void 0&&et.update(K,W,c||a)}H&&H(j,W),W.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:W}),g=null}),this.setAnimationLoop=function(j){H=j},this.dispose=function(){}}},Er=new _n,Ff=new Qt;function Of(i,t){function e(r,s){r.matrixAutoUpdate===!0&&r.updateMatrix(),s.value.copy(r.matrix)}function n(r,s){r.opacity.value=s.opacity,s.color&&r.diffuse.value.copy(s.color),s.emissive&&r.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(r.map.value=s.map,e(s.map,r.mapTransform)),s.alphaMap&&(r.alphaMap.value=s.alphaMap,e(s.alphaMap,r.alphaMapTransform)),s.bumpMap&&(r.bumpMap.value=s.bumpMap,e(s.bumpMap,r.bumpMapTransform),r.bumpScale.value=s.bumpScale,s.side===cn&&(r.bumpScale.value*=-1)),s.normalMap&&(r.normalMap.value=s.normalMap,e(s.normalMap,r.normalMapTransform),r.normalScale.value.copy(s.normalScale),s.side===cn&&r.normalScale.value.negate()),s.displacementMap&&(r.displacementMap.value=s.displacementMap,e(s.displacementMap,r.displacementMapTransform),r.displacementScale.value=s.displacementScale,r.displacementBias.value=s.displacementBias),s.emissiveMap&&(r.emissiveMap.value=s.emissiveMap,e(s.emissiveMap,r.emissiveMapTransform)),s.specularMap&&(r.specularMap.value=s.specularMap,e(s.specularMap,r.specularMapTransform)),s.alphaTest>0&&(r.alphaTest.value=s.alphaTest);let a=t.get(s),o=a.envMap,l=a.envMapRotation;o&&(r.envMap.value=o,Er.copy(l),Er.x*=-1,Er.y*=-1,Er.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(Er.y*=-1,Er.z*=-1),r.envMapRotation.value.setFromMatrix4(Ff.makeRotationFromEuler(Er)),r.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=s.reflectivity,r.ior.value=s.ior,r.refractionRatio.value=s.refractionRatio),s.lightMap&&(r.lightMap.value=s.lightMap,r.lightMapIntensity.value=s.lightMapIntensity,e(s.lightMap,r.lightMapTransform)),s.aoMap&&(r.aoMap.value=s.aoMap,r.aoMapIntensity.value=s.aoMapIntensity,e(s.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,s){s.color.getRGB(r.fogColor.value,gh(i)),s.isFog?(r.fogNear.value=s.near,r.fogFar.value=s.far):s.isFogExp2&&(r.fogDensity.value=s.density)},refreshMaterialUniforms:function(r,s,a,o,l){s.isMeshBasicMaterial?n(r,s):s.isMeshLambertMaterial?(n(r,s),s.envMap&&(r.envMapIntensity.value=s.envMapIntensity)):s.isMeshToonMaterial?(n(r,s),function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)}(r,s)):s.isMeshPhongMaterial?(n(r,s),function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)}(r,s),s.envMap&&(r.envMapIntensity.value=s.envMapIntensity)):s.isMeshStandardMaterial?(n(r,s),function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)}(r,s),s.isMeshPhysicalMaterial&&function(c,h,u){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===cn&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,c.specularIntensityMapTransform))}(r,s,l)):s.isMeshMatcapMaterial?(n(r,s),function(c,h){h.matcap&&(c.matcap.value=h.matcap)}(r,s)):s.isMeshDepthMaterial?n(r,s):s.isMeshDistanceMaterial?(n(r,s),function(c,h){let u=t.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far}(r,s)):s.isMeshNormalMaterial?n(r,s):s.isLineBasicMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,e(h.map,c.mapTransform))}(r,s),s.isLineDashedMaterial&&function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale}(r,s)):s.isPointsMaterial?function(c,h,u,d){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*d,h.map&&(c.map.value=h.map,e(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,e(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)}(r,s,a,o):s.isSpriteMaterial?function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,e(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,e(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)}(r,s):s.isShadowMaterial?(r.color.value.copy(s.color),r.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function Bf(i,t,e,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(u,d,m,g){let p=u.value,v=d+"_"+m;if(g[v]===void 0)return g[v]=typeof p=="number"||typeof p=="boolean"?p:p.clone(),!0;{let f=g[v];if(typeof p=="number"||typeof p=="boolean"){if(f!==p)return g[v]=p,!0}else if(f.equals(p)===!1)return f.copy(p),!0}return!1}function c(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?Ft("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Ft("WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let m=a.indexOf(d.__bindingPointIndex);a.splice(m,1),i.deleteBuffer(r[d.id]),delete r[d.id],delete s[d.id]}return{bind:function(u,d){let m=d.program;n.uniformBlockBinding(u,m)},update:function(u,d){let m=r[u.id];m===void 0&&(function(v){let f=v.uniforms,_=0,x=16;for(let y=0,T=f.length;y<T;y++){let C=Array.isArray(f[y])?f[y]:[f[y]];for(let U=0,w=C.length;U<w;U++){let G=C[U],F=Array.isArray(G.value)?G.value:[G.value];for(let P=0,R=F.length;P<R;P++){let O=c(F[P]),J=_%x,V=J%O.boundary,E=J+V;_+=V,E!==0&&x-E<O.storage&&(_+=x-E),G.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=_,_+=O.storage}}}let b=_%x;b>0&&(_+=x-b),v.__size=_,v.__cache={}}(u),m=function(v){let f=function(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return Ut("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}();v.__bindingPointIndex=f;let _=i.createBuffer(),x=v.__size,b=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,x,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,f,_),_}(u),r[u.id]=m,u.addEventListener("dispose",h));let g=d.program;n.updateUBOMapping(u,g);let p=t.render.frame;s[u.id]!==p&&(function(v){let f=r[v.id],_=v.uniforms,x=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,f);for(let b=0,y=_.length;b<y;b++){let T=Array.isArray(_[b])?_[b]:[_[b]];for(let C=0,U=T.length;C<U;C++){let w=T[C];if(l(w,b,C,x)===!0){let G=w.__offset,F=Array.isArray(w.value)?w.value:[w.value],P=0;for(let R=0;R<F.length;R++){let O=F[R],J=c(O);typeof O=="number"||typeof O=="boolean"?(w.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,G+P,w.__data)):O.isMatrix3?(w.__data[0]=O.elements[0],w.__data[1]=O.elements[1],w.__data[2]=O.elements[2],w.__data[3]=0,w.__data[4]=O.elements[3],w.__data[5]=O.elements[4],w.__data[6]=O.elements[5],w.__data[7]=0,w.__data[8]=O.elements[6],w.__data[9]=O.elements[7],w.__data[10]=O.elements[8],w.__data[11]=0):(O.toArray(w.__data,P),P+=J.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,G,w.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}(u),s[u.id]=p)},dispose:function(){for(let u in r)i.deleteBuffer(r[u]);a=[],r={},s={}}}}var zf=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hi=null,al=class{constructor(t={}){let{canvas:e=od(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:m=Pn}=t,g;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let p=m,v=new Set([Nc,Dc,Zo]),f=new Set([Pn,Pi,ps,ms,jo,qo]),_=new Uint32Array(4),x=new Int32Array(4),b=null,y=null,T=[],C=[],U=null;this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,G=!1;this._outputColorSpace=Ae;let F=0,P=0,R=null,O=-1,J=null,V=new be,E=new be,X=null,nt=new Vt(0),Q=0,H=e.width,Y=e.height,j=1,W=null,L=null,K=new be(0,0,H,Y),et=new be(0,0,H,Y),S=!1,A=new Xi,k=!1,z=!1,M=new Qt,I=new N,q=new be,Z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function lt(){return R===null?j:1}let it,dt,ct,ut,ht,ft,Lt,At,Nt,Jt,St,Ot,Bt,ye,bt,jt,qt,yn,nn,Ve,pe,fe,Gn,tt=n;function gi(B,at){return e.getContext(B,at)}try{let B={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${eo}`),e.addEventListener("webglcontextlost",As,!1),e.addEventListener("webglcontextrestored",rr,!1),e.addEventListener("webglcontextcreationerror",xn,!1),tt===null){let at="webgl2";if(tt=gi(at,B),tt===null)throw gi(at)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(B){throw Ut("WebGLRenderer: "+B.message),B}function Ni(){it=new um(tt),it.init(),pe=new Uf(tt,it),dt=new om(tt,it,t,pe),ct=new Df(tt,it),dt.reversedDepthBuffer&&d&&ct.buffers.depth.setReversed(!0),ut=new mm(tt),ht=new bf,ft=new Nf(tt,it,ct,ht,dt,pe,ut),Lt=new hm(w),At=new nm(tt),fe=new sm(tt,At),Nt=new dm(tt,At,ut,fe),Jt=new gm(tt,Nt,At,fe,ut),yn=new fm(tt,dt,ft),bt=new lm(ht),St=new Mf(w,Lt,it,dt,fe,bt),Ot=new Of(w,ht),Bt=new Tf,ye=new Cf(it),qt=new rm(w,Lt,ct,Jt,g,l),jt=new Lf(w,Jt,dt),Gn=new Bf(tt,ut,dt,ct),nn=new am(tt,it,ut),Ve=new pm(tt,it,ut),ut.programs=St.programs,w.capabilities=dt,w.extensions=it,w.properties=ht,w.renderLists=Bt,w.shadowMap=jt,w.state=ct,w.info=ut}Ni(),p!==Pn&&(U=new vm(p,e.width,e.height,r,s));let xe=new Dh(w,tt);function As(B){B.preventDefault(),mh("WebGLRenderer: Context Lost."),G=!0}function rr(){mh("WebGLRenderer: Context Restored."),G=!1;let B=ut.autoReset,at=jt.enabled,D=jt.autoUpdate,$=jt.needsUpdate,rt=jt.type;Ni(),ut.autoReset=B,jt.enabled=at,jt.autoUpdate=D,jt.needsUpdate=$,jt.type=rt}function xn(B){Ut("WebGLRenderer: A WebGL context could not be created. Reason: ",B.statusMessage)}function _i(B){let at=B.target;at.removeEventListener("dispose",_i),function(D){(function($){let rt=ht.get($).programs;rt!==void 0&&(rt.forEach(function(pt){St.releaseProgram(pt)}),$.isShaderMaterial&&St.releaseShaderCache($))})(D),ht.remove(D)}(at)}function sr(B,at,D){B.transparent===!0&&B.side===se&&B.forceSinglePass===!1?(B.side=cn,B.needsUpdate=!0,Pr(B,at,D),B.side=hs,B.needsUpdate=!0,Pr(B,at,D),B.side=se):Pr(B,at,D)}this.xr=xe,this.getContext=function(){return tt},this.getContextAttributes=function(){return tt.getContextAttributes()},this.forceContextLoss=function(){let B=it.get("WEBGL_lose_context");B&&B.loseContext()},this.forceContextRestore=function(){let B=it.get("WEBGL_lose_context");B&&B.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(B){B!==void 0&&(j=B,this.setSize(H,Y,!1))},this.getSize=function(B){return B.set(H,Y)},this.setSize=function(B,at,D=!0){xe.isPresenting?Ft("WebGLRenderer: Can't change size while VR device is presenting."):(H=B,Y=at,e.width=Math.floor(B*j),e.height=Math.floor(at*j),D===!0&&(e.style.width=B+"px",e.style.height=at+"px"),U!==null&&U.setSize(e.width,e.height),this.setViewport(0,0,B,at))},this.getDrawingBufferSize=function(B){return B.set(H*j,Y*j).floor()},this.setDrawingBufferSize=function(B,at,D){H=B,Y=at,j=D,e.width=Math.floor(B*D),e.height=Math.floor(at*D),this.setViewport(0,0,B,at)},this.setEffects=function(B){if(p!==Pn){if(B){for(let at=0;at<B.length;at++)if(B[at].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(B||[])}else console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.")},this.getCurrentViewport=function(B){return B.copy(V)},this.getViewport=function(B){return B.copy(K)},this.setViewport=function(B,at,D,$){B.isVector4?K.set(B.x,B.y,B.z,B.w):K.set(B,at,D,$),ct.viewport(V.copy(K).multiplyScalar(j).round())},this.getScissor=function(B){return B.copy(et)},this.setScissor=function(B,at,D,$){B.isVector4?et.set(B.x,B.y,B.z,B.w):et.set(B,at,D,$),ct.scissor(E.copy(et).multiplyScalar(j).round())},this.getScissorTest=function(){return S},this.setScissorTest=function(B){ct.setScissorTest(S=B)},this.setOpaqueSort=function(B){W=B},this.setTransparentSort=function(B){L=B},this.getClearColor=function(B){return B.copy(qt.getClearColor())},this.setClearColor=function(){qt.setClearColor(...arguments)},this.getClearAlpha=function(){return qt.getClearAlpha()},this.setClearAlpha=function(){qt.setClearAlpha(...arguments)},this.clear=function(B=!0,at=!0,D=!0){let $=0;if(B){let rt=!1;if(R!==null){let pt=R.texture.format;rt=v.has(pt)}if(rt){let pt=R.texture.type,gt=f.has(pt),ot=qt.getClearColor(),_t=qt.getClearAlpha(),wt=ot.r,Pt=ot.g,Rt=ot.b;gt?(_[0]=wt,_[1]=Pt,_[2]=Rt,_[3]=_t,tt.clearBufferuiv(tt.COLOR,0,_)):(x[0]=wt,x[1]=Pt,x[2]=Rt,x[3]=_t,tt.clearBufferiv(tt.COLOR,0,x))}else $|=tt.COLOR_BUFFER_BIT}at&&($|=tt.DEPTH_BUFFER_BIT),D&&($|=tt.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&tt.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",As,!1),e.removeEventListener("webglcontextrestored",rr,!1),e.removeEventListener("webglcontextcreationerror",xn,!1),qt.dispose(),Bt.dispose(),ye.dispose(),ht.dispose(),Lt.dispose(),Jt.dispose(),fe.dispose(),Gn.dispose(),St.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",Rr),xe.removeEventListener("sessionend",kn),He.stop()},this.renderBufferDirect=function(B,at,D,$,rt,pt){at===null&&(at=Z);let gt=rt.isMesh&&rt.matrixWorld.determinant()<0,ot=function(re,Ee,Ke,Ht,Yt){Ee.isScene!==!0&&(Ee=Z),ft.resetTextureUnits();let Vn=Ee.fog,xl=Ht.isMeshStandardMaterial||Ht.isMeshLambertMaterial||Ht.isMeshPhongMaterial?Ee.environment:null,wa=R===null?w.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:pr,Is=Ht.isMeshStandardMaterial||Ht.isMeshLambertMaterial&&!Ht.envMap||Ht.isMeshPhongMaterial&&!Ht.envMap,$n=Lt.get(Ht.envMap||xl,Is),Lr=Ht.vertexColors===!0&&!!Ke.attributes.color&&Ke.attributes.color.itemSize===4,vi=!!Ke.attributes.tangent&&(!!Ht.normalMap||Ht.anisotropy>0),Ml=!!Ke.morphAttributes.position,Dr=!!Ke.morphAttributes.normal,vp=!!Ke.morphAttributes.color,Xh=Zn;Ht.toneMapped&&(R!==null&&R.isXRRenderTarget!==!0||(Xh=w.toneMapping));let jh=Ke.morphAttributes.position||Ke.morphAttributes.normal||Ke.morphAttributes.color,yp=jh!==void 0?jh.length:0,ne=ht.get(Ht),ar=y.state.lights;if(k===!0&&(z===!0||re!==J)){let Ln=re===J&&Ht.id===O;bt.setState(Ht,re,Ln)}let Hn=!1;Ht.version===ne.__version?ne.needsLights&&ne.lightsStateVersion!==ar.state.version||ne.outputColorSpace!==wa||Yt.isBatchedMesh&&ne.batching===!1?Hn=!0:Yt.isBatchedMesh||ne.batching!==!0?Yt.isBatchedMesh&&ne.batchingColor===!0&&Yt.colorTexture===null||Yt.isBatchedMesh&&ne.batchingColor===!1&&Yt.colorTexture!==null||Yt.isInstancedMesh&&ne.instancing===!1?Hn=!0:Yt.isInstancedMesh||ne.instancing!==!0?Yt.isSkinnedMesh&&ne.skinning===!1?Hn=!0:Yt.isSkinnedMesh||ne.skinning!==!0?Yt.isInstancedMesh&&ne.instancingColor===!0&&Yt.instanceColor===null||Yt.isInstancedMesh&&ne.instancingColor===!1&&Yt.instanceColor!==null||Yt.isInstancedMesh&&ne.instancingMorph===!0&&Yt.morphTexture===null||Yt.isInstancedMesh&&ne.instancingMorph===!1&&Yt.morphTexture!==null||ne.envMap!==$n||Ht.fog===!0&&ne.fog!==Vn?Hn=!0:ne.numClippingPlanes===void 0||ne.numClippingPlanes===bt.numPlanes&&ne.numIntersection===bt.numIntersection?(ne.vertexAlphas!==Lr||ne.vertexTangents!==vi||ne.morphTargets!==Ml||ne.morphNormals!==Dr||ne.morphColors!==vp||ne.toneMapping!==Xh||ne.morphTargetsCount!==yp)&&(Hn=!0):Hn=!0:Hn=!0:Hn=!0:Hn=!0:(Hn=!0,ne.__version=Ht.version);let or=ne.currentProgram;Hn===!0&&(or=Pr(Ht,Ee,Yt));let qh=!1,Ls=!1,bl=!1,we=or.getUniforms(),Ui=ne.uniforms;if(ct.useProgram(or.program)&&(qh=!0,Ls=!0,bl=!0),Ht.id!==O&&(O=Ht.id,Ls=!0),qh||J!==re){ct.buffers.depth.getReversed()&&re.reversedDepth!==!0&&(re._reversedDepth=!0,re.updateProjectionMatrix()),we.setValue(tt,"projectionMatrix",re.projectionMatrix),we.setValue(tt,"viewMatrix",re.matrixWorldInverse);let Ln=we.map.cameraPosition;Ln!==void 0&&Ln.setValue(tt,I.setFromMatrixPosition(re.matrixWorld)),dt.logarithmicDepthBuffer&&we.setValue(tt,"logDepthBufFC",2/(Math.log(re.far+1)/Math.LN2)),(Ht.isMeshPhongMaterial||Ht.isMeshToonMaterial||Ht.isMeshLambertMaterial||Ht.isMeshBasicMaterial||Ht.isMeshStandardMaterial||Ht.isShaderMaterial)&&we.setValue(tt,"isOrthographic",re.isOrthographicCamera===!0),J!==re&&(J=re,Ls=!0,bl=!0)}if(ne.needsLights&&(ar.state.directionalShadowMap.length>0&&we.setValue(tt,"directionalShadowMap",ar.state.directionalShadowMap,ft),ar.state.spotShadowMap.length>0&&we.setValue(tt,"spotShadowMap",ar.state.spotShadowMap,ft),ar.state.pointShadowMap.length>0&&we.setValue(tt,"pointShadowMap",ar.state.pointShadowMap,ft)),Yt.isSkinnedMesh){we.setOptional(tt,Yt,"bindMatrix"),we.setOptional(tt,Yt,"bindMatrixInverse");let Ln=Yt.skeleton;Ln&&(Ln.boneTexture===null&&Ln.computeBoneTexture(),we.setValue(tt,"boneTexture",Ln.boneTexture,ft))}Yt.isBatchedMesh&&(we.setOptional(tt,Yt,"batchingTexture"),we.setValue(tt,"batchingTexture",Yt._matricesTexture,ft),we.setOptional(tt,Yt,"batchingIdTexture"),we.setValue(tt,"batchingIdTexture",Yt._indirectTexture,ft),we.setOptional(tt,Yt,"batchingColorTexture"),Yt._colorsTexture!==null&&we.setValue(tt,"batchingColorTexture",Yt._colorsTexture,ft));let Sl=Ke.morphAttributes;Sl.position===void 0&&Sl.normal===void 0&&Sl.color===void 0||yn.update(Yt,Ke,or),(Ls||ne.receiveShadow!==Yt.receiveShadow)&&(ne.receiveShadow=Yt.receiveShadow,we.setValue(tt,"receiveShadow",Yt.receiveShadow)),(Ht.isMeshStandardMaterial||Ht.isMeshLambertMaterial||Ht.isMeshPhongMaterial)&&Ht.envMap===null&&Ee.environment!==null&&(Ui.envMapIntensity.value=Ee.environmentIntensity),Ui.dfgLUT!==void 0&&(Ui.dfgLUT.value=(hi===null&&(hi=new Js(zf,16,16,fs,ci),hi.name="DFG_LUT",hi.minFilter=Ye,hi.magFilter=Ye,hi.wrapS=ri,hi.wrapT=ri,hi.generateMipmaps=!1,hi.needsUpdate=!0),hi)),Ls&&(we.setValue(tt,"toneMappingExposure",w.toneMappingExposure),ne.needsLights&&(Wn=bl,(Qn=Ui).ambientLightColor.needsUpdate=Wn,Qn.lightProbe.needsUpdate=Wn,Qn.directionalLights.needsUpdate=Wn,Qn.directionalLightShadows.needsUpdate=Wn,Qn.pointLights.needsUpdate=Wn,Qn.pointLightShadows.needsUpdate=Wn,Qn.spotLights.needsUpdate=Wn,Qn.spotLightShadows.needsUpdate=Wn,Qn.rectAreaLights.needsUpdate=Wn,Qn.hemisphereLights.needsUpdate=Wn),Vn&&Ht.fog===!0&&Ot.refreshFogUniforms(Ui,Vn),Ot.refreshMaterialUniforms(Ui,Ht,j,Y,y.state.transmissionRenderTarget[re.id]),_s.upload(tt,Ps(ne),Ui,ft));var Qn,Wn;if(Ht.isShaderMaterial&&Ht.uniformsNeedUpdate===!0&&(_s.upload(tt,Ps(ne),Ui,ft),Ht.uniformsNeedUpdate=!1),Ht.isSpriteMaterial&&we.setValue(tt,"center",Yt.center),we.setValue(tt,"modelViewMatrix",Yt.modelViewMatrix),we.setValue(tt,"normalMatrix",Yt.normalMatrix),we.setValue(tt,"modelMatrix",Yt.matrixWorld),Ht.isShaderMaterial||Ht.isRawShaderMaterial){let Ln=Ht.uniformsGroups;for(let Tl=0,xp=Ln.length;Tl<xp;Tl++){let Yh=Ln[Tl];Gn.update(Yh,or),Gn.bind(Yh,or)}}return or}(B,at,D,$,rt);ct.setMaterial($,gt);let _t=D.index,wt=1;if($.wireframe===!0){if(_t=Nt.getWireframeAttribute(D),_t===void 0)return;wt=2}let Pt=D.drawRange,Rt=D.attributes.position,xt=Pt.start*wt,Xt=(Pt.start+Pt.count)*wt;pt!==null&&(xt=Math.max(xt,pt.start*wt),Xt=Math.min(Xt,(pt.start+pt.count)*wt)),_t!==null?(xt=Math.max(xt,0),Xt=Math.min(Xt,_t.count)):Rt!=null&&(xt=Math.max(xt,0),Xt=Math.min(Xt,Rt.count));let le=Xt-xt;if(le<0||le===1/0)return;let Ue;fe.setup(rt,$,ot,D,_t);let Te=nn;if(_t!==null&&(Ue=At.get(_t),Te=Ve,Te.setIndex(Ue)),rt.isMesh)$.wireframe===!0?(ct.setLineWidth($.wireframeLinewidth*lt()),Te.setMode(tt.LINES)):Te.setMode(tt.TRIANGLES);else if(rt.isLine){let re=$.linewidth;re===void 0&&(re=1),ct.setLineWidth(re*lt()),rt.isLineSegments?Te.setMode(tt.LINES):rt.isLineLoop?Te.setMode(tt.LINE_LOOP):Te.setMode(tt.LINE_STRIP)}else rt.isPoints?Te.setMode(tt.POINTS):rt.isSprite&&Te.setMode(tt.TRIANGLES);if(rt.isBatchedMesh)if(rt._multiDrawInstances!==null)js("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Te.renderMultiDrawInstances(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount,rt._multiDrawInstances);else if(it.get("WEBGL_multi_draw"))Te.renderMultiDraw(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount);else{let re=rt._multiDrawStarts,Ee=rt._multiDrawCounts,Ke=rt._multiDrawCount,Ht=_t?At.get(_t).bytesPerElement:1,Yt=ht.get($).currentProgram.getUniforms();for(let Vn=0;Vn<Ke;Vn++)Yt.setValue(tt,"_gl_DrawID",Vn),Te.render(re[Vn]/Ht,Ee[Vn])}else if(rt.isInstancedMesh)Te.renderInstances(xt,le,rt.count);else if(D.isInstancedBufferGeometry){let re=D._maxInstanceCount!==void 0?D._maxInstanceCount:1/0,Ee=Math.min(D.instanceCount,re);Te.renderInstances(xt,le,Ee)}else Te.render(xt,le)},this.compile=function(B,at,D=null){D===null&&(D=B),y=ye.get(D),y.init(at),C.push(y),D.traverseVisible(function(rt){rt.isLight&&rt.layers.test(at.layers)&&(y.pushLight(rt),rt.castShadow&&y.pushShadow(rt))}),B!==D&&B.traverseVisible(function(rt){rt.isLight&&rt.layers.test(at.layers)&&(y.pushLight(rt),rt.castShadow&&y.pushShadow(rt))}),y.setupLights();let $=new Set;return B.traverse(function(rt){if(!(rt.isMesh||rt.isPoints||rt.isLine||rt.isSprite))return;let pt=rt.material;if(pt)if(Array.isArray(pt))for(let gt=0;gt<pt.length;gt++){let ot=pt[gt];sr(ot,D,rt),$.add(ot)}else sr(pt,D,rt),$.add(pt)}),y=C.pop(),$},this.compileAsync=function(B,at,D=null){let $=this.compile(B,at,D);return new Promise(rt=>{function pt(){$.forEach(function(gt){ht.get(gt).currentProgram.isReady()&&$.delete(gt)}),$.size!==0?setTimeout(pt,10):rt(B)}it.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let Mn=null;function Rr(){He.stop()}function kn(){He.start()}let He=new zd;function In(B,at,D,$){if(B.visible===!1)return;if(B.layers.test(at.layers)){if(B.isGroup)D=B.renderOrder;else if(B.isLOD)B.autoUpdate===!0&&B.update(at);else if(B.isLight)y.pushLight(B),B.castShadow&&y.pushShadow(B);else if(B.isSprite){if(!B.frustumCulled||A.intersectsSprite(B)){$&&q.setFromMatrixPosition(B.matrixWorld).applyMatrix4(M);let pt=Jt.update(B),gt=B.material;gt.visible&&b.push(B,pt,gt,D,q.z,null)}}else if((B.isMesh||B.isLine||B.isPoints)&&(!B.frustumCulled||A.intersectsObject(B))){let pt=Jt.update(B),gt=B.material;if($&&(B.boundingSphere!==void 0?(B.boundingSphere===null&&B.computeBoundingSphere(),q.copy(B.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),q.copy(pt.boundingSphere.center)),q.applyMatrix4(B.matrixWorld).applyMatrix4(M)),Array.isArray(gt)){let ot=pt.groups;for(let _t=0,wt=ot.length;_t<wt;_t++){let Pt=ot[_t],Rt=gt[Pt.materialIndex];Rt&&Rt.visible&&b.push(B,pt,Rt,D,q.z,Pt)}}else gt.visible&&b.push(B,pt,gt,D,q.z,null)}}let rt=B.children;for(let pt=0,gt=rt.length;pt<gt;pt++)In(rt[pt],at,D,$)}function Ea(B,at,D,$){let{opaque:rt,transmissive:pt,transparent:gt}=B;y.setupLightsView(D),k===!0&&bt.setGlobalState(w.clippingPlanes,D),$&&ct.viewport(V.copy($)),rt.length>0&&Cr(rt,at,D),pt.length>0&&Cr(pt,at,D),gt.length>0&&Cr(gt,at,D),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function Rs(B,at,D,$){if((D.isScene===!0?D.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[$.id]===void 0){let Rt=it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[$.id]=new En(1,1,{generateMipmaps:!0,type:Rt?ci:Pn,minFilter:yr,samples:Math.max(4,dt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace})}let rt=y.state.transmissionRenderTarget[$.id],pt=$.viewport||V;rt.setSize(pt.z*w.transmissionResolutionScale,pt.w*w.transmissionResolutionScale);let gt=w.getRenderTarget(),ot=w.getActiveCubeFace(),_t=w.getActiveMipmapLevel();w.setRenderTarget(rt),w.getClearColor(nt),Q=w.getClearAlpha(),Q<1&&w.setClearColor(16777215,.5),w.clear(),st&&qt.render(D);let wt=w.toneMapping;w.toneMapping=Zn;let Pt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),y.setupLightsView($),k===!0&&bt.setGlobalState(w.clippingPlanes,$),Cr(B,D,$),ft.updateMultisampleRenderTarget(rt),ft.updateRenderTargetMipmap(rt),it.has("WEBGL_multisampled_render_to_texture")===!1){let Rt=!1;for(let xt=0,Xt=at.length;xt<Xt;xt++){let le=at[xt],{object:Ue,geometry:Te,material:re,group:Ee}=le;if(re.side===se&&Ue.layers.test($.layers)){let Ke=re.side;re.side=cn,re.needsUpdate=!0,Cs(Ue,D,$,Te,re,Ee),re.side=Ke,re.needsUpdate=!0,Rt=!0}}Rt===!0&&(ft.updateMultisampleRenderTarget(rt),ft.updateRenderTargetMipmap(rt))}w.setRenderTarget(gt,ot,_t),w.setClearColor(nt,Q),Pt!==void 0&&($.viewport=Pt),w.toneMapping=wt}function Cr(B,at,D){let $=at.isScene===!0?at.overrideMaterial:null;for(let rt=0,pt=B.length;rt<pt;rt++){let gt=B[rt],{object:ot,geometry:_t,group:wt}=gt,Pt=gt.material;Pt.allowOverride===!0&&$!==null&&(Pt=$),ot.layers.test(D.layers)&&Cs(ot,at,D,_t,Pt,wt)}}function Cs(B,at,D,$,rt,pt){B.onBeforeRender(w,at,D,$,rt,pt),B.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,B.matrixWorld),B.normalMatrix.getNormalMatrix(B.modelViewMatrix),rt.onBeforeRender(w,at,D,$,B,pt),rt.transparent===!0&&rt.side===se&&rt.forceSinglePass===!1?(rt.side=cn,rt.needsUpdate=!0,w.renderBufferDirect(D,at,$,rt,B,pt),rt.side=hs,rt.needsUpdate=!0,w.renderBufferDirect(D,at,$,rt,B,pt),rt.side=se):w.renderBufferDirect(D,at,$,rt,B,pt),B.onAfterRender(w,at,D,$,rt,pt)}function Pr(B,at,D){at.isScene!==!0&&(at=Z);let $=ht.get(B),rt=y.state.lights,pt=y.state.shadowsArray,gt=rt.state.version,ot=St.getParameters(B,rt.state,pt,at,D),_t=St.getProgramCacheKey(ot),wt=$.programs;$.environment=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?at.environment:null,$.fog=at.fog;let Pt=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap;$.envMap=Lt.get(B.envMap||$.environment,Pt),$.envMapRotation=$.environment!==null&&B.envMap===null?at.environmentRotation:B.envMapRotation,wt===void 0&&(B.addEventListener("dispose",_i),wt=new Map,$.programs=wt);let Rt=wt.get(_t);if(Rt!==void 0){if($.currentProgram===Rt&&$.lightsStateVersion===gt)return Ir(B,ot),Rt}else ot.uniforms=St.getUniforms(B),B.onBeforeCompile(ot,w),Rt=St.acquireProgram(ot,_t),wt.set(_t,Rt),$.uniforms=ot.uniforms;let xt=$.uniforms;return(B.isShaderMaterial||B.isRawShaderMaterial)&&B.clipping!==!0||(xt.clippingPlanes=bt.uniform),Ir(B,ot),$.needsLights=function(Xt){return Xt.isMeshLambertMaterial||Xt.isMeshToonMaterial||Xt.isMeshPhongMaterial||Xt.isMeshStandardMaterial||Xt.isShadowMaterial||Xt.isShaderMaterial&&Xt.lights===!0}(B),$.lightsStateVersion=gt,$.needsLights&&(xt.ambientLightColor.value=rt.state.ambient,xt.lightProbe.value=rt.state.probe,xt.directionalLights.value=rt.state.directional,xt.directionalLightShadows.value=rt.state.directionalShadow,xt.spotLights.value=rt.state.spot,xt.spotLightShadows.value=rt.state.spotShadow,xt.rectAreaLights.value=rt.state.rectArea,xt.ltc_1.value=rt.state.rectAreaLTC1,xt.ltc_2.value=rt.state.rectAreaLTC2,xt.pointLights.value=rt.state.point,xt.pointLightShadows.value=rt.state.pointShadow,xt.hemisphereLights.value=rt.state.hemi,xt.directionalShadowMatrix.value=rt.state.directionalShadowMatrix,xt.spotLightMatrix.value=rt.state.spotLightMatrix,xt.spotLightMap.value=rt.state.spotLightMap,xt.pointShadowMatrix.value=rt.state.pointShadowMatrix),$.currentProgram=Rt,$.uniformsList=null,Rt}function Ps(B){if(B.uniformsList===null){let at=B.currentProgram.getUniforms();B.uniformsList=_s.seqWithValue(at.seq,B.uniforms)}return B.uniformsList}function Ir(B,at){let D=ht.get(B);D.outputColorSpace=at.outputColorSpace,D.batching=at.batching,D.batchingColor=at.batchingColor,D.instancing=at.instancing,D.instancingColor=at.instancingColor,D.instancingMorph=at.instancingMorph,D.skinning=at.skinning,D.morphTargets=at.morphTargets,D.morphNormals=at.morphNormals,D.morphColors=at.morphColors,D.morphTargetsCount=at.morphTargetsCount,D.numClippingPlanes=at.numClippingPlanes,D.numIntersection=at.numClipIntersection,D.vertexAlphas=at.vertexAlphas,D.vertexTangents=at.vertexTangents,D.toneMapping=at.toneMapping}He.setAnimationLoop(function(B){Mn&&Mn(B)}),typeof self<"u"&&He.setContext(self),this.setAnimationLoop=function(B){Mn=B,xe.setAnimationLoop(B),B===null?He.stop():He.start()},xe.addEventListener("sessionstart",Rr),xe.addEventListener("sessionend",kn),this.render=function(B,at){if(at!==void 0&&at.isCamera!==!0)return void Ut("WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(G===!0)return;let D=xe.enabled===!0&&xe.isPresenting===!0,$=U!==null&&(R===null||D)&&U.begin(w,R);if(B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),at.parent===null&&at.matrixWorldAutoUpdate===!0&&at.updateMatrixWorld(),xe.enabled!==!0||xe.isPresenting!==!0||U!==null&&U.isCompositing()!==!1||(xe.cameraAutoUpdate===!0&&xe.updateCamera(at),at=xe.getCamera()),B.isScene===!0&&B.onBeforeRender(w,B,at,R),y=ye.get(B,C.length),y.init(at),C.push(y),M.multiplyMatrices(at.projectionMatrix,at.matrixWorldInverse),A.setFromProjectionMatrix(M,wi,at.reversedDepth),z=this.localClippingEnabled,k=bt.init(this.clippingPlanes,z),b=Bt.get(B,T.length),b.init(),T.push(b),xe.enabled===!0&&xe.isPresenting===!0){let pt=w.xr.getDepthSensingMesh();pt!==null&&In(pt,at,-1/0,w.sortObjects)}In(B,at,0,w.sortObjects),b.finish(),w.sortObjects===!0&&b.sort(W,L),st=xe.enabled===!1||xe.isPresenting===!1||xe.hasDepthSensing()===!1,st&&qt.addToRenderList(b,B),this.info.render.frame++,k===!0&&bt.beginShadows();let rt=y.state.shadowsArray;if(jt.render(rt,B,at),k===!0&&bt.endShadows(),this.info.autoReset===!0&&this.info.reset(),($&&U.hasRenderPass())===!1){let pt=b.opaque,gt=b.transmissive;if(y.setupLights(),at.isArrayCamera){let ot=at.cameras;if(gt.length>0)for(let _t=0,wt=ot.length;_t<wt;_t++)Rs(pt,gt,B,ot[_t]);st&&qt.render(B);for(let _t=0,wt=ot.length;_t<wt;_t++){let Pt=ot[_t];Ea(b,B,Pt,Pt.viewport)}}else gt.length>0&&Rs(pt,gt,B,at),st&&qt.render(B),Ea(b,B,at)}R!==null&&P===0&&(ft.updateMultisampleRenderTarget(R),ft.updateRenderTargetMipmap(R)),$&&U.end(w),B.isScene===!0&&B.onAfterRender(w,B,at),fe.resetDefaultState(),O=-1,J=null,C.pop(),C.length>0?(y=C[C.length-1],k===!0&&bt.setGlobalState(w.clippingPlanes,y.state.camera)):y=null,T.pop(),b=T.length>0?T[T.length-1]:null},this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(B,at,D){let $=ht.get(B);$.__autoAllocateDepthBuffer=B.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),ht.get(B.texture).__webglTexture=at,ht.get(B.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:D,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(B,at){let D=ht.get(B);D.__webglFramebuffer=at,D.__useDefaultFramebuffer=at===void 0};let _l=tt.createFramebuffer();this.setRenderTarget=function(B,at=0,D=0){R=B,F=at,P=D;let $=null,rt=!1,pt=!1;if(B){let gt=ht.get(B);if(gt.__useDefaultFramebuffer!==void 0)return ct.bindFramebuffer(tt.FRAMEBUFFER,gt.__webglFramebuffer),V.copy(B.viewport),E.copy(B.scissor),X=B.scissorTest,ct.viewport(V),ct.scissor(E),ct.setScissorTest(X),void(O=-1);if(gt.__webglFramebuffer===void 0)ft.setupRenderTarget(B);else if(gt.__hasExternalTextures)ft.rebindTextures(B,ht.get(B.texture).__webglTexture,ht.get(B.depthTexture).__webglTexture);else if(B.depthBuffer){let wt=B.depthTexture;if(gt.__boundDepthTexture!==wt){if(wt!==null&&ht.has(wt)&&(B.width!==wt.image.width||B.height!==wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ft.setupDepthRenderbuffer(B)}}let ot=B.texture;(ot.isData3DTexture||ot.isDataArrayTexture||ot.isCompressedArrayTexture)&&(pt=!0);let _t=ht.get(B).__webglFramebuffer;B.isWebGLCubeRenderTarget?($=Array.isArray(_t[at])?_t[at][D]:_t[at],rt=!0):$=B.samples>0&&ft.useMultisampledRTT(B)===!1?ht.get(B).__webglMultisampledFramebuffer:Array.isArray(_t)?_t[D]:_t,V.copy(B.viewport),E.copy(B.scissor),X=B.scissorTest}else V.copy(K).multiplyScalar(j).floor(),E.copy(et).multiplyScalar(j).floor(),X=S;if(D!==0&&($=_l),ct.bindFramebuffer(tt.FRAMEBUFFER,$)&&ct.drawBuffers(B,$),ct.viewport(V),ct.scissor(E),ct.setScissorTest(X),rt){let gt=ht.get(B.texture);tt.framebufferTexture2D(tt.FRAMEBUFFER,tt.COLOR_ATTACHMENT0,tt.TEXTURE_CUBE_MAP_POSITIVE_X+at,gt.__webglTexture,D)}else if(pt){let gt=at;for(let ot=0;ot<B.textures.length;ot++){let _t=ht.get(B.textures[ot]);tt.framebufferTextureLayer(tt.FRAMEBUFFER,tt.COLOR_ATTACHMENT0+ot,_t.__webglTexture,D,gt)}}else if(B!==null&&D!==0){let gt=ht.get(B.texture);tt.framebufferTexture2D(tt.FRAMEBUFFER,tt.COLOR_ATTACHMENT0,tt.TEXTURE_2D,gt.__webglTexture,D)}O=-1},this.readRenderTargetPixels=function(B,at,D,$,rt,pt,gt,ot=0){if(!B||!B.isWebGLRenderTarget)return void Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=ht.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&gt!==void 0&&(_t=_t[gt]),_t){ct.bindFramebuffer(tt.FRAMEBUFFER,_t);try{let wt=B.textures[ot],Pt=wt.format,Rt=wt.type;if(B.textures.length>1&&tt.readBuffer(tt.COLOR_ATTACHMENT0+ot),!dt.textureFormatReadable(Pt))return void Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!dt.textureTypeReadable(Rt))return void Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");at>=0&&at<=B.width-$&&D>=0&&D<=B.height-rt&&tt.readPixels(at,D,$,rt,pe.convert(Pt),pe.convert(Rt),pt)}finally{let wt=R!==null?ht.get(R).__webglFramebuffer:null;ct.bindFramebuffer(tt.FRAMEBUFFER,wt)}}},this.readRenderTargetPixelsAsync=async function(B,at,D,$,rt,pt,gt,ot=0){if(!B||!B.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=ht.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&gt!==void 0&&(_t=_t[gt]),_t){if(at>=0&&at<=B.width-$&&D>=0&&D<=B.height-rt){ct.bindFramebuffer(tt.FRAMEBUFFER,_t);let wt=B.textures[ot],Pt=wt.format,Rt=wt.type;if(B.textures.length>1&&tt.readBuffer(tt.COLOR_ATTACHMENT0+ot),!dt.textureFormatReadable(Pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!dt.textureTypeReadable(Rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xt=tt.createBuffer();tt.bindBuffer(tt.PIXEL_PACK_BUFFER,xt),tt.bufferData(tt.PIXEL_PACK_BUFFER,pt.byteLength,tt.STREAM_READ),tt.readPixels(at,D,$,rt,pe.convert(Pt),pe.convert(Rt),0);let Xt=R!==null?ht.get(R).__webglFramebuffer:null;ct.bindFramebuffer(tt.FRAMEBUFFER,Xt);let le=tt.fenceSync(tt.SYNC_GPU_COMMANDS_COMPLETE,0);return tt.flush(),await cd(tt,le,4),tt.bindBuffer(tt.PIXEL_PACK_BUFFER,xt),tt.getBufferSubData(tt.PIXEL_PACK_BUFFER,0,pt),tt.deleteBuffer(xt),tt.deleteSync(le),pt}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(B,at=null,D=0){let $=Math.pow(2,-D),rt=Math.floor(B.image.width*$),pt=Math.floor(B.image.height*$),gt=at!==null?at.x:0,ot=at!==null?at.y:0;ft.setTexture2D(B,0),tt.copyTexSubImage2D(tt.TEXTURE_2D,D,0,0,gt,ot,rt,pt),ct.unbindTexture()};let vl=tt.createFramebuffer(),yl=tt.createFramebuffer();this.copyTextureToTexture=function(B,at,D=null,$=null,rt=0,pt=0){let gt,ot,_t,wt,Pt,Rt,xt,Xt,le,Ue=B.isCompressedTexture?B.mipmaps[pt]:B.image;if(D!==null)gt=D.max.x-D.min.x,ot=D.max.y-D.min.y,_t=D.isBox3?D.max.z-D.min.z:1,wt=D.min.x,Pt=D.min.y,Rt=D.isBox3?D.min.z:0;else{let $n=Math.pow(2,-rt);gt=Math.floor(Ue.width*$n),ot=Math.floor(Ue.height*$n),_t=B.isDataArrayTexture?Ue.depth:B.isData3DTexture?Math.floor(Ue.depth*$n):1,wt=0,Pt=0,Rt=0}$!==null?(xt=$.x,Xt=$.y,le=$.z):(xt=0,Xt=0,le=0);let Te=pe.convert(at.format),re=pe.convert(at.type),Ee;at.isData3DTexture?(ft.setTexture3D(at,0),Ee=tt.TEXTURE_3D):at.isDataArrayTexture||at.isCompressedArrayTexture?(ft.setTexture2DArray(at,0),Ee=tt.TEXTURE_2D_ARRAY):(ft.setTexture2D(at,0),Ee=tt.TEXTURE_2D),tt.pixelStorei(tt.UNPACK_FLIP_Y_WEBGL,at.flipY),tt.pixelStorei(tt.UNPACK_PREMULTIPLY_ALPHA_WEBGL,at.premultiplyAlpha),tt.pixelStorei(tt.UNPACK_ALIGNMENT,at.unpackAlignment);let Ke=tt.getParameter(tt.UNPACK_ROW_LENGTH),Ht=tt.getParameter(tt.UNPACK_IMAGE_HEIGHT),Yt=tt.getParameter(tt.UNPACK_SKIP_PIXELS),Vn=tt.getParameter(tt.UNPACK_SKIP_ROWS),xl=tt.getParameter(tt.UNPACK_SKIP_IMAGES);tt.pixelStorei(tt.UNPACK_ROW_LENGTH,Ue.width),tt.pixelStorei(tt.UNPACK_IMAGE_HEIGHT,Ue.height),tt.pixelStorei(tt.UNPACK_SKIP_PIXELS,wt),tt.pixelStorei(tt.UNPACK_SKIP_ROWS,Pt),tt.pixelStorei(tt.UNPACK_SKIP_IMAGES,Rt);let wa=B.isDataArrayTexture||B.isData3DTexture,Is=at.isDataArrayTexture||at.isData3DTexture;if(B.isDepthTexture){let $n=ht.get(B),Lr=ht.get(at),vi=ht.get($n.__renderTarget),Ml=ht.get(Lr.__renderTarget);ct.bindFramebuffer(tt.READ_FRAMEBUFFER,vi.__webglFramebuffer),ct.bindFramebuffer(tt.DRAW_FRAMEBUFFER,Ml.__webglFramebuffer);for(let Dr=0;Dr<_t;Dr++)wa&&(tt.framebufferTextureLayer(tt.READ_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,ht.get(B).__webglTexture,rt,Rt+Dr),tt.framebufferTextureLayer(tt.DRAW_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,ht.get(at).__webglTexture,pt,le+Dr)),tt.blitFramebuffer(wt,Pt,gt,ot,xt,Xt,gt,ot,tt.DEPTH_BUFFER_BIT,tt.NEAREST);ct.bindFramebuffer(tt.READ_FRAMEBUFFER,null),ct.bindFramebuffer(tt.DRAW_FRAMEBUFFER,null)}else if(rt!==0||B.isRenderTargetTexture||ht.has(B)){let $n=ht.get(B),Lr=ht.get(at);ct.bindFramebuffer(tt.READ_FRAMEBUFFER,vl),ct.bindFramebuffer(tt.DRAW_FRAMEBUFFER,yl);for(let vi=0;vi<_t;vi++)wa?tt.framebufferTextureLayer(tt.READ_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,$n.__webglTexture,rt,Rt+vi):tt.framebufferTexture2D(tt.READ_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,tt.TEXTURE_2D,$n.__webglTexture,rt),Is?tt.framebufferTextureLayer(tt.DRAW_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,Lr.__webglTexture,pt,le+vi):tt.framebufferTexture2D(tt.DRAW_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,tt.TEXTURE_2D,Lr.__webglTexture,pt),rt!==0?tt.blitFramebuffer(wt,Pt,gt,ot,xt,Xt,gt,ot,tt.COLOR_BUFFER_BIT,tt.NEAREST):Is?tt.copyTexSubImage3D(Ee,pt,xt,Xt,le+vi,wt,Pt,gt,ot):tt.copyTexSubImage2D(Ee,pt,xt,Xt,wt,Pt,gt,ot);ct.bindFramebuffer(tt.READ_FRAMEBUFFER,null),ct.bindFramebuffer(tt.DRAW_FRAMEBUFFER,null)}else Is?B.isDataTexture||B.isData3DTexture?tt.texSubImage3D(Ee,pt,xt,Xt,le,gt,ot,_t,Te,re,Ue.data):at.isCompressedArrayTexture?tt.compressedTexSubImage3D(Ee,pt,xt,Xt,le,gt,ot,_t,Te,Ue.data):tt.texSubImage3D(Ee,pt,xt,Xt,le,gt,ot,_t,Te,re,Ue):B.isDataTexture?tt.texSubImage2D(tt.TEXTURE_2D,pt,xt,Xt,gt,ot,Te,re,Ue.data):B.isCompressedTexture?tt.compressedTexSubImage2D(tt.TEXTURE_2D,pt,xt,Xt,Ue.width,Ue.height,Te,Ue.data):tt.texSubImage2D(tt.TEXTURE_2D,pt,xt,Xt,gt,ot,Te,re,Ue);tt.pixelStorei(tt.UNPACK_ROW_LENGTH,Ke),tt.pixelStorei(tt.UNPACK_IMAGE_HEIGHT,Ht),tt.pixelStorei(tt.UNPACK_SKIP_PIXELS,Yt),tt.pixelStorei(tt.UNPACK_SKIP_ROWS,Vn),tt.pixelStorei(tt.UNPACK_SKIP_IMAGES,xl),pt===0&&at.generateMipmaps&&tt.generateMipmap(Ee),ct.unbindTexture()},this.initRenderTarget=function(B){ht.get(B).__webglFramebuffer===void 0&&ft.setupRenderTarget(B)},this.initTexture=function(B){B.isCubeTexture?ft.setTextureCube(B,0):B.isData3DTexture?ft.setTexture3D(B,0):B.isDataArrayTexture||B.isCompressedArrayTexture?ft.setTexture2DArray(B,0):ft.setTexture2D(B,0),ct.unbindTexture()},this.resetState=function(){F=0,P=0,R=null,ct.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}};var Wd={type:"change"},Uh={type:"start"},jd={type:"end"},ll=new ai,Xd=new Nn,Gf=Math.cos(70*br.DEG2RAD),je=new N,vn=2*Math.PI,me={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Nh=1e-6,cl=class extends pa{constructor(t,e=null){super(t,e),this.state=me.NONE,this.target=new N,this.cursor=new N,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:$i.ROTATE,MIDDLE:$i.DOLLY,RIGHT:$i.PAN},this.touches={ONE:Qi.ROTATE,TWO:Qi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new N,this._lastQuaternion=new Ze,this._lastTargetPosition=new N,this._quat=new Ze().setFromUnitVectors(t.up,new N(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ls,this._sphericalDelta=new ls,this._scale=1,this._panOffset=new N,this._rotateStart=new mt,this._rotateEnd=new mt,this._rotateDelta=new mt,this._panStart=new mt,this._panEnd=new mt,this._panDelta=new mt,this._dollyStart=new mt,this._dollyEnd=new mt,this._dollyDelta=new mt,this._dollyDirection=new N,this._mouse=new mt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Vf.bind(this),this._onPointerDown=kf.bind(this),this._onPointerUp=Hf.bind(this),this._onContextMenu=Jf.bind(this),this._onMouseWheel=jf.bind(this),this._onKeyDown=qf.bind(this),this._onTouchStart=Yf.bind(this),this._onTouchMove=Zf.bind(this),this._onMouseDown=Wf.bind(this),this._onMouseMove=Xf.bind(this),this._interceptControlDown=Kf.bind(this),this._interceptControlUp=$f.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Wd),this.update(),this.state=me.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;je.copy(e).sub(this.target),je.applyQuaternion(this._quat),this._spherical.setFromVector3(je),this.autoRotate&&this.state===me.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=vn:n>Math.PI&&(n-=vn),r<-Math.PI?r+=vn:r>Math.PI&&(r-=vn),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(je.setFromSpherical(this._spherical),je.applyQuaternion(this._quatInverse),e.copy(this.target).add(je),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=je.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){let o=new N(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;let c=new N(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=je.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(ll.origin.copy(this.object.position),ll.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ll.direction))<Gf?this.object.lookAt(this.target):(Xd.setFromNormalAndCoplanarPoint(this.object.up,this.target),ll.intersectPlane(Xd,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Nh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Nh||this._lastTargetPosition.distanceToSquared(this.target)>Nh?(this.dispatchEvent(Wd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?vn/60*this.autoRotateSpeed*t:vn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){je.setFromMatrixColumn(e,0),je.multiplyScalar(-t),this._panOffset.add(je)}_panUp(t,e){this.screenSpacePanning===!0?je.setFromMatrixColumn(e,1):(je.setFromMatrixColumn(e,0),je.crossVectors(this.object.up,je)),je.multiplyScalar(t),this._panOffset.add(je)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;je.copy(r).sub(this.target);let s=je.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/n.clientHeight,this.object.matrix),this._panUp(2*e*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=t-n.left,s=e-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(vn*this._rotateDelta.x/e.clientHeight),this._rotateUp(vn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panStart.set(n,r)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,r=t.pageY-e.y,s=Math.sqrt(n*n+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),r=.5*(t.pageX+n.x),s=.5*(t.pageY+n.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(vn*this._rotateDelta.x/e.clientHeight),this._rotateUp(vn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,r=t.pageY-e.y,s=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new mt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function kf(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Vf(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Hf(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(jd),this.state=me.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Wf(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case $i.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=me.DOLLY;break;case $i.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=me.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=me.ROTATE}break;case $i.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=me.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=me.PAN}break;default:this.state=me.NONE}this.state!==me.NONE&&this.dispatchEvent(Uh)}function Xf(i){switch(this.state){case me.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case me.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case me.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function jf(i){this.enabled===!1||this.enableZoom===!1||this.state!==me.NONE||(i.preventDefault(),this.dispatchEvent(Uh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(jd))}function qf(i){this.enabled!==!1&&this._handleKeyDown(i)}function Yf(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Qi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=me.TOUCH_ROTATE;break;case Qi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=me.TOUCH_PAN;break;default:this.state=me.NONE}break;case 2:switch(this.touches.TWO){case Qi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=me.TOUCH_DOLLY_PAN;break;case Qi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=me.TOUCH_DOLLY_ROTATE;break;default:this.state=me.NONE}break;default:this.state=me.NONE}this.state!==me.NONE&&this.dispatchEvent(Uh)}function Zf(i){switch(this._trackPointer(i),this.state){case me.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case me.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case me.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case me.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=me.NONE}}function Jf(i){this.enabled!==!1&&i.preventDefault()}function Kf(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function $f(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var hl=class extends mr{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new An;t.deleteAttribute("uv");let e=new tn({side:cn}),n=new tn,r=new ua(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new Gt(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let a=new Wi(t,n,6),o=new Oe;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Gt(t,xs(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Gt(t,xs(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Gt(t,xs(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new Gt(t,xs(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new Gt(t,xs(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let m=new Gt(t,xs(100));m.position.set(0,20,0),m.scale.set(1,.1,1),this.add(m)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function xs(i){return new la({color:0,emissive:16777215,emissiveIntensity:i})}function qd(i,t){let e=new hl,n=new vs(t),r=n.fromScene(e,.04);i.environment=r.texture,i.environmentIntensity=.55,e.dispose(),n.dispose();let s=new ha(16775923,12298643,.48),a=new _r(16774891,1.42);a.position.set(-2.4,8,3.1),a.castShadow=!0,a.shadow.mapSize.set(2048,2048),a.shadow.normalBias=.0014,a.shadow.bias=-18e-5,a.shadow.radius=3.5,a.shadow.blurSamples=8;let o=new _r(16771021,.38);o.position.set(2.8,2.4,2.6);let l=new _r(15003903,.34);return l.position.set(2.2,4.5,-3.6),i.add(s,a,a.target,o,l),{key:a,dispose(){i.environment=null,r.dispose(),a.dispose(),o.dispose(),l.dispose(),i.remove(s,a,a.target,o,l)}}}var Qf={mompe:[-3,7],"walker-cart":[24,18],kimchi:[-58,21],tiller:[40,17],"village-speaker":[-10,8],jangdok:[18,18],darai:[17,32],"crt-tv":[15,13],"rice-cooker":[-8,16],"stand-fan":[40,16],"rice-dispenser":[24,16]};function Yd(i){let[t,e]=Qf[i].map(br.degToRad);return new N(Math.sin(t)*Math.cos(e),Math.sin(e),Math.cos(t)*Math.cos(e))}function Zd(i){i.updateMatrixWorld(!0);let t=new Be,e=new N,n=[];i.traverseVisible(f=>{if(!f.isMesh||f.material.transparent&&f.material.opacity<.4)return;let _=f.geometry.attributes.position,x=new Float32Array(_.count*3);for(let b=0;b<_.count;b++)e.fromBufferAttribute(_,b).applyMatrix4(f.matrixWorld),t.expandByPoint(e),e.toArray(x,b*3);n.push([x,f.geometry.index?.array])});let r=t.getSize(new N),s=t.getCenter(new N),a=Math.max(r.x,r.z,r.y*.48)*1.55,o=192,l=new Float32Array(o*o).fill(1/0);for(let[f,_]of n){let x=_?.length??f.length/3;for(let b=0;b<x;b+=3){let y=[0,1,2].map(V=>{let E=3*(_?_[b+V]:b+V);return[(f[E]-s.x)/a*o+o/2,(f[E+2]-s.z)/a*o+o/2,f[E+1]-t.min.y]}),[[T,C,U],[w,G,F],[P,R,O]]=y,J=(G-R)*(T-P)+(P-w)*(C-R);if(!(Math.abs(J)<1e-6))for(let V=Math.max(0,Math.floor(Math.min(C,G,R)));V<=Math.min(o-1,Math.ceil(Math.max(C,G,R)));V++)for(let E=Math.max(0,Math.floor(Math.min(T,w,P)));E<=Math.min(o-1,Math.ceil(Math.max(T,w,P)));E++){let X=((G-R)*(E+.5-P)+(P-w)*(V+.5-R))/J,nt=((R-C)*(E+.5-P)+(T-P)*(V+.5-R))/J;if(X<0||nt<0||X+nt>1)continue;let Q=V*o+E;l[Q]=Math.min(l[Q],U*X+F*nt+O*(1-X-nt))}}}let c=()=>{let f=document.createElement("canvas");return f.width=f.height=o,f},h=c(),u=c(),d=h.getContext("2d"),m=u.getContext("2d");for(let[f,_,x]of[[.035,.33,1.65],[.15,.24,4.2],[.4,.15,7.3],[1,.08,10.5]]){let b=d.createImageData(o,o);for(let y=0;y<l.length;y++){let T=Math.max(0,1-l[y]/(a*f));b.data[y*4+3]=255*_*T}d.putImageData(b,0,0),m.filter="blur("+x+"px)",m.drawImage(h,0,0)}let g=new wn(u),p=new Ri({map:g,transparent:!0,depthWrite:!1,toneMapped:!1}),v=new Gt(new Je(a,a),p);return v.rotation.x=-Math.PI/2,v.position.set(s.x,t.min.y-4e-4,s.z),{mesh:v,dispose(){v.removeFromParent(),v.geometry.dispose(),p.dispose(),g.dispose()}}}var kt=512,Bn=2*Math.PI,Zt=i=>Math.max(0,Math.min(1,i)),ul=i=>i*i*(3-2*i),Fh=new Map;function er(i,t,e){let n=Math.imul(i+37,1597334677)^Math.imul(t+73,3812015801)^Math.imul(e,1103515245);return n=Math.imul(n^n>>>16,2246822519),((n^n>>>13)>>>0)/4294967296}function Kn(i,t,e,n,r){let s=i*e,a=t*n,o=Math.floor(s),l=Math.floor(a),c=ul(s-o),h=ul(a-l),u=(d,m)=>er(((o+d)%e+e)%e,((l+m)%n+n)%n,r);return(u(0,0)*(1-c)+u(1,0)*c)*(1-h)+(u(0,1)*(1-c)+u(1,1)*c)*h}function nr(){let i=document.createElement("canvas");return i.width=i.height=kt,i}var Ms={timber:[.82,.0026,2,0],veneer:[.38,6e-4,.9,0],textile:[.88,8e-4,1.3,0],canvas:[.9,.0012,1.6,0],zinc:[.4,6e-4,1,.65],enamel:[.34,6e-4,1,.2],concrete:[.9,.0024,2.2,0],stone:[.88,.0028,2.4,0],glaze:[.18,5e-4,.75,.04],rubber:[.72,8e-4,1.15,0],bakelite:[.34,4e-4,.75,0],cabbage:[.32,9e-4,1.8,0],iron:[.62,.0018,2,.58]};function t0(i,t){let e=nr(),n=e.getContext("2d"),r=i.getContext("2d").getImageData(0,0,kt,kt).data,s=n.createImageData(kt,kt),a=s.data,o=(l,c)=>r[4*((c%kt+kt)%kt*kt+(l%kt+kt)%kt)]/255;for(let l=0;l<kt;l++)for(let c=0;c<kt;c++){let h=o(c-1,l-1),u=o(c,l-1),d=o(c+1,l-1),m=o(c-1,l),g=o(c+1,l),p=o(c-1,l+1),v=o(c,l+1),f=o(c+1,l+1),_=d+2*g+f-(h+2*m+p),x=p+2*v+f-(h+2*u+d),b=-_*t,y=x*t,T=1,C=1/Math.hypot(b,y,T),U=4*(l*kt+c);a[U]=Math.round((b*C*.5+.5)*255),a[U+1]=Math.round((y*C*.5+.5)*255),a[U+2]=Math.round((T*C*.5+.5)*255),a[U+3]=255}return n.putImageData(s,0,0),e}function e0(i){if(Fh.has(i))return Fh.get(i);let t=nr(),e=nr(),n=nr(),r=nr(),s=nr(),a=[t,e,n,r,s],o=a.map(d=>d.getContext("2d")),l=o.map(d=>d.createImageData(kt,kt)),c=Object.keys(Ms).indexOf(i)+29;for(let d=0;d<kt;d++)for(let m=0;m<kt;m++){let g=m/kt,p=d/kt,v=er(m,d,c),f=Kn(g,p,6,8,c),_=Kn(g,p,28,32,c+1),x=Kn(g,p,96,88,c+2),b=Kn(g,p,192,192,c+3),y=(f-.5)*.62+(_-.5)*.3+(x-.5)*.16+(b-.5)*.08,T=1-Math.min(1,Math.min(p,1-p)*15),C=1-Math.min(1,Math.min(g,1-g)*15),U=v-.5,w=1,G=.5,F=Ms[i][0],P=0,R=153,O=126,J=94,V=Ms[i][3];if(i==="timber"||i==="veneer"){let j=i==="timber"?g:p,W=i==="timber"?p:g,L=.03*Math.sin(Bn*W)+.014*Math.sin(Bn*(2*W+j)),K=Math.exp(-((j-.4)**2/.012+(W-.43)**2/.009)),et=Math.pow(.5+.5*Math.sin(Bn*(j*(i==="veneer"?14:18)+18*L+.95*K+.94*f)),3.5),S=Zt((Kn(j+L,W,128,6,c)-.7)*4.2);i==="timber"?(w=1.04-et*.2-S*.36+y*.52+U*.08,G=.46+.22*et-.32*S+.12*x,P=Zt((f-.54)*2.2+T*.22)*.58,[R,O,J]=[122,126,82],F=Zt(.76+.18*_-et*.06)):(w=1.03-et*.14-S*.08+y*.24+U*.04,G=.48+.12*et-.06*S+.06*x,P=Zt((Math.max(T,C)*.65+_*.55-.92)*2.6)*.55,[R,O,J]=[206,166,112],F=Zt(.38+.12*_+P*.22))}else if(i==="textile"||i==="canvas"){let j=i==="canvas"?1:1.25,W=.5+.5*Math.sin(m*Math.PI*.55*j),L=.5+.5*Math.cos(d*Math.PI*.55*j),K=(W-.5)*(L-.5)*2,et=Math.sin(Bn*(3*g+.18*Math.sin(Bn*p)+f*.28));w=1.01+y*.3+K*.1+U*.04+et*(i==="canvas"?.07:.04),G=.48+K*.3+.12*x+et*.06,P=.14*f+.15*T,[R,O,J]=i==="canvas"?[176,158,125]:[195,180,148],F=Zt(F+.1*(_-.5))}else if(i==="glaze"){let j=Math.sin(Bn*(p*34+.08*Math.sin(Bn*g)+.14*_)),W=Kn(g,p,84,6,c+8);w=1.06+y*.46+j*.018+U*.04,P=Zt((p-.66)*4.2)*Zt((W*.48+x*.26+v*.26-.52)*6.5)*.55+Zt((v+.34*x-1.26)*6)*.24,[R,O,J]=[186,168,142],F=Zt(.38+.22*_+.35*P),G=.48+j*.03+W*.06+P*.14}else if(i==="rubber"){let j=Math.pow(.5+.5*Math.sin(Bn*(p*48+f*1.4)),12)*Zt((x-.45)*3),W=Zt((p-.68)*2.4+_*.6-.28);w=1.01+y*.36+U*.1,P=.3*W+.24*T*_+.12*j,[R,O,J]=[192,158,134],F=Zt(.68+.22*_+.12*P),G=.48+.08*x+j*.06-.06*Zt((.18-v)*4)}else if(i==="concrete"||i==="stone"){let j=Zt((.24-v)*4.5)*(.5+.5*x),W=Kn(g,p,24,4,c+5);w=1.07+y*.74+U*.2-.24*j-(i==="concrete"?.1*Zt((W-.6)*3):0),P=Zt((_+.45*f-.86)*2.1)*.45,[R,O,J]=i==="stone"?[108,112,72]:[132,120,94],G=.46+x*.2+.22*_-.34*j,F=Zt(F+.1*(_-.5))}else if(i==="cabbage"){let j=Math.pow(.5+.5*Math.cos(Bn*(g*10+p*1.8+.28*f)),6),W=Zt((_*.44+v*.34+f*.22-.57)*5);w=1.1+y*.46-.14*j,P=W*(.38+.58*(1-p)),[R,O,J]=[164,42,16],G=.34+.34*j+.22*x+.22*W,F=Zt(.18+.22*_-.08*W)}else{let j=i==="iron"?.58:i==="zinc"?.74:i==="enamel"?.76:.9,W=Zt((.48*_+.34*x+.18*v+.36*Math.max(T,C*.5)-j)*6),L=Math.pow(.5+.5*Math.sin(Bn*(g*68+p*4+.34*f)),18)*Zt((_-.55)*3);if(w=1.02+y*(i==="bakelite"?.12:i==="enamel"?.18:i==="zinc"?.22:.32)+U*.04-L*.05,[R,O,J]=i==="bakelite"?[176,152,106]:i==="enamel"?[146,102,68]:[136,90,56],P=W*(i==="bakelite"?.22:.72),i==="enamel"){let et=Zt((Math.max(T,C*.6)+x*.5-.94)*4.5)*(1-W);V=Zt(.14+et*.86-W*.14),F=Zt(F+.1*(_-.5)+W*.38-et*.14)}else i==="zinc"||i==="iron"?(V=Zt(Ms[i][3]*(1-W*.76)+L*.2),F=Zt(F+.12*(_-.5)+W*.34-L*.1)):F=Zt(F+.1*(_-.5)+P*.24);G=.48+.08*x+P*.18-L*.12}let E=4*(d*kt+m),X=l[0].data,nt=l[1].data,Q=l[2].data,H=l[3].data,Y=l[4].data;X[E]=X[E+1]=X[E+2]=Math.round(Math.min(255,199*w)),X[E+3]=255,nt[E]=nt[E+1]=nt[E+2]=Math.round(255*Zt(G)),nt[E+3]=255,Q[E]=Q[E+1]=Q[E+2]=Math.round(255*Zt(F)),Q[E+3]=255,H[E]=R,H[E+1]=O,H[E+2]=J,H[E+3]=Math.round(255*Zt(P)),Y[E]=Y[E+1]=Y[E+2]=Math.round(255*Zt(V)),Y[E+3]=255}if(o.forEach((d,m)=>d.putImageData(l[m],0,0)),["enamel","rubber","zinc","bakelite","veneer","iron"].includes(i)){let d=o[3],m=o[1],g=o[2],p=o[4],v=i==="rubber"?70:28;for(let f=0;f<v;f++){let _=er(f,2,c)*kt,x=er(f,3,c)*kt,b=3+Math.pow(er(f,4,c),2.8)*24,y=(er(f,5,c)-.5)*b*.55,T=(U,w,G)=>{U.strokeStyle=w,U.lineWidth=G,U.beginPath(),U.moveTo(_,x),U.quadraticCurveTo(_+b*.45,x+y*.7+1.2,_+b,x+y),U.stroke()},C=.5+er(f,6,c)*.75;T(d,i==="rubber"?"rgba(220,185,160,.28)":i==="enamel"?"rgba(210,196,170,.24)":"rgba(199,181,150,.26)",C),T(m,"rgba(80,80,80,.28)",C),(i==="enamel"||i==="zinc"||i==="iron")&&(T(g,"rgba(95,95,95,.35)",C),T(p,"rgba(220,220,220,.50)",C))}}let h=t0(e,Ms[i][2]),u={albedo:t,relief:e,gloss:n,pigment:r,metal:s,normal:h};return Fh.set(i,u),u}function bs(i,t,e=!1){let n=new wn(i);return n.colorSpace=e?Ae:Ii,n.anisotropy=8,n.wrapS=t?t.wrapS:Qe,n.wrapT=t?t.wrapT:Qe,t&&(n.repeat.copy(t.repeat),n.offset.copy(t.offset)),n}function Et(i,t,{metalness:e,depth:n,flatShading:r,clearcoat:s,clearcoatRoughness:a,normalScale:o,age:l=0,fade:c=0}={}){let h=typeof i=="string"?new tn({color:i,flatShading:r??!1}):i,u=h;r!==void 0?u.flatShading=r:typeof i=="string"&&(u.flatShading=!1),(t==="glaze"||s!==void 0)&&(u=new Se({color:h.color.clone(),map:h.map??null,side:h.side,flatShading:r??!1,transparent:h.transparent,opacity:h.opacity,depthWrite:h.depthWrite,metalness:t==="glaze"?.04:h.metalness??0,clearcoat:s??(t==="glaze"?.88:.45),clearcoatRoughness:a??(t==="glaze"?.13:.22),ior:1.52,envMapIntensity:t==="glaze"?1.35:1.15}));let d=u.map,m=e0(t),g=nr(),p=g.getContext("2d");p.fillStyle="#"+u.color.getHexString(),p.fillRect(0,0,kt,kt),d&&p.drawImage(d.image,0,0,kt,kt);let v=p.getImageData(0,0,kt,kt),f=m.albedo.getContext("2d").getImageData(0,0,kt,kt).data;for(let x=0;x<v.data.length;x+=4){let b=f[x]/199;v.data[x]=Math.min(255,v.data[x]*b),v.data[x+1]=Math.min(255,v.data[x+1]*b),v.data[x+2]=Math.min(255,v.data[x+2]*b)}if(p.putImageData(v,0,0),p.drawImage(m.pigment,0,0),l>0||c>0){let x=p.getImageData(0,0,kt,kt),b=x.data,y=Zt(l),T=Zt(c),C=["iron","zinc","enamel"].includes(t),U=t==="veneer"||t==="timber",w=U?[200,167,122]:C&&t!=="enamel"?[122,111,98]:[239,230,207],G=C||U||t==="bakelite";for(let F=0;F<kt;F++)for(let P=0;P<kt;P++){let R=(F*kt+P)*4,O=P/kt,J=1-F/kt,V=Kn(O,J,18,12,67),E=G?Zt((V-1+.25*y)*28):0,X=.35*y*Zt(1-J/.2)*(.48+.52*V),nt=C?.3*y*Zt((Kn(O,J,56,3,92)-.6)*3):0,Q=.299*b[R]+.587*b[R+1]+.114*b[R+2],H=T?1+.06*(2*V-1):1;for(let Y=0;Y<3;Y++){let j=(b[R+Y]*(1-T)+Q*T)*H;j=j*(1-E)+w[Y]*E,j*=1-X*(1-[107,90,67][Y]/255),b[R+Y]=j*(1-nt)+[138,75,42][Y]*nt}}p.putImageData(x,0,0)}u.color.set(16777215),u.map=bs(g,d,!0),u.bumpMap=bs(m.relief,d),u.normalMap=bs(m.normal,d);let _=o??(n?n*320:.65);return u.normalScale=new mt(_,_),u.roughnessMap=bs(m.gloss,d),u.roughness=1,u.bumpScale=n??Ms[t][1],["enamel","zinc","iron"].includes(t)?(u.metalnessMap=bs(m.metal,d),u.metalness=e??(t==="enamel"?.58:t==="zinc"?.75:.68)):e!==void 0&&(u.metalness=e),u.userData.surface=t,u}function dl(i){let t=nr(),e=t.getContext("2d"),n=e.createImageData(kt,kt),r=n.data;for(let o=0;o<kt;o++)for(let l=0;l<kt;l++){let c=o/(kt-1),h=l/(kt-1)*2-1,u=l/kt,d=o/kt,m=Kn(u,d,6,8,i+22),g=Kn(u,d,32,38,i),p=er(l,o,i),v=Math.abs(h+.035*Math.sin(c*9+i)),f=ul(Zt((c-.67)/.07)),_=Math.pow(.5+.5*Math.cos(Bn*(v*3.1-c*6+.34*m)),8),x=Zt((v-.35+.24*ul(Zt((c-.52)/.16)))*16),b=.5+.5*Math.sin(Bn*(h*3.2+c*1.4+.42*m)),y=x*Zt((m*.38+g*.24+b*.2+.26)*2.4-.54);y*=1-f*(.78+.2*g);let T=y*Zt((p+.42*g-1.08)*4.5),C=Zt((c-.7)/.3),U=[239+(125+44*C-239)*f,230+(154+30*C-230)*f,204+(60+30*C-204)*f],w=[158+30*m,42+18*g,23+10*g],G=1-.15*b**5*(.24+.76*c),F=4*(o*kt+l);for(let P=0;P<3;P++){let R=U[P]*(.88+.15*g+.11*_);r[F+P]=Math.min(255,(R*(1-y)+w[P]*y)*(1-.28*T)*G)}r[F+3]=255}e.putImageData(n,0,0);let s=bs(t,null,!0),a=Et(new tn({map:s,side:se,flatShading:!1}),"cabbage",{clearcoat:.35,clearcoatRoughness:.38,normalScale:.78});return s.dispose(),a}var Ct=Math.PI*2,Kd=i=>Math.max(0,Math.min(1,i)),Wt=i=>(i=Kd(i),i*i*(3-2*i));var yt=(i,t,e)=>Kd((i-t)/(e-t)),Ss=i=>i**3,De=i=>1-(1-i)**3;var di=(i,t=3,e=5)=>Math.exp(-e*i)*Math.cos(Ct*t*i),ue=i=>4*i*(1-i),en=(i,t)=>Math.sin(Ct*t*i),Oh=i=>new N(...i),Dt=(i,t={})=>new tn({color:i,roughness:.76,flatShading:!1,...t});function he(i,t,e=0,n=0,r=0){let s=new Ce;return s.name=t,s.position.set(e,n,r),i.add(s),s}function ge(i,t,e,n=0,r=0,s=0){let a=new Gt(t,typeof e=="object"?e:Dt(e));return a.position.set(n,r,s),a.castShadow=!0,a.receiveShadow=!0,a.name=i.name+"-surface-"+(i.children.length+1),i.add(a),a}var Pe=(i,t,e,n,r,s=0,a=0,o=0)=>ge(i,new An(t,e,n),r,s,a,o);function It(i,t,e,n,r,s,a=0,o=0,l=0,c=3){let h=Math.min(r,t*.35,e*.35,n*.35),u=Math.max(1e-4,t-2*h),d=Math.max(1e-4,e-2*h),m=Math.max(1e-4,n-2*h),g=new ln,p=u/2,v=d/2;g.moveTo(-p,-v),g.lineTo(p,-v),g.lineTo(p,v),g.lineTo(-p,v),g.closePath();let f=new mn(g,{depth:m,bevelEnabled:!0,bevelThickness:h,bevelSize:h,bevelSegments:c,curveSegments:c});f.translate(0,0,-m/2),f.computeVertexNormals();let _=f.attributes.position,x=f.attributes.normal,b=f.attributes.uv;for(let y=0;y<_.count;y++){let T=_.getX(y),C=_.getY(y),U=_.getZ(y),w=Math.abs(x.getX(y)),G=Math.abs(x.getY(y)),F=Math.abs(x.getZ(y));w>=G&&w>=F?b.setXY(y,U/n+.5,C/e+.5):G>=w&&G>=F?b.setXY(y,T/t+.5,U/n+.5):b.setXY(y,T/t+.5,C/e+.5)}return b.needsUpdate=!0,ge(i,f,s,a,o,l)}var vt=(i,t,e,n,r,s=0,a=0,o=0,l=24)=>ge(i,new Yn(t,e,n,l),r,s,a,o);function ee(i,t,e,n,r,s=0,a=0,o=0,l=24,c=14){let h=ge(i,new rs(1,l,c),r,s,a,o);return h.scale.set(t/2,e/2,n/2),h}function zt(i,t,e,n,r,s=12,a=n){let o=Oh(t),l=Oh(e),c=l.clone().sub(o),h=o.clone().lerp(l,.5),u=vt(i,a,n,c.length(),r,h.x,h.y,h.z,s);return u.quaternion.setFromUnitVectors(new N(0,1,0),c.normalize()),u}function _e(i,t,e,n,r=24,s=10){return ge(i,new Fn(new Zi(t.map(Oh)),r,e,s,!1),n)}var Ie=(i,t,e,n=36,r=0,s=0,a=0)=>ge(i,new is(t.map(o=>new mt(...o)),n),e,r,s,a),ve=(i,t,e,n,r=0,s=0,a=0,o=36,l=12)=>ge(i,new oi(t,e,l,o),n,r,s,a);function ze(i,t=512){let e=document.createElement("canvas");e.width=e.height=t,i(e.getContext("2d"),t);let n=new wn(e);return n.colorSpace=Ae,n.anisotropy=8,n}function $d(){return ze((i,t)=>{i.fillStyle="#c94a71",i.fillRect(0,0,t,t);for(let n=0;n<160;n++){let r=n*193%499/499*t,s=n*317%503/503*t,a=16+n%5*9;i.fillStyle=n%2?"rgba(235,112,148,.07)":"rgba(145,35,72,.06)",i.beginPath(),i.arc(r,s,a,0,Ct),i.fill()}let e=t/256;for(let[n,r,s,a]of[[42,56,33,.3],[164,144,37,1.2],[214,34,25,.7],[48,205,29,1.5]]){i.save(),i.translate(n*e,r*e),i.rotate(a);let o=s*e;for(let[l,c,h]of[[o*.94,o*.75,-.7],[-o*.9,-o*.73,-.6]])i.fillStyle="#6c8c5e",i.beginPath(),i.ellipse(l,c,o*.32,o*.72,h,0,Ct),i.fill();for(let l=0;l<5;l++)i.rotate(Ct/5),i.fillStyle="#f0e9d6",i.beginPath(),i.ellipse(0,-o*.54,o*.4,o*.58,0,0,Ct),i.fill();i.fillStyle="#deb442",i.beginPath(),i.arc(0,0,o*.26,0,Ct),i.fill(),i.restore()}},512)}function pl(i,t,e,n=24,r=s=>s/(t.length-1)){let s=[],a=[],o=[];t.forEach(([c,h,u,d=0,m=0],g)=>{for(let p=0;p<=n;p++){let v=p/n*Ct;if(s.push(d+h*Math.sin(v),c,m+u*Math.cos(v)),a.push(p/n,r(g)),g&&p){let f=g*(n+1)+p;o.push(f-n-2,f-n-1,f,f-n-2,f,f-1)}}});let l=new ie;return l.setIndex(o),l.setAttribute("position",new Tt(s,3)),l.setAttribute("uv",new Tt(a,2)),l.computeVertexNormals(),ge(i,l,e)}function Ne(i,t=.07){i.material=i.material.clone();let e=i.geometry,n=e.attributes.position,r=[];for(let s=0;s<n.count;s++){let a=n.getX(s),o=n.getY(s),l=n.getZ(s),c=.5+.35*Math.sin(a*113+o*71+l*53)+.15*Math.cos(a*23-o*47+l*89),h=1-t*c;r.push(h,h,h)}e.setAttribute("color",new Tt(r,3)),i.material.vertexColors=!0}var Jd=new WeakMap;function Ge(i,t={}){let e=new Ce;e.name=i;let n=he(e,"motion"),r={};function s(o,l=n,c=0,h=0,u=0){return r[o]=he(l,o,c,h,u)}function a(o,l){let c=[],h=new Set,u=new Set,d=new Set,m=0;e.traverse(C=>{if(C!==e&&C.isGroup&&c.push([C,C.position.clone(),C.quaternion.clone(),C.scale.clone()]),!!C.isMesh){h.add(C.geometry),m+=(C.geometry.index?.count??C.geometry.attributes.position.count)/3;for(let U of[].concat(C.material)){u.add(U);for(let w of Object.values(U))w?.isTexture&&d.add(w)}}});let g=0,p=null,v=null,f=!1,_=0;function x(C,U,w){for(let[G,F,P,R]of c)G.position.copy(F),G.quaternion.copy(P),G.scale.copy(R);l(C,U,w),n.position.y+=_}let b={root:e,parts:r,triangles:m,idleEnabled:t.idle!==!1,update(C){f||!Number.isFinite(C)||C<0||(b.idleEnabled&&p===null&&(g+=C),p!==null&&(p+=C,p>=o&&(p=null,v?.(),v=null)),x(b.idleEnabled&&p===null?g:0,p===null?0:p/o,p!==null))},playGag(){if(f)return Promise.resolve();v?.(),p=0,g=0;let C=new Promise(U=>{v=U});return b.update(0),C},dispose(){Jd.delete(b),f=!0,v?.(),v=null,e.removeFromParent();for(let C of[...h,...u,...d])C.dispose()}};e.userData.sculptRuntime={parts:Object.keys(r),front:"+Z",metersPerUnit:1},b.update(0),e.updateMatrixWorld(!0);let y=new N,T=1/0;return e.traverseVisible(C=>{if(!C.isMesh)return;let U=C.geometry.attributes.position;for(let w=0;w<U.count;w++)T=Math.min(T,y.fromBufferAttribute(U,w).applyMatrix4(C.matrixWorld).y)}),_=Number.isFinite(T)?-T:0,Jd.set(b,C=>{let U=new Be,w=1/0;try{for(let G=0;G<=C;G++)x(0,G/C,!0),e.updateWorldMatrix(!0,!0),U.makeEmpty(),e.traverseVisible(F=>{if(!F.isMesh)return;let P=F.geometry.attributes.position;for(let R=0;R<P.count;R++)U.expandByPoint(y.fromBufferAttribute(P,R).applyMatrix4(F.matrixWorld))}),w=Math.min(w,U.min.y),U.min.y<-.002&&console.warn(i,"below ground at",G/C,U.min.y)}finally{b.update(0),e.updateWorldMatrix(!0,!0)}return w}),console.info(i,m,"triangles"),b.update(0),b}return{root:e,stage:n,parts:r,part:s,finish:a}}function Qd(i={}){let{stage:t,parts:e,part:n,finish:r}=Ge("mompe",i),s=i.proportions!=="metric",a=$d();a.wrapT=a.wrapS=Qe,a.repeat.set(1.45,1.45);let o=Et(Dt("#ffffff",{map:a,side:se,flatShading:!1}),"textile",{normalScale:.35,fade:.2}),l=Et(Dt("#b83e64",{side:se,flatShading:!1}),"textile",{normalScale:.42}),c=Et("#9a7751","timber",{normalScale:.65,flatShading:!0,age:.55,fade:.16}),h=Et("#c49f72","timber",{normalScale:.4}),u=Et("#b39a6d","canvas",{normalScale:.55}),d=Et("#9f937d","stone",{flatShading:!0,normalScale:.65}),m=Dt("#7e894c",{roughness:.82});for(let[E,X]of[["L",-.64],["R",.64]]){let nt=n("post"+E,t,X),Q=vt(nt,.072,.088,1.6,c,0,.8,0,9),H=Q.geometry.attributes.position;for(let W=0;W<H.count;W++){let L=H.getX(W),K=H.getZ(W),et=1+.08*Math.sin(4*Math.atan2(K,L)+H.getY(W)*3);H.setXYZ(W,L*et,H.getY(W),K*et)}Q.geometry.computeVertexNormals();for(let W=0;W<5;W++){let L=W*2.4;ee(nt,.045,.064,.034,"#6f7a3c",.078*Math.sin(L),.07+W*.073,.078*Math.cos(L),7,4)}Q.rotation.z=X*.045,Ne(Q,.14);for(let[W,L,K]of[[.68,1,.018],[1.06,-1,.016]])ee(nt,K*2.1,K*1.8,K*2,"#7b5d40",L*.075,W,.012,10,6);let Y=-X*.045*.72;for(let W=0;W<3;W++){let L=ge(nt,new oi(.082,.014,10,24),u,Y,1.46+W*.024,0);L.rotation.x=Math.PI/2+(W-1)*.04}let j=Math.sign(X);_e(nt,[[Y+j*.065,1.48,.042],[Y+j*.09,1.43,.056],[Y+j*.104,1.35,.04]],.0095,u,10,7),_e(nt,[[Y+j*.055,1.46,.052],[Y+j*.075,1.4,.066],[Y+j*.084,1.33,.058]],.008,u,10,7);for(let W=0;W<6;W++){let L=W*Ct/6+(X<0?.2:.8),K=.092+W%2*.024,et=ee(nt,.078+W%3*.02,.048+W%2*.016,.07,d,K*Math.cos(L),.024,K*Math.sin(L),7,4);et.rotation.y=L}for(let W=0;W<7;W++){let L=W*.85+(X<0?0:1.2),K=.074*Math.cos(L),et=.074*Math.sin(L);zt(nt,[K,.01,et],[K*1.45,.085+W%3*.026,et*1.45],.008,m,5,.001)}}let g=n("line",t,0,1.51),p=E=>-.133*(1-(E/.67)**2);for(let E of[0,Math.PI]){let X=Array.from({length:101},(nt,Q)=>{let H=-.67+1.34*Q/100,Y=H*8*Ct+E;return[H,p(H)+.005*Math.cos(Y),.005*Math.sin(Y)]});_e(g,X,.006,u,120,5)}for(let E of[-.42,.4]){let X=p(E);zt(g,[E,X,0],[E-.014,X-.028,.006],.0024,u,4,6e-4),zt(g,[E,X,0],[E+.016,X-.024,-.005],.0024,u,4,6e-4)}let v=s?.24:.202,f=p(v),_=n("pants",g,v,f),x=he(_,"waist",-v/(s?1.34:1),-.002);_.scale.set(s?1.34:1,s?1.36:1,1),e.pants.waist=x;let b=pl(x,[[-.052,.25,.086],[-.038,.258,.092],[-.022,.254,.088],[-.006,.26,.091],[.004,.248,.084]],l,40),y=Et(Dt("#e3a7b9",{side:se}),"textile",{normalScale:.25}),T=pl(x,[[-.048,.23,.076],[-.002,.236,.078]],y,32),C=b.geometry.attributes.position;for(let E=0;E<C.count;E++){let X=Math.atan2(C.getX(E)/.248,C.getZ(E)/.09),nt=1+.042*Math.cos(X*24)+.012*Math.sin(X*9);C.setXYZ(E,C.getX(E)*nt,C.getY(E)+.004*Math.sin(X*12),C.getZ(E)*nt*(1-Wt((C.getY(E)+.052)/.056)*.94))}b.geometry.computeVertexNormals();let U=T.geometry.attributes.position;for(let E=0;E<U.count;E++)U.setZ(E,U.getZ(E)*(1-.94*Wt((U.getY(E)+.052)/.056)));T.geometry.computeVertexNormals();let w=[],G=[],F=.89,P=6,R=28;for(let[E,X]of[["L",-1],["R",1]]){let Y=function(j,W){let L=Wt((j-.14)/.42),K=Wt((j-.78)/.22),et=Math.sin(Math.PI*Math.pow(j,.92)),S=.1+.065*et-.032*K,A=.118+.05*L+.014*Math.sin(j*2.4),k=Math.sin(W),z=Math.cos(W),M=Math.cos(7*W+2*j+X*.6),I=(.018*(1-Wt(j/.3))+.018*K+.01)*M+.006*Math.cos(4*W-5*j),q=X*.125+k*.124,Z=X*k<0?.72:1+.4*et*L,st=X*A+k*(S+I)*Z,lt=q*(1-L)+st*L,it=z*(.085+.055*et+I*(.5+.5*L))*(1-.36*K),dt=.008*Math.sin(6*W+j*7+X)*Math.sin(Math.PI*j);return[lt,-.044-F*j+dt,it]},nt=[],Q=[],H=x;for(let j=0;j<P;j++){let W=X*.138,L=he(H,"leg"+E+j,j?0:W,j?-F/P:-.044,0),K=[],et=[],S=[];for(let z=0;z<4;z++){let M=(j+z/3)/P;for(let I=0;I<=R;I++){let q=Math.PI+I*Ct/R,[Z,st,lt]=Y(M,q);if(K.push(Z-W,st+.044+j*F/P,lt),et.push(.5+Z/.52+.035*Math.sin(2*q),1+st/.56),z&&I){let it=z*(R+1)+I;S.push(it-R-2,it,it-R-1,it-R-2,it-1,it)}}}let A=new ie;A.setIndex(S),A.setAttribute("position",new Tt(K,3)),A.setAttribute("uv",new Tt(et,2)),A.computeVertexNormals();let k=ge(L,A,o);if(Q.push(k),k.frustumCulled=!1,j===P-1){let z=pl(L,[[0,.07,.054],[-.025,.073,.056],[-.05,.07,.054]],l,48);z.position.set(X*(.03+.014*Math.sin(2.4)),-F/P+.018,0);let M=z.geometry.attributes.position;for(let q=0;q<M.count;q++){let Z=Math.atan2(M.getX(q),M.getZ(q)),st=1+.055*Math.cos(Z*22);M.setXYZ(q,M.getX(q)*st,M.getY(q),M.getZ(q)*st)}z.geometry.computeVertexNormals();let I=vt(L,.06,.056,.03,y,X*(.03+.014*Math.sin(2.4)),-F/P+.002,0,20);I.scale.z=.78}nt.push(L),H=L}_["leg"+E]=nt,w.push(nt),G.push(Q)}let O=[];for(let[E,X]of[["L",-v],["R",v]]){let nt=n("pin"+E,g,X,f,0);for(let H of[-.009,.009]){let Y=he(nt,"jaw",0,.026,0);E==="L"&&O.push(Y);let j=It(Y,.03,.122,.016,.003,h,0,-.001,H,2);j.rotation.x=H*7.5,Pe(Y,.026,.016,.004,"#8f6e49",0,-.042,H*.45)}let Q=vt(nt,.012,.012,.036,"#7a7368",0,.026,.002,14);Q.rotation.z=Math.PI/2;for(let H of[-.017,.017])ve(nt,.012,.0025,"#635d53",H,.026,.002,16,6).rotation.y=Math.PI/2,_e(nt,[[H,.034,.008],[H,.016,.014],[H,-.002,.01]],.0022,"#635d53",8,5)}function J(E){return De(yt(E,.12,.32))*(1-Wt(yt(E,.4,.64)))}let V=[.35,.3,.28,.25,.22,.2];return r(2.5,(E,X,nt)=>{let Q=J(X)-.07*ue(yt(X,0,.12)),H=De(yt(X,.24,.34))*(1-Wt(yt(X,.6,.83))),Y=nt?0:Math.min(1,E*3);g.rotation.x=.12*Q+.02*Y*en(E,.58),_.rotation.z=.49*H,w.forEach((L,K)=>L.forEach((et,S)=>{let A=X-.06*S,k=J(A)-.07*ue(yt(A,0,.12));et.rotation.x=V[S]*k+(.05+.04*S)*k*en(X*2.5-S*.09,3)+.018*Y*en(E-S*.12+K*.7,.57)}));let j=new N;G.forEach((L,K)=>{for(let et=0;et<L.length-1;et++){let S=L[et].geometry.attributes.position,A=L[et+1].geometry.attributes.position,k=w[K][et+1];k.updateMatrix();for(let z=0;z<=R;z++)j.fromBufferAttribute(A,z).applyMatrix4(k.matrix),S.setXYZ(3*(R+1)+z,j.x,j.y,j.z);S.needsUpdate=!0,L[et].geometry.computeVertexNormals(),L[et].geometry.computeBoundingSphere()}}),e.pinL.position.y=f+.06*H,e.pinL.rotation.z=.6*H;let W=.1*ue(yt(X,.83,.862));e.pinL.scale.set(1+W/2,1-W,1+W/2),O.forEach((L,K)=>L.rotation.x=(K?1:-1)*.35*H)})}function tp(i={}){let{stage:t,parts:e,part:n,finish:r}=Ge("walker-cart",i),s=n("body",t,0,.155),a=Et("#a9a8a0","zinc",{age:.6,fade:.16,metalness:.46,normalScale:.3}),o=Et("#8f8e86","iron",{age:.6,metalness:.5,normalScale:.35}),l=Et("#433f3a","rubber",{normalScale:.4}),c=Et("#855e42","rubber",{normalScale:.35}),h=Et("#ad905e","zinc",{metalness:.65,normalScale:.25});function u(L,K,et,S,A,k,z,M){let I=Math.min(.028,et*.42),q=new ln,Z=K/2-I,st=S/2-I;q.moveTo(-Z+I,-st),q.lineTo(Z-I,-st),q.quadraticCurveTo(Z,-st,Z,-st+I),q.lineTo(Z,st-I),q.quadraticCurveTo(Z,st,Z-I,st),q.lineTo(-Z+I,st),q.quadraticCurveTo(-Z,st,-Z,st-I),q.lineTo(-Z,-st+I),q.quadraticCurveTo(-Z,-st,-Z+I,-st);let lt=new mn(q,{depth:Math.max(.004,et-2*I),bevelEnabled:!0,bevelSize:I,bevelThickness:I,bevelSegments:4,curveSegments:6});lt.rotateX(-Math.PI/2),lt.translate(0,-et/2+I,0),lt.computeVertexNormals();let it=lt.attributes.uv,dt=lt.attributes.position;for(let ut=0;ut<dt.count;ut++)it.setXY(ut,dt.getX(ut)/K+.5+.08*dt.getY(ut)/et,.5+dt.getZ(ut)/S);let ct=new Gt(lt,M);return ct.position.set(A,k,z),ct.name=L.name+"-upholstery",ct.castShadow=ct.receiveShadow=!0,L.add(ct),ct}let d=ze((L,K)=>{L.fillStyle="#34426b",L.fillRect(0,0,K,K);let et=K/256;for(let[S,A,k,z]of[[60,82,34,.18],[180,162,36,1.05],[220,44,24,.75],[46,214,28,1.45]]){L.save(),L.translate(S*et,A*et),L.rotate(z);let M=1.2*k*et;L.strokeStyle="#7a8656",L.lineWidth=3.2*et,L.beginPath(),L.moveTo(0,0),L.quadraticCurveTo(M*.65,M*.65,M*1.15,M*1.05),L.stroke(),L.fillStyle="#7c8856",L.beginPath(),L.ellipse(M*.92,M*.74,13*et,31*et,-.75,0,Ct),L.fill(),L.beginPath(),L.ellipse(M*.45,M*1.04,12*et,26*et,.35,0,Ct),L.fill(),L.fillStyle="#b9ab8a";for(let I=0;I<5;I++)L.rotate(Ct/5),L.beginPath(),L.ellipse(0,-M*.5,M*.42,M*.48,0,0,Ct),L.fill();L.fillStyle="#8d8063",L.beginPath(),L.arc(0,0,6.2*et,0,Ct),L.fill(),L.restore()}},512),m=Et(Dt("#ffffff",{map:d}),"canvas",{normalScale:.42,fade:.2}),g=Et("#2b334f","canvas",{normalScale:.35});for(let L of[-.188,.206])It(s,.472,.258,.018,.006,m,0,.167,L,2);for(let L of[-.228,.228])It(s,.018,.258,.396,.006,m,L,.167,.009,2);Pe(s,.462,.018,.402,g,0,.042,.009),Pe(s,.438,.01,.378,"#3a415b",0,.052,.009);let p=n("basketContents",s,0,.058,.009),v=Et("#8da356","cabbage",{normalScale:.55});ee(p,.18,.13,.15,v,-.09,.075,-.06,14,10);let f=vt(p,.04,.034,.18,"#ece5ce",.08,.055,-.08,16);f.rotation.z=1.18,f.rotation.y=.3;let _=vt(p,.04,.028,.045,"#7da350",.015,.082,-.06,14);_.rotation.z=1.18,_.rotation.y=.3,It(p,.16,.09,.13,.01,Et("#b99768","canvas",{normalScale:.6}),.09,.05,.07,2),It(p,.15,.055,.12,.014,Et("#8f4a53","textile",{normalScale:.5}),-.08,.035,.09,2);let x=new Se({color:"#c43928",roughness:.28,clearcoat:.55}),b=new Se({color:"#df6d26",roughness:.32,clearcoat:.45});ee(p,.075,.072,.075,x,-.08,.09,.09,12,8),ee(p,.072,.07,.072,x,-.01,.085,.11,12,8),ee(p,.068,.056,.068,b,.07,.105,.06,12,8);for(let L of[-.24,.24]){let K=It(s,.018,.142,.235,.007,m,L,.146,.015,2);K.rotation.z=Math.sign(L)*.05,_e(s,[[L,.215,-.105],[L+.006*Math.sign(L),.211,0],[L,.215,.135]],.006,m,10,6)}let y=n("lid",s,0,.304,-.194);u(y,.496,.062,.436,0,0,.212,m),It(y,.44,.012,.38,.003,g,0,-.027,.212,1),zt(y,[-.2,-.028,.025],[.2,-.028,.025],.009,o,10),It(y,.046,.078,.016,.004,c,0,-.022,.432,2),vt(y,.01,.01,.01,h,0,-.038,.441,14).rotation.x=Math.PI/2;for(let L of[-.248,.248])zt(s,[L,0,.218],[L,.592,-.198],.0145,a,12),zt(s,[L,0,-.22],[L,.246,.174],.0135,a,12),It(s,.028,.028,.028,.004,o,L,.244,.172,2),zt(s,[L,.018,-.252],[L,.018,.244],.0145,a,12),It(s,.034,.034,.034,.005,o,L,.018,.22,2),It(s,.032,.032,.032,.005,o,L,.018,-.216,2);for(let L of[-.21,.228])zt(s,[-.248,.034,L],[.248,.034,L],.0145,a,12);let T=n("handle",s);_e(T,[[-.248,.018,-.216],[-.242,.31,-.135],[-.236,.645,-.238],[-.19,.69,-.245],[0,.69,-.245],[.19,.69,-.245],[.236,.645,-.238],[.242,.31,-.135],[.248,.018,-.216]],.0165,a,44,12);for(let L of[-.108,.108])zt(T,[L-.088,.69,-.245],[L+.088,.69,-.245],.025,l,16),ve(T,.025,.003,l,L-.086,.69,-.245,16,8).rotation.y=Math.PI/2,ve(T,.025,.003,l,L+.086,.69,-.245,16,8).rotation.y=Math.PI/2;let C=u(T,.416,.172,.05,0,.498,-.174,m);C.rotation.x=-.16;for(let L of[-.222,.222]){It(T,.038,.092,.048,.006,o,L,.492,-.186,2);let K=vt(T,.012,.012,.014,o,L*1.08,.492,-.186,8);K.rotation.z=Math.PI/2}let U=Et("#79786f","textile");for(let L of[-1,1])_e(s,[[L*.232,.043,.202],[L*.236,.102,.208],[L*.236,.268,.208],[L*.228,.292,.203]],.004,U,10,6);let w=Et("#6a655c","rubber",{age:.32}),G=[];for(let[L,K,et,S]of[["FL",-.244,.224,!0],["FR",.244,.224,!0],["BL",-.248,-.214,!1],["BR",.248,-.214,!1]]){let A=S?.08:.105,k=n("wheel"+L,t,K,A,et),z=he(k,"spin");if(k.spin=z,S){vt(k,.026,.026,.022,o,0,.095,-.018,16);for(let Z of[-1,1])zt(k,[Z*.028,0,0],[Z*.024,.086,-.018],.0095,a,8);It(k,.064,.015,.034,.004,a,0,.085,-.018,2)}else for(let Z of[-1,1])zt(k,[Z*.027,0,0],[Z*.023,.082,0],.0095,a,8);let M=vt(z,A,A,S?.044:.05,w,0,0,0,28);M.material=[w,l,l],M.rotation.z=Math.PI/2;let I=vt(z,A*.56,A*.56,S?.048:.054,"#635f56",0,0,0,20);I.rotation.z=Math.PI/2,vt(z,.019,.019,S?.056:.062,h,0,0,0,14).rotation.z=Math.PI/2;let q=S?4:5;for(let Z=0;Z<q;Z++){let st=Z*Ct/q;for(let lt of[-1,1])zt(z,[lt*.025,0,0],[lt*.025,A*.56*Math.cos(st),A*.56*Math.sin(st)],.0058,"#7f796d",6)}G.push({swivel:k,R:A})}let F=n("bundle",y,0,.03,.215),P=ze((L,K)=>{L.fillStyle="#b08f63",L.fillRect(0,0,K,K),L.fillStyle="#6f6a3a";for(let et=0;et<K;et+=K/7)L.fillRect(et,0,3,K),L.fillRect(0,et,K,3),L.fillRect(et+7,0,1,K),L.fillRect(0,et+7,K,1);L.fillStyle="rgba(155,134,98,.18)";for(let et=0;et<K;et+=4)L.fillRect(0,et,K,1.3)},512);P.center.set(.5,.5),P.rotation=.36;let R=Et(Dt("#ffffff",{map:P}),"canvas",{normalScale:.35,flatShading:!0,fade:.16}),O=i.proportions==="metric"?.345:.365,J=ee(F,O,.19,.278,R,0,.084,0,14,9),V=J.geometry.attributes.position;for(let L=0;L<V.count;L++){let K=V.getX(L),et=V.getY(L),S=V.getZ(L),A=Math.atan2(S,K),z=1+(.1*Math.cos(7*A+et*2.8)+.045*Math.sin(11*A))*(.42+.58*et)+.075*Math.sin(K*17+et*11+S*5);V.setXYZ(L,K*z,et*(1-.08*Math.max(0,et)),S*z)}J.geometry.computeVertexNormals();let E=ee(F,.076,.052,.068,R,0,.165,.004,16,10);E.rotation.y=.22;for(let L of[-1,1]){let K=ee(F,.09,.024,.07,R,L*.051,.17,-.01,18,10);K.rotation.z=L*.16,K.rotation.y=-L*.34,K.rotation.x=-.08,_e(F,[[L*.018,.142,.016],[L*.062,.122,.052],[L*.104,.088,.076]],.008,R,10,6)}let X=e.onions=[],nt=Dt("#f3efd8",{roughness:.58}),Q=Dt("#e8e7c5",{roughness:.55}),H=Dt("#8fb053",{roughness:.5}),Y=Dt("#486830",{roughness:.48}),j=Dt("#d8ceb0",{roughness:.75});for(let L=0;L<3;L++){let K=he(F,"onion"+L,.009,.159,.012-L*.012),et=[0,0,0],S=ee(K,.03,.024,.024,nt,et[0],et[1],et[2],12,8);S.rotation.z=.45;for(let z=0;z<7;z++){let M=z*Ct/7,I=.0075;_e(K,[[et[0]-.008,et[1]-.004,et[2]],[et[0]-.026,et[1]-.012+.006*Math.sin(M),et[2]+I*Math.cos(M)],[et[0]-.044,et[1]-.022+.008*Math.cos(M),et[2]+I*1.3*Math.sin(M)]],.0014,j,6,5)}let A=[.065,.034,-.005],k=[.105,.054,-.008];zt(K,et,A,.0105,Q,12,.0115),zt(K,A,k,.01,H,12,.0105);for(let z=0;z<3;z++){let M=(z-1)*.012,I=(z-1)*.013,q=[.225+L*.012+z*.008,.105+L*.018+M,-.018+I];zt(K,k,q,.0095,Y,10,.004),ee(K,.005,.006,.006,"#2d421d",q[0],q[1],q[2],6,4)}X.push(K)}function W(L){return L<.1?L*L/(2*.1*(1-.1)):L>1-.1?1-(1-L)**2/(2*.1*(1-.1)):(L-.1/2)/(1-.1)}return r(2,(L,K)=>{let et=-.03*Wt(yt(K,0,.1))+1.03*Ss(yt(K,.1,.4))-W(yt(K,.7,.95)),S=De(yt(K,.4,.43))*(1-Wt(yt(K,.45,.57))),A=ue(yt(K,.22,.31))+.55*ue(yt(K,.31,.4)),k=.025*A,z=-.248;t.rotation.order="ZXY",t.rotation.z=k,t.rotation.x=.08*S;let M=t.rotation.x,I=.224,q=I*Math.sin(M);t.position.set(z*(1-Math.cos(k))-q*Math.sin(k),-z*Math.sin(k)+q*Math.cos(k)+.008*A,et+I*(1-Math.cos(M)));let Z=yt(K,.43,.69);G.forEach(({swivel:it,R:dt},ct)=>{it.spin.rotation.x=et/dt,ct<2&&(it.rotation.y=(ct?1:-1)*.25*De(yt(K,.4,.43))*di(Z,3,4)*(1-Wt(Z)))});let st=De(yt(K,.4,.44))*(1-Wt(yt(K,.44,.51)));y.rotation.x=-.45*st-.12*ue(yt(K,.51,.57))-.04*ue(yt(K,.57,.62)),p.rotation.z=.035*A;let lt=De(yt(K,.4,.43))*di(Z,2.5,4)*(1-Wt(Z));X.forEach(it=>{it.rotation.y=-.9*lt})})}function Bh(i,t=1){let n=document.createElement("canvas");n.width=n.height=512;let r=n.getContext("2d"),s=r.createImageData(512,512),a=s.data,o=h=>Math.max(0,Math.min(1,h));for(let h=0;h<512;h++)for(let u=0;u<512;u++){let d=h/511,m=u/511*2-1,g=Math.sin(d*18+m*5+i)*.5+.5,p=o(1-Math.abs(m)/(.66-.36*d)),v=o((d-.16)*1.5)*o(Math.abs(m)*1.35+.24*g-.36)*1.45,f=o((d-.35)*2)*(1-p*.62),_=245-10*f+5*p,x=234-14*f*t+8*p,b=182-72*f*t+30*p,y=156+32*g,T=24+16*g,C=10,U=Math.min(.9,v*(.95-.25*t)),w=1-.15*Math.pow(Math.sin(m*15+d*10+i)*.5+.5,4),G=4*(h*512+u);a[G]=Math.min(255,(_*(1-U)+y*U)*w),a[G+1]=Math.min(255,(x*(1-U)+T*U)*w),a[G+2]=Math.min(255,(b*(1-U)+C*U)*w),a[G+3]=255}r.putImageData(s,0,0);let l=new wn(n);l.colorSpace=Ae;let c=Et(new tn({map:l,side:se,flatShading:!1}),"cabbage",{clearcoat:.55,clearcoatRoughness:.22,normalScale:.52});return l.dispose(),c}function ep(i={}){let{root:t,stage:e,parts:n,part:r,finish:s}=Ge("kimchi",i),a=r("core",e,0,.029),o=n.leaves=[];i.proportions!=="metric"&&a.scale.set(1,1.03,1.02);let l=Dt("#efe3bd",{roughness:.4}),c=Dt("#f5e59c",{roughness:.34,side:se}),h=new Se({color:"#a61b0a",roughness:.45,clearcoat:.35,clearcoatRoughness:.14}),u=new Se({color:"#eab082",roughness:.28,clearcoat:.55}),d=new Se({color:"#43642a",roughness:.34,clearcoat:.42}),m=Dt("#f2e6c8",{roughness:.45}),g=Dt("#e6cfa0",{roughness:.5}),p=he(a,"innerCore",.015,0,0),v=vt(p,.011,.034,.16,l,.085,0,0,18);v.rotation.z=-Math.PI/2,ee(p,.135,.046,.048,c,.125,0,0,18,10),ee(a,.052,.056,.058,"#dfd0ac",.027,0,0,18,10);let f=ee(a,.012,.049,.051,"#cbb58b",.007,0,0,18,8);f.rotation.x=.18;let _=ze((H,Y)=>{let j=Y/256;H.fillStyle="#cba66f",H.fillRect(0,0,Y,Y);for(let W=0;W<10;W++){H.beginPath();for(let L=0;L<=80;L++){let K=L*Ct/80,et=Y*(.1+W*.038+.014*Math.sin(5*K+W)+.008*Math.sin(11*K)),S=Y*.5+et*Math.cos(K),A=Y*.5+et*Math.sin(K);L?H.lineTo(S,A):H.moveTo(S,A)}H.strokeStyle=W%3?"rgba(155,104,54,.48)":"rgba(242,218,168,.84)",H.lineWidth=(1.8+W%3)*j,H.stroke()}for(let W=0;W<2400;W++){let L=W*197%2411/2411*Y,K=(W*603+W*W*19)%2411/2411*Y;H.fillStyle=W%4?"rgba(242,214,158,.45)":"rgba(128,84,38,.42)",H.fillRect(L,K,1.5*j,2*j)}},512),x=ge(a,new qi(1,24),Dt("#ffffff",{map:_}),.0012,0,0);x.rotation.y=-Math.PI/2,x.scale.set(.025,.024,1);let b=Bh(1,1.15),y=[Bh(3,.95),Bh(9,.85)],T=[dl(7),dl(11),dl(15)],C=[],U=[];function w(H,Y,j,W,L,K,et,S,A=0){for(let k=0;k<Y;k++){let it=function(ht,ft){let Lt=Math.sin(ht*Math.PI*.8)+.1*Math.pow(ht,2),At=q?Wt((ht-.7)/.3):0,Jt=.004*Math.max(0,1-Math.abs(ft)/.2)+.3*I*Math.sin(.25)*At+(1+.15*At)*(.026+.046*Lt)*W*(1-A*Math.pow(ht,3)),St=M+ft*(.54+.44*Math.sin(ht*2.1))+.2*Math.sin(ht*3+k)*ht,Ot=W<.9?.55:1,Bt=((.0014+.0075*ht*ht)*Math.sin(ht*22+k*1.3+ft*4)*Math.pow(Math.abs(ft),1.3)+.0018*Math.sin(ft*9+ht*14+k))*Ot;return[I*ht-.01*Math.pow(Math.abs(ft),2)+.006*Math.cos(ft*6+k)*ht*ht,Math.max(-.027,(Jt+Bt)*Math.cos(St)+.04*Math.sin(Math.PI*ht*.88)+.003*Math.sin(ht*5+k)),(Jt+Bt)*Math.sin(St)]},z=he(a,H+k,.015,0,0);S.push(z);let M=k*Ct/Y+L,I=j+.014*Math.sin(k*7.3),q=H==="leaf";C.push({leaf:z,a:M,spread:W*.45});let Z=[],st=[],lt=[];q&&Math.cos(M)>-.3&&U.push({leaf:z,point:new N(...it(.8,.38))});let dt=16,ct=10;for(let ht=0;ht<=dt;ht++)for(let ft=0;ft<=ct;ft++){let Lt=ht/dt,At=(ft-ct/2)/(ct/2);if(Z.push(...it(Lt,At)),lt.push(ft/ct,1-Lt),ht&&ft){let Nt=ht*(ct+1)+ft;st.push(Nt-ct-2,Nt-ct-1,Nt,Nt-ct-2,Nt,Nt-1)}}let ut=new ie;ut.setAttribute("uv",new Tt(lt,2)),ut.setIndex(st),ut.setAttribute("position",new Tt(Z,3)),ut.computeVertexNormals(),ge(z,ut,K[k%K.length]);for(let ht=0;ht<et;ht++){let ft=.26+ht/Math.max(1,et)*.56,Lt=(ht%2?1:-1)*(.12+ht%3*.17),At=it(ft,Lt),Nt=it(Math.min(.95,ft+.13),Lt*.72),Jt=ee(z,.048,.011,.024,h,(At[0]+Nt[0])*.5,At[1]*.89,At[2]*.89,7,5);if(Jt.rotation.x=M,ht%2===0){let St=Nt[0]-At[0],Ot=(Nt[1]-At[1])*.9,Bt=(Nt[2]-At[2])*.9,ye=It(z,Math.hypot(St,Ot,Bt),.005,.006,.001,u,(At[0]+Nt[0])*.5,At[1]*.9,At[2]*.9,1);ye.rotation.z=Math.atan2(Ot,St),ye.rotation.y=-Math.atan2(Bt,St)}else zt(z,[At[0],At[1]*.89,At[2]*.89],[At[0]+.022,At[1]*.89,At[2]*.89],.0034,d,6),ee(z,.0048,.0036,.0045,m,At[0]+.009,At[1]*.88,At[2]*.88,5,3);ee(z,.0028,.0018,.0026,g,Nt[0],Nt[1]*.89,Nt[2]*.89,4,3)}}}let G=n.budLeaves=[];w("budLeaf",5,.175,.34,.4,[b],1,G,.25);let F=n.heartLeaves=[];w("heartLeaf",7,.238,.56,.24,y,2,F,.12);let P=n.midLeaves=[];w("midLeaf",9,.278,.74,.18,y,4,P,.06),w("leaf",10,.314,1.07,0,T,4,o,0);let R=r("seasoningBits",a);for(let H=0;H<24;H++){let Y=H*2.38,j=.22+.64*(H*13%23)/23,W=.028+.045*Math.sin(j*Math.PI*.86)-.01*j*j,L=Math.max(-.02,.04*Math.sin(Math.PI*j*.88)+W*Math.cos(Y)),K=W*Math.sin(Y);if(H%4===0)zt(R,[j*.31+.016,L,K],[j*.31+.038,L+.004,K+.005],.0034,d,6);else if(H%4===2){let et=It(R,.034,.0055,.0065,.0012,u,j*.31+.026,L*1.01,K*1.01,1);et.rotation.y=-Y*.25,et.rotation.z=.15*Math.cos(Y)}else ee(R,.0065,.0045,.0055,h,j*.31+.02,L*1.02,K*1.02,6,4)}let O=Dt("#9e1f0c",{roughness:.48,transparent:!0,opacity:.85});for(let[H,Y,j]of[[.025,.04,.036],[.072,-.043,.044],[-.01,-.012,.032]]){let W=vt(t,j,j,.002,O,H,.001,Y,18),L=W.geometry.attributes.position;for(let K=0;K<L.count;K++){let et=L.getX(K),S=L.getZ(K),A=Math.atan2(S,et),k=.93+.12*Math.cos(3*A+j*90)+.05*Math.sin(5*A);L.setXYZ(K,et*k,L.getY(K),S*k)}W.geometry.computeVertexNormals(),W.scale.z=.7}let J=1.6,V=9.8;function E(H){if(H<.15)return-.3*Wt(yt(H,0,.15));if(H<.55)return-.3+1.9*De(yt(H,.15,.55));let Y=yt(H,.55,.95);return 1.6*di(Y,3,5)*(1-Wt(Y))}function X(H){e.rotation.y=E(H);let Y=De(yt(H,.16,.54))*(1-Wt(yt(H,.54,.9)));for(let{leaf:j,a:W,spread:L}of C){let K=Math.cos(W),et=Math.sin(W),S=Y*L*(K<0?.2:1);j.rotation.z=S*Math.max(0,K),j.rotation.y=-S*(K<0&&Math.abs(et)<.25?.35:et)}}let nt=Array.from({length:14},(H,Y)=>{let j=he(t,"flake"+Y,0,.003,0),W=h.clone();return W.transparent=!0,W.depthWrite=!1,ee(j,.0085,.0045,.007,W,0,0,0,7,4),j.visible=!1,{g:j,material:W,onset:.21+Y*.009,fadeEnd:.9+Y*.0036}}),Q=s(J,(H,Y)=>{X(Y);for(let j of nt){let{g:W,material:L,onset:K,fadeEnd:et,origin:S,velocity:A,impact:k,rebound:z}=j;if(W.visible=!!S&&Y>=K&&Y<et,L.opacity=W.visible?1-Wt(yt(Y,.85,et)):0,!W.visible)continue;let M=(Y-K)*J,I=Math.max(0,M-k),q=Math.min(I,2*z/V),st=Math.min(M,k)+.28*q;W.position.copy(S).addScaledVector(A,st);let it=I>0&&q>=2*z/V?1:0;W.scale.set(1+.35*it,1-.68*it,1+.35*it),W.position.y=I>0?.00225*W.scale.y+z*q-.5*V*q**2:S.y+A.y*M-.5*V*M**2}});return nt.forEach((H,Y)=>{let{point:j,leaf:W}=U[Y%U.length];function L(S){return X(S),t.updateMatrixWorld(!0),j.clone().applyMatrix4(W.matrixWorld)}let K=1e-4;H.origin=L(H.onset),H.velocity=L(H.onset+K).sub(H.origin).divideScalar(K*J),H.velocity.y+=.56+.08*(Y%4);let et=H.velocity.y;H.impact=(et+Math.sqrt(et*et+2*V*(H.origin.y-.00225)))/V,H.rebound=.28*(V*H.impact-et)}),Q.update(0),Q}function np(i={}){let{stage:t,part:e,finish:n}=Ge("tiller",i),r=Et("#4d7344","enamel",{age:.7,fade:.18,flatShading:!0,metalness:.36,normalScale:.35}),s=Et("#7d7768","iron",{metalness:.55,normalScale:.42}),a=Et("#685942","rubber",{age:.7,normalScale:.36}),o=Et("#433c32","rubber",{normalScale:.34}),l=Et("#8f6142","iron",{metalness:.3,normalScale:.45}),c=i.proportions!=="metric",h=e("chassis",t,0,c?.345:.325);Ne(It(h,.35,.13,.7,.014,r,0,.055,.28,2),.14);let u=ee(h,.37,.32,.48,"#5f6b4a",0,.04,.07,16,8);zt(h,[-.36,0,0],[.36,0,0],.058,s,16);for(let V of[-.15,.15])zt(h,[V,-.005,.58],[V,.01,.72],.017,s,10);_e(h,[[-.15,.006,.705],[-.12,-.052,.725],[.12,-.052,.725],[.15,.006,.705]],.016,s,12,8);let d=e("engine",h,0,c?.28:.19,c?.46:.6);c&&d.scale.set(1.22,1.25,1.12),Ne(It(d,.34,.27,.41,.015,o,0,.075,.02,2),.12),It(d,.356,.217,.383,.004,"#2b2822",0,.071,.01,1);for(let V=0;V<6;V++)It(d,.4,.014,.39,.004,s,0,-.024+V*.036,.01,1);let m=It(d,.4,.145,.44,.032,r,0,.272,.012,3);Ne(m,.12),vt(d,.056,.064,.026,s,0,.356,.05,8),It(d,.22,.085,.17,.014,s,0,.296,-.12,2);let g=e("radiator",d,0,.12,.305);Ne(It(g,.4,.375,.2,.016,r,0,0,0,3),.1),vt(g,.05,.05,.04,s,0,.201,0,12),It(g,.365,.325,.022,.005,s,0,-.006,.098,2),Pe(g,.325,.285,.016,"#2b2822",0,-.006,.1),vt(g,.115,.115,.014,"#1c1a16",0,-.006,.104,20).rotation.x=Math.PI/2;for(let V=0;V<8;V++)Pe(g,.01,.282,.01,s,(V-3.5)*.041,-.006,.112);for(let V=0;V<9;V++)Pe(g,.32,.009,.008,"#7b7160",0,(V-4)*.032,.114);for(let V of[-.162,.162])for(let E of[-.148,.148])vt(g,.01,.01,.012,s,V,E,.11,6).rotation.x=Math.PI/2;let p=e("flywheel",d,.295,.068,.045);p.rotation.y=Math.PI/2,ve(p,.25,.028,s,0,0,0,32,10);for(let V=0;V<6;V++){let E=V*Ct/6;zt(p,[0,0,0],[.244*Math.cos(E),.244*Math.sin(E),0],.018,s,8,.013)}vt(p,.06,.06,.074,l,0,0,0,16).rotation.x=Math.PI/2,vt(p,.028,.028,.092,s,0,0,0,6).rotation.x=Math.PI/2;let v=e("belt",d,p.position.x,p.position.y,p.position.z),f=(.075-d.position.z)/d.scale.z-p.position.z,_=.25*.9,x=.086,b=.12,y=Math.hypot(b,f),T=Math.atan2(b,-f),C=Math.asin((_-x)/y),U=vt(v,x,x,.07,s,.031,b,f,18);U.rotation.z=Math.PI/2;let w=ve(v,_,.011,s,.036,0,0,36,6);w.rotation.y=Math.PI/2;for(let V of[.033,.055]){let E=[];for(let[Q,H,Y,j,W]of[[0,0,_,T-C,Math.PI+T+C],[b,f,x,Math.PI+T+C,Ct+T-C]])for(let L=0;L<=14;L++){let K=j+(W-j)*L/14;E.push(new N(V,Q+Y*Math.cos(K),H+Y*Math.sin(K)))}let X=new Ji;E.forEach((Q,H)=>X.add(new Ci(Q,E[(H+1)%E.length])));let nt=new Gt(new Fn(X,72,.008,6,!0),o);nt.castShadow=!0,v.add(nt)}let G=e("exhaust",d,.148,.18,-.185);_e(G,[[0,.02,.04],[0,.09,0],[0,.16,-.01]],.036,s,10,12),vt(G,.042,.046,.28,s,0,.2,-.01,18),vt(G,.046,.048,.1,l,0,.18,-.01,18),ve(G,.039,.005,s,0,.34,-.01,20,8).rotation.x=Math.PI/2,vt(G,.034,.034,.012,"#191714",0,.338,-.01,18),c&&(G.scale.y=1.24);let F=e("exhaustCap",G,0,.35,-.038);vt(F,.024,.062,.028,s,0,.018,.028,16),It(F,.014,.012,.038,.002,s,0,-.002,.018,1);for(let V of[-1,1])zt(F,[V*.022,-.01,.028],[V*.022,.012,.028],.005,s,6);let P=e("handlebars",h,0,.108,-.01);c&&P.scale.set(1.02,1.06,.82);for(let V of[-1,1]){let E=[[V*.12,0,0],[V*.18,.12,-.28],[V*.245,.35,-.72],[V*.281,.63,-1.16],[V*.293,.7,-1.33]];_e(P,E,.028,r,24,10),zt(P,E.at(-1),[V*.298,.73,-1.43],.036,o,16);for(let nt=0;nt<4;nt++)ve(P,.036,.004,o,V*(.294+nt*.001),.708+nt*.007,-1.35-nt*.022,16,6).rotation.x=1.25;It(P,.044,.044,.048,.006,s,V*.282,.63,-1.18,2),zt(P,[V*.282,.618,-1.18],[V*.29,.57,-1.38],.012,s,8),_e(P,[[V*.282,.612,-1.18],[V*.25,.36,-.93],[V*.18,.16,-.45],[V*.13,.04,-.1]],.006,o,16,6);let X=It(P,.058,.078,.6,.008,r,V*.176,.185,-.39,2);X.rotation.x=.46,X.rotation.y=-V*.12}if(zt(P,[-.195,.225,-.46],[.195,.225,-.46],.015,r,10),zt(P,[0,.077,-.21],[0,.36,-.34],.01,s,10),ee(P,.048,.048,.048,o,0,.36,-.34,14,8),c){let V=ee(h,.42,.33,.64,r,0,.26,-.04,18,10);V.rotation.x=-.27,zt(h,[.08,.36,-.12],[.1,.65,-.3],.011,s,10),It(h,.042,.054,.032,.008,"#b2553a",.1,.65,-.3,2)}for(let[V,E]of[["L",-1],["R",1]]){let X=e("wheel"+V,t,E*(c?.358:.342),c?.395:.3155);X.rotation.y=Math.PI/2,X.scale.set(c?1.38:1.12,c?1.38:1.12,c?1.14:1);let nt=Ie(X,[[.142,-.072],[.176,-.095],[.25,-.092],[.274,-.066],[.278,.066],[.25,.092],[.176,.095],[.142,.072]],o,32);nt.rotation.x=Math.PI/2,vt(X,.154,.154,.044,r,0,0,0,28).rotation.x=Math.PI/2,ve(X,.164,.022,r,0,0,E*.014,28,8),vt(X,.074,.084,.114,r,0,0,0,8).rotation.x=Math.PI/2;for(let Q=0;Q<6;Q++){let H=Q*Ct/6;vt(X,.013,.013,.026,s,.106*Math.cos(H),.106*Math.sin(H),E*.028,6).rotation.x=Math.PI/2}for(let Q=0;Q<16;Q++){let H=Q*Ct/16,Y=Q%2?1:-1,j=It(X,.042,.016,.092,.005,a,.27*Math.sin(H),.27*Math.cos(H),Y*.036,2);j.rotation.z=-H,j.rotateY(Y*.48)}}let R=[];for(let V=0;V<6;V++){let E=he(G,"puff"+V,0,.35),X=Dt(["#2e2b27","#47433c","#605b53","#787369","#8f8a80","#3a3631"][V],{transparent:!0,depthWrite:!1});if(V<5){let nt=ve(E,.059,.015,X,0,0,0,16,6);nt.rotation.x=Math.PI/2}else for(let[nt,Q,H,Y]of[[0,0,0,.13],[.06,.04,.02,.095],[-.05,.03,-.02,.09],[.01,-.03,.05,.085]])ee(E,Y,Y*.9,Y,X,nt,Q,H,12,8);R.push([E,X])}let O=[.2,.298,.396,.494,.592,.69],J=d.position.y;return n(2.5,(V,E)=>{let X=yt(E,.08,.2),nt=yt(E,.2,.69),Q=yt(E,.69,.85),H=Ct*4*(.06*X**2+.49*nt+.16*(Q-.5*Q**2))/.63;p.rotation.z=(E<.85?H:0)-.6*ue(yt(E,0,.08));let Y=X*(1-Q);d.position.y=J+.004*Y*en(E,35),P.rotation.x=.02*Y*en(E,35);let j=O.reduce((L,K)=>L+ue(yt(E,K,K+.048)),0);d.rotation.x=.02*j;let W=yt(E,.69,.88);h.rotation.x=.05*Wt(yt(E,.68,.69))*di(W,2,5)*(1-Wt(W)),F.rotation.x=-.5*j,R.forEach(([L,K],et)=>{let S=yt(E,O[et],O[et]+(et===5?.26:.18));L.visible=S>0&&S<1,K.opacity=L.visible?.68*(1-S):0,L.visible&&(L.position.set(.12*S,.35+S*(et===5?.49:.31),0),L.scale.setScalar((.45+S*(et===5?2.8:1.4))*(et===5?1:.8+et*.1)))})})}function ip(i={}){let{stage:t,part:e,finish:n}=Ge("village-speaker",i),r=e("pole"),s=Et("#a09682","concrete",{flatShading:!0,age:.45,fade:.16,normalScale:.55}),a=Et("#87643e","timber",{normalScale:.62}),o=Et("#a9a499","zinc",{flatShading:!0,age:.5,fade:.16,metalness:.56,normalScale:.25}),l=Et("#8c5d3d","iron",{metalness:.35,normalScale:.5}),c=new Se({color:"#efe9d8",roughness:.22,clearcoat:.55,clearcoatRoughness:.15}),h=i.proportions!=="metric",u=h?.208:.132,d=h?.242:.164,m=2.08,g=F=>d+(u-d)*(F/m);Ne(Ie(r,[[.001,0],[d,0],[g(2.02),2.02],[u*.95,2.065],[u*.78,m],[.001,m]],s,18),.12),_e(r,[[.045,m-.02,-.01],[.055,m+.11,-.01],[0,m+.14,-.01],[-.055,m+.11,-.01],[-.045,m-.02,-.01]],.012,l,16,8);let p=ze((F,P)=>{F.fillStyle="#e4af1f",F.fillRect(0,0,P,P),F.fillStyle="#35322b";let R=P/4;for(let O=-3;O<8;O++)F.beginPath(),F.moveTo(O*R,0),F.lineTo(O*R+R*.46,0),F.lineTo(O*R-P+R*.46,P),F.lineTo(O*R-P,P),F.fill()},512);p.wrapS=Qe,p.wrapT=ri,vt(r,g(.73)+.005,g(.31)+.005,.42,Et(Dt("#ffffff",{map:p}),"concrete",{flatShading:!0,age:.45,normalScale:.65}),0,.52,0,18);for(let F of[.92,1.58,1.9]){let P=g(F)+.005;vt(r,P,P,.036,l,0,F,0,24);for(let R of[-.09,.09])vt(r,.015,.015,.018,l,R,F,P,6).rotation.x=Math.PI/2}let v=h?1.48:1.72,f=e("crossarm",r,0,v);Ne(It(f,h?1.56:.92,.125,.165,.01,a,0,0,0,2),.15);for(let F of[-1,1]){zt(f,[F*.08,-.34,0],[F*(h?.55:.36),-.034,0],.038,a,10),vt(f,.018,.018,.02,l,F*(h?.66:.38),0,.085,6).rotation.x=Math.PI/2;for(let P=0;P<2;P++)vt(f,.038-P*.005,.038-P*.005,.034,c,F*.27,.082+P*.034,0,20);vt(f,.02,.02,.022,c,F*.27,.13,0,16)}let _=g(1.08)+.014,x=e("sign",r,0,1.08,_);It(x,.45,.24,.024,.005,l,0,0,0,2);let b=ze((F,P)=>{F.fillStyle="#c5ae80",F.fillRect(0,0,P,P),F.strokeStyle="#7b5234",F.lineWidth=16,F.strokeRect(8,8,P-16,P-16),F.fillStyle="#2e2820",F.textAlign="center",F.textBaseline="middle",F.save(),F.scale(1,1.88),F.font='bold 104px "Malgun Gothic", "Apple SD Gothic Neo", "Noto Sans KR", "Noto Sans CJK KR", "NanumGothic", sans-serif',F.fillText("\uB9C8\uC744\uBC29\uC1A1",P/2,P/3.7,P*.86),F.restore(),F.fillStyle="#efe8d6";for(let R=0;R<8;R++)F.fillRect(18+R*67%(P-40),R%2?10:P-17,4+R%5,3+R%3)},512);Pe(x,.415,.21,.004,Et(Dt("#ffffff",{map:b}),"enamel",{normalScale:.45}),0,0,.012);for(let F of[-.185,.185])for(let P of[-.085,.085])vt(x,.01,.01,.008,l,F,P,.015,6).rotation.x=Math.PI/2;It(x,.22,.038,.018,.003,l,0,0,-.016,1);let y=[],T=[],C=[];for(let[F,P]of[["hornA",-1],["hornB",1]]){let R=P*(h?.575:.32),O=h?.132:.085,J=P<0?-.65:1.8,V=e(F,f,R,O,0);V.rotation.y=J,It(V,.12,.016,.09,.003,l,0,h?-.07:-.022,0,2);for(let Y of[-.052,.052])zt(V,[Y,h?-.065:-.018,0],[Y,.138,0],.011,l,8);zt(V,[-.056,.138,0],[.056,.138,0],.01,l,8);let E=he(V,"bell",0,.138);V.bell=E,y.push(E);let X=Ie(E,[[.034,-.105],[.064,-.082],[.06,.025],[.076,.098],[.12,.168],[.16,.216],[.166,.232],[.154,.234],[.108,.165],[.062,.092],[.034,.05]],o,8);X.material.side=se,X.rotation.x=Math.PI/2;let nt=vt(E,.062,.065,.166,o,0,0,-.105,16);nt.rotation.x=Math.PI/2,ve(E,.16,.006,o,0,0,.232,8,6),vt(E,.026,.042,.075,o,0,0,.12,14).rotation.x=Math.PI/2,ve(E,.046,.007,Dt("#2c2924",{roughness:.85}),0,0,.045,20,8),vt(E,.03,.03,.025,Dt("#3b3730",{roughness:.7}),0,0,.025,16).rotation.x=Math.PI/2;let Q=h?1.68:1.2,H=-.2*Q;vt(V,.016,.019,.046*Q,l,0,.138,H+.012*Q,10).rotation.x=Math.PI/2,E.scale.set(h?1.95:1.48,h?1.84:1.48,Q),C.push([P,R+H*Math.sin(J),O+.138,H*Math.cos(J)]);for(let Y=0;Y<4;Y++){let j=he(E,"soundRing"+Y),W=Dt("#d9c27f",{transparent:!0,opacity:0,depthWrite:!1});ve(j,.159,.005,W,0,0,0,24,6),T.push([j,W,Y])}}let U=e("cables",f),w=(F,P,R=.01)=>{let O=g(v+F)+R;return[O*Math.sin(P),F,O*Math.cos(P)]};for(let[F,P,R,O]of C){let J=F*.27;F<0?_e(U,[[P,R,O],[P*.84,R-.08,O*.9],[J,.112,-.02],[J,.105,.048],[.1,.06,g(v+.06)+.018],w(-.06,.95,.016),w(-.24,1.22,.012),w(-.52,1.24,.012),w(-.78,1.24,.012)],.008,"#3a362f",32,8):_e(U,[[P,R,O],[P*.9,R-.08,O-.03],[J,.112,.01],[J,.105,.045],w(-.04,1.18,.015),w(-.24,1.32,.012),w(-.52,1.34,.012),w(-.78,1.34,.012)],.008,"#3a362f",28,8)}for(let F of[-.24,-.5,-.74]){let P=v+F,R=1.28,O=g(P)+.011,J=It(r,.056,.022,.024,.003,l,O*Math.sin(R),P,O*Math.cos(R),1);J.rotation.y=R}let G=[.1,.22,.34,.5];return n(2,(F,P)=>{let R=G.reduce((O,J)=>O+De(yt(P,J,J+.018))*(1-Wt(yt(P,J+.018,J+.11))),0);f.rotation.z=.005*R;for(let O of y)O.position.z=-.012*R+.001*Wt(yt(P,.04,.08))*(1-Wt(yt(P,.08,.1))),O.scale.x=(h?1.95:1.48)*(1+.08*R),O.scale.y=(h?1.84:1.48)*(1+.08*R);T.forEach(([O,J,V])=>{let E=yt(P,G[V],G[V]+.39);O.visible=E>0&&E<1,J.opacity=O.visible?.66*(1-E):0,O.visible&&(O.position.z=.236+E*.5,O.scale.setScalar(1+E*1.55))})})}function rp(i={}){let{stage:t,part:e,finish:n}=Ge("jangdok",i),r=i.proportions!=="metric",s=e("platform");s.scale.set(1.15,r?1.25:1,1.15);let a=["#847560","#92836c","#786b56","#9b8c74"].map(b=>Et(b,"stone",{flatShading:!0,normalScale:.95})),o=Et("#737e41","concrete",{normalScale:.85}),l=Dt("#748640",{roughness:.78});[[[-.42,-.16,.31,.26,.052,.12],[-.11,-.17,.33,.28,.055,-.08],[.22,-.15,.34,.28,.052,.07],[.49,-.14,.25,.26,.048,-.14],[-.4,.16,.29,.27,.05,-.09],[-.09,.18,.34,.28,.055,.06],[.24,.17,.32,.27,.052,-.07],[.49,.16,.24,.24,.046,.11]],[[-.39,-.14,.3,.26,.056,-.06],[-.08,-.15,.32,.27,.058,.08],[.24,-.14,.33,.28,.056,-.05],[.47,-.12,.23,.25,.05,.1],[-.37,.14,.28,.26,.054,.07],[-.06,.16,.33,.28,.058,-.05],[.25,.15,.31,.26,.054,.08],[.47,.14,.21,.22,.048,-.12]]].forEach((b,y)=>{b.forEach(([T,C,U,w,G,F],P)=>{let O=new ln;for(let Q=0;Q<8;Q++){let H=Q*Ct/8,Y=1+.11*Math.sin(Q*3.1+P*2.7+y*4.1)+.06*Math.cos(Q*5.3+P),j=U*.56*Y*Math.cos(H),W=w*.68*Y*Math.sin(H);Q===0?O.moveTo(j,W):O.lineTo(j,W)}O.closePath();let J=new mn(O,{depth:G,bevelEnabled:!0,bevelThickness:.009,bevelSize:.007,bevelSegments:1,curveSegments:1});J.rotateX(-Math.PI/2);let V=ge(s,J,a[(P+y*2)%4],T*1.1,.014+y*.064,C*1.6);V.rotation.y=F;let E=V.geometry.attributes.position,X=V.geometry.attributes.uv,nt=V.geometry.attributes.normal;for(let Q=0;Q<E.count;Q++){let H=E.getX(Q),Y=E.getY(Q),j=E.getZ(Q);E.setY(Q,Y+.005*Math.sin(H*14+j*11+P))}V.geometry.computeVertexNormals();for(let Q=0;Q<E.count;Q++){let H=Math.abs(nt.getY(Q))>.62,Y=Math.abs(nt.getZ(Q))>.58;X.setXY(Q,.5+(H||Y?E.getX(Q):E.getZ(Q))*2.5,.48+(H?E.getZ(Q):E.getY(Q))*2.5)}Ne(V,.15)})});for(let[b,y,T,C,U]of[[-.24,.068,.24,.09,.06],[.08,.066,.26,.11,.05],[.35,.068,.22,.08,.06],[-.46,.058,.02,.08,.09]])ee(s,C,.024,U,o,b,y,T,10,5);for(let[b,y]of[[-.52,-.22],[-.5,.2],[.5,.22],[.48,-.2]])for(let T=0;T<6;T++){let C=T*.95;zt(s,[b,.03,y],[b+.038*Math.cos(C),.115+T%3*.025,y+.038*Math.sin(C)],.0065,l,5,.001)}let h=[],u=r?[.62,.5,.34]:[.75,.55,.4],d=r?[[-.345,-.13],[.298,-.165],[.028,.275]]:[[-.3,-.125],[.285,-.15],[.02,.23]],m=r?[.31,.25,.18]:[.265,.215,.163],g=["L","M","S"],p=Et("#9c8056","canvas",{normalScale:.55}),v,f,_;for(let b=0;b<3;b++){let y=u[b],T=m[b],[C,U]=d[b],w=e("jar"+g[b],t,C,r?.168:.116,U),G=Et(Dt(["#4c2818","#563120","#4f2a1b"][b],{side:se}),"glaze",{age:.38,fade:.16,flatShading:!0,clearcoat:.55,clearcoatRoughness:.48,normalScale:.18}),F=Et(Dt(["#643d29","#6d4631","#663f2b"][b],{side:se}),"glaze",{flatShading:!0,clearcoat:.47,clearcoatRoughness:.38,normalScale:.22}),P=G.map.image.getContext("2d"),R=G.map.image.width;for(let X=0;X<14;X++){let nt=R*(X+.25*Math.sin(3*X))/14,Q=R*.28,H=R*(.08+.1*(.5+.5*Math.cos(X*7))),Y=P.createLinearGradient(0,Q,0,Q+H);Y.addColorStop(0,"rgba(216,207,192,.25)"),Y.addColorStop(1,"rgba(216,207,192,0)"),P.fillStyle=Y,P.fillRect(nt,Q,2+X%4,H)}let O=[[.02,0],[.55,.008],[.71,.06],[.86,.22],[.96,.38],[1,.6],[.98,.64],[.9,.76],[.77,.85],[.71,.88],[.74,.9],[.72,.92],[.61,.92],[.61,.86],[.64,.78]];Ne(Ie(w,O.map(([X,nt])=>[X*T,nt*y]),G,18),.08);for(let X of[.49,.53,.73]){let nt=O.findIndex(([,L])=>L>=X),[Q,H]=O[nt-1],[Y,j]=O[nt],W=(Q+(Y-Q)*(X-H)/(j-H))*T;Ie(w,[[W,X*y-.004],[W+.0022,X*y],[W,X*y+.005]],G,18)}let J=e("lid"+g[b],w,0,.902*y);h.push(J);let V=Ie(J,[[.001,-.016*y],[.56*T,-.016*y],[.58*T,-.003*y],[.77*T,0],[.85*T,.014*y],[.8*T,.046*y],[.6*T,.082*y],[.22*T,.09*y],[.001,.09*y]],F,18),E=V.geometry.attributes.position;for(let X=0;X<E.count;X++){let nt=E.getX(X),Q=E.getY(X),H=E.getZ(X);[1,8,14].includes(X%19)&&Math.hypot(nt,H)>.76*T&&E.setXYZ(X,nt*.96,Q-.009,H*.96)}if(V.geometry.computeVertexNormals(),vt(J,.17*T,.13*T,.056*y,F,0,.108*y,0,24),b===0){let X=new Se({color:"#1c0d07",roughness:.08,clearcoat:.55,clearcoatRoughness:.05,ior:1.45});vt(w,.64*T,.64*T,.022*y,X,0,.76*y,0,32);let nt=Et("#242220","stone",{flatShading:!0,normalScale:.7}),Q=vt(w,.028,.032,.11,nt,-.03,.775*y,.02,7);Q.rotation.z=1.42,Q.rotation.y=.45;let H=new Se({color:"#a62014",roughness:.26,clearcoat:.5});_e(w,[[.03,.778*y,-.02],[.055,.782*y,.015],[.075,.776*y,.045]],.008,H,8,6),_e(w,[[-.04,.777*y,-.05],[-.015,.781*y,-.075],[.015,.776*y,-.082]],.007,H,8,6)}else if(b===1){let X=ze((Q,H)=>{Q.fillStyle="#86180d",Q.fillRect(0,0,H,H);for(let Y=0;Y<9;Y++)Q.strokeStyle=Y%2?"rgba(175,38,16,.38)":"rgba(95,12,6,.36)",Q.lineWidth=14,Q.beginPath(),Q.arc(H/2,H/2,16+Y*24,0,Ct),Q.stroke()},256),nt=new Se({map:X,roughness:.18,clearcoat:.55,clearcoatRoughness:.12});vt(w,.64*T,.64*T,.022*y,nt,0,.76*y,0,32)}else{let X=ze((Q,H)=>{Q.fillStyle="#8c592a",Q.fillRect(0,0,H,H);for(let Y=0;Y<420;Y++){let j=Y*137%251/251*H,W=Y*293%251/251*H;Q.fillStyle=Y%3?"rgba(168,116,58,.45)":"rgba(96,54,22,.42)",Q.beginPath(),Q.arc(j,W,2+Y%5,0,Ct),Q.fill()}},256),nt=Et(Dt("#ffffff",{map:X}),"concrete",{normalScale:.55});vt(w,.64*T,.64*T,.022*y,nt,0,.76*y,0,32)}if(b===0){v=e("cloth",w,0,y*.894);let X=[],nt=[],Q=[],H=48,Y=7,j=O.slice(0,12);for(let L=0;L<Y;L++){let K=L/(Y-1);for(let et=0;et<H;et++){let S=et*Ct/H,A=.023*Math.cos(S*10)+.011*Math.sin(S*16),k=Math.max(0,(K-.18)/.82),z=K===0?.008:K<=1/6?-.01:-.014-.14*Math.pow(k,1.15)-.062*k*(.5+.5*Math.cos(S*4))-.016*k*Math.sin(S*10),M=.894+z/y,I=j.findIndex(([,ct])=>ct>=M),[q,Z]=j[I-1],[st,lt]=j[I],it=T*(q+(st-q)*(M-Z)/(lt-Z)),dt=Math.max(it+.01,T*(.755+.3*k+k**2*(.048*Math.cos(S*4)+A)));if(X.push(dt*Math.sin(S),z,dt*Math.cos(S)),Q.push(et/H,K),L){let ct=L*H+et,ut=L*H+(et+1)%H;nt.push(ct-H,ct,ut,ut,ut-H,ct-H)}}}let W=new ie;W.setAttribute("uv",new Tt(Q,2)),W.setAttribute("position",new Tt(X,3)),f=W.attributes.position,_=f.array.slice(),W.setIndex(nt),W.computeVertexNormals(),ge(v,W,Et(Dt("#f2ece0",{side:se,flatShading:!1}),"canvas",{normalScale:.35})),ve(v,T*.748,.0095,p,0,-.016,0,40,10).rotation.x=Math.PI/2,ee(v,.017,.014,.015,p,.078,-.016,.206,8,6);for(let L of[-1,1])_e(v,[[.078,-.016,.202],[.078+L*.046,.01,.218],[.076+L*.058,-.024,.222],[.078,-.018,.208],[.082+L*.028,-.096,.234],[.086+L*.038,-.178,.244]],.0085,p,16,8)}}let x=h.map(b=>b.position.y);return n(2,(b,y,T)=>{h.forEach((U,w)=>{let G=[.27,.16,.06][w],F=[.64,.71,.78][w],P=De(yt(y,G,G+.13))*(1-Ss(yt(y,G+.13,F))),R=ue(yt(y,F,F+.078)),O=ue(yt(y,F+.078,F+.132));U.position.y=x[w]+[.18,.13,.09][w]*P+.012*R+.004*O,U.rotation.x=.2*P*en(y+w*.21,2.4)+.035*R,U.rotation.z=.13*P*en(y+w*.31,3.2)-.02*O-.015*ue(yt(y,G-.045,G));let J=.04*ue(yt(y,F,F+.04));U.scale.set(1+J/2,1-J,1+J/2)});let C=v.children[0].geometry.attributes.uv;for(let U=0;U<f.count;U++){let w=Math.max(0,2*C.getY(U)-1),G=T?0:.006*w*en(b,.2)*Math.cos(C.getX(U)*Ct);f.setX(U,_[3*U]+G)}f.needsUpdate=!0})}function sp(i={}){let{stage:t,part:e,finish:n}=Ge("darai",i),r=e("basin"),s=e("rim",r),a=e("dustPuffs",t);i.proportions==="metric"&&t.scale.set(.4/.412,1,.4/.412);let o=ze((x,b)=>{let y=b,T=b;x.fillStyle="#bd3128",x.fillRect(0,0,y,T);let C=x.createLinearGradient(0,0,0,T);C.addColorStop(0,"rgba(92,48,36,.38)"),C.addColorStop(.24,"rgba(189,49,40,0)"),C.addColorStop(.45,"rgba(220,165,140,.14)"),C.addColorStop(.6,"rgba(189,49,40,0)"),C.addColorStop(1,"rgba(107,90,67,.35)"),x.fillStyle=C,x.fillRect(0,0,y,T);let U=w=>w-Math.floor(w);for(let w=0;w<2200;w++){let G=U(Math.sin(w*17.7)*43873)*y,F=U(Math.sin(w*7.3+.2)*6313),P=Math.sin(G/y*Ct*4)*.003*T+Math.cos(G/y*Ct*9)*.002*T,R=T*.25+P+(F-.5)*T*.018;Math.sin(G*.04)+F<-.35||(x.fillStyle=w%4?"rgba(218,184,168,.36)":"rgba(235,208,194,.52)",x.fillRect(G,R,1.5+w%2,1.5+w%2))}for(let w=0;w<360;w++){let G=U(Math.sin(w*31.1)*19381)*y,F=(.1+.86*U(Math.sin(w*13.7)*8219))*T,P=10+U(Math.sin(w*5.9)*4311)*44,R=U(Math.sin(w*23.3)*9913)*Ct;x.strokeStyle=w%3?"rgba(232,188,168,.28)":"rgba(155,48,38,.22)",x.lineWidth=.8+w%2*.5,x.beginPath(),x.moveTo(G,F),x.lineTo(G+Math.cos(R)*P,F+Math.sin(R)*P*.5),x.stroke()}},1024),l=Et(Dt("#ffffff",{map:o,side:se,flatShading:!1}),"rubber",{age:.5,fade:.18,normalScale:.16}),c=Et(Dt("#bf332a",{side:se,flatShading:!1}),"rubber",{age:.4,fade:.18,normalScale:.18});function h(x,b=!1){let y=x.geometry.attributes.position;for(let T=0;T<y.count;T++){let C=y.getX(T),U=y.getY(T),w=y.getZ(T),G=Math.atan2(C,w),F=Math.pow(Math.max(0,U)/.3,2),P=F*(.01*Math.cos(3*G+.65)+.007*Math.sin(5*G)),R=C*(1+P),O=U+F*(.0045*Math.sin(G*3)+.0025*Math.cos(G*5)),J=w*(1+P),V=Math.exp(-Math.pow(G-2.4,2)/.09)*F*.018;if(O-=V,b){let E=Math.hypot(C,w);T%11>=2&&T%11<=5&&(R+=.004*Math.cos(16*G)*Math.sin(G),J+=.004*Math.cos(16*G)*Math.cos(G));let X=Math.exp(-((G-.62)**2/.025+(U-.095)**2/.0012))*(E>.28?1:0);R-=Math.sin(G)*X*.014,J-=Math.cos(G)*X*.014}y.setXYZ(T,R,O,J)}x.geometry.computeVertexNormals(),Ne(x,.08)}h(Ie(r,[[.001,0],[.264,0],[.282,.009],[.293,.035],[.373,.265],[.389,.285],[.367,.28],[.352,.251],[.275,.047],[.26,.027],[.001,.026]],l,48),!0),h(Ie(s,[[.369,.27],[.391,.265],[.412,.277],[.412,.301],[.394,.31],[.372,.306],[.364,.288],[.368,.276]],c,48),!1);for(let x of[.252,.165]){let b=ve(r,x,.0055,c,0,.003,0,48,8);b.rotation.x=Math.PI/2}for(let x=0;x<8;x++){let b=x*Ct/8;zt(r,[.03*Math.sin(b),.002,.03*Math.cos(b)],[.25*Math.sin(b),.002,.25*Math.cos(b)],.004,c,6)}vt(r,.022,.024,.005,c,0,.002,0,16);let u=[];for(let x=0;x<4;x++){let b=he(a,"dust"+x,0,.027),y=Dt("#bdac8e",{transparent:!0,depthWrite:!1});for(let[T,C,U,w]of[[0,0,0,.095],[.04,.02,.02,.065],[-.035,.015,-.02,.06]])ee(b,w,w*.58,w*.8,y,T,C,U,10,6);u.push([b,y])}r.updateMatrixWorld(!0);let d=[];r.traverse(x=>{if(!x.isMesh)return;let b=x.geometry.attributes.position;for(let y=0;y<b.count;y++)d.push(new N().fromBufferAttribute(b,y).applyMatrix4(x.matrixWorld))});let m=Math.min(...d.map(x=>x.y)),g=new N(0,1,0),p=new N(0,0,1),v=new Ze,f=new Ze,_=new N;return n(2.5,(x,b)=>{let y=yt(b,.19,.8),T=1.2*Wt(yt(b,.07,.23))*(1-y)-.07*ue(yt(b,0,.07)),C=Ct*5*Ss(y);v.setFromAxisAngle(g,C),f.setFromAxisAngle(p,T),r.quaternion.copy(v).multiply(f).multiply(v.invert());let U=.1*ue(yt(b,.8,.832));if(r.scale.set(1+U/2,1-U,1+U/2),T||U){_.copy(g).applyQuaternion(v.copy(r.quaternion).invert()).multiply(r.scale);let w=1/0;for(let G of d)w=Math.min(w,_.dot(G));r.position.y=m-w}u.forEach(([w,G],F)=>{let P=yt(b,.8+F*.008,.925+F*.008);if(w.visible=P>0&&P<1,G.opacity=w.visible?.6*(1-P):0,!w.visible)return;let R=F*Ct/4+.3;w.position.set((.32+.16*P)*Math.sin(R),.027+.06*P,(.32+.16*P)*Math.cos(R)),w.scale.setScalar(.5+P)})})}function ap(i={}){let{stage:t,parts:e,part:n,finish:r}=Ge("crt-tv",i),s=Et("#966443","veneer",{age:.5,fade:.16,flatShading:!0,normalScale:.24});for(let H of[s.map,s.normalMap,s.bumpMap,s.roughnessMap])H.center.set(.5,.5),H.rotation=Math.PI/2,H.repeat.set(3,3);let a=Et("#aa967b","enamel",{metalness:.36,normalScale:.28}),o=Et("#3d3a31","bakelite",{normalScale:.25}),l=Et("#bbb7aa","zinc",{metalness:.7,normalScale:.25}),c=Et("#7d7a72","zinc",{metalness:.62,normalScale:.28}),h=n("cabinet");i.proportions!=="metric"&&(h.scale.y=1.145),Ne(It(h,.7,.53,.478,.016,s,0,.44,-.012,3),.06),It(h,.55,.36,.014,.004,"#6d523c",0,.438,-.255,2);for(let H=0;H<14;H++)Pe(h,.012,.072,.004,"#3e362c",(H-6.5)*.029,.531,-.263);for(let H of[-.035,.035])vt(h,.005,.005,.008,l,H,.31,-.264,8).rotation.x=Math.PI/2;vt(h,.012,.012,.014,o,-.16,.3,-.264,10).rotation.x=Math.PI/2;let u=n("internals",h,0,.44,-.02),d=vt(u,.045,.165,.22,Dt("#3b3e42",{roughness:.45}),-.077,0,-.06,24);d.rotation.x=Math.PI/2;let m=vt(u,.055,.065,.065,Dt("#9e542a",{metalness:.45,roughness:.38}),-.077,0,-.15,20);m.rotation.x=Math.PI/2,It(u,.38,.012,.22,.003,Dt("#346b46",{roughness:.55}),.02,-.14,-.04,1);for(let[H,Y,j]of[[.12,-.08,.06],[.06,-.02,.045],[.16,.02,.055]])vt(u,.016,.016,j,l,H,-.14+j/2,Y,12);vt(u,.045,.022,.03,Dt("#262420",{roughness:.85}),.246,-.11,.2,18).rotation.x=Math.PI/2;let g=e.legs=[];for(let H of[-1,1])for(let Y of[-1,1]){let j=he(h,"leg"+g.length,H*.256,.191,Y*.17);zt(j,[0,0,0],[H*.038,-.172,Y*.027],.034,s,14,.021),zt(j,[H*.033,-.152,Y*.023],[H*.04,-.19,Y*.029],.024,o,14,.021),g.push(j)}let p=n("screen",h,-.077,.445,.247);It(h,.516,.442,.024,.008,a,-.077,.445,.232,2),It(h,.472,.396,.02,.008,Dt("#786954",{roughness:.52}),-.077,.445,.236,2);let v=[],f=[],_=[[.257,.222,.002],[.244,.208,.014],[.232,.192,.021],[.226,.186,.024]],x=48;for(let H=0;H<_.length;H++){let[Y,j,W]=_[H];for(let L=0;L<x;L++){let K=L*Ct/x,et=Math.cos(K),S=Math.sin(K);if(v.push(Y*Math.sign(et)*Math.pow(Math.abs(et),.31),j*Math.sign(S)*Math.pow(Math.abs(S),.31),W),H){let A=(H-1)*x+L,k=(H-1)*x+(L+1)%x;f.push(A,k,k+x,A,k+x,A+x)}}}let b=new ie;b.setAttribute("position",new Tt(v,3)),b.setIndex(f),b.computeVertexNormals(),ge(p,b,Dt("#93836b",{side:se,metalness:.18,roughness:.52}),0,0,-.01);let y=ze(()=>{},64);y.magFilter=on,y.minFilter=Ye,y.wrapT=Qe;let T=y.image.getContext("2d"),C=T.createImageData(64,64),U="",w=new Se({color:"#cbfff0",map:y,emissive:"#7cdcd0",emissiveMap:y,emissiveIntensity:.52,roughness:.12,metalness:.05,clearcoat:1,clearcoatRoughness:.06,ior:1.52,envMapIntensity:1.6}),G=[],F=[],P=[],R=48;for(let H=0;H<6;H++){let Y=[.001,.32,.58,.78,.92,1][H];for(let j=0;j<R;j++){let W=Ct*j/R,L=Math.cos(W),K=Math.sin(W),et=Math.sign(L)*Math.pow(Math.abs(L),.4)*Y,S=Math.sign(K)*Math.pow(Math.abs(K),.4)*Y;if(G.push(et*.231,S*.19,.01+.032*(1-Y*Y)),F.push((et+1)/2,(S+1)/2),H){let A=(H-1)*R+j,k=(H-1)*R+(j+1)%R;P.push(A,A+R,k+R,A,k+R,k)}}}let O=new ie;O.setAttribute("position",new Tt(G,3)),O.setAttribute("uv",new Tt(F,2)),O.setIndex(P),O.computeVertexNormals(),ge(p,O,w),It(h,.118,.436,.022,.005,a,.245,.446,.232,2);let J=[];for(let[H,Y]of[["A",.596],["B",.503]]){let j=n("dial"+H,h,.246,Y,.247);vt(j,.041,.044,.022,o,0,0,0,24).rotation.x=Math.PI/2,vt(j,.035,.037,.02,"#bdb096",0,0,.015,24).rotation.x=Math.PI/2,It(j,.013,.054,.014,.003,"#7a6b5b",0,0,.028,2).rotation.z=-.55,J.push(j)}for(let H of[.596,.503])for(let Y=0;Y<11;Y++){let j=(Y/10*1.55-.775)*Math.PI,W=Pe(h,.0025,.0075,.002,"#4e4334",.246+.046*Math.sin(j),H+.046*Math.cos(j),.245);W.rotation.z=-j}let V=n("buttons",h,.244,.421,.249);It(V,.094,.025,.008,.002,o,0,0,-.004,1);for(let H=0;H<4;H++)It(V,.017,.019,.015,.003,"#dfd3b8",(H-1.5)*.022,0,.002,2);It(h,.098,.124,.01,.003,o,.246,.332,.249,2);for(let H=0;H<9;H++)Pe(h,.094,.0042,.014,"#8c7f69",.246,.276+H*.014,.255);for(let H=0;H<4;H++){let Y=H%2?.294:.197,j=H<2?.642:.454;vt(h,.0045,.0045,.006,l,Y,j,.246,10).rotation.x=Math.PI/2}let E=vt(h,.048,.068,.034,c,0,.718,-.015,4);E.rotation.y=Math.PI/4,E.scale.set(1.45,1,1),It(h,.128,.01,.092,.003,c,0,.704,-.015,2);for(let H of[-.052,.052])for(let Y of[-.034,.034])vt(h,.004,.004,.008,o,H,.711,Y-.015,8);let X=[];for(let[H,Y]of[["L",-1],["R",1]]){let j=n("antenna"+H,h,Y*.032,.732,-.014),W=he(j,"middle",Y*.052,.082,-.01),L=he(W,"tip",Y*.04,.064,-.008);zt(j,[0,0,0],[Y*.052,.082,-.01],.01,l,12,.008),zt(W,[0,0,0],[Y*.04,.064,-.008],.0065,l,12,.0052),zt(L,[0,0,0],[Y*.032,.052,-.006],.004,l,10,.0032),ee(L,.014,.014,.014,l,Y*.032,.052,-.006,10,6),X.push([j,W,L])}let nt=[];h.updateMatrixWorld(!0);for(let H of g){let Y=H.children[1],j=Y.geometry.attributes.position;for(let W=0;W<j.count;W++)nt.push(new N().fromBufferAttribute(j,W).applyMatrix4(Y.matrixWorld))}let Q=Math.min(...nt.map(H=>H.y));return r(2,(H,Y)=>{let W=.1*ue(yt(Y,.12,.49))-.03*ue(yt(Y,.49,.65))+.01*ue(yt(Y,.65,.77))-.008*ue(yt(Y,0,.12)),L=Math.sin(W),K=Math.cos(W),et=W>=0?-.294:.294;h.rotation.z=W,h.position.x=et*(1-K)+Q*L,h.position.y=Q-Math.min(...nt.map(M=>M.y*K+M.x*L)),X.forEach((M,I)=>M.forEach((q,Z)=>{let st=yt(Y,.13+Z*.04,.79+Z*.04);q.rotation.z=(I?1:-1)*[.1,.18,.28][Z]*Math.sin(5*Math.PI*st)*Math.exp(-3*st)*(1-Wt(st))})),J[0].rotation.z=.487*De(yt(Y,.515,.535))*(1-Wt(yt(Y,.75,.92)));let S=Y>=.52&&Y<.72,A=Y>=.49&&Y<.52;w.color.set(S?"#ffffff":"#cbfff0"),w.emissive.set(S?"#ffffff":"#7cdcd0"),y.offset.y=Y>=.12&&Y<.49?2*yt(Y,.12,.49):0;let k=Math.floor((H+(Y?Y*2:0))*12),z=S?"bars":A?"flash":"n"+k;if(z!==U){if(U=z,A)T.fillStyle="#f8fff3",T.fillRect(0,0,64,64);else if(S)["#bfbfbf","#bfbf00","#00bfbf","#00bf00","#bf00bf","#bf0000","#0000bf"].forEach((M,I)=>{T.fillStyle=M,T.fillRect(I*64/7,0,10,64)});else{let M=(k+1)*97321;for(let I=0;I<4096;I++){M=Math.imul(M,1664525)+1013904223>>>0;let q=(M>>>24)/255,Z=I%64,st=Math.floor(I/64),lt=1-.28*((Z/32-1)**2+(st/32-1)**2),it=(.92+.08*Math.sin((st+k*(Y?9:1))*.22))*lt;C.data.set([(20+q*62)*it,(108+q*122)*it,(102+q*114)*it,255],I*4)}T.putImageData(C,0,0)}y.needsUpdate=!0}})}function op(i={}){let{stage:t,part:e,finish:n}=Ge("rice-cooker",i),r=e("body"),s="#e2cc98",a=Et(s,"bakelite",{age:.4,fade:.18,flatShading:!0,normalScale:.2}),o=Et("#7d744b","bakelite",{normalScale:.22}),l=Et("#a49b89","zinc",{metalness:.58,normalScale:.28}),c=Et("#936444","iron",{metalness:.3,normalScale:.45});i.proportions!=="metric"&&(r.scale.y=1.18);for(let E of[-.09,.09])for(let X of[-.07,.07])vt(r,.02,.015,.022,o,E,.011,X,14);Ne(Ie(r,[[.001,.018],[.131,.018],[.149,.03],[.155,.052],[.156,.177],[.15,.19],[.142,.194]],a,18),.05);let h=ze((E,X)=>{E.fillStyle="#8d887a",E.fillRect(0,0,X,X),E.strokeStyle="rgba(235,230,215,.48)",E.lineWidth=3;for(let nt of[X*.28,X*.46,X*.64])E.beginPath(),E.moveTo(X*.18,nt),E.lineTo(X*.36,nt),E.stroke(),E.beginPath(),E.moveTo(X*.68,nt),E.lineTo(X*.86,nt),E.stroke()},256),u=Dt("#ffffff",{map:h,metalness:.46,roughness:.44,side:se});Ie(r,[[.143,.193],[.138,.19],[.129,.169],[.116,.057],[.089,.043],[.001,.043]],u,40);let d=ze((E,X)=>{E.fillStyle="#f6f3e8",E.fillRect(0,0,X,X);for(let nt=0;nt<2200;nt++){let Q=nt*173%509/509*X,H=nt*311%509/509*X,Y=nt%12*Ct/12;E.save(),E.translate(Q,H),E.rotate(Y),E.fillStyle=nt%3?"rgba(255,255,252,.85)":"rgba(222,216,198,.62)",E.beginPath(),E.ellipse(0,0,5.2,2.5,0,0,Ct),E.fill(),E.restore()}},512),m=new Se({map:d,bumpMap:d,bumpScale:.0028,roughness:.28,clearcoat:.55,clearcoatRoughness:.2}),g=e("riceMound",r,0,.124,0),p=ee(g,.252,.11,.252,m,0,0,0,28,14),v=p.geometry.attributes.position;for(let E=0;E<v.count;E++){let X=v.getX(E),nt=v.getY(E),Q=v.getZ(E);nt>0&&v.setY(E,nt+.004*Math.sin(X*55)*Math.cos(Q*55))}p.geometry.computeVertexNormals();let f=e("flowerBand",r),_=ze((E,X)=>{let nt=X,Q=X;E.fillStyle=s,E.fillRect(0,0,nt,Q),E.fillStyle="#78794e",E.fillRect(0,Q*.07,nt,Q*.028),E.fillRect(0,Q*.9,nt,Q*.028),E.strokeStyle="#828152",E.lineWidth=7,E.beginPath(),E.moveTo(0,Q*.62),E.bezierCurveTo(nt*.28,Q*.74,nt*.54,Q*.48,nt,Q*.62),E.stroke();let H=.1*r.scale.y*4/(Ct*.1572),Y=(j,W,L,K)=>{E.save(),E.translate(j,W),E.scale(H,1),E.fillStyle="#7d804c",E.beginPath(),E.ellipse(L*.95*K,L*.42,L*.24,L*.54,-.75*K,0,Ct),E.fill(),E.beginPath(),E.ellipse(-L*.88*K,L*.3,L*.2,L*.46,.65*K,0,Ct),E.fill(),E.fillStyle="#e0651c";for(let et=0;et<5;et++)E.save(),E.rotate(et*Ct/5),E.beginPath(),E.ellipse(0,-L*.5,L*.34,L*.43,0,0,Ct),E.fill(),E.restore();E.fillStyle="#dfd1a7",E.beginPath(),E.arc(0,0,L*.2,0,Ct),E.fill(),E.restore()};Y(nt*.19,Q*.5,Q*.36,1),Y(nt*.55,Q*.55,Q*.3,-1),Y(nt*.83,Q*.49,Q*.22,1)},1024);_.wrapS=Qe,_.repeat.x=4,_.offset.x=.12,Ie(f,[[.1566,.066],[.1572,.166]],Et(Dt("#ffffff",{map:_}),"bakelite",{age:.4,fade:.18,flatShading:!0,normalScale:.2}),18);let x=e("lid",r,0,.188,-.144);Ie(x,[[.001,-.004],[.153,-.004],[.158,.004],[.154,.016],[.142,.035],[.108,.051],[.046,.058],[.001,.059]],a,18,0,0,.144),Ie(x,[[.152,-.008],[.158,-.006],[.159,.003],[.154,.009]],l,18,0,0,.144);let b=Dt("#bcb7aa",{metalness:.7,roughness:.28});vt(x,.13,.13,.005,b,0,-.004,.144,36),vt(x,.014,.014,.008,b,0,-.007,.144,12),ge(x,new oi(.134,.0055,8,36),Dt("#3a3832",{roughness:.68}),0,-.005,.144).rotation.x=Math.PI/2,It(x,.038,.018,.018,.003,l,0,-.002,0,2),vt(r,.012,.012,.048,l,0,.188,-.152,12).rotation.z=Math.PI/2,It(x,.036,.024,.014,.003,o,0,.006,.297,2);let y=e("handle",r,0,.168,0),T=new Ji,C=(E,X)=>new N(E,X,0),U=[C(-.188,0),C(-.153,.197),C(.153,.197),C(.188,0)],w=U[0];for(let E=1;E<=2;E++){let X=U[E],nt=X.clone().addScaledVector(U[E-1].clone().sub(X).normalize(),.012),Q=X.clone().addScaledVector(U[E+1].clone().sub(X).normalize(),.012);T.add(new Ci(w,nt)),T.add(new fr(nt,X,Q)),w=Q}T.add(new Ci(w,U[3])),ge(y,new Fn(T,48,.012,10,!1),o);let G=Et("#885a3e","veneer",{age:.35,normalScale:.18});vt(y,.017,.017,.148,G,0,.197,0,16).rotation.z=Math.PI/2;for(let E of[-1,1])It(r,.05,.06,.012,.003,l,E*.159,.159,0,2).rotation.y=Math.PI/2,vt(y,.014,.014,.032,o,E*.176,0,0,16).rotation.z=Math.PI/2;let F=e("vent",x,.055,.05,.12);vt(F,.026,.028,.007,c,0,.002,0,20),vt(F,.02,.022,.025,l,0,.014,0,20);for(let E=0;E<8;E++){let X=E*Ct/8,nt=Pe(F,.0038,.014,.003,"#3e3b32",.0205*Math.sin(X),.014,.0205*Math.cos(X));nt.rotation.y=X}let P=e("button",r,0,.056,.153);It(P,.08,.085,.016,.006,o,0,0,0,2),It(P,.04,.018,.018,.004,"#e6d7ae",0,-.014,.01,2);let R=e("lamp",P,0,.014,.01),O=new Se({color:"#fa8f3b",emissive:"#f47418",emissiveIntensity:.75,roughness:.18,clearcoat:.55});It(R,.026,.012,.006,.002,O,0,0,0,2);let J=e("steam",F),V=[];for(let E=0;E<10;E++){let X=he(J,"wisp"+E),nt=Dt("#fff5dc",{transparent:!0,depthWrite:!1});ee(X,.031,.042,.03,nt,0,0,0,10,6),V.push([X,nt])}return n(2,(E,X,nt)=>{let Q=Wt(yt(X,.05,.16))*(1-Wt(yt(X,.46,.5)));x.position.y=.188+.004*Q*Math.abs(en(X,22));let H=De(yt(X,.53,.6)),Y=yt(X,.6,.82);x.rotation.x=-.52*H*Math.max(0,di(Y,1.3,4))*(1-Wt(Y));let j=yt(X,.82,.95);y.rotation.x=.12*Q*en(X,16)-.5*Wt(yt(X,.5,.55))*di(j,3,5)*(1-Wt(j)),O.emissiveIntensity=.75+.34*Q*en(X*2,2),V.forEach(([W,L],K)=>{let et=nt&&X>=.46&&X<.9,S=et?yt(X,.46+K*.009,.8+K*.009):(E*.45+K/3)%1,A=1-Wt(yt(X,.36,.46))+Wt(yt(X,.9,.95));if(W.visible=S>0&&S<1&&(et||K<3&&A>0),L.opacity=W.visible?(et?.45:.23*A)*Math.sin(Math.PI*S)*(1-.5*S):0,!W.visible)return;let k=(1+.3*Math.sin(K*2.4))*(et?1:.48);W.position.set(.03*S*Math.sin(S*7+K),.027+S*(et?.23:.082),.03*S*Math.cos(S*5+K)),W.scale.setScalar(k*(.6+1.6*S))})})}function lp(i={}){let{stage:t,parts:e,part:n,finish:r}=Ge("stand-fan",i),s=Et("#8dbda2","enamel",{age:.48,fade:.18,flatShading:!0,metalness:.3,normalScale:.26}),a=Et("#e2d6b3","bakelite",{normalScale:.22}),o=Et("#b6b0a3","zinc",{metalness:.65,normalScale:.28}),l=Et("#4d4941","rubber",{normalScale:.35}),c=Et("#8c6b43","iron",{metalness:.48,normalScale:.3}),h=i.proportions!=="metric",u=n("base");Ne(Ie(u,[[.001,.008],[.17,.008],[.19,.018],[.194,.034],[.186,.058],[.15,.08],[.052,.094],[.001,.095]],s,18),.07),Ie(u,[[.172,.006],[.188,.014],[.191,.021]],l,18),vt(u,.155,.155,.006,Dt("#36332d",{metalness:.55,roughness:.6}),0,.005,0,32),vt(u,.016,.016,.01,o,0,.003,0,6);for(let R of[.7,2.4,4,5.5])vt(u,.018,.016,.01,l,.152*Math.cos(R),.005,.152*Math.sin(R),10);let d=e.keys=[],m=It(u,.17,.026,.064,.003,"#6d7e70",0,.073,.107,2);m.rotation.x=.26;for(let R=0;R<4;R++){let O=he(u,"key"+R,(R-1.5)*.04,.088,.107);It(O,.034,.016,.05,.003,R===0?"#d5c59c":a,0,0,0,2),O.rotation.x=.26,d.push(O)}if(h)for(let R of u.children)R.isMesh?(R.scale.x*=1.22,R.scale.z*=1.22,R.scale.y*=1.18,R.position.y*=1.18):(R.position.x*=1.18,R.position.z*=1.18,R.position.y*=1.18);let g=n("pole",u,0,h?.104:.088,-.036);vt(g,.038,.054,.058,s,0,.028,0,28),vt(g,.031,.035,.235,a,0,.158,0,28),vt(g,.039,.04,.048,s,0,.268,0,24),ve(g,.039,.0035,s,0,.29,0,24,8).rotation.x=Math.PI/2,ve(g,.04,.0035,s,0,.246,0,24,8).rotation.x=Math.PI/2;let p=h?.472:.8,v=.28,f=p+.018,_=f-v;vt(g,h?.023:.02,h?.025:.021,_,o,0,v+_/2,0,24);let x=n("head",g,0,p,0);h&&x.scale.setScalar(1.4);let b=n("tilt",x,0,.09,0),y=n("motor",b),T=Ie(y,[[.001,-.1],[.064,-.1],[.073,-.092],[.073,-.002],[.066,.025],[.044,.042],[.001,.044]],s,18);T.rotation.x=Math.PI/2,vt(y,.038,.038,.04,Dt("#93542d",{metalness:.45,roughness:.45}),0,0,-.058,18).rotation.x=Math.PI/2,vt(y,.008,.008,.042,o,0,0,.048,12).rotation.x=Math.PI/2,vt(y,.02,.02,.012,Dt("#b4995f",{metalness:.6}),0,0,.04,16).rotation.x=Math.PI/2,vt(y,.011,.011,.012,o,0,.066,-.06,14),vt(y,.018,.014,.024,a,0,.08,-.06,16);for(let R=0;R<6;R++){let O=R*Ct/6;Pe(y,.0028,.02,.0028,a,.0155*Math.sin(O),.08,-.06+.0155*Math.cos(O)).rotation.y=O}for(let R=0;R<8;R++){let O=(R-3.5)*.32,J=Pe(y,.0045,.018,.0025,"#485749",.056*Math.sin(O),.056*Math.cos(O),.016);J.rotation.z=-O,J.rotateX(-.38)}for(let R=0;R<10;R++){let O=R*Ct/10,J=Pe(y,.0042,.018,.002,"#485749",.052*Math.sin(O),.052*Math.cos(O),-.101);J.rotation.z=-O,J.rotateX(.4)}let C=n("blades",b,0,0,.058),U=new Se({color:"#e3d5a4",transparent:!0,opacity:.72,roughness:.2,clearcoat:.52,clearcoatRoughness:.16,side:se,depthWrite:!1});for(let R=0;R<3;R++){let O=he(C,"blade"+R);O.rotation.z=R*Ct/3;let J=new ln;J.moveTo(.011,.016),J.bezierCurveTo(.022,.078,.066,.168,.01,.176),J.bezierCurveTo(-.05,.188,-.108,.138,-.098,.104),J.bezierCurveTo(-.082,.068,-.028,.062,-.012,.014),J.closePath();let V=new mn(J,{depth:.0035,bevelEnabled:!0,bevelThickness:.001,bevelSize:.001,bevelSegments:2,curveSegments:14});ge(O,V,U).rotation.y=.22}let w=Dt("#e3d5a4",{transparent:!0,opacity:.25,depthWrite:!1,side:se});ge(b,new qi(.183,32),w,0,0,.086);let G=n("guard",b,0,0,.066);for(let[R,O]of[[.198,0],[.17,.042],[.102,.06],[.184,-.028]])ve(G,R,.0023,o,0,0,O,48,8);for(let R=0;R<14;R++){let O=R*Ct/14,J=(V,E)=>[V*Math.sin(O),V*Math.cos(O),E];for(let[V,E,X,nt]of[[.05,.064,.17,.042],[.17,.042,.198,0],[.198,0,.184,-.028],[.184,-.028,.058,-.046]])zt(G,J(V,E),J(X,nt),.0028,o,6)}Ie(G,[[.001,.074],[.038,.073],[.044,.067],[.042,.055],[.001,.053]],s,36).rotation.x=Math.PI/2,ve(G,.041,.0021,o,0,0,.071,32,8);for(let R of[0,Math.PI/2,Math.PI,1.5*Math.PI]){let O=It(G,.0085,.013,.014,.0018,o,.198*Math.sin(R),.198*Math.cos(R),-.001,1);O.rotation.z=-R,vt(G,.0032,.0032,.004,a,.201*Math.sin(R),.201*Math.cos(R),.004,8).rotation.x=Math.PI/2}let F=he(x,"tiltBracket");vt(F,.028,.03,.04,a,0,.002,0,20),ve(F,.029,.003,o,0,-.016,0,20,8).rotation.x=Math.PI/2;for(let R of[-1,1]){_e(F,[[0,.01,0],[R*.044,.014,0],[R*.08,.038,0],[R*.092,.09,0]],.009,a,16,10);let O=vt(y,.017,.017,.038,a,R*.08,0,0,16);O.rotation.z=Math.PI/2;let J=vt(y,.011,.011,.012,c,R*.1,0,0,12);J.rotation.z=Math.PI/2}let P=d[2].position.y;return b.rotation.x=-.14,r(2,(R,O,J)=>{let V=De(yt(O,.18,.3))*(1-Wt(yt(O,.76,.95)));d[2].position.y=P-.009*Wt(yt(O,.1,.18))*(1-Wt(yt(O,.74,.85)));let E=ue(yt(O,.3,.48)),X=ue(yt(O,.48,.62)),nt=.08*(ue(yt(O,.48,.52))+ue(yt(O,.62,.66)));u.position.set(0,.05*E+.025*X,-.02*V),u.scale.set(1+nt/2,1-nt,1+nt/2),x.rotation.y=J?0:.611*en(R,.117),b.rotation.x=-.14+.19*E+.1*X;let Q=Wt(yt(O,.18,.88));C.rotation.z=J?O>=.88?0:-Ct*7*Q:-Ct*4*R,U.opacity=.72-.37*V,w.opacity=.25+.2*V})}var Li={cream:14207400,creamLight:14997172,grey:10133667,greyDark:7304567,blue:5219289,blueDark:3834548,wear:14270322,recess:3485478},zh=["#fbf9f2","#f6f2e6","#f1ecdc","#fdfcf8","#e9dfc4"],gn=.4,Le=.32,oe={foot:.04,bandB:.055,lowerTop:.2,bandM:.218,upperTop:.56,rimTop:.578},cp=.12;function n0(i){return()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var zn={out:i=>1-(1-i)**3,inOut:i=>i<.5?4*i**3:1-(-2*i+2)**3/2,back:i=>1+(2.2+1)*(i-1)**3+2.2*(i-1)**2},i0=i=>Math.min(1,Math.max(0,i)),un=(i,t,e)=>i0((i-t)/(e-t));function r0(i=.0055,t=.0024,e=.0026){let n=new ie,r=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],s=[],a=[];for(let[o,l,c]of r){s.push(o*i,l*t,c*e);let h=new N(o/i,l/t,c/e).normalize();a.push(h.x,h.y,h.z)}return n.setAttribute("position",new Tt(s,3)),n.setAttribute("normal",new Tt(a,3)),n.setIndex([0,2,4,0,4,3,0,3,5,0,5,2,1,4,2,1,3,4,1,5,3,1,2,5]),n}function hp(i={}){let t=n0(i.seed??7),e=[],n=(D,$={})=>{let rt=new tn({color:D,flatShading:!0,roughness:.82,...$});return e.push(rt),rt},r={cream:n(Li.cream,{vertexColors:!0}),lid:n(Li.creamLight,{vertexColors:!0}),grey:n(Li.grey,{metalness:.45,roughness:.5}),greyDark:n(Li.greyDark,{metalness:.4,roughness:.6}),blue:n(Li.blue,{roughness:.55}),blueDark:n(Li.blueDark,{roughness:.7}),wear:n(Li.wear,{roughness:.7}),recess:n(Li.recess,{roughness:1}),grain:new tn({color:16777215,roughness:.45,metalness:0,emissive:2761752,emissiveIntensity:.25})};e.push(r.grain);let s=D=>(e.push(D),D),a=(D,$=.05)=>{let rt=D.attributes.position,pt=rt.count,gt=new Float32Array(pt*3),ot=!D.index,_t=new N,wt=new N,Pt=new N,Rt=new N;for(let xt=0;xt<pt;xt++){let Xt=1-t()*$;gt.set([Xt,Xt,Xt*.985],xt*3)}if(ot){for(let xt=0;xt<pt;xt+=3)if(_t.fromBufferAttribute(rt,xt),wt.fromBufferAttribute(rt,xt+1),Pt.fromBufferAttribute(rt,xt+2),Rt.subVectors(Pt,wt).cross(_t.clone().sub(wt)).normalize(),Math.abs(Rt.x)>.3&&Math.abs(Rt.z)>.3)for(let Xt=0;Xt<3;Xt++){let le=.55+t()*.45;gt.set([1.02*le+(1-le),.95*le+(1-le)*.98,.66*le+(1-le)*.96],(xt+Xt)*3)}}return D.setAttribute("color",new an(gt,3)),D},o=(D,$,rt,pt,gt=0,ot=0,_t=0,wt)=>{let Pt=s(new An(D,$,rt));pt.vertexColors&&a(Pt);let Rt=new Gt(Pt,pt);return Rt.position.set(gt,ot,_t),(wt||u).add(Rt),Rt},l=(D,$,rt,pt,gt,ot,_t,wt)=>{let Pt=new ln,Rt=D/2,xt=rt/2;Pt.moveTo(-Rt+pt,-xt),Pt.lineTo(Rt-pt,-xt),Pt.lineTo(Rt,-xt+pt),Pt.lineTo(Rt,xt-pt),Pt.lineTo(Rt-pt,xt),Pt.lineTo(-Rt+pt,xt),Pt.lineTo(-Rt,xt-pt),Pt.lineTo(-Rt,-xt+pt),Pt.closePath();let Xt=s(new mn(Pt,{depth:$,bevelEnabled:!1}));Xt.rotateX(-Math.PI/2),gt.vertexColors&&a(Xt);let le=new Gt(Xt,gt);return le.position.y=ot,le.name=wt||"",(_t||u).add(le),le},c=(D,$,rt,pt,gt=!0)=>{let ot=document.createElement("canvas");ot.width=D,ot.height=$,rt(ot.getContext("2d"),D,$);let _t=new wn(ot);return _t.colorSpace=Ae,gt&&(_t.magFilter=on),pt&&(_t.wrapS=_t.wrapT=Qe),e.push(_t),_t},h=(D,$,rt,pt,gt,ot)=>{D.fillStyle=ot,D.fillRect(0,0,$,rt);for(let _t=0;_t<pt;_t++){let wt=t()*$,Pt=t()*rt,Rt=t()*Math.PI,xt=gt*(.8+t()*.4);D.save(),D.translate(wt,Pt),D.rotate(Rt),D.fillStyle="rgba(80,70,50,.25)",D.beginPath(),D.ellipse(.6,.8,xt,xt*.45,0,0,7),D.fill(),D.fillStyle=zh[Math.floor(t()*zh.length)],D.beginPath(),D.ellipse(0,0,xt,xt*.45,0,0,7),D.fill(),D.fillStyle="rgba(255,255,255,.8)",D.beginPath(),D.ellipse(-xt*.25,-xt*.12,xt*.35,xt*.12,0,0,7),D.fill(),D.restore()}},u=new Ce;u.name="riceDispenser";let d=new Ce;d.name="body",u.add(d);let m={body:d};for(let[D,$]of[[-1,-1],[1,-1],[-1,1],[1,1]])l(.062,oe.foot,.062,.012,r.cream,0,d).position.set(D*(gn/2-.05),0,$*(Le/2-.05));l(gn+.012,oe.bandB-oe.foot,Le+.012,.02,r.grey,oe.foot,d,"bandBottom"),l(gn,oe.lowerTop-oe.bandB,Le,.018,r.cream,oe.bandB,d,"lowerShell"),l(gn+.012,oe.bandM-oe.lowerTop,Le+.012,.02,r.grey,oe.lowerTop,d,"bandMiddle"),l(gn,oe.upperTop-oe.bandM,Le,.018,r.cream,oe.bandM,d,"upperShell"),l(gn+.016,oe.rimTop-oe.upperTop,Le+.016,.022,r.grey,oe.upperTop,d,"rimTop");let g=s(new Yn(.0045,.0045,.004,6));g.rotateX(Math.PI/2);for(let[D,$]of[[(oe.bandB+oe.foot)/2,.03],[(oe.lowerTop+oe.bandM)/2,.03],[(oe.upperTop+oe.rimTop)/2,.034]])for(let rt of[-1,1]){let pt=new Gt(g,r.greyDark);pt.position.set(rt*(gn/2-$),D,Le/2+.008),d.add(pt)}o(.31,.118,.004,r.recess,0,oe.bandB+.0725,Le/2+.001,d);let p=new Ce;p.name="spout",p.position.set(0,oe.lowerTop-.006,Le/2-.004),d.add(p),o(.07,.01,.034,r.grey,0,0,0,p),o(.05,.012,.03,r.greyDark,0,-.01,.002,p),o(.036,.003,.022,r.recess,0,-.0165,.004,p);for(let D of[oe.bandB+.012,oe.lowerTop-.014,oe.bandM+.014,oe.upperTop-.016])for(let $ of[-1,1]){let rt=o(.014+t()*.01,.008+t()*.008,.002,r.wear,$*(gn/2-.024-t()*.01),D,Le/2+.0012,d);rt.rotation.z=(t()-.5)*.8}o(gn-.05,.002,Le-.05,r.recess,0,oe.rimTop+.001,0,d);let v=c(128,128,(D,$,rt)=>h(D,$,rt,260,4.2,"#e6dfcb"),!0,!1);v.repeat.set(2.4,2);let f=new Gt(s(new Je(gn-.07,Le-.07)),n(16777215,{map:v,flatShading:!1}));f.rotation.x=-Math.PI/2,f.position.y=oe.rimTop+.0025,d.add(f);let _=0,x=c(512,64,(D,$,rt)=>{D.clearRect(0,0,$,rt),D.fillStyle="#4fa3d9",D.fillRect(0,6,$,4),D.fillRect(0,rt-10,$,4);let pt=(_+gn/2)/gn*$;for(let gt=0,ot=26;ot<$;gt++,ot+=64){if(Math.abs(ot-pt)<40)continue;let _t=gt%2?9:13,wt=rt/2;D.fillStyle="#4fa3d9";for(let Pt=0;Pt<5;Pt++){let Rt=Pt/5*Math.PI*2-Math.PI/2;D.beginPath(),D.arc(ot+Math.cos(Rt)*_t*.8,wt+Math.sin(Rt)*_t*.8,_t*.55,0,7),D.fill()}D.fillStyle="#d8c9a8",D.beginPath(),D.arc(ot,wt,_t*.32,0,7),D.fill(),D.fillStyle="#6fb6e2",D.beginPath(),D.ellipse(ot+30,wt+6,8,3.5,-.5,0,7),D.fill()}},!1,!1),b=n(16777215,{map:x,transparent:!0,flatShading:!1,roughness:.8}),y=.3,T=.06,C=new Gt(s(new Je(gn-.036,T)),b);C.position.set(0,y,Le/2+.0015),d.add(C);for(let D of[-1,1]){let $=new Gt(s(new Je(Le-.036,T)),b);$.position.set(D*(gn/2+.0015),y,0),$.rotation.y=D*Math.PI/2,d.add($)}let U=.15,w=.03,G=.74,F=c(32,128,(D,$,rt)=>h(D,$,rt,150,4,"#d9d1bb"),!0,!1),P=new Ce;P.name="window",P.position.set(_,.335,Le/2),d.add(P);let R=new Gt(s(new Je(w,U)),n(4934212,{flatShading:!1,roughness:.3}));R.position.z=.0015,P.add(R);let O=new Gt(s(new Je(w,U)),n(16777215,{map:F,flatShading:!1}));O.position.z=.002,P.add(O);let J=new Gt(s(new Je(.008,U*.9)),new Ri({color:16777215,transparent:!0,opacity:.22}));e.push(J.material),J.position.set(-.007,0,.0028),P.add(J);for(let[D,$,rt,pt]of[[.044,.008,0,.079],[.044,.008,0,-.079],[.007,.166,.0185,0],[.007,.166,-.0185,0]])o(D,$,.008,r.grey,rt,pt,.004,P);let V=D=>{O.scale.y=D,O.position.y=-U/2+U*D/2,F.repeat.set(1,D),F.offset.y=0};m.window=P;let E=new Ce;E.name="lever",E.position.set(0,.538,Le/2),d.add(E),l(.13,.006,.122,.012,r.blueDark,0,E).rotation.x=Math.PI/2,E.children.at(-1).position.set(0,-.049,0);let X=new ln;X.moveTo(0,0),X.lineTo(.042,-.01),X.lineTo(.048,-.028),X.lineTo(.048,-.07),X.lineTo(.028,-.092),X.lineTo(0,-.095),X.closePath();let nt=s(new mn(X,{depth:.1,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,bevelSegments:1}));nt.rotateY(-Math.PI/2),nt.translate(.05,-.002,.008),E.add(new Gt(nt,r.blue)),m.lever=E;let Q=new Ce;Q.name="dial",Q.position.set(gn/2+.002,.43,.02),d.add(Q);let H=new Gt(s(new Yn(.036,.038,.006,12)),r.grey);H.rotation.z=Math.PI/2,Q.add(H);let Y=new Ce;Y.position.x=.006,Q.add(Y);let j=new Gt(s(new Yn(.016,.018,.014,8)),r.blue);j.rotation.z=Math.PI/2,Y.add(j),o(.008,.05,.012,r.blue,.006,0,0,Y);for(let D=0;D<5;D++){let $=-.9+D*.45;o(.002,.006,.003,r.greyDark,.004,Math.cos($)*.03,Math.sin($)*.03,Q)}Y.rotation.x=-.45,m.dial=Q;let W=new Ce;W.name="lid",W.position.set(0,oe.rimTop,-Le/2+.01),d.add(W);let L=l(.37,.024,.29,.02,r.lid,0,W,"lidSlab");L.position.z=Le/2-.01;let K=l(.33,.008,.25,.016,r.lid,.024,W,"lidPanel");K.position.z=Le/2-.01;let et=Le/2-.02;o(.012,.03,.022,r.lid,-.045,.045,et,W),o(.012,.03,.022,r.lid,.045,.045,et,W),o(.104,.014,.024,r.lid,0,.062,et,W),o(.07,.01,.016,r.lid,0,.01,Le/2-.01+.15,W),m.lid=W;let S=new Ce;S.name="drawer",S.position.set(0,oe.bandB+.012,cp),d.add(S);let A=.29,k=.105,z=.27,M=.012,I=Le/2-z/2,q=A-2*M-.004,Z=z-2*M-.004;o(A,M,z,r.cream,0,M/2,I,S),o(A+.012,k+.012,M,r.cream,0,k/2,I+z/2,S),o(A,k,M,r.cream,0,k/2,I-z/2,S),o(M,k,z,r.cream,-A/2,k/2,I,S),o(M,k,z,r.cream,A/2,k/2,I,S);let st=I+z/2+M/2,lt=new Zi([new N(-.065,0,0),new N(-.06,0,.026),new N(-.035,0,.034),new N(.035,0,.034),new N(.06,0,.026),new N(.065,0,0)]),it=new Gt(s(new Fn(lt,10,.009,6,!1)),n(Li.cream,{flatShading:!1,roughness:.75}));it.position.set(0,k/2,st),it.scale.y=1.4,S.add(it);for(let D of[-1,1]){let $=o(.018,.012,.002,r.wear,D*(A/2-.012),k-.004,st+.001,S);$.rotation.z=D*.4}let dt={x:0,z:0},ct=0,ut=(D,$,rt=ct)=>{let pt=.082+.032*rt,gt=.072+.062*rt,ot=.01+.012*rt,_t=(D-dt.x)**2+($-dt.z)**2,wt=Math.min(1,(q/2-Math.abs(D))/.02,(Z/2-Math.abs($))/.02);return ot+gt*Math.exp(-_t/(pt*pt))*(.55+.45*Math.max(0,wt))+.0025*Math.sin(D*140+1.3)*Math.cos($*120)},ht=c(128,128,(D,$,rt)=>h(D,$,rt,320,4.4,"#e9e2cf"),!0,!1);ht.repeat.set(2.2,2);let ft=s(new Je(q,Z,10,10));ft.rotateX(-Math.PI/2);let Lt=new Gt(ft,n(16777215,{map:ht,flatShading:!1,roughness:.7}));Lt.name="riceMound",Lt.position.set(0,M,I),S.add(Lt);let At=ft.attributes.position.array.slice(),Nt=()=>{let D=ft.attributes.position;for(let $=0;$<D.count;$++)D.setY($,ut(At[$*3],At[$*3+2]));D.needsUpdate=!0,ft.computeVertexNormals()};m.drawer=S,m.riceMound=Lt;let Jt=s(r0()),St=zh.map(D=>new Vt(D)),Ot=()=>St[t()<.08?4:Math.floor(t()*4)],Bt=new Oe,ye=60,bt=new Wi(Jt,r.grain,ye);bt.name="surfaceGrains",S.add(bt);let jt=Array.from({length:ye},()=>{let D=Math.sqrt(t())*.11,$=t()*Math.PI*2;return{x:Math.max(-q/2+.01,Math.min(q/2-.01,Math.cos($)*D*1.1)),z:Math.max(-Z/2+.01,Math.min(Z/2-.01,Math.sin($)*D*.9)),yaw:t()*Math.PI*2,tilt:(t()-.5)*.6,s:.8+t()*.45}});jt.forEach((D,$)=>bt.setColorAt($,Ot()));let qt=()=>{for(let D=0;D<ye;D++){let $=jt[D];Bt.position.set($.x,M+ut($.x,$.z)+.0012,I+$.z),Bt.rotation.set($.tilt,$.yaw,$.tilt*.5),Bt.scale.setScalar($.s),Bt.updateMatrix(),bt.setMatrixAt(D,Bt.matrix)}bt.instanceMatrix.needsUpdate=!0},yn=140,nn=new Wi(Jt,r.grain,yn);nn.name="grains",nn.frustumCulled=!1,u.add(nn);for(let D=0;D<yn;D++)nn.setColorAt(D,Ot());let Ve=Array.from({length:yn},()=>({state:0,p:new N,v:new N,rot:new _n,spin:new N,s:1,base:1,lx:0,lz:0,roll:0,die:0})),pe=()=>{Bt.scale.setScalar(0),Bt.updateMatrix();for(let D=0;D<yn;D++)nn.setMatrixAt(D,Bt.matrix),Ve[D].state=0;nn.instanceMatrix.needsUpdate=!0};pe();let fe=0,Gn=()=>{if(fe>=yn)return;let D=Ve[fe++];D.state=1,D.base=.8+t()*.45,D.s=D.base,D.die=2+t()*.5,D.p.set((t()-.5)*.026,oe.lowerTop-.026-t()*.006,Le/2+.002),D.v.set((t()-.5)*.12,-.05-t()*.15,.06+t()*.22),D.rot.set(t()*6,t()*6,t()*6),D.spin.set((t()-.5)*30,(t()-.5)*30,(t()-.5)*30)},tt=D=>{D.lx=D.p.x,D.lz=D.p.z-S.position.z-I},gi=(D,$)=>Math.abs(D)<q/2&&Math.abs($)<Z/2,Ni=new mt,xe=(D,$)=>(Ni.set((ut(D+.004,$)-ut(D-.004,$))/(2*.004),(ut(D,$+.004)-ut(D,$-.004))/(2*.004)),Ni),As=(D,$)=>{let rt=S.position.y+M,pt=S.position.z+I;for(let gt=0;gt<yn;gt++){let ot=Ve[gt];if(ot.state){if(ot.state===1){ot.v.y-=9.8*D,ot.p.addScaledVector(ot.v,D),ot.rot.x+=ot.spin.x*D,ot.rot.y+=ot.spin.y*D,ot.rot.z+=ot.spin.z*D;let _t=ot.p.x,wt=ot.p.z-pt;if(gi(_t,wt)){let Pt=rt+ut(_t,wt)+.0015;if(ot.p.y<Pt){ot.p.y=Pt,tt(ot);let Rt=xe(ot.lx,ot.lz);if(ct>.55&&t()<.38){let xt=Math.hypot(Rt.x,Rt.y)||1;ot.v.set(-Rt.x/xt*(.4+t()*.35),.45+t()*.3,Math.abs(Rt.y/xt)*(.3+t()*.3)+.45+t()*.3),ot.spin.multiplyScalar(1.3)}else-ot.v.y>.45?(ot.v.y*=-.28,ot.v.x=ot.v.x*.5-Rt.x*.15,ot.v.z=ot.v.z*.5-Rt.y*.15,ot.spin.multiplyScalar(.5)):(ot.state=2,ot.roll=.25+t()*.35)}}else ot.p.y<.0021&&(ot.p.y=.0021,-ot.v.y>.35?(ot.v.y*=-.3,ot.v.x*=.55,ot.v.z*=.55,ot.spin.multiplyScalar(.4)):(ot.state=4,ot.rot.set(0,ot.rot.y,(t()-.5)*.3)))}else if(ot.state===2){let _t=xe(ot.lx,ot.lz),wt=Math.min(1,Math.hypot(_t.x,_t.y));ot.lx-=_t.x*.06*D*4,ot.lz-=_t.y*.06*D*4,ot.lx=Math.max(-q/2+.006,Math.min(q/2-.006,ot.lx)),ot.lz=Math.max(-Z/2+.006,Math.min(Z/2-.006,ot.lz)),ot.rot.y+=D*6*wt,ot.rot.x*=.85,ot.rot.z*=.85,ot.roll-=D,(ot.roll<=0||wt<.15)&&(ot.state=3)}(ot.state===2||ot.state===3)&&ot.p.set(ot.lx,rt+ut(ot.lx,ot.lz)+.0015,pt+ot.lz),$>ot.die&&(ot.s=Math.max(0,ot.s-D*3.5)),$>ot.die&&ot.s<=0&&(ot.state=0),Bt.position.copy(ot.p),Bt.rotation.copy(ot.rot),Bt.scale.setScalar(ot.state?ot.s:0),Bt.updateMatrix(),nn.setMatrixAt(gt,Bt.matrix)}}nn.instanceMatrix.needsUpdate=!0},rr=0,xn=-1,_i=null,sr=0,Mn=i.drawerOpen===!1?0:1,Rr=Mn,kn=Mn,He=1,In=null,Ea=.5,Rs=D=>cp*D,Cr=D=>{if(He>=1)return 0;if(He=Math.min(1,He+D/Ea),Mn=Rr+(kn-Rr)*zn.back(He),He>=1){Mn=kn;let $=In;In=null,$&&$()}return kn===0&&He>.55?Math.sin(un(He,.55,1)*Math.PI)*.004:0};function Cs(D){let $=D?1:0;return In&&(In(),In=null),$===kn&&He>=1?Promise.resolve():(Rr=Mn,kn=$,He=0,new Promise(rt=>{In=rt}))}let Pr=2.7,Ps=0;function Ir(){E.rotation.x=Math.sin(rr*2.1)*.012;let D=rr%3.4;W.rotation.x=D<.18?-Math.sin(D/.18*Math.PI)*.05:0,d.position.set(0,Ps,0),d.scale.set(1,1,1),d.rotation.set(0,0,0),S.position.z=Rs(Mn),Y.rotation.x=-.45,V(G+Math.sin(rr*.6)*.004),ct!==0&&(ct=0,Nt(),qt())}function _l(D){let $=D<.22?zn.out(un(D,0,.22)):1-zn.back(un(D,1.7,2.3));E.rotation.x=.35*$,Y.rotation.x=-.45+Math.PI*2*zn.inOut(un(D,.05,.9));let rt=D<.3?Math.sin(un(D,0,.3)*Math.PI)*.035:0,gt=(D>.25&&D<1.5?1:0)*.004*Math.sin(D*95)+(D>1.5&&D<1.9?.003*Math.sin(D*60)*(1-un(D,1.5,1.9)):0);d.position.set(gt,Math.abs(gt)*.5,0),d.scale.set(1+rt*.5,1-rt,1+rt*.5),d.rotation.z=gt*2,V(G-.3*zn.inOut(un(D,.25,1.5))*(1-zn.inOut(un(D,2,2.65))));let ot=Mn+(1-Mn)*zn.back(un(D,0,.3))*(1-zn.inOut(un(D,1.95,2.55)));S.position.z=Rs(ot)+.06*zn.back(un(D,.3,.7))*(1-zn.inOut(un(D,1.95,2.55))),ct=zn.out(un(D,.35,1.45))*(1-zn.inOut(un(D,1.95,2.6))),Nt(),qt();let _t=un(D,1.35,1.95);W.rotation.x=-Math.sin(_t*Math.PI)*.75*(1-_t*.3)-(_t>.85?Math.sin(un(_t,.85,1)*Math.PI)*.06:0)}function vl(D){if(D=Math.min(D,1/20),rr+=D,xn<0&&(Ps=Cr(D)),xn>=0){if(xn+=D,xn>.25&&xn<1.5)for(sr+=D*115;sr>=1;)sr-=1,Gn();_l(xn);let $=2;for(let rt=0;rt<$;rt++)As(D/$,xn);if(xn>=Pr){xn=-1,pe(),Ir();let rt=_i;_i=null,rt&&rt()}}else Ir()}function yl(){if(_i&&(_i(),_i=null),He<1){Mn=kn,He=1;let D=In;In=null,D&&D()}return pe(),fe=0,sr=0,xn=0,new Promise(D=>{_i=D})}function B(){e.forEach(D=>D.dispose()),u.removeFromParent()}Nt(),qt(),Ir();let at=0;return u.traverse(D=>{if(D.isMesh){let $=D.geometry,rt=($.index?$.index.count:$.attributes.position.count)/3;at+=D.isInstancedMesh?rt*D.count:rt}}),{root:u,parts:m,update:vl,playGag:yl,setDrawer:Cs,toggleDrawer:()=>Cs(kn===0),isDrawerOpen:()=>kn===1,dispose:B,triangleCount:Math.round(at)}}function s0(i={}){let t=hp(i),e=[];t.root.traverse(s=>{s.isGroup&&s!==t.root&&e.push([s,s.position.clone()])});let n=!1,r={root:t.root,parts:t.parts,triangles:t.triangleCount,idleEnabled:i.idle!==!1,update(s){for(let[a,o]of e)a.position.copy(o);r.idleEnabled||n?t.update(s):t.update(0)},playGag(){return n=!0,t.playGag().finally(()=>{n=!1})},setDrawer:t.setDrawer,toggleDrawer:t.toggleDrawer,isDrawerOpen:t.isDrawerOpen,dispose(){t.dispose()}};return r}var Gh=[["mompe","\uAF43\uBB34\uB2AC \uBAB8\uBE7C",Qd,14e3,"\uAE30\uB465 1.6 m \xB7 \uBC14\uC9C0 \uC57D 1.3 m","\uD070\uBC14\uB78C\uC774 \uBD88\uBA74 \uB450 \uB2E4\uB9AC\uAC00 \uCE58\uC19F\uACE0 \uC67C\uCABD \uC9D1\uAC8C\uAC00 \uD280\uC5B4 \uC624\uB985\uB2C8\uB2E4.","512px \uB0A0\uC5FC\xB7\uC9C1\uC870 \uB178\uBA40\uB9F5, 28\uAC01 \uACE1\uBA74 \uC2E4\uB8E8\uC5E3, \uAE30\uB465 \uBC27\uC904\xB7\uB3CC\xB7\uD480\uC78E\uACFC \uD568\uAED8 \uB4E4\uB9B4 \uB54C \uBCF4\uC774\uB294 \uD5C8\uB9AC\xB7\uBC1C\uBAA9 \uC548\uAC10 \uD14C\uB450\uB9AC\uC640 \uBB3C\uB9BC \uD648\xB7\uC2A4\uD504\uB9C1\uC774 \uC788\uB294 \uC785\uCCB4 \uBE68\uB798\uC9D1\uAC8C\uB97C \uAD6C\uD604\uD588\uC2B5\uB2C8\uB2E4.",[-2.2,0,-1.25]],["walker-cart","\uD560\uBA38\uB2C8 \uC720\uBAA8\uCC28",tp,18e3,"\uB108\uBE44 0.55 m \xB7 \uB192\uC774 0.85 m","\uC190\uC218\uB808\uAC00 1 m\uB97C \uB0B4\uB2EC\uB9AC\uBA70 \uB69C\uAED1\uACFC \uB300\uD30C\uAC00 \uB4E4\uC369\uC785\uB2C8\uB2E4.","\uCFE0\uC158 \uB4F1\uBC1B\uC774\xB7\uCE90\uC2A4\uD130 \uD3EC\uD06C\xB75\uC2A4\uD3EC\uD06C \uBC14\uD034\uC640 \uD568\uAED8 \uBCF4\uC790\uAE30 \uC18D \uD770 \uBFCC\uB9AC\xB7\uC794\uBFCC\uB9AC\xB7\uD770 \uB300\uAE4C\uC9C0 \uC774\uC5B4\uC9C4 \uD1B5\uB300\uD30C, \uB69C\uAED1\uC774 \uC5F4\uB9B4 \uB54C \uB4DC\uB7EC\uB098\uB294 \uBC14\uAD6C\uB2C8 \uC548\uCABD \uBC30\uCD94\xB7\uBB34\xB7\uC0AC\uACFC\xB7\uBCF4\uB530\uB9AC\uB97C \uCC44\uC6E0\uC2B5\uB2C8\uB2E4.",[-1.52,0,.35]],["kimchi","\uD3EC\uAE30\uAE40\uCE58",ep,28e3,"\uAE38\uC774 \uC57D 0.35 m","\uBC11\uB3D9\uC744 \uCD95\uC73C\uB85C \uD718\uB450\uB974\uBA74 \uBC30\uCDA7\uC78E\uC774 \uBC8C\uC5B4\uC9C0\uACE0 \uACE0\uCDA7\uAC00\uB8E8\uAC00 \uD291\uB2C8\uB2E4.","\uB0B4\uBD80 \uB808\uD37C\uB7F0\uC2A4(kimchi-inside)\uC5D0 \uB9DE\uCD98 4\uB2E8 \uB3D9\uC2EC\uC6D0 \uAD6C\uC870(\uC18D\uB300\xB7\uBC84\uD130\uC610\uB85C\uC6B0 \uC18D\uC2EC \uBD09\uC624\uB9AC\xB7\uB0B4/\uC911/\uAC89\uC78E)\uC640 \uCD08\uC2B9\uB2EC\uD615 \uC591\uB150 \uD328\uB4DC\xB7\uBB34\uCC44\xB7\uCABD\uD30C\xB7\uB9C8\uB298\xB7\uCC38\uAE68 \uC18C\uB97C \uCC44\uC6B0\uACE0, \uC6D0\uC2EC\uB825\xB7\uAC10\uC1E0 \uD0C4\uC131\xB7\uD3EC\uBB3C\uC120 \uB099\uD558 \uBB3C\uB9AC \uB3D9\uC791\uC744 \uC801\uC6A9\uD588\uC2B5\uB2C8\uB2E4.",[.22,0,1.39]],["tiller","\uACBD\uC6B4\uAE30",np,24e3,"\uCC38\uC870\uD615 \uAE38\uC774 \uC57D 2.3 m","\uC2DC\uB3D9\uC744 \uAC78\uBA74 \uB2E4\uC12F \uBC88\uC758 \uB9E4\uC5F0 \uB4A4\uC5D0 \uD070 \uC5F0\uAE30\uAC00 \uD55C \uBC88 \uD130\uC9D1\uB2C8\uB2E4.","V\uC790 \uC250\uBE0C\uB860 \uD0C0\uC774\uC5B4, 6\uC2A4\uD3EC\uD06C \uD50C\uB77C\uC774\uD720, \uC774\uC911 \uBCA8\uD2B8\uC640 \uD568\uAED8 \uB808\uC778\uCEA1\uC774 \uC5F4\uB9B4 \uB54C \uB4DC\uB7EC\uB098\uB294 \uC18D\uBE48 \uBC30\uAE30\uAD00 \uADF8\uC744\uC74C \uAD6C\uBA4D\xB7\uD78C\uC9C0 \uC554, \uB77C\uB514\uC5D0\uC774\uD130 \uB0B4\uBD80 \uCF54\uC5B4\xB7\uB2E4\uC5FD \uB9E4\uC5F0 \uAD6C\uB984\uC744 \uAD6C\uD604\uD588\uC2B5\uB2C8\uB2E4.",[1.83,0,-.12]],["village-speaker","\uB9C8\uC744 \uBC29\uC1A1 \uD655\uC131\uAE30",ip,16e3,"\uC804\uBD07\uB300 2.2 m \xB7 \uAC00\uB85C\uB300 1.55 m","\uB450 \uB098\uD314\uC774 \uBD80\uD480\uBA70 \uB124 \uBC15\uC790\uC5D0 \uB9DE\uCDB0 \uC74C\uD30C \uACE0\uB9AC\uB97C \uB0B4\uBCF4\uB0C5\uB2C8\uB2E4.","\uB3C4\uC790\uAE30 \uC560\uC790\xB7\uB9C8\uC744\uBC29\uC1A1 \uD45C\uC9C0\uD310\xB7\uC544\uC5F0 \uB098\uD314\uACFC \uD568\uAED8 \uB098\uD314 \uB0B4\uBD80 \uC74C\uD5A5 \uD0C0\uACF5 \uB9C1\xB7\uB3C4\uD30C\uAD00 \uBAA9, \uD6C4\uBA74 \uBC29\uC218 \uCF00\uC774\uBE14 \uAE00\uB79C\uB4DC \uCEE4\uB125\uD130, \uD45C\uC9C0\uD310 \uB4B7\uBA74 \uCCA0\uC81C \uBE0C\uB798\uD0B7\uC744 \uCD94\uAC00\uD588\uC2B5\uB2C8\uB2E4.",[-.32,0,-1.62]],["jangdok","\uC7A5\uB3C5\uB300",rp,2e4,"\uCC38\uC870\uD615 \uD070 \uB3C5 \uC57D 0.64 m","\uC791\uC740 \uB3C5\uBD80\uD130 \uB69C\uAED1\uC774 \uC19F\uACE0 \uD070 \uB3C5\uBD80\uD130 \uCC28\uB840\uB85C \uB0B4\uB824\uC549\uC2B5\uB2C8\uB2E4.","18\uAC01 \uC720\uC57D \uC639\uAE30\xB7\uC790\uC5F0\uC11D \uB3CC\uB2E8\xB7\uAD11\uBAA9\uCC9C \uB9E4\uB4ED\uACFC \uD568\uAED8 \uB69C\uAED1 \uC548\uCABD \uD14C\uB450\uB9AC \uD131, \uD070 \uB3C5(\uAC04\uC7A5\xB7\uCC38\uC22F\xB7\uAC74\uACE0\uCD94)\xB7\uC911\uAC04 \uB3C5(\uACE0\uCD94\uC7A5)\xB7\uC791\uC740 \uB3C5(\uB41C\uC7A5) \uB0B4\uBD80 \uC7A5\uB958 \uD45C\uBA74\uC744 \uCC44\uC6E0\uC2B5\uB2C8\uB2E4.",[1.04,0,-1.73]],["darai","\uBE68\uAC04 \uACE0\uBB34 \uB2E4\uB77C\uC774",sp,12e3,"\uC9C0\uB984 0.80 m \xB7 \uAE4A\uC774 0.30 m","\uB2E4\uB77C\uC774\uAC00 \uBAA8\uC11C\uB9AC\uB85C \uC77C\uC5B4\uC11C\uC11C \uB3CC\uB2E4\uAC00 \uBA3C\uC9C0\uB97C \uB0B4\uBA70 \uC8FC\uC800\uC549\uC2B5\uB2C8\uB2E4.","48\uAC01 \uACE0\uBB34 \uBAB8\uCCB4\xB71024px \uBB3C\uB54C\uC640 \uAE01\uD798\uC5D0 \uB354\uD574 \uB4A4\uC9D1\uD600 \uD68C\uC804\uD560 \uB54C \uB4DC\uB7EC\uB098\uB294 \uBC11\uBC14\uB2E5 2\uB2E8 \uB3D9\uC2EC\uC6D0 \uBC14\uB2E5 \uB9C1, 8\uAC1C \uBC29\uC0AC\uD615 \uBCF4\uAC15 \uB9AC\uBE0C, \uC0AC\uCD9C \uAC8C\uC774\uD2B8 \uD754\uC801\uACFC 3\uACB9 \uBA3C\uC9C0 \uAD6C\uB984\uC744 \uAD6C\uD604\uD588\uC2B5\uB2C8\uB2E4.",[-.57,0,1.12]],["crt-tv","\uBE0C\uB77C\uC6B4\uAD00 TV",ap,18e3,"\uB108\uBE44 0.70 m \xB7 \uC548\uD14C\uB098 \uD3EC\uD568 \uC57D 1.04 m","\uC606\uAD6C\uB9AC\uAC00 \uB35C\uCEF9\uD558\uACE0 \uD654\uBA74\uC774 \uAD6C\uB974\uB2E4\uAC00 \uC7A0\uAE50 \uCEEC\uB7EC\uBC14\uB85C \uBC14\uB01D\uB2C8\uB2E4.","\uACE0\uAD11\uD0DD \uCCAD\uB85D \uC720\uB9AC\xB7\uBCA0\uBCA8 \uD569\uD310 \uCE90\uBE44\uB2DB\xB73\uB2E8 \uC548\uD14C\uB098\uC640 \uD568\uAED8 \uBD80\uD488 \uD3BC\uCE58\uAE30 \uBC0F \uD1B5\uD48D\uAD6C\uC5D0\uC11C \uBCF4\uC774\uB294 \uB0B4\uBD80 CRT \uAE54\uB54C\uAE30, \uAD6C\uB9AC \uD3B8\uD5A5 \uCF54\uC77C, \uB179\uC0C9 PCB \uAE30\uD310\uACFC \uC2A4\uD53C\uCEE4 \uCF58\uC744 \uAD6C\uC131\uD588\uC2B5\uB2C8\uB2E4.",[-2.33,0,1.22]],["rice-cooker","\uAF43\uBB34\uB2AC \uBCF4\uC628\uBC25\uC1A5",op,16e3,"\uC9C0\uB984 \uC57D 0.32 m \xB7 \uC190\uC7A1\uC774 \uD3EC\uD568 \uC57D 0.37 m","\uC555\uB825\uC774 \uCC28\uBA74 \uAE40\uC774 \uCE58\uC19F\uACE0 \uB69C\uAED1\uACFC \uC190\uC7A1\uC774\uAC00 \uD280\uC5B4 \uC624\uB985\uB2C8\uB2E4.","\uC815\uBA74 \uC911\uC559 \uAF43\uBB34\uB2AC \uB760\xB7\uC2AC\uB86F \uC99D\uAE30\uAD6C\uC640 \uD568\uAED8 \uB69C\uAED1\uC774 \uC5F4\uB9B4 \uB54C \uB4DC\uB7EC\uB098\uB294 \uC218\uC704 \uB208\uAE08 \uB0B4\uC1A5 \uC18D \uC724\uAE30 \uB098\uB294 \uACE0\uBD09 \uD770\uC300\uBC25, \uC2A4\uD14C\uC778\uB9AC\uC2A4 \uC18D\uB69C\uAED1\xB7\uACE0\uBB34 \uD328\uD0B9\xB7\uACBD\uCCA9\uC744 \uAD6C\uD604\uD588\uC2B5\uB2C8\uB2E4.",[.13,0,.76]],["stand-fan","\uC2A4\uD0E0\uB4DC \uC120\uD48D\uAE30",lp,2e4,"\uB192\uC774 \uC57D 1.2 m \xB7 \uB9DD \uC9C0\uB984 0.62 m","\uD130\uBCF4 \uBC84\uD2BC\uC774 \uB20C\uB9AC\uBA74 \uACE0\uAC1C\uB97C \uD754\uB4E4\uACE0 \uBC1B\uCE68\uC774 \uB450 \uBC88 \uB701\uB2C8\uB2E4.","\uB808\uD37C\uB7F0\uC2A4 \uBE44\uC728\uC5D0 \uB9DE\uCD98 \uBBFC\uD2B8 \uB3D4\xB7\uBC18\uD22C\uBA85 \uB0A0\uAC1C\xB714\uC0B4 \uCCA0\uB9DD\uACFC \uD568\uAED8 \uC810\uD504 \uC2DC \uBCF4\uC774\uB294 \uBC11\uBA74 \uC8FC\uCCA0 \uBB34\uAC8C\uCD94\xB7\uCCB4\uACB0 \uBCFC\uD2B8, \uBAA8\uD130 \uB0B4\uBD80 \uAD6C\uB9AC \uCF54\uC77C \uD78C\uD2B8\uC640 \uD68C\uC804\uCD95 \uBD80\uC2F1\uC744 \uBCF4\uAC15\uD588\uC2B5\uB2C8\uB2E4.",[.6,0,-.22]],["rice-dispenser","\uACC4\uB7C9 \uC300\uD1B5",s0,3e3,"\uAC00\uB85C 0.40 m \xB7 \uB192\uC774 0.62 m","\uB808\uBC84\uB97C \uB204\uB974\uBA74 \uC300\uC774 \uC3DF\uC544\uC838 \uC11C\uB78D\uC774 \uB118\uCE58\uACE0 \uB69C\uAED1\uC774 \uD401 \uC5F4\uB9BD\uB2C8\uB2E4.","\uBAA8\uC11C\uB9AC\uB97C \uAE4E\uC740 \uD06C\uB9BC\uC0C9 2\uB2E8 \uBAB8\uD1B5\xB7\uAE08\uC18D \uB760\uC640 \uB9AC\uBCB3, \uD558\uB298\uC0C9 \uB808\uBC84\xB7\uAF43\uBB34\uB2AC \uB760, \uC300 \uCC3D \uC218\uC704, \uC606\uBA74 \uACC4\uB7C9 \uB2E4\uC774\uC5BC, \uC11C\uB78D \uC18D \uC300\uB354\uBBF8\uC640 200\uC54C \uB0B1\uC54C \uBB3C\uB9AC\uB97C \uAD6C\uD604\uD588\uC2B5\uB2C8\uB2E4.",[.8,0,.7],"rice-dispenser.jpg"]].map(([i,t,e,n,r,s,a,o,l=i+".png"])=>({id:i,name:t,create:e,budget:n,size:r,gag:s,difference:a,position:o,ref:l}));var ke=i=>document.getElementById(i),Vh=document.body.dataset.prefix,up=Gh.find(i=>i.id===document.body.dataset.item),mp=ke("stage"),Sa=ke("scene"),mi=new al({canvas:Sa,antialias:!0,alpha:!1});mi.setPixelRatio(Math.min(devicePixelRatio,2));mi.shadowMap.enabled=!0;mi.shadowMap.type=Go;mi.toneMapping=ga;mi.toneMappingExposure=1.04;mi.outputColorSpace=Ae;var ir=new mr,pi=new $e(32,1,.003,80),wr=new cl(pi,Sa);wr.enableDamping=!0;wr.maxPolarAngle=Math.PI*.48;var{key:Hh}=qd(ir,mi);Hh.shadow.intensity=.38;var ws=new Gt(new Je(120,120),Dt("#e0dfd4"));ws.rotation.x=-Math.PI/2;ws.receiveShadow=!0;ws.position.y=-.012;ir.add(ws);var Ar=new Ce;Ar.name="yard";ir.add(Ar);Pe(Ar,6.75,.12,4.85,"#b6a083",0,-.072,0);var a0="#927757",o0="#aa8b67";for(let i=0;i<10;i++){let t=-3.15+i*.7;vt(Ar,.031,.046,.47,a0,t,.235,-2.24,7)}for(let i of[.18,.36])zt(Ar,[-3.16,i,-2.24],[3.16,i,-2.24],.026,o0,6);for(let i=0;i<33;i++){let t=-3.14+i*71%621*.01,e=-2.12+i*31%19*.008,n=.05+i%4*.018;for(let r of[-1,1])zt(Ar,[t,0,e],[t+r*.025,n,e-.014],.009,"#888b63",3,.001)}var fi=Gh.map(i=>{let t=i.create();ir.add(t.root);let e=new Ce;return e.add(Zd(t.root).mesh),ir.add(e),{...i,api:t,contact:e}}),l0=ke("list"),fp=new Map,de=null,Ts=!0,Di=!1,Wh=null,Es=!1,ml=0;for(let i of fi){let t=document.createElement("button");t.className="row",t.setAttribute("aria-pressed","false");let e=new Image;e.src=Vh+"references/"+i.ref,e.alt="";let n=document.createElement("b");n.textContent=i.name;let r=document.createElement("small");r.textContent=i.api.triangles.toLocaleString()+" \u25B3",t.append(e,n,r),t.onclick=()=>gl(i),l0.append(t),fp.set(i,t)}function c0(i){let t=new Set;return i.root.traverse(e=>{e.isGroup&&!["motion",i.root.name].includes(e.name)&&t.add(e.name)}),[...t]}function Ta(){let i=new N,t=new N;de?(new Be().setFromObject(de.api.root).getSize(t),new Be().setFromObject(de.api.root).getCenter(i)):(i.set(0,.48,-.18),t.set(6.75,2.2,4.8)),de&&Es&&(de.id==="walker-cart"?(i.z+=.5,t.z+=1.1,t.y=Math.max(t.y,1.24)):de.id==="kimchi"?(i.x=.065,t.x=.78,t.z=.68):(t.multiplyScalar(de.id==="darai"?1.46:1.24),i.y+=t.y*.055));let e=de?Yd(de.id):new N(2.8,3.25,6.45),n=de?Math.max(t.y,t.x/pi.aspect,t.z*.72/pi.aspect,(t.x+t.z)*.49):Math.max(4.55,7.05/pi.aspect),r=(de?1.32:1.13)*n/(2*Math.tan(br.degToRad(pi.fov/2)))+(de?.id==="walker-cart"?.44:0);wr.target.copy(i),pi.position.copy(i).addScaledVector(e.normalize(),r),wr.minDistance=r*.2,wr.maxDistance=r*3.2,wr.update();let s=de?Math.max(n*1.25,1.2):5;Object.assign(Hh.shadow.camera,{left:-s,right:s,top:s,bottom:-s}),Hh.shadow.camera.updateProjectionMatrix()}function gl(i){de=i,Di=!1,Wh=null,Es=!1,ml++;for(let e of fi)e.api.root.visible=!i||e===i,e.api.root.position.fromArray(i?[0,0,0]:e.position),e.api.root.rotation.y=!i&&e.id==="tiller"?-.68:0,e.contact.position.copy(e.api.root.position),e.contact.rotation.copy(e.api.root.rotation),e.contact.visible=e.api.root.visible,e.api.idleEnabled=Ts,e.api.update(0),fp.get(e).setAttribute("aria-pressed",String(e===i));Ar.visible=!i,ws.position.y=i?-6e-4:-.135,ir.background=new Vt(i?"#eeeee7":"#e2e2d4"),ws.material.color.set(i?"#e3e3d7":"#d4d4c1"),ke("label").textContent=i?i.name:"\uC5F4\uD55C \uAC00\uC9C0 \uC18C\uD488\uC774 \uB193\uC778 \uB9C8\uB2F9",ke("gag").textContent=i?"\uAC1C\uADF8!":"\uBAA8\uB450 \uAC1C\uADF8!",ke("explode").hidden=!i,ke("explode").setAttribute("aria-pressed","false"),ke("explode").textContent="\uBD80\uD488 \uD3BC\uCE58\uAE30",ke("stats").textContent=i?i.api.triangles.toLocaleString()+" / "+i.budget.toLocaleString()+" \u25B3":fi.reduce((e,n)=>e+n.api.triangles,0).toLocaleString()+" \u25B3";let t=ke("detail");if(t.replaceChildren(),i){let e=document.createElement("a");e.href=Vh+"references/"+i.ref,e.target="_blank";let n=new Image;n.src=e.href,n.alt=i.name+" \uC0DD\uC131 \uB808\uD37C\uB7F0\uC2A4",e.append(n);let r=document.createElement("div"),s=document.createElement("h2");s.textContent=i.name;let a=document.createElement("p");a.className="muted",a.textContent=i.size;let o=document.createElement("p");o.textContent=i.gag;let l=document.createElement("a");l.href=Vh+"props/"+i.id+"/"+i.id+".preview.html",l.textContent="\uAC1C\uBCC4 \uBBF8\uB9AC\uBCF4\uAE30";let c=document.createElement("a");c.href=e.href,c.target="_blank",c.textContent="\uB808\uD37C\uB7F0\uC2A4 \uC6D0\uBCF8";let h=document.createElement("details"),u=document.createElement("summary");u.textContent="\uBD80\uD488\uACFC \uB808\uD37C\uB7F0\uC2A4 \uCC28\uC774";let d=document.createElement("p");d.textContent=c0(i.api).join(" \xB7 ");let m=document.createElement("p");m.textContent=i.difference,h.append(u,m,d),r.append(s,a,o,c,l,h),t.append(e,r)}else{let e=document.createElement("div"),n=document.createElement("h2"),r=document.createElement("p");n.textContent="\uD55C \uB9C8\uB2F9\uC5D0 \uB193\uACE0 \uBCF4\uB294 \uC2E4\uC81C \uD06C\uAE30",r.textContent="\uC18C\uD488\uC744 \uB204\uB974\uBA74 \uAC00\uAE4C\uC774\uC11C \uB3CC\uB824 \uBCF4\uACE0, \uC0DD\uC131 \uC774\uBBF8\uC9C0\uC640 \uAC8C\uC784 \uBAA8\uB378\uC744 \uBE44\uAD50\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",e.append(n,r),t.append(e)}Ta()}ke("yard").onclick=()=>gl(null);ke("gag").onclick=()=>{Di=!1,gp();let i=++ml;de&&!Es&&(Es=!0,Ta()),Promise.all((de?[de]:fi).map(t=>(t.contact.visible=!1,t.api.playGag()))).then(()=>{if(i===ml)for(let t of de?[de]:fi)t.contact.visible=t.api.root.visible&&!Di;i===ml&&Es&&(Es=!1,Ta())})};ke("idle").onclick=()=>{Ts=!Ts,fi.forEach(i=>i.api.idleEnabled=Ts),ke("idle").setAttribute("aria-pressed",String(Ts)),ke("idle").textContent="\uB300\uAE30 \uB3D9\uC791 "+(Ts?"\uCF1C\uC9D0":"\uAEBC\uC9D0")};function gp(){ke("explode").setAttribute("aria-pressed",String(Di)),ke("explode").textContent=Di?"\uBD80\uD488 \uBAA8\uC73C\uAE30":"\uBD80\uD488 \uD3BC\uCE58\uAE30"}ke("explode").onclick=()=>{Di=!Di,de.contact.visible=!Di,gp()};ke("reset").onclick=Ta;var dp=new da,pp=new mt,fl=null;Sa.addEventListener("pointerdown",i=>fl=[i.clientX,i.clientY]);Sa.addEventListener("pointerup",i=>{if(!fl||Math.hypot(i.clientX-fl[0],i.clientY-fl[1])>5)return;let t=Sa.getBoundingClientRect();pp.set(2*(i.clientX-t.left)/t.width-1,1-2*(i.clientY-t.top)/t.height),dp.setFromCamera(pp,pi);let e=[];for(let a of de?[de]:fi)a.api.root.traverseVisible(o=>{o.isMesh&&e.push(o)});let n=dp.intersectObjects(e,!1)[0];if(!n)return;let r=n.object;if(de){Wh=r.parent.name,ke("label").textContent=de.name+" \xB7 "+Wh;return}for(;r.parent&&r.parent!==ir;)r=r.parent;let s=fi.find(a=>a.api.root===r);s&&gl(s)});function _p(){let{width:i,height:t}=mp.getBoundingClientRect();mi.setSize(i,t,!1),pi.aspect=i/t,pi.updateProjectionMatrix(),Ta()}_p();gl(up?fi.find(i=>i.id===up.id):null);new ResizeObserver(_p).observe(mp);var kh=0;mi.setAnimationLoop(i=>{let t=kh?Math.min((i-kh)/1e3,.12):0;kh=i;for(let e of de?[de]:fi)e.api.update(t);if(de&&Di){let e=new Be().setFromObject(de.api.root).getCenter(new N);de.api.root.updateMatrixWorld(!0);let n=de.api.root.children[0];n.traverse(r=>{!r.isGroup||r===n||(r.parent===n?r.position.sub(e).multiplyScalar(1.47).add(e):r.position.multiplyScalar(1.29))})}wr.update(),mi.render(ir,pi)});})();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
