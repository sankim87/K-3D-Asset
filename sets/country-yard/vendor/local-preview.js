(()=>{var Ei={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},wi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},hu=0,kl=1,uu=2;var Gs=1,go=2,Br=3,zr=0,je=1,ne=2,Wn=0,Vs=1,Gl=2,Vl=3,Hl=4,du=5;var kr=100,pu=101,mu=102,fu=103,gu=104,_u=200,vu=201,yu=202,xu=203,Mu=204,Su=205,bu=206,Tu=207,Eu=208,wu=209,Au=210,Cu=211,Ru=212,Pu=213,Iu=214,Wl=0,Xl=1,jl=2,_o=3,ql=4,Yl=5,Zl=6,Jl=7,Lu=0,Du=1,Nu=2,In=0,Kl=1,$l=2,Ql=3,Hs=4,tc=5,ec=6,nc=7;var ic=300,Gr=301,qi=302,vo=303,yo=304,Ws=306,ln=1e3,zn=1001,Pa=1002,Qe=1003,Uu=1004;var Xs=1005;var ke=1006,xo=1007;var Yi=1008;var pn=1009,rc=1010,sc=1011,Vr=1012,Mo=1013,li=1014,Mn=1015,Xn=1016,So=1017,bo=1018,Hr=1020,ac=35902,oc=35899,Fu=1021,Ou=1022,Ln=1023,Ai=1026,Zi=1027,To=1028,Eo=1029,Wr=1030,lc=1031;var cc=1033,wo=33776,Ao=33777,Co=33778,Ro=33779,hc=35840,uc=35841,dc=35842,pc=35843,mc=36196,fc=37492,gc=37496,_c=37488,vc=37489,yc=37490,xc=37491,Mc=37808,Sc=37809,bc=37810,Tc=37811,Ec=37812,wc=37813,Ac=37814,Cc=37815,Rc=37816,Pc=37817,Ic=37818,Lc=37819,Dc=37820,Nc=37821,Uc=36492,Fc=36494,Oc=36495,Bc=36283,zc=36284,kc=36285,Gc=36286;var ms=2300,Ia=2301,Ra=2302,Al=2303,Cl=2400,Rl=2401,Pl=2402;var Bu=0,zu=1,ci="",we="srgb",Gi="srgb-linear",fs="linear",ae="srgb";var ki=7680;var ku=512,Gu=513,Vu=514,Po=515,Hu=516,Wu=517,Io=518,Xu=519,Il=35044;var Vc="300 es",ai=2e3,Mr=2001;function ap(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function gs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ju(){let i=gs("canvas");return i.style.display="block",i}var Nh={},Sr=null;function Hc(...i){let t="THREE."+i.shift();Sr?Sr("log",t,...i):console.log(t,...i)}function qu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ct(...i){let t="THREE."+(i=qu(i)).shift();if(Sr)Sr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function At(...i){let t="THREE."+(i=qu(i)).shift();if(Sr)Sr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function _s(...i){let t=i.join(" ");t in Nh||(Nh[t]=!0,Ct(...i))}function Yu(i,t,e){return new Promise(function(n,r){setTimeout(function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}},e)})}var Zu={[Wl]:1,[jl]:6,[ql]:7,[_o]:5,[Xl]:0,[Zl]:2,[Jl]:4,[Yl]:3},kn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n!==void 0&&n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let r=n[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}},We=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Uh=1234567,yr=Math.PI/180,br=180/Math.PI;function Ji(){let i=4294967295*Math.random()|0,t=4294967295*Math.random()|0,e=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(We[255&i]+We[i>>8&255]+We[i>>16&255]+We[i>>24&255]+"-"+We[255&t]+We[t>>8&255]+"-"+We[t>>16&15|64]+We[t>>24&255]+"-"+We[63&e|128]+We[e>>8&255]+"-"+We[e>>16&255]+We[e>>24&255]+We[255&n]+We[n>>8&255]+We[n>>16&255]+We[n>>24&255]).toLowerCase()}function Ot(i,t,e){return Math.max(t,Math.min(e,i))}function Ll(i,t){return(i%t+t)%t}function us(i,t,e){return(1-e)*i+e*t}function vr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ze(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(4294967295*i);case Uint16Array:return Math.round(65535*i);case Uint8Array:return Math.round(255*i);case Int32Array:return Math.round(2147483647*i);case Int16Array:return Math.round(32767*i);case Int8Array:return Math.round(127*i);default:throw new Error("Invalid component type.")}}var Ki={DEG2RAD:yr,RAD2DEG:br,generateUUID:Ji,clamp:Ot,euclideanModulo:Ll,mapLinear:function(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)},inverseLerp:function(i,t,e){return i!==t?(e-i)/(t-i):0},lerp:us,damp:function(i,t,e,n){return us(i,t,1-Math.exp(-e*n))},pingpong:function(i,t=1){return t-Math.abs(Ll(i,2*t)-t)},smoothstep:function(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t))*i*(3-2*i)},smootherstep:function(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t))*i*i*(i*(6*i-15)+10)},randInt:function(i,t){return i+Math.floor(Math.random()*(t-i+1))},randFloat:function(i,t){return i+Math.random()*(t-i)},randFloatSpread:function(i){return i*(.5-Math.random())},seededRandom:function(i){i!==void 0&&(Uh=i);let t=Uh+=1831565813;return t=Math.imul(t^t>>>15,1|t),t^=t+Math.imul(t^t>>>7,61|t),((t^t>>>14)>>>0)/4294967296},degToRad:function(i){return i*yr},radToDeg:function(i){return i*br},isPowerOfTwo:function(i){return!(i&i-1)&&i!==0},ceilPowerOfTwo:function(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))},floorPowerOfTwo:function(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))},setQuaternionFromProperEuler:function(i,t,e,n,r){let s=Math.cos,a=Math.sin,o=s(e/2),c=a(e/2),l=s((t+n)/2),h=a((t+n)/2),u=s((t-n)/2),m=a((t-n)/2),p=s((n-t)/2),_=a((n-t)/2);switch(r){case"XYX":i.set(o*h,c*u,c*m,o*l);break;case"YZY":i.set(c*m,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*m,o*h,o*l);break;case"XZX":i.set(o*h,c*_,c*p,o*l);break;case"YXY":i.set(c*p,o*h,c*_,o*l);break;case"ZYZ":i.set(c*_,c*p,o*h,o*l);break;default:Ct("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}},normalize:Ze,denormalize:vr},ot=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ot(this.x,t.x,e.x),this.y=Ot(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ot(this.x,t,e),this.y=Ot(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ot(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ot(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*r+t.x,this.y=s*r+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ke=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,a,o){let c=n[r+0],l=n[r+1],h=n[r+2],u=n[r+3],m=s[a+0],p=s[a+1],_=s[a+2],d=s[a+3];if(u!==d||c!==m||l!==p||h!==_){let v=c*m+l*p+h*_+u*d;v<0&&(m=-m,p=-p,_=-_,d=-d,v=-v);let f=1-o;if(v<.9995){let g=Math.acos(v),y=Math.sin(g);f=Math.sin(f*g)/y,c=c*f+m*(o=Math.sin(o*g)/y),l=l*f+p*o,h=h*f+_*o,u=u*f+d*o}else{c=c*f+m*o,l=l*f+p*o,h=h*f+_*o,u=u*f+d*o;let g=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=g,l*=g,h*=g,u*=g}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,r,s,a){let o=n[r],c=n[r+1],l=n[r+2],h=n[r+3],u=s[a],m=s[a+1],p=s[a+2],_=s[a+3];return t[e]=o*_+h*u+c*p-l*m,t[e+1]=c*_+h*m+l*u-o*p,t[e+2]=l*_+h*p+o*m-c*u,t[e+3]=h*_-o*u-c*m-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,s=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(r/2),u=o(s/2),m=c(n/2),p=c(r/2),_=c(s/2);switch(a){case"XYZ":this._x=m*h*u+l*p*_,this._y=l*p*u-m*h*_,this._z=l*h*_+m*p*u,this._w=l*h*u-m*p*_;break;case"YXZ":this._x=m*h*u+l*p*_,this._y=l*p*u-m*h*_,this._z=l*h*_-m*p*u,this._w=l*h*u+m*p*_;break;case"ZXY":this._x=m*h*u-l*p*_,this._y=l*p*u+m*h*_,this._z=l*h*_+m*p*u,this._w=l*h*u-m*p*_;break;case"ZYX":this._x=m*h*u-l*p*_,this._y=l*p*u+m*h*_,this._z=l*h*_-m*p*u,this._w=l*h*u+m*p*_;break;case"YZX":this._x=m*h*u+l*p*_,this._y=l*p*u+m*h*_,this._z=l*h*_-m*p*u,this._w=l*h*u-m*p*_;break;case"XZY":this._x=m*h*u-l*p*_,this._y=l*p*u-m*h*_,this._z=l*h*_+m*p*u,this._w=l*h*u+m*p*_;break;default:Ct("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],s=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],m=n+o+u;if(m>0){let p=.5/Math.sqrt(m+1);this._w=.25/p,this._x=(h-c)*p,this._y=(s-l)*p,this._z=(a-r)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-c)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(s-l)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-r)/p,this._x=(s+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ot(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,s=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+r*l-s*c,this._y=r*h+a*c+s*o-n*l,this._z=s*h+a*l+n*c-r*o,this._w=a*h-n*o-r*c-s*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,r=t._y,s=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+r*e,this._z=this._z*c+s*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+r*e,this._z=this._z*c+s*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Fh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Fh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,s=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*r-o*n),h=2*(o*e-s*r),u=2*(s*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-s*u,this.z=r+c*u+s*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ot(this.x,t.x,e.x),this.y=Ot(this.y,t.y,e.y),this.z=Ot(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ot(this.x,t,e),this.y=Ot(this.y,t,e),this.z=Ot(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ot(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,s=t.z,a=e.x,o=e.y,c=e.z;return this.x=r*c-s*o,this.y=s*a-n*c,this.z=n*o-r*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return tl.copy(this).projectOnVector(t),this.sub(tl)}reflect(t){return this.sub(tl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ot(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,4*e)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,3*e)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=2*Math.random()-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},tl=new F,Fh=new Ke,Bt=class i{constructor(t,e,n,r,s,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,c,l)}set(t,e,n,r,s,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=r,h[2]=o,h[3]=e,h[4]=s,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],m=n[2],p=n[5],_=n[8],d=r[0],v=r[3],f=r[6],g=r[1],y=r[4],E=r[7],M=r[2],T=r[5],D=r[8];return s[0]=a*d+o*g+c*M,s[3]=a*v+o*y+c*T,s[6]=a*f+o*E+c*D,s[1]=l*d+h*g+u*M,s[4]=l*v+h*y+u*T,s[7]=l*f+h*E+u*D,s[2]=m*d+p*g+_*M,s[5]=m*v+p*y+_*T,s[8]=m*f+p*E+_*D,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*s*h+n*o*c+r*s*l-r*a*c}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,m=o*c-h*s,p=l*s-a*c,_=e*u+n*m+r*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let d=1/_;return t[0]=u*d,t[1]=(r*l-h*n)*d,t[2]=(o*n-r*a)*d,t[3]=m*d,t[4]=(h*e-r*c)*d,t[5]=(r*s-o*e)*d,t[6]=p*d,t[7]=(n*c-l*e)*d,t[8]=(a*e-n*s)*d,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-r*l,r*c,-r*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(el.makeScale(t,e)),this}rotate(t){return this.premultiply(el.makeRotation(-t)),this}translate(t,e){return this.premultiply(el.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},el=new Bt,Oh=new Bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bh=new Bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function op(){let i={enabled:!0,workingColorSpace:Gi,spaces:{},convert:function(r,s,a){return this.enabled!==!1&&s!==a&&s&&a&&(this.spaces[s].transfer===ae&&(r.r=si(r.r),r.g=si(r.g),r.b=si(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ae&&(r.r=xr(r.r),r.g=xr(r.g),r.b=xr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?fs:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return _s("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return _s("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Gi]:{primaries:t,whitePoint:n,transfer:fs,toXYZ:Oh,fromXYZ:Bh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:we},outputColorSpaceConfig:{drawingBufferColorSpace:we}},[we]:{primaries:t,whitePoint:n,transfer:ae,toXYZ:Oh,fromXYZ:Bh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:we}}}),i}var ee=op();function si(i){return i<.04045?.0773993808*i:Math.pow(.9478672986*i+.0521327014,2.4)}function xr(i){return i<.0031308?12.92*i:1.055*Math.pow(i,.41666)-.055}var ar,La=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ar===void 0&&(ar=gs("canvas")),ar.width=t.width,ar.height=t.height;let r=ar.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=ar}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=gs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=255*si(s[a]/255);return n.putImageData(r,0,0),e}if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(255*si(e[n]/255)):e[n]=si(e[n]);return{data:e,width:t.width,height:t.height}}return Ct("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},lp=0,Tr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=Ji(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(nl(r[a].image)):s.push(nl(r[a]))}else s=nl(r);n.url=s}return e||(t.images[this.uuid]=n),n}};function nl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?La.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ct("Texture: Unable to serialize Texture."),{})}var cp=0,il=new F,Je=class i extends kn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=1001,r=1001,s=1006,a=1008,o=1023,c=1009,l=i.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=Ji(),this.name="",this.source=new Tr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Bt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(il).x}get height(){return this.source.getSize(il).y}get depth(){return this.source.getSize(il).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ct(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];r!==void 0?r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n:Ct(`Texture.setValues(): property '${e}' does not exist.`)}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ic)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ln:t.x=t.x-Math.floor(t.x);break;case zn:t.x=t.x<0?0:1;break;case Pa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x)}if(t.y<0||t.y>1)switch(this.wrapT){case ln:t.y=t.y-Math.floor(t.y);break;case zn:t.y=t.y<0?0:1;break;case Pa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y)}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Je.DEFAULT_IMAGE=null,Je.DEFAULT_MAPPING=ic,Je.DEFAULT_ANISOTROPY=1;var me=class i{constructor(t=0,e=0,n=0,r=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*r+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s,c=t.elements,l=c[0],h=c[4],u=c[8],m=c[1],p=c[5],_=c[9],d=c[2],v=c[6],f=c[10];if(Math.abs(h-m)<.01&&Math.abs(u-d)<.01&&Math.abs(_-v)<.01){if(Math.abs(h+m)<.1&&Math.abs(u+d)<.1&&Math.abs(_+v)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,E=(p+1)/2,M=(f+1)/2,T=(h+m)/4,D=(u+d)/4,B=(_+v)/4;return y>E&&y>M?y<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(y),r=T/n,s=D/n):E>M?E<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(E),n=T/r,s=B/r):M<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(M),n=D/s,r=B/s),this.set(n,r,s,e),this}let g=Math.sqrt((v-_)*(v-_)+(u-d)*(u-d)+(m-h)*(m-h));return Math.abs(g)<.001&&(g=1),this.x=(v-_)/g,this.y=(u-d)/g,this.z=(m-h)/g,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ot(this.x,t.x,e.x),this.y=Ot(this.y,t.y,e.y),this.z=Ot(this.z,t.z,e.z),this.w=Ot(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ot(this.x,t,e),this.y=Ot(this.y,t,e),this.z=Ot(this.z,t,e),this.w=Ot(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ot(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Da=class extends kn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ke,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e),this.textures=[];let r={width:t,height:e,depth:n.depth},s=new Je(r),a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:ke,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new Tr(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},cn=class extends Da{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},vs=class extends Je{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Na=class extends Je{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var kt=class i{constructor(t,e,n,r,s,a,o,c,l,h,u,m,p,_,d,v){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,c,l,h,u,m,p,_,d,v)}set(t,e,n,r,s,a,o,c,l,h,u,m,p,_,d,v){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=r,f[1]=s,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=m,f[3]=p,f[7]=_,f[11]=d,f[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinant()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinant()===0)return this.identity();let e=this.elements,n=t.elements,r=1/or.setFromMatrixColumn(t,0).length(),s=1/or.setFromMatrixColumn(t,1).length(),a=1/or.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let m=a*h,p=a*u,_=o*h,d=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=p+_*l,e[5]=m-d*l,e[9]=-o*c,e[2]=d-m*l,e[6]=_+p*l,e[10]=a*c}else if(t.order==="YXZ"){let m=c*h,p=c*u,_=l*h,d=l*u;e[0]=m+d*o,e[4]=_*o-p,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-_,e[6]=d+m*o,e[10]=a*c}else if(t.order==="ZXY"){let m=c*h,p=c*u,_=l*h,d=l*u;e[0]=m-d*o,e[4]=-a*u,e[8]=_+p*o,e[1]=p+_*o,e[5]=a*h,e[9]=d-m*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let m=a*h,p=a*u,_=o*h,d=o*u;e[0]=c*h,e[4]=_*l-p,e[8]=m*l+d,e[1]=c*u,e[5]=d*l+m,e[9]=p*l-_,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let m=a*c,p=a*l,_=o*c,d=o*l;e[0]=c*h,e[4]=d-m*u,e[8]=_*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=p*u+_,e[10]=m-d*u}else if(t.order==="XZY"){let m=a*c,p=a*l,_=o*c,d=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=m*u+d,e[5]=a*h,e[9]=p*u-_,e[2]=_*u-p,e[6]=o*h,e[10]=d*u+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(hp,t,up)}lookAt(t,e,n){let r=this.elements;return rn.subVectors(t,e),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),pi.crossVectors(n,rn),pi.lengthSq()===0&&(Math.abs(n.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),pi.crossVectors(n,rn)),pi.normalize(),na.crossVectors(rn,pi),r[0]=pi.x,r[4]=na.x,r[8]=rn.x,r[1]=pi.y,r[5]=na.y,r[9]=rn.y,r[2]=pi.z,r[6]=na.z,r[10]=rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],m=n[9],p=n[13],_=n[2],d=n[6],v=n[10],f=n[14],g=n[3],y=n[7],E=n[11],M=n[15],T=r[0],D=r[4],B=r[8],b=r[12],I=r[1],w=r[5],C=r[9],S=r[13],P=r[2],L=r[6],z=r[10],O=r[14],et=r[3],K=r[7],J=r[11],tt=r[15];return s[0]=a*T+o*I+c*P+l*et,s[4]=a*D+o*w+c*L+l*K,s[8]=a*B+o*C+c*z+l*J,s[12]=a*b+o*S+c*O+l*tt,s[1]=h*T+u*I+m*P+p*et,s[5]=h*D+u*w+m*L+p*K,s[9]=h*B+u*C+m*z+p*J,s[13]=h*b+u*S+m*O+p*tt,s[2]=_*T+d*I+v*P+f*et,s[6]=_*D+d*w+v*L+f*K,s[10]=_*B+d*C+v*z+f*J,s[14]=_*b+d*S+v*O+f*tt,s[3]=g*T+y*I+E*P+M*et,s[7]=g*D+y*w+E*L+M*K,s[11]=g*B+y*C+E*z+M*J,s[15]=g*b+y*S+E*O+M*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],m=t[10],p=t[14],_=t[3],d=t[7],v=t[11],f=t[15],g=c*p-l*m,y=o*p-l*u,E=o*m-c*u,M=a*p-l*h,T=a*m-c*h,D=a*u-o*h;return e*(d*g-v*y+f*E)-n*(_*g-v*M+f*T)+r*(_*y-d*M+f*D)-s*(_*E-d*T+v*D)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],m=t[10],p=t[11],_=t[12],d=t[13],v=t[14],f=t[15],g=e*o-n*a,y=e*c-r*a,E=e*l-s*a,M=n*c-r*o,T=n*l-s*o,D=r*l-s*c,B=h*d-u*_,b=h*v-m*_,I=h*f-p*_,w=u*v-m*d,C=u*f-p*d,S=m*f-p*v,P=g*S-y*C+E*w+M*I-T*b+D*B;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/P;return t[0]=(o*S-c*C+l*w)*L,t[1]=(r*C-n*S-s*w)*L,t[2]=(d*D-v*T+f*M)*L,t[3]=(m*T-u*D-p*M)*L,t[4]=(c*I-a*S-l*b)*L,t[5]=(e*S-r*I+s*b)*L,t[6]=(v*E-_*D-f*y)*L,t[7]=(h*D-m*E+p*y)*L,t[8]=(a*C-o*I+l*B)*L,t[9]=(n*I-e*C-s*B)*L,t[10]=(_*T-d*E+f*g)*L,t[11]=(u*E-h*T-p*g)*L,t[12]=(o*b-a*w-c*B)*L,t[13]=(e*w-n*b+r*B)*L,t[14]=(d*y-_*M-v*g)*L,t[15]=(h*M-u*y+m*g)*L,this}scale(t){let e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),s=1-n,a=t.x,o=t.y,c=t.z,l=s*a,h=s*o;return this.set(l*a+n,l*o-r*c,l*c+r*o,0,l*o+r*c,h*o+n,h*c-r*a,0,l*c-r*o,h*c+r*a,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,a){return this.set(1,n,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,s=e._x,a=e._y,o=e._z,c=e._w,l=s+s,h=a+a,u=o+o,m=s*l,p=s*h,_=s*u,d=a*h,v=a*u,f=o*u,g=c*l,y=c*h,E=c*u,M=n.x,T=n.y,D=n.z;return r[0]=(1-(d+f))*M,r[1]=(p+E)*M,r[2]=(_-y)*M,r[3]=0,r[4]=(p-E)*T,r[5]=(1-(m+f))*T,r[6]=(v+g)*T,r[7]=0,r[8]=(_+y)*D,r[9]=(v-g)*D,r[10]=(1-(m+d))*D,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let s=this.determinant();if(s===0)return n.set(1,1,1),e.identity(),this;let a=or.set(r[0],r[1],r[2]).length(),o=or.set(r[4],r[5],r[6]).length(),c=or.set(r[8],r[9],r[10]).length();s<0&&(a=-a),wn.copy(this);let l=1/a,h=1/o,u=1/c;return wn.elements[0]*=l,wn.elements[1]*=l,wn.elements[2]*=l,wn.elements[4]*=h,wn.elements[5]*=h,wn.elements[6]*=h,wn.elements[8]*=u,wn.elements[9]*=u,wn.elements[10]*=u,e.setFromRotationMatrix(wn),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,r,s,a,o=2e3,c=!1){let l=this.elements,h=2*s/(e-t),u=2*s/(n-r),m=(e+t)/(e-t),p=(n+r)/(n-r),_,d;if(c)_=s/(a-s),d=a*s/(a-s);else if(o===ai)_=-(a+s)/(a-s),d=-2*a*s/(a-s);else{if(o!==Mr)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);_=-a/(a-s),d=-a*s/(a-s)}return l[0]=h,l[4]=0,l[8]=m,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=d,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,r,s,a,o=2e3,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-r),m=-(e+t)/(e-t),p=-(n+r)/(n-r),_,d;if(c)_=1/(a-s),d=a/(a-s);else if(o===ai)_=-2/(a-s),d=-(a+s)/(a-s);else{if(o!==Mr)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);_=-1/(a-s),d=-s/(a-s)}return l[0]=h,l[4]=0,l[8]=0,l[12]=m,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=_,l[14]=d,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},or=new F,wn=new kt,hp=new F(0,0,0),up=new F(1,1,1),pi=new F,na=new F,rn=new F,zh=new kt,kh=new Ke,vn=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],h=r[9],u=r[2],m=r[6],p=r[10];switch(e){case"XYZ":this._y=Math.asin(Ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(m,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ot(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ot(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Ot(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(m,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ot(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Ct("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return zh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return kh.setFromEuler(this),this.setFromQuaternion(kh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vn.DEFAULT_ORDER="XYZ";var Er=class{constructor(){this.mask=1}set(t){this.mask=1<<t>>>0}enable(t){this.mask|=1<<t}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t}disable(t){this.mask&=~(1<<t)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return!!(this.mask&1<<t)}},dp=0,Gh=new F,lr=new Ke,Qn=new kt,ia=new F,rs=new F,pp=new F,mp=new Ke,Vh=new F(1,0,0),Hh=new F(0,1,0),Wh=new F(0,0,1),Xh={type:"added"},fp={type:"removed"},cr={type:"childadded",child:null},rl={type:"childremoved",child:null},ze=class i extends kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=Ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new vn,n=new Ke,r=new F(1,1,1);e._onChange(function(){n.setFromEuler(e,!1)}),n._onChange(function(){e.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new kt},normalMatrix:{value:new Bt}}),this.matrix=new kt,this.matrixWorld=new kt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Er,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return lr.setFromAxisAngle(t,e),this.quaternion.multiply(lr),this}rotateOnWorldAxis(t,e){return lr.setFromAxisAngle(t,e),this.quaternion.premultiply(lr),this}rotateX(t){return this.rotateOnAxis(Vh,t)}rotateY(t){return this.rotateOnAxis(Hh,t)}rotateZ(t){return this.rotateOnAxis(Wh,t)}translateOnAxis(t,e){return Gh.copy(t).applyQuaternion(this.quaternion),this.position.add(Gh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Vh,t)}translateY(t){return this.translateOnAxis(Hh,t)}translateZ(t){return this.translateOnAxis(Wh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ia.copy(t):ia.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),rs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qn.lookAt(rs,ia,this.up):Qn.lookAt(ia,rs,this.up),this.quaternion.setFromRotationMatrix(Qn),r&&(Qn.extractRotation(r.matrixWorld),lr.setFromRotationMatrix(Qn),this.quaternion.premultiply(lr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(At("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Xh),cr.child=t,this.dispatchEvent(cr),cr.child=null):At("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(fp),rl.child=t,this.dispatchEvent(rl),rl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Xh),cr.child=t,this.dispatchEvent(cr),cr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let s=this.children[n].getObjectByProperty(t,e);if(s!==void 0)return s}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rs,t,pp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rs,mp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,r=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*r,s[13]+=n-s[1]*e-s[5]*n-s[9]*r,s[14]+=r-s[2]*e-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),this.static!==!1&&(r.static=this.static),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(t.shapes,u)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(t.materials,this.material[c]));r.material=o}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(s(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),m=a(t.skeletons),p=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),m.length>0&&(n.skeletons=m),p.length>0&&(n.animations=p),_.length>0&&(n.nodes=_)}return n.object=r,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),t.pivot!==null&&(this.pivot=t.pivot.clone()),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}};ze.DEFAULT_UP=new F(0,1,0),ze.DEFAULT_MATRIX_AUTO_UPDATE=!0,ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var an=class extends ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},gp={type:"move"},wr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new an,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new an,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new an,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let d of t.hand.values()){let v=e.getJointPose(d,n),f=this._getHandJoint(l,d);v!==null&&(f.matrix.fromArray(v.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=v.radius),f.visible=v!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],m=h.position.distanceTo(u.position),p=.02,_=.005;l.inputState.pinching&&m>p+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&m<=p-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(gp)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new an;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ju={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},ra={h:0,s:0,l:0};function sl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+6*(t-i)*e:e<.5?t:e<2/3?i+6*(t-i)*(2/3-e):i}var Ut=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=we){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(255&t)/255,ee.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=ee.workingColorSpace){if(t=Ll(t,1),e=Ot(e,0,1),n=Ot(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=sl(a,s,t+1/3),this.g=sl(a,s,t),this.b=sl(a,s,t-1/3)}return ee.colorSpaceToWorking(this,r),this}setStyle(t,e=we){function n(s){s!==void 0&&parseFloat(s)<1&&Ct("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Ct("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);Ct("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=we){let n=Ju[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ct("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=si(t.r),this.g=si(t.g),this.b=si(t.b),this}copyLinearToSRGB(t){return this.r=xr(t.r),this.g=xr(t.g),this.b=xr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=we){return ee.workingToColorSpace(Xe.copy(this),t),65536*Math.round(Ot(255*Xe.r,0,255))+256*Math.round(Ot(255*Xe.g,0,255))+Math.round(Ot(255*Xe.b,0,255))}getHexString(t=we){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.workingToColorSpace(Xe.copy(this),e);let n=Xe.r,r=Xe.g,s=Xe.b,a=Math.max(n,r,s),o=Math.min(n,r,s),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-n)/u+2;break;case s:c=(n-r)/u+4}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.workingToColorSpace(Xe.copy(this),e),t.r=Xe.r,t.g=Xe.g,t.b=Xe.b,t}getStyle(t=we){ee.workingToColorSpace(Xe.copy(this),t);let e=Xe.r,n=Xe.g,r=Xe.b;return t!==we?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*e)},${Math.round(255*n)},${Math.round(255*r)})`}offsetHSL(t,e,n){return this.getHSL(mi),this.setHSL(mi.h+t,mi.s+e,mi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(mi),t.getHSL(ra);let n=us(mi.h,ra.h,e),r=us(mi.s,ra.s,e),s=us(mi.l,ra.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xe=new Ut;Ut.NAMES=Ju;var Vi=class extends ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},An=new F,ti=new F,al=new F,ei=new F,hr=new F,ur=new F,jh=new F,ol=new F,ll=new F,cl=new F,hl=new me,ul=new me,dl=new me,ri=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),An.subVectors(t,e),r.cross(An);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){An.subVectors(r,e),ti.subVectors(n,e),al.subVectors(t,e);let a=An.dot(An),o=An.dot(ti),c=An.dot(al),l=ti.dot(ti),h=ti.dot(al),u=a*l-o*o;if(u===0)return s.set(0,0,0),null;let m=1/u,p=(l*c-o*h)*m,_=(a*h-o*c)*m;return s.set(1-p-_,_,p)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,ei)!==null&&ei.x>=0&&ei.y>=0&&ei.x+ei.y<=1}static getInterpolation(t,e,n,r,s,a,o,c){return this.getBarycoord(t,e,n,r,ei)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,ei.x),c.addScaledVector(a,ei.y),c.addScaledVector(o,ei.z),c)}static getInterpolatedAttribute(t,e,n,r,s,a){return hl.setScalar(0),ul.setScalar(0),dl.setScalar(0),hl.fromBufferAttribute(t,e),ul.fromBufferAttribute(t,n),dl.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(hl,s.x),a.addScaledVector(ul,s.y),a.addScaledVector(dl,s.z),a}static isFrontFacing(t,e,n,r){return An.subVectors(n,e),ti.subVectors(t,e),An.cross(ti).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return An.subVectors(this.c,this.b),ti.subVectors(this.a,this.b),.5*An.cross(ti).length()}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,s=this.c,a,o;hr.subVectors(r,n),ur.subVectors(s,n),ol.subVectors(t,n);let c=hr.dot(ol),l=ur.dot(ol);if(c<=0&&l<=0)return e.copy(n);ll.subVectors(t,r);let h=hr.dot(ll),u=ur.dot(ll);if(h>=0&&u<=h)return e.copy(r);let m=c*u-h*l;if(m<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(hr,a);cl.subVectors(t,s);let p=hr.dot(cl),_=ur.dot(cl);if(_>=0&&p<=_)return e.copy(s);let d=p*l-c*_;if(d<=0&&l>=0&&_<=0)return o=l/(l-_),e.copy(n).addScaledVector(ur,o);let v=h*_-p*u;if(v<=0&&u-h>=0&&p-_>=0)return jh.subVectors(s,r),o=(u-h)/(u-h+(p-_)),e.copy(r).addScaledVector(jh,o);let f=1/(v+d+m);return a=d*f,o=m*f,e.copy(n).addScaledVector(hr,a).addScaledVector(ur,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ge=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Cn):Cn.fromBufferAttribute(s,a),Cn.applyMatrix4(t.matrixWorld),this.expandByPoint(Cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),sa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),sa.copy(n.boundingBox)),sa.applyMatrix4(t.matrixWorld),this.union(sa)}let r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Cn),Cn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ss),aa.subVectors(this.max,ss),dr.subVectors(t.a,ss),pr.subVectors(t.b,ss),mr.subVectors(t.c,ss),fi.subVectors(pr,dr),gi.subVectors(mr,pr),Fi.subVectors(dr,mr);let e=[0,-fi.z,fi.y,0,-gi.z,gi.y,0,-Fi.z,Fi.y,fi.z,0,-fi.x,gi.z,0,-gi.x,Fi.z,0,-Fi.x,-fi.y,fi.x,0,-gi.y,gi.x,0,-Fi.y,Fi.x,0];return!!pl(e,dr,pr,mr,aa)&&(e=[1,0,0,0,1,0,0,0,1],!!pl(e,dr,pr,mr,aa)&&(oa.crossVectors(fi,gi),e=[oa.x,oa.y,oa.z],pl(e,dr,pr,mr,aa)))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=.5*this.getSize(Cn).length()),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()||(ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ni)),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ni=[new F,new F,new F,new F,new F,new F,new F,new F],Cn=new F,sa=new Ge,dr=new F,pr=new F,mr=new F,fi=new F,gi=new F,Fi=new F,ss=new F,aa=new F,oa=new F,Oi=new F;function pl(i,t,e,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Oi.fromArray(i,s);let o=r.x*Math.abs(Oi.x)+r.y*Math.abs(Oi.y)+r.z*Math.abs(Oi.z),c=t.dot(Oi),l=e.dot(Oi),h=n.dot(Oi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var jf=_p();function _p(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[256|c]=32768,r[c]=24,r[256|c]=24):l<-14?(n[c]=1024>>-l-14,n[256|c]=1024>>-l-14|32768,r[c]=-l-1,r[256|c]=-l-1):l<=15?(n[c]=l+15<<10,n[256|c]=l+15<<10|32768,r[c]=13,r[256|c]=13):l<128?(n[c]=31744,n[256|c]=64512,r[c]=24,r[256|c]=24):(n[c]=31744,n[256|c]=64512,r[c]=13,r[256|c]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;!(8388608&l);)l<<=1,h-=8388608;l&=-8388609,h+=947912704,s[c]=l|h}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}var Re=new F,la=new ot,vp=0,$e=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Il,this.updateRanges=[],this.gpuType=Mn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)la.fromBufferAttribute(this,e),la.applyMatrix3(t),this.setXY(e,la.x,la.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix3(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=vr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ze(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=vr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=vr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=vr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=vr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),n=Ze(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),n=Ze(n,this.array),r=Ze(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),n=Ze(n,this.array),r=Ze(r,this.array),s=Ze(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Il&&(t.usage=this.usage),t}};var ys=class extends $e{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var xs=class extends $e{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var xt=class extends $e{constructor(t,e,n){super(new Float32Array(t),e,n)}},yp=new Ge,as=new F,ml=new F,yn=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):yp.setFromPoints(t).getCenter(n);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;as.subVectors(t,this.center);let e=as.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=.5*(n-this.radius);this.center.addScaledVector(as,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ml.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(as.copy(t.center).add(ml)),this.expandByPoint(as.copy(t.center).sub(ml))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},xp=0,gn=new kt,fl=new ze,fr=new F,sn=new Ge,os=new Ge,Be=new F,$t=class i extends kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=Ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new((function(e){for(let n=e.length-1;n>=0;--n)if(e[n]>=65535)return!0;return!1})(t)?xs:ys)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Bt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return gn.makeRotationFromQuaternion(t),this.applyMatrix4(gn),this}rotateX(t){return gn.makeRotationX(t),this.applyMatrix4(gn),this}rotateY(t){return gn.makeRotationY(t),this.applyMatrix4(gn),this}rotateZ(t){return gn.makeRotationZ(t),this.applyMatrix4(gn),this}translate(t,e,n){return gn.makeTranslation(t,e,n),this.applyMatrix4(gn),this}scale(t,e,n){return gn.makeScale(t,e,n),this.applyMatrix4(gn),this}lookAt(t){return fl.lookAt(t),fl.updateMatrix(),this.applyMatrix4(fl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fr).negate(),this.translate(fr.x,fr.y,fr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let r=0,s=t.length;r<s;r++){let a=t[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new xt(n,3))}else{let n=Math.min(t.length,e.count);for(let r=0;r<n;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&Ct("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ge);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)return At("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let s=e[n];sn.setFromBufferAttribute(s),this.morphTargetsRelative?(Be.addVectors(this.boundingBox.min,sn.min),this.boundingBox.expandByPoint(Be),Be.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(Be)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&At('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)return At("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new F,1/0);if(t){let n=this.boundingSphere.center;if(sn.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];os.setFromBufferAttribute(o),this.morphTargetsRelative?(Be.addVectors(sn.min,os.min),sn.expandByPoint(Be),Be.addVectors(sn.max,os.max),sn.expandByPoint(Be)):(sn.expandByPoint(os.min),sn.expandByPoint(os.max))}sn.getCenter(n);let r=0;for(let s=0,a=t.count;s<a;s++)Be.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(Be));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Be.fromBufferAttribute(o,l),c&&(fr.fromBufferAttribute(t,l),Be.add(fr)),r=Math.max(r,n.distanceToSquared(Be))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&At('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0)return void At("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $e(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let B=0;B<n.count;B++)o[B]=new F,c[B]=new F;let l=new F,h=new F,u=new F,m=new ot,p=new ot,_=new ot,d=new F,v=new F;function f(B,b,I){l.fromBufferAttribute(n,B),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,I),m.fromBufferAttribute(s,B),p.fromBufferAttribute(s,b),_.fromBufferAttribute(s,I),h.sub(l),u.sub(l),p.sub(m),_.sub(m);let w=1/(p.x*_.y-_.x*p.y);isFinite(w)&&(d.copy(h).multiplyScalar(_.y).addScaledVector(u,-p.y).multiplyScalar(w),v.copy(u).multiplyScalar(p.x).addScaledVector(h,-_.x).multiplyScalar(w),o[B].add(d),o[b].add(d),o[I].add(d),c[B].add(v),c[b].add(v),c[I].add(v))}let g=this.groups;g.length===0&&(g=[{start:0,count:t.count}]);for(let B=0,b=g.length;B<b;++B){let I=g[B],w=I.start;for(let C=w,S=w+I.count;C<S;C+=3)f(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let y=new F,E=new F,M=new F,T=new F;function D(B){M.fromBufferAttribute(r,B),T.copy(M);let b=o[B];y.copy(b),y.sub(M.multiplyScalar(M.dot(b))).normalize(),E.crossVectors(T,b);let I=E.dot(c[B])<0?-1:1;a.setXYZW(B,y.x,y.y,y.z,I)}for(let B=0,b=g.length;B<b;++B){let I=g[B],w=I.start;for(let C=w,S=w+I.count;C<S;C+=3)D(t.getX(C+0)),D(t.getX(C+1)),D(t.getX(C+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new $e(new Float32Array(3*e.count),3),this.setAttribute("normal",n);else for(let m=0,p=n.count;m<p;m++)n.setXYZ(m,0,0,0);let r=new F,s=new F,a=new F,o=new F,c=new F,l=new F,h=new F,u=new F;if(t)for(let m=0,p=t.count;m<p;m+=3){let _=t.getX(m+0),d=t.getX(m+1),v=t.getX(m+2);r.fromBufferAttribute(e,_),s.fromBufferAttribute(e,d),a.fromBufferAttribute(e,v),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),o.fromBufferAttribute(n,_),c.fromBufferAttribute(n,d),l.fromBufferAttribute(n,v),o.add(h),c.add(h),l.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(d,c.x,c.y,c.z),n.setXYZ(v,l.x,l.y,l.z)}else for(let m=0,p=e.count;m<p;m+=3)r.fromBufferAttribute(e,m+0),s.fromBufferAttribute(e,m+1),a.fromBufferAttribute(e,m+2),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),n.setXYZ(m+0,h.x,h.y,h.z),n.setXYZ(m+1,h.x,h.y,h.z),n.setXYZ(m+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Be.fromBufferAttribute(t,e),Be.normalize(),t.setXYZ(e,Be.x,Be.y,Be.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,m=new l.constructor(c.length*h),p=0,_=0;for(let d=0,v=c.length;d<v;d++){p=o.isInterleavedBufferAttribute?c[d]*o.data.stride+o.offset:c[d]*h;for(let f=0;f<h;f++)m[_++]=l[p++]}return new $e(m,h,u)}if(this.index===null)return Ct("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let o in r){let c=t(r[o],n);e.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let h=0,u=l.length;h<u;h++){let m=t(l[h],n);c.push(m)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,m=l.length;u<m;u++){let p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(r[c]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let r=t.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(e))}let s=t.morphAttributes;for(let l in s){let h=[],u=s[l];for(let m=0,p=u.length;m<p;m++)h.push(u[m].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};var qf=new F;var Mp=0,oi=class extends kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=Ji(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ki,this.stencilZFail=ki,this.stencilZPass=ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ct(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];r!==void 0?r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n:Ct(`Material: '${e}' is not a property of THREE.${this.type}.`)}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function r(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ki&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ki&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ki&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),e){let s=r(t.textures),a=r(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Yf=new F,Zf=new F,Jf=new F,Kf=new ot,$f=new ot,Qf=new kt,t0=new F,e0=new F,n0=new F,i0=new ot,r0=new ot,s0=new ot;var a0=new F,o0=new F;var ii=new F,gl=new F,ca=new F,_i=new F,_l=new F,ha=new F,vl=new F,Gn=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ii.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ii.copy(this.origin).addScaledVector(this.direction,e),ii.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){gl.copy(t).add(e).multiplyScalar(.5),ca.copy(e).sub(t).normalize(),_i.copy(this.origin).sub(gl);let s=.5*t.distanceTo(e),a=-this.direction.dot(ca),o=_i.dot(this.direction),c=-_i.dot(ca),l=_i.lengthSq(),h=Math.abs(1-a*a),u,m,p,_;if(h>0)if(u=a*c-o,m=a*o-c,_=s*h,u>=0)if(m>=-_)if(m<=_){let d=1/h;u*=d,m*=d,p=u*(u+a*m+2*o)+m*(a*u+m+2*c)+l}else m=s,u=Math.max(0,-(a*m+o)),p=-u*u+m*(m+2*c)+l;else m=-s,u=Math.max(0,-(a*m+o)),p=-u*u+m*(m+2*c)+l;else m<=-_?(u=Math.max(0,-(-a*s+o)),m=u>0?-s:Math.min(Math.max(-s,-c),s),p=-u*u+m*(m+2*c)+l):m<=_?(u=0,m=Math.min(Math.max(-s,-c),s),p=m*(m+2*c)+l):(u=Math.max(0,-(a*s+o)),m=u>0?s:Math.min(Math.max(-s,-c),s),p=-u*u+m*(m+2*c)+l);else m=a>0?-s:s,u=Math.max(0,-(a*m+o)),p=-u*u+m*(m+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(gl).addScaledVector(ca,m),p}intersectSphere(t,e){ii.subVectors(t.center,this.origin);let n=ii.dot(this.direction),r=ii.dot(ii)-n*n,s=t.radius*t.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return!(t.radius<0)&&this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0?!0:t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,m=this.origin;return l>=0?(n=(t.min.x-m.x)*l,r=(t.max.x-m.x)*l):(n=(t.max.x-m.x)*l,r=(t.min.x-m.x)*l),h>=0?(s=(t.min.y-m.y)*h,a=(t.max.y-m.y)*h):(s=(t.max.y-m.y)*h,a=(t.min.y-m.y)*h),n>a||s>r?null:((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(t.min.z-m.z)*u,c=(t.max.z-m.z)*u):(o=(t.max.z-m.z)*u,c=(t.min.z-m.z)*u),n>c||o>r?null:((o>n||n!=n)&&(n=o),(c<r||r!=r)&&(r=c),r<0?null:this.at(n>=0?n:r,e)))}intersectsBox(t){return this.intersectBox(t,ii)!==null}intersectTriangle(t,e,n,r,s){_l.subVectors(e,t),ha.subVectors(n,t),vl.crossVectors(_l,ha);let a,o=this.direction.dot(vl);if(o>0){if(r)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}_i.subVectors(this.origin,t);let c=a*this.direction.dot(ha.crossVectors(_i,ha));if(c<0)return null;let l=a*this.direction.dot(_l.cross(_i));if(l<0||c+l>o)return null;let h=-a*_i.dot(vl);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Hi=class extends oi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},qh=new kt,Bi=new Gn,ua=new yn,Yh=new F,da=new F,pa=new F,ma=new F,yl=new F,fa=new F,Zh=new F,ga=new F,se=class extends ze{constructor(t=new $t,e=new Hi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,e=Object.keys(t);if(e.length>0){let n=t[e[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=n.length;r<s;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(s&&o){fa.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=o[c],u=s[c];h!==0&&(yl.fromBufferAttribute(u,t),a?fa.addScaledVector(yl,h):fa.addScaledVector(yl.sub(e),h))}e.add(fa)}return e}raycast(t,e){let n=this.geometry,r=this.material,s=this.matrixWorld;if(r!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),ua.copy(n.boundingSphere),ua.applyMatrix4(s),Bi.copy(t.ray).recast(t.near),ua.containsPoint(Bi.origin)===!1&&(Bi.intersectSphere(ua,Yh)===null||Bi.origin.distanceToSquared(Yh)>(t.far-t.near)**2))return;qh.copy(s).invert(),Bi.copy(t.ray).applyMatrix4(qh),n.boundingBox!==null&&Bi.intersectsBox(n.boundingBox)===!1||this._computeIntersections(t,e,Bi)}}_computeIntersections(t,e,n){let r,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,m=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,d=m.length;_<d;_++){let v=m[_],f=a[v.materialIndex];for(let g=Math.max(v.start,p.start),y=Math.min(o.count,Math.min(v.start+v.count,p.start+p.count));g<y;g+=3)r=_a(this,f,t,n,l,h,u,o.getX(g),o.getX(g+1),o.getX(g+2)),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=v.materialIndex,e.push(r))}else for(let _=Math.max(0,p.start),d=Math.min(o.count,p.start+p.count);_<d;_+=3)r=_a(this,a,t,n,l,h,u,o.getX(_),o.getX(_+1),o.getX(_+2)),r&&(r.faceIndex=Math.floor(_/3),e.push(r));else if(c!==void 0)if(Array.isArray(a))for(let _=0,d=m.length;_<d;_++){let v=m[_],f=a[v.materialIndex];for(let g=Math.max(v.start,p.start),y=Math.min(c.count,Math.min(v.start+v.count,p.start+p.count));g<y;g+=3)r=_a(this,f,t,n,l,h,u,g,g+1,g+2),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=v.materialIndex,e.push(r))}else for(let _=Math.max(0,p.start),d=Math.min(c.count,p.start+p.count);_<d;_+=3)r=_a(this,a,t,n,l,h,u,_,_+1,_+2),r&&(r.faceIndex=Math.floor(_/3),e.push(r))}};function _a(i,t,e,n,r,s,a,o,c,l){i.getVertexPosition(o,da),i.getVertexPosition(c,pa),i.getVertexPosition(l,ma);let h=(function(u,m,p,_,d,v,f,g){let y;if(y=m.side===1?_.intersectTriangle(f,v,d,!0,g):_.intersectTriangle(d,v,f,m.side===0,g),y===null)return null;ga.copy(g),ga.applyMatrix4(u.matrixWorld);let E=p.ray.origin.distanceTo(ga);return E<p.near||E>p.far?null:{distance:E,point:ga.clone(),object:u}})(i,t,e,n,da,pa,ma,Zh);if(h){let u=new F;ri.getBarycoord(Zh,da,pa,ma,u),r&&(h.uv=ri.getInterpolatedAttribute(r,o,c,l,u,new ot)),s&&(h.uv1=ri.getInterpolatedAttribute(s,o,c,l,u,new ot)),a&&(h.normal=ri.getInterpolatedAttribute(a,o,c,l,u,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let m={a:o,b:c,c:l,normal:new F,materialIndex:0};ri.getNormal(da,pa,ma,m.normal),h.face=m,h.barycoord=u}return h}var l0=new F,c0=new me,h0=new me,u0=new F,d0=new kt,p0=new F,m0=new yn,f0=new kt,g0=new Gn;var Ms=class extends Je{constructor(t=null,e=1,n=1,r,s,a,o,c,l=1003,h=1003,u,m){super(null,a,o,c,l,h,r,s,u,m),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},_0=new kt,v0=new kt;var Ss=class extends $e{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},gr=new kt,Jh=new kt,va=[],Kh=new Ge,Sp=new kt,ls=new se,cs=new yn,bs=class extends se{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ss(new Float32Array(16*n),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Sp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ge),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gr),Kh.copy(t.boundingBox).applyMatrix4(gr),this.boundingBox.union(Kh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new yn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gr),cs.copy(t.boundingSphere).applyMatrix4(gr),this.boundingSphere.union(cs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=t.previousInstanceMatrix.clone()),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,3*t)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,16*t)}getMorphAt(t,e){let n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=t*(n.length+1)+1;for(let a=0;a<n.length;a++)n[a]=r[s+a]}raycast(t,e){let n=this.matrixWorld,r=this.count;if(ls.geometry=this.geometry,ls.material=this.material,ls.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cs.copy(this.boundingSphere),cs.applyMatrix4(n),t.ray.intersectsSphere(cs)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,gr),Jh.multiplyMatrices(n,gr),ls.matrixWorld=Jh,ls.raycast(t,va);for(let a=0,o=va.length;a<o;a++){let c=va[a];c.instanceId=s,c.object=this,e.push(c)}va.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ss(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),e.toArray(this.instanceColor.array,3*t)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,16*t)}setMorphAt(t,e){let n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ms(new Float32Array(r*this.count),r,this.count,To,Mn));let s=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=r*t;s[c]=o,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},xl=new F,bp=new F,Tp=new Bt,_n=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let r=xl.subVectors(n,e).cross(bp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(xl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Tp.getNormalMatrix(t),r=this.coplanarPoint(xl).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},zi=new yn,Ep=new ot(.5,.5),ya=new F,Mi=class{constructor(t=new _n,e=new _n,n=new _n,r=new _n,s=new _n,a=new _n){this.planes=[t,e,n,r,s,a]}set(t,e,n,r,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2e3,n=!1){let r=this.planes,s=t.elements,a=s[0],o=s[1],c=s[2],l=s[3],h=s[4],u=s[5],m=s[6],p=s[7],_=s[8],d=s[9],v=s[10],f=s[11],g=s[12],y=s[13],E=s[14],M=s[15];if(r[0].setComponents(l-a,p-h,f-_,M-g).normalize(),r[1].setComponents(l+a,p+h,f+_,M+g).normalize(),r[2].setComponents(l+o,p+u,f+d,M+y).normalize(),r[3].setComponents(l-o,p-u,f-d,M-y).normalize(),n)r[4].setComponents(c,m,v,E).normalize(),r[5].setComponents(l-c,p-m,f-v,M-E).normalize();else if(r[4].setComponents(l-c,p-m,f-v,M-E).normalize(),e===ai)r[5].setComponents(l+c,p+m,f+v,M+E).normalize();else{if(e!==Mr)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);r[5].setComponents(c,m,v,E).normalize()}return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),zi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),zi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(zi)}intersectsSprite(t){zi.center.set(0,0,0);let e=Ep.distanceTo(t.center);return zi.radius=.7071067811865476+e,zi.applyMatrix4(t.matrixWorld),this.intersectsSphere(zi)}intersectsSphere(t){let e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let r=e[n];if(ya.x=r.normal.x>0?t.max.x:t.min.x,ya.y=r.normal.y>0?t.max.y:t.min.y,ya.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(ya)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Un=new kt,Fn=new Mi,Ua=class i{constructor(){this.coordinateSystem=ai}intersectsObject(t,e){if(!e.isArrayCamera||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let r=e.cameras[n];if(Un.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Fn.setFromProjectionMatrix(Un,r.coordinateSystem,r.reversedDepth),Fn.intersectsObject(t))return!0}return!1}intersectsSprite(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let r=e.cameras[n];if(Un.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Fn.setFromProjectionMatrix(Un,r.coordinateSystem,r.reversedDepth),Fn.intersectsSprite(t))return!0}return!1}intersectsSphere(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let r=e.cameras[n];if(Un.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Fn.setFromProjectionMatrix(Un,r.coordinateSystem,r.reversedDepth),Fn.intersectsSphere(t))return!0}return!1}intersectsBox(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let r=e.cameras[n];if(Un.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Fn.setFromProjectionMatrix(Un,r.coordinateSystem,r.reversedDepth),Fn.intersectsBox(t))return!0}return!1}containsPoint(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let r=e.cameras[n];if(Un.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Fn.setFromProjectionMatrix(Un,r.coordinateSystem,r.reversedDepth),Fn.containsPoint(t))return!0}return!1}clone(){return new i}};var Dl=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,r){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=t,o.count=e,o.z=n,o.index=r}reset(){this.list.length=0,this.index=0}},y0=new kt,x0=new Ut(1,1,1),M0=new Mi,S0=new Ua,b0=new Ge,T0=new yn,E0=new F,w0=new F,A0=new F,C0=new Dl,R0=new se;var P0=new F,I0=new F,L0=new kt,D0=new Gn,N0=new yn,U0=new F,F0=new F;var O0=new F,B0=new F;var z0=new kt,k0=new Gn,G0=new yn,V0=new F;var Ts=class extends Je{constructor(t=[],e=301,n,r,s,a,o,c,l,h){super(t,e,n,r,s,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Rn=class extends Je{constructor(t,e,n,r,s,a,o,c,l){super(t,e,n,r,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Si=class extends Je{constructor(t,e,n=1014,r,s,a,o=1003,c=1003,l,h=1026,u=1){if(h!==Ai&&h!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:t,height:e,depth:u},r,s,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Tr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Fa=class extends Si{constructor(t,e=1014,n=301,r,s,a=1003,o=1003,c,l=1026){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,r,s,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Es=class extends Je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Pn=class i extends $t{constructor(t=1,e=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],h=[],u=[],m=0,p=0;function _(d,v,f,g,y,E,M,T,D,B,b){let I=E/D,w=M/B,C=E/2,S=M/2,P=T/2,L=D+1,z=B+1,O=0,et=0,K=new F;for(let J=0;J<z;J++){let tt=J*w-S;for(let H=0;H<L;H++){let V=H*I-C;K[d]=V*g,K[v]=tt*y,K[f]=P,l.push(K.x,K.y,K.z),K[d]=0,K[v]=0,K[f]=T>0?1:-1,h.push(K.x,K.y,K.z),u.push(H/D),u.push(1-J/B),O+=1}}for(let J=0;J<B;J++)for(let tt=0;tt<D;tt++){let H=m+tt+L*J,V=m+tt+L*(J+1),j=m+(tt+1)+L*(J+1),Y=m+(tt+1)+L*J;c.push(H,V,Y),c.push(V,j,Y),et+=6}o.addGroup(p,et,b),p+=et,m+=O}_("z","y","x",-1,-1,n,e,t,a,s,0),_("z","y","x",1,-1,n,e,-t,a,s,1),_("x","z","y",1,1,t,n,e,r,a,2),_("x","z","y",1,-1,t,n,-e,r,a,3),_("x","y","z",1,-1,t,e,n,r,s,4),_("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new xt(l,3)),this.setAttribute("normal",new xt(h,3)),this.setAttribute("uv",new xt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Oa=class i extends $t{constructor(t=1,e=1,n=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:r,heightSegments:s},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));let a=[],o=[],c=[],l=[],h=e/2,u=Math.PI/2*t,m=e,p=2*u+m,_=2*n+s,d=r+1,v=new F,f=new F;for(let g=0;g<=_;g++){let y=0,E=0,M=0,T=0;if(g<=n){let b=g/n,I=b*Math.PI/2;E=-h-t*Math.cos(I),M=t*Math.sin(I),T=-t*Math.cos(I),y=b*u}else if(g<=n+s){let b=(g-n)/s;E=b*e-h,M=t,T=0,y=u+b*m}else{let b=(g-n-s)/n,I=b*Math.PI/2;E=h+t*Math.sin(I),M=t*Math.cos(I),T=t*Math.sin(I),y=u+m+b*u}let D=Math.max(0,Math.min(1,y/p)),B=0;g===0?B=.5/r:g===_&&(B=-.5/r);for(let b=0;b<=r;b++){let I=b/r,w=I*Math.PI*2,C=Math.sin(w),S=Math.cos(w);f.x=-M*S,f.y=E,f.z=M*C,o.push(f.x,f.y,f.z),v.set(-M*S,T,M*C),v.normalize(),c.push(v.x,v.y,v.z),l.push(I+B,D)}if(g>0){let b=(g-1)*d;for(let I=0;I<r;I++){let w=b+I,C=b+I+1,S=g*d+I,P=g*d+I+1;a.push(w,C,S),a.push(C,P,S)}}}this.setIndex(a),this.setAttribute("position",new xt(o,3)),this.setAttribute("normal",new xt(c,3)),this.setAttribute("uv",new xt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ar=class i extends $t{constructor(t=1,e=32,n=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:r},e=Math.max(3,e);let s=[],a=[],o=[],c=[],l=new F,h=new ot;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,m=3;u<=e;u++,m+=3){let p=n+u/e*r;l.x=t*Math.cos(p),l.y=t*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[m]/t+1)/2,h.y=(a[m+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new xt(a,3)),this.setAttribute("normal",new xt(o,3)),this.setAttribute("uv",new xt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Wi=class i extends $t{constructor(t=1,e=1,n=1,r=32,s=1,a=!1,o=0,c=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],m=[],p=[],_=0,d=[],v=n/2,f=0;function g(y){let E=_,M=new ot,T=new F,D=0,B=y===!0?t:e,b=y===!0?1:-1;for(let w=1;w<=r;w++)u.push(0,v*b,0),m.push(0,b,0),p.push(.5,.5),_++;let I=_;for(let w=0;w<=r;w++){let C=w/r*c+o,S=Math.cos(C),P=Math.sin(C);T.x=B*P,T.y=v*b,T.z=B*S,u.push(T.x,T.y,T.z),m.push(0,b,0),M.x=.5*S+.5,M.y=.5*P*b+.5,p.push(M.x,M.y),_++}for(let w=0;w<r;w++){let C=E+w,S=I+w;y===!0?h.push(S,S+1,C):h.push(S+1,S,C),D+=3}l.addGroup(f,D,y===!0?1:2),f+=D}(function(){let y=new F,E=new F,M=0,T=(e-t)/n;for(let D=0;D<=s;D++){let B=[],b=D/s,I=b*(e-t)+t;for(let w=0;w<=r;w++){let C=w/r,S=C*c+o,P=Math.sin(S),L=Math.cos(S);E.x=I*P,E.y=-b*n+v,E.z=I*L,u.push(E.x,E.y,E.z),y.set(P,T,L).normalize(),m.push(y.x,y.y,y.z),p.push(C,1-b),B.push(_++)}d.push(B)}for(let D=0;D<r;D++)for(let B=0;B<s;B++){let b=d[B][D],I=d[B+1][D],w=d[B+1][D+1],C=d[B][D+1];(t>0||B!==0)&&(h.push(b,I,C),M+=3),(e>0||B!==s-1)&&(h.push(I,w,C),M+=3)}l.addGroup(f,M,0),f+=M})(),a===!1&&(t>0&&g(!0),e>0&&g(!1)),this.setIndex(h),this.setAttribute("position",new xt(u,3)),this.setAttribute("normal",new xt(m,3)),this.setAttribute("uv",new xt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ba=class i extends Wi{constructor(t=1,e=1,n=32,r=1,s=!1,a=0,o=2*Math.PI){super(0,t,e,n,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},bi=class i extends $t{constructor(t=[],e=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:r};let s=[],a=[];function o(p,_,d,v){let f=v+1,g=[];for(let y=0;y<=f;y++){g[y]=[];let E=p.clone().lerp(d,y/f),M=_.clone().lerp(d,y/f),T=f-y;for(let D=0;D<=T;D++)g[y][D]=D===0&&y===f?E:E.clone().lerp(M,D/T)}for(let y=0;y<f;y++)for(let E=0;E<2*(f-y)-1;E++){let M=Math.floor(E/2);E%2==0?(c(g[y][M+1]),c(g[y+1][M]),c(g[y][M])):(c(g[y][M+1]),c(g[y+1][M+1]),c(g[y+1][M]))}}function c(p){s.push(p.x,p.y,p.z)}function l(p,_){let d=3*p;_.x=t[d+0],_.y=t[d+1],_.z=t[d+2]}function h(p,_,d,v){v<0&&p.x===1&&(a[_]=p.x-1),d.x===0&&d.z===0&&(a[_]=v/2/Math.PI+.5)}function u(p){return Math.atan2(p.z,-p.x)}function m(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}(function(p){let _=new F,d=new F,v=new F;for(let f=0;f<e.length;f+=3)l(e[f+0],_),l(e[f+1],d),l(e[f+2],v),o(_,d,v,p)})(r),(function(p){let _=new F;for(let d=0;d<s.length;d+=3)_.x=s[d+0],_.y=s[d+1],_.z=s[d+2],_.normalize().multiplyScalar(p),s[d+0]=_.x,s[d+1]=_.y,s[d+2]=_.z})(n),(function(){let p=new F;for(let _=0;_<s.length;_+=3){p.x=s[_+0],p.y=s[_+1],p.z=s[_+2];let d=u(p)/2/Math.PI+.5,v=m(p)/Math.PI+.5;a.push(d,1-v)}(function(){let _=new F,d=new F,v=new F,f=new F,g=new ot,y=new ot,E=new ot;for(let M=0,T=0;M<s.length;M+=9,T+=6){_.set(s[M+0],s[M+1],s[M+2]),d.set(s[M+3],s[M+4],s[M+5]),v.set(s[M+6],s[M+7],s[M+8]),g.set(a[T+0],a[T+1]),y.set(a[T+2],a[T+3]),E.set(a[T+4],a[T+5]),f.copy(_).add(d).add(v).divideScalar(3);let D=u(f);h(g,T+0,_,D),h(y,T+2,d,D),h(E,T+4,v,D)}})(),(function(){for(let _=0;_<a.length;_+=6){let d=a[_+0],v=a[_+2],f=a[_+4],g=Math.max(d,v,f),y=Math.min(d,v,f);g>.9&&y<.1&&(d<.2&&(a[_+0]+=1),v<.2&&(a[_+2]+=1),f<.2&&(a[_+4]+=1))}})()})(),this.setAttribute("position",new xt(s,3)),this.setAttribute("normal",new xt(s.slice(),3)),this.setAttribute("uv",new xt(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},za=class i extends bi{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,r=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},xa=new F,Ma=new F,Ml=new F,Sa=new ri,ka=class extends $t{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let r=Math.pow(10,4),s=Math.cos(yr*e),a=t.getIndex(),o=t.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),m={},p=[];for(let _=0;_<c;_+=3){a?(l[0]=a.getX(_),l[1]=a.getX(_+1),l[2]=a.getX(_+2)):(l[0]=_,l[1]=_+1,l[2]=_+2);let{a:d,b:v,c:f}=Sa;if(d.fromBufferAttribute(o,l[0]),v.fromBufferAttribute(o,l[1]),f.fromBufferAttribute(o,l[2]),Sa.getNormal(Ml),u[0]=`${Math.round(d.x*r)},${Math.round(d.y*r)},${Math.round(d.z*r)}`,u[1]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,u[2]=`${Math.round(f.x*r)},${Math.round(f.y*r)},${Math.round(f.z*r)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let g=0;g<3;g++){let y=(g+1)%3,E=u[g],M=u[y],T=Sa[h[g]],D=Sa[h[y]],B=`${E}_${M}`,b=`${M}_${E}`;b in m&&m[b]?(Ml.dot(m[b].normal)<=s&&(p.push(T.x,T.y,T.z),p.push(D.x,D.y,D.z)),m[b]=null):B in m||(m[B]={index0:l[g],index1:l[y],normal:Ml.clone()})}}for(let _ in m)if(m[_]){let{index0:d,index1:v}=m[_];xa.fromBufferAttribute(o,d),Ma.fromBufferAttribute(o,v),p.push(xa.x,xa.y,xa.z),p.push(Ma.x,Ma.y,Ma.z)}this.setAttribute("position",new xt(p,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},hn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ct("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,r=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),s+=n.distanceTo(r),e.push(s),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),r=0,s=n.length,a;a=e||t*n[s-1];let o,c=0,l=s-1;for(;c<=l;)if(r=Math.floor(c+(l-c)/2),o=n[r]-a,o<0)c=r+1;else{if(!(o>0)){l=r;break}l=r-1}if(r=l,n[r]===a)return r/(s-1);let h=n[r];return(r+(a-h)/(n[r+1]-h))/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),c=e||(a.isVector2?new ot:new F);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new F,r=[],s=[],a=[],o=new F,c=new kt;for(let p=0;p<=t;p++){let _=p/t;r[p]=this.getTangentAt(_,new F)}s[0]=new F,a[0]=new F;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),m=Math.abs(r[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),m<=l&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let p=1;p<=t;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(Ot(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(c.makeRotationAxis(o,_))}a[p].crossVectors(r[p],s[p])}if(e===!0){let p=Math.acos(Ot(s[0].dot(s[t]),-1,1));p/=t,r[0].dot(o.crossVectors(s[0],s[t]))>0&&(p=-p);for(let _=1;_<=t;_++)s[_].applyMatrix4(c.makeRotationAxis(r[_],p*_)),a[_].crossVectors(r[_],s[_])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Cr=class extends hn{constructor(t=0,e=0,n=1,r=1,s=0,a=2*Math.PI,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new ot){let n=e,r=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(s=a?0:r),this.aClockwise!==!0||a||(s===r?s=-r:s-=r);let o=this.aStartAngle+t*s,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),m=c-this.aX,p=l-this.aY;c=m*h-p*u+this.aX,l=m*u+p*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ga=class extends Cr{constructor(t,e,n,r,s,a){super(t,e,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Wc(){let i=0,t=0,e=0,n=0;function r(s,a,o,c){i=s,t=o,e=-3*s+3*a-2*o-c,n=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,l){r(a,o,l*(o-s),l*(c-a))},initNonuniformCatmullRom:function(s,a,o,c,l,h,u){let m=(a-s)/l-(o-s)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+u)+(c-o)/u;m*=h,p*=h,r(a,o,m,p)},calc:function(s){let a=s*s;return i+t*s+e*a+n*(a*s)}}}var ba=new F,Sl=new Wc,bl=new Wc,Tl=new Wc,Rr=class extends hn{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new F){let n=e,r=this.points,s=r.length,a=(s-(this.closed?0:1))*t,o,c,l=Math.floor(a),h=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/s)+1)*s:h===0&&l===s-1&&(l=s-2,h=1),this.closed||l>0?o=r[(l-1)%s]:(ba.subVectors(r[0],r[1]).add(r[0]),o=ba);let u=r[l%s],m=r[(l+1)%s];if(this.closed||l+2<s?c=r[(l+2)%s]:(ba.subVectors(r[s-1],r[s-2]).add(r[s-1]),c=ba),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,_=Math.pow(o.distanceToSquared(u),p),d=Math.pow(u.distanceToSquared(m),p),v=Math.pow(m.distanceToSquared(c),p);d<1e-4&&(d=1),_<1e-4&&(_=d),v<1e-4&&(v=d),Sl.initNonuniformCatmullRom(o.x,u.x,m.x,c.x,_,d,v),bl.initNonuniformCatmullRom(o.y,u.y,m.y,c.y,_,d,v),Tl.initNonuniformCatmullRom(o.z,u.z,m.z,c.z,_,d,v)}else this.curveType==="catmullrom"&&(Sl.initCatmullRom(o.x,u.x,m.x,c.x,this.tension),bl.initCatmullRom(o.y,u.y,m.y,c.y,this.tension),Tl.initCatmullRom(o.z,u.z,m.z,c.z,this.tension));return n.set(Sl.calc(h),bl.calc(h),Tl.calc(h)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new F().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function $h(i,t,e,n,r){let s=.5*(n-t),a=.5*(r-e),o=i*i;return(2*e-2*n+s+a)*(i*o)+(-3*e+3*n-2*s-a)*o+s*i+e}function ds(i,t,e,n){return(function(r,s){let a=1-r;return a*a*s})(i,t)+(function(r,s){return 2*(1-r)*r*s})(i,e)+(function(r,s){return r*r*s})(i,n)}function ps(i,t,e,n,r){return(function(s,a){let o=1-s;return o*o*o*a})(i,t)+(function(s,a){let o=1-s;return 3*o*o*s*a})(i,e)+(function(s,a){return 3*(1-s)*s*s*a})(i,n)+(function(s,a){return s*s*s*a})(i,r)}var ws=class extends hn{constructor(t=new ot,e=new ot,n=new ot,r=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new ot){let n=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(ps(t,r.x,s.x,a.x,o.x),ps(t,r.y,s.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Va=class extends hn{constructor(t=new F,e=new F,n=new F,r=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new F){let n=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(ps(t,r.x,s.x,a.x,o.x),ps(t,r.y,s.y,a.y,o.y),ps(t,r.z,s.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},As=class extends hn{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ha=class extends hn{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Cs=class extends hn{constructor(t=new ot,e=new ot,n=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ot){let n=e,r=this.v0,s=this.v1,a=this.v2;return n.set(ds(t,r.x,s.x,a.x),ds(t,r.y,s.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Rs=class extends hn{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){let n=e,r=this.v0,s=this.v1,a=this.v2;return n.set(ds(t,r.x,s.x,a.x),ds(t,r.y,s.y,a.y),ds(t,r.z,s.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ps=class extends hn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){let n=e,r=this.points,s=(r.length-1)*t,a=Math.floor(s),o=s-a,c=r[a===0?a:a-1],l=r[a],h=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set($h(o,c.x,l.x,h.x,u.x),$h(o,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new ot().fromArray(r))}return this}},Wa=Object.freeze({__proto__:null,ArcCurve:Ga,CatmullRomCurve3:Rr,CubicBezierCurve:ws,CubicBezierCurve3:Va,EllipseCurve:Cr,LineCurve:As,LineCurve3:Ha,QuadraticBezierCurve:Cs,QuadraticBezierCurve3:Rs,SplineCurve:Ps}),Xa=class extends hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Wa[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,r=this.curves.length;n<r;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?2*t:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(new Wa[r.type]().fromJSON(r))}return this}},Is=class extends Xa{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new As(this.currentPoint.clone(),new ot(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,r){let s=new Cs(this.currentPoint.clone(),new ot(t,e),new ot(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(t,e,n,r,s,a){let o=new ws(this.currentPoint.clone(),new ot(t,e),new ot(n,r),new ot(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ps(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,r,s,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,r,s,a),this}absarc(t,e,n,r,s,a){return this.absellipse(t,e,n,n,r,s,a),this}ellipse(t,e,n,r,s,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,r,s,a,o,c),this}absellipse(t,e,n,r,s,a,o,c){let l=new Cr(t,e,n,r,s,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},un=class extends Is{constructor(t){super(t),this.uuid=Ji(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,r=this.holes.length;n<r;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(new Is().fromJSON(r))}return this}};function wp(i,t,e=2){let n=t&&t.length,r=n?t[0]*e:i.length,s=Qh(i,0,r,e,!0),a=[];if(!s||s.next===s.prev)return a;let o,c,l;if(n&&(s=(function(h,u,m,p){let _=[];for(let d=0,v=u.length;d<v;d++){let f=Qh(h,u[d]*p,d<v-1?u[d+1]*p:h.length,p,!1);f===f.next&&(f.steiner=!0),_.push(Np(f))}_.sort(Ip);for(let d=0;d<_.length;d++)m=Lp(_[d],m);return m})(i,t,s,e)),i.length>80*e){o=i[0],c=i[1];let h=o,u=c;for(let m=e;m<r;m+=e){let p=i[m],_=i[m+1];p<o&&(o=p),_<c&&(c=_),p>h&&(h=p),_>u&&(u=_)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return Ls(s,a,e,o,c,l,0),a}function Qh(i,t,e,n,r){let s;if(r===(function(a,o,c,l){let h=0;for(let u=o,m=c-l;u<c;u+=l)h+=(a[m]-a[u])*(a[u+1]+a[m+1]),m=u;return h})(i,t,e,n)>0)for(let a=t;a<e;a+=n)s=tu(a/n|0,i[a],i[a+1],s);else for(let a=e-n;a>=t;a-=n)s=tu(a/n|0,i[a],i[a+1],s);return s&&Pr(s,s.next)&&(Ns(s),s=s.next),s}function Xi(i,t){if(!i)return i;t||(t=i);let e,n=i;do if(e=!1,n.steiner||!Pr(n,n.next)&&Me(n.prev,n,n.next)!==0)n=n.next;else{if(Ns(n),n=t=n.prev,n===n.next)break;e=!0}while(e||n!==t);return t}function Ls(i,t,e,n,r,s,a){if(!i)return;!a&&s&&(function(c,l,h,u){let m=c;do m.z===0&&(m.z=Nl(m.x,m.y,l,h,u)),m.prevZ=m.prev,m.nextZ=m.next,m=m.next;while(m!==c);m.prevZ.nextZ=null,m.prevZ=null,(function(p){let _,d=1;do{let v,f=p;p=null;let g=null;for(_=0;f;){_++;let y=f,E=0;for(let T=0;T<d&&(E++,y=y.nextZ,y);T++);let M=d;for(;E>0||M>0&&y;)E!==0&&(M===0||!y||f.z<=y.z)?(v=f,f=f.nextZ,E--):(v=y,y=y.nextZ,M--),g?g.nextZ=v:p=v,v.prevZ=g,g=v;f=y}g.nextZ=null,d*=2}while(_>1)})(m)})(i,n,r,s);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(s?Cp(i,n,r,s):Ap(i))t.push(c.i,i.i,l.i),Ns(i),i=l.next,o=l.next;else if((i=l)===o){a?a===1?Ls(i=Rp(Xi(i),t),t,e,n,r,s,2):a===2&&Pp(i,t,e,n,r,s):Ls(Xi(i),t,e,n,r,s,1);break}}}function Ap(i){let t=i.prev,e=i,n=i.next;if(Me(t,e,n)>=0)return!1;let r=t.x,s=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=Math.min(r,s,a),u=Math.min(o,c,l),m=Math.max(r,s,a),p=Math.max(o,c,l),_=n.next;for(;_!==t;){if(_.x>=h&&_.x<=m&&_.y>=u&&_.y<=p&&hs(r,o,s,c,a,l,_.x,_.y)&&Me(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function Cp(i,t,e,n){let r=i.prev,s=i,a=i.next;if(Me(r,s,a)>=0)return!1;let o=r.x,c=s.x,l=a.x,h=r.y,u=s.y,m=a.y,p=Math.min(o,c,l),_=Math.min(h,u,m),d=Math.max(o,c,l),v=Math.max(h,u,m),f=Nl(p,_,t,e,n),g=Nl(d,v,t,e,n),y=i.prevZ,E=i.nextZ;for(;y&&y.z>=f&&E&&E.z<=g;){if(y.x>=p&&y.x<=d&&y.y>=_&&y.y<=v&&y!==r&&y!==a&&hs(o,h,c,u,l,m,y.x,y.y)&&Me(y.prev,y,y.next)>=0||(y=y.prevZ,E.x>=p&&E.x<=d&&E.y>=_&&E.y<=v&&E!==r&&E!==a&&hs(o,h,c,u,l,m,E.x,E.y)&&Me(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;y&&y.z>=f;){if(y.x>=p&&y.x<=d&&y.y>=_&&y.y<=v&&y!==r&&y!==a&&hs(o,h,c,u,l,m,y.x,y.y)&&Me(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;E&&E.z<=g;){if(E.x>=p&&E.x<=d&&E.y>=_&&E.y<=v&&E!==r&&E!==a&&hs(o,h,c,u,l,m,E.x,E.y)&&Me(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function Rp(i,t){let e=i;do{let n=e.prev,r=e.next.next;!Pr(n,r)&&$u(n,e,e.next,r)&&Ds(n,r)&&Ds(r,n)&&(t.push(n.i,e.i,r.i),Ns(e),Ns(e.next),e=i=r),e=e.next}while(e!==i);return Xi(e)}function Pp(i,t,e,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Up(a,o)){let c=Qu(a,o);return a=Xi(a,a.next),c=Xi(c,c.next),Ls(a,t,e,n,r,s,0),void Ls(c,t,e,n,r,s,0)}o=o.next}a=a.next}while(a!==i)}function Ip(i,t){let e=i.x-t.x;return e===0&&(e=i.y-t.y,e===0)&&(e=(i.next.y-i.y)/(i.next.x-i.x)-(t.next.y-t.y)/(t.next.x-t.x)),e}function Lp(i,t){let e=(function(r,s){let a=s,o=r.x,c=r.y,l,h=-1/0;if(Pr(r,a))return a;do{if(Pr(r,a.next))return a.next;if(c<=a.y&&c>=a.next.y&&a.next.y!==a.y){let d=a.x+(c-a.y)*(a.next.x-a.x)/(a.next.y-a.y);if(d<=o&&d>h&&(h=d,l=a.x<a.next.x?a:a.next,d===o))return l}a=a.next}while(a!==s);if(!l)return null;let u=l,m=l.x,p=l.y,_=1/0;a=l;do{if(o>=a.x&&a.x>=m&&o!==a.x&&Ku(c<p?o:h,c,m,p,c<p?h:o,c,a.x,a.y)){let d=Math.abs(c-a.y)/(o-a.x);Ds(a,r)&&(d<_||d===_&&(a.x>l.x||a.x===l.x&&Dp(l,a)))&&(l=a,_=d)}a=a.next}while(a!==u);return l})(i,t);if(!e)return t;let n=Qu(e,i);return Xi(n,n.next),Xi(e,e.next)}function Dp(i,t){return Me(i.prev,i,t.prev)<0&&Me(t.next,i,i.next)<0}function Nl(i,t,e,n,r){return(i=1431655765&((i=858993459&((i=252645135&((i=16711935&((i=(i-e)*r|0)|i<<8))|i<<4))|i<<2))|i<<1))|(t=1431655765&((t=858993459&((t=252645135&((t=16711935&((t=(t-n)*r|0)|t<<8))|t<<4))|t<<2))|t<<1))<<1}function Np(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ku(i,t,e,n,r,s,a,o){return(r-a)*(t-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(s-o)>=(r-a)*(n-o)}function hs(i,t,e,n,r,s,a,o){return!(i===a&&t===o)&&Ku(i,t,e,n,r,s,a,o)}function Up(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!(function(e,n){let r=e;do{if(r.i!==e.i&&r.next.i!==e.i&&r.i!==n.i&&r.next.i!==n.i&&$u(r,r.next,e,n))return!0;r=r.next}while(r!==e);return!1})(i,t)&&(Ds(i,t)&&Ds(t,i)&&(function(e,n){let r=e,s=!1,a=(e.x+n.x)/2,o=(e.y+n.y)/2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&a<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(s=!s),r=r.next;while(r!==e);return s})(i,t)&&(Me(i.prev,i,t.prev)||Me(i,t.prev,t))||Pr(i,t)&&Me(i.prev,i,i.next)>0&&Me(t.prev,t,t.next)>0)}function Me(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Pr(i,t){return i.x===t.x&&i.y===t.y}function $u(i,t,e,n){let r=Ea(Me(i,t,e)),s=Ea(Me(i,t,n)),a=Ea(Me(e,n,i)),o=Ea(Me(e,n,t));return r!==s&&a!==o||!(r!==0||!Ta(i,e,t))||!(s!==0||!Ta(i,n,t))||!(a!==0||!Ta(e,i,n))||!(o!==0||!Ta(e,t,n))}function Ta(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ea(i){return i>0?1:i<0?-1:0}function Ds(i,t){return Me(i.prev,i,i.next)<0?Me(i,t,i.next)>=0&&Me(i,i.prev,t)>=0:Me(i,t,i.prev)<0||Me(i,i.next,t)<0}function Qu(i,t){let e=Ul(i.i,i.x,i.y),n=Ul(t.i,t.x,t.y),r=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function tu(i,t,e,n){let r=Ul(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Ns(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ul(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var Fl=class{static triangulate(t,e,n=2){return wp(t,e,n)}},Bn=class i{static area(t){let e=t.length,n=0;for(let r=e-1,s=0;s<e;r=s++)n+=t[r].x*t[s].y-t[s].x*t[r].y;return .5*n}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],r=[],s=[];eu(t),nu(n,t);let a=t.length;e.forEach(eu);for(let c=0;c<e.length;c++)r.push(a),a+=e[c].length,nu(n,e[c]);let o=Fl.triangulate(n,r);for(let c=0;c<o.length;c+=3)s.push(o.slice(c,c+3));return s}};function eu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function nu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var xn=class i extends $t{constructor(t=new un([new ot(.5,.5),new ot(-.5,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,r=[],s=[];for(let o=0,c=t.length;o<c;o++)a(t[o]);function a(o){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,m=e.bevelEnabled===void 0||e.bevelEnabled,p=e.bevelThickness!==void 0?e.bevelThickness:.2,_=e.bevelSize!==void 0?e.bevelSize:p-.1,d=e.bevelOffset!==void 0?e.bevelOffset:0,v=e.bevelSegments!==void 0?e.bevelSegments:3,f=e.extrudePath,g=e.UVGenerator!==void 0?e.UVGenerator:Fp,y,E,M,T,D,B=!1;if(f){y=f.getSpacedPoints(h),B=!0,m=!1;let k=!!f.isCatmullRomCurve3&&f.closed;E=f.computeFrenetFrames(h,k),M=new F,T=new F,D=new F}m||(v=0,p=0,_=0,d=0);let b=o.extractPoints(l),I=b.shape,w=b.holes;if(!Bn.isClockWise(I)){I=I.reverse();for(let k=0,x=w.length;k<x;k++){let N=w[k];Bn.isClockWise(N)&&(w[k]=N.reverse())}}function C(k){let x=10000000000000001e-36,N=k[0];for(let X=1;X<=k.length;X++){let W=X%k.length,Q=k[W],nt=Q.x-N.x,Z=Q.y-N.y,ht=nt*nt+Z*Z,at=Math.max(Math.abs(Q.x),Math.abs(Q.y),Math.abs(N.x),Math.abs(N.y));ht<=x*at*at?(k.splice(W,1),X--):N=Q}}C(I),w.forEach(C);let S=w.length,P=I;for(let k=0;k<S;k++){let x=w[k];I=I.concat(x)}function L(k,x,N){return x||At("ExtrudeGeometry: vec does not exist"),k.clone().addScaledVector(x,N)}let z=I.length;function O(k,x,N){let X,W,Q,nt=k.x-x.x,Z=k.y-x.y,ht=N.x-k.x,at=N.y-k.y,ut=nt*nt+Z*Z,dt=nt*at-Z*ht;if(Math.abs(dt)>Number.EPSILON){let ft=Math.sqrt(ut),Lt=Math.sqrt(ht*ht+at*at),Xt=x.x-Z/ft,re=x.y+nt/ft,Qt=((N.x-at/Lt-Xt)*at-(N.y+ht/Lt-re)*ht)/(nt*at-Z*ht);X=Xt+nt*Qt-k.x,W=re+Z*Qt-k.y;let Mt=X*X+W*W;if(Mt<=2)return new ot(X,W);Q=Math.sqrt(Mt/2)}else{let ft=!1;nt>Number.EPSILON?ht>Number.EPSILON&&(ft=!0):nt<-Number.EPSILON?ht<-Number.EPSILON&&(ft=!0):Math.sign(Z)===Math.sign(at)&&(ft=!0),ft?(X=-Z,W=nt,Q=Math.sqrt(ut)):(X=nt,W=Z,Q=Math.sqrt(ut/2))}return new ot(X/Q,W/Q)}let et=[];for(let k=0,x=P.length,N=x-1,X=k+1;k<x;k++,N++,X++)N===x&&(N=0),X===x&&(X=0),et[k]=O(P[k],P[N],P[X]);let K=[],J,tt,H=et.concat();for(let k=0,x=S;k<x;k++){let N=w[k];J=[];for(let X=0,W=N.length,Q=W-1,nt=X+1;X<W;X++,Q++,nt++)Q===W&&(Q=0),nt===W&&(nt=0),J[X]=O(N[X],N[Q],N[nt]);K.push(J),H=H.concat(J)}if(v===0)tt=Bn.triangulateShape(P,w);else{let k=[],x=[];for(let N=0;N<v;N++){let X=N/v,W=p*Math.cos(X*Math.PI/2),Q=_*Math.sin(X*Math.PI/2)+d;for(let nt=0,Z=P.length;nt<Z;nt++){let ht=L(P[nt],et[nt],Q);it(ht.x,ht.y,-W),X===0&&k.push(ht)}for(let nt=0,Z=S;nt<Z;nt++){let ht=w[nt];J=K[nt];let at=[];for(let ut=0,dt=ht.length;ut<dt;ut++){let ft=L(ht[ut],J[ut],Q);it(ft.x,ft.y,-W),X===0&&at.push(ft)}X===0&&x.push(at)}}tt=Bn.triangulateShape(k,x)}let V=tt.length,j=_+d;for(let k=0;k<z;k++){let x=m?L(I[k],H[k],j):I[k];B?(T.copy(E.normals[0]).multiplyScalar(x.x),M.copy(E.binormals[0]).multiplyScalar(x.y),D.copy(y[0]).add(T).add(M),it(D.x,D.y,D.z)):it(x.x,x.y,0)}for(let k=1;k<=h;k++)for(let x=0;x<z;x++){let N=m?L(I[x],H[x],j):I[x];B?(T.copy(E.normals[k]).multiplyScalar(N.x),M.copy(E.binormals[k]).multiplyScalar(N.y),D.copy(y[k]).add(T).add(M),it(D.x,D.y,D.z)):it(N.x,N.y,u/h*k)}for(let k=v-1;k>=0;k--){let x=k/v,N=p*Math.cos(x*Math.PI/2),X=_*Math.sin(x*Math.PI/2)+d;for(let W=0,Q=P.length;W<Q;W++){let nt=L(P[W],et[W],X);it(nt.x,nt.y,u+N)}for(let W=0,Q=w.length;W<Q;W++){let nt=w[W];J=K[W];for(let Z=0,ht=nt.length;Z<ht;Z++){let at=L(nt[Z],J[Z],X);B?it(at.x,at.y+y[h-1].y,y[h-1].x+N):it(at.x,at.y,u+N)}}}function Y(k,x){let N=k.length;for(;--N>=0;){let X=N,W=N-1;W<0&&(W=k.length-1);for(let Q=0,nt=h+2*v;Q<nt;Q++){let Z=z*Q,ht=z*(Q+1);A(x+X+Z,x+W+Z,x+W+ht,x+X+ht)}}}function it(k,x,N){c.push(k),c.push(x),c.push(N)}function ct(k,x,N){R(k),R(x),R(N);let X=r.length/3,W=g.generateTopUV(n,r,X-3,X-2,X-1);G(W[0]),G(W[1]),G(W[2])}function A(k,x,N,X){R(k),R(x),R(X),R(x),R(N),R(X);let W=r.length/3,Q=g.generateSideWallUV(n,r,W-6,W-3,W-2,W-1);G(Q[0]),G(Q[1]),G(Q[3]),G(Q[1]),G(Q[2]),G(Q[3])}function R(k){r.push(c[3*k+0]),r.push(c[3*k+1]),r.push(c[3*k+2])}function G(k){s.push(k.x),s.push(k.y)}(function(){let k=r.length/3;if(m){let x=0,N=z*x;for(let X=0;X<V;X++){let W=tt[X];ct(W[2]+N,W[1]+N,W[0]+N)}x=h+2*v,N=z*x;for(let X=0;X<V;X++){let W=tt[X];ct(W[0]+N,W[1]+N,W[2]+N)}}else{for(let x=0;x<V;x++){let N=tt[x];ct(N[2],N[1],N[0])}for(let x=0;x<V;x++){let N=tt[x];ct(N[0]+z*h,N[1]+z*h,N[2]+z*h)}}n.addGroup(k,r.length/3-k,0)})(),(function(){let k=r.length/3,x=0;Y(P,x),x+=P.length;for(let N=0,X=w.length;N<X;N++){let W=w[N];Y(W,x),x+=W.length}n.addGroup(k,r.length/3-k,1)})()}this.setAttribute("position",new xt(r,3)),this.setAttribute("uv",new xt(s,2)),this.computeVertexNormals()}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return(function(e,n,r){if(r.shapes=[],Array.isArray(e))for(let s=0,a=e.length;s<a;s++){let o=e[s];r.shapes.push(o.uuid)}else r.shapes.push(e.uuid);return r.options=Object.assign({},n),n.extrudePath!==void 0&&(r.options.extrudePath=n.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,t)}static fromJSON(t,e){let n=[];for(let s=0,a=t.shapes.length;s<a;s++){let o=e[t.shapes[s]];n.push(o)}let r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new Wa[r.type]().fromJSON(r)),new i(n,t.options)}},Fp={generateTopUV:function(i,t,e,n,r){let s=t[3*e],a=t[3*e+1],o=t[3*n],c=t[3*n+1],l=t[3*r],h=t[3*r+1];return[new ot(s,a),new ot(o,c),new ot(l,h)]},generateSideWallUV:function(i,t,e,n,r,s){let a=t[3*e],o=t[3*e+1],c=t[3*e+2],l=t[3*n],h=t[3*n+1],u=t[3*n+2],m=t[3*r],p=t[3*r+1],_=t[3*r+2],d=t[3*s],v=t[3*s+1],f=t[3*s+2];return Math.abs(o-h)<Math.abs(a-l)?[new ot(a,1-c),new ot(l,1-u),new ot(m,1-_),new ot(d,1-f)]:[new ot(o,1-c),new ot(h,1-u),new ot(p,1-_),new ot(v,1-f)]}},ja=class i extends bi{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Ir=class i extends $t{constructor(t=[new ot(0,-.5),new ot(.5,0),new ot(0,.5)],e=12,n=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:r},e=Math.floor(e),r=Ot(r,0,2*Math.PI);let s=[],a=[],o=[],c=[],l=[],h=1/e,u=new F,m=new ot,p=new F,_=new F,d=new F,v=0,f=0;for(let g=0;g<=t.length-1;g++)switch(g){case 0:v=t[g+1].x-t[g].x,f=t[g+1].y-t[g].y,p.x=1*f,p.y=-v,p.z=0*f,d.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case t.length-1:c.push(d.x,d.y,d.z);break;default:v=t[g+1].x-t[g].x,f=t[g+1].y-t[g].y,p.x=1*f,p.y=-v,p.z=0*f,_.copy(p),p.x+=d.x,p.y+=d.y,p.z+=d.z,p.normalize(),c.push(p.x,p.y,p.z),d.copy(_)}for(let g=0;g<=e;g++){let y=n+g*h*r,E=Math.sin(y),M=Math.cos(y);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*E,u.y=t[T].y,u.z=t[T].x*M,a.push(u.x,u.y,u.z),m.x=g/e,m.y=T/(t.length-1),o.push(m.x,m.y);let D=c[3*T+0]*E,B=c[3*T+1],b=c[3*T+0]*M;l.push(D,B,b)}}for(let g=0;g<e;g++)for(let y=0;y<t.length-1;y++){let E=y+g*t.length,M=E,T=E+t.length,D=E+t.length+1,B=E+1;s.push(M,T,B),s.push(D,B,T)}this.setIndex(s),this.setAttribute("position",new xt(a,3)),this.setAttribute("uv",new xt(o,2)),this.setAttribute("normal",new xt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},qa=class i extends bi{constructor(t=1,e=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Vn=class i extends $t{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let s=t/2,a=e/2,o=Math.floor(n),c=Math.floor(r),l=o+1,h=c+1,u=t/o,m=e/c,p=[],_=[],d=[],v=[];for(let f=0;f<h;f++){let g=f*m-a;for(let y=0;y<l;y++){let E=y*u-s;_.push(E,-g,0),d.push(0,0,1),v.push(y/o),v.push(1-f/c)}}for(let f=0;f<c;f++)for(let g=0;g<o;g++){let y=g+l*f,E=g+l*(f+1),M=g+1+l*(f+1),T=g+1+l*f;p.push(y,E,T),p.push(E,M,T)}this.setIndex(p),this.setAttribute("position",new xt(_,3)),this.setAttribute("normal",new xt(d,3)),this.setAttribute("uv",new xt(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Ya=class i extends $t{constructor(t=.5,e=1,n=32,r=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:a},n=Math.max(3,n);let o=[],c=[],l=[],h=[],u=t,m=(e-t)/(r=Math.max(1,r)),p=new F,_=new ot;for(let d=0;d<=r;d++){for(let v=0;v<=n;v++){let f=s+v/n*a;p.x=u*Math.cos(f),p.y=u*Math.sin(f),c.push(p.x,p.y,p.z),l.push(0,0,1),_.x=(p.x/e+1)/2,_.y=(p.y/e+1)/2,h.push(_.x,_.y)}u+=m}for(let d=0;d<r;d++){let v=d*(n+1);for(let f=0;f<n;f++){let g=f+v,y=g,E=g+n+1,M=g+n+2,T=g+1;o.push(y,E,T),o.push(E,M,T)}}this.setIndex(o),this.setAttribute("position",new xt(c,3)),this.setAttribute("normal",new xt(l,3)),this.setAttribute("uv",new xt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Za=class i extends $t{constructor(t=new un([new ot(0,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],r=[],s=[],a=[],o=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(o,c,h),o+=c,c=0;function l(h){let u=r.length/3,m=h.extractPoints(e),p=m.shape,_=m.holes;Bn.isClockWise(p)===!1&&(p=p.reverse());for(let v=0,f=_.length;v<f;v++){let g=_[v];Bn.isClockWise(g)===!0&&(_[v]=g.reverse())}let d=Bn.triangulateShape(p,_);for(let v=0,f=_.length;v<f;v++){let g=_[v];p=p.concat(g)}for(let v=0,f=p.length;v<f;v++){let g=p[v];r.push(g.x,g.y,0),s.push(0,0,1),a.push(g.x,g.y)}for(let v=0,f=d.length;v<f;v++){let g=d[v],y=g[0]+u,E=g[1]+u,M=g[2]+u;n.push(y,E,M),c+=3}}this.setIndex(n),this.setAttribute("position",new xt(r,3)),this.setAttribute("normal",new xt(s,3)),this.setAttribute("uv",new xt(a,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return(function(e,n){if(n.shapes=[],Array.isArray(e))for(let r=0,s=e.length;r<s;r++){let a=e[r];n.shapes.push(a.uuid)}else n.shapes.push(e.uuid);return n})(this.parameters.shapes,t)}static fromJSON(t,e){let n=[];for(let r=0,s=t.shapes.length;r<s;r++){let a=e[t.shapes[r]];n.push(a)}return new i(n,t.curveSegments)}},Lr=class i extends $t{constructor(t=1,e=32,n=16,r=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new F,m=new F,p=[],_=[],d=[],v=[];for(let f=0;f<=n;f++){let g=[],y=f/n,E=0;f===0&&a===0?E=.5/e:f===n&&c===Math.PI&&(E=-.5/e);for(let M=0;M<=e;M++){let T=M/e;u.x=-t*Math.cos(r+T*s)*Math.sin(a+y*o),u.y=t*Math.cos(a+y*o),u.z=t*Math.sin(r+T*s)*Math.sin(a+y*o),_.push(u.x,u.y,u.z),m.copy(u).normalize(),d.push(m.x,m.y,m.z),v.push(T+E,1-y),g.push(l++)}h.push(g)}for(let f=0;f<n;f++)for(let g=0;g<e;g++){let y=h[f][g+1],E=h[f][g],M=h[f+1][g],T=h[f+1][g+1];(f!==0||a>0)&&p.push(y,E,T),(f!==n-1||c<Math.PI)&&p.push(E,M,T)}this.setIndex(p),this.setAttribute("position",new xt(_,3)),this.setAttribute("normal",new xt(d,3)),this.setAttribute("uv",new xt(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Ja=class i extends bi{constructor(t=1,e=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Hn=class i extends $t{constructor(t=1,e=.4,n=12,r=48,s=2*Math.PI,a=0,o=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let c=[],l=[],h=[],u=[],m=new F,p=new F,_=new F;for(let d=0;d<=n;d++){let v=a+d/n*o;for(let f=0;f<=r;f++){let g=f/r*s;p.x=(t+e*Math.cos(v))*Math.cos(g),p.y=(t+e*Math.cos(v))*Math.sin(g),p.z=e*Math.sin(v),l.push(p.x,p.y,p.z),m.x=t*Math.cos(g),m.y=t*Math.sin(g),_.subVectors(p,m).normalize(),h.push(_.x,_.y,_.z),u.push(f/r),u.push(d/n)}}for(let d=1;d<=n;d++)for(let v=1;v<=r;v++){let f=(r+1)*d+v-1,g=(r+1)*(d-1)+v-1,y=(r+1)*(d-1)+v,E=(r+1)*d+v;c.push(f,g,E),c.push(g,y,E)}this.setIndex(c),this.setAttribute("position",new xt(l,3)),this.setAttribute("normal",new xt(h,3)),this.setAttribute("uv",new xt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},Ka=class i extends $t{constructor(t=1,e=.4,n=64,r=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:r,p:s,q:a},n=Math.floor(n),r=Math.floor(r);let o=[],c=[],l=[],h=[],u=new F,m=new F,p=new F,_=new F,d=new F,v=new F,f=new F;for(let y=0;y<=n;++y){let E=y/n*s*Math.PI*2;g(E,s,a,t,p),g(E+.01,s,a,t,_),v.subVectors(_,p),f.addVectors(_,p),d.crossVectors(v,f),f.crossVectors(d,v),d.normalize(),f.normalize();for(let M=0;M<=r;++M){let T=M/r*Math.PI*2,D=-e*Math.cos(T),B=e*Math.sin(T);u.x=p.x+(D*f.x+B*d.x),u.y=p.y+(D*f.y+B*d.y),u.z=p.z+(D*f.z+B*d.z),c.push(u.x,u.y,u.z),m.subVectors(u,p).normalize(),l.push(m.x,m.y,m.z),h.push(y/n),h.push(M/r)}}for(let y=1;y<=n;y++)for(let E=1;E<=r;E++){let M=(r+1)*(y-1)+(E-1),T=(r+1)*y+(E-1),D=(r+1)*y+E,B=(r+1)*(y-1)+E;o.push(M,T,B),o.push(T,D,B)}function g(y,E,M,T,D){let B=Math.cos(y),b=Math.sin(y),I=M/E*y,w=Math.cos(I);D.x=T*(2+w)*.5*B,D.y=T*(2+w)*b*.5,D.z=T*Math.sin(I)*.5}this.setIndex(o),this.setAttribute("position",new xt(c,3)),this.setAttribute("normal",new xt(l,3)),this.setAttribute("uv",new xt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},Dr=class i extends $t{constructor(t=new Rs(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),e=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:r,closed:s};let a=t.computeFrenetFrames(e,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new F,c=new F,l=new ot,h=new F,u=[],m=[],p=[],_=[];function d(v){h=t.getPointAt(v/e,h);let f=a.normals[v],g=a.binormals[v];for(let y=0;y<=r;y++){let E=y/r*Math.PI*2,M=Math.sin(E),T=-Math.cos(E);c.x=T*f.x+M*g.x,c.y=T*f.y+M*g.y,c.z=T*f.z+M*g.z,c.normalize(),m.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}(function(){for(let v=0;v<e;v++)d(v);d(s===!1?e:0),(function(){for(let v=0;v<=e;v++)for(let f=0;f<=r;f++)l.x=v/e,l.y=f/r,p.push(l.x,l.y)})(),(function(){for(let v=1;v<=e;v++)for(let f=1;f<=r;f++){let g=(r+1)*(v-1)+(f-1),y=(r+1)*v+(f-1),E=(r+1)*v+f,M=(r+1)*(v-1)+f;_.push(g,y,M),_.push(y,E,M)}})()})(),this.setIndex(_),this.setAttribute("position",new xt(u,3)),this.setAttribute("normal",new xt(m,3)),this.setAttribute("uv",new xt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Wa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},$a=class extends $t{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,r=new F,s=new F;if(t.index!==null){let a=t.attributes.position,o=t.index,c=t.groups;c.length===0&&(c=[{start:0,count:o.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){let u=c[l],m=u.start;for(let p=m,_=m+u.count;p<_;p+=3)for(let d=0;d<3;d++){let v=o.getX(p+d),f=o.getX(p+(d+1)%3);r.fromBufferAttribute(a,v),s.fromBufferAttribute(a,f),iu(r,s,n)===!0&&(e.push(r.x,r.y,r.z),e.push(s.x,s.y,s.z))}}}else{let a=t.attributes.position;for(let o=0,c=a.count/3;o<c;o++)for(let l=0;l<3;l++){let h=3*o+l,u=3*o+(l+1)%3;r.fromBufferAttribute(a,h),s.fromBufferAttribute(a,u),iu(r,s,n)===!0&&(e.push(r.x,r.y,r.z),e.push(s.x,s.y,s.z))}}this.setAttribute("position",new xt(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function iu(i,t,e){let n=`${i.x},${i.y},${i.z}-${t.x},${t.y},${t.z}`,r=`${t.x},${t.y},${t.z}-${i.x},${i.y},${i.z}`;return e.has(n)!==!0&&e.has(r)!==!0&&(e.add(n),e.add(r),!0)}var H0=Object.freeze({__proto__:null,BoxGeometry:Pn,CapsuleGeometry:Oa,CircleGeometry:Ar,ConeGeometry:Ba,CylinderGeometry:Wi,DodecahedronGeometry:za,EdgesGeometry:ka,ExtrudeGeometry:xn,IcosahedronGeometry:ja,LatheGeometry:Ir,OctahedronGeometry:qa,PlaneGeometry:Vn,PolyhedronGeometry:bi,RingGeometry:Ya,ShapeGeometry:Za,SphereGeometry:Lr,TetrahedronGeometry:Ja,TorusGeometry:Hn,TorusKnotGeometry:Ka,TubeGeometry:Dr,WireframeGeometry:$a});function $i(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(Ct("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function qe(i){let t={};for(let e=0;e<i.length;e++){let n=$i(i[e]);for(let r in n)t[r]=n[r]}return t}function Xc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var td={clone:$i,merge:qe},dn=class extends oi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=$i(t.uniforms),this.uniformsGroups=(function(e){let n=[];for(let r=0;r<e.length;r++)n.push(e[r].clone());return n})(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?e.uniforms[r]={type:"t",value:s.toJSON(t).uuid}:s&&s.isColor?e.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?e.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?e.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?e.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?e.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?e.uniforms[r]={type:"m4",value:s.toArray()}:e.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Qa=class extends dn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},tn=class extends oi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},fe=class extends tn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ot(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ot(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ut(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ut(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ut(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Us=class extends oi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},to=class extends oi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},eo=class extends oi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function wa(i,t){return i&&i.constructor!==t?typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i):i}var Ti=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],s=e[n-1];n:{t:{let a;e:{i:if(!(t<r)){for(let o=n+2;;){if(r===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=e[++n],t<r)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=e[--n-1],t>=s)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(r=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=t*r;for(let a=0;a!==r;++a)e[a]=n[s+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},no=class extends Ti{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cl,endingEnd:Cl}}intervalChanged_(t,e,n){let r=this.parameterPositions,s=t-2,a=t+1,o=r[s],c=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Rl:s=t,o=2*e-n;break;case Pl:s=r.length-2,o=e+r[s]-r[s+1];break;default:s=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Rl:a=t,c=2*n-e;break;case Pl:a=1,c=n+r[1]-r[0];break;default:a=t-1,c=e}let l=.5*(n-e),h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,m=this._weightPrev,p=this._weightNext,_=(n-e)/(r-e),d=_*_,v=d*_,f=-m*v+2*m*d-m*_,g=(1+m)*v+(-1.5-2*m)*d+(-.5+m)*_+1,y=(-1-p)*v+(1.5+p)*d+.5*_,E=p*v-p*d;for(let M=0;M!==o;++M)s[M]=f*a[h+M]+g*a[l+M]+y*a[c+M]+E*a[u+M];return s}},io=class extends Ti{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(r-e),u=1-h;for(let m=0;m!==o;++m)s[m]=a[l+m]*u+a[c+m]*h;return s}},ro=class extends Ti{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},so=class extends Ti{interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.settings||this.DefaultSettings_,u=h.inTangents,m=h.outTangents;if(!u||!m){let d=(n-e)/(r-e),v=1-d;for(let f=0;f!==o;++f)s[f]=a[l+f]*v+a[c+f]*d;return s}let p=2*o,_=t-1;for(let d=0;d!==o;++d){let v=a[l+d],f=a[c+d],g=_*p+2*d,y=m[g],E=m[g+1],M=t*p+2*d,T=u[M],D=u[M+1],B,b,I,w,C,S=(n-e)/(r-e);for(let P=0;P<8;P++){B=S*S,b=B*S,I=1-S,w=I*I,C=w*I;let L=C*e+3*w*S*y+3*I*B*T+b*r-n;if(Math.abs(L)<1e-10)break;let z=3*w*(y-e)+6*I*S*(T-y)+3*B*(r-T);if(Math.abs(z)<1e-10)break;S-=L/z,S=Math.max(0,Math.min(1,S))}s[d]=C*v+3*w*S*E+3*I*B*D+b*f}return s}},on=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=wa(e,this.TimeBufferType),this.values=wa(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:wa(t.times,Array),values:wa(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ro(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new io(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new no(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new so(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.settings=this.settings),e}setInterpolation(t){let e;switch(t){case ms:e=this.InterpolantFactoryMethodDiscrete;break;case Ia:e=this.InterpolantFactoryMethodLinear;break;case Ra:e=this.InterpolantFactoryMethodSmooth;break;case Al:e=this.InterpolantFactoryMethodBezier}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(t===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return Ct("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ms;case this.InterpolantFactoryMethodLinear:return Ia;case this.InterpolantFactoryMethodSmooth:return Ra;case this.InterpolantFactoryMethodBezier:return Al}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t}return this}trim(t,e){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<t;)++s;for(;a!==-1&&n[a]>e;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(At("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,s=n.length;s===0&&(At("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){At("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){At("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(r!==void 0&&ap(r))for(let o=0,c=r.length;o!==c;++o){let l=r[o];if(isNaN(l)){At("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ra,s=t.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=t[o];if(l!==t[o+1]&&(o!==1||l!==t[0]))if(r)c=!0;else{let h=o*n,u=h-n,m=h+n;for(let p=0;p!==n;++p){let _=e[h+p];if(_!==e[u+p]||_!==e[m+p]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let h=o*n,u=a*n;for(let m=0;m!==n;++m)e[u+m]=e[h+m]}++a}}if(s>0){t[a]=t[s];for(let o=s*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=new this.constructor(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}};on.prototype.ValueTypeName="",on.prototype.TimeBufferType=Float32Array,on.prototype.ValueBufferType=Float32Array,on.prototype.DefaultInterpolation=Ia;var yi=class extends on{constructor(t,e,n){super(t,e,n)}};yi.prototype.ValueTypeName="bool",yi.prototype.ValueBufferType=Array,yi.prototype.DefaultInterpolation=ms,yi.prototype.InterpolantFactoryMethodLinear=void 0,yi.prototype.InterpolantFactoryMethodSmooth=void 0;var ao=class extends on{constructor(t,e,n,r){super(t,e,n,r)}};ao.prototype.ValueTypeName="color";var oo=class extends on{constructor(t,e,n,r){super(t,e,n,r)}};oo.prototype.ValueTypeName="number";var lo=class extends Ti{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(r-e),l=t*o;for(let h=l+o;l!==h;l+=4)Ke.slerpFlat(s,0,a,l-o,a,l,c);return s}},Fs=class extends on{constructor(t,e,n,r){super(t,e,n,r)}InterpolantFactoryMethodLinear(t){return new lo(this.times,this.values,this.getValueSize(),t)}};Fs.prototype.ValueTypeName="quaternion",Fs.prototype.InterpolantFactoryMethodSmooth=void 0;var xi=class extends on{constructor(t,e,n){super(t,e,n)}};xi.prototype.ValueTypeName="string",xi.prototype.ValueBufferType=Array,xi.prototype.DefaultInterpolation=ms,xi.prototype.InterpolantFactoryMethodLinear=void 0,xi.prototype.InterpolantFactoryMethodSmooth=void 0;var co=class extends on{constructor(t,e,n,r){super(t,e,n,r)}};co.prototype.ValueTypeName="vector";var ho=class{constructor(t,e,n){let r=this,s,a=!1,o=0,c=0,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){c++,a===!1&&r.onStart!==void 0&&r.onStart(h,o,c),a=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,c),o===c&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,m=l.length;u<m;u+=2){let p=l[u],_=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ed=new ho,uo=class{constructor(t){this.manager=t!==void 0?t:ed,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};uo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Nr=class extends ze{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Os=class extends Nr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},El=new kt,ru=new F,su=new F,po=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.mapType=pn,this.map=null,this.mapPass=null,this.matrix=new kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mi,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;ru.setFromMatrixPosition(t.matrixWorld),e.position.copy(ru),su.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(su),e.updateMatrixWorld(),El.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(El,e.coordinateSystem,e.reversedDepth),e.coordinateSystem===Mr||e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(El)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Aa=new F,Ca=new Ke,On=new F,Ur=class extends ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new kt,this.projectionMatrix=new kt,this.projectionMatrixInverse=new kt,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Aa,Ca,On),On.x===1&&On.y===1&&On.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Aa,Ca,On.set(1,1,1)).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorld.decompose(Aa,Ca,On),On.x===1&&On.y===1&&On.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Aa,Ca,On.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},vi=new F,au=new ot,ou=new ot,He=class extends Ur{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=2*br*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(.5*yr*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return 2*br*Math.atan(Math.tan(.5*yr*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(vi.x,vi.y).multiplyScalar(-t/vi.z),vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vi.x,vi.y).multiplyScalar(-t/vi.z)}getViewSize(t,e){return this.getViewBounds(t,au,ou),e.subVectors(ou,au)}setViewOffset(t,e,n,r,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(.5*yr*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,e-=a.offsetY*n/l,r*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ol=class extends po{constructor(){super(new He(90,1,.5,500)),this.isPointLightShadow=!0}},Bs=class extends Nr{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Ol}get power(){return 4*this.intensity*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Fr=class extends Ur{constructor(t=-1,e=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-t,a=n+t,o=r+e,c=r-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Bl=class extends po{constructor(){super(new Fr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ji=class extends Nr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.target=new ze,this.shadow=new Bl}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var W0=new kt,X0=new kt,j0=new kt;var _r=-90,mo=class extends ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new He(_r,1,t,e);r.layers=this.layers,this.add(r);let s=new He(_r,1,t,e);s.layers=this.layers,this.add(s);let a=new He(_r,1,t,e);a.layers=this.layers,this.add(a);let o=new He(_r,1,t,e);o.layers=this.layers,this.add(o);let c=new He(_r,1,t,e);c.layers=this.layers,this.add(c);let l=new He(_r,1,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,r,s,a,o,c]=e;for(let l of e)this.remove(l);if(t===ai)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else{if(t!==Mr)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1)}for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,h]=this.children,u=t.getRenderTarget(),m=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let d=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let v=!1;v=t.isWebGLRenderer===!0?t.state.buffers.depth.getReversed():t.reversedDepthBuffer,t.setRenderTarget(n,0,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.generateMipmaps=d,t.setRenderTarget(n,5,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,m,p),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},fo=class extends He{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var q0=new F,Y0=new Ke,Z0=new F,J0=new F,K0=new F;var $0=new F,Q0=new Ke,tg=new F,eg=new F;var jc="\\[\\]\\.:\\/",Op=new RegExp("["+jc+"]","g"),wl="[^"+jc+"]",Bp="[^"+jc.replace("\\.","")+"]",zp=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",wl)+/(WCOD+)?/.source.replace("WCOD",Bp)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wl)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wl)+"$"),kp=["material","materials","bones","map"],pe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Op,"")}static parseTrackName(t){let e=zp.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);kp.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t)return void Ct("PropertyBinding: No target node found for track: "+this.path+".");if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material)return void At("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!t.material.materials)return void At("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);t=t.material.materials;break;case"bones":if(!t.skeleton)return void At("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material)return void At("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!t.material.map)return void At("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);t=t.material.map;break;default:if(t[n]===void 0)return void At("PropertyBinding: Can not bind to objectName of node undefined.",this);t=t[n]}if(l!==void 0){if(t[l]===void 0)return void At("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);t=t[l]}}let a=t[r];if(a===void 0)return void At("PropertyBinding: Trying to update property for track: "+e.nodeName+"."+r+" but it wasn't found.",t);let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry)return void At("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!t.geometry.morphAttributes)return void At("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pe.Composite=class{constructor(i,t,e){let n=e||pe.parseTrackName(t);this._targetGroup=i,this._bindings=i.subscribe_(t,n)}getValue(i,t){this.bind();let e=this._targetGroup.nCachedObjects_,n=this._bindings[e];n!==void 0&&n.getValue(i,t)}setValue(i,t){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=e.length;n!==r;++n)e[n].setValue(i,t)}bind(){let i=this._bindings;for(let t=this._targetGroup.nCachedObjects_,e=i.length;t!==e;++t)i[t].bind()}unbind(){let i=this._bindings;for(let t=this._targetGroup.nCachedObjects_,e=i.length;t!==e;++t)i[t].unbind()}},pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},pe.prototype.GetterByBindingType=[pe.prototype._getValue_direct,pe.prototype._getValue_array,pe.prototype._getValue_arrayElement,pe.prototype._getValue_toArray],pe.prototype.SetterByBindingTypeAndVersioning=[[pe.prototype._setValue_direct,pe.prototype._setValue_direct_setNeedsUpdate,pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_array,pe.prototype._setValue_array_setNeedsUpdate,pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_arrayElement,pe.prototype._setValue_arrayElement_setNeedsUpdate,pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_fromArray,pe.prototype._setValue_fromArray_setNeedsUpdate,pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ng=new Float32Array(1);var lu=new kt,zs=class{constructor(t,e,n=0,r=1/0){this.ray=new Gn(t,e),this.near=n,this.far=r,this.camera=null,this.layers=new Er,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):At("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return lu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(lu),this}intersectObject(t,e=!0,n=[]){return zl(t,this,n,e),n.sort(cu),n}intersectObjects(t,e=!0,n=[]){for(let r=0,s=t.length;r<s;r++)zl(t[r],this,n,e);return n.sort(cu),n}};function cu(i,t){return i.distance-t.distance}function zl(i,t,e,n){let r=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)zl(s[a],t,e,!0)}}var Or=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Ot(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ot(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var ig=new ot;var rg=new F,sg=new F,ag=new F,og=new F,lg=new F,cg=new F,hg=new F;var ug=new F;var dg=new F,pg=new kt,mg=new kt;var fg=new F,gg=new Ut,_g=new Ut;var vg=new F,yg=new F,xg=new F;var Mg=new F,Sg=new Ur;var bg=new Ge;var Tg=new F;var ks=class extends kn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){t!==void 0?(this.domElement!==null&&this.disconnect(),this.domElement=t):Ct("Controls: connect() now requires an element.")}disconnect(){}dispose(){}update(){}};function qc(i,t,e,n){let r=(function(s){switch(s){case pn:case rc:return{byteLength:1,components:1};case Vr:case sc:case Xn:return{byteLength:2,components:1};case So:case bo:return{byteLength:2,components:4};case li:case Mo:case Mn:return{byteLength:4,components:1};case ac:case oc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)})(n);switch(e){case 1021:return i*t;case To:case Eo:return i*t/r.components*r.byteLength;case 1030:case 1031:return i*t*2/r.components*r.byteLength;case 1022:return i*t*3/r.components*r.byteLength;case Ln:case 1033:return i*t*4/r.components*r.byteLength;case 33776:case 33777:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(i,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(i,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:case 37808:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(i/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(i/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"183"}})),typeof window<"u"&&(window.__THREE__?Ct("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="183");function Td(){let i=null,t=!1,e=null,n=null;function r(s,a){e(s,a),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function Vp(i){let t=new WeakMap;return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(e){e.isInterleavedBufferAttribute&&(e=e.data);let n=t.get(e);n&&(i.deleteBuffer(n.buffer),t.delete(e))},update:function(e,n){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let s=t.get(e);return void((!s||s.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version}))}let r=t.get(e);if(r===void 0)t.set(e,(function(s,a){let o=s.array,c=s.usage,l=o.byteLength,h=i.createBuffer(),u;if(i.bindBuffer(a,h),i.bufferData(a,o,c),s.onUploadCallback(),o instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)u=i.HALF_FLOAT;else if(o instanceof Uint16Array)u=s.isFloat16BufferAttribute?i.HALF_FLOAT:i.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=i.SHORT;else if(o instanceof Uint32Array)u=i.UNSIGNED_INT;else if(o instanceof Int32Array)u=i.INT;else if(o instanceof Int8Array)u=i.BYTE;else if(o instanceof Uint8Array)u=i.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=i.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:l}})(e,n));else if(r.version<e.version){if(r.size!==e.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let c=a.array,l=a.updateRanges;if(i.bindBuffer(o,s),l.length===0)i.bufferSubData(o,0,c);else{l.sort((u,m)=>u.start-m.start);let h=0;for(let u=1;u<l.length;u++){let m=l[h],p=l[u];p.start<=m.start+m.count+1?m.count=Math.max(m.count,p.start+p.count-m.start):(++h,l[h]=p)}l.length=h+1;for(let u=0,m=l.length;u<m;u++){let p=l[u];i.bufferSubData(o,p.start*c.BYTES_PER_ELEMENT,c,p.start,p.count)}a.clearUpdateRanges()}a.onUploadCallback()})(r.buffer,e,n),r.version=e.version}}}}var Ht={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},gt={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Bt}},envmap:{envMap:{value:null},envMapRotation:{value:new Bt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Bt},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0},uvTransform:{value:new Bt}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}}},qn={basic:{uniforms:qe([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:Ht.meshbasic_vert,fragmentShader:Ht.meshbasic_frag},lambert:{uniforms:qe([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Ut(0)},envMapIntensity:{value:1}}]),vertexShader:Ht.meshlambert_vert,fragmentShader:Ht.meshlambert_frag},phong:{uniforms:qe([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphong_vert,fragmentShader:Ht.meshphong_frag},standard:{uniforms:qe([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag},toon:{uniforms:qe([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new Ut(0)}}]),vertexShader:Ht.meshtoon_vert,fragmentShader:Ht.meshtoon_frag},matcap:{uniforms:qe([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:Ht.meshmatcap_vert,fragmentShader:Ht.meshmatcap_frag},points:{uniforms:qe([gt.points,gt.fog]),vertexShader:Ht.points_vert,fragmentShader:Ht.points_frag},dashed:{uniforms:qe([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ht.linedashed_vert,fragmentShader:Ht.linedashed_frag},depth:{uniforms:qe([gt.common,gt.displacementmap]),vertexShader:Ht.depth_vert,fragmentShader:Ht.depth_frag},normal:{uniforms:qe([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:Ht.meshnormal_vert,fragmentShader:Ht.meshnormal_frag},sprite:{uniforms:qe([gt.sprite,gt.fog]),vertexShader:Ht.sprite_vert,fragmentShader:Ht.sprite_frag},background:{uniforms:{uvTransform:{value:new Bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ht.background_vert,fragmentShader:Ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Bt}},vertexShader:Ht.backgroundCube_vert,fragmentShader:Ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ht.cube_vert,fragmentShader:Ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ht.equirect_vert,fragmentShader:Ht.equirect_frag},distance:{uniforms:qe([gt.common,gt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ht.distance_vert,fragmentShader:Ht.distance_frag},shadow:{uniforms:qe([gt.lights,gt.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:Ht.shadow_vert,fragmentShader:Ht.shadow_frag}};qn.physical={uniforms:qe([qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Bt},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Bt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Bt},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Bt},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Bt},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Bt},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Bt}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag};var Lo={r:0,b:0,g:0},Qi=new vn,Hp=new kt;function Wp(i,t,e,n,r,s){let a=new Ut(0),o,c,l=r===!0?0:1,h=null,u=0,m=null;function p(d){let v=d.isScene===!0?d.background:null;if(v&&v.isTexture){let f=d.backgroundBlurriness>0;v=t.get(v,f)}return v}function _(d,v){d.getRGB(Lo,Xc(i)),e.buffers.color.setClear(Lo.r,Lo.g,Lo.b,v,s)}return{getClearColor:function(){return a},setClearColor:function(d,v=1){a.set(d),l=v,_(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(d){l=d,_(a,l)},render:function(d){let v=!1,f=p(d);f===null?_(a,l):f&&f.isColor&&(_(f,1),v=!0);let g=i.xr.getEnvironmentBlendMode();g==="additive"?e.buffers.color.setClear(0,0,0,1,s):g==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))},addToRenderList:function(d,v){let f=p(v);f&&(f.isCubeTexture||f.mapping===Ws)?(c===void 0&&(c=new se(new Pn(1,1,1),new dn({name:"BackgroundCubeMaterial",uniforms:$i(qn.backgroundCube.uniforms),vertexShader:qn.backgroundCube.vertexShader,fragmentShader:qn.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(g,y,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),Qi.copy(v.backgroundRotation),Qi.x*=-1,Qi.y*=-1,Qi.z*=-1,f.isCubeTexture&&f.isRenderTargetTexture===!1&&(Qi.y*=-1,Qi.z*=-1),c.material.uniforms.envMap.value=f,c.material.uniforms.flipEnvMap.value=f.isCubeTexture&&f.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Hp.makeRotationFromEuler(Qi)),c.material.toneMapped=ee.getTransfer(f.colorSpace)!==ae,h===f&&u===f.version&&m===i.toneMapping||(c.material.needsUpdate=!0,h=f,u=f.version,m=i.toneMapping),c.layers.enableAll(),d.unshift(c,c.geometry,c.material,0,0,null)):f&&f.isTexture&&(o===void 0&&(o=new se(new Vn(2,2),new dn({name:"BackgroundMaterial",uniforms:$i(qn.background.uniforms),vertexShader:qn.background.vertexShader,fragmentShader:qn.background.fragmentShader,side:zr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=f,o.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,o.material.toneMapped=ee.getTransfer(f.colorSpace)!==ae,f.matrixAutoUpdate===!0&&f.updateMatrix(),o.material.uniforms.uvTransform.value.copy(f.matrix),h===f&&u===f.version&&m===i.toneMapping||(o.material.needsUpdate=!0,h=f,u=f.version,m=i.toneMapping),o.layers.enableAll(),d.unshift(o,o.geometry,o.material,0,0,null))},dispose:function(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0)}}}function Xp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=l(null),s=r,a=!1;function o(f){return i.bindVertexArray(f)}function c(f){return i.deleteVertexArray(f)}function l(f){let g=[],y=[],E=[];for(let M=0;M<e;M++)g[M]=0,y[M]=0,E[M]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:g,enabledAttributes:y,attributeDivisors:E,object:f,attributes:{},index:null}}function h(){let f=s.newAttributes;for(let g=0,y=f.length;g<y;g++)f[g]=0}function u(f){m(f,0)}function m(f,g){let y=s.newAttributes,E=s.enabledAttributes,M=s.attributeDivisors;y[f]=1,E[f]===0&&(i.enableVertexAttribArray(f),E[f]=1),M[f]!==g&&(i.vertexAttribDivisor(f,g),M[f]=g)}function p(){let f=s.newAttributes,g=s.enabledAttributes;for(let y=0,E=g.length;y<E;y++)g[y]!==f[y]&&(i.disableVertexAttribArray(y),g[y]=0)}function _(f,g,y,E,M,T,D){D===!0?i.vertexAttribIPointer(f,g,y,M,T):i.vertexAttribPointer(f,g,y,E,M,T)}function d(){v(),a=!0,s!==r&&(s=r,o(s.object))}function v(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(f,g,y,E,M){let T=!1,D=(function(B,b,I,w){let C=w.wireframe===!0,S=n[b.id];S===void 0&&(S={},n[b.id]=S);let P=B.isInstancedMesh===!0?B.id:0,L=S[P];L===void 0&&(L={},S[P]=L);let z=L[I.id];z===void 0&&(z={},L[I.id]=z);let O=z[C];return O===void 0&&(O=l(i.createVertexArray()),z[C]=O),O})(f,E,y,g);s!==D&&(s=D,o(s.object)),T=(function(B,b,I,w){let C=s.attributes,S=b.attributes,P=0,L=I.getAttributes();for(let z in L)if(L[z].location>=0){let O=C[z],et=S[z];if(et===void 0&&(z==="instanceMatrix"&&B.instanceMatrix&&(et=B.instanceMatrix),z==="instanceColor"&&B.instanceColor&&(et=B.instanceColor)),O===void 0||O.attribute!==et||et&&O.data!==et.data)return!0;P++}return s.attributesNum!==P||s.index!==w})(f,E,y,M),T&&(function(B,b,I,w){let C={},S=b.attributes,P=0,L=I.getAttributes();for(let z in L)if(L[z].location>=0){let O=S[z];O===void 0&&(z==="instanceMatrix"&&B.instanceMatrix&&(O=B.instanceMatrix),z==="instanceColor"&&B.instanceColor&&(O=B.instanceColor));let et={};et.attribute=O,O&&O.data&&(et.data=O.data),C[z]=et,P++}s.attributes=C,s.attributesNum=P,s.index=w})(f,E,y,M),M!==null&&t.update(M,i.ELEMENT_ARRAY_BUFFER),(T||a)&&(a=!1,(function(B,b,I,w){h();let C=w.attributes,S=I.getAttributes(),P=b.defaultAttributeValues;for(let L in S){let z=S[L];if(z.location>=0){let O=C[L];if(O===void 0&&(L==="instanceMatrix"&&B.instanceMatrix&&(O=B.instanceMatrix),L==="instanceColor"&&B.instanceColor&&(O=B.instanceColor)),O!==void 0){let et=O.normalized,K=O.itemSize,J=t.get(O);if(J===void 0)continue;let tt=J.buffer,H=J.type,V=J.bytesPerElement,j=H===i.INT||H===i.UNSIGNED_INT||O.gpuType===Mo;if(O.isInterleavedBufferAttribute){let Y=O.data,it=Y.stride,ct=O.offset;if(Y.isInstancedInterleavedBuffer){for(let A=0;A<z.locationSize;A++)m(z.location+A,Y.meshPerAttribute);B.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let A=0;A<z.locationSize;A++)u(z.location+A);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let A=0;A<z.locationSize;A++)_(z.location+A,K/z.locationSize,H,et,it*V,(ct+K/z.locationSize*A)*V,j)}else{if(O.isInstancedBufferAttribute){for(let Y=0;Y<z.locationSize;Y++)m(z.location+Y,O.meshPerAttribute);B.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let Y=0;Y<z.locationSize;Y++)u(z.location+Y);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let Y=0;Y<z.locationSize;Y++)_(z.location+Y,K/z.locationSize,H,et,K*V,K/z.locationSize*Y*V,j)}}else if(P!==void 0){let et=P[L];if(et!==void 0)switch(et.length){case 2:i.vertexAttrib2fv(z.location,et);break;case 3:i.vertexAttrib3fv(z.location,et);break;case 4:i.vertexAttrib4fv(z.location,et);break;default:i.vertexAttrib1fv(z.location,et)}}}}p()})(f,g,y,E),M!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(M).buffer))},reset:d,resetDefaultState:v,dispose:function(){d();for(let f in n){let g=n[f];for(let y in g){let E=g[y];for(let M in E){let T=E[M];for(let D in T)c(T[D].object),delete T[D];delete E[M]}}delete n[f]}},releaseStatesOfGeometry:function(f){if(n[f.id]===void 0)return;let g=n[f.id];for(let y in g){let E=g[y];for(let M in E){let T=E[M];for(let D in T)c(T[D].object),delete T[D];delete E[M]}}delete n[f.id]},releaseStatesOfObject:function(f){for(let g in n){let y=n[g],E=f.isInstancedMesh===!0?f.id:0,M=y[E];if(M!==void 0){for(let T in M){let D=M[T];for(let B in D)c(D[B].object),delete D[B];delete M[T]}delete y[E],Object.keys(y).length===0&&delete n[g]}}},releaseStatesOfProgram:function(f){for(let g in n){let y=n[g];for(let E in y){let M=y[E];if(M[f.id]===void 0)continue;let T=M[f.id];for(let D in T)c(T[D].object),delete T[D];delete M[f.id]}}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:p}}function jp(i,t,e){let n;function r(s,a,o){o!==0&&(i.drawArraysInstanced(n,s,a,o),e.update(a,n,o))}this.setMode=function(s){n=s},this.render=function(s,a){i.drawArrays(n,s,a),e.update(a,n,1)},this.renderInstances=r,this.renderMultiDraw=function(s,a,o){if(o===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,s,0,a,0,o);let c=0;for(let l=0;l<o;l++)c+=a[l];e.update(c,n,1)},this.renderMultiDrawInstances=function(s,a,o,c){if(o===0)return;let l=t.get("WEBGL_multi_draw");if(l===null)for(let h=0;h<s.length;h++)r(s[h],a[h],c[h]);else{l.multiDrawArraysInstancedWEBGL(n,s,0,a,0,c,0,o);let h=0;for(let u=0;u<o;u++)h+=a[u]*c[u];e.update(h,n,1)}}}function qp(i,t,e,n){let r;function s(c){if(c==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";c="mediump"}return c==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=e.precision!==void 0?e.precision:"highp",o=s(a);return o!==a&&(Ct("WebGLRenderer:",a,"not supported, using",o,"instead."),a=o),{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let c=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(c.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:s,textureFormatReadable:function(c){return c===Ln||n.convert(c)===i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(c){let l=c===Xn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(c!==pn&&n.convert(c)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&c!==Mn&&!l)},precision:a,logarithmicDepthBuffer:e.logarithmicDepthBuffer===!0,reversedDepthBuffer:e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),maxTextures:i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),maxVertexTextures:i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),maxTextureSize:i.getParameter(i.MAX_TEXTURE_SIZE),maxCubemapSize:i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:i.getParameter(i.MAX_VERTEX_ATTRIBS),maxVertexUniforms:i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:i.getParameter(i.MAX_VARYING_VECTORS),maxFragmentUniforms:i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),maxSamples:i.getParameter(i.MAX_SAMPLES),samples:i.getParameter(i.SAMPLES)}}function Yp(i){let t=this,e=null,n=0,r=!1,s=!1,a=new _n,o=new Bt,c={value:null,needsUpdate:!1};function l(h,u,m,p){let _=h!==null?h.length:0,d=null;if(_!==0){if(d=c.value,p!==!0||d===null){let v=m+4*_,f=u.matrixWorldInverse;o.getNormalMatrix(f),(d===null||d.length<v)&&(d=new Float32Array(v));for(let g=0,y=m;g!==_;++g,y+=4)a.copy(h[g]).applyMatrix4(f,o),a.normal.toArray(d,y),d[y+3]=a.constant}c.value=d,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,d}this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let m=h.length!==0||u||n!==0||r;return r=u,n=h.length,m},this.beginShadows=function(){s=!0,l(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){e=l(h,u,0)},this.setState=function(h,u,m){let p=h.clippingPlanes,_=h.clipIntersection,d=h.clipShadows,v=i.get(h);if(!r||p===null||p.length===0||s&&!d)s?l(null):(function(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0})();else{let f=s?0:n,g=4*f,y=v.clippingState||null;c.value=y,y=l(p,u,g,m);for(let E=0;E!==g;++E)y[E]=e[E];v.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=f}}}var nd=[.125,.215,.35,.446,.526,.582],js=20,qs=new Fr,id=new Ut,Yc=null,Zc=0,Jc=0,Kc=!1,Zp=new F,qr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,r=100,s={}){let{size:a=256,position:o=Zp}=s;Yc=this._renderer.getRenderTarget(),Zc=this._renderer.getActiveCubeFace(),Jc=this._renderer.getActiveMipmapLevel(),Kc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,r,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ad(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Yc,Zc,Jc),this._renderer.xr.enabled=Kc,t.scissorTest=!1,Xr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Gr||t.mapping===qi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Yc=this._renderer.getRenderTarget(),Zc=this._renderer.getActiveCubeFace(),Jc=this._renderer.getActiveMipmapLevel(),Kc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ke,minFilter:ke,generateMipmaps:!1,type:Xn,format:Ln,colorSpace:Gi,depthBuffer:!1},r=rd(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=rd(t,e,n);let{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=(function(a){let o=[],c=[],l=[],h=a,u=a-4+1+nd.length;for(let m=0;m<u;m++){let p=Math.pow(2,h);o.push(p);let _=1/p;m>a-4?_=nd[m-a+4-1]:m===0&&(_=0),c.push(_);let d=1/(p-2),v=-d,f=1+d,g=[v,v,f,v,f,f,v,v,f,f,v,f],y=6,E=6,M=3,T=2,D=1,B=new Float32Array(M*E*y),b=new Float32Array(T*E*y),I=new Float32Array(D*E*y);for(let C=0;C<y;C++){let S=C%3*2/3-1,P=C>2?0:-1,L=[S,P,0,S+2/3,P,0,S+2/3,P+1,0,S,P,0,S+2/3,P+1,0,S,P+1,0];B.set(L,M*E*C),b.set(g,T*E*C);let z=[C,C,C,C,C,C];I.set(z,D*E*C)}let w=new $t;w.setAttribute("position",new $e(B,M)),w.setAttribute("uv",new $e(b,T)),w.setAttribute("faceIndex",new $e(I,D)),l.push(new se(w,null)),h>4&&h--}return{lodMeshes:l,sizeLods:o,sigmas:c}})(s)),this._blurMaterial=(function(a,o,c){let l=new Float32Array(js),h=new F(0,1,0);return new dn({name:"SphericalGaussianBlur",defines:{n:js,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/c,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:l},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:No(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})})(s,t,e),this._ggxMaterial=(function(a,o,c){return new dn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:256,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/c,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:No(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})})(s,t,e)}return r}_compileMaterial(t){let e=new se(new $t,t);this._renderer.compile(e,qs)}_sceneToCubeUV(t,e,n,r,s){let a=new He(90,1,e,n),o=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],l=this._renderer,h=l.autoClear,u=l.toneMapping;l.getClearColor(id),l.toneMapping=In,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(r),l.clearDepth(),l.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new se(new Pn,new Hi({name:"PMREM.Background",side:je,depthWrite:!1,depthTest:!1})));let m=this._backgroundBox,p=m.material,_=!1,d=t.background;d?d.isColor&&(p.color.copy(d),t.background=null,_=!0):(p.color.copy(id),_=!0);for(let v=0;v<6;v++){let f=v%3;f===0?(a.up.set(0,o[v],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x+c[v],s.y,s.z)):f===1?(a.up.set(0,0,o[v]),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y+c[v],s.z)):(a.up.set(0,o[v],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y,s.z+c[v]));let g=this._cubeSize;Xr(r,f*g,v>2?g:0,g,g),l.setRenderTarget(r),_&&l.render(m,a),l.render(t,a)}l.toneMapping=u,l.autoClear=h,t.background=d}_textureToCubeUV(t,e){let n=this._renderer,r=t.mapping===Gr||t.mapping===qi;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ad()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=sd());let s=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=s,s.uniforms.envMap.value=t;let o=this._cubeSize;Xr(e,0,0,3*o,2*o),n.setRenderTarget(e),n.render(a,qs)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(t,s-1,s);e.autoClear=n}_applyGGXFilter(t,e,n){let r=this._renderer,s=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let c=a.uniforms,l=n/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),u=Math.sqrt(l*l-h*h)*(0+1.25*l),{_lodMax:m}=this,p=this._sizeLods[n],_=3*p*(n>m-4?n-m+4:0),d=4*(this._cubeSize-p);c.envMap.value=t.texture,c.roughness.value=u,c.mipInt.value=m-e,Xr(s,_,d,3*p,2*p),r.setRenderTarget(s),r.render(o,qs),c.envMap.value=s.texture,c.roughness.value=0,c.mipInt.value=m-n,Xr(t,_,d,3*p,2*p),r.setRenderTarget(t),r.render(o,qs)}_blur(t,e,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,r,"latitudinal",s),this._halfBlur(a,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&At("blur direction must be either latitudinal or longitudinal!");let h=this._lodMeshes[r];h.material=l;let u=l.uniforms,m=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*m):2*Math.PI/39,_=s/p,d=isFinite(s)?1+Math.floor(3*_):js;d>js&&Ct(`sigmaRadians, ${s}, is too large and will clip, as it requested ${d} samples when the maximum is set to 20`);let v=[],f=0;for(let E=0;E<js;++E){let M=E/_,T=Math.exp(-M*M/2);v.push(T),E===0?f+=T:E<d&&(f+=2*T)}for(let E=0;E<v.length;E++)v[E]=v[E]/f;u.envMap.value=t.texture,u.samples.value=d,u.weights.value=v,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:g}=this;u.dTheta.value=p,u.mipInt.value=g-n;let y=this._sizeLods[r];Xr(e,3*y*(r>g-4?r-g+4:0),4*(this._cubeSize-y),3*y,2*y),c.setRenderTarget(e),c.render(h,qs)}};function rd(i,t,e){let n=new cn(i,t,e);return n.texture.mapping=Ws,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Xr(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function sd(){return new dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:No(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function ad(){return new dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:No(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function No(){return`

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
	`}var Uo=class extends cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new Ts(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Pn(5,5,5),s=new dn({name:"CubemapFromEquirect",uniforms:$i(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:je,blending:Wn});s.uniforms.tEquirect.value=e;let a=new se(r,s),o=e.minFilter;return e.minFilter===Yi&&(e.minFilter=ke),new mo(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,r);t.setRenderTarget(s)}};function Jp(i){let t=new WeakMap,e=new WeakMap,n=null;function r(o,c){return c===vo?o.mapping=Gr:c===yo&&(o.mapping=qi),o}function s(o){let c=o.target;c.removeEventListener("dispose",s);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(o){let c=o.target;c.removeEventListener("dispose",a);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}return{get:function(o,c=!1){return o==null?null:c?(function(l){if(l&&l.isTexture){let h=l.mapping,u=h===vo||h===yo,m=h===Gr||h===qi;if(u||m){let p=e.get(l),_=p!==void 0?p.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==_)return n===null&&(n=new qr(i)),p=u?n.fromEquirectangular(l,p):n.fromCubemap(l,p),p.texture.pmremVersion=l.pmremVersion,e.set(l,p),p.texture;if(p!==void 0)return p.texture;{let d=l.image;return u&&d&&d.height>0||m&&d&&(function(v){let f=0,g=6;for(let y=0;y<g;y++)v[y]!==void 0&&f++;return f===g})(d)?(n===null&&(n=new qr(i)),p=u?n.fromEquirectangular(l):n.fromCubemap(l),p.texture.pmremVersion=l.pmremVersion,e.set(l,p),l.addEventListener("dispose",a),p.texture):null}}}return l})(o):(function(l){if(l&&l.isTexture){let h=l.mapping;if(h===vo||h===yo){if(t.has(l))return r(t.get(l).texture,l.mapping);{let u=l.image;if(u&&u.height>0){let m=new Uo(u.height);return m.fromEquirectangularTexture(i,l),t.set(l,m),l.addEventListener("dispose",s),r(m.texture,l.mapping)}return null}}}return l})(o)},dispose:function(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}}}function Kp(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let r=i.getExtension(n);return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let r=e(n);return r===null&&_s("WebGLRenderer: "+n+" extension not supported."),r}}}function $p(i,t,e,n){let r={},s=new WeakMap;function a(c){let l=c.target;l.index!==null&&t.remove(l.index);for(let u in l.attributes)t.remove(l.attributes[u]);l.removeEventListener("dispose",a),delete r[l.id];let h=s.get(l);h&&(t.remove(h),s.delete(l)),n.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,e.memory.geometries--}function o(c){let l=[],h=c.index,u=c.attributes.position,m=0;if(u===void 0)return;if(h!==null){let d=h.array;m=h.version;for(let v=0,f=d.length;v<f;v+=3){let g=d[v+0],y=d[v+1],E=d[v+2];l.push(g,y,y,E,E,g)}}else{let d=u.array;m=u.version;for(let v=0,f=d.length/3-1;v<f;v+=3){let g=v+0,y=v+1,E=v+2;l.push(g,y,y,E,E,g)}}let p=new(u.count>=65535?xs:ys)(l,1);p.version=m;let _=s.get(c);_&&t.remove(_),s.set(c,p)}return{get:function(c,l){return r[l.id]===!0||(l.addEventListener("dispose",a),r[l.id]=!0,e.memory.geometries++),l},update:function(c){let l=c.attributes;for(let h in l)t.update(l[h],i.ARRAY_BUFFER)},getWireframeAttribute:function(c){let l=s.get(c);if(l){let h=c.index;h!==null&&l.version<h.version&&o(c)}else o(c);return s.get(c)}}}function Qp(i,t,e){let n,r,s;function a(o,c,l){l!==0&&(i.drawElementsInstanced(n,c,r,o*s,l),e.update(c,n,l))}this.setMode=function(o){n=o},this.setIndex=function(o){r=o.type,s=o.bytesPerElement},this.render=function(o,c){i.drawElements(n,c,r,o*s),e.update(c,n,1)},this.renderInstances=a,this.renderMultiDraw=function(o,c,l){if(l===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,c,0,r,o,0,l);let h=0;for(let u=0;u<l;u++)h+=c[u];e.update(h,n,1)},this.renderMultiDrawInstances=function(o,c,l,h){if(l===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let m=0;m<o.length;m++)a(o[m]/s,c[m],h[m]);else{u.multiDrawElementsInstancedWEBGL(n,c,0,r,o,0,h,0,l);let m=0;for(let p=0;p<l;p++)m+=c[p]*h[p];e.update(m,n,1)}}}function tm(i){let t={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:t,programs:null,autoReset:!0,reset:function(){t.calls=0,t.triangles=0,t.points=0,t.lines=0},update:function(e,n,r){switch(t.calls++,n){case i.TRIANGLES:t.triangles+=r*(e/3);break;case i.LINES:t.lines+=r*(e/2);break;case i.LINE_STRIP:t.lines+=r*(e-1);break;case i.LINE_LOOP:t.lines+=r*e;break;case i.POINTS:t.points+=r*e;break;default:At("WebGLInfo: Unknown draw mode:",n)}}}}function em(i,t,e){let n=new WeakMap,r=new me;return{update:function(s,a,o){let c=s.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=l!==void 0?l.length:0,u=n.get(a);if(u===void 0||u.count!==h){let B=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",B)};u!==void 0&&u.texture.dispose();let m=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],f=a.morphAttributes.color||[],g=0;m===!0&&(g=1),p===!0&&(g=2),_===!0&&(g=3);let y=a.attributes.position.count*g,E=1;y>t.maxTextureSize&&(E=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let M=new Float32Array(y*E*4*h),T=new vs(M,y,E,h);T.type=Mn,T.needsUpdate=!0;let D=4*g;for(let b=0;b<h;b++){let I=d[b],w=v[b],C=f[b],S=y*E*4*b;for(let P=0;P<I.count;P++){let L=P*D;m===!0&&(r.fromBufferAttribute(I,P),M[S+L+0]=r.x,M[S+L+1]=r.y,M[S+L+2]=r.z,M[S+L+3]=0),p===!0&&(r.fromBufferAttribute(w,P),M[S+L+4]=r.x,M[S+L+5]=r.y,M[S+L+6]=r.z,M[S+L+7]=0),_===!0&&(r.fromBufferAttribute(C,P),M[S+L+8]=r.x,M[S+L+9]=r.y,M[S+L+10]=r.z,M[S+L+11]=C.itemSize===4?r.w:1)}}u={count:h,texture:T,size:new ot(y,E)},n.set(a,u),a.addEventListener("dispose",B)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",s.morphTexture,e);else{let m=0;for(let _=0;_<c.length;_++)m+=c[_];let p=a.morphTargetsRelative?1:1-m;o.getUniforms().setValue(i,"morphTargetBaseInfluence",p),o.getUniforms().setValue(i,"morphTargetInfluences",c)}o.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),o.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}}}function nm(i,t,e,n,r){let s=new WeakMap;function a(o){let c=o.target;c.removeEventListener("dispose",a),n.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:function(o){let c=r.render.frame,l=o.geometry,h=t.get(o,l);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),o.isInstancedMesh&&(o.hasEventListener("dispose",a)===!1&&o.addEventListener("dispose",a),s.get(o)!==c&&(e.update(o.instanceMatrix,i.ARRAY_BUFFER),o.instanceColor!==null&&e.update(o.instanceColor,i.ARRAY_BUFFER),s.set(o,c))),o.isSkinnedMesh){let u=o.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return h},dispose:function(){s=new WeakMap}}}var im={[Kl]:"LINEAR_TONE_MAPPING",[$l]:"REINHARD_TONE_MAPPING",[Ql]:"CINEON_TONE_MAPPING",[Hs]:"ACES_FILMIC_TONE_MAPPING",[ec]:"AGX_TONE_MAPPING",[nc]:"NEUTRAL_TONE_MAPPING",[tc]:"CUSTOM_TONE_MAPPING"};function rm(i,t,e,n,r){let s=new cn(t,e,{type:i,depthBuffer:n,stencilBuffer:r}),a=new cn(t,e,{type:Xn,depthBuffer:!1,stencilBuffer:!1}),o=new $t;o.setAttribute("position",new xt([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new xt([0,2,0,0,2,0],2));let c=new Qa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),l=new se(o,c),h=new Fr(-1,1,1,-1,0,1),u,m=null,p=null,_=!1,d=null,v=[],f=!1;this.setSize=function(g,y){s.setSize(g,y),a.setSize(g,y);for(let E=0;E<v.length;E++){let M=v[E];M.setSize&&M.setSize(g,y)}},this.setEffects=function(g){v=g,f=v.length>0&&v[0].isRenderPass===!0;let y=s.width,E=s.height;for(let M=0;M<v.length;M++){let T=v[M];T.setSize&&T.setSize(y,E)}},this.begin=function(g,y){if(_||g.toneMapping===In&&v.length===0)return!1;if(d=y,y!==null){let E=y.width,M=y.height;s.width===E&&s.height===M||this.setSize(E,M)}return f===!1&&g.setRenderTarget(s),u=g.toneMapping,g.toneMapping=In,!0},this.hasRenderPass=function(){return f},this.end=function(g,y){g.toneMapping=u,_=!0;let E=s,M=a;for(let T=0;T<v.length;T++){let D=v[T];if(D.enabled!==!1&&(D.render(g,M,E,y),D.needsSwap!==!1)){let B=E;E=M,M=B}}if(m!==g.outputColorSpace||p!==g.toneMapping){m=g.outputColorSpace,p=g.toneMapping,c.defines={},ee.getTransfer(m)===ae&&(c.defines.SRGB_TRANSFER="");let T=im[p];T&&(c.defines[T]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=E.texture,g.setRenderTarget(d),g.render(l,h),d=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){s.dispose(),a.dispose(),o.dispose(),c.dispose()}}var Ed=new Je,th=new Si(1,1),wd=new vs,Ad=new Na,Cd=new Ts,od=[],ld=[],cd=new Float32Array(16),hd=new Float32Array(9),ud=new Float32Array(4);function Yr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let r=t*e,s=od[r];if(s===void 0&&(s=new Float32Array(r),od[r]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(s,o)}return s}function Ne(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ue(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Oo(i,t){let e=ld[t];e===void 0&&(e=new Int32Array(t),ld[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function sm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function am(i,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y||(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2fv(this.addr,t),Ue(e,t)}}function om(i,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z||(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)e[0]===t.r&&e[1]===t.g&&e[2]===t.b||(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;i.uniform3fv(this.addr,t),Ue(e,t)}}function lm(i,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z&&e[3]===t.w||(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4fv(this.addr,t),Ue(e,t)}}function cm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ue(e,t)}else{if(Ne(e,n))return;ud.set(n),i.uniformMatrix2fv(this.addr,!1,ud),Ue(e,n)}}function hm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ue(e,t)}else{if(Ne(e,n))return;hd.set(n),i.uniformMatrix3fv(this.addr,!1,hd),Ue(e,n)}}function um(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ue(e,t)}else{if(Ne(e,n))return;cd.set(n),i.uniformMatrix4fv(this.addr,!1,cd),Ue(e,n)}}function dm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function pm(i,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y||(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2iv(this.addr,t),Ue(e,t)}}function mm(i,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z||(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3iv(this.addr,t),Ue(e,t)}}function fm(i,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z&&e[3]===t.w||(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4iv(this.addr,t),Ue(e,t)}}function gm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function _m(i,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y||(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2uiv(this.addr,t),Ue(e,t)}}function vm(i,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z||(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3uiv(this.addr,t),Ue(e,t)}}function ym(i,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z&&e[3]===t.w||(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4uiv(this.addr,t),Ue(e,t)}}function xm(i,t,e){let n=this.cache,r=e.allocateTextureUnit(),s;n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),this.type===i.SAMPLER_2D_SHADOW?(th.compareFunction=e.isReversedDepthBuffer()?Io:Po,s=th):s=Ed,e.setTexture2D(t||s,r)}function Mm(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||Ad,r)}function Sm(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||Cd,r)}function bm(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||wd,r)}function Tm(i,t){i.uniform1fv(this.addr,t)}function Em(i,t){let e=Yr(t,this.size,2);i.uniform2fv(this.addr,e)}function wm(i,t){let e=Yr(t,this.size,3);i.uniform3fv(this.addr,e)}function Am(i,t){let e=Yr(t,this.size,4);i.uniform4fv(this.addr,e)}function Cm(i,t){let e=Yr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Rm(i,t){let e=Yr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Pm(i,t){let e=Yr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Im(i,t){i.uniform1iv(this.addr,t)}function Lm(i,t){i.uniform2iv(this.addr,t)}function Dm(i,t){i.uniform3iv(this.addr,t)}function Nm(i,t){i.uniform4iv(this.addr,t)}function Um(i,t){i.uniform1uiv(this.addr,t)}function Fm(i,t){i.uniform2uiv(this.addr,t)}function Om(i,t){i.uniform3uiv(this.addr,t)}function Bm(i,t){i.uniform4uiv(this.addr,t)}function zm(i,t,e){let n=this.cache,r=t.length,s=Oo(e,r),a;Ne(n,s)||(i.uniform1iv(this.addr,s),Ue(n,s)),a=this.type===i.SAMPLER_2D_SHADOW?th:Ed;for(let o=0;o!==r;++o)e.setTexture2D(t[o]||a,s[o])}function km(i,t,e){let n=this.cache,r=t.length,s=Oo(e,r);Ne(n,s)||(i.uniform1iv(this.addr,s),Ue(n,s));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||Ad,s[a])}function Gm(i,t,e){let n=this.cache,r=t.length,s=Oo(e,r);Ne(n,s)||(i.uniform1iv(this.addr,s),Ue(n,s));for(let a=0;a!==r;++a)e.setTextureCube(t[a]||Cd,s[a])}function Vm(i,t,e){let n=this.cache,r=t.length,s=Oo(e,r);Ne(n,s)||(i.uniform1iv(this.addr,s),Ue(n,s));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||wd,s[a])}var eh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=(function(r){switch(r){case 5126:return sm;case 35664:return am;case 35665:return om;case 35666:return lm;case 35674:return cm;case 35675:return hm;case 35676:return um;case 5124:case 35670:return dm;case 35667:case 35671:return pm;case 35668:case 35672:return mm;case 35669:case 35673:return fm;case 5125:return gm;case 36294:return _m;case 36295:return vm;case 36296:return ym;case 35678:case 36198:case 36298:case 36306:case 35682:return xm;case 35679:case 36299:case 36307:return Mm;case 35680:case 36300:case 36308:case 36293:return Sm;case 36289:case 36303:case 36311:case 36292:return bm}})(e.type)}},nh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=(function(r){switch(r){case 5126:return Tm;case 35664:return Em;case 35665:return wm;case 35666:return Am;case 35674:return Cm;case 35675:return Rm;case 35676:return Pm;case 5124:case 35670:return Im;case 35667:case 35671:return Lm;case 35668:case 35672:return Dm;case 35669:case 35673:return Nm;case 5125:return Um;case 36294:return Fm;case 36295:return Om;case 36296:return Bm;case 35678:case 36198:case 36298:case 36306:case 35682:return zm;case 35679:case 36299:case 36307:return km;case 35680:case 36300:case 36308:case 36293:return Gm;case 36289:case 36303:case 36311:case 36292:return Vm}})(e.type)}},ih=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(t,e[o.id],n)}}},$c=/(\w+)(\])?(\[|\.)?/g;function dd(i,t){i.seq.push(t),i.map[t.id]=t}function Hm(i,t,e){let n=i.name,r=n.length;for($c.lastIndex=0;;){let s=$c.exec(n),a=$c.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o|=0),l===void 0||l==="["&&a+2===r){dd(e,l===void 0?new eh(o,i,t):new nh(o,i,t));break}{let h=e.map[o];h===void 0&&(h=new ih(o),dd(e,h)),e=h}}}var jr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a);Hm(o,t.getUniformLocation(e,o.name),this)}let r=[],s=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(t,e,n,r){let s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){let r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,a=e.length;s!==a;++s){let o=e[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,r)}}static seqWithValue(t,e){let n=[];for(let r=0,s=t.length;r!==s;++r){let a=t[r];a.id in e&&n.push(a)}return n}};function pd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Wm=0,md=new Bt;function fd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return e.toUpperCase()+`

`+r+`

`+(function(o,c){let l=o.split(`
`),h=[],u=Math.max(c-6,0),m=Math.min(c+6,l.length);for(let p=u;p<m;p++){let _=p+1;h.push(`${_===c?">":" "} ${_}: ${l[p]}`)}return h.join(`
`)})(i.getShaderSource(t),a)}return r}function Xm(i,t){let e=(function(n){ee._getMatrix(md,ee.workingColorSpace,n);let r=`mat3( ${md.elements.map(s=>s.toFixed(4))} )`;switch(ee.getTransfer(n)){case fs:return[r,"LinearTransferOETF"];case ae:return[r,"sRGBTransferOETF"];default:return Ct("WebGLProgram: Unsupported color space: ",n),[r,"LinearTransferOETF"]}})(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var jm={[Kl]:"Linear",[$l]:"Reinhard",[Ql]:"Cineon",[Hs]:"ACESFilmic",[ec]:"AgX",[nc]:"Neutral",[tc]:"Custom"};function qm(i,t){let e=jm[t];return e===void 0?(Ct("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Do=new F;function Ym(){return ee.getLuminanceCoefficients(Do),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Do.x.toFixed(4)}, ${Do.y.toFixed(4)}, ${Do.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ys(i){return i!==""}function gd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function _d(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Zm=/^[ \t]*#include +<([\w\d./]+)>/gm;function rh(i){return i.replace(Zm,Km)}var Jm=new Map;function Km(i,t){let e=Ht[t];if(e===void 0){let n=Jm.get(t);if(n===void 0)throw new Error("Can not resolve #include <"+t+">");e=Ht[n],Ct('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n)}return rh(e)}var $m=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vd(i){return i.replace($m,Qm)}function Qm(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function yd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var tf={[Gs]:"SHADOWMAP_TYPE_PCF",[Br]:"SHADOWMAP_TYPE_VSM"},ef={[Gr]:"ENVMAP_TYPE_CUBE",[qi]:"ENVMAP_TYPE_CUBE",[Ws]:"ENVMAP_TYPE_CUBE_UV"},nf={[qi]:"ENVMAP_MODE_REFRACTION"},rf={[Lu]:"ENVMAP_BLENDING_MULTIPLY",[Du]:"ENVMAP_BLENDING_MIX",[Nu]:"ENVMAP_BLENDING_ADD"};function sf(i,t,e,n){let r=i.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,c=(function(w){return tf[w.shadowMapType]||"SHADOWMAP_TYPE_BASIC"})(e),l=(function(w){return w.envMap===!1?"ENVMAP_TYPE_CUBE":ef[w.envMapMode]||"ENVMAP_TYPE_CUBE"})(e),h=(function(w){return w.envMap===!1?"ENVMAP_MODE_REFLECTION":nf[w.envMapMode]||"ENVMAP_MODE_REFLECTION"})(e),u=(function(w){return w.envMap===!1?"ENVMAP_BLENDING_NONE":rf[w.combine]||"ENVMAP_BLENDING_NONE"})(e),m=(function(w){let C=w.envMapCubeUVHeight;if(C===null)return null;let S=Math.log2(C)-2,P=1/C;return{texelWidth:1/(3*Math.max(Math.pow(2,S),112)),texelHeight:P,maxMip:S}})(e),p=(function(w){return[w.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",w.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ys).join(`
`)})(e),_=(function(w){let C=[];for(let S in w){let P=w[S];P!==!1&&C.push("#define "+S+" "+P)}return C.join(`
`)})(s),d=r.createProgram(),v,f,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Ys).join(`
`),v.length>0&&(v+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Ys).join(`
`),f.length>0&&(f+=`
`)):(v=[yd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ys).join(`
`),f=[yd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==In?"#define TONE_MAPPING":"",e.toneMapping!==In?Ht.tonemapping_pars_fragment:"",e.toneMapping!==In?qm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ht.colorspace_pars_fragment,Xm("linearToOutputTexel",e.outputColorSpace),Ym(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ys).join(`
`)),a=rh(a),a=gd(a,e),a=_d(a,e),o=rh(o),o=gd(o,e),o=_d(o,e),a=vd(a),o=vd(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,f=["#define varying in",e.glslVersion===Vc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Vc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let y=g+v+a,E=g+f+o,M=pd(r,r.VERTEX_SHADER,y),T=pd(r,r.FRAGMENT_SHADER,E);function D(w){if(i.debug.checkShaderErrors){let C=r.getProgramInfoLog(d)||"",S=r.getShaderInfoLog(M)||"",P=r.getShaderInfoLog(T)||"",L=C.trim(),z=S.trim(),O=P.trim(),et=!0,K=!0;if(r.getProgramParameter(d,r.LINK_STATUS)===!1)if(et=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,d,M,T);else{let J=fd(r,M,"vertex"),tt=fd(r,T,"fragment");At("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(d,r.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+L+`
`+J+`
`+tt)}else L!==""?Ct("WebGLProgram: Program Info Log:",L):z!==""&&O!==""||(K=!1);K&&(w.diagnostics={runnable:et,programLog:L,vertexShader:{log:z,prefix:v},fragmentShader:{log:O,prefix:f}})}r.deleteShader(M),r.deleteShader(T),B=new jr(r,d),b=(function(C,S){let P={},L=C.getProgramParameter(S,C.ACTIVE_ATTRIBUTES);for(let z=0;z<L;z++){let O=C.getActiveAttrib(S,z),et=O.name,K=1;O.type===C.FLOAT_MAT2&&(K=2),O.type===C.FLOAT_MAT3&&(K=3),O.type===C.FLOAT_MAT4&&(K=4),P[et]={type:O.type,location:C.getAttribLocation(S,et),locationSize:K}}return P})(r,d)}let B,b;r.attachShader(d,M),r.attachShader(d,T),e.index0AttributeName!==void 0?r.bindAttribLocation(d,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(d,0,"position"),r.linkProgram(d),this.getUniforms=function(){return B===void 0&&D(this),B},this.getAttributes=function(){return b===void 0&&D(this),b};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=r.getProgramParameter(d,37297)),I},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Wm++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=M,this.fragmentShader=T,this}var af=0,sh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ah(t),e.set(t,n)),n}},ah=class{constructor(t){this.id=af++,this.code=t,this.usedTimes=0}};function of(i,t,e,n,r,s){let a=new Er,o=new sh,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,m=n.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(d){return c.add(d),d===0?"uv":`uv${d}`}return{getParameters:function(d,v,f,g,y){let E=g.fog,M=y.geometry,T=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?g.environment:null,D=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,B=t.get(d.envMap||T,D),b=B&&B.mapping===Ws?B.image.height:null,I=p[d.type];d.precision!==null&&(m=n.getMaxPrecision(d.precision),m!==d.precision&&Ct("WebGLProgram.getParameters:",d.precision,"not supported, using",m,"instead."));let w=M.morphAttributes.position||M.morphAttributes.normal||M.morphAttributes.color,C=w!==void 0?w.length:0,S,P,L,z,O=0;if(M.morphAttributes.position!==void 0&&(O=1),M.morphAttributes.normal!==void 0&&(O=2),M.morphAttributes.color!==void 0&&(O=3),I){let Te=qn[I];S=Te.vertexShader,P=Te.fragmentShader}else S=d.vertexShader,P=d.fragmentShader,o.update(d),L=o.getVertexShaderID(d),z=o.getFragmentShaderID(d);let et=i.getRenderTarget(),K=i.state.buffers.depth.getReversed(),J=y.isInstancedMesh===!0,tt=y.isBatchedMesh===!0,H=!!d.map,V=!!d.matcap,j=!!B,Y=!!d.aoMap,it=!!d.lightMap,ct=!!d.bumpMap,A=!!d.normalMap,R=!!d.displacementMap,G=!!d.emissiveMap,k=!!d.metalnessMap,x=!!d.roughnessMap,N=d.anisotropy>0,X=d.clearcoat>0,W=d.dispersion>0,Q=d.iridescence>0,nt=d.sheen>0,Z=d.transmission>0,ht=N&&!!d.anisotropyMap,at=X&&!!d.clearcoatMap,ut=X&&!!d.clearcoatNormalMap,dt=X&&!!d.clearcoatRoughnessMap,ft=Q&&!!d.iridescenceMap,Lt=Q&&!!d.iridescenceThicknessMap,Xt=nt&&!!d.sheenColorMap,re=nt&&!!d.sheenRoughnessMap,Qt=!!d.specularMap,Mt=!!d.specularColorMap,zt=!!d.specularIntensityMap,ce=Z&&!!d.transmissionMap,Oe=Z&&!!d.thicknessMap,vt=!!d.gradientMap,Vt=!!d.alphaMap,jt=d.alphaTest>0,ir=!!d.alphaHash,Ii=!!d.extensions,Ye=In;d.toneMapped&&(et!==null&&et.isXRRenderTarget!==!0||(Ye=i.toneMapping));let de={shaderID:I,shaderType:d.type,shaderName:d.name,vertexShader:S,fragmentShader:P,defines:d.defines,customVertexShaderID:L,customFragmentShaderID:z,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:m,batching:tt,batchingColor:tt&&y._colorsTexture!==null,instancing:J,instancingColor:J&&y.instanceColor!==null,instancingMorph:J&&y.morphTexture!==null,outputColorSpace:et===null?i.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:Gi,alphaToCoverage:!!d.alphaToCoverage,map:H,matcap:V,envMap:j,envMapMode:j&&B.mapping,envMapCubeUVHeight:b,aoMap:Y,lightMap:it,bumpMap:ct,normalMap:A,displacementMap:R,emissiveMap:G,normalMapObjectSpace:A&&d.normalMapType===zu,normalMapTangentSpace:A&&d.normalMapType===Bu,metalnessMap:k,roughnessMap:x,anisotropy:N,anisotropyMap:ht,clearcoat:X,clearcoatMap:at,clearcoatNormalMap:ut,clearcoatRoughnessMap:dt,dispersion:W,iridescence:Q,iridescenceMap:ft,iridescenceThicknessMap:Lt,sheen:nt,sheenColorMap:Xt,sheenRoughnessMap:re,specularMap:Qt,specularColorMap:Mt,specularIntensityMap:zt,transmission:Z,transmissionMap:ce,thicknessMap:Oe,gradientMap:vt,opaque:d.transparent===!1&&d.blending===Vs&&d.alphaToCoverage===!1,alphaMap:Vt,alphaTest:jt,alphaHash:ir,combine:d.combine,mapUv:H&&_(d.map.channel),aoMapUv:Y&&_(d.aoMap.channel),lightMapUv:it&&_(d.lightMap.channel),bumpMapUv:ct&&_(d.bumpMap.channel),normalMapUv:A&&_(d.normalMap.channel),displacementMapUv:R&&_(d.displacementMap.channel),emissiveMapUv:G&&_(d.emissiveMap.channel),metalnessMapUv:k&&_(d.metalnessMap.channel),roughnessMapUv:x&&_(d.roughnessMap.channel),anisotropyMapUv:ht&&_(d.anisotropyMap.channel),clearcoatMapUv:at&&_(d.clearcoatMap.channel),clearcoatNormalMapUv:ut&&_(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:dt&&_(d.clearcoatRoughnessMap.channel),iridescenceMapUv:ft&&_(d.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&_(d.iridescenceThicknessMap.channel),sheenColorMapUv:Xt&&_(d.sheenColorMap.channel),sheenRoughnessMapUv:re&&_(d.sheenRoughnessMap.channel),specularMapUv:Qt&&_(d.specularMap.channel),specularColorMapUv:Mt&&_(d.specularColorMap.channel),specularIntensityMapUv:zt&&_(d.specularIntensityMap.channel),transmissionMapUv:ce&&_(d.transmissionMap.channel),thicknessMapUv:Oe&&_(d.thicknessMap.channel),alphaMapUv:Vt&&_(d.alphaMap.channel),vertexTangents:!!M.attributes.tangent&&(A||N),vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!M.attributes.color&&M.attributes.color.itemSize===4,pointsUvs:y.isPoints===!0&&!!M.attributes.uv&&(H||Vt),fog:!!E,useFog:d.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||M.attributes.normal===void 0&&A===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:K,skinning:y.isSkinnedMesh===!0,morphTargets:M.morphAttributes.position!==void 0,morphNormals:M.morphAttributes.normal!==void 0,morphColors:M.morphAttributes.color!==void 0,morphTargetsCount:C,morphTextureStride:O,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&f.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ye,decodeVideoTexture:H&&d.map.isVideoTexture===!0&&ee.getTransfer(d.map.colorSpace)===ae,decodeVideoTextureEmissive:G&&d.emissiveMap.isVideoTexture===!0&&ee.getTransfer(d.emissiveMap.colorSpace)===ae,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===ne,flipSided:d.side===je,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:Ii&&d.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ii&&d.extensions.multiDraw===!0||tt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return de.vertexUv1s=c.has(1),de.vertexUv2s=c.has(2),de.vertexUv3s=c.has(3),c.clear(),de},getProgramCacheKey:function(d){let v=[];if(d.shaderID?v.push(d.shaderID):(v.push(d.customVertexShaderID),v.push(d.customFragmentShaderID)),d.defines!==void 0)for(let f in d.defines)v.push(f),v.push(d.defines[f]);return d.isRawShaderMaterial===!1&&((function(f,g){f.push(g.precision),f.push(g.outputColorSpace),f.push(g.envMapMode),f.push(g.envMapCubeUVHeight),f.push(g.mapUv),f.push(g.alphaMapUv),f.push(g.lightMapUv),f.push(g.aoMapUv),f.push(g.bumpMapUv),f.push(g.normalMapUv),f.push(g.displacementMapUv),f.push(g.emissiveMapUv),f.push(g.metalnessMapUv),f.push(g.roughnessMapUv),f.push(g.anisotropyMapUv),f.push(g.clearcoatMapUv),f.push(g.clearcoatNormalMapUv),f.push(g.clearcoatRoughnessMapUv),f.push(g.iridescenceMapUv),f.push(g.iridescenceThicknessMapUv),f.push(g.sheenColorMapUv),f.push(g.sheenRoughnessMapUv),f.push(g.specularMapUv),f.push(g.specularColorMapUv),f.push(g.specularIntensityMapUv),f.push(g.transmissionMapUv),f.push(g.thicknessMapUv),f.push(g.combine),f.push(g.fogExp2),f.push(g.sizeAttenuation),f.push(g.morphTargetsCount),f.push(g.morphAttributeCount),f.push(g.numDirLights),f.push(g.numPointLights),f.push(g.numSpotLights),f.push(g.numSpotLightMaps),f.push(g.numHemiLights),f.push(g.numRectAreaLights),f.push(g.numDirLightShadows),f.push(g.numPointLightShadows),f.push(g.numSpotLightShadows),f.push(g.numSpotLightShadowsWithMaps),f.push(g.numLightProbes),f.push(g.shadowMapType),f.push(g.toneMapping),f.push(g.numClippingPlanes),f.push(g.numClipIntersection),f.push(g.depthPacking)})(v,d),(function(f,g){a.disableAll(),g.instancing&&a.enable(0),g.instancingColor&&a.enable(1),g.instancingMorph&&a.enable(2),g.matcap&&a.enable(3),g.envMap&&a.enable(4),g.normalMapObjectSpace&&a.enable(5),g.normalMapTangentSpace&&a.enable(6),g.clearcoat&&a.enable(7),g.iridescence&&a.enable(8),g.alphaTest&&a.enable(9),g.vertexColors&&a.enable(10),g.vertexAlphas&&a.enable(11),g.vertexUv1s&&a.enable(12),g.vertexUv2s&&a.enable(13),g.vertexUv3s&&a.enable(14),g.vertexTangents&&a.enable(15),g.anisotropy&&a.enable(16),g.alphaHash&&a.enable(17),g.batching&&a.enable(18),g.dispersion&&a.enable(19),g.batchingColor&&a.enable(20),g.gradientMap&&a.enable(21),f.push(a.mask),a.disableAll(),g.fog&&a.enable(0),g.useFog&&a.enable(1),g.flatShading&&a.enable(2),g.logarithmicDepthBuffer&&a.enable(3),g.reversedDepthBuffer&&a.enable(4),g.skinning&&a.enable(5),g.morphTargets&&a.enable(6),g.morphNormals&&a.enable(7),g.morphColors&&a.enable(8),g.premultipliedAlpha&&a.enable(9),g.shadowMapEnabled&&a.enable(10),g.doubleSided&&a.enable(11),g.flipSided&&a.enable(12),g.useDepthPacking&&a.enable(13),g.dithering&&a.enable(14),g.transmission&&a.enable(15),g.sheen&&a.enable(16),g.opaque&&a.enable(17),g.pointsUvs&&a.enable(18),g.decodeVideoTexture&&a.enable(19),g.decodeVideoTextureEmissive&&a.enable(20),g.alphaToCoverage&&a.enable(21),f.push(a.mask)})(v,d),v.push(i.outputColorSpace)),v.push(d.customProgramCacheKey),v.join()},getUniforms:function(d){let v=p[d.type],f;if(v){let g=qn[v];f=td.clone(g.uniforms)}else f=d.uniforms;return f},acquireProgram:function(d,v){let f=h.get(v);return f!==void 0?++f.usedTimes:(f=new sf(i,v,d,r),l.push(f),h.set(v,f)),f},releaseProgram:function(d){if(--d.usedTimes===0){let v=l.indexOf(d);l[v]=l[l.length-1],l.pop(),h.delete(d.cacheKey),d.destroy()}},releaseShaderCache:function(d){o.remove(d)},programs:l,dispose:function(){o.dispose()}}}function lf(){let i=new WeakMap;return{has:function(t){return i.has(t)},get:function(t){let e=i.get(t);return e===void 0&&(e={},i.set(t,e)),e},remove:function(t){i.delete(t)},update:function(t,e,n){i.get(t)[e]=n},dispose:function(){i=new WeakMap}}}function cf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function xd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Md(){let i=[],t=0,e=[],n=[],r=[];function s(o){let c=0;return o.isInstancedMesh&&(c+=2),o.isSkinnedMesh&&(c+=1),c}function a(o,c,l,h,u,m){let p=i[t];return p===void 0?(p={id:o.id,object:o,geometry:c,material:l,materialVariant:s(o),groupOrder:h,renderOrder:o.renderOrder,z:u,group:m},i[t]=p):(p.id=o.id,p.object=o,p.geometry=c,p.material=l,p.materialVariant=s(o),p.groupOrder=h,p.renderOrder=o.renderOrder,p.z=u,p.group=m),t++,p}return{opaque:e,transmissive:n,transparent:r,init:function(){t=0,e.length=0,n.length=0,r.length=0},push:function(o,c,l,h,u,m){let p=a(o,c,l,h,u,m);l.transmission>0?n.push(p):l.transparent===!0?r.push(p):e.push(p)},unshift:function(o,c,l,h,u,m){let p=a(o,c,l,h,u,m);l.transmission>0?n.unshift(p):l.transparent===!0?r.unshift(p):e.unshift(p)},finish:function(){for(let o=t,c=i.length;o<c;o++){let l=i[o];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(o,c){e.length>1&&e.sort(o||cf),n.length>1&&n.sort(c||xd),r.length>1&&r.sort(c||xd)}}}function hf(){let i=new WeakMap;return{get:function(t,e){let n=i.get(t),r;return n===void 0?(r=new Md,i.set(t,[r])):e>=n.length?(r=new Md,n.push(r)):r=n[e],r},dispose:function(){i=new WeakMap}}}function uf(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new Ut};break;case"SpotLight":e={position:new F,direction:new F,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new F,halfWidth:new F,halfHeight:new F}}return i[t.id]=e,e}}}var df=0;function pf(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function mf(i){let t=new uf,e=(function(){let o={};return{get:function(c){if(o[c.id]!==void 0)return o[c.id];let l;switch(c.type){case"DirectionalLight":case"SpotLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3}}return o[c.id]=l,l}}})(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new F);let r=new F,s=new kt,a=new kt;return{setup:function(o){let c=0,l=0,h=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let u=0,m=0,p=0,_=0,d=0,v=0,f=0,g=0,y=0,E=0,M=0;o.sort(pf);for(let D=0,B=o.length;D<B;D++){let b=o[D],I=b.color,w=b.intensity,C=b.distance,S=null;if(b.shadow&&b.shadow.map&&(S=b.shadow.map.texture.format===Wr?b.shadow.map.texture:b.shadow.map.depthTexture||b.shadow.map.texture),b.isAmbientLight)c+=I.r*w,l+=I.g*w,h+=I.b*w;else if(b.isLightProbe){for(let P=0;P<9;P++)n.probe[P].addScaledVector(b.sh.coefficients[P],w);M++}else if(b.isDirectionalLight){let P=t.get(b);if(P.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let L=b.shadow,z=e.get(b);z.shadowIntensity=L.intensity,z.shadowBias=L.bias,z.shadowNormalBias=L.normalBias,z.shadowRadius=L.radius,z.shadowMapSize=L.mapSize,n.directionalShadow[u]=z,n.directionalShadowMap[u]=S,n.directionalShadowMatrix[u]=b.shadow.matrix,v++}n.directional[u]=P,u++}else if(b.isSpotLight){let P=t.get(b);P.position.setFromMatrixPosition(b.matrixWorld),P.color.copy(I).multiplyScalar(w),P.distance=C,P.coneCos=Math.cos(b.angle),P.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),P.decay=b.decay,n.spot[p]=P;let L=b.shadow;if(b.map&&(n.spotLightMap[y]=b.map,y++,L.updateMatrices(b),b.castShadow&&E++),n.spotLightMatrix[p]=L.matrix,b.castShadow){let z=e.get(b);z.shadowIntensity=L.intensity,z.shadowBias=L.bias,z.shadowNormalBias=L.normalBias,z.shadowRadius=L.radius,z.shadowMapSize=L.mapSize,n.spotShadow[p]=z,n.spotShadowMap[p]=S,g++}p++}else if(b.isRectAreaLight){let P=t.get(b);P.color.copy(I).multiplyScalar(w),P.halfWidth.set(.5*b.width,0,0),P.halfHeight.set(0,.5*b.height,0),n.rectArea[_]=P,_++}else if(b.isPointLight){let P=t.get(b);if(P.color.copy(b.color).multiplyScalar(b.intensity),P.distance=b.distance,P.decay=b.decay,b.castShadow){let L=b.shadow,z=e.get(b);z.shadowIntensity=L.intensity,z.shadowBias=L.bias,z.shadowNormalBias=L.normalBias,z.shadowRadius=L.radius,z.shadowMapSize=L.mapSize,z.shadowCameraNear=L.camera.near,z.shadowCameraFar=L.camera.far,n.pointShadow[m]=z,n.pointShadowMap[m]=S,n.pointShadowMatrix[m]=b.shadow.matrix,f++}n.point[m]=P,m++}else if(b.isHemisphereLight){let P=t.get(b);P.skyColor.copy(b.color).multiplyScalar(w),P.groundColor.copy(b.groundColor).multiplyScalar(w),n.hemi[d]=P,d++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=gt.LTC_FLOAT_1,n.rectAreaLTC2=gt.LTC_FLOAT_2):(n.rectAreaLTC1=gt.LTC_HALF_1,n.rectAreaLTC2=gt.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=l,n.ambient[2]=h;let T=n.hash;T.directionalLength===u&&T.pointLength===m&&T.spotLength===p&&T.rectAreaLength===_&&T.hemiLength===d&&T.numDirectionalShadows===v&&T.numPointShadows===f&&T.numSpotShadows===g&&T.numSpotMaps===y&&T.numLightProbes===M||(n.directional.length=u,n.spot.length=p,n.rectArea.length=_,n.point.length=m,n.hemi.length=d,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=f,n.pointShadowMap.length=f,n.spotShadow.length=g,n.spotShadowMap.length=g,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=f,n.spotLightMatrix.length=g+y-E,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=M,T.directionalLength=u,T.pointLength=m,T.spotLength=p,T.rectAreaLength=_,T.hemiLength=d,T.numDirectionalShadows=v,T.numPointShadows=f,T.numSpotShadows=g,T.numSpotMaps=y,T.numLightProbes=M,n.version=df++)},setupView:function(o,c){let l=0,h=0,u=0,m=0,p=0,_=c.matrixWorldInverse;for(let d=0,v=o.length;d<v;d++){let f=o[d];if(f.isDirectionalLight){let g=n.directional[l];g.direction.setFromMatrixPosition(f.matrixWorld),r.setFromMatrixPosition(f.target.matrixWorld),g.direction.sub(r),g.direction.transformDirection(_),l++}else if(f.isSpotLight){let g=n.spot[u];g.position.setFromMatrixPosition(f.matrixWorld),g.position.applyMatrix4(_),g.direction.setFromMatrixPosition(f.matrixWorld),r.setFromMatrixPosition(f.target.matrixWorld),g.direction.sub(r),g.direction.transformDirection(_),u++}else if(f.isRectAreaLight){let g=n.rectArea[m];g.position.setFromMatrixPosition(f.matrixWorld),g.position.applyMatrix4(_),a.identity(),s.copy(f.matrixWorld),s.premultiply(_),a.extractRotation(s),g.halfWidth.set(.5*f.width,0,0),g.halfHeight.set(0,.5*f.height,0),g.halfWidth.applyMatrix4(a),g.halfHeight.applyMatrix4(a),m++}else if(f.isPointLight){let g=n.point[h];g.position.setFromMatrixPosition(f.matrixWorld),g.position.applyMatrix4(_),h++}else if(f.isHemisphereLight){let g=n.hemi[p];g.direction.setFromMatrixPosition(f.matrixWorld),g.direction.transformDirection(_),p++}}},state:n}}function Sd(i){let t=new mf(i),e=[],n=[],r={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:function(s){r.camera=s,e.length=0,n.length=0},state:r,setupLights:function(){t.setup(e)},setupLightsView:function(s){t.setupView(e,s)},pushLight:function(s){e.push(s)},pushShadow:function(s){n.push(s)}}}function ff(i){let t=new WeakMap;return{get:function(e,n=0){let r=t.get(e),s;return r===void 0?(s=new Sd(i),t.set(e,[s])):n>=r.length?(s=new Sd(i),r.push(s)):s=r[n],s},dispose:function(){t=new WeakMap}}}var gf=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],_f=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],bd=new kt,Zs=new F,Qc=new F;function vf(i,t,e){let n=new Mi,r=new ot,s=new ot,a=new me,o=new to,c=new eo,l={},h=e.maxTextureSize,u={[zr]:je,[je]:zr,[ne]:ne},m=new dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:`void main() {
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
}`}),p=m.clone();p.defines.HORIZONTAL_PASS=1;let _=new $t;_.setAttribute("position",new $e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let d=new se(_,m),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gs;let f=this.type;function g(T,D){let B=t.update(d);m.defines.VSM_SAMPLES!==T.blurSamples&&(m.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,m.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new cn(r.x,r.y,{format:Wr,type:Xn})),m.uniforms.shadow_pass.value=T.map.depthTexture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(D,null,B,m,d,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(D,null,B,p,d,null)}function y(T,D,B,b){let I=null,w=B.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(w!==void 0)I=w;else if(I=B.isPointLight===!0?c:o,i.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0||D.alphaToCoverage===!0){let C=I.uuid,S=D.uuid,P=l[C];P===void 0&&(P={},l[C]=P);let L=P[S];L===void 0&&(L=I.clone(),P[S]=L,D.addEventListener("dispose",M)),I=L}return I.visible=D.visible,I.wireframe=D.wireframe,I.side=b===Br?D.shadowSide!==null?D.shadowSide:D.side:D.shadowSide!==null?D.shadowSide:u[D.side],I.alphaMap=D.alphaMap,I.alphaTest=D.alphaToCoverage===!0?.5:D.alphaTest,I.map=D.map,I.clipShadows=D.clipShadows,I.clippingPlanes=D.clippingPlanes,I.clipIntersection=D.clipIntersection,I.displacementMap=D.displacementMap,I.displacementScale=D.displacementScale,I.displacementBias=D.displacementBias,I.wireframeLinewidth=D.wireframeLinewidth,I.linewidth=D.linewidth,B.isPointLight===!0&&I.isMeshDistanceMaterial===!0&&(i.properties.get(I).light=B),I}function E(T,D,B,b,I){if(T.visible===!1)return;if(T.layers.test(D.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&I===Br)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,T.matrixWorld);let C=t.update(T),S=T.material;if(Array.isArray(S)){let P=C.groups;for(let L=0,z=P.length;L<z;L++){let O=P[L],et=S[O.materialIndex];if(et&&et.visible){let K=y(T,et,b,I);T.onBeforeShadow(i,T,D,B,C,K,O),i.renderBufferDirect(B,null,C,K,T,O),T.onAfterShadow(i,T,D,B,C,K,O)}}}else if(S.visible){let P=y(T,S,b,I);T.onBeforeShadow(i,T,D,B,C,P,null),i.renderBufferDirect(B,null,C,P,T,null),T.onAfterShadow(i,T,D,B,C,P,null)}}let w=T.children;for(let C=0,S=w.length;C<S;C++)E(w[C],D,B,b,I)}function M(T){T.target.removeEventListener("dispose",M);for(let D in l){let B=l[D],b=T.target.uuid;b in B&&(B[b].dispose(),delete B[b])}}this.render=function(T,D,B){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||T.length===0)return;this.type===go&&(Ct("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Gs);let b=i.getRenderTarget(),I=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),C=i.state;C.setBlending(Wn),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let S=f!==this.type;S&&D.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(L=>L.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,L=T.length;P<L;P++){let z=T[P],O=z.shadow;if(O===void 0){Ct("WebGLShadowMap:",z,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;r.copy(O.mapSize);let et=O.getFrameExtents();r.multiply(et),s.copy(O.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/et.x),r.x=s.x*et.x,O.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/et.y),r.y=s.y*et.y,O.mapSize.y=s.y));let K=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=K,O.map===null||S===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Br){if(z.isPointLight){Ct("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new cn(r.x,r.y,{format:Wr,type:Xn,minFilter:ke,magFilter:ke,generateMipmaps:!1}),O.map.texture.name=z.name+".shadowMap",O.map.depthTexture=new Si(r.x,r.y,Mn),O.map.depthTexture.name=z.name+".shadowMapDepth",O.map.depthTexture.format=Ai,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Qe,O.map.depthTexture.magFilter=Qe}else z.isPointLight?(O.map=new Uo(r.x),O.map.depthTexture=new Fa(r.x,li)):(O.map=new cn(r.x,r.y),O.map.depthTexture=new Si(r.x,r.y,li)),O.map.depthTexture.name=z.name+".shadowMap",O.map.depthTexture.format=Ai,this.type===Gs?(O.map.depthTexture.compareFunction=K?Io:Po,O.map.depthTexture.minFilter=ke,O.map.depthTexture.magFilter=ke):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Qe,O.map.depthTexture.magFilter=Qe);O.camera.updateProjectionMatrix()}let J=O.map.isWebGLCubeRenderTarget?6:1;for(let tt=0;tt<J;tt++){if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,tt),i.clear();else{tt===0&&(i.setRenderTarget(O.map),i.clear());let H=O.getViewport(tt);a.set(s.x*H.x,s.y*H.y,s.x*H.z,s.y*H.w),C.viewport(a)}if(z.isPointLight){let H=O.camera,V=O.matrix,j=z.distance||H.far;j!==H.far&&(H.far=j,H.updateProjectionMatrix()),Zs.setFromMatrixPosition(z.matrixWorld),H.position.copy(Zs),Qc.copy(H.position),Qc.add(gf[tt]),H.up.copy(_f[tt]),H.lookAt(Qc),H.updateMatrixWorld(),V.makeTranslation(-Zs.x,-Zs.y,-Zs.z),bd.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),O._frustum.setFromProjectionMatrix(bd,H.coordinateSystem,H.reversedDepth)}else O.updateMatrices(z);n=O.getFrustum(),E(D,B,O.camera,z,this.type)}O.isPointLightShadow!==!0&&this.type===Br&&g(O,B),O.needsUpdate=!1}f=this.type,v.needsUpdate=!1,i.setRenderTarget(b,I,w)}}function yf(i,t){let e=new function(){let x=!1,N=new me,X=null,W=new me(0,0,0,0);return{setMask:function(Q){X===Q||x||(i.colorMask(Q,Q,Q,Q),X=Q)},setLocked:function(Q){x=Q},setClear:function(Q,nt,Z,ht,at){at===!0&&(Q*=ht,nt*=ht,Z*=ht),N.set(Q,nt,Z,ht),W.equals(N)===!1&&(i.clearColor(Q,nt,Z,ht),W.copy(N))},reset:function(){x=!1,X=null,W.set(-1,0,0,0)}}},n=new function(){let x=!1,N=!1,X=null,W=null,Q=null;return{setReversed:function(nt){if(N!==nt){let Z=t.get("EXT_clip_control");nt?Z.clipControlEXT(Z.LOWER_LEFT_EXT,Z.ZERO_TO_ONE_EXT):Z.clipControlEXT(Z.LOWER_LEFT_EXT,Z.NEGATIVE_ONE_TO_ONE_EXT),N=nt;let ht=Q;Q=null,this.setClear(ht)}},getReversed:function(){return N},setTest:function(nt){nt?j(i.DEPTH_TEST):Y(i.DEPTH_TEST)},setMask:function(nt){X===nt||x||(i.depthMask(nt),X=nt)},setFunc:function(nt){if(N&&(nt=Zu[nt]),W!==nt){switch(nt){case Wl:i.depthFunc(i.NEVER);break;case Xl:i.depthFunc(i.ALWAYS);break;case jl:i.depthFunc(i.LESS);break;case _o:i.depthFunc(i.LEQUAL);break;case ql:i.depthFunc(i.EQUAL);break;case Yl:i.depthFunc(i.GEQUAL);break;case Zl:i.depthFunc(i.GREATER);break;case Jl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}W=nt}},setLocked:function(nt){x=nt},setClear:function(nt){Q!==nt&&(Q=nt,N&&(nt=1-nt),i.clearDepth(nt))},reset:function(){x=!1,X=null,W=null,Q=null,N=!1}}},r=new function(){let x=!1,N=null,X=null,W=null,Q=null,nt=null,Z=null,ht=null,at=null;return{setTest:function(ut){x||(ut?j(i.STENCIL_TEST):Y(i.STENCIL_TEST))},setMask:function(ut){N===ut||x||(i.stencilMask(ut),N=ut)},setFunc:function(ut,dt,ft){X===ut&&W===dt&&Q===ft||(i.stencilFunc(ut,dt,ft),X=ut,W=dt,Q=ft)},setOp:function(ut,dt,ft){nt===ut&&Z===dt&&ht===ft||(i.stencilOp(ut,dt,ft),nt=ut,Z=dt,ht=ft)},setLocked:function(ut){x=ut},setClear:function(ut){at!==ut&&(i.clearStencil(ut),at=ut)},reset:function(){x=!1,N=null,X=null,W=null,Q=null,nt=null,Z=null,ht=null,at=null}}},s=new WeakMap,a=new WeakMap,o={},c={},l=new WeakMap,h=[],u=null,m=!1,p=null,_=null,d=null,v=null,f=null,g=null,y=null,E=new Ut(0,0,0),M=0,T=!1,D=null,B=null,b=null,I=null,w=null,C=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),S=!1,P=0,L=i.getParameter(i.VERSION);L.indexOf("WebGL")!==-1?(P=parseFloat(/^WebGL (\d)/.exec(L)[1]),S=P>=1):L.indexOf("OpenGL ES")!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),S=P>=2);let z=null,O={},et=i.getParameter(i.SCISSOR_BOX),K=i.getParameter(i.VIEWPORT),J=new me().fromArray(et),tt=new me().fromArray(K);function H(x,N,X,W){let Q=new Uint8Array(4),nt=i.createTexture();i.bindTexture(x,nt),i.texParameteri(x,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(x,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Z=0;Z<X;Z++)x===i.TEXTURE_3D||x===i.TEXTURE_2D_ARRAY?i.texImage3D(N,0,i.RGBA,1,1,W,0,i.RGBA,i.UNSIGNED_BYTE,Q):i.texImage2D(N+Z,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Q);return nt}let V={};function j(x){o[x]!==!0&&(i.enable(x),o[x]=!0)}function Y(x){o[x]!==!1&&(i.disable(x),o[x]=!1)}V[i.TEXTURE_2D]=H(i.TEXTURE_2D,i.TEXTURE_2D,1),V[i.TEXTURE_CUBE_MAP]=H(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),V[i.TEXTURE_2D_ARRAY]=H(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),V[i.TEXTURE_3D]=H(i.TEXTURE_3D,i.TEXTURE_3D,1,1),e.setClear(0,0,0,1),n.setClear(1),r.setClear(0),j(i.DEPTH_TEST),n.setFunc(_o),R(!1),G(kl),j(i.CULL_FACE),A(Wn);let it={[kr]:i.FUNC_ADD,[pu]:i.FUNC_SUBTRACT,[mu]:i.FUNC_REVERSE_SUBTRACT};it[fu]=i.MIN,it[gu]=i.MAX;let ct={[_u]:i.ZERO,[vu]:i.ONE,[yu]:i.SRC_COLOR,[Mu]:i.SRC_ALPHA,[Au]:i.SRC_ALPHA_SATURATE,[Eu]:i.DST_COLOR,[bu]:i.DST_ALPHA,[xu]:i.ONE_MINUS_SRC_COLOR,[Su]:i.ONE_MINUS_SRC_ALPHA,[wu]:i.ONE_MINUS_DST_COLOR,[Tu]:i.ONE_MINUS_DST_ALPHA,[Cu]:i.CONSTANT_COLOR,[Ru]:i.ONE_MINUS_CONSTANT_COLOR,[Pu]:i.CONSTANT_ALPHA,[Iu]:i.ONE_MINUS_CONSTANT_ALPHA};function A(x,N,X,W,Q,nt,Z,ht,at,ut){if(x!==Wn){if(m===!1&&(j(i.BLEND),m=!0),x===du)Q=Q||N,nt=nt||X,Z=Z||W,N===_&&Q===f||(i.blendEquationSeparate(it[N],it[Q]),_=N,f=Q),X===d&&W===v&&nt===g&&Z===y||(i.blendFuncSeparate(ct[X],ct[W],ct[nt],ct[Z]),d=X,v=W,g=nt,y=Z),ht.equals(E)!==!1&&at===M||(i.blendColor(ht.r,ht.g,ht.b,at),E.copy(ht),M=at),p=x,T=!1;else if(x!==p||ut!==T){if(_===kr&&f===kr||(i.blendEquation(i.FUNC_ADD),_=kr,f=kr),ut)switch(x){case Vs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gl:i.blendFunc(i.ONE,i.ONE);break;case Vl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:At("WebGLState: Invalid blending: ",x)}else switch(x){case Vs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Vl:At("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hl:At("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:At("WebGLState: Invalid blending: ",x)}d=null,v=null,g=null,y=null,E.set(0,0,0),M=0,p=x,T=ut}}else m===!0&&(Y(i.BLEND),m=!1)}function R(x){D!==x&&(x?i.frontFace(i.CW):i.frontFace(i.CCW),D=x)}function G(x){x!==hu?(j(i.CULL_FACE),x!==B&&(x===kl?i.cullFace(i.BACK):x===uu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Y(i.CULL_FACE),B=x}function k(x,N,X){x?(j(i.POLYGON_OFFSET_FILL),I===N&&w===X||(I=N,w=X,n.getReversed()&&(N=-N),i.polygonOffset(N,X))):Y(i.POLYGON_OFFSET_FILL)}return{buffers:{color:e,depth:n,stencil:r},enable:j,disable:Y,bindFramebuffer:function(x,N){return c[x]!==N&&(i.bindFramebuffer(x,N),c[x]=N,x===i.DRAW_FRAMEBUFFER&&(c[i.FRAMEBUFFER]=N),x===i.FRAMEBUFFER&&(c[i.DRAW_FRAMEBUFFER]=N),!0)},drawBuffers:function(x,N){let X=h,W=!1;if(x){X=l.get(N),X===void 0&&(X=[],l.set(N,X));let Q=x.textures;if(X.length!==Q.length||X[0]!==i.COLOR_ATTACHMENT0){for(let nt=0,Z=Q.length;nt<Z;nt++)X[nt]=i.COLOR_ATTACHMENT0+nt;X.length=Q.length,W=!0}}else X[0]!==i.BACK&&(X[0]=i.BACK,W=!0);W&&i.drawBuffers(X)},useProgram:function(x){return u!==x&&(i.useProgram(x),u=x,!0)},setBlending:A,setMaterial:function(x,N){x.side===ne?Y(i.CULL_FACE):j(i.CULL_FACE);let X=x.side===je;N&&(X=!X),R(X),x.blending===Vs&&x.transparent===!1?A(Wn):A(x.blending,x.blendEquation,x.blendSrc,x.blendDst,x.blendEquationAlpha,x.blendSrcAlpha,x.blendDstAlpha,x.blendColor,x.blendAlpha,x.premultipliedAlpha),n.setFunc(x.depthFunc),n.setTest(x.depthTest),n.setMask(x.depthWrite),e.setMask(x.colorWrite);let W=x.stencilWrite;r.setTest(W),W&&(r.setMask(x.stencilWriteMask),r.setFunc(x.stencilFunc,x.stencilRef,x.stencilFuncMask),r.setOp(x.stencilFail,x.stencilZFail,x.stencilZPass)),k(x.polygonOffset,x.polygonOffsetFactor,x.polygonOffsetUnits),x.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):Y(i.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:R,setCullFace:G,setLineWidth:function(x){x!==b&&(S&&i.lineWidth(x),b=x)},setPolygonOffset:k,setScissorTest:function(x){x?j(i.SCISSOR_TEST):Y(i.SCISSOR_TEST)},activeTexture:function(x){x===void 0&&(x=i.TEXTURE0+C-1),z!==x&&(i.activeTexture(x),z=x)},bindTexture:function(x,N,X){X===void 0&&(X=z===null?i.TEXTURE0+C-1:z);let W=O[X];W===void 0&&(W={type:void 0,texture:void 0},O[X]=W),W.type===x&&W.texture===N||(z!==X&&(i.activeTexture(X),z=X),i.bindTexture(x,N||V[x]),W.type=x,W.texture=N)},unbindTexture:function(){let x=O[z];x!==void 0&&x.type!==void 0&&(i.bindTexture(x.type,null),x.type=void 0,x.texture=void 0)},compressedTexImage2D:function(){try{i.compressedTexImage2D(...arguments)}catch(x){At("WebGLState:",x)}},compressedTexImage3D:function(){try{i.compressedTexImage3D(...arguments)}catch(x){At("WebGLState:",x)}},texImage2D:function(){try{i.texImage2D(...arguments)}catch(x){At("WebGLState:",x)}},texImage3D:function(){try{i.texImage3D(...arguments)}catch(x){At("WebGLState:",x)}},updateUBOMapping:function(x,N){let X=a.get(N);X===void 0&&(X=new WeakMap,a.set(N,X));let W=X.get(x);W===void 0&&(W=i.getUniformBlockIndex(N,x.name),X.set(x,W))},uniformBlockBinding:function(x,N){let X=a.get(N).get(x);s.get(N)!==X&&(i.uniformBlockBinding(N,X,x.__bindingPointIndex),s.set(N,X))},texStorage2D:function(){try{i.texStorage2D(...arguments)}catch(x){At("WebGLState:",x)}},texStorage3D:function(){try{i.texStorage3D(...arguments)}catch(x){At("WebGLState:",x)}},texSubImage2D:function(){try{i.texSubImage2D(...arguments)}catch(x){At("WebGLState:",x)}},texSubImage3D:function(){try{i.texSubImage3D(...arguments)}catch(x){At("WebGLState:",x)}},compressedTexSubImage2D:function(){try{i.compressedTexSubImage2D(...arguments)}catch(x){At("WebGLState:",x)}},compressedTexSubImage3D:function(){try{i.compressedTexSubImage3D(...arguments)}catch(x){At("WebGLState:",x)}},scissor:function(x){J.equals(x)===!1&&(i.scissor(x.x,x.y,x.z,x.w),J.copy(x))},viewport:function(x){tt.equals(x)===!1&&(i.viewport(x.x,x.y,x.z,x.w),tt.copy(x))},reset:function(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),n.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),o={},z=null,O={},c={},l=new WeakMap,h=[],u=null,m=!1,p=null,_=null,d=null,v=null,f=null,g=null,y=null,E=new Ut(0,0,0),M=0,T=!1,D=null,B=null,b=null,I=null,w=null,J.set(0,0,i.canvas.width,i.canvas.height),tt.set(0,0,i.canvas.width,i.canvas.height),e.reset(),n.reset(),r.reset()}}}function xf(i,t,e,n,r,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),l=new ot,h=new WeakMap,u,m=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(A,R){return p?new OffscreenCanvas(A,R):gs("canvas")}function d(A,R,G){let k=1,x=ct(A);if((x.width>G||x.height>G)&&(k=G/Math.max(x.width,x.height)),k<1){if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let N=Math.floor(k*x.width),X=Math.floor(k*x.height);u===void 0&&(u=_(N,X));let W=R?_(N,X):u;return W.width=N,W.height=X,W.getContext("2d").drawImage(A,0,0,N,X),Ct("WebGLRenderer: Texture has been resized from ("+x.width+"x"+x.height+") to ("+N+"x"+X+")."),W}return"data"in A&&Ct("WebGLRenderer: Image in DataTexture is too big ("+x.width+"x"+x.height+")."),A}return A}function v(A){return A.generateMipmaps}function f(A){i.generateMipmap(A)}function g(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(A,R,G,k,x=!1){if(A!==null){if(i[A]!==void 0)return i[A];Ct("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let N=R;if(R===i.RED&&(G===i.FLOAT&&(N=i.R32F),G===i.HALF_FLOAT&&(N=i.R16F),G===i.UNSIGNED_BYTE&&(N=i.R8)),R===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(N=i.R8UI),G===i.UNSIGNED_SHORT&&(N=i.R16UI),G===i.UNSIGNED_INT&&(N=i.R32UI),G===i.BYTE&&(N=i.R8I),G===i.SHORT&&(N=i.R16I),G===i.INT&&(N=i.R32I)),R===i.RG&&(G===i.FLOAT&&(N=i.RG32F),G===i.HALF_FLOAT&&(N=i.RG16F),G===i.UNSIGNED_BYTE&&(N=i.RG8)),R===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(N=i.RG8UI),G===i.UNSIGNED_SHORT&&(N=i.RG16UI),G===i.UNSIGNED_INT&&(N=i.RG32UI),G===i.BYTE&&(N=i.RG8I),G===i.SHORT&&(N=i.RG16I),G===i.INT&&(N=i.RG32I)),R===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(N=i.RGB8UI),G===i.UNSIGNED_SHORT&&(N=i.RGB16UI),G===i.UNSIGNED_INT&&(N=i.RGB32UI),G===i.BYTE&&(N=i.RGB8I),G===i.SHORT&&(N=i.RGB16I),G===i.INT&&(N=i.RGB32I)),R===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(N=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(N=i.RGBA16UI),G===i.UNSIGNED_INT&&(N=i.RGBA32UI),G===i.BYTE&&(N=i.RGBA8I),G===i.SHORT&&(N=i.RGBA16I),G===i.INT&&(N=i.RGBA32I)),R===i.RGB&&(G===i.UNSIGNED_INT_5_9_9_9_REV&&(N=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(N=i.R11F_G11F_B10F)),R===i.RGBA){let X=x?fs:ee.getTransfer(k);G===i.FLOAT&&(N=i.RGBA32F),G===i.HALF_FLOAT&&(N=i.RGBA16F),G===i.UNSIGNED_BYTE&&(N=X===ae?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(N=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(N=i.RGB5_A1)}return N!==i.R16F&&N!==i.R32F&&N!==i.RG16F&&N!==i.RG32F&&N!==i.RGBA16F&&N!==i.RGBA32F||t.get("EXT_color_buffer_float"),N}function E(A,R){let G;return A?R===null||R===li||R===Hr?G=i.DEPTH24_STENCIL8:R===Mn?G=i.DEPTH32F_STENCIL8:R===Vr&&(G=i.DEPTH24_STENCIL8,Ct("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===li||R===Hr?G=i.DEPTH_COMPONENT24:R===Mn?G=i.DEPTH_COMPONENT32F:R===Vr&&(G=i.DEPTH_COMPONENT16),G}function M(A,R){return v(A)===!0||A.isFramebufferTexture&&A.minFilter!==Qe&&A.minFilter!==ke?Math.log2(Math.max(R.width,R.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?R.mipmaps.length:1}function T(A){let R=A.target;R.removeEventListener("dispose",T),(function(G){let k=n.get(G);if(k.__webglInit===void 0)return;let x=G.source,N=m.get(x);if(N){let X=N[k.__cacheKey];X.usedTimes--,X.usedTimes===0&&B(G),Object.keys(N).length===0&&m.delete(x)}n.remove(G)})(R),R.isVideoTexture&&h.delete(R)}function D(A){let R=A.target;R.removeEventListener("dispose",D),(function(G){let k=n.get(G);if(G.depthTexture&&(G.depthTexture.dispose(),n.remove(G.depthTexture)),G.isWebGLCubeRenderTarget)for(let N=0;N<6;N++){if(Array.isArray(k.__webglFramebuffer[N]))for(let X=0;X<k.__webglFramebuffer[N].length;X++)i.deleteFramebuffer(k.__webglFramebuffer[N][X]);else i.deleteFramebuffer(k.__webglFramebuffer[N]);k.__webglDepthbuffer&&i.deleteRenderbuffer(k.__webglDepthbuffer[N])}else{if(Array.isArray(k.__webglFramebuffer))for(let N=0;N<k.__webglFramebuffer.length;N++)i.deleteFramebuffer(k.__webglFramebuffer[N]);else i.deleteFramebuffer(k.__webglFramebuffer);if(k.__webglDepthbuffer&&i.deleteRenderbuffer(k.__webglDepthbuffer),k.__webglMultisampledFramebuffer&&i.deleteFramebuffer(k.__webglMultisampledFramebuffer),k.__webglColorRenderbuffer)for(let N=0;N<k.__webglColorRenderbuffer.length;N++)k.__webglColorRenderbuffer[N]&&i.deleteRenderbuffer(k.__webglColorRenderbuffer[N]);k.__webglDepthRenderbuffer&&i.deleteRenderbuffer(k.__webglDepthRenderbuffer)}let x=G.textures;for(let N=0,X=x.length;N<X;N++){let W=n.get(x[N]);W.__webglTexture&&(i.deleteTexture(W.__webglTexture),a.memory.textures--),n.remove(x[N])}n.remove(G)})(R)}function B(A){let R=n.get(A);i.deleteTexture(R.__webglTexture);let G=A.source;delete m.get(G)[R.__cacheKey],a.memory.textures--}let b=0;function I(A,R){let G=n.get(A);if(A.isVideoTexture&&(function(k){let x=a.render.frame;h.get(k)!==x&&(h.set(k,x),k.update())})(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&G.__version!==A.version){let k=A.image;if(k===null)Ct("WebGLRenderer: Texture marked for update but no image data found.");else{if(k.complete!==!1)return void O(G,A,R);Ct("WebGLRenderer: Texture marked for update but image is incomplete")}}else A.isExternalTexture&&(G.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+R)}let w={[ln]:i.REPEAT,[zn]:i.CLAMP_TO_EDGE,[Pa]:i.MIRRORED_REPEAT},C={[Qe]:i.NEAREST,[Uu]:i.NEAREST_MIPMAP_NEAREST,[Xs]:i.NEAREST_MIPMAP_LINEAR,[ke]:i.LINEAR,[xo]:i.LINEAR_MIPMAP_NEAREST,[Yi]:i.LINEAR_MIPMAP_LINEAR},S={[ku]:i.NEVER,[Xu]:i.ALWAYS,[Gu]:i.LESS,[Po]:i.LEQUAL,[Vu]:i.EQUAL,[Io]:i.GEQUAL,[Hu]:i.GREATER,[Wu]:i.NOTEQUAL};function P(A,R){if(R.type!==Mn||t.has("OES_texture_float_linear")!==!1||R.magFilter!==ke&&R.magFilter!==xo&&R.magFilter!==Xs&&R.magFilter!==Yi&&R.minFilter!==ke&&R.minFilter!==xo&&R.minFilter!==Xs&&R.minFilter!==Yi||Ct("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,w[R.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,w[R.wrapT]),A!==i.TEXTURE_3D&&A!==i.TEXTURE_2D_ARRAY||i.texParameteri(A,i.TEXTURE_WRAP_R,w[R.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,C[R.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,C[R.minFilter]),R.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,S[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Qe||R.minFilter!==Xs&&R.minFilter!==Yi||R.type===Mn&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,r.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function L(A,R){let G=!1;A.__webglInit===void 0&&(A.__webglInit=!0,R.addEventListener("dispose",T));let k=R.source,x=m.get(k);x===void 0&&(x={},m.set(k,x));let N=(function(X){let W=[];return W.push(X.wrapS),W.push(X.wrapT),W.push(X.wrapR||0),W.push(X.magFilter),W.push(X.minFilter),W.push(X.anisotropy),W.push(X.internalFormat),W.push(X.format),W.push(X.type),W.push(X.generateMipmaps),W.push(X.premultiplyAlpha),W.push(X.flipY),W.push(X.unpackAlignment),W.push(X.colorSpace),W.join()})(R);if(N!==A.__cacheKey){x[N]===void 0&&(x[N]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),x[N].usedTimes++;let X=x[A.__cacheKey];X!==void 0&&(x[A.__cacheKey].usedTimes--,X.usedTimes===0&&B(R)),A.__cacheKey=N,A.__webglTexture=x[N].texture}return G}function z(A,R,G){return Math.floor(Math.floor(A/G)/R)}function O(A,R,G){let k=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(k=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(k=i.TEXTURE_3D);let x=L(A,R),N=R.source;e.bindTexture(k,A.__webglTexture,i.TEXTURE0+G);let X=n.get(N);if(N.version!==X.__version||x===!0){e.activeTexture(i.TEXTURE0+G);let W=ee.getPrimaries(ee.workingColorSpace),Q=R.colorSpace===ci?null:ee.getPrimaries(R.colorSpace),nt=R.colorSpace===ci||W===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let Z=d(R.image,!1,r.maxTextureSize);Z=it(R,Z);let ht=s.convert(R.format,R.colorSpace),at=s.convert(R.type),ut,dt=y(R.internalFormat,ht,at,R.colorSpace,R.isVideoTexture);P(k,R);let ft=R.mipmaps,Lt=R.isVideoTexture!==!0,Xt=X.__version===void 0||x===!0,re=N.dataReady,Qt=M(R,Z);if(R.isDepthTexture)dt=E(R.format===Zi,R.type),Xt&&(Lt?e.texStorage2D(i.TEXTURE_2D,1,dt,Z.width,Z.height):e.texImage2D(i.TEXTURE_2D,0,dt,Z.width,Z.height,0,ht,at,null));else if(R.isDataTexture)if(ft.length>0){Lt&&Xt&&e.texStorage2D(i.TEXTURE_2D,Qt,dt,ft[0].width,ft[0].height);for(let Mt=0,zt=ft.length;Mt<zt;Mt++)ut=ft[Mt],Lt?re&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,ut.width,ut.height,ht,at,ut.data):e.texImage2D(i.TEXTURE_2D,Mt,dt,ut.width,ut.height,0,ht,at,ut.data);R.generateMipmaps=!1}else Lt?(Xt&&e.texStorage2D(i.TEXTURE_2D,Qt,dt,Z.width,Z.height),re&&(function(Mt,zt,ce,Oe){let vt=Mt.updateRanges;if(vt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,zt.width,zt.height,ce,Oe,zt.data);else{vt.sort((Ye,de)=>Ye.start-de.start);let Vt=0;for(let Ye=1;Ye<vt.length;Ye++){let de=vt[Vt],Te=vt[Ye],Kn=de.start+de.count,q=z(Te.start,zt.width,4),Li=z(de.start,zt.width,4);Te.start<=Kn+1&&q===Li&&z(Te.start+Te.count-1,zt.width,4)===q?de.count=Math.max(de.count,Te.start+Te.count-de.start):(++Vt,vt[Vt]=Te)}vt.length=Vt+1;let jt=i.getParameter(i.UNPACK_ROW_LENGTH),ir=i.getParameter(i.UNPACK_SKIP_PIXELS),Ii=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,zt.width);for(let Ye=0,de=vt.length;Ye<de;Ye++){let Te=vt[Ye],Kn=Math.floor(Te.start/4),q=Math.ceil(Te.count/4),Li=Kn%zt.width,es=Math.floor(Kn/zt.width),Ee=q;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Li),i.pixelStorei(i.UNPACK_SKIP_ROWS,es),e.texSubImage2D(i.TEXTURE_2D,0,Li,es,Ee,1,ce,Oe,zt.data)}Mt.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,jt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ir),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ii)}})(R,Z,ht,at)):e.texImage2D(i.TEXTURE_2D,0,dt,Z.width,Z.height,0,ht,at,Z.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Lt&&Xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Qt,dt,ft[0].width,ft[0].height,Z.depth);for(let Mt=0,zt=ft.length;Mt<zt;Mt++)if(ut=ft[Mt],R.format!==Ln)if(ht!==null)if(Lt){if(re)if(R.layerUpdates.size>0){let ce=qc(ut.width,ut.height,R.format,R.type);for(let Oe of R.layerUpdates){let vt=ut.data.subarray(Oe*ce/ut.data.BYTES_PER_ELEMENT,(Oe+1)*ce/ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,Oe,ut.width,ut.height,1,ht,vt)}R.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,0,ut.width,ut.height,Z.depth,ht,ut.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Mt,dt,ut.width,ut.height,Z.depth,0,ut.data,0,0);else Ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Lt?re&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,0,ut.width,ut.height,Z.depth,ht,at,ut.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Mt,dt,ut.width,ut.height,Z.depth,0,ht,at,ut.data)}else{Lt&&Xt&&e.texStorage2D(i.TEXTURE_2D,Qt,dt,ft[0].width,ft[0].height);for(let Mt=0,zt=ft.length;Mt<zt;Mt++)ut=ft[Mt],R.format!==Ln?ht!==null?Lt?re&&e.compressedTexSubImage2D(i.TEXTURE_2D,Mt,0,0,ut.width,ut.height,ht,ut.data):e.compressedTexImage2D(i.TEXTURE_2D,Mt,dt,ut.width,ut.height,0,ut.data):Ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Lt?re&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,ut.width,ut.height,ht,at,ut.data):e.texImage2D(i.TEXTURE_2D,Mt,dt,ut.width,ut.height,0,ht,at,ut.data)}else if(R.isDataArrayTexture)if(Lt){if(Xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Qt,dt,Z.width,Z.height,Z.depth),re)if(R.layerUpdates.size>0){let Mt=qc(Z.width,Z.height,R.format,R.type);for(let zt of R.layerUpdates){let ce=Z.data.subarray(zt*Mt/Z.data.BYTES_PER_ELEMENT,(zt+1)*Mt/Z.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,zt,Z.width,Z.height,1,ht,at,ce)}R.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,ht,at,Z.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,dt,Z.width,Z.height,Z.depth,0,ht,at,Z.data);else if(R.isData3DTexture)Lt?(Xt&&e.texStorage3D(i.TEXTURE_3D,Qt,dt,Z.width,Z.height,Z.depth),re&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,ht,at,Z.data)):e.texImage3D(i.TEXTURE_3D,0,dt,Z.width,Z.height,Z.depth,0,ht,at,Z.data);else if(R.isFramebufferTexture){if(Xt)if(Lt)e.texStorage2D(i.TEXTURE_2D,Qt,dt,Z.width,Z.height);else{let Mt=Z.width,zt=Z.height;for(let ce=0;ce<Qt;ce++)e.texImage2D(i.TEXTURE_2D,ce,dt,Mt,zt,0,ht,at,null),Mt>>=1,zt>>=1}}else if(ft.length>0){if(Lt&&Xt){let Mt=ct(ft[0]);e.texStorage2D(i.TEXTURE_2D,Qt,dt,Mt.width,Mt.height)}for(let Mt=0,zt=ft.length;Mt<zt;Mt++)ut=ft[Mt],Lt?re&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,ht,at,ut):e.texImage2D(i.TEXTURE_2D,Mt,dt,ht,at,ut);R.generateMipmaps=!1}else if(Lt){if(Xt){let Mt=ct(Z);e.texStorage2D(i.TEXTURE_2D,Qt,dt,Mt.width,Mt.height)}re&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ht,at,Z)}else e.texImage2D(i.TEXTURE_2D,0,dt,ht,at,Z);v(R)&&f(k),X.__version=N.version,R.onUpdate&&R.onUpdate(R)}A.__version=R.version}function et(A,R,G,k,x,N){let X=s.convert(G.format,G.colorSpace),W=s.convert(G.type),Q=y(G.internalFormat,X,W,G.colorSpace),nt=n.get(R),Z=n.get(G);if(Z.__renderTarget=R,!nt.__hasExternalTextures){let ht=Math.max(1,R.width>>N),at=Math.max(1,R.height>>N);x===i.TEXTURE_3D||x===i.TEXTURE_2D_ARRAY?e.texImage3D(x,N,Q,ht,at,R.depth,0,X,W,null):e.texImage2D(x,N,Q,ht,at,0,X,W,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),Y(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,k,x,Z.__webglTexture,0,j(R)):(x===i.TEXTURE_2D||x>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&x<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,k,x,Z.__webglTexture,N),e.bindFramebuffer(i.FRAMEBUFFER,null)}function K(A,R,G){if(i.bindRenderbuffer(i.RENDERBUFFER,A),R.depthBuffer){let k=R.depthTexture,x=k&&k.isDepthTexture?k.type:null,N=E(R.stencilBuffer,x),X=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Y(R)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,j(R),N,R.width,R.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,j(R),N,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,N,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,A)}else{let k=R.textures;for(let x=0;x<k.length;x++){let N=k[x],X=s.convert(N.format,N.colorSpace),W=s.convert(N.type),Q=y(N.internalFormat,X,W,N.colorSpace);Y(R)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,j(R),Q,R.width,R.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,j(R),Q,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,Q,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function J(A,R,G){let k=R.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,A),!R.depthTexture||!R.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let x=n.get(R.depthTexture);if(x.__renderTarget=R,x.__webglTexture&&R.depthTexture.image.width===R.width&&R.depthTexture.image.height===R.height||(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),k){if(x.__webglInit===void 0&&(x.__webglInit=!0,R.depthTexture.addEventListener("dispose",T)),x.__webglTexture===void 0){x.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,x.__webglTexture),P(i.TEXTURE_CUBE_MAP,R.depthTexture);let nt=s.convert(R.depthTexture.format),Z=s.convert(R.depthTexture.type),ht;R.depthTexture.format===Ai?ht=i.DEPTH_COMPONENT24:R.depthTexture.format===Zi&&(ht=i.DEPTH24_STENCIL8);for(let at=0;at<6;at++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,ht,R.width,R.height,0,nt,Z,null)}}else I(R.depthTexture,0);let N=x.__webglTexture,X=j(R),W=k?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,Q=R.depthTexture.format===Zi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(R.depthTexture.format===Ai)Y(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,W,N,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,Q,W,N,0);else{if(R.depthTexture.format!==Zi)throw new Error("Unknown depthTexture format");Y(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,W,N,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,Q,W,N,0)}}function tt(A){let R=n.get(A),G=A.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==A.depthTexture){let k=A.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),k){let x=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,k.removeEventListener("dispose",x)};k.addEventListener("dispose",x),R.__depthDisposeCallback=x}R.__boundDepthTexture=k}if(A.depthTexture&&!R.__autoAllocateDepthBuffer)if(G)for(let k=0;k<6;k++)J(R.__webglFramebuffer[k],A,k);else{let k=A.texture.mipmaps;k&&k.length>0?J(R.__webglFramebuffer[0],A,0):J(R.__webglFramebuffer,A,0)}else if(G){R.__webglDepthbuffer=[];for(let k=0;k<6;k++)if(e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[k]),R.__webglDepthbuffer[k]===void 0)R.__webglDepthbuffer[k]=i.createRenderbuffer(),K(R.__webglDepthbuffer[k],A,!1);else{let x=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,N=R.__webglDepthbuffer[k];i.bindRenderbuffer(i.RENDERBUFFER,N),i.framebufferRenderbuffer(i.FRAMEBUFFER,x,i.RENDERBUFFER,N)}}else{let k=A.texture.mipmaps;if(k&&k.length>0?e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),K(R.__webglDepthbuffer,A,!1);else{let x=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,N=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,N),i.framebufferRenderbuffer(i.FRAMEBUFFER,x,i.RENDERBUFFER,N)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}let H=[],V=[];function j(A){return Math.min(r.maxSamples,A.samples)}function Y(A){let R=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function it(A,R){let G=A.colorSpace,k=A.format,x=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||G!==Gi&&G!==ci&&(ee.getTransfer(G)===ae?k===Ln&&x===pn||Ct("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):At("WebGLTextures: Unsupported texture color space:",G)),R}function ct(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=function(){let A=b;return A>=r.maxTextures&&Ct("WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+r.maxTextures),b+=1,A},this.resetTextureUnits=function(){b=0},this.setTexture2D=I,this.setTexture2DArray=function(A,R){let G=n.get(A);A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version?O(G,A,R):(A.isExternalTexture&&(G.__webglTexture=A.sourceTexture?A.sourceTexture:null),e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+R))},this.setTexture3D=function(A,R){let G=n.get(A);A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version?O(G,A,R):e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+R)},this.setTextureCube=function(A,R){let G=n.get(A);A.isCubeDepthTexture!==!0&&A.version>0&&G.__version!==A.version?(function(k,x,N){if(x.image.length!==6)return;let X=L(k,x),W=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+N);let Q=n.get(W);if(W.version!==Q.__version||X===!0){e.activeTexture(i.TEXTURE0+N);let nt=ee.getPrimaries(ee.workingColorSpace),Z=x.colorSpace===ci?null:ee.getPrimaries(x.colorSpace),ht=x.colorSpace===ci||nt===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let at=x.isCompressedTexture||x.image[0].isCompressedTexture,ut=x.image[0]&&x.image[0].isDataTexture,dt=[];for(let vt=0;vt<6;vt++)dt[vt]=at||ut?ut?x.image[vt].image:x.image[vt]:d(x.image[vt],!0,r.maxCubemapSize),dt[vt]=it(x,dt[vt]);let ft=dt[0],Lt=s.convert(x.format,x.colorSpace),Xt=s.convert(x.type),re=y(x.internalFormat,Lt,Xt,x.colorSpace),Qt=x.isVideoTexture!==!0,Mt=Q.__version===void 0||X===!0,zt=W.dataReady,ce,Oe=M(x,ft);if(P(i.TEXTURE_CUBE_MAP,x),at){Qt&&Mt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Oe,re,ft.width,ft.height);for(let vt=0;vt<6;vt++){ce=dt[vt].mipmaps;for(let Vt=0;Vt<ce.length;Vt++){let jt=ce[Vt];x.format!==Ln?Lt!==null?Qt?zt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Vt,0,0,jt.width,jt.height,Lt,jt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Vt,re,jt.width,jt.height,0,jt.data):Ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qt?zt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Vt,0,0,jt.width,jt.height,Lt,Xt,jt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Vt,re,jt.width,jt.height,0,Lt,Xt,jt.data)}}}else{if(ce=x.mipmaps,Qt&&Mt){ce.length>0&&Oe++;let vt=ct(dt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Oe,re,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(ut){Qt?zt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,dt[vt].width,dt[vt].height,Lt,Xt,dt[vt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,re,dt[vt].width,dt[vt].height,0,Lt,Xt,dt[vt].data);for(let Vt=0;Vt<ce.length;Vt++){let jt=ce[Vt].image[vt].image;Qt?zt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Vt+1,0,0,jt.width,jt.height,Lt,Xt,jt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Vt+1,re,jt.width,jt.height,0,Lt,Xt,jt.data)}}else{Qt?zt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,Lt,Xt,dt[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,re,Lt,Xt,dt[vt]);for(let Vt=0;Vt<ce.length;Vt++){let jt=ce[Vt];Qt?zt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Vt+1,0,0,Lt,Xt,jt.image[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Vt+1,re,Lt,Xt,jt.image[vt])}}}v(x)&&f(i.TEXTURE_CUBE_MAP),Q.__version=W.version,x.onUpdate&&x.onUpdate(x)}k.__version=x.version})(G,A,R):e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+R)},this.rebindTextures=function(A,R,G){let k=n.get(A);R!==void 0&&et(k.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&tt(A)},this.setupRenderTarget=function(A){let R=A.texture,G=n.get(A),k=n.get(R);A.addEventListener("dispose",D);let x=A.textures,N=A.isWebGLCubeRenderTarget===!0,X=x.length>1;if(X||(k.__webglTexture===void 0&&(k.__webglTexture=i.createTexture()),k.__version=R.version,a.memory.textures++),N){G.__webglFramebuffer=[];for(let W=0;W<6;W++)if(R.mipmaps&&R.mipmaps.length>0){G.__webglFramebuffer[W]=[];for(let Q=0;Q<R.mipmaps.length;Q++)G.__webglFramebuffer[W][Q]=i.createFramebuffer()}else G.__webglFramebuffer[W]=i.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){G.__webglFramebuffer=[];for(let W=0;W<R.mipmaps.length;W++)G.__webglFramebuffer[W]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(X)for(let W=0,Q=x.length;W<Q;W++){let nt=n.get(x[W]);nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&Y(A)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let W=0;W<x.length;W++){let Q=x[W];G.__webglColorRenderbuffer[W]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[W]);let nt=s.convert(Q.format,Q.colorSpace),Z=s.convert(Q.type),ht=y(Q.internalFormat,nt,Z,Q.colorSpace,A.isXRRenderTarget===!0),at=j(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,at,ht,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.RENDERBUFFER,G.__webglColorRenderbuffer[W])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),K(G.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(N){e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture),P(i.TEXTURE_CUBE_MAP,R);for(let W=0;W<6;W++)if(R.mipmaps&&R.mipmaps.length>0)for(let Q=0;Q<R.mipmaps.length;Q++)et(G.__webglFramebuffer[W][Q],A,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+W,Q);else et(G.__webglFramebuffer[W],A,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0);v(R)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(X){for(let W=0,Q=x.length;W<Q;W++){let nt=x[W],Z=n.get(nt),ht=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ht=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,Z.__webglTexture),P(ht,nt),et(G.__webglFramebuffer,A,nt,i.COLOR_ATTACHMENT0+W,ht,0),v(nt)&&f(ht)}e.unbindTexture()}else{let W=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(W=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(W,k.__webglTexture),P(W,R),R.mipmaps&&R.mipmaps.length>0)for(let Q=0;Q<R.mipmaps.length;Q++)et(G.__webglFramebuffer[Q],A,R,i.COLOR_ATTACHMENT0,W,Q);else et(G.__webglFramebuffer,A,R,i.COLOR_ATTACHMENT0,W,0);v(R)&&f(W),e.unbindTexture()}A.depthBuffer&&tt(A)},this.updateRenderTargetMipmap=function(A){let R=A.textures;for(let G=0,k=R.length;G<k;G++){let x=R[G];if(v(x)){let N=g(A),X=n.get(x).__webglTexture;e.bindTexture(N,X),f(N),e.unbindTexture()}}},this.updateMultisampleRenderTarget=function(A){if(A.samples>0){if(Y(A)===!1){let R=A.textures,G=A.width,k=A.height,x=i.COLOR_BUFFER_BIT,N=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=n.get(A),W=R.length>1;if(W)for(let nt=0;nt<R.length;nt++)e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,X.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,X.__webglMultisampledFramebuffer);let Q=A.texture.mipmaps;Q&&Q.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,X.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,X.__webglFramebuffer);for(let nt=0;nt<R.length;nt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(x|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(x|=i.STENCIL_BUFFER_BIT)),W){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,X.__webglColorRenderbuffer[nt]);let Z=n.get(R[nt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Z,0)}i.blitFramebuffer(0,0,G,k,0,0,G,k,x,i.NEAREST),c===!0&&(H.length=0,V.length=0,H.push(i.COLOR_ATTACHMENT0+nt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(H.push(N),V.push(N),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,V)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,H))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),W)for(let nt=0;nt<R.length;nt++){e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.RENDERBUFFER,X.__webglColorRenderbuffer[nt]);let Z=n.get(R[nt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,X.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.TEXTURE_2D,Z,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,X.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){let R=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}},this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=et,this.useMultisampledRTT=Y,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function Mf(i,t){return{convert:function(e,n=ci){let r,s=ee.getTransfer(n);if(e===pn)return i.UNSIGNED_BYTE;if(e===So)return i.UNSIGNED_SHORT_4_4_4_4;if(e===bo)return i.UNSIGNED_SHORT_5_5_5_1;if(e===ac)return i.UNSIGNED_INT_5_9_9_9_REV;if(e===oc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(e===rc)return i.BYTE;if(e===sc)return i.SHORT;if(e===Vr)return i.UNSIGNED_SHORT;if(e===Mo)return i.INT;if(e===li)return i.UNSIGNED_INT;if(e===Mn)return i.FLOAT;if(e===Xn)return i.HALF_FLOAT;if(e===Fu)return i.ALPHA;if(e===Ou)return i.RGB;if(e===Ln)return i.RGBA;if(e===Ai)return i.DEPTH_COMPONENT;if(e===Zi)return i.DEPTH_STENCIL;if(e===To)return i.RED;if(e===Eo)return i.RED_INTEGER;if(e===Wr)return i.RG;if(e===lc)return i.RG_INTEGER;if(e===cc)return i.RGBA_INTEGER;if(e===wo||e===Ao||e===Co||e===Ro)if(s===ae){if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(e===wo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(e===Ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(e===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(e===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=t.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(e===wo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(e===Ao)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(e===Co)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(e===Ro)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(e===hc||e===uc||e===dc||e===pc){if(r=t.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(e===hc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(e===uc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(e===dc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(e===pc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(e===mc||e===fc||e===gc||e===_c||e===vc||e===yc||e===xc){if(r=t.get("WEBGL_compressed_texture_etc"),r===null)return null;if(e===mc||e===fc)return s===ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(e===gc)return s===ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(e===_c)return r.COMPRESSED_R11_EAC;if(e===vc)return r.COMPRESSED_SIGNED_R11_EAC;if(e===yc)return r.COMPRESSED_RG11_EAC;if(e===xc)return r.COMPRESSED_SIGNED_RG11_EAC}if(e===Mc||e===Sc||e===bc||e===Tc||e===Ec||e===wc||e===Ac||e===Cc||e===Rc||e===Pc||e===Ic||e===Lc||e===Dc||e===Nc){if(r=t.get("WEBGL_compressed_texture_astc"),r===null)return null;if(e===Mc)return s===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(e===Sc)return s===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(e===bc)return s===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(e===Tc)return s===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(e===Ec)return s===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(e===wc)return s===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(e===Ac)return s===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(e===Cc)return s===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(e===Rc)return s===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(e===Pc)return s===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(e===Ic)return s===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(e===Lc)return s===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(e===Dc)return s===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(e===Nc)return s===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(e===Uc||e===Fc||e===Oc){if(r=t.get("EXT_texture_compression_bptc"),r===null)return null;if(e===Uc)return s===ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(e===Fc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(e===Oc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(e===Bc||e===zc||e===kc||e===Gc){if(r=t.get("EXT_texture_compression_rgtc"),r===null)return null;if(e===Bc)return r.COMPRESSED_RED_RGTC1_EXT;if(e===zc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(e===kc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(e===Gc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return e===Hr?i.UNSIGNED_INT_24_8:i[e]!==void 0?i[e]:null}}}var oh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Es(t.texture);t.depthNear===e.depthNear&&t.depthFar===e.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new dn({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new se(new Vn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lh=class extends kn{constructor(t,e){super();let n=this,r=null,s=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,m=null,p=null,_=null,d=typeof XRWebGLBinding<"u",v=new oh,f={},g=e.getContextAttributes(),y=null,E=null,M=[],T=[],D=new ot,B=null,b=new He;b.viewport=new me;let I=new He;I.viewport=new me;let w=[b,I],C=new fo,S=null,P=null;function L(V){let j=T.indexOf(V.inputSource);if(j===-1)return;let Y=M[j];Y!==void 0&&(Y.update(V.inputSource,V.frame,l||a),Y.dispatchEvent({type:V.type,data:V.inputSource}))}function z(){r.removeEventListener("select",L),r.removeEventListener("selectstart",L),r.removeEventListener("selectend",L),r.removeEventListener("squeeze",L),r.removeEventListener("squeezestart",L),r.removeEventListener("squeezeend",L),r.removeEventListener("end",z),r.removeEventListener("inputsourceschange",O);for(let V=0;V<M.length;V++){let j=T[V];j!==null&&(T[V]=null,M[V].disconnect(j))}S=null,P=null,v.reset();for(let V in f)delete f[V];t.setRenderTarget(y),p=null,m=null,u=null,r=null,E=null,H.stop(),n.isPresenting=!1,t.setPixelRatio(B),t.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}function O(V){for(let j=0;j<V.removed.length;j++){let Y=V.removed[j],it=T.indexOf(Y);it>=0&&(T[it]=null,M[it].disconnect(Y))}for(let j=0;j<V.added.length;j++){let Y=V.added[j],it=T.indexOf(Y);if(it===-1){for(let A=0;A<M.length;A++){if(A>=T.length){T.push(Y),it=A;break}if(T[A]===null){T[A]=Y,it=A;break}}if(it===-1)break}let ct=M[it];ct&&ct.connect(Y)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let j=M[V];return j===void 0&&(j=new wr,M[V]=j),j.getTargetRaySpace()},this.getControllerGrip=function(V){let j=M[V];return j===void 0&&(j=new wr,M[V]=j),j.getGripSpace()},this.getHand=function(V){let j=M[V];return j===void 0&&(j=new wr,M[V]=j),j.getHandSpace()},this.setFramebufferScaleFactor=function(V){s=V,n.isPresenting===!0&&Ct("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,n.isPresenting===!0&&Ct("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(V){l=V},this.getBaseLayer=function(){return m!==null?m:p},this.getBinding=function(){return u===null&&d&&(u=new XRWebGLBinding(r,e)),u},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(V){if(r=V,r!==null){if(y=t.getRenderTarget(),r.addEventListener("select",L),r.addEventListener("selectstart",L),r.addEventListener("selectend",L),r.addEventListener("squeeze",L),r.addEventListener("squeezestart",L),r.addEventListener("squeezeend",L),r.addEventListener("end",z),r.addEventListener("inputsourceschange",O),g.xrCompatible!==!0&&await e.makeXRCompatible(),B=t.getPixelRatio(),t.getSize(D),d&&"createProjectionLayer"in XRWebGLBinding.prototype){let j=null,Y=null,it=null;g.depth&&(it=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=g.stencil?Zi:Ai,Y=g.stencil?Hr:li);let ct={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:s};u=this.getBinding(),m=u.createProjectionLayer(ct),r.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),E=new cn(m.textureWidth,m.textureHeight,{format:Ln,type:pn,depthTexture:new Si(m.textureWidth,m.textureHeight,Y,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}else{let j={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,e,j),r.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),E=new cn(p.framebufferWidth,p.framebufferHeight,{format:Ln,type:pn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),H.setContext(r),H.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};let et=new F,K=new F;function J(V,j){j===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(j.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(r===null)return;let j=V.near,Y=V.far;v.texture!==null&&(v.depthNear>0&&(j=v.depthNear),v.depthFar>0&&(Y=v.depthFar)),C.near=I.near=b.near=j,C.far=I.far=b.far=Y,S===C.near&&P===C.far||(r.updateRenderState({depthNear:C.near,depthFar:C.far}),S=C.near,P=C.far),C.layers.mask=6|V.layers.mask,b.layers.mask=-5&C.layers.mask,I.layers.mask=-3&C.layers.mask;let it=V.parent,ct=C.cameras;J(C,it);for(let A=0;A<ct.length;A++)J(ct[A],it);ct.length===2?(function(A,R,G){et.setFromMatrixPosition(R.matrixWorld),K.setFromMatrixPosition(G.matrixWorld);let k=et.distanceTo(K),x=R.projectionMatrix.elements,N=G.projectionMatrix.elements,X=x[14]/(x[10]-1),W=x[14]/(x[10]+1),Q=(x[9]+1)/x[5],nt=(x[9]-1)/x[5],Z=(x[8]-1)/x[0],ht=(N[8]+1)/N[0],at=X*Z,ut=X*ht,dt=k/(-Z+ht),ft=dt*-Z;if(R.matrixWorld.decompose(A.position,A.quaternion,A.scale),A.translateX(ft),A.translateZ(dt),A.matrixWorld.compose(A.position,A.quaternion,A.scale),A.matrixWorldInverse.copy(A.matrixWorld).invert(),x[10]===-1)A.projectionMatrix.copy(R.projectionMatrix),A.projectionMatrixInverse.copy(R.projectionMatrixInverse);else{let Lt=X+dt,Xt=W+dt,re=at-ft,Qt=ut+(k-ft),Mt=Q*W/Xt*Lt,zt=nt*W/Xt*Lt;A.projectionMatrix.makePerspective(re,Qt,Mt,zt,Lt,Xt),A.projectionMatrixInverse.copy(A.projectionMatrix).invert()}})(C,b,I):C.projectionMatrix.copy(b.projectionMatrix),(function(A,R,G){G===null?A.matrix.copy(R.matrixWorld):(A.matrix.copy(G.matrixWorld),A.matrix.invert(),A.matrix.multiply(R.matrixWorld)),A.matrix.decompose(A.position,A.quaternion,A.scale),A.updateMatrixWorld(!0),A.projectionMatrix.copy(R.projectionMatrix),A.projectionMatrixInverse.copy(R.projectionMatrixInverse),A.isPerspectiveCamera&&(A.fov=2*br*Math.atan(1/A.projectionMatrix.elements[5]),A.zoom=1)})(V,C,it)},this.getCamera=function(){return C},this.getFoveation=function(){if(m!==null||p!==null)return c},this.setFoveation=function(V){c=V,m!==null&&(m.fixedFoveation=V),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=V)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(C)},this.getCameraTexture=function(V){return f[V]};let tt=null,H=new Td;H.setAnimationLoop(function(V,j){if(h=j.getViewerPose(l||a),_=j,h!==null){let Y=h.views;p!==null&&(t.setRenderTargetFramebuffer(E,p.framebuffer),t.setRenderTarget(E));let it=!1;Y.length!==C.cameras.length&&(C.cameras.length=0,it=!0);for(let A=0;A<Y.length;A++){let R=Y[A],G=null;if(p!==null)G=p.getViewport(R);else{let x=u.getViewSubImage(m,R);G=x.viewport,A===0&&(t.setRenderTargetTextures(E,x.colorTexture,x.depthStencilTexture),t.setRenderTarget(E))}let k=w[A];k===void 0&&(k=new He,k.layers.enable(A),k.viewport=new me,w[A]=k),k.matrix.fromArray(R.transform.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale),k.projectionMatrix.fromArray(R.projectionMatrix),k.projectionMatrixInverse.copy(k.projectionMatrix).invert(),k.viewport.set(G.x,G.y,G.width,G.height),A===0&&(C.matrix.copy(k.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),it===!0&&C.cameras.push(k)}let ct=r.enabledFeatures;if(ct&&ct.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&d){u=n.getBinding();let A=u.getDepthInformation(Y[0]);A&&A.isValid&&A.texture&&v.init(A,r.renderState)}if(ct&&ct.includes("camera-access")&&d){t.state.unbindTexture(),u=n.getBinding();for(let A=0;A<Y.length;A++){let R=Y[A].camera;if(R){let G=f[R];G||(G=new Es,f[R]=G);let k=u.getCameraImage(R);G.sourceTexture=k}}}}for(let Y=0;Y<M.length;Y++){let it=T[Y],ct=M[Y];it!==null&&ct!==void 0&&ct.update(it,j,l||a)}tt&&tt(V,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),_=null}),this.setAnimationLoop=function(V){tt=V},this.dispose=function(){}}},tr=new vn,Sf=new kt;function bf(i,t){function e(r,s){r.matrixAutoUpdate===!0&&r.updateMatrix(),s.value.copy(r.matrix)}function n(r,s){r.opacity.value=s.opacity,s.color&&r.diffuse.value.copy(s.color),s.emissive&&r.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(r.map.value=s.map,e(s.map,r.mapTransform)),s.alphaMap&&(r.alphaMap.value=s.alphaMap,e(s.alphaMap,r.alphaMapTransform)),s.bumpMap&&(r.bumpMap.value=s.bumpMap,e(s.bumpMap,r.bumpMapTransform),r.bumpScale.value=s.bumpScale,s.side===je&&(r.bumpScale.value*=-1)),s.normalMap&&(r.normalMap.value=s.normalMap,e(s.normalMap,r.normalMapTransform),r.normalScale.value.copy(s.normalScale),s.side===je&&r.normalScale.value.negate()),s.displacementMap&&(r.displacementMap.value=s.displacementMap,e(s.displacementMap,r.displacementMapTransform),r.displacementScale.value=s.displacementScale,r.displacementBias.value=s.displacementBias),s.emissiveMap&&(r.emissiveMap.value=s.emissiveMap,e(s.emissiveMap,r.emissiveMapTransform)),s.specularMap&&(r.specularMap.value=s.specularMap,e(s.specularMap,r.specularMapTransform)),s.alphaTest>0&&(r.alphaTest.value=s.alphaTest);let a=t.get(s),o=a.envMap,c=a.envMapRotation;o&&(r.envMap.value=o,tr.copy(c),tr.x*=-1,tr.y*=-1,tr.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(tr.y*=-1,tr.z*=-1),r.envMapRotation.value.setFromMatrix4(Sf.makeRotationFromEuler(tr)),r.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=s.reflectivity,r.ior.value=s.ior,r.refractionRatio.value=s.refractionRatio),s.lightMap&&(r.lightMap.value=s.lightMap,r.lightMapIntensity.value=s.lightMapIntensity,e(s.lightMap,r.lightMapTransform)),s.aoMap&&(r.aoMap.value=s.aoMap,r.aoMapIntensity.value=s.aoMapIntensity,e(s.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,s){s.color.getRGB(r.fogColor.value,Xc(i)),s.isFog?(r.fogNear.value=s.near,r.fogFar.value=s.far):s.isFogExp2&&(r.fogDensity.value=s.density)},refreshMaterialUniforms:function(r,s,a,o,c){s.isMeshBasicMaterial?n(r,s):s.isMeshLambertMaterial?(n(r,s),s.envMap&&(r.envMapIntensity.value=s.envMapIntensity)):s.isMeshToonMaterial?(n(r,s),(function(l,h){h.gradientMap&&(l.gradientMap.value=h.gradientMap)})(r,s)):s.isMeshPhongMaterial?(n(r,s),(function(l,h){l.specular.value.copy(h.specular),l.shininess.value=Math.max(h.shininess,1e-4)})(r,s),s.envMap&&(r.envMapIntensity.value=s.envMapIntensity)):s.isMeshStandardMaterial?(n(r,s),(function(l,h){l.metalness.value=h.metalness,h.metalnessMap&&(l.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,l.metalnessMapTransform)),l.roughness.value=h.roughness,h.roughnessMap&&(l.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,l.roughnessMapTransform)),h.envMap&&(l.envMapIntensity.value=h.envMapIntensity)})(r,s),s.isMeshPhysicalMaterial&&(function(l,h,u){l.ior.value=h.ior,h.sheen>0&&(l.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),l.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(l.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,l.sheenColorMapTransform)),h.sheenRoughnessMap&&(l.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,l.sheenRoughnessMapTransform))),h.clearcoat>0&&(l.clearcoat.value=h.clearcoat,l.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(l.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,l.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(l.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,l.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(l.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,l.clearcoatNormalMapTransform),l.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===je&&l.clearcoatNormalScale.value.negate())),h.dispersion>0&&(l.dispersion.value=h.dispersion),h.iridescence>0&&(l.iridescence.value=h.iridescence,l.iridescenceIOR.value=h.iridescenceIOR,l.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],l.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(l.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,l.iridescenceMapTransform)),h.iridescenceThicknessMap&&(l.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,l.iridescenceThicknessMapTransform))),h.transmission>0&&(l.transmission.value=h.transmission,l.transmissionSamplerMap.value=u.texture,l.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(l.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,l.transmissionMapTransform)),l.thickness.value=h.thickness,h.thicknessMap&&(l.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,l.thicknessMapTransform)),l.attenuationDistance.value=h.attenuationDistance,l.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(l.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(l.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,l.anisotropyMapTransform))),l.specularIntensity.value=h.specularIntensity,l.specularColor.value.copy(h.specularColor),h.specularColorMap&&(l.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,l.specularColorMapTransform)),h.specularIntensityMap&&(l.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,l.specularIntensityMapTransform))})(r,s,c)):s.isMeshMatcapMaterial?(n(r,s),(function(l,h){h.matcap&&(l.matcap.value=h.matcap)})(r,s)):s.isMeshDepthMaterial?n(r,s):s.isMeshDistanceMaterial?(n(r,s),(function(l,h){let u=t.get(h).light;l.referencePosition.value.setFromMatrixPosition(u.matrixWorld),l.nearDistance.value=u.shadow.camera.near,l.farDistance.value=u.shadow.camera.far})(r,s)):s.isMeshNormalMaterial?n(r,s):s.isLineBasicMaterial?((function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,h.map&&(l.map.value=h.map,e(h.map,l.mapTransform))})(r,s),s.isLineDashedMaterial&&(function(l,h){l.dashSize.value=h.dashSize,l.totalSize.value=h.dashSize+h.gapSize,l.scale.value=h.scale})(r,s)):s.isPointsMaterial?(function(l,h,u,m){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.size.value=h.size*u,l.scale.value=.5*m,h.map&&(l.map.value=h.map,e(h.map,l.uvTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,e(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)})(r,s,a,o):s.isSpriteMaterial?(function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.rotation.value=h.rotation,h.map&&(l.map.value=h.map,e(h.map,l.mapTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,e(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)})(r,s):s.isShadowMaterial?(r.color.value.copy(s.color),r.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function Tf(i,t,e,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(u,m,p,_){let d=u.value,v=m+"_"+p;if(_[v]===void 0)return _[v]=typeof d=="number"||typeof d=="boolean"?d:d.clone(),!0;{let f=_[v];if(typeof d=="number"||typeof d=="boolean"){if(f!==d)return _[v]=d,!0}else if(f.equals(d)===!1)return f.copy(d),!0}return!1}function l(u){let m={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(m.boundary=4,m.storage=4):u.isVector2?(m.boundary=8,m.storage=8):u.isVector3||u.isColor?(m.boundary=16,m.storage=12):u.isVector4?(m.boundary=16,m.storage=16):u.isMatrix3?(m.boundary=48,m.storage=48):u.isMatrix4?(m.boundary=64,m.storage=64):u.isTexture?Ct("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Ct("WebGLRenderer: Unsupported uniform value type.",u),m}function h(u){let m=u.target;m.removeEventListener("dispose",h);let p=a.indexOf(m.__bindingPointIndex);a.splice(p,1),i.deleteBuffer(r[m.id]),delete r[m.id],delete s[m.id]}return{bind:function(u,m){let p=m.program;n.uniformBlockBinding(u,p)},update:function(u,m){let p=r[u.id];p===void 0&&((function(v){let f=v.uniforms,g=0,y=16;for(let M=0,T=f.length;M<T;M++){let D=Array.isArray(f[M])?f[M]:[f[M]];for(let B=0,b=D.length;B<b;B++){let I=D[B],w=Array.isArray(I.value)?I.value:[I.value];for(let C=0,S=w.length;C<S;C++){let P=l(w[C]),L=g%y,z=L%P.boundary,O=L+z;g+=z,O!==0&&y-O<P.storage&&(g+=y-O),I.__data=new Float32Array(P.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=g,g+=P.storage}}}let E=g%y;E>0&&(g+=y-E),v.__size=g,v.__cache={}})(u),p=(function(v){let f=(function(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return At("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();v.__bindingPointIndex=f;let g=i.createBuffer(),y=v.__size,E=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,g),i.bufferData(i.UNIFORM_BUFFER,y,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,f,g),g})(u),r[u.id]=p,u.addEventListener("dispose",h));let _=m.program;n.updateUBOMapping(u,_);let d=t.render.frame;s[u.id]!==d&&((function(v){let f=r[v.id],g=v.uniforms,y=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,f);for(let E=0,M=g.length;E<M;E++){let T=Array.isArray(g[E])?g[E]:[g[E]];for(let D=0,B=T.length;D<B;D++){let b=T[D];if(c(b,E,D,y)===!0){let I=b.__offset,w=Array.isArray(b.value)?b.value:[b.value],C=0;for(let S=0;S<w.length;S++){let P=w[S],L=l(P);typeof P=="number"||typeof P=="boolean"?(b.__data[0]=P,i.bufferSubData(i.UNIFORM_BUFFER,I+C,b.__data)):P.isMatrix3?(b.__data[0]=P.elements[0],b.__data[1]=P.elements[1],b.__data[2]=P.elements[2],b.__data[3]=0,b.__data[4]=P.elements[3],b.__data[5]=P.elements[4],b.__data[6]=P.elements[5],b.__data[7]=0,b.__data[8]=P.elements[6],b.__data[9]=P.elements[7],b.__data[10]=P.elements[8],b.__data[11]=0):(P.toArray(b.__data,C),C+=L.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,b.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)})(u),s[u.id]=d)},dispose:function(){for(let u in r)i.deleteBuffer(r[u]);a=[],r={},s={}}}}var Ef=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),jn=null,Fo=class{constructor(t={}){let{canvas:e=ju(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:m=!1,outputBufferType:p=pn}=t,_;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let d=p,v=new Set([cc,lc,Eo]),f=new Set([pn,li,Vr,Hr,So,bo]),g=new Uint32Array(4),y=new Int32Array(4),E=null,M=null,T=[],D=[],B=null;this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=In,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,I=!1;this._outputColorSpace=we;let w=0,C=0,S=null,P=-1,L=null,z=new me,O=new me,et=null,K=new Ut(0),J=0,tt=e.width,H=e.height,V=1,j=null,Y=null,it=new me(0,0,tt,H),ct=new me(0,0,tt,H),A=!1,R=new Mi,G=!1,k=!1,x=new kt,N=new F,X=new me,W={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Q=!1;function nt(){return S===null?V:1}let Z,ht,at,ut,dt,ft,Lt,Xt,re,Qt,Mt,zt,ce,Oe,vt,Vt,jt,ir,Ii,Ye,de,Te,Kn,q=n;function Li(U,$){return e.getContext(U,$)}try{let U={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"183"}`),e.addEventListener("webglcontextlost",jo,!1),e.addEventListener("webglcontextrestored",yh,!1),e.addEventListener("webglcontextcreationerror",xh,!1),q===null){let $="webgl2";if(q=Li($,U),q===null)throw Li($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(U){throw At("WebGLRenderer: "+U.message),U}function es(){Z=new Kp(q),Z.init(),de=new Mf(q,Z),ht=new qp(q,Z,t,de),at=new yf(q,Z),ht.reversedDepthBuffer&&m&&at.buffers.depth.setReversed(!0),ut=new tm(q),dt=new lf,ft=new xf(q,Z,at,dt,ht,de,ut),Lt=new Jp(b),Xt=new Vp(q),Te=new Xp(q,Xt),re=new $p(q,Xt,ut,Te),Qt=new nm(q,re,Xt,Te,ut),ir=new em(q,ht,ft),vt=new Yp(dt),Mt=new of(b,Lt,Z,ht,Te,vt),zt=new bf(b,dt),ce=new hf,Oe=new ff(Z),jt=new Wp(b,Lt,at,Qt,_,c),Vt=new vf(b,Qt,ht),Kn=new Tf(q,ut,ht,at),Ii=new jp(q,Z,ut),Ye=new Qp(q,Z,ut),ut.programs=Mt.programs,b.capabilities=ht,b.extensions=Z,b.properties=dt,b.renderLists=ce,b.shadowMap=Vt,b.state=at,b.info=ut}es(),d!==pn&&(B=new rm(d,e.width,e.height,r,s));let Ee=new lh(b,q);function jo(U){U.preventDefault(),Hc("WebGLRenderer: Context Lost."),I=!0}function yh(){Hc("WebGLRenderer: Context Restored."),I=!1;let U=ut.autoReset,$=Vt.enabled,rt=Vt.autoUpdate,lt=Vt.needsUpdate,st=Vt.type;es(),ut.autoReset=U,Vt.enabled=$,Vt.autoUpdate=rt,Vt.needsUpdate=lt,Vt.type=st}function xh(U){At("WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function Mh(U){let $=U.target;$.removeEventListener("dispose",Mh),(function(rt){(function(lt){let st=dt.get(lt).programs;st!==void 0&&(st.forEach(function(mt){Mt.releaseProgram(mt)}),lt.isShaderMaterial&&Mt.releaseShaderCache(lt))})(rt),dt.remove(rt)})($)}function Sh(U,$,rt){U.transparent===!0&&U.side===ne&&U.forceSinglePass===!1?(U.side=je,U.needsUpdate=!0,ta(U,$,rt),U.side=zr,U.needsUpdate=!0,ta(U,$,rt),U.side=ne):ta(U,$,rt)}this.xr=Ee,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let U=Z.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=Z.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(U){U!==void 0&&(V=U,this.setSize(tt,H,!1))},this.getSize=function(U){return U.set(tt,H)},this.setSize=function(U,$,rt=!0){Ee.isPresenting?Ct("WebGLRenderer: Can't change size while VR device is presenting."):(tt=U,H=$,e.width=Math.floor(U*V),e.height=Math.floor($*V),rt===!0&&(e.style.width=U+"px",e.style.height=$+"px"),B!==null&&B.setSize(e.width,e.height),this.setViewport(0,0,U,$))},this.getDrawingBufferSize=function(U){return U.set(tt*V,H*V).floor()},this.setDrawingBufferSize=function(U,$,rt){tt=U,H=$,V=rt,e.width=Math.floor(U*rt),e.height=Math.floor($*rt),this.setViewport(0,0,U,$)},this.setEffects=function(U){if(d!==pn){if(U){for(let $=0;$<U.length;$++)if(U[$].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(U||[])}else console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.")},this.getCurrentViewport=function(U){return U.copy(z)},this.getViewport=function(U){return U.copy(it)},this.setViewport=function(U,$,rt,lt){U.isVector4?it.set(U.x,U.y,U.z,U.w):it.set(U,$,rt,lt),at.viewport(z.copy(it).multiplyScalar(V).round())},this.getScissor=function(U){return U.copy(ct)},this.setScissor=function(U,$,rt,lt){U.isVector4?ct.set(U.x,U.y,U.z,U.w):ct.set(U,$,rt,lt),at.scissor(O.copy(ct).multiplyScalar(V).round())},this.getScissorTest=function(){return A},this.setScissorTest=function(U){at.setScissorTest(A=U)},this.setOpaqueSort=function(U){j=U},this.setTransparentSort=function(U){Y=U},this.getClearColor=function(U){return U.copy(jt.getClearColor())},this.setClearColor=function(){jt.setClearColor(...arguments)},this.getClearAlpha=function(){return jt.getClearAlpha()},this.setClearAlpha=function(){jt.setClearAlpha(...arguments)},this.clear=function(U=!0,$=!0,rt=!0){let lt=0;if(U){let st=!1;if(S!==null){let mt=S.texture.format;st=v.has(mt)}if(st){let mt=S.texture.type,_t=f.has(mt),bt=jt.getClearColor(),Tt=jt.getClearAlpha(),Dt=bt.r,Kt=bt.g,te=bt.b;_t?(g[0]=Dt,g[1]=Kt,g[2]=te,g[3]=Tt,q.clearBufferuiv(q.COLOR,0,g)):(y[0]=Dt,y[1]=Kt,y[2]=te,y[3]=Tt,q.clearBufferiv(q.COLOR,0,y))}else lt|=q.COLOR_BUFFER_BIT}$&&(lt|=q.DEPTH_BUFFER_BIT),rt&&(lt|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),lt!==0&&q.clear(lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",jo,!1),e.removeEventListener("webglcontextrestored",yh,!1),e.removeEventListener("webglcontextcreationerror",xh,!1),jt.dispose(),ce.dispose(),Oe.dispose(),dt.dispose(),Lt.dispose(),Qt.dispose(),Te.dispose(),Kn.dispose(),Mt.dispose(),Ee.dispose(),Ee.removeEventListener("sessionstart",bh),Ee.removeEventListener("sessionend",Th),Di.stop()},this.renderBufferDirect=function(U,$,rt,lt,st,mt){$===null&&($=W);let _t=st.isMesh&&st.matrixWorld.determinant()<0,bt=(function(Zt,ye,Ve,Nt,Ft){ye.isScene!==!0&&(ye=W),ft.resetTextureUnits();let bn=ye.fog,Zo=Nt.isMeshStandardMaterial||Nt.isMeshLambertMaterial||Nt.isMeshPhongMaterial?ye.environment:null,ea=S===null?b.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:Gi,ns=Nt.isMeshStandardMaterial||Nt.isMeshLambertMaterial&&!Nt.envMap||Nt.isMeshPhongMaterial&&!Nt.envMap,Dn=Lt.get(Nt.envMap||Zo,ns),rr=Nt.vertexColors===!0&&!!Ve.attributes.color&&Ve.attributes.color.itemSize===4,$n=!!Ve.attributes.tangent&&(!!Nt.normalMap||Nt.anisotropy>0),Jo=!!Ve.morphAttributes.position,sr=!!Ve.morphAttributes.normal,ip=!!Ve.morphAttributes.color,Ph=In;Nt.toneMapped&&(S!==null&&S.isXRRenderTarget!==!0||(Ph=b.toneMapping));let Ih=Ve.morphAttributes.position||Ve.morphAttributes.normal||Ve.morphAttributes.color,rp=Ih!==void 0?Ih.length:0,Yt=dt.get(Nt),Ni=M.state.lights;if(G===!0&&(k===!0||Zt!==L)){let fn=Zt===L&&Nt.id===P;vt.setState(Nt,Zt,fn)}let Tn=!1;Nt.version===Yt.__version?Yt.needsLights&&Yt.lightsStateVersion!==Ni.state.version||Yt.outputColorSpace!==ea||Ft.isBatchedMesh&&Yt.batching===!1?Tn=!0:Ft.isBatchedMesh||Yt.batching!==!0?Ft.isBatchedMesh&&Yt.batchingColor===!0&&Ft.colorTexture===null||Ft.isBatchedMesh&&Yt.batchingColor===!1&&Ft.colorTexture!==null||Ft.isInstancedMesh&&Yt.instancing===!1?Tn=!0:Ft.isInstancedMesh||Yt.instancing!==!0?Ft.isSkinnedMesh&&Yt.skinning===!1?Tn=!0:Ft.isSkinnedMesh||Yt.skinning!==!0?Ft.isInstancedMesh&&Yt.instancingColor===!0&&Ft.instanceColor===null||Ft.isInstancedMesh&&Yt.instancingColor===!1&&Ft.instanceColor!==null||Ft.isInstancedMesh&&Yt.instancingMorph===!0&&Ft.morphTexture===null||Ft.isInstancedMesh&&Yt.instancingMorph===!1&&Ft.morphTexture!==null||Yt.envMap!==Dn||Nt.fog===!0&&Yt.fog!==bn?Tn=!0:Yt.numClippingPlanes===void 0||Yt.numClippingPlanes===vt.numPlanes&&Yt.numIntersection===vt.numIntersection?(Yt.vertexAlphas!==rr||Yt.vertexTangents!==$n||Yt.morphTargets!==Jo||Yt.morphNormals!==sr||Yt.morphColors!==ip||Yt.toneMapping!==Ph||Yt.morphTargetsCount!==rp)&&(Tn=!0):Tn=!0:Tn=!0:Tn=!0:Tn=!0:(Tn=!0,Yt.__version=Nt.version);let Ui=Yt.currentProgram;Tn===!0&&(Ui=ta(Nt,ye,Ft));let Lh=!1,is=!1,Ko=!1,xe=Ui.getUniforms(),di=Yt.uniforms;if(at.useProgram(Ui.program)&&(Lh=!0,is=!0,Ko=!0),Nt.id!==P&&(P=Nt.id,is=!0),Lh||L!==Zt){at.buffers.depth.getReversed()&&Zt.reversedDepth!==!0&&(Zt._reversedDepth=!0,Zt.updateProjectionMatrix()),xe.setValue(q,"projectionMatrix",Zt.projectionMatrix),xe.setValue(q,"viewMatrix",Zt.matrixWorldInverse);let fn=xe.map.cameraPosition;fn!==void 0&&fn.setValue(q,N.setFromMatrixPosition(Zt.matrixWorld)),ht.logarithmicDepthBuffer&&xe.setValue(q,"logDepthBufFC",2/(Math.log(Zt.far+1)/Math.LN2)),(Nt.isMeshPhongMaterial||Nt.isMeshToonMaterial||Nt.isMeshLambertMaterial||Nt.isMeshBasicMaterial||Nt.isMeshStandardMaterial||Nt.isShaderMaterial)&&xe.setValue(q,"isOrthographic",Zt.isOrthographicCamera===!0),L!==Zt&&(L=Zt,is=!0,Ko=!0)}if(Yt.needsLights&&(Ni.state.directionalShadowMap.length>0&&xe.setValue(q,"directionalShadowMap",Ni.state.directionalShadowMap,ft),Ni.state.spotShadowMap.length>0&&xe.setValue(q,"spotShadowMap",Ni.state.spotShadowMap,ft),Ni.state.pointShadowMap.length>0&&xe.setValue(q,"pointShadowMap",Ni.state.pointShadowMap,ft)),Ft.isSkinnedMesh){xe.setOptional(q,Ft,"bindMatrix"),xe.setOptional(q,Ft,"bindMatrixInverse");let fn=Ft.skeleton;fn&&(fn.boneTexture===null&&fn.computeBoneTexture(),xe.setValue(q,"boneTexture",fn.boneTexture,ft))}Ft.isBatchedMesh&&(xe.setOptional(q,Ft,"batchingTexture"),xe.setValue(q,"batchingTexture",Ft._matricesTexture,ft),xe.setOptional(q,Ft,"batchingIdTexture"),xe.setValue(q,"batchingIdTexture",Ft._indirectTexture,ft),xe.setOptional(q,Ft,"batchingColorTexture"),Ft._colorsTexture!==null&&xe.setValue(q,"batchingColorTexture",Ft._colorsTexture,ft));let $o=Ve.morphAttributes;$o.position===void 0&&$o.normal===void 0&&$o.color===void 0||ir.update(Ft,Ve,Ui),(is||Yt.receiveShadow!==Ft.receiveShadow)&&(Yt.receiveShadow=Ft.receiveShadow,xe.setValue(q,"receiveShadow",Ft.receiveShadow)),(Nt.isMeshStandardMaterial||Nt.isMeshLambertMaterial||Nt.isMeshPhongMaterial)&&Nt.envMap===null&&ye.environment!==null&&(di.envMapIntensity.value=ye.environmentIntensity),di.dfgLUT!==void 0&&(di.dfgLUT.value=(jn===null&&(jn=new Ms(Ef,16,16,Wr,Xn),jn.name="DFG_LUT",jn.minFilter=ke,jn.magFilter=ke,jn.wrapS=zn,jn.wrapT=zn,jn.generateMipmaps=!1,jn.needsUpdate=!0),jn)),is&&(xe.setValue(q,"toneMappingExposure",b.toneMappingExposure),Yt.needsLights&&(En=Ko,(Nn=di).ambientLightColor.needsUpdate=En,Nn.lightProbe.needsUpdate=En,Nn.directionalLights.needsUpdate=En,Nn.directionalLightShadows.needsUpdate=En,Nn.pointLights.needsUpdate=En,Nn.pointLightShadows.needsUpdate=En,Nn.spotLights.needsUpdate=En,Nn.spotLightShadows.needsUpdate=En,Nn.rectAreaLights.needsUpdate=En,Nn.hemisphereLights.needsUpdate=En),bn&&Nt.fog===!0&&zt.refreshFogUniforms(di,bn),zt.refreshMaterialUniforms(di,Nt,V,H,M.state.transmissionRenderTarget[Zt.id]),jr.upload(q,Ch(Yt),di,ft));var Nn,En;if(Nt.isShaderMaterial&&Nt.uniformsNeedUpdate===!0&&(jr.upload(q,Ch(Yt),di,ft),Nt.uniformsNeedUpdate=!1),Nt.isSpriteMaterial&&xe.setValue(q,"center",Ft.center),xe.setValue(q,"modelViewMatrix",Ft.modelViewMatrix),xe.setValue(q,"normalMatrix",Ft.normalMatrix),xe.setValue(q,"modelMatrix",Ft.matrixWorld),Nt.isShaderMaterial||Nt.isRawShaderMaterial){let fn=Nt.uniformsGroups;for(let Qo=0,sp=fn.length;Qo<sp;Qo++){let Dh=fn[Qo];Kn.update(Dh,Ui),Kn.bind(Dh,Ui)}}return Ui})(U,$,rt,lt,st);at.setMaterial(lt,_t);let Tt=rt.index,Dt=1;if(lt.wireframe===!0){if(Tt=re.getWireframeAttribute(rt),Tt===void 0)return;Dt=2}let Kt=rt.drawRange,te=rt.attributes.position,Rt=Kt.start*Dt,ie=(Kt.start+Kt.count)*Dt;mt!==null&&(Rt=Math.max(Rt,mt.start*Dt),ie=Math.min(ie,(mt.start+mt.count)*Dt)),Tt!==null?(Rt=Math.max(Rt,0),ie=Math.min(ie,Tt.count)):te!=null&&(Rt=Math.max(Rt,0),ie=Math.min(ie,te.count));let De=ie-Rt;if(De<0||De===1/0)return;let Ce;Te.setup(st,lt,bt,rt,Tt);let ge=Ii;if(Tt!==null&&(Ce=Xt.get(Tt),ge=Ye,ge.setIndex(Ce)),st.isMesh)lt.wireframe===!0?(at.setLineWidth(lt.wireframeLinewidth*nt()),ge.setMode(q.LINES)):ge.setMode(q.TRIANGLES);else if(st.isLine){let Zt=lt.linewidth;Zt===void 0&&(Zt=1),at.setLineWidth(Zt*nt()),st.isLineSegments?ge.setMode(q.LINES):st.isLineLoop?ge.setMode(q.LINE_LOOP):ge.setMode(q.LINE_STRIP)}else st.isPoints?ge.setMode(q.POINTS):st.isSprite&&ge.setMode(q.TRIANGLES);if(st.isBatchedMesh)if(st._multiDrawInstances!==null)_s("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ge.renderMultiDrawInstances(st._multiDrawStarts,st._multiDrawCounts,st._multiDrawCount,st._multiDrawInstances);else if(Z.get("WEBGL_multi_draw"))ge.renderMultiDraw(st._multiDrawStarts,st._multiDrawCounts,st._multiDrawCount);else{let Zt=st._multiDrawStarts,ye=st._multiDrawCounts,Ve=st._multiDrawCount,Nt=Tt?Xt.get(Tt).bytesPerElement:1,Ft=dt.get(lt).currentProgram.getUniforms();for(let bn=0;bn<Ve;bn++)Ft.setValue(q,"_gl_DrawID",bn),ge.render(Zt[bn]/Nt,ye[bn])}else if(st.isInstancedMesh)ge.renderInstances(Rt,De,st.count);else if(rt.isInstancedBufferGeometry){let Zt=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,ye=Math.min(rt.instanceCount,Zt);ge.renderInstances(Rt,De,ye)}else ge.render(Rt,De)},this.compile=function(U,$,rt=null){rt===null&&(rt=U),M=Oe.get(rt),M.init($),D.push(M),rt.traverseVisible(function(st){st.isLight&&st.layers.test($.layers)&&(M.pushLight(st),st.castShadow&&M.pushShadow(st))}),U!==rt&&U.traverseVisible(function(st){st.isLight&&st.layers.test($.layers)&&(M.pushLight(st),st.castShadow&&M.pushShadow(st))}),M.setupLights();let lt=new Set;return U.traverse(function(st){if(!(st.isMesh||st.isPoints||st.isLine||st.isSprite))return;let mt=st.material;if(mt)if(Array.isArray(mt))for(let _t=0;_t<mt.length;_t++){let bt=mt[_t];Sh(bt,rt,st),lt.add(bt)}else Sh(mt,rt,st),lt.add(mt)}),M=D.pop(),lt},this.compileAsync=function(U,$,rt=null){let lt=this.compile(U,$,rt);return new Promise(st=>{function mt(){lt.forEach(function(_t){dt.get(_t).currentProgram.isReady()&&lt.delete(_t)}),lt.size!==0?setTimeout(mt,10):st(U)}Z.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let qo=null;function bh(){Di.stop()}function Th(){Di.start()}let Di=new Td;function Yo(U,$,rt,lt){if(U.visible===!1)return;if(U.layers.test($.layers)){if(U.isGroup)rt=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update($);else if(U.isLight)M.pushLight(U),U.castShadow&&M.pushShadow(U);else if(U.isSprite){if(!U.frustumCulled||R.intersectsSprite(U)){lt&&X.setFromMatrixPosition(U.matrixWorld).applyMatrix4(x);let mt=Qt.update(U),_t=U.material;_t.visible&&E.push(U,mt,_t,rt,X.z,null)}}else if((U.isMesh||U.isLine||U.isPoints)&&(!U.frustumCulled||R.intersectsObject(U))){let mt=Qt.update(U),_t=U.material;if(lt&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),X.copy(U.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),X.copy(mt.boundingSphere.center)),X.applyMatrix4(U.matrixWorld).applyMatrix4(x)),Array.isArray(_t)){let bt=mt.groups;for(let Tt=0,Dt=bt.length;Tt<Dt;Tt++){let Kt=bt[Tt],te=_t[Kt.materialIndex];te&&te.visible&&E.push(U,mt,te,rt,X.z,Kt)}}else _t.visible&&E.push(U,mt,_t,rt,X.z,null)}}let st=U.children;for(let mt=0,_t=st.length;mt<_t;mt++)Yo(st[mt],$,rt,lt)}function Eh(U,$,rt,lt){let{opaque:st,transmissive:mt,transparent:_t}=U;M.setupLightsView(rt),G===!0&&vt.setGlobalState(b.clippingPlanes,rt),lt&&at.viewport(z.copy(lt)),st.length>0&&Qs(st,$,rt),mt.length>0&&Qs(mt,$,rt),_t.length>0&&Qs(_t,$,rt),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function wh(U,$,rt,lt){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[lt.id]===void 0){let te=Z.has("EXT_color_buffer_half_float")||Z.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[lt.id]=new cn(1,1,{generateMipmaps:!0,type:te?Xn:pn,minFilter:Yi,samples:Math.max(4,ht.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace})}let st=M.state.transmissionRenderTarget[lt.id],mt=lt.viewport||z;st.setSize(mt.z*b.transmissionResolutionScale,mt.w*b.transmissionResolutionScale);let _t=b.getRenderTarget(),bt=b.getActiveCubeFace(),Tt=b.getActiveMipmapLevel();b.setRenderTarget(st),b.getClearColor(K),J=b.getClearAlpha(),J<1&&b.setClearColor(16777215,.5),b.clear(),Q&&jt.render(rt);let Dt=b.toneMapping;b.toneMapping=In;let Kt=lt.viewport;if(lt.viewport!==void 0&&(lt.viewport=void 0),M.setupLightsView(lt),G===!0&&vt.setGlobalState(b.clippingPlanes,lt),Qs(U,rt,lt),ft.updateMultisampleRenderTarget(st),ft.updateRenderTargetMipmap(st),Z.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let Rt=0,ie=$.length;Rt<ie;Rt++){let De=$[Rt],{object:Ce,geometry:ge,material:Zt,group:ye}=De;if(Zt.side===ne&&Ce.layers.test(lt.layers)){let Ve=Zt.side;Zt.side=je,Zt.needsUpdate=!0,Ah(Ce,rt,lt,ge,Zt,ye),Zt.side=Ve,Zt.needsUpdate=!0,te=!0}}te===!0&&(ft.updateMultisampleRenderTarget(st),ft.updateRenderTargetMipmap(st))}b.setRenderTarget(_t,bt,Tt),b.setClearColor(K,J),Kt!==void 0&&(lt.viewport=Kt),b.toneMapping=Dt}function Qs(U,$,rt){let lt=$.isScene===!0?$.overrideMaterial:null;for(let st=0,mt=U.length;st<mt;st++){let _t=U[st],{object:bt,geometry:Tt,group:Dt}=_t,Kt=_t.material;Kt.allowOverride===!0&&lt!==null&&(Kt=lt),bt.layers.test(rt.layers)&&Ah(bt,$,rt,Tt,Kt,Dt)}}function Ah(U,$,rt,lt,st,mt){U.onBeforeRender(b,$,rt,lt,st,mt),U.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),st.onBeforeRender(b,$,rt,lt,U,mt),st.transparent===!0&&st.side===ne&&st.forceSinglePass===!1?(st.side=je,st.needsUpdate=!0,b.renderBufferDirect(rt,$,lt,st,U,mt),st.side=zr,st.needsUpdate=!0,b.renderBufferDirect(rt,$,lt,st,U,mt),st.side=ne):b.renderBufferDirect(rt,$,lt,st,U,mt),U.onAfterRender(b,$,rt,lt,st,mt)}function ta(U,$,rt){$.isScene!==!0&&($=W);let lt=dt.get(U),st=M.state.lights,mt=M.state.shadowsArray,_t=st.state.version,bt=Mt.getParameters(U,st.state,mt,$,rt),Tt=Mt.getProgramCacheKey(bt),Dt=lt.programs;lt.environment=U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial?$.environment:null,lt.fog=$.fog;let Kt=U.isMeshStandardMaterial||U.isMeshLambertMaterial&&!U.envMap||U.isMeshPhongMaterial&&!U.envMap;lt.envMap=Lt.get(U.envMap||lt.environment,Kt),lt.envMapRotation=lt.environment!==null&&U.envMap===null?$.environmentRotation:U.envMapRotation,Dt===void 0&&(U.addEventListener("dispose",Mh),Dt=new Map,lt.programs=Dt);let te=Dt.get(Tt);if(te!==void 0){if(lt.currentProgram===te&&lt.lightsStateVersion===_t)return Rh(U,bt),te}else bt.uniforms=Mt.getUniforms(U),U.onBeforeCompile(bt,b),te=Mt.acquireProgram(bt,Tt),Dt.set(Tt,te),lt.uniforms=bt.uniforms;let Rt=lt.uniforms;return(U.isShaderMaterial||U.isRawShaderMaterial)&&U.clipping!==!0||(Rt.clippingPlanes=vt.uniform),Rh(U,bt),lt.needsLights=(function(ie){return ie.isMeshLambertMaterial||ie.isMeshToonMaterial||ie.isMeshPhongMaterial||ie.isMeshStandardMaterial||ie.isShadowMaterial||ie.isShaderMaterial&&ie.lights===!0})(U),lt.lightsStateVersion=_t,lt.needsLights&&(Rt.ambientLightColor.value=st.state.ambient,Rt.lightProbe.value=st.state.probe,Rt.directionalLights.value=st.state.directional,Rt.directionalLightShadows.value=st.state.directionalShadow,Rt.spotLights.value=st.state.spot,Rt.spotLightShadows.value=st.state.spotShadow,Rt.rectAreaLights.value=st.state.rectArea,Rt.ltc_1.value=st.state.rectAreaLTC1,Rt.ltc_2.value=st.state.rectAreaLTC2,Rt.pointLights.value=st.state.point,Rt.pointLightShadows.value=st.state.pointShadow,Rt.hemisphereLights.value=st.state.hemi,Rt.directionalShadowMatrix.value=st.state.directionalShadowMatrix,Rt.spotLightMatrix.value=st.state.spotLightMatrix,Rt.spotLightMap.value=st.state.spotLightMap,Rt.pointShadowMatrix.value=st.state.pointShadowMatrix),lt.currentProgram=te,lt.uniformsList=null,te}function Ch(U){if(U.uniformsList===null){let $=U.currentProgram.getUniforms();U.uniformsList=jr.seqWithValue($.seq,U.uniforms)}return U.uniformsList}function Rh(U,$){let rt=dt.get(U);rt.outputColorSpace=$.outputColorSpace,rt.batching=$.batching,rt.batchingColor=$.batchingColor,rt.instancing=$.instancing,rt.instancingColor=$.instancingColor,rt.instancingMorph=$.instancingMorph,rt.skinning=$.skinning,rt.morphTargets=$.morphTargets,rt.morphNormals=$.morphNormals,rt.morphColors=$.morphColors,rt.morphTargetsCount=$.morphTargetsCount,rt.numClippingPlanes=$.numClippingPlanes,rt.numIntersection=$.numClipIntersection,rt.vertexAlphas=$.vertexAlphas,rt.vertexTangents=$.vertexTangents,rt.toneMapping=$.toneMapping}Di.setAnimationLoop(function(U){qo&&qo(U)}),typeof self<"u"&&Di.setContext(self),this.setAnimationLoop=function(U){qo=U,Ee.setAnimationLoop(U),U===null?Di.stop():Di.start()},Ee.addEventListener("sessionstart",bh),Ee.addEventListener("sessionend",Th),this.render=function(U,$){if($!==void 0&&$.isCamera!==!0)return void At("WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(I===!0)return;let rt=Ee.enabled===!0&&Ee.isPresenting===!0,lt=B!==null&&(S===null||rt)&&B.begin(b,S);if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),Ee.enabled!==!0||Ee.isPresenting!==!0||B!==null&&B.isCompositing()!==!1||(Ee.cameraAutoUpdate===!0&&Ee.updateCamera($),$=Ee.getCamera()),U.isScene===!0&&U.onBeforeRender(b,U,$,S),M=Oe.get(U,D.length),M.init($),D.push(M),x.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),R.setFromProjectionMatrix(x,ai,$.reversedDepth),k=this.localClippingEnabled,G=vt.init(this.clippingPlanes,k),E=ce.get(U,T.length),E.init(),T.push(E),Ee.enabled===!0&&Ee.isPresenting===!0){let mt=b.xr.getDepthSensingMesh();mt!==null&&Yo(mt,$,-1/0,b.sortObjects)}Yo(U,$,0,b.sortObjects),E.finish(),b.sortObjects===!0&&E.sort(j,Y),Q=Ee.enabled===!1||Ee.isPresenting===!1||Ee.hasDepthSensing()===!1,Q&&jt.addToRenderList(E,U),this.info.render.frame++,G===!0&&vt.beginShadows();let st=M.state.shadowsArray;if(Vt.render(st,U,$),G===!0&&vt.endShadows(),this.info.autoReset===!0&&this.info.reset(),(lt&&B.hasRenderPass())===!1){let mt=E.opaque,_t=E.transmissive;if(M.setupLights(),$.isArrayCamera){let bt=$.cameras;if(_t.length>0)for(let Tt=0,Dt=bt.length;Tt<Dt;Tt++)wh(mt,_t,U,bt[Tt]);Q&&jt.render(U);for(let Tt=0,Dt=bt.length;Tt<Dt;Tt++){let Kt=bt[Tt];Eh(E,U,Kt,Kt.viewport)}}else _t.length>0&&wh(mt,_t,U,$),Q&&jt.render(U),Eh(E,U,$)}S!==null&&C===0&&(ft.updateMultisampleRenderTarget(S),ft.updateRenderTargetMipmap(S)),lt&&B.end(b),U.isScene===!0&&U.onAfterRender(b,U,$),Te.resetDefaultState(),P=-1,L=null,D.pop(),D.length>0?(M=D[D.length-1],G===!0&&vt.setGlobalState(b.clippingPlanes,M.state.camera)):M=null,T.pop(),E=T.length>0?T[T.length-1]:null},this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(U,$,rt){let lt=dt.get(U);lt.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,lt.__autoAllocateDepthBuffer===!1&&(lt.__useRenderToTexture=!1),dt.get(U.texture).__webglTexture=$,dt.get(U.depthTexture).__webglTexture=lt.__autoAllocateDepthBuffer?void 0:rt,lt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,$){let rt=dt.get(U);rt.__webglFramebuffer=$,rt.__useDefaultFramebuffer=$===void 0};let tp=q.createFramebuffer();this.setRenderTarget=function(U,$=0,rt=0){S=U,w=$,C=rt;let lt=null,st=!1,mt=!1;if(U){let _t=dt.get(U);if(_t.__useDefaultFramebuffer!==void 0)return at.bindFramebuffer(q.FRAMEBUFFER,_t.__webglFramebuffer),z.copy(U.viewport),O.copy(U.scissor),et=U.scissorTest,at.viewport(z),at.scissor(O),at.setScissorTest(et),void(P=-1);if(_t.__webglFramebuffer===void 0)ft.setupRenderTarget(U);else if(_t.__hasExternalTextures)ft.rebindTextures(U,dt.get(U.texture).__webglTexture,dt.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){let Dt=U.depthTexture;if(_t.__boundDepthTexture!==Dt){if(Dt!==null&&dt.has(Dt)&&(U.width!==Dt.image.width||U.height!==Dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ft.setupDepthRenderbuffer(U)}}let bt=U.texture;(bt.isData3DTexture||bt.isDataArrayTexture||bt.isCompressedArrayTexture)&&(mt=!0);let Tt=dt.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(lt=Array.isArray(Tt[$])?Tt[$][rt]:Tt[$],st=!0):lt=U.samples>0&&ft.useMultisampledRTT(U)===!1?dt.get(U).__webglMultisampledFramebuffer:Array.isArray(Tt)?Tt[rt]:Tt,z.copy(U.viewport),O.copy(U.scissor),et=U.scissorTest}else z.copy(it).multiplyScalar(V).floor(),O.copy(ct).multiplyScalar(V).floor(),et=A;if(rt!==0&&(lt=tp),at.bindFramebuffer(q.FRAMEBUFFER,lt)&&at.drawBuffers(U,lt),at.viewport(z),at.scissor(O),at.setScissorTest(et),st){let _t=dt.get(U.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+$,_t.__webglTexture,rt)}else if(mt){let _t=$;for(let bt=0;bt<U.textures.length;bt++){let Tt=dt.get(U.textures[bt]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+bt,Tt.__webglTexture,rt,_t)}}else if(U!==null&&rt!==0){let _t=dt.get(U.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,_t.__webglTexture,rt)}P=-1},this.readRenderTargetPixels=function(U,$,rt,lt,st,mt,_t,bt=0){if(!U||!U.isWebGLRenderTarget)return void At("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=dt.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&_t!==void 0&&(Tt=Tt[_t]),Tt){at.bindFramebuffer(q.FRAMEBUFFER,Tt);try{let Dt=U.textures[bt],Kt=Dt.format,te=Dt.type;if(U.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+bt),!ht.textureFormatReadable(Kt))return void At("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!ht.textureTypeReadable(te))return void At("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");$>=0&&$<=U.width-lt&&rt>=0&&rt<=U.height-st&&q.readPixels($,rt,lt,st,de.convert(Kt),de.convert(te),mt)}finally{let Dt=S!==null?dt.get(S).__webglFramebuffer:null;at.bindFramebuffer(q.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(U,$,rt,lt,st,mt,_t,bt=0){if(!U||!U.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=dt.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&_t!==void 0&&(Tt=Tt[_t]),Tt){if($>=0&&$<=U.width-lt&&rt>=0&&rt<=U.height-st){at.bindFramebuffer(q.FRAMEBUFFER,Tt);let Dt=U.textures[bt],Kt=Dt.format,te=Dt.type;if(U.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+bt),!ht.textureFormatReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ht.textureTypeReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Rt=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,Rt),q.bufferData(q.PIXEL_PACK_BUFFER,mt.byteLength,q.STREAM_READ),q.readPixels($,rt,lt,st,de.convert(Kt),de.convert(te),0);let ie=S!==null?dt.get(S).__webglFramebuffer:null;at.bindFramebuffer(q.FRAMEBUFFER,ie);let De=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await Yu(q,De,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,Rt),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,mt),q.deleteBuffer(Rt),q.deleteSync(De),mt}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(U,$=null,rt=0){let lt=Math.pow(2,-rt),st=Math.floor(U.image.width*lt),mt=Math.floor(U.image.height*lt),_t=$!==null?$.x:0,bt=$!==null?$.y:0;ft.setTexture2D(U,0),q.copyTexSubImage2D(q.TEXTURE_2D,rt,0,0,_t,bt,st,mt),at.unbindTexture()};let ep=q.createFramebuffer(),np=q.createFramebuffer();this.copyTextureToTexture=function(U,$,rt=null,lt=null,st=0,mt=0){let _t,bt,Tt,Dt,Kt,te,Rt,ie,De,Ce=U.isCompressedTexture?U.mipmaps[mt]:U.image;if(rt!==null)_t=rt.max.x-rt.min.x,bt=rt.max.y-rt.min.y,Tt=rt.isBox3?rt.max.z-rt.min.z:1,Dt=rt.min.x,Kt=rt.min.y,te=rt.isBox3?rt.min.z:0;else{let Dn=Math.pow(2,-st);_t=Math.floor(Ce.width*Dn),bt=Math.floor(Ce.height*Dn),Tt=U.isDataArrayTexture?Ce.depth:U.isData3DTexture?Math.floor(Ce.depth*Dn):1,Dt=0,Kt=0,te=0}lt!==null?(Rt=lt.x,ie=lt.y,De=lt.z):(Rt=0,ie=0,De=0);let ge=de.convert($.format),Zt=de.convert($.type),ye;$.isData3DTexture?(ft.setTexture3D($,0),ye=q.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(ft.setTexture2DArray($,0),ye=q.TEXTURE_2D_ARRAY):(ft.setTexture2D($,0),ye=q.TEXTURE_2D),q.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,$.flipY),q.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),q.pixelStorei(q.UNPACK_ALIGNMENT,$.unpackAlignment);let Ve=q.getParameter(q.UNPACK_ROW_LENGTH),Nt=q.getParameter(q.UNPACK_IMAGE_HEIGHT),Ft=q.getParameter(q.UNPACK_SKIP_PIXELS),bn=q.getParameter(q.UNPACK_SKIP_ROWS),Zo=q.getParameter(q.UNPACK_SKIP_IMAGES);q.pixelStorei(q.UNPACK_ROW_LENGTH,Ce.width),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Ce.height),q.pixelStorei(q.UNPACK_SKIP_PIXELS,Dt),q.pixelStorei(q.UNPACK_SKIP_ROWS,Kt),q.pixelStorei(q.UNPACK_SKIP_IMAGES,te);let ea=U.isDataArrayTexture||U.isData3DTexture,ns=$.isDataArrayTexture||$.isData3DTexture;if(U.isDepthTexture){let Dn=dt.get(U),rr=dt.get($),$n=dt.get(Dn.__renderTarget),Jo=dt.get(rr.__renderTarget);at.bindFramebuffer(q.READ_FRAMEBUFFER,$n.__webglFramebuffer),at.bindFramebuffer(q.DRAW_FRAMEBUFFER,Jo.__webglFramebuffer);for(let sr=0;sr<Tt;sr++)ea&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,dt.get(U).__webglTexture,st,te+sr),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,dt.get($).__webglTexture,mt,De+sr)),q.blitFramebuffer(Dt,Kt,_t,bt,Rt,ie,_t,bt,q.DEPTH_BUFFER_BIT,q.NEAREST);at.bindFramebuffer(q.READ_FRAMEBUFFER,null),at.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(st!==0||U.isRenderTargetTexture||dt.has(U)){let Dn=dt.get(U),rr=dt.get($);at.bindFramebuffer(q.READ_FRAMEBUFFER,ep),at.bindFramebuffer(q.DRAW_FRAMEBUFFER,np);for(let $n=0;$n<Tt;$n++)ea?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Dn.__webglTexture,st,te+$n):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Dn.__webglTexture,st),ns?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,rr.__webglTexture,mt,De+$n):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,rr.__webglTexture,mt),st!==0?q.blitFramebuffer(Dt,Kt,_t,bt,Rt,ie,_t,bt,q.COLOR_BUFFER_BIT,q.NEAREST):ns?q.copyTexSubImage3D(ye,mt,Rt,ie,De+$n,Dt,Kt,_t,bt):q.copyTexSubImage2D(ye,mt,Rt,ie,Dt,Kt,_t,bt);at.bindFramebuffer(q.READ_FRAMEBUFFER,null),at.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else ns?U.isDataTexture||U.isData3DTexture?q.texSubImage3D(ye,mt,Rt,ie,De,_t,bt,Tt,ge,Zt,Ce.data):$.isCompressedArrayTexture?q.compressedTexSubImage3D(ye,mt,Rt,ie,De,_t,bt,Tt,ge,Ce.data):q.texSubImage3D(ye,mt,Rt,ie,De,_t,bt,Tt,ge,Zt,Ce):U.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,mt,Rt,ie,_t,bt,ge,Zt,Ce.data):U.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,mt,Rt,ie,Ce.width,Ce.height,ge,Ce.data):q.texSubImage2D(q.TEXTURE_2D,mt,Rt,ie,_t,bt,ge,Zt,Ce);q.pixelStorei(q.UNPACK_ROW_LENGTH,Ve),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Nt),q.pixelStorei(q.UNPACK_SKIP_PIXELS,Ft),q.pixelStorei(q.UNPACK_SKIP_ROWS,bn),q.pixelStorei(q.UNPACK_SKIP_IMAGES,Zo),mt===0&&$.generateMipmaps&&q.generateMipmap(ye),at.unbindTexture()},this.initRenderTarget=function(U){dt.get(U).__webglFramebuffer===void 0&&ft.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?ft.setTextureCube(U,0):U.isData3DTexture?ft.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?ft.setTexture2DArray(U,0):ft.setTexture2D(U,0),at.unbindTexture()},this.resetState=function(){w=0,C=0,S=null,at.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}};var Rd={type:"change"},hh={type:"start"},Id={type:"end"},Bo=new Gn,Pd=new _n,wf=Math.cos(70*Ki.DEG2RAD),Fe=new F,en=2*Math.PI,he={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ch=1e-6,zo=class extends ks{constructor(t,e=null){super(t,e),this.state=he.NONE,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ei.ROTATE,MIDDLE:Ei.DOLLY,RIGHT:Ei.PAN},this.touches={ONE:wi.ROTATE,TWO:wi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new Ke,this._lastTargetPosition=new F,this._quat=new Ke().setFromUnitVectors(t.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Or,this._sphericalDelta=new Or,this._scale=1,this._panOffset=new F,this._rotateStart=new ot,this._rotateEnd=new ot,this._rotateDelta=new ot,this._panStart=new ot,this._panEnd=new ot,this._panDelta=new ot,this._dollyStart=new ot,this._dollyEnd=new ot,this._dollyDelta=new ot,this._dollyDirection=new F,this._mouse=new ot,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Cf.bind(this),this._onPointerDown=Af.bind(this),this._onPointerUp=Rf.bind(this),this._onContextMenu=Ff.bind(this),this._onMouseWheel=Lf.bind(this),this._onKeyDown=Df.bind(this),this._onTouchStart=Nf.bind(this),this._onTouchMove=Uf.bind(this),this._onMouseDown=Pf.bind(this),this._onMouseMove=If.bind(this),this._interceptControlDown=Of.bind(this),this._interceptControlUp=Bf.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Rd),this.update(),this.state=he.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Fe.copy(e).sub(this.target),Fe.applyQuaternion(this._quat),this._spherical.setFromVector3(Fe),this.autoRotate&&this.state===he.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=en:n>Math.PI&&(n-=en),r<-Math.PI?r+=en:r>Math.PI&&(r-=en),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(Fe.setFromSpherical(this._spherical),Fe.applyQuaternion(this._quatInverse),e.copy(this.target).add(Fe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Fe.length();a=this._clampDistance(o*this._scale);let c=o-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),s=!!c}else if(this.object.isOrthographicCamera){let o=new F(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=c!==this.object.zoom;let l=new F(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=Fe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Bo.origin.copy(this.object.position),Bo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Bo.direction))<wf?this.object.lookAt(this.target):(Pd.setFromNormalAndCoplanarPoint(this.object.up,this.target),Bo.intersectPlane(Pd,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>ch||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ch||this._lastTargetPosition.distanceToSquared(this.target)>ch?(this.dispatchEvent(Rd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?en/60*this.autoRotateSpeed*t:en/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Fe.setFromMatrixColumn(e,0),Fe.multiplyScalar(-t),this._panOffset.add(Fe)}_panUp(t,e){this.screenSpacePanning===!0?Fe.setFromMatrixColumn(e,1):(Fe.setFromMatrixColumn(e,0),Fe.crossVectors(this.object.up,Fe)),Fe.multiplyScalar(t),this._panOffset.add(Fe)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;Fe.copy(r).sub(this.target);let s=Fe.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/n.clientHeight,this.object.matrix),this._panUp(2*e*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=t-n.left,s=e-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(en*this._rotateDelta.x/e.clientHeight),this._rotateUp(en*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(en*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-en*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(en*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-en*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panStart.set(n,r)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,r=t.pageY-e.y,s=Math.sqrt(n*n+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),r=.5*(t.pageX+n.x),s=.5*(t.pageY+n.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(en*this._rotateDelta.x/e.clientHeight),this._rotateUp(en*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,r=t.pageY-e.y,s=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ot,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Af(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Cf(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Rf(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Id),this.state=he.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Pf(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ei.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=he.DOLLY;break;case Ei.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=he.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=he.ROTATE}break;case Ei.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=he.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=he.PAN}break;default:this.state=he.NONE}this.state!==he.NONE&&this.dispatchEvent(hh)}function If(i){switch(this.state){case he.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case he.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case he.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Lf(i){this.enabled===!1||this.enableZoom===!1||this.state!==he.NONE||(i.preventDefault(),this.dispatchEvent(hh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Id))}function Df(i){this.enabled!==!1&&this._handleKeyDown(i)}function Nf(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case wi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=he.TOUCH_ROTATE;break;case wi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=he.TOUCH_PAN;break;default:this.state=he.NONE}break;case 2:switch(this.touches.TWO){case wi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=he.TOUCH_DOLLY_PAN;break;case wi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=he.TOUCH_DOLLY_ROTATE;break;default:this.state=he.NONE}break;default:this.state=he.NONE}this.state!==he.NONE&&this.dispatchEvent(hh)}function Uf(i){switch(this._trackPointer(i),this.state){case he.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case he.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case he.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case he.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=he.NONE}}function Ff(i){this.enabled!==!1&&i.preventDefault()}function Of(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Bf(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var ko=class extends Vi{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Pn;t.deleteAttribute("uv");let e=new tn({side:je}),n=new tn,r=new Bs(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new se(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let a=new bs(t,n,6),o=new ze;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let c=new se(t,Zr(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new se(t,Zr(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new se(t,Zr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new se(t,Zr(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let m=new se(t,Zr(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let p=new se(t,Zr(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Zr(i){return new Us({color:0,emissive:16777215,emissiveIntensity:i})}function Ld(i,t){let e=new ko,n=new qr(t),r=n.fromScene(e,.04);i.environment=r.texture,i.environmentIntensity=.55,e.dispose(),n.dispose();let s=new Os(16775923,12298643,.48),a=new ji(16774891,1.42);a.position.set(-2.4,8,3.1),a.castShadow=!0,a.shadow.mapSize.set(2048,2048),a.shadow.normalBias=.0014,a.shadow.bias=-18e-5,a.shadow.radius=3.5,a.shadow.blurSamples=8;let o=new ji(16771021,.38);o.position.set(2.8,2.4,2.6);let c=new ji(15003903,.34);return c.position.set(2.2,4.5,-3.6),i.add(s,a,a.target,o,c),{key:a,dispose(){i.environment=null,r.dispose(),a.dispose(),o.dispose(),c.dispose(),i.remove(s,a,a.target,o,c)}}}var zf={mompe:[-3,7],"walker-cart":[24,18],kimchi:[-58,21],tiller:[40,17],"village-speaker":[-10,8],jangdok:[18,18],darai:[17,32],"crt-tv":[15,13],"rice-cooker":[-8,16],"stand-fan":[40,16]};function Dd(i){let[t,e]=zf[i].map(Ki.degToRad);return new F(Math.sin(t)*Math.cos(e),Math.sin(e),Math.cos(t)*Math.cos(e))}function Nd(i){i.updateMatrixWorld(!0);let t=new Ge,e=new F,n=[];i.traverseVisible(f=>{if(!f.isMesh||f.material.transparent&&f.material.opacity<.4)return;let g=f.geometry.attributes.position,y=new Float32Array(g.count*3);for(let E=0;E<g.count;E++)e.fromBufferAttribute(g,E).applyMatrix4(f.matrixWorld),t.expandByPoint(e),e.toArray(y,E*3);n.push([y,f.geometry.index?.array])});let r=t.getSize(new F),s=t.getCenter(new F),a=Math.max(r.x,r.z,r.y*.48)*1.55,o=192,c=new Float32Array(o*o).fill(1/0);for(let[f,g]of n){let y=g?.length??f.length/3;for(let E=0;E<y;E+=3){let M=[0,1,2].map(z=>{let O=3*(g?g[E+z]:E+z);return[(f[O]-s.x)/a*o+o/2,(f[O+2]-s.z)/a*o+o/2,f[O+1]-t.min.y]}),[[T,D,B],[b,I,w],[C,S,P]]=M,L=(I-S)*(T-C)+(C-b)*(D-S);if(!(Math.abs(L)<1e-6))for(let z=Math.max(0,Math.floor(Math.min(D,I,S)));z<=Math.min(o-1,Math.ceil(Math.max(D,I,S)));z++)for(let O=Math.max(0,Math.floor(Math.min(T,b,C)));O<=Math.min(o-1,Math.ceil(Math.max(T,b,C)));O++){let et=((I-S)*(O+.5-C)+(C-b)*(z+.5-S))/L,K=((S-D)*(O+.5-C)+(T-C)*(z+.5-S))/L;if(et<0||K<0||et+K>1)continue;let J=z*o+O;c[J]=Math.min(c[J],B*et+w*K+P*(1-et-K))}}}let l=()=>{let f=document.createElement("canvas");return f.width=f.height=o,f},h=l(),u=l(),m=h.getContext("2d"),p=u.getContext("2d");for(let[f,g,y]of[[.035,.33,1.65],[.15,.24,4.2],[.4,.15,7.3],[1,.08,10.5]]){let E=m.createImageData(o,o);for(let M=0;M<c.length;M++){let T=Math.max(0,1-c[M]/(a*f));E.data[M*4+3]=255*g*T}m.putImageData(E,0,0),p.filter="blur("+y+"px)",p.drawImage(h,0,0)}let _=new Rn(u),d=new Hi({map:_,transparent:!0,depthWrite:!1,toneMapped:!1}),v=new se(new Vn(a,a),d);return v.rotation.x=-Math.PI/2,v.position.set(s.x,t.min.y-4e-4,s.z),{mesh:v,dispose(){v.removeFromParent(),v.geometry.dispose(),d.dispose(),_.dispose()}}}var Gt=512,Sn=2*Math.PI,Wt=i=>Math.max(0,Math.min(1,i)),Js=i=>i*i*(3-2*i),uh=new Map;function Ci(i,t,e){let n=Math.imul(i+37,1597334677)^Math.imul(t+73,3812015801)^Math.imul(e,1103515245);return n=Math.imul(n^n>>>16,2246822519),((n^n>>>13)>>>0)/4294967296}function hi(i,t,e,n,r){let s=i*e,a=t*n,o=Math.floor(s),c=Math.floor(a),l=Js(s-o),h=Js(a-c),u=(m,p)=>Ci(((o+m)%e+e)%e,((c+p)%n+n)%n,r);return(u(0,0)*(1-l)+u(1,0)*l)*(1-h)+(u(0,1)*(1-l)+u(1,1)*l)*h}function Ri(){let i=document.createElement("canvas");return i.width=i.height=Gt,i}var Jr={timber:[.82,.0026,2,0],veneer:[.38,6e-4,.9,0],textile:[.88,8e-4,1.3,0],canvas:[.9,.0012,1.6,0],zinc:[.4,6e-4,1,.65],enamel:[.34,6e-4,1,.2],concrete:[.9,.0024,2.2,0],stone:[.88,.0028,2.4,0],glaze:[.18,5e-4,.75,.04],rubber:[.72,8e-4,1.15,0],bakelite:[.34,4e-4,.75,0],cabbage:[.32,9e-4,1.8,0],iron:[.62,.0018,2,.58]};function kf(i,t){let e=Ri(),n=e.getContext("2d"),r=i.getContext("2d").getImageData(0,0,Gt,Gt).data,s=n.createImageData(Gt,Gt),a=s.data,o=(c,l)=>r[4*((l%Gt+Gt)%Gt*Gt+(c%Gt+Gt)%Gt)]/255;for(let c=0;c<Gt;c++)for(let l=0;l<Gt;l++){let h=o(l-1,c-1),u=o(l,c-1),m=o(l+1,c-1),p=o(l-1,c),_=o(l+1,c),d=o(l-1,c+1),v=o(l,c+1),f=o(l+1,c+1),g=m+2*_+f-(h+2*p+d),y=d+2*v+f-(h+2*u+m),E=-g*t,M=y*t,T=1,D=1/Math.hypot(E,M,T),B=4*(c*Gt+l);a[B]=Math.round((E*D*.5+.5)*255),a[B+1]=Math.round((M*D*.5+.5)*255),a[B+2]=Math.round((T*D*.5+.5)*255),a[B+3]=255}return n.putImageData(s,0,0),e}function Gf(i){if(uh.has(i))return uh.get(i);let t=Ri(),e=Ri(),n=Ri(),r=Ri(),s=Ri(),a=[t,e,n,r,s],o=a.map(m=>m.getContext("2d")),c=o.map(m=>m.createImageData(Gt,Gt)),l=Object.keys(Jr).indexOf(i)+29;for(let m=0;m<Gt;m++)for(let p=0;p<Gt;p++){let _=p/Gt,d=m/Gt,v=Ci(p,m,l),f=hi(_,d,6,8,l),g=hi(_,d,28,32,l+1),y=hi(_,d,96,88,l+2),E=hi(_,d,192,192,l+3),M=(f-.5)*.62+(g-.5)*.3+(y-.5)*.16+(E-.5)*.08,T=1-Math.min(1,Math.min(d,1-d)*15),D=1-Math.min(1,Math.min(_,1-_)*15),B=v-.5,b=1,I=.5,w=Jr[i][0],C=0,S=153,P=126,L=94,z=Jr[i][3];if(i==="timber"||i==="veneer"){let V=i==="timber"?_:d,j=i==="timber"?d:_,Y=.03*Math.sin(Sn*j)+.014*Math.sin(Sn*(2*j+V)),it=Math.exp(-((V-.4)**2/.012+(j-.43)**2/.009)),ct=Math.pow(.5+.5*Math.sin(Sn*(V*(i==="veneer"?14:18)+18*Y+.95*it+.94*f)),3.5),A=Wt((hi(V+Y,j,128,6,l)-.7)*4.2);i==="timber"?(b=1.04-ct*.2-A*.36+M*.52+B*.08,I=.46+.22*ct-.32*A+.12*y,C=Wt((f-.54)*2.2+T*.22)*.58,[S,P,L]=[122,126,82],w=Wt(.76+.18*g-ct*.06)):(b=1.03-ct*.14-A*.08+M*.24+B*.04,I=.48+.12*ct-.06*A+.06*y,C=Wt((Math.max(T,D)*.65+g*.55-.92)*2.6)*.55,[S,P,L]=[206,166,112],w=Wt(.38+.12*g+C*.22))}else if(i==="textile"||i==="canvas"){let V=i==="canvas"?1:1.25,j=.5+.5*Math.sin(p*Math.PI*.55*V),Y=.5+.5*Math.cos(m*Math.PI*.55*V),it=(j-.5)*(Y-.5)*2,ct=Math.sin(Sn*(3*_+.18*Math.sin(Sn*d)+f*.28));b=1.01+M*.3+it*.1+B*.04+ct*(i==="canvas"?.07:.04),I=.48+it*.3+.12*y+ct*.06,C=.14*f+.15*T,[S,P,L]=i==="canvas"?[176,158,125]:[195,180,148],w=Wt(w+.1*(g-.5))}else if(i==="glaze"){let V=Math.sin(Sn*(d*34+.08*Math.sin(Sn*_)+.14*g)),j=hi(_,d,84,6,l+8);b=1.06+M*.46+V*.018+B*.04,C=Wt((d-.66)*4.2)*Wt((j*.48+y*.26+v*.26-.52)*6.5)*.55+Wt((v+.34*y-1.26)*6)*.24,[S,P,L]=[186,168,142],w=Wt(.1+.16*g+.55*C),I=.48+V*.03+j*.06+C*.14}else if(i==="rubber"){let V=Math.pow(.5+.5*Math.sin(Sn*(d*48+f*1.4)),12)*Wt((y-.45)*3),j=Wt((d-.68)*2.4+g*.6-.28);b=1.01+M*.36+B*.1,C=.3*j+.24*T*g+.12*V,[S,P,L]=[192,158,134],w=Wt(.68+.22*g+.12*C),I=.48+.08*y+V*.06-.06*Wt((.18-v)*4)}else if(i==="concrete"||i==="stone"){let V=Wt((.24-v)*4.5)*(.5+.5*y),j=hi(_,d,24,4,l+5);b=1.07+M*.74+B*.2-.24*V-(i==="concrete"?.1*Wt((j-.6)*3):0),C=Wt((g+.45*f-.86)*2.1)*.45,[S,P,L]=i==="stone"?[108,112,72]:[132,120,94],I=.46+y*.2+.22*g-.34*V,w=Wt(w+.1*(g-.5))}else if(i==="cabbage"){let V=Math.pow(.5+.5*Math.cos(Sn*(_*10+d*1.8+.28*f)),6),j=Wt((g*.44+v*.34+f*.22-.57)*5);b=1.1+M*.46-.14*V,C=j*(.38+.58*(1-d)),[S,P,L]=[164,42,16],I=.34+.34*V+.22*y+.22*j,w=Wt(.18+.22*g-.08*j)}else{let V=i==="iron"?.58:i==="zinc"?.74:i==="enamel"?.76:.9,j=Wt((.48*g+.34*y+.18*v+.36*Math.max(T,D*.5)-V)*6),Y=Math.pow(.5+.5*Math.sin(Sn*(_*68+d*4+.34*f)),18)*Wt((g-.55)*3);if(b=1.02+M*(i==="bakelite"?.12:i==="enamel"?.18:i==="zinc"?.22:.32)+B*.04-Y*.05,[S,P,L]=i==="bakelite"?[176,152,106]:i==="enamel"?[146,102,68]:[136,90,56],C=j*(i==="bakelite"?.22:.72),i==="enamel"){let ct=Wt((Math.max(T,D*.6)+y*.5-.94)*4.5)*(1-j);z=Wt(.14+ct*.86-j*.14),w=Wt(w+.1*(g-.5)+j*.38-ct*.14)}else i==="zinc"||i==="iron"?(z=Wt(Jr[i][3]*(1-j*.76)+Y*.2),w=Wt(w+.12*(g-.5)+j*.34-Y*.1)):w=Wt(w+.1*(g-.5)+C*.24);I=.48+.08*y+C*.18-Y*.12}let O=4*(m*Gt+p),et=c[0].data,K=c[1].data,J=c[2].data,tt=c[3].data,H=c[4].data;et[O]=et[O+1]=et[O+2]=Math.round(Math.min(255,199*b)),et[O+3]=255,K[O]=K[O+1]=K[O+2]=Math.round(255*Wt(I)),K[O+3]=255,J[O]=J[O+1]=J[O+2]=Math.round(255*Wt(w)),J[O+3]=255,tt[O]=S,tt[O+1]=P,tt[O+2]=L,tt[O+3]=Math.round(255*Wt(C)),H[O]=H[O+1]=H[O+2]=Math.round(255*Wt(z)),H[O+3]=255}if(o.forEach((m,p)=>m.putImageData(c[p],0,0)),["enamel","rubber","zinc","bakelite","veneer","iron"].includes(i)){let m=o[3],p=o[1],_=o[2],d=o[4],v=i==="rubber"?70:28;for(let f=0;f<v;f++){let g=Ci(f,2,l)*Gt,y=Ci(f,3,l)*Gt,E=3+Math.pow(Ci(f,4,l),2.8)*24,M=(Ci(f,5,l)-.5)*E*.55,T=(B,b,I)=>{B.strokeStyle=b,B.lineWidth=I,B.beginPath(),B.moveTo(g,y),B.quadraticCurveTo(g+E*.45,y+M*.7+1.2,g+E,y+M),B.stroke()},D=.5+Ci(f,6,l)*.75;T(m,i==="rubber"?"rgba(220,185,160,.28)":i==="enamel"?"rgba(210,196,170,.24)":"rgba(199,181,150,.26)",D),T(p,"rgba(80,80,80,.28)",D),(i==="enamel"||i==="zinc"||i==="iron")&&(T(_,"rgba(95,95,95,.35)",D),T(d,"rgba(220,220,220,.50)",D))}}let h=kf(e,Jr[i][2]),u={albedo:t,relief:e,gloss:n,pigment:r,metal:s,normal:h};return uh.set(i,u),u}function Kr(i,t,e=!1){let n=new Rn(i);return n.colorSpace=e?we:ci,n.anisotropy=8,n.wrapS=t?t.wrapS:ln,n.wrapT=t?t.wrapT:ln,t&&(n.repeat.copy(t.repeat),n.offset.copy(t.offset)),n}function yt(i,t,{metalness:e,depth:n,flatShading:r,clearcoat:s,clearcoatRoughness:a,normalScale:o}={}){let c=typeof i=="string"?new tn({color:i,flatShading:r??!1}):i,l=c;r!==void 0?l.flatShading=r:typeof i=="string"&&(l.flatShading=!1),(t==="glaze"||s!==void 0)&&(l=new fe({color:c.color.clone(),map:c.map??null,side:c.side,flatShading:r??!1,transparent:c.transparent,opacity:c.opacity,depthWrite:c.depthWrite,metalness:t==="glaze"?.04:c.metalness??0,clearcoat:s??(t==="glaze"?.88:.45),clearcoatRoughness:a??(t==="glaze"?.13:.22),ior:1.52,envMapIntensity:t==="glaze"?1.35:1.15}));let h=l.map,u=Gf(t),m=Ri(),p=m.getContext("2d");p.fillStyle="#"+l.color.getHexString(),p.fillRect(0,0,Gt,Gt),h&&p.drawImage(h.image,0,0,Gt,Gt);let _=p.getImageData(0,0,Gt,Gt),d=u.albedo.getContext("2d").getImageData(0,0,Gt,Gt).data;for(let f=0;f<_.data.length;f+=4){let g=d[f]/199;_.data[f]=Math.min(255,_.data[f]*g),_.data[f+1]=Math.min(255,_.data[f+1]*g),_.data[f+2]=Math.min(255,_.data[f+2]*g)}p.putImageData(_,0,0),p.drawImage(u.pigment,0,0),l.color.set(16777215),l.map=Kr(m,h,!0),l.bumpMap=Kr(u.relief,h),l.normalMap=Kr(u.normal,h);let v=o??(n?n*320:.65);return l.normalScale=new ot(v,v),l.roughnessMap=Kr(u.gloss,h),l.roughness=1,l.bumpScale=n??Jr[t][1],["enamel","zinc","iron"].includes(t)?(l.metalnessMap=Kr(u.metal,h),l.metalness=e??(t==="enamel"?.58:t==="zinc"?.75:.68)):e!==void 0&&(l.metalness=e),l.userData.surface=t,l}function Go(i){let t=Ri(),e=t.getContext("2d"),n=e.createImageData(Gt,Gt),r=n.data;for(let o=0;o<Gt;o++)for(let c=0;c<Gt;c++){let l=o/(Gt-1),h=c/(Gt-1)*2-1,u=c/Gt,m=o/Gt,p=hi(u,m,6,8,i+22),_=hi(u,m,32,38,i),d=Ci(c,o,i),v=Wt(1-Math.abs(h+.08*Math.sin(l*11+i))/(.68-.52*l)),f=Math.pow(.5+.5*Math.cos(Sn*(Math.abs(h)*2.3-l*7+.34*p)),8),g=Js(Wt((l-.52)*2.7))*(1-v*.65),y=1-Js(Wt((l-.46)*2.4)),E=Wt((.12+.52*l+.24*Math.abs(h)+.68*(p-.44)+.36*(_-.45)-(.26+.34*y)*v)*1.55);E=Js(E);let M=Wt((d+.42*_-1.08)*4.5),T=[228-126*g+14*v,182-64*g+24*v,108-64*g+40*v],D=[144+44*p+14*d,18+22*_,7+10*_],B=.5+.5*Math.sin(Sn*(h*4.4+.44*Math.sin(l*6+i)+.28*p)),b=1-.24*Math.pow(B,5)*(.24+.76*l),I=Wt((l-.62)*3.5)*Wt((Math.abs(h)-.18)*1.9)*Wt((p-.26)*2.8);E*=1-.8*I;let w=4*(o*Gt+c);for(let C=0;C<3;C++){let S=T[C]*(.88+.15*_+.11*f);r[w+C]=Math.min(255,(S*(1-E)+D[C]*E)*(1-.28*M)*b)}r[w+3]=255}e.putImageData(n,0,0);let s=Kr(t,null,!0),a=yt(new tn({map:s,side:ne,flatShading:!1}),"cabbage",{clearcoat:.58,clearcoatRoughness:.2,normalScale:.78});return s.dispose(),a}var St=Math.PI*2,Ud=i=>Math.max(0,Math.min(1,i)),nn=i=>(i=Ud(i),i*i*(3-2*i)),Jt=(i,t,e)=>Math.sin(Math.PI*Ud((i-t)/(e-t))),Pt=(i,t)=>Math.sin(St*t*i),dh=i=>new F(...i),wt=(i,t={})=>new tn({color:i,roughness:.76,flatShading:!1,...t});function ue(i,t,e=0,n=0,r=0){let s=new an;return s.name=t,s.position.set(e,n,r),i.add(s),s}function _e(i,t,e,n=0,r=0,s=0){let a=new se(t,typeof e=="object"?e:wt(e));return a.position.set(n,r,s),a.castShadow=!0,a.receiveShadow=!0,a.name=i.name+"-surface-"+(i.children.length+1),i.add(a),a}var Se=(i,t,e,n,r,s=0,a=0,o=0)=>_e(i,new Pn(t,e,n),r,s,a,o);function Et(i,t,e,n,r,s,a=0,o=0,c=0,l=3){let h=Math.min(r,t*.35,e*.35,n*.35),u=Math.max(1e-4,t-2*h),m=Math.max(1e-4,e-2*h),p=Math.max(1e-4,n-2*h),_=new un,d=u/2,v=m/2;_.moveTo(-d,-v),_.lineTo(d,-v),_.lineTo(d,v),_.lineTo(-d,v),_.closePath();let f=new xn(_,{depth:p,bevelEnabled:!0,bevelThickness:h,bevelSize:h,bevelSegments:l,curveSegments:l});f.translate(0,0,-p/2),f.computeVertexNormals();let g=f.attributes.position,y=f.attributes.normal,E=f.attributes.uv;for(let M=0;M<g.count;M++){let T=g.getX(M),D=g.getY(M),B=g.getZ(M),b=Math.abs(y.getX(M)),I=Math.abs(y.getY(M)),w=Math.abs(y.getZ(M));b>=I&&b>=w?E.setXY(M,B/n+.5,D/e+.5):I>=b&&I>=w?E.setXY(M,T/t+.5,B/n+.5):E.setXY(M,T/t+.5,D/e+.5)}return E.needsUpdate=!0,_e(i,f,s,a,o,c)}var pt=(i,t,e,n,r,s=0,a=0,o=0,c=24)=>_e(i,new Wi(t,e,n,c),r,s,a,o);function qt(i,t,e,n,r,s=0,a=0,o=0,c=24,l=14){let h=_e(i,new Lr(1,c,l),r,s,a,o);return h.scale.set(t/2,e/2,n/2),h}function It(i,t,e,n,r,s=12,a=n){let o=dh(t),c=dh(e),l=c.clone().sub(o),h=o.clone().lerp(c,.5),u=pt(i,a,n,l.length(),r,h.x,h.y,h.z,s);return u.quaternion.setFromUnitVectors(new F(0,1,0),l.normalize()),u}function oe(i,t,e,n,r=24,s=10){return _e(i,new Dr(new Rr(t.map(dh)),r,e,s,!1),n)}var be=(i,t,e,n=36,r=0,s=0,a=0)=>_e(i,new Ir(t.map(o=>new ot(...o)),n),e,r,s,a),ve=(i,t,e,n,r=0,s=0,a=0,o=36,c=12)=>_e(i,new Hn(t,e,c,o),n,r,s,a);function Pe(i,t=512){let e=document.createElement("canvas");e.width=e.height=t,i(e.getContext("2d"),t);let n=new Rn(e);return n.colorSpace=we,n.anisotropy=8,n}function Fd(){return Pe((i,t)=>{i.fillStyle="#c94a71",i.fillRect(0,0,t,t);for(let n=0;n<160;n++){let r=n*193%499/499*t,s=n*317%503/503*t,a=16+n%5*9;i.fillStyle=n%2?"rgba(235,112,148,.07)":"rgba(145,35,72,.06)",i.beginPath(),i.arc(r,s,a,0,St),i.fill()}let e=t/256;for(let[n,r,s,a]of[[42,56,33,.3],[164,144,37,1.2],[214,34,25,.7],[48,205,29,1.5]]){i.save(),i.translate(n*e,r*e),i.rotate(a);let o=s*e;for(let[c,l,h]of[[o*.94,o*.75,-.7],[-o*.9,-o*.73,-.6]])i.fillStyle="#6c8c5e",i.beginPath(),i.ellipse(c,l,o*.32,o*.72,h,0,St),i.fill();for(let c=0;c<5;c++)i.rotate(St/5),i.fillStyle="#f0e9d6",i.beginPath(),i.ellipse(0,-o*.54,o*.4,o*.58,0,0,St),i.fill();i.fillStyle="#deb442",i.beginPath(),i.arc(0,0,o*.26,0,St),i.fill(),i.restore()}},512)}function Vo(i,t,e,n=24,r=s=>s/(t.length-1)){let s=[],a=[],o=[];t.forEach(([l,h,u,m=0,p=0],_)=>{for(let d=0;d<=n;d++){let v=d/n*St;if(s.push(m+h*Math.sin(v),l,p+u*Math.cos(v)),a.push(d/n,r(_)),_&&d){let f=_*(n+1)+d;o.push(f-n-2,f-n-1,f,f-n-2,f,f-1)}}});let c=new $t;return c.setIndex(o),c.setAttribute("position",new xt(s,3)),c.setAttribute("uv",new xt(a,2)),c.computeVertexNormals(),_e(i,c,e)}function Ae(i,t=.07){i.material=i.material.clone();let e=i.geometry,n=e.attributes.position,r=[];for(let s=0;s<n.count;s++){let a=n.getX(s),o=n.getY(s),c=n.getZ(s),l=.5+.35*Math.sin(a*113+o*71+c*53)+.15*Math.cos(a*23-o*47+c*89),h=1-t*l;r.push(h,h,h)}e.setAttribute("color",new xt(r,3)),i.material.vertexColors=!0}function Ie(i,t={}){let e=new an;e.name=i;let n=ue(e,"motion"),r={};function s(o,c=n,l=0,h=0,u=0){return r[o]=ue(c,o,l,h,u)}function a(o,c){let l=[],h=new Set,u=new Set,m=new Set,p=0;n.traverse(T=>{if(T.isGroup&&l.push([T,T.position.clone(),T.quaternion.clone(),T.scale.clone()]),!!T.isMesh){h.add(T.geometry),p+=(T.geometry.index?.count??T.geometry.attributes.position.count)/3;for(let D of[].concat(T.material)){u.add(D);for(let B of Object.values(D))B?.isTexture&&m.add(B)}}});let _=0,d=null,v=null,f=!1,g=0,y={root:e,parts:r,triangles:p,idleEnabled:t.idle!==!1,update(T){if(!(f||!Number.isFinite(T)||T<0)){y.idleEnabled&&(_+=T),d!==null&&(d+=T,d>=o&&(d=null,v?.(),v=null));for(let[D,B,b,I]of l)D.position.copy(B),D.quaternion.copy(b),D.scale.copy(I);c(y.idleEnabled?_:0,d===null?0:d/o,d!==null),n.position.y+=g}},playGag(){if(f)return Promise.resolve();v?.(),d=0;let T=new Promise(D=>{v=D});return y.update(0),T},dispose(){f=!0,v?.(),v=null,e.removeFromParent();for(let T of[...h,...u,...m])T.dispose()}};e.userData.sculptRuntime={parts:Object.keys(r),front:"+Z",metersPerUnit:1},y.update(0),e.updateMatrixWorld(!0);let E=new F,M=1/0;return e.traverseVisible(T=>{if(!T.isMesh)return;let D=T.geometry.attributes.position;for(let B=0;B<D.count;B++)M=Math.min(M,E.fromBufferAttribute(D,B).applyMatrix4(T.matrixWorld).y)}),g=Number.isFinite(M)?-M:0,console.info(i,p,"triangles"),y.update(0),y}return{root:e,stage:n,parts:r,part:s,finish:a}}function Od(i={}){let{stage:t,parts:e,part:n,finish:r}=Ie("mompe",i),s=i.proportions!=="metric",a=Fd();a.wrapT=a.wrapS=ln,a.repeat.set(1.45,1.45);let o=yt(wt("#ffffff",{map:a,side:ne,flatShading:!1}),"textile",{normalScale:.35}),c=yt(wt("#b83e64",{side:ne,flatShading:!1}),"textile",{normalScale:.42}),l=yt("#9a7751","timber",{normalScale:.65}),h=yt("#c49f72","timber",{normalScale:.4}),u=yt("#b39a6d","canvas",{normalScale:.55}),m=yt("#9f937d","stone",{flatShading:!0,normalScale:.65}),p=wt("#7e894c",{roughness:.82});for(let[b,I]of[["L",-.64],["R",.64]]){let w=n("post"+b,t,I),C=pt(w,.072,.088,1.6,l,0,.8,0,16);C.rotation.z=I*.045,Ae(C,.14);for(let[L,z,O]of[[.68,1,.018],[1.06,-1,.016]])qt(w,O*2.1,O*1.8,O*2,"#7b5d40",z*.075,L,.012,10,6);let S=-I*.045*.72;for(let L=0;L<3;L++){let z=_e(w,new Hn(.082,.014,10,24),u,S,1.46+L*.024,0);z.rotation.x=Math.PI/2+(L-1)*.04}let P=Math.sign(I);oe(w,[[S+P*.065,1.48,.042],[S+P*.09,1.43,.056],[S+P*.104,1.35,.04]],.0095,u,10,7),oe(w,[[S+P*.055,1.46,.052],[S+P*.075,1.4,.066],[S+P*.084,1.33,.058]],.008,u,10,7);for(let L=0;L<6;L++){let z=L*St/6+(I<0?.2:.8),O=.092+L%2*.024,et=qt(w,.078+L%3*.02,.048+L%2*.016,.07,m,O*Math.cos(z),.024,O*Math.sin(z),7,4);et.rotation.y=z}for(let L=0;L<7;L++){let z=L*.85+(I<0?0:1.2),O=.074*Math.cos(z),et=.074*Math.sin(z);It(w,[O,.01,et],[O*1.45,.085+L%3*.026,et*1.45],.008,p,5,.001)}}let _=n("line",t,0,1.51);oe(_,[[-.67,0,0],[-.33,-.132,0],[0,-.172,0],[.33,-.132,0],[.67,0,0]],.011,u,32,10);for(let b of[-.42,.4]){let I=-.172*(1-(b/.67)**2);It(_,[b,I,0],[b-.014,I-.028,.006],.0024,u,4,6e-4),It(_,[b,I,0],[b+.016,I-.024,-.005],.0024,u,4,6e-4)}let d=n("pants",t,s?.295:.22,1.365),v=ue(d,"waist",-.22);d.scale.set(s?1.34:1,s?1.36:1,1),e.pants.waist=v;let f=Vo(v,[[-.052,.25,.086],[-.038,.258,.092],[-.022,.254,.088],[-.006,.26,.091],[.004,.248,.084]],c,40),g=yt(wt("#e3a7b9",{side:ne}),"textile",{normalScale:.25});Vo(v,[[-.048,.23,.076],[-.002,.236,.078]],g,32);let y=f.geometry.attributes.position;for(let b=0;b<y.count;b++){let I=Math.atan2(y.getX(b)/.248,y.getZ(b)/.09),w=1+.042*Math.cos(I*24)+.012*Math.sin(I*9);y.setXYZ(b,y.getX(b)*w,y.getY(b)+.004*Math.sin(I*12),y.getZ(b)*w)}f.geometry.computeVertexNormals();let E=[],M=[],T=.89,D=6,B=28;for(let[b,I]of[["L",-1],["R",1]]){let P=function(L,z){let O=nn((L-.14)/.42),et=nn((L-.78)/.22),K=Math.sin(Math.PI*Math.pow(L,.92)),J=.118+.014*K-.044*et,tt=.114+.042*O+.014*Math.sin(L*2.4),H=Math.sin(z),V=Math.cos(z),j=Math.cos(7*z+2*L+I*.6),Y=(.018*(1-nn(L/.3))+.018*et+.01)*j+.006*Math.cos(4*z-5*L),it=I>0?.248*(H+.86)/1.86-.015:.248*(H-.86)/1.86+.015,ct=I*tt+H*(J+Y),A=it*(1-O)+ct*O,R=V*(.088+.026*K+Y*(.5+.5*O))*(1-.36*et),G=.008*Math.sin(6*z+L*7+I)*Math.sin(Math.PI*L);return[A,-.044-T*L+G,R]},w=[],C=[],S=v;for(let L=0;L<D;L++){let z=I*.138,O=ue(S,"leg"+b+L,L?0:z,L?-T/D:-.044,0),et=[],K=[],J=[];for(let V=0;V<4;V++){let j=(L+V/3)/D;for(let Y=0;Y<=B;Y++){let it=Math.PI+Y*St/B,[ct,A,R]=P(j,it);if(et.push(ct-z,A+.044+L*T/D,R),K.push(.5+ct/.52+.035*Math.sin(2*it),1+A/.56),V&&Y){let G=V*(B+1)+Y;J.push(G-B-2,G,G-B-1,G-B-2,G-1,G)}}}let tt=new $t;tt.setIndex(J),tt.setAttribute("position",new xt(et,3)),tt.setAttribute("uv",new xt(K,2)),tt.computeVertexNormals();let H=_e(O,tt,o);if(C.push(H),H.frustumCulled=!1,L===D-1){let V=Vo(O,[[0,.064,.052],[-.016,.069,.056],[-.034,.065,.052]],c,24);V.position.set(I*.018,-T/D+.018,0);let j=V.geometry.attributes.position;for(let it=0;it<j.count;it++){let ct=Math.atan2(j.getX(it),j.getZ(it)),A=1+.055*Math.cos(ct*18);j.setXYZ(it,j.getX(it)*A,j.getY(it),j.getZ(it)*A)}V.geometry.computeVertexNormals();let Y=pt(O,.06,.056,.03,g,I*.018,-T/D+.002,0,20);Y.scale.z=.78}w.push(O),S=O}d["leg"+b]=w,E.push(w),M.push(C)}for(let[b,I]of[["L",-.235],["R",.235]]){let w=n("pin"+b,t,I*(s?1.02:.86),1.395,.012);for(let S of[-.009,.009]){let P=Et(w,.03,.122,.016,.003,h,0,.025,S,2);P.rotation.x=S*7.5,Se(w,.026,.016,.004,"#8f6e49",0,-.016,S*.45)}let C=pt(w,.012,.012,.036,"#7a7368",0,.026,.002,14);C.rotation.z=Math.PI/2;for(let S of[-.017,.017])ve(w,.012,.0025,"#635d53",S,.026,.002,16,6).rotation.y=Math.PI/2,oe(w,[[S,.034,.008],[S,.016,.014],[S,-.002,.01]],.0022,"#635d53",8,5)}return r(2.5,(b,I)=>{let w=Jt(I,.09,.79),C=Jt(I,.26,.85);_.scale.y=1+.03*Pt(b,.58)+.14*w,d.rotation.z=-.65*C+.014*Pt(b,.55),v.scale.set(1+.18*w,1-.05*w,1+.38*w),E.forEach((P,L)=>P.forEach((z,O)=>{z.rotation.x=(O?.02:.048)*Pt(b-O*.12+L*.7,.57)+(O?.14:1.48)*w+.22*w*Pt(I*2.5-O*.09,4),z.rotation.z=(L?1:-1)*.022*Pt(b-O*.1,.6)}));let S=new F;M.forEach((P,L)=>{for(let z=0;z<P.length-1;z++){let O=P[z].geometry.attributes.position,et=P[z+1].geometry.attributes.position,K=E[L][z+1];K.updateMatrix();for(let J=0;J<=B;J++)S.fromBufferAttribute(et,J).applyMatrix4(K.matrix),O.setXYZ(3*(B+1)+J,S.x,S.y,S.z);O.needsUpdate=!0,P[z].geometry.computeVertexNormals()}}),e.pinL.position.y+=.39*C,e.pinL.position.x-=.16*C,e.pinL.rotation.z=2*Math.PI*nn((I-.25)/.56)})}function Bd(i={}){let{stage:t,parts:e,part:n,finish:r}=Ie("walker-cart",i),s=n("body",t,0,.155),a=yt("#a9a8a0","zinc",{metalness:.46,normalScale:.3}),o=yt("#8f8e86","iron",{metalness:.5,normalScale:.35}),c=yt("#433f3a","rubber",{normalScale:.4}),l=yt("#855e42","rubber",{normalScale:.35}),h=yt("#ad905e","zinc",{metalness:.65,normalScale:.25});function u(H,V,j,Y,it,ct,A,R){let G=Math.min(.028,j*.42),k=new un,x=V/2-G,N=Y/2-G;k.moveTo(-x+G,-N),k.lineTo(x-G,-N),k.quadraticCurveTo(x,-N,x,-N+G),k.lineTo(x,N-G),k.quadraticCurveTo(x,N,x-G,N),k.lineTo(-x+G,N),k.quadraticCurveTo(-x,N,-x,N-G),k.lineTo(-x,-N+G),k.quadraticCurveTo(-x,-N,-x+G,-N);let X=new xn(k,{depth:Math.max(.004,j-2*G),bevelEnabled:!0,bevelSize:G,bevelThickness:G,bevelSegments:4,curveSegments:6});X.rotateX(-Math.PI/2),X.translate(0,-j/2+G,0),X.computeVertexNormals();let W=X.attributes.uv,Q=X.attributes.position;for(let Z=0;Z<Q.count;Z++)W.setXY(Z,Q.getX(Z)/V+.5+.08*Q.getY(Z)/j,.5+Q.getZ(Z)/Y);let nt=new se(X,R);return nt.position.set(it,ct,A),nt.name=H.name+"-upholstery",nt.castShadow=nt.receiveShadow=!0,H.add(nt),nt}let m=Pe((H,V)=>{H.fillStyle="#34426b",H.fillRect(0,0,V,V);let j=V/256;for(let[Y,it,ct,A]of[[60,82,34,.18],[180,162,36,1.05],[220,44,24,.75],[46,214,28,1.45]]){H.save(),H.translate(Y*j,it*j),H.rotate(A);let R=ct*j;H.strokeStyle="#7a8656",H.lineWidth=3.2*j,H.beginPath(),H.moveTo(0,0),H.quadraticCurveTo(R*.65,R*.65,R*1.15,R*1.05),H.stroke(),H.fillStyle="#7c8856",H.beginPath(),H.ellipse(R*.92,R*.74,10*j,24*j,-.75,0,St),H.fill(),H.beginPath(),H.ellipse(R*.45,R*1.04,9*j,20*j,.35,0,St),H.fill(),H.fillStyle="#cfc1a0";for(let G=0;G<5;G++)H.rotate(St/5),H.beginPath(),H.ellipse(0,-R*.5,R*.42,R*.48,0,0,St),H.fill();H.fillStyle="#8d8063",H.beginPath(),H.arc(0,0,6.2*j,0,St),H.fill(),H.restore()}},512),p=yt(wt("#ffffff",{map:m}),"canvas",{normalScale:.42}),_=yt("#2b334f","canvas",{normalScale:.35});for(let H of[-.188,.206])Et(s,.472,.258,.018,.006,p,0,.167,H,2);for(let H of[-.228,.228])Et(s,.018,.258,.396,.006,p,H,.167,.009,2);Se(s,.462,.018,.402,_,0,.042,.009),Se(s,.438,.01,.378,"#3a415b",0,.052,.009);let d=n("basketContents",s,0,.058,.009),v=yt("#8da356","cabbage",{normalScale:.55});qt(d,.18,.13,.15,v,-.09,.075,-.06,14,10);let f=pt(d,.04,.034,.18,"#ece5ce",.08,.055,-.08,16);f.rotation.z=1.18,f.rotation.y=.3;let g=pt(d,.04,.028,.045,"#7da350",.015,.082,-.06,14);g.rotation.z=1.18,g.rotation.y=.3,Et(d,.16,.09,.13,.01,yt("#b99768","canvas",{normalScale:.6}),.09,.05,.07,2),Et(d,.15,.055,.12,.014,yt("#8f4a53","textile",{normalScale:.5}),-.08,.035,.09,2);let y=new fe({color:"#c43928",roughness:.28,clearcoat:.55}),E=new fe({color:"#df6d26",roughness:.32,clearcoat:.45});qt(d,.075,.072,.075,y,-.08,.09,.09,12,8),qt(d,.072,.07,.072,y,-.01,.085,.11,12,8),qt(d,.068,.056,.068,E,.07,.105,.06,12,8);for(let H of[-.24,.24]){let V=Et(s,.018,.142,.235,.007,p,H,.146,.015,2);V.rotation.z=Math.sign(H)*.05,oe(s,[[H,.215,-.105],[H+.006*Math.sign(H),.211,0],[H,.215,.135]],.006,p,10,6)}let M=n("lid",s,0,.304,-.194);u(M,.496,.062,.436,0,0,.212,p),Et(M,.44,.012,.38,.003,_,0,-.027,.212,1),It(M,[-.2,-.028,.025],[.2,-.028,.025],.009,o,10),Et(M,.046,.078,.016,.004,l,0,-.022,.432,2),pt(M,.01,.01,.01,h,0,-.038,.441,14).rotation.x=Math.PI/2;for(let H of[-.248,.248])It(s,[H,0,.218],[H,.592,-.198],.0145,a,12),It(s,[H,0,-.22],[H,.246,.174],.0135,a,12),Et(s,.028,.028,.028,.004,o,H,.244,.172,2),It(s,[H,.018,-.252],[H,.018,.244],.0145,a,12),Et(s,.034,.034,.034,.005,o,H,.018,.22,2),Et(s,.032,.032,.032,.005,o,H,.018,-.216,2);for(let H of[-.21,.228])It(s,[-.248,.034,H],[.248,.034,H],.0145,a,12);let T=n("handle",s);oe(T,[[-.248,.018,-.216],[-.242,.31,-.135],[-.236,.645,-.238],[-.19,.69,-.245],[0,.69,-.245],[.19,.69,-.245],[.236,.645,-.238],[.242,.31,-.135],[.248,.018,-.216]],.0165,a,44,12);for(let H of[-.108,.108])It(T,[H-.088,.69,-.245],[H+.088,.69,-.245],.025,c,16),ve(T,.025,.003,c,H-.086,.69,-.245,16,8).rotation.y=Math.PI/2,ve(T,.025,.003,c,H+.086,.69,-.245,16,8).rotation.y=Math.PI/2;let D=u(T,.416,.172,.05,0,.498,-.174,p);D.rotation.x=-.16;for(let H of[-.222,.222]){Et(T,.038,.092,.048,.006,o,H,.492,-.186,2);let V=pt(T,.012,.012,.014,o,H*1.08,.492,-.186,8);V.rotation.z=Math.PI/2}let B=yt("#79786f","textile");for(let H of[-1,1])oe(s,[[H*.232,.043,.202],[H*.236,.102,.208],[H*.236,.268,.208],[H*.228,.292,.203]],.004,B,10,6);let b=[];for(let[H,V,j,Y]of[["FL",-.244,.224,!0],["FR",.244,.224,!0],["BL",-.248,-.214,!1],["BR",.248,-.214,!1]]){let it=Y?.072:.09,ct=n("wheel"+H,t,V,it,j),A=ue(ct,"spin");if(ct.spin=A,Y){pt(ct,.026,.026,.022,o,0,.095,-.018,16);for(let x of[-1,1])It(ct,[x*.028,0,0],[x*.024,.086,-.018],.0095,a,8);Et(ct,.064,.015,.034,.004,a,0,.085,-.018,2)}else for(let x of[-1,1])It(ct,[x*.027,0,0],[x*.023,.082,0],.0095,a,8);let R=pt(A,it,it,Y?.044:.05,c,0,0,0,28);R.rotation.z=Math.PI/2;let G=pt(A,it*.56,it*.56,Y?.048:.054,"#635f56",0,0,0,20);G.rotation.z=Math.PI/2,pt(A,.019,.019,Y?.056:.062,h,0,0,0,14).rotation.z=Math.PI/2;let k=Y?4:5;for(let x=0;x<k;x++){let N=x*St/k;for(let X of[-1,1])It(A,[X*.025,0,0],[X*.025,it*.56*Math.cos(N),it*.56*Math.sin(N)],.0058,"#7f796d",6)}b.push(ct)}let I=n("bundle",M,0,.03,.215),w=Pe((H,V)=>{H.fillStyle="#ceb993",H.fillRect(0,0,V,V);for(let j=0;j<6;j++){let Y=(j+.5)*V/6,it=H.createLinearGradient(Y-V/14,0,Y+V/14,0);it.addColorStop(0,"rgba(82,94,52,0)"),it.addColorStop(.5,"rgba(82,94,52,.72)"),it.addColorStop(1,"rgba(82,94,52,0)"),H.fillStyle=it,H.fillRect(Y-V/14,0,V/7,V)}H.fillStyle="rgba(155,134,98,.18)";for(let j=0;j<V;j+=4)H.fillRect(0,j,V,1.3)},512);w.center.set(.5,.5),w.rotation=.36;let C=yt(wt("#ffffff",{map:w}),"canvas",{normalScale:.35}),S=qt(I,.365,.156,.278,C,0,.068,0,32,16),P=S.geometry.attributes.position;for(let H=0;H<P.count;H++){let V=P.getX(H),j=P.getY(H),Y=P.getZ(H),it=Math.atan2(Y,V),A=1+(.1*Math.cos(7*it+j*2.8)+.045*Math.sin(11*it))*(.42+.58*j);P.setXYZ(H,V*A,j*(1-.08*Math.max(0,j)),Y*A)}S.geometry.computeVertexNormals();let L=qt(I,.076,.052,.068,C,0,.145,.004,16,10);L.rotation.y=.22;for(let H of[-1,1]){let V=qt(I,.158,.024,.092,C,H*.072,.146,-.01,18,10);V.rotation.z=H*.16,V.rotation.y=-H*.34,V.rotation.x=-.08,oe(I,[[H*.018,.142,.016],[H*.062,.122,.052],[H*.104,.088,.076]],.008,C,10,6)}let z=e.onions=[],O=wt("#f3efd8",{roughness:.58}),et=wt("#e8e7c5",{roughness:.55}),K=wt("#8fb053",{roughness:.5}),J=wt("#486830",{roughness:.48}),tt=wt("#d8ceb0",{roughness:.75});for(let H=0;H<3;H++){let V=ue(I,"onion"+H,.018,.078,.026-H*.024),j=[-.045,-.022,0],Y=qt(V,.03,.024,.024,O,j[0],j[1],j[2],12,8);Y.rotation.z=.45;for(let A=0;A<7;A++){let R=A*St/7,G=.0075;oe(V,[[j[0]-.008,j[1]-.004,j[2]],[j[0]-.026,j[1]-.012+.006*Math.sin(R),j[2]+G*Math.cos(R)],[j[0]-.044,j[1]-.022+.008*Math.cos(R),j[2]+G*1.3*Math.sin(R)]],.0014,tt,6,5)}let it=[.065,.034,-.005],ct=[.105,.054,-.008];It(V,j,it,.0105,et,12,.0115),It(V,it,ct,.01,K,12,.0105);for(let A=0;A<3;A++){let R=(A-1)*.012,G=(A-1)*.013,k=[.225+H*.012+A*.008,.105+H*.018+R,-.018+G];It(V,ct,k,.0095,J,10,.004),qt(V,.005,.006,.006,"#2d421d",k[0],k[1],k[2],6,4)}z.push(V)}return r(2,(H,V)=>{let j=nn((V-.09)/.32)*(1-nn((V-.56)/.42)),Y=Math.abs(Pt(V,4))*Jt(V,.09,.94);t.position.z=j-.035*Jt(V,0,.1),s.position.y+=.048*Y,s.rotation.z=.008*Pt(H,.7)+.045*Y,M.rotation.x=-.36*Y,I.position.y+=.042*Y,d.position.y=.018*Y,d.rotation.z=.04*Y,b.forEach((it,ct)=>{ct<2&&(it.rotation.y=.037*Pt(H+ct*.12,1.3)+.18*Y),it.spin.rotation.x=j/.071}),z.forEach((it,ct)=>{let A=Jt(V,.23+ct*.036,.69+ct*.032);it.position.y+=.24*A,it.position.x+=.055*A,it.rotation.z=.026*Pt(H+ct*.2,.8)+.48*A})})}function ph(i,t=1){let n=document.createElement("canvas");n.width=n.height=512;let r=n.getContext("2d"),s=r.createImageData(512,512),a=s.data,o=h=>Math.max(0,Math.min(1,h));for(let h=0;h<512;h++)for(let u=0;u<512;u++){let m=h/511,p=u/511*2-1,_=Math.sin(m*18+p*5+i)*.5+.5,d=o(1-Math.abs(p)/(.66-.36*m)),v=o((m-.16)*1.5)*o(Math.abs(p)*1.35+.24*_-.36)*1.45,f=o((m-.35)*2)*(1-d*.62),g=245-10*f+5*d,y=234-14*f*t+8*d,E=182-72*f*t+30*d,M=156+32*_,T=24+16*_,D=10,B=Math.min(.9,v*(.95-.25*t)),b=1-.15*Math.pow(Math.sin(p*15+m*10+i)*.5+.5,4),I=4*(h*512+u);a[I]=Math.min(255,(g*(1-B)+M*B)*b),a[I+1]=Math.min(255,(y*(1-B)+T*B)*b),a[I+2]=Math.min(255,(E*(1-B)+D*B)*b),a[I+3]=255}r.putImageData(s,0,0);let c=new Rn(n);c.colorSpace=we;let l=yt(new tn({map:c,side:ne,flatShading:!1}),"cabbage",{clearcoat:.55,clearcoatRoughness:.22,normalScale:.52});return c.dispose(),l}function zd(i={}){let{stage:t,parts:e,part:n,finish:r}=Ie("kimchi",i),s=n("core",t,0,.076),a=e.leaves=[];i.proportions!=="metric"&&s.scale.set(1,1.03,1.02);let o=wt("#efe3bd",{roughness:.4}),c=wt("#f5e59c",{roughness:.34,side:ne}),l=new fe({color:"#a61b0a",roughness:.17,clearcoat:.86,clearcoatRoughness:.14}),h=new fe({color:"#eab082",roughness:.28,clearcoat:.55}),u=new fe({color:"#43642a",roughness:.34,clearcoat:.42}),m=wt("#f2e6c8",{roughness:.45}),p=wt("#e6cfa0",{roughness:.5}),_=ue(s,"innerCore",.015,0,0),d=pt(_,.011,.034,.16,o,.085,0,0,18);d.rotation.z=-Math.PI/2,qt(_,.135,.046,.048,c,.125,0,0,18,10),qt(s,.052,.056,.058,"#dfd0ac",.027,0,0,18,10);let v=qt(s,.012,.049,.051,"#cbb58b",.007,0,0,18,8);v.rotation.x=.18;let f=Pe((C,S)=>{let P=S/256;C.fillStyle="#cba66f",C.fillRect(0,0,S,S);for(let L=0;L<10;L++){C.beginPath();for(let z=0;z<=80;z++){let O=z*St/80,et=S*(.1+L*.038+.014*Math.sin(5*O+L)+.008*Math.sin(11*O)),K=S*.5+et*Math.cos(O),J=S*.5+et*Math.sin(O);z?C.lineTo(K,J):C.moveTo(K,J)}C.strokeStyle=L%3?"rgba(155,104,54,.48)":"rgba(242,218,168,.84)",C.lineWidth=(1.8+L%3)*P,C.stroke()}for(let L=0;L<2400;L++){let z=L*197%2411/2411*S,O=(L*603+L*L*19)%2411/2411*S;C.fillStyle=L%4?"rgba(242,214,158,.45)":"rgba(128,84,38,.42)",C.fillRect(z,O,1.5*P,2*P)}},512),g=_e(s,new Ar(1,24),wt("#ffffff",{map:f}),.0012,0,0);g.rotation.y=-Math.PI/2,g.scale.set(.025,.024,1);let y=ph(1,1.15),E=[ph(3,.95),ph(9,.85)],M=[Go(7),Go(11),Go(15)];function T(C,S,P,L,z,O,et,K,J=0){for(let tt=0;tt<S;tt++){let A=function(x,N){let W=(.026+.046*(Math.sin(x*Math.PI*.8)+.1*Math.pow(x,2)))*L*(1-J*Math.pow(x,3)),Q=V+N*(.54+.44*Math.sin(x*2.1))+.2*Math.sin(x*3+tt)*x,nt=L<.9?.55:1,Z=((.0014+.0075*x*x)*Math.sin(x*22+tt*1.3+N*4)*Math.pow(Math.abs(N),1.3)+.0018*Math.sin(N*9+x*14+tt))*nt;return[j*x-.01*Math.pow(Math.abs(N),2)+.006*Math.cos(N*6+tt)*x*x,(W+Z)*Math.cos(Q)+.003*Math.sin(x*5+tt),(W+Z)*Math.sin(Q)]},H=ue(s,C+tt,.015,0,0);K.push(H);let V=tt*St/S+z,j=P+.014*Math.sin(tt*7.3),Y=[],it=[],ct=[],R=16,G=8;for(let x=0;x<=R;x++)for(let N=0;N<=G;N++){let X=x/R,W=(N-G/2)/(G/2);if(Y.push(...A(X,W)),ct.push(N/G,1-X),x&&N){let Q=x*(G+1)+N;it.push(Q-G-2,Q-G-1,Q,Q-G-2,Q,Q-1)}}let k=new $t;k.setAttribute("uv",new xt(ct,2)),k.setIndex(it),k.setAttribute("position",new xt(Y,3)),k.computeVertexNormals(),_e(H,k,O[tt%O.length]);for(let x=0;x<et;x++){let N=.26+x/Math.max(1,et)*.56,X=(x%2?1:-1)*(.12+x%3*.17),W=A(N,X),Q=A(Math.min(.95,N+.13),X*.72),nt=qt(H,.048,.011,.024,l,(W[0]+Q[0])*.5,W[1]*.89,W[2]*.89,7,5);if(nt.rotation.x=V,x%2===0){let Z=Q[0]-W[0],ht=(Q[1]-W[1])*.9,at=(Q[2]-W[2])*.9,ut=Et(H,Math.hypot(Z,ht,at),.005,.006,.001,h,(W[0]+Q[0])*.5,W[1]*.9,W[2]*.9,1);ut.rotation.z=Math.atan2(ht,Z),ut.rotation.y=-Math.atan2(at,Z)}else It(H,[W[0],W[1]*.89,W[2]*.89],[W[0]+.022,W[1]*.89,W[2]*.89],.0034,u,6),qt(H,.0048,.0036,.0045,m,W[0]+.009,W[1]*.88,W[2]*.88,5,3);qt(H,.0028,.0018,.0026,p,Q[0],Q[1]*.89,Q[2]*.89,4,3)}}}let D=e.budLeaves=[];T("budLeaf",5,.175,.34,.4,[y],1,D,.25);let B=e.heartLeaves=[];T("heartLeaf",7,.238,.56,.24,E,2,B,.12);let b=e.midLeaves=[];T("midLeaf",9,.278,.74,.18,E,4,b,.06),T("leaf",10,.314,1.07,0,M,4,a,0);let I=n("seasoningBits",s);for(let C=0;C<24;C++){let S=C*2.38,P=.22+.64*(C*13%23)/23,L=.028+.045*Math.sin(P*Math.PI*.86)-.01*P*P,z=L*Math.cos(S),O=L*Math.sin(S);if(C%4===0)It(I,[P*.31+.016,z,O],[P*.31+.038,z+.004,O+.005],.0034,u,6);else if(C%4===2){let et=Et(I,.034,.0055,.0065,.0012,h,P*.31+.026,z*1.01,O*1.01,1);et.rotation.y=-S*.25,et.rotation.z=.15*Math.cos(S)}else qt(I,.0065,.0045,.0055,l,P*.31+.02,z*1.02,O*1.02,6,4)}for(let C=0;C<5;C++){let S=.09+C*.042,P=(C%2?1:-1)*(.02+C%2*.012);qt(I,.022,.0025,.018,l,S,-.071,P,10,4)}let w=Array.from({length:14},(C,S)=>{let P=ue(I,"flake"+S);return qt(P,.0085,.0045,.007,l,0,0,0,7,4),P});return r(1.6,(C,S,P)=>{let L=Jt(S,0,.28),z=Jt(S,.16,.76),O=S>.48?Math.exp(-5.5*(S-.48))*Math.sin(24*(S-.48)):0;t.rotation.y=-.58*L+1.82*z+.2*O;let K=.56*Math.max(0,Jt(S,.18,.68)+.12*Math.max(0,O)),J=.36*Math.max(0,Jt(S,.21,.71)+.09*Math.max(0,O)),tt=.18*Math.max(0,Jt(S,.24,.73)+.05*Math.max(0,O)),H=.07*Math.max(0,Jt(S,.26,.75));s.position.y=.082+.27*K,a.forEach((V,j)=>{let Y=j*St/10,it=.016*Pt(C+j*.12,1)+K;V.rotation.z=it*Math.cos(Y),V.rotation.y=-it*Math.sin(Y)}),b.forEach((V,j)=>{let Y=j*St/9+.18,it=.011*Pt(C+j*.14,1)+J;V.rotation.z=it*Math.cos(Y),V.rotation.y=-it*Math.sin(Y)}),B.forEach((V,j)=>{let Y=j*St/7+.24,it=.006*Pt(C+j*.16,1)+tt;V.rotation.z=it*Math.cos(Y),V.rotation.y=-it*Math.sin(Y)}),D.forEach((V,j)=>{let Y=j*St/5+.4,it=.003*Pt(C+j*.18,1)+H;V.rotation.z=it*Math.cos(Y),V.rotation.y=-it*Math.sin(Y)}),w.forEach((V,j)=>{let Y=(S-.32-j%7*.018)/.55;if(V.visible=P&&Y>0&&Y<1,V.visible){let it=.16+j%4*.055,ct=.24+j%3*.06,A=(j-6.5)*.032,R=.04+ct*Y-.46*Y*Y,G=-s.position.y+.004,k=R<=G;V.position.set(.2+it*Y,Math.max(G,R),A*Y),k?V.scale.set(1.35,.32,1.35):V.scale.setScalar(1-.35*Y)}})})}function kd(i={}){let{stage:t,part:e,finish:n}=Ie("tiller",i),r=yt("#4d7344","enamel",{metalness:.36,normalScale:.35}),s=yt("#7d7768","iron",{metalness:.55,normalScale:.42}),a=yt("#685942","rubber",{normalScale:.36}),o=yt("#433c32","rubber",{normalScale:.34}),c=yt("#8f6142","iron",{metalness:.3,normalScale:.45}),l=i.proportions!=="metric",h=e("chassis",t,0,l?.345:.325);Ae(Et(h,.35,.13,.7,.014,r,0,.055,.28,2),.14);let u=qt(h,.37,.32,.48,"#5f6b4a",0,.04,.07,16,8);It(h,[-.36,0,0],[.36,0,0],.058,s,16);for(let b of[-.15,.15])It(h,[b,-.005,.58],[b,.01,.72],.017,s,10);oe(h,[[-.15,.006,.705],[-.12,-.052,.725],[.12,-.052,.725],[.15,.006,.705]],.016,s,12,8);let m=e("engine",h,0,l?.28:.19,l?.46:.6);l&&m.scale.set(1.22,1.25,1.12),Ae(Et(m,.34,.27,.41,.015,o,0,.075,.02,2),.12);for(let b=0;b<6;b++)Et(m,.36,.014,.39,.004,s,0,-.024+b*.036,.01,1);let p=Et(m,.4,.145,.44,.032,r,0,.272,.012,3);Ae(p,.12),pt(m,.056,.064,.026,s,0,.356,.05,8),Et(m,.22,.085,.17,.014,s,0,.296,-.12,2);let _=e("radiator",m,0,.12,.305);Ae(Et(_,.4,.375,.2,.016,r,0,0,0,3),.1),Et(_,.365,.325,.022,.005,s,0,-.006,.098,2),Se(_,.325,.285,.016,"#2b2822",0,-.006,.1),pt(_,.115,.115,.014,"#1c1a16",0,-.006,.104,20).rotation.x=Math.PI/2;for(let b=0;b<8;b++)Se(_,.01,.282,.01,s,(b-3.5)*.041,-.006,.112);for(let b=0;b<9;b++)Se(_,.32,.009,.008,"#7b7160",0,(b-4)*.032,.114);for(let b of[-.162,.162])for(let I of[-.148,.148])pt(_,.01,.01,.012,s,b,I,.11,6).rotation.x=Math.PI/2;let d=e("flywheel",m,.235,.068,.045);d.rotation.y=Math.PI/2,ve(d,.186,.028,s,0,0,0,32,10);for(let b=0;b<6;b++){let I=b*St/6;It(d,[0,0,0],[.172*Math.cos(I),.172*Math.sin(I),0],.018,s,8,.013)}pt(d,.06,.06,.074,c,0,0,0,16).rotation.x=Math.PI/2,pt(d,.028,.028,.092,s,0,0,0,6).rotation.x=Math.PI/2;let v=e("belt",h,l?.312:.265,l?.382:.265,0);l&&(v.scale.z=.82);let f=.075,g=.68,y=pt(v,.086,.086,.042,s,0,.024,f,24);y.rotation.z=Math.PI/2;let E=pt(v,.106,.108,.076,s,0,.026,f,20);E.rotation.z=Math.PI/2;for(let b of[-.012,.012])oe(v,[[b,.1,f],[b,.108,f+.09],[b,.118,g],[b,.086,g+.095],[b,0,g+.12],[b,-.096,g+.075],[b,-.108,g],[b,-.068,f],[b,-.042,f-.06],[b,.042,f-.072],[b,.1,f]],.01,o,36,8);let M=e("exhaust",m,.148,.18,-.185);oe(M,[[0,.02,.04],[0,.09,0],[0,.16,-.01]],.036,s,10,12),pt(M,.042,.046,.28,s,0,.2,-.01,18),pt(M,.046,.048,.1,c,0,.18,-.01,18),ve(M,.039,.005,s,0,.34,-.01,20,8).rotation.x=Math.PI/2,pt(M,.034,.034,.012,"#191714",0,.338,-.01,18),l&&(M.scale.y=1.24);let T=e("exhaustCap",M,0,.35,-.038);pt(T,.024,.062,.028,s,0,.018,.028,16),Et(T,.014,.012,.038,.002,s,0,-.002,.018,1);for(let b of[-1,1])It(T,[b*.022,-.01,.028],[b*.022,.012,.028],.005,s,6);let D=e("handlebars",h,0,.108,-.01);l&&D.scale.set(1.02,1.06,.82);for(let b of[-1,1]){let I=[[b*.12,0,0],[b*.18,.12,-.28],[b*.245,.35,-.72],[b*.281,.63,-1.16],[b*.293,.7,-1.33]];oe(D,I,.028,r,24,10),It(D,I.at(-1),[b*.298,.73,-1.43],.036,o,16);for(let C=0;C<4;C++)ve(D,.036,.004,o,b*(.294+C*.001),.708+C*.007,-1.35-C*.022,16,6).rotation.x=1.25;Et(D,.044,.044,.048,.006,s,b*.282,.63,-1.18,2),It(D,[b*.282,.618,-1.18],[b*.29,.57,-1.38],.012,s,8),oe(D,[[b*.282,.612,-1.18],[b*.25,.36,-.93],[b*.18,.16,-.45],[b*.13,.04,-.1]],.006,o,16,6);let w=Et(D,.058,.078,.6,.008,r,b*.176,.185,-.39,2);w.rotation.x=.46,w.rotation.y=-b*.12}if(It(D,[-.195,.225,-.46],[.195,.225,-.46],.015,r,10),It(D,[0,.077,-.21],[0,.36,-.34],.01,s,10),qt(D,.048,.048,.048,o,0,.36,-.34,14,8),l){let b=qt(h,.42,.33,.64,r,0,.26,-.04,18,10);b.rotation.x=-.27,It(h,[.08,.36,-.12],[.1,.65,-.3],.011,s,10),Et(h,.042,.054,.032,.008,"#b2553a",.1,.65,-.3,2)}for(let[b,I]of[["L",-1],["R",1]]){let w=e("wheel"+b,t,I*(l?.358:.342),l?.395:.3155);w.rotation.y=Math.PI/2,w.scale.set(l?1.38:1.12,l?1.38:1.12,l?1.14:1);let C=be(w,[[.142,-.072],[.176,-.095],[.25,-.092],[.274,-.066],[.278,.066],[.25,.092],[.176,.095],[.142,.072]],o,32);C.rotation.x=Math.PI/2,pt(w,.154,.154,.044,r,0,0,0,28).rotation.x=Math.PI/2,ve(w,.164,.022,r,0,0,I*.014,28,8),pt(w,.074,.084,.114,r,0,0,0,8).rotation.x=Math.PI/2;for(let S=0;S<6;S++){let P=S*St/6;pt(w,.013,.013,.026,s,.106*Math.cos(P),.106*Math.sin(P),I*.028,6).rotation.x=Math.PI/2}for(let S=0;S<16;S++){let P=S*St/16,L=S%2?1:-1,z=Et(w,.042,.016,.092,.005,a,.27*Math.sin(P),.27*Math.cos(P),L*.036,2);z.rotation.z=-P,z.rotateY(L*.48)}}let B=[];for(let b=0;b<6;b++){let I=ue(M,"puff"+b,0,.35),w=wt("#595347",{transparent:!0,depthWrite:!1});if(b<5){let C=ve(I,.059,.015,w,0,0,0,16,6);C.rotation.x=Math.PI/2}else for(let[C,S,P,L]of[[0,0,0,.13],[.06,.04,.02,.095],[-.05,.03,-.02,.09],[.01,-.03,.05,.085]])qt(I,L,L*.9,L,w,C,S,P,12,8);B.push([I,w])}return n(2.5,(b,I)=>{let w=Jt(I,.04,.84);t.position.y=.067*w*Math.abs(Pt(I,5)),h.rotation.x=.035*w*Pt(I,5),m.rotation.z=.008*Pt(b,9)+.042*w*Pt(I,13),D.rotation.x=.009*Pt(b,7)+.055*w*Pt(I,6),d.rotateZ(b*8+St*4*I),T.rotation.x=-.075*Math.abs(Pt(b,6))-1.22*Jt(I,.65,.9),B.forEach(([C,S],P)=>{let L=(I-[.08,.2,.32,.44,.56,.69][P])/(P===5?.29:.22);C.visible=L>0&&L<1,C.visible&&(C.position.y+=L*(P===5?.49:.31),C.position.x=L*L*.09,C.scale.setScalar(.45+L*(P===5?2.8:1.4)),S.opacity=.68*(1-L))})})}function Gd(i={}){let{stage:t,part:e,finish:n}=Ie("village-speaker",i),r=e("pole"),s=yt("#a09682","concrete",{normalScale:.55}),a=yt("#87643e","timber",{normalScale:.62}),o=yt("#a9a499","zinc",{metalness:.56,normalScale:.25}),c=yt("#8c5d3d","iron",{metalness:.35,normalScale:.5}),l=new fe({color:"#efe9d8",roughness:.22,clearcoat:.75,clearcoatRoughness:.15}),h=i.proportions!=="metric",u=h?.208:.132,m=h?.242:.164,p=2.08,_=I=>m+(u-m)*(I/p);Ae(be(r,[[.001,0],[m,0],[_(2.02),2.02],[u*.95,2.065],[u*.78,p],[.001,p]],s,24),.12),oe(r,[[.045,p-.02,-.01],[.055,p+.11,-.01],[0,p+.14,-.01],[-.055,p+.11,-.01],[-.045,p-.02,-.01]],.012,c,16,8);let d=Pe((I,w)=>{I.fillStyle="#e4af1f",I.fillRect(0,0,w,w),I.fillStyle="#35322b";let C=w/4;for(let S=-3;S<8;S++)I.beginPath(),I.moveTo(S*C,0),I.lineTo(S*C+C*.46,0),I.lineTo(S*C-w+C*.46,w),I.lineTo(S*C-w,w),I.fill()},512);d.wrapS=ln,d.wrapT=zn,pt(r,_(.73)+.005,_(.31)+.005,.42,yt(wt("#ffffff",{map:d}),"concrete",{normalScale:.65}),0,.52,0,28);for(let I of[.92,1.58,1.9]){let w=_(I)+.005;pt(r,w,w,.036,c,0,I,0,24);for(let C of[-.09,.09])pt(r,.015,.015,.018,c,C,I,w,6).rotation.x=Math.PI/2}let v=h?1.48:1.72,f=e("crossarm",r,0,v);Ae(Et(f,h?1.56:.92,.125,.165,.01,a,0,0,0,2),.15);for(let I of[-1,1]){It(f,[I*.08,-.34,0],[I*(h?.55:.36),-.034,0],.038,a,10),pt(f,.018,.018,.02,c,I*(h?.66:.38),0,.085,6).rotation.x=Math.PI/2;for(let w=0;w<2;w++)pt(f,.038-w*.005,.038-w*.005,.034,l,I*.27,.082+w*.034,0,20);pt(f,.02,.02,.022,l,I*.27,.13,0,16)}let g=_(1.08)+.014,y=e("sign",r,0,1.08,g);Et(y,.45,.24,.024,.005,c,0,0,0,2);let E=Pe((I,w)=>{I.fillStyle="#c5ae80",I.fillRect(0,0,w,w),I.strokeStyle="#7b5234",I.lineWidth=16,I.strokeRect(8,8,w-16,w-16),I.fillStyle="#2e2820",I.textAlign="center",I.textBaseline="middle",I.save(),I.scale(1,1.88),I.font='bold 104px "Malgun Gothic", "Apple SD Gothic Neo", sans-serif',I.fillText("\uB9C8\uC744\uBC29\uC1A1",w/2,w/3.7,w*.86),I.restore()},512);Se(y,.415,.21,.004,yt(wt("#ffffff",{map:E}),"enamel",{normalScale:.45}),0,0,.012);for(let I of[-.185,.185])for(let w of[-.085,.085])pt(y,.01,.01,.008,c,I,w,.015,6).rotation.x=Math.PI/2;Et(y,.22,.038,.018,.003,c,0,0,-.016,1);let M=[],T=[],D=[];for(let[I,w]of[["hornA",-1],["hornB",1]]){let C=w*(h?.575:.32),S=h?.132:.085,P=w<0?-.65:1.8,L=e(I,f,C,S,0);L.rotation.y=P,Et(L,.12,.016,.09,.003,c,0,h?-.07:-.022,0,2);for(let tt of[-.052,.052])It(L,[tt,h?-.065:-.018,0],[tt,.138,0],.011,c,8);It(L,[-.056,.138,0],[.056,.138,0],.01,c,8);let z=ue(L,"bell",0,.138);L.bell=z,M.push(z);let O=be(z,[[.034,-.105],[.064,-.082],[.06,.025],[.076,.098],[.12,.168],[.16,.216],[.166,.232],[.154,.234],[.108,.165],[.062,.092],[.034,.05]],o,28);O.material.side=ne,O.rotation.x=Math.PI/2;let et=pt(z,.034,.048,.138,o,0,0,.115,16);et.rotation.x=Math.PI/2,pt(z,.026,.042,.075,o,0,0,.12,14).rotation.x=Math.PI/2,ve(z,.046,.007,wt("#2c2924",{roughness:.85}),0,0,.045,20,8),pt(z,.03,.03,.025,wt("#3b3730",{roughness:.7}),0,0,.025,16).rotation.x=Math.PI/2,pt(z,.014,.017,.026,c,0,0,-.098,10).rotation.x=Math.PI/2;let J=-.11*(h?1.68:1.2);D.push([w,C+J*Math.sin(P),S+.138,J*Math.cos(P)]);for(let tt=0;tt<3;tt++){let H=ue(z,"soundRing"+tt),V=wt("#d9c27f",{transparent:!0,opacity:0,depthWrite:!1});ve(H,.159,.005,V,0,0,0,24,6),T.push([H,V,tt])}}let B=e("cables",f),b=(I,w,C=.01)=>{let S=_(v+I)+C;return[S*Math.sin(w),I,S*Math.cos(w)]};for(let[I,w,C,S]of D){let P=I*.27;I<0?oe(B,[[w,C,S],[w*.84,C-.08,S*.9],[P,.112,-.02],[P,.105,.048],[.1,.06,_(v+.06)+.018],b(-.06,.95,.016),b(-.24,1.22,.012),b(-.52,1.24,.012),b(-.78,1.24,.012)],.008,"#3a362f",32,8):oe(B,[[w,C,S],[w*.9,C-.08,S-.03],[P,.112,.01],[P,.105,.045],b(-.04,1.18,.015),b(-.24,1.32,.012),b(-.52,1.34,.012),b(-.78,1.34,.012)],.008,"#3a362f",28,8)}for(let I of[-.24,-.5,-.74]){let w=v+I,C=1.28,S=_(w)+.011,P=Et(r,.056,.022,.024,.003,c,S*Math.sin(C),w,S*Math.cos(C),1);P.rotation.y=C}return n(2,(I,w)=>{let C=Jt(w,.07,.86);r.rotation.z=.054*C*Pt(w,4),r.position.y=Math.abs(Math.sin(r.rotation.z))*m,f.rotation.z=.045*C*Pt(w,3),B.rotation.z=.006*Pt(I,.6),M.forEach((S,P)=>{let L=.004*Pt(I+P,8)+.4*C*Math.abs(Pt(w,3));S.scale.set((h?1.95:1.48)*(1+L),(h?1.84:1.48)*(1+L),(h?1.68:1.2)*(1-.28*L))}),T.forEach(([S,P,L])=>{let z=(w-.12-L*.17)/.45;S.visible=z>0&&z<1,S.visible&&(S.position.z=.22+z*.5,S.scale.setScalar(1+z*1.55),P.opacity=.66*(1-z))})})}function Vd(i={}){let{stage:t,part:e,finish:n}=Ie("jangdok",i),r=i.proportions!=="metric",s=e("platform");r&&s.scale.set(.95,1.25,1.02);let a=["#847560","#92836c","#786b56","#9b8c74"].map(f=>yt(f,"stone",{flatShading:!0,normalScale:.95})),o=yt("#737e41","concrete",{normalScale:.85}),c=wt("#748640",{roughness:.78});[[[-.42,-.16,.31,.26,.052,.12],[-.11,-.17,.33,.28,.055,-.08],[.22,-.15,.34,.28,.052,.07],[.49,-.14,.25,.26,.048,-.14],[-.4,.16,.29,.27,.05,-.09],[-.09,.18,.34,.28,.055,.06],[.24,.17,.32,.27,.052,-.07],[.49,.16,.24,.24,.046,.11]],[[-.39,-.14,.3,.26,.056,-.06],[-.08,-.15,.32,.27,.058,.08],[.24,-.14,.33,.28,.056,-.05],[.47,-.12,.23,.25,.05,.1],[-.37,.14,.28,.26,.054,.07],[-.06,.16,.33,.28,.058,-.05],[.25,.15,.31,.26,.054,.08],[.47,.14,.21,.22,.048,-.12]]].forEach((f,g)=>{f.forEach(([y,E,M,T,D,B],b)=>{let w=new un;for(let O=0;O<8;O++){let et=O*St/8,K=1+.11*Math.sin(O*3.1+b*2.7+g*4.1)+.06*Math.cos(O*5.3+b),J=M/2*K*Math.cos(et),tt=T/2*K*Math.sin(et);O===0?w.moveTo(J,tt):w.lineTo(J,tt)}w.closePath();let C=new xn(w,{depth:D,bevelEnabled:!0,bevelThickness:.009,bevelSize:.007,bevelSegments:1,curveSegments:1});C.rotateX(-Math.PI/2);let S=_e(s,C,a[(b+g*2)%4],y,.014+g*.064,E);S.rotation.y=B;let P=S.geometry.attributes.position,L=S.geometry.attributes.uv,z=S.geometry.attributes.normal;for(let O=0;O<P.count;O++){let et=P.getX(O),K=P.getY(O),J=P.getZ(O);P.setY(O,K+.005*Math.sin(et*14+J*11+b))}S.geometry.computeVertexNormals();for(let O=0;O<P.count;O++){let et=Math.abs(z.getY(O))>.62,K=Math.abs(z.getZ(O))>.58;L.setXY(O,.5+(et||K?P.getX(O):P.getZ(O))*2.5,.48+(et?P.getZ(O):P.getY(O))*2.5)}Ae(S,.15)})});for(let[f,g,y,E,M]of[[-.24,.068,.24,.09,.06],[.08,.066,.26,.11,.05],[.35,.068,.22,.08,.06],[-.46,.058,.02,.08,.09]])qt(s,E,.024,M,o,f,g,y,10,5);for(let[f,g]of[[-.52,-.22],[-.5,.2],[.5,.22],[.48,-.2]])for(let y=0;y<6;y++){let E=y*.95;It(s,[f,.03,g],[f+.038*Math.cos(E),.115+y%3*.025,g+.038*Math.sin(E)],.0065,c,5,.001)}let h=[],u=r?[.84,.62,.44]:[.75,.55,.4],m=r?[[-.252,-.054],[.256,-.088],[.044,.208]]:[[-.295,-.048],[.308,-.089],[.059,.177]],p=[.265,.215,.163],_=["L","M","S"],d=yt("#9c8056","canvas",{normalScale:.55}),v;for(let f=0;f<3;f++){let g=u[f],y=p[f],[E,M]=m[f],T=e("jar"+_[f],t,E,r?.168:.116,M),D=yt(wt(["#4c2818","#563120","#4f2a1b"][f],{side:ne}),"glaze",{clearcoat:.92,clearcoatRoughness:.11,normalScale:.18}),B=yt(wt(["#643d29","#6d4631","#663f2b"][f],{side:ne}),"glaze",{clearcoat:.58,clearcoatRoughness:.24,normalScale:.22});Ae(be(T,[[.02,0],[.63,.008],[.71,.06],[.86,.22],[.96,.38],[1,.52],[.98,.64],[.9,.76],[.77,.85],[.71,.88],[.74,.9],[.72,.92],[.61,.92],[.61,.86],[.64,.78]].map(([w,C])=>[w*y,C*g]),D,40),.08);for(let w of[.49,.53,.73]){let C=(w>.7?.915:1)*y;be(T,[[C,w*g-.004],[C+.0022,w*g],[C,w*g+.005]],D,40)}let I=e("lid"+_[f],T,0,.902*g);if(h.push(I),be(I,[[.001,-.016*g],[.56*y,-.016*g],[.58*y,-.003*g],[.77*y,0],[.85*y,.014*g],[.8*y,.046*g],[.6*y,.082*g],[.22*y,.09*g],[.001,.09*g]],B,40),pt(I,.17*y,.13*y,.056*g,B,0,.108*g,0,24),f===0){let w=new fe({color:"#1c0d07",roughness:.08,clearcoat:.96,clearcoatRoughness:.05,ior:1.45});pt(T,.64*y,.64*y,.022*g,w,0,.76*g,0,32);let C=yt("#242220","stone",{flatShading:!0,normalScale:.7}),S=pt(T,.028,.032,.11,C,-.03,.775*g,.02,7);S.rotation.z=1.42,S.rotation.y=.45;let P=new fe({color:"#a62014",roughness:.26,clearcoat:.5});oe(T,[[.03,.778*g,-.02],[.055,.782*g,.015],[.075,.776*g,.045]],.008,P,8,6),oe(T,[[-.04,.777*g,-.05],[-.015,.781*g,-.075],[.015,.776*g,-.082]],.007,P,8,6)}else if(f===1){let w=Pe((S,P)=>{S.fillStyle="#86180d",S.fillRect(0,0,P,P);for(let L=0;L<9;L++)S.strokeStyle=L%2?"rgba(175,38,16,.38)":"rgba(95,12,6,.36)",S.lineWidth=14,S.beginPath(),S.arc(P/2,P/2,16+L*24,0,St),S.stroke()},256),C=new fe({map:w,roughness:.18,clearcoat:.85,clearcoatRoughness:.12});pt(T,.64*y,.64*y,.022*g,C,0,.76*g,0,32)}else{let w=Pe((S,P)=>{S.fillStyle="#8c592a",S.fillRect(0,0,P,P);for(let L=0;L<420;L++){let z=L*137%251/251*P,O=L*293%251/251*P;S.fillStyle=L%3?"rgba(168,116,58,.45)":"rgba(96,54,22,.42)",S.beginPath(),S.arc(z,O,2+L%5,0,St),S.fill()}},256),C=yt(wt("#ffffff",{map:w}),"concrete",{normalScale:.55});pt(T,.64*y,.64*y,.022*g,C,0,.76*g,0,32)}if(f===0){v=e("cloth",T,0,g*.894);let w=[],C=[],S=[],P=48,L=7;for(let O=0;O<L;O++){let et=O/(L-1);for(let K=0;K<P;K++){let J=K*St/P,tt=.023*Math.cos(J*10)+.011*Math.sin(J*16),H=Math.max(0,(et-.18)/.82),V=y*(.755+.3*H+H*H*(.048*Math.cos(J*4)+tt)),j=et===0?.008:et<=1/6?-.01:-.014-.14*Math.pow(H,1.15)-.062*H*(.5+.5*Math.cos(J*4))-.016*H*Math.sin(J*10);if(w.push(V*Math.sin(J),j,V*Math.cos(J)),S.push(K/P,et),O){let Y=O*P+K,it=O*P+(K+1)%P;C.push(Y-P,Y,it,it,it-P,Y-P)}}}let z=new $t;z.setAttribute("uv",new xt(S,2)),z.setAttribute("position",new xt(w,3)),z.setIndex(C),z.computeVertexNormals(),_e(v,z,yt(wt("#f2ece0",{side:ne,flatShading:!1}),"canvas",{normalScale:.35})),ve(v,y*.748,.0095,d,0,-.016,0,40,10).rotation.x=Math.PI/2,qt(v,.017,.014,.015,d,.078,-.016,.206,8,6);for(let O of[-1,1])oe(v,[[.078,-.016,.202],[.078+O*.046,.01,.218],[.076+O*.058,-.024,.222],[.078,-.018,.208],[.082+O*.028,-.096,.234],[.086+O*.038,-.178,.244]],.0085,d,16,8)}}return n(2,(f,g)=>{h.forEach((E,M)=>{let T=[.27,.16,.06][M],D=[.71,.81,.91][M],B=Jt(g,T,D);E.position.y+=B*[.39,.27,.17][M]+.0018*Math.pow(Math.max(0,Pt(f*.62+M,1)),16),E.rotation.y=g>T&&g<D?St*((g-T)/(D-T)):0;let b=Jt(g,D,Math.min(1,D+.085));E.scale.set(1+.076*b,1-.14*b,1+.076*b)});let y=Jt(g,.26,.74);v.rotation.z=.009*Pt(f,.7),v.scale.set(1+.035*y,1-.08*y,1+.035*y)})}function Hd(i={}){let{stage:t,part:e,finish:n}=Ie("darai",i),r=e("basin"),s=e("rim",r),a=e("dustPuffs",t),o=Pe((m,p)=>{let _=p,d=p;m.fillStyle="#bd3128",m.fillRect(0,0,_,d);let v=m.createLinearGradient(0,0,0,d);v.addColorStop(0,"rgba(92,48,36,.38)"),v.addColorStop(.24,"rgba(189,49,40,0)"),v.addColorStop(.45,"rgba(220,165,140,.14)"),v.addColorStop(.6,"rgba(189,49,40,0)"),v.addColorStop(1,"rgba(180,120,105,.18)"),m.fillStyle=v,m.fillRect(0,0,_,d);let f=g=>g-Math.floor(g);for(let g=0;g<2200;g++){let y=f(Math.sin(g*17.7)*43873)*_,E=f(Math.sin(g*7.3+.2)*6313),M=Math.sin(y/_*St*4)*.003*d+Math.cos(y/_*St*9)*.002*d,T=d*.25+M+(E-.5)*d*.018;Math.sin(y*.04)+E<-.35||(m.fillStyle=g%4?"rgba(218,184,168,.36)":"rgba(235,208,194,.52)",m.fillRect(y,T,1.5+g%2,1.5+g%2))}for(let g=0;g<360;g++){let y=f(Math.sin(g*31.1)*19381)*_,E=(.1+.86*f(Math.sin(g*13.7)*8219))*d,M=10+f(Math.sin(g*5.9)*4311)*44,T=f(Math.sin(g*23.3)*9913)*St;m.strokeStyle=g%3?"rgba(232,188,168,.28)":"rgba(155,48,38,.22)",m.lineWidth=.8+g%2*.5,m.beginPath(),m.moveTo(y,E),m.lineTo(y+Math.cos(T)*M,E+Math.sin(T)*M*.5),m.stroke()}},1024),c=yt(wt("#ffffff",{map:o,side:ne,flatShading:!1}),"rubber",{normalScale:.16}),l=yt(wt("#bf332a",{side:ne,flatShading:!1}),"rubber",{normalScale:.18});function h(m,p=!1){let _=m.geometry.attributes.position;for(let d=0;d<_.count;d++){let v=_.getX(d),f=_.getY(d),g=_.getZ(d),y=Math.atan2(v,g),E=Math.pow(Math.max(0,f)/.3,2),M=E*(.01*Math.cos(3*y+.65)+.007*Math.sin(5*y)),T=v*(1+M),D=f+E*(.0045*Math.sin(y*3)+.0025*Math.cos(y*5)),B=g*(1+M),b=Math.exp(-Math.pow(y-2.4,2)/.09)*E*.018;if(D-=b,p){let I=Math.hypot(v,g),w=Math.exp(-((y-.62)**2/.025+(f-.095)**2/.0012))*(I>.28?1:0);T-=Math.sin(y)*w*.014,B-=Math.cos(y)*w*.014}_.setXYZ(d,T,D,B)}m.geometry.computeVertexNormals(),Ae(m,.08)}h(be(r,[[.001,0],[.264,0],[.282,.009],[.293,.035],[.373,.265],[.389,.285],[.367,.28],[.352,.251],[.275,.047],[.26,.027],[.001,.026]],c,48),!0),h(be(s,[[.369,.27],[.389,.271],[.401,.282],[.401,.296],[.392,.302],[.374,.3],[.364,.288],[.368,.276]],l,48),!1);for(let m of[.252,.165]){let p=ve(r,m,.0055,l,0,.003,0,48,8);p.rotation.x=Math.PI/2}for(let m=0;m<8;m++){let p=m*St/8;It(r,[.03*Math.sin(p),.002,.03*Math.cos(p)],[.25*Math.sin(p),.002,.25*Math.cos(p)],.004,l,6)}pt(r,.022,.024,.005,l,0,.002,0,16);let u=[];for(let m=0;m<4;m++){let p=ue(a,"dust"+m,0,.027),_=wt("#bdac8e",{transparent:!0,depthWrite:!1});for(let[d,v,f,g]of[[0,0,0,.095],[.04,.02,.02,.065],[-.035,.015,-.02,.06]])qt(p,g,g*.58,g*.8,_,d,v,f,10,6);u.push([p,_])}return n(2.5,(m,p)=>{let d=1.39*(nn((p-.05)/.17)*(1-nn((p-.55)/.26)))+.14*Jt(p,.31,.77)*Pt(p*p,11);r.rotation.z=d,r.rotation.y=St*3*nn((p-.1)/.77),r.position.y=Math.max(0,.282*Math.sin(Math.abs(d)),.404*Math.sin(Math.abs(d))-.292*Math.cos(d));let v=Jt(p,.79,.94);r.scale.set(1+.1*v,1-.27*v,1+.1*v),s.rotation.z=.008*Pt(m,.42),u.forEach(([f,g],y)=>{let E=(p-.8-y*.008)/.16;if(f.visible=E>0&&E<1,f.visible){let M=y*St/4+.3;f.position.set((.32+.16*E)*Math.sin(M),.024+.06*E,(.32+.16*E)*Math.cos(M)),f.scale.setScalar(.5+E),g.opacity=.6*(1-E)}})})}function Wd(i={}){let{stage:t,parts:e,part:n,finish:r}=Ie("crt-tv",i),s=yt("#966443","veneer",{normalScale:.24});s.map&&(s.map.center.set(.5,.5),s.map.rotation=Math.PI/2),s.normalMap&&(s.normalMap.center.set(.5,.5),s.normalMap.rotation=Math.PI/2),s.roughnessMap&&(s.roughnessMap.center.set(.5,.5),s.roughnessMap.rotation=Math.PI/2);let a=yt("#aa967b","enamel",{metalness:.36,normalScale:.28}),o=yt("#3d3a31","bakelite",{normalScale:.25}),c=yt("#bbb7aa","zinc",{metalness:.7,normalScale:.25}),l=yt("#7d7a72","zinc",{metalness:.62,normalScale:.28}),h=n("cabinet");i.proportions!=="metric"&&(h.scale.y=1.145),Ae(Et(h,.7,.53,.478,.016,s,0,.44,-.012,3),.06),Et(h,.55,.36,.014,.004,"#6d523c",0,.438,-.255,2);for(let K=0;K<14;K++)Se(h,.012,.072,.004,"#3e362c",(K-6.5)*.029,.531,-.263);for(let K of[-.035,.035])pt(h,.005,.005,.008,c,K,.31,-.264,8).rotation.x=Math.PI/2;pt(h,.012,.012,.014,o,-.16,.3,-.264,10).rotation.x=Math.PI/2;let u=n("internals",h,0,.44,-.02),m=pt(u,.045,.165,.22,wt("#3b3e42",{roughness:.45}),-.077,0,-.06,24);m.rotation.x=Math.PI/2;let p=pt(u,.055,.065,.065,wt("#9e542a",{metalness:.45,roughness:.38}),-.077,0,-.15,20);p.rotation.x=Math.PI/2,Et(u,.38,.012,.22,.003,wt("#346b46",{roughness:.55}),.02,-.14,-.04,1);for(let[K,J,tt]of[[.12,-.08,.06],[.06,-.02,.045],[.16,.02,.055]])pt(u,.016,.016,tt,c,K,-.14+tt/2,J,12);pt(u,.045,.022,.03,wt("#262420",{roughness:.85}),.246,-.11,.2,18).rotation.x=Math.PI/2;let _=e.legs=[];for(let K of[-1,1])for(let J of[-1,1]){let tt=ue(h,"leg"+_.length,K*.256,.191,J*.17);It(tt,[0,0,0],[K*.038,-.172,J*.027],.034,s,14,.021),It(tt,[K*.033,-.152,J*.023],[K*.04,-.19,J*.029],.024,o,14,.021),_.push(tt)}let d=n("screen",h,-.077,.445,.247);Et(h,.516,.442,.024,.008,a,-.077,.445,.232,2),Et(h,.472,.396,.02,.008,wt("#786954",{roughness:.52}),-.077,.445,.236,2);let v=[],f=[],g=[[.257,.222,.002],[.244,.208,.014],[.232,.192,.021],[.226,.186,.024]],y=48;for(let K=0;K<g.length;K++){let[J,tt,H]=g[K];for(let V=0;V<y;V++){let j=V*St/y,Y=Math.cos(j),it=Math.sin(j);if(v.push(J*Math.sign(Y)*Math.pow(Math.abs(Y),.31),tt*Math.sign(it)*Math.pow(Math.abs(it),.31),H),K){let ct=(K-1)*y+V,A=(K-1)*y+(V+1)%y;f.push(ct,A,A+y,ct,A+y,ct+y)}}}let E=new $t;E.setAttribute("position",new xt(v,3)),E.setIndex(f),E.computeVertexNormals(),_e(d,E,wt("#93836b",{side:ne,metalness:.18,roughness:.52}),0,0,-.01);let M=Pe(()=>{},64);M.magFilter=Qe,M.minFilter=ke;let T=M.image.getContext("2d"),D=T.createImageData(64,64),B="",b=new fe({color:"#cbfff0",map:M,emissive:"#7cdcd0",emissiveMap:M,emissiveIntensity:.52,roughness:.12,metalness:.05,clearcoat:1,clearcoatRoughness:.06,ior:1.52,envMapIntensity:1.6}),I=[],w=[],C=[],S=48;for(let K=0;K<6;K++){let J=[.001,.32,.58,.78,.92,1][K];for(let tt=0;tt<S;tt++){let H=St*tt/S,V=Math.cos(H),j=Math.sin(H),Y=Math.sign(V)*Math.pow(Math.abs(V),.4)*J,it=Math.sign(j)*Math.pow(Math.abs(j),.4)*J;if(I.push(Y*.231,it*.19,.01+.032*(1-J*J)),w.push((Y+1)/2,(it+1)/2),K){let ct=(K-1)*S+tt,A=(K-1)*S+(tt+1)%S;C.push(ct,ct+S,A+S,ct,A+S,A)}}}let P=new $t;P.setAttribute("position",new xt(I,3)),P.setAttribute("uv",new xt(w,2)),P.setIndex(C),P.computeVertexNormals(),_e(d,P,b),Et(h,.118,.436,.022,.005,a,.245,.446,.232,2);let L=[];for(let[K,J]of[["A",.596],["B",.503]]){let tt=n("dial"+K,h,.246,J,.247);pt(tt,.041,.044,.022,o,0,0,0,24).rotation.x=Math.PI/2,pt(tt,.035,.037,.02,"#bdb096",0,0,.015,24).rotation.x=Math.PI/2,Et(tt,.013,.054,.014,.003,"#7a6b5b",0,0,.028,2).rotation.z=-.55,L.push(tt)}for(let K of[.596,.503])for(let J=0;J<11;J++){let tt=(J/10*1.55-.775)*Math.PI,H=Se(h,.0025,.0075,.002,"#4e4334",.246+.046*Math.sin(tt),K+.046*Math.cos(tt),.245);H.rotation.z=-tt}let z=n("buttons",h,.244,.421,.249);Et(z,.094,.025,.008,.002,o,0,0,-.004,1);for(let K=0;K<4;K++)Et(z,.017,.019,.015,.003,"#dfd3b8",(K-1.5)*.022,0,.002,2);Et(h,.098,.124,.01,.003,o,.246,.332,.249,2);for(let K=0;K<9;K++)Se(h,.094,.0042,.014,"#8c7f69",.246,.276+K*.014,.255);for(let K=0;K<4;K++){let J=K%2?.294:.197,tt=K<2?.642:.454;pt(h,.0045,.0045,.006,c,J,tt,.246,10).rotation.x=Math.PI/2}let O=pt(h,.048,.068,.034,l,0,.718,-.015,4);O.rotation.y=Math.PI/4,O.scale.set(1.45,1,1),Et(h,.128,.01,.092,.003,l,0,.704,-.015,2);for(let K of[-.052,.052])for(let J of[-.034,.034])pt(h,.004,.004,.008,o,K,.711,J-.015,8);let et=[];for(let[K,J]of[["L",-1],["R",1]]){let tt=n("antenna"+K,h,J*.032,.732,-.014);It(tt,[0,0,0],[J*.052,.082,-.01],.01,c,12,.008),It(tt,[J*.052,.082,-.01],[J*.092,.146,-.018],.0065,c,12,.0052),It(tt,[J*.092,.146,-.018],[J*.124,.198,-.024],.004,c,10,.0032),qt(tt,.014,.014,.014,c,J*.124,.198,-.024,10,6),et.push(tt)}return r(2,(K,J)=>{let tt=Jt(J,.12,.61);h.position.x=.043*tt*Pt(J,4),h.rotation.z=.12*tt*Pt(J,3),h.position.y=Math.abs(Math.sin(h.rotation.z))*.295,et.forEach((it,ct)=>it.rotation.z=.021*Pt(K+ct*.36,.6)+.41*tt*Pt(J+ct*.017,7)),L[0].rotation.z=.09*Math.pow(Math.max(0,Pt(K,.36)),16);let H=J>=.52&&J<.72,V=J>=.49&&J<.52,j=Math.floor((K+(J?J*2:0))*12),Y=H?"bars":V?"flash":"n"+j;if(Y!==B){if(B=Y,V)T.fillStyle="#f8fff3",T.fillRect(0,0,64,64);else if(H)["#d9d7bf","#ccba63","#70b8aa","#71916d","#a77b94","#b96c58","#7084a6"].forEach((it,ct)=>{T.fillStyle=it,T.fillRect(ct*64/7,0,10,64)});else{let it=(j+1)*97321;for(let ct=0;ct<4096;ct++){it=Math.imul(it,1664525)+1013904223>>>0;let A=(it>>>24)/255,R=ct%64,G=Math.floor(ct/64),k=1-.28*((R/32-1)**2+(G/32-1)**2),x=(.92+.08*Math.sin((G+j*(J?9:1))*.22))*k;D.data.set([(20+A*62)*x,(108+A*122)*x,(102+A*114)*x,255],ct*4)}T.putImageData(D,0,0)}M.needsUpdate=!0}})}function Xd(i={}){let{stage:t,part:e,finish:n}=Ie("rice-cooker",i),r=e("body"),s="#e2cc98",a=yt(s,"bakelite",{normalScale:.2}),o=yt("#7d744b","bakelite",{normalScale:.22}),c=yt("#a49b89","zinc",{metalness:.58,normalScale:.28}),l=yt("#936444","iron",{metalness:.3,normalScale:.45});i.proportions!=="metric"&&(r.scale.y=1.18);for(let S of[-.09,.09])for(let P of[-.07,.07])pt(r,.02,.015,.022,o,S,.011,P,14);Ae(be(r,[[.001,.018],[.131,.018],[.149,.03],[.155,.052],[.156,.177],[.15,.19],[.142,.194]],a,48),.05);let h=Pe((S,P)=>{S.fillStyle="#8d887a",S.fillRect(0,0,P,P),S.strokeStyle="rgba(235,230,215,.48)",S.lineWidth=3;for(let L of[P*.28,P*.46,P*.64])S.beginPath(),S.moveTo(P*.18,L),S.lineTo(P*.36,L),S.stroke(),S.beginPath(),S.moveTo(P*.68,L),S.lineTo(P*.86,L),S.stroke()},256),u=wt("#ffffff",{map:h,metalness:.46,roughness:.44,side:ne});be(r,[[.143,.193],[.138,.19],[.129,.169],[.116,.057],[.089,.043],[.001,.043]],u,40);let m=Pe((S,P)=>{S.fillStyle="#f6f3e8",S.fillRect(0,0,P,P);for(let L=0;L<2200;L++){let z=L*173%509/509*P,O=L*311%509/509*P,et=L%12*St/12;S.save(),S.translate(z,O),S.rotate(et),S.fillStyle=L%3?"rgba(255,255,252,.85)":"rgba(222,216,198,.62)",S.beginPath(),S.ellipse(0,0,5.2,2.5,0,0,St),S.fill(),S.restore()}},512),p=new fe({map:m,bumpMap:m,bumpScale:.0028,roughness:.28,clearcoat:.62,clearcoatRoughness:.2}),_=e("riceMound",r,0,.124,0),d=qt(_,.252,.11,.252,p,0,0,0,28,14),v=d.geometry.attributes.position;for(let S=0;S<v.count;S++){let P=v.getX(S),L=v.getY(S),z=v.getZ(S);L>0&&v.setY(S,L+.004*Math.sin(P*55)*Math.cos(z*55))}d.geometry.computeVertexNormals();let f=e("flowerBand",r),g=Pe((S,P)=>{let L=P,z=P;S.fillStyle=s,S.fillRect(0,0,L,z),S.fillStyle="#78794e",S.fillRect(0,z*.07,L,z*.028),S.fillRect(0,z*.9,L,z*.028),S.strokeStyle="#828152",S.lineWidth=7,S.beginPath(),S.moveTo(0,z*.62),S.bezierCurveTo(L*.28,z*.74,L*.54,z*.48,L,z*.62),S.stroke();let O=(et,K,J,tt)=>{S.save(),S.translate(et,K),S.scale(.36,1),S.fillStyle="#7d804c",S.beginPath(),S.ellipse(J*.95*tt,J*.42,J*.24,J*.54,-.75*tt,0,St),S.fill(),S.beginPath(),S.ellipse(-J*.88*tt,J*.3,J*.2,J*.46,.65*tt,0,St),S.fill(),S.fillStyle="#e0651c";for(let H=0;H<5;H++)S.save(),S.rotate(H*St/5),S.beginPath(),S.ellipse(0,-J*.5,J*.34,J*.43,0,0,St),S.fill(),S.restore();S.fillStyle="#dfd1a7",S.beginPath(),S.arc(0,0,J*.2,0,St),S.fill(),S.restore()};O(L*.28,z*.5,z*.36,1),O(L*.74,z*.56,z*.24,-1)},1024);g.wrapS=ln,g.repeat.x=3,g.offset.x=.12,be(f,[[.1566,.066],[.1572,.166]],yt(wt("#ffffff",{map:g}),"bakelite",{normalScale:.2}),48);let y=e("lid",r,0,.188,-.144);be(y,[[.001,-.004],[.153,-.004],[.158,.004],[.154,.016],[.142,.035],[.108,.051],[.046,.058],[.001,.059]],a,48,0,0,.144),be(y,[[.152,-.008],[.158,-.006],[.159,.003],[.154,.009]],c,48,0,0,.144);let E=wt("#bcb7aa",{metalness:.7,roughness:.28});pt(y,.13,.13,.005,E,0,-.004,.144,36),pt(y,.014,.014,.008,E,0,-.007,.144,12),_e(y,new Hn(.134,.0055,8,36),wt("#3a3832",{roughness:.68}),0,-.005,.144).rotation.x=Math.PI/2,Et(y,.038,.018,.018,.003,c,0,-.002,0,2),pt(r,.012,.012,.048,c,0,.188,-.152,12).rotation.z=Math.PI/2,Et(y,.036,.024,.014,.003,o,0,.006,.297,2);let M=e("handle",r,0,.19,0);oe(M,[[-.156,0,0],[-.148,.068,0],[-.106,.122,0],[0,.13,0],[.106,.122,0],[.148,.068,0],[.156,0,0]],.0135,o,28,10);let T=yt("#885a3e","veneer",{normalScale:.18});oe(M,[[-.076,.122,0],[-.066,.131,0],[0,.137,0],[.066,.131,0],[.076,.122,0]],.02,T,20,12);for(let S of[-1,1]){let P=pt(M,.022,.024,.015,c,S*.159,0,0,20);P.rotation.z=Math.PI/2,pt(M,.012,.012,.019,o,S*.161,0,0,16).rotation.z=Math.PI/2}let D=e("vent",y,.055,.05,.12);pt(D,.026,.028,.007,l,0,.002,0,20),pt(D,.02,.022,.025,c,0,.014,0,20);for(let S=0;S<8;S++){let P=S*St/8,L=Se(D,.0038,.014,.003,"#3e3b32",.0205*Math.sin(P),.014,.0205*Math.cos(P));L.rotation.y=P}let B=e("button",r,0,.056,.153);Et(B,.066,.064,.016,.006,o,0,0,0,2),Et(B,.04,.018,.018,.004,"#e6d7ae",0,-.014,.01,2);let b=e("lamp",B,0,.014,.01),I=new fe({color:"#fa8f3b",emissive:"#f47418",emissiveIntensity:.75,roughness:.18,clearcoat:.8});Et(b,.026,.012,.006,.002,I,0,0,0,2);let w=e("steam",D),C=[];for(let S=0;S<7;S++){let P=ue(w,"wisp"+S),L=wt("#fff5dc",{transparent:!0,depthWrite:!1});qt(P,.031,.042,.03,L,0,0,0,10,6),C.push([P,L])}return n(2,(S,P,L)=>{let z=Jt(P,.05,.59),O=Jt(P,.53,.82);r.rotation.z=.025*z*Pt(P,11),r.position.y=Math.abs(Math.sin(r.rotation.z))*.11,y.position.y+=.009*z*Math.abs(Pt(P*P,10)),y.rotation.x=-.52*O,M.rotation.x=1.12*Jt(P,.55,.92),I.emissiveIntensity=.65+.15*Pt(S,.55)+z,C.forEach(([et,K],J)=>{let tt=L?(P-.46-J*.025)/.36:(S*.45+J/3)%1;et.visible=tt>0&&tt<1&&(L||J<3),et.visible&&(et.position.set(.014*Math.sin(tt*5+J)*tt,.016+tt*(L?.23:.074),-.025*tt+.008*Math.sin(tt*4+J)),et.scale.setScalar((L?.8:.28)+tt*.8),K.opacity=(L?.73:.27)*Math.sin(Math.PI*tt))})})}function jd(i={}){let{stage:t,parts:e,part:n,finish:r}=Ie("stand-fan",i),s=yt("#8dbda2","enamel",{metalness:.3,normalScale:.26}),a=yt("#e2d6b3","bakelite",{normalScale:.22}),o=yt("#b6b0a3","zinc",{metalness:.65,normalScale:.28}),c=yt("#4d4941","rubber",{normalScale:.35}),l=yt("#8c6b43","iron",{metalness:.48,normalScale:.3}),h=i.proportions!=="metric",u=n("base");Ae(be(u,[[.001,.008],[.17,.008],[.19,.018],[.194,.034],[.186,.058],[.15,.08],[.052,.094],[.001,.095]],s,48),.07),be(u,[[.172,.006],[.188,.014],[.191,.021]],c,48),pt(u,.155,.155,.006,wt("#36332d",{metalness:.55,roughness:.6}),0,.005,0,32),pt(u,.016,.016,.01,o,0,.003,0,6);for(let w of[.7,2.4,4,5.5])pt(u,.018,.016,.01,c,.152*Math.cos(w),.005,.152*Math.sin(w),10);let m=e.keys=[],p=Et(u,.132,.026,.048,.003,"#6d7e70",0,.073,.107,2);p.rotation.x=.26;for(let w=0;w<4;w++){let C=ue(u,"key"+w,(w-1.5)*.029,.088,.107);Et(C,.025,.016,.038,.003,w===0?"#d5c59c":a,0,0,0,2),C.rotation.x=.26,m.push(C)}if(h)for(let w of u.children)w.isMesh?(w.scale.x*=1.22,w.scale.z*=1.22,w.scale.y*=1.18,w.position.y*=1.18):(w.position.x*=1.18,w.position.z*=1.18,w.position.y*=1.18);let _=n("pole",u,0,h?.104:.088,-.036);pt(_,.038,.054,.058,s,0,.028,0,28),pt(_,.031,.035,.235,a,0,.158,0,28),pt(_,.039,.04,.048,s,0,.268,0,24),ve(_,.039,.0035,s,0,.29,0,24,8).rotation.x=Math.PI/2,ve(_,.04,.0035,s,0,.246,0,24,8).rotation.x=Math.PI/2;let d=h?.472:.8,v=.28,f=d+.018,g=f-v;pt(_,h?.023:.02,h?.025:.021,g,o,0,v+g/2,0,24);let y=n("head",_,0,d,0);h&&y.scale.setScalar(1.4);let E=n("tilt",y,0,.09,0),M=n("motor",E),T=be(M,[[.001,-.1],[.046,-.094],[.068,-.07],[.073,-.01],[.064,.026],[.044,.042],[.001,.044]],s,40);T.rotation.x=Math.PI/2,pt(M,.038,.038,.04,wt("#93542d",{metalness:.45,roughness:.45}),0,0,-.058,18).rotation.x=Math.PI/2,pt(M,.008,.008,.042,o,0,0,.048,12).rotation.x=Math.PI/2,pt(M,.02,.02,.012,wt("#b4995f",{metalness:.6}),0,0,.04,16).rotation.x=Math.PI/2,pt(M,.011,.011,.012,o,0,.066,-.06,14),pt(M,.018,.014,.024,a,0,.08,-.06,16);for(let w=0;w<6;w++){let C=w*St/6;Se(M,.0028,.02,.0028,a,.0155*Math.sin(C),.08,-.06+.0155*Math.cos(C)).rotation.y=C}for(let w=0;w<8;w++){let C=(w-3.5)*.32,S=Se(M,.0045,.018,.0025,"#485749",.056*Math.sin(C),.056*Math.cos(C),.016);S.rotation.z=-C,S.rotateX(-.38)}for(let w=0;w<10;w++){let C=w*St/10,S=Se(M,.0042,.018,.002,"#485749",.052*Math.sin(C),.052*Math.cos(C),-.078);S.rotation.z=-C,S.rotateX(.4)}let D=n("blades",E,0,0,.058),B=new fe({color:"#e3d5a4",transparent:!0,opacity:.72,roughness:.2,clearcoat:.58,clearcoatRoughness:.16,side:ne,depthWrite:!1});for(let w=0;w<3;w++){let C=ue(D,"blade"+w);C.rotation.z=w*St/3;let S=new un;S.moveTo(.011,.016),S.bezierCurveTo(.022,.078,.066,.168,.01,.176),S.bezierCurveTo(-.05,.188,-.108,.138,-.098,.104),S.bezierCurveTo(-.082,.068,-.028,.062,-.012,.014),S.closePath();let P=new xn(S,{depth:.0035,bevelEnabled:!0,bevelThickness:.001,bevelSize:.001,bevelSegments:2,curveSegments:14});_e(C,P,B).rotation.y=.22}let b=n("guard",E,0,0,.066);for(let[w,C]of[[.198,0],[.19,.022],[.17,.042],[.102,.06],[.184,-.028],[.088,-.044]])ve(b,w,.0023,o,0,0,C,48,8);for(let w=0;w<20;w++){let C=w*St/20,S=(P,L)=>[P*Math.sin(C),P*Math.cos(C),L];for(let[P,L,z,O]of[[.05,.064,.17,.042],[.17,.042,.198,0],[.198,0,.184,-.028],[.184,-.028,.058,-.046]])It(b,S(P,L),S(z,O),.0019,o,6)}be(b,[[.001,.074],[.038,.073],[.044,.067],[.042,.055],[.001,.053]],s,36).rotation.x=Math.PI/2,ve(b,.041,.0021,o,0,0,.071,32,8);for(let w of[0,Math.PI/2,Math.PI,1.5*Math.PI]){let C=Et(b,.0085,.013,.014,.0018,o,.198*Math.sin(w),.198*Math.cos(w),-.001,1);C.rotation.z=-w,pt(b,.0032,.0032,.004,a,.201*Math.sin(w),.201*Math.cos(w),.004,8).rotation.x=Math.PI/2}let I=ue(y,"tiltBracket");pt(I,.028,.03,.04,a,0,.002,0,20),ve(I,.029,.003,o,0,-.016,0,20,8).rotation.x=Math.PI/2;for(let w of[-1,1]){oe(I,[[0,.01,0],[w*.044,.014,0],[w*.08,.038,0],[w*.092,.09,0]],.009,a,16,10);let C=pt(M,.017,.017,.038,a,w*.08,0,0,16);C.rotation.z=Math.PI/2;let S=pt(M,.011,.011,.012,l,w*.1,0,0,12);S.rotation.z=Math.PI/2}return r(2,(w,C)=>{let S=Jt(C,.1,.91);m[2].position.y-=.009*S,y.rotation.y=.611*Pt(w,.117),E.rotation.x=-.14+.22*S*Pt(C,5),D.rotation.z=-w*7-St*7*nn((C-.09)/.84),u.position.y+=.075*(Jt(C,.21,.45)+Jt(C,.53,.79))})}var mh=[["mompe","\uAF43\uBB34\uB2AC \uBAB8\uBE7C",Od,14e3,"\uAE30\uB465 1.6 m \xB7 \uBC14\uC9C0 \uC57D 1.3 m","\uD070\uBC14\uB78C\uC774 \uBD88\uBA74 \uB450 \uB2E4\uB9AC\uAC00 \uCE58\uC19F\uACE0 \uC67C\uCABD \uC9D1\uAC8C\uAC00 \uD280\uC5B4 \uC624\uB985\uB2C8\uB2E4.","512px \uB0A0\uC5FC\xB7\uC9C1\uC870 \uB178\uBA40\uB9F5, 28\uAC01 \uACE1\uBA74 \uC2E4\uB8E8\uC5E3, \uAE30\uB465 \uBC27\uC904\xB7\uB3CC\xB7\uD480\uC78E\uACFC \uD568\uAED8 \uB4E4\uB9B4 \uB54C \uBCF4\uC774\uB294 \uD5C8\uB9AC\xB7\uBC1C\uBAA9 \uC548\uAC10 \uD14C\uB450\uB9AC\uC640 \uBB3C\uB9BC \uD648\xB7\uC2A4\uD504\uB9C1\uC774 \uC788\uB294 \uC785\uCCB4 \uBE68\uB798\uC9D1\uAC8C\uB97C \uAD6C\uD604\uD588\uC2B5\uB2C8\uB2E4.",[-2.2,0,-1.25]],["walker-cart","\uD560\uBA38\uB2C8 \uC720\uBAA8\uCC28",Bd,18e3,"\uB108\uBE44 0.55 m \xB7 \uB192\uC774 0.85 m","\uC190\uC218\uB808\uAC00 1 m\uB97C \uB0B4\uB2EC\uB9AC\uBA70 \uB69C\uAED1\uACFC \uB300\uD30C\uAC00 \uB4E4\uC369\uC785\uB2C8\uB2E4.","\uCFE0\uC158 \uB4F1\uBC1B\uC774\xB7\uCE90\uC2A4\uD130 \uD3EC\uD06C\xB75\uC2A4\uD3EC\uD06C \uBC14\uD034\uC640 \uD568\uAED8 \uBCF4\uC790\uAE30 \uC18D \uD770 \uBFCC\uB9AC\xB7\uC794\uBFCC\uB9AC\xB7\uD770 \uB300\uAE4C\uC9C0 \uC774\uC5B4\uC9C4 \uD1B5\uB300\uD30C, \uB69C\uAED1\uC774 \uC5F4\uB9B4 \uB54C \uB4DC\uB7EC\uB098\uB294 \uBC14\uAD6C\uB2C8 \uC548\uCABD \uBC30\uCD94\xB7\uBB34\xB7\uC0AC\uACFC\xB7\uBCF4\uB530\uB9AC\uB97C \uCC44\uC6E0\uC2B5\uB2C8\uB2E4.",[-1.52,0,.35]],["kimchi","\uD3EC\uAE30\uAE40\uCE58",zd,28e3,"\uAE38\uC774 \uC57D 0.35 m","\uBC11\uB3D9\uC744 \uCD95\uC73C\uB85C \uD718\uB450\uB974\uBA74 \uBC30\uCDA7\uC78E\uC774 \uBC8C\uC5B4\uC9C0\uACE0 \uACE0\uCDA7\uAC00\uB8E8\uAC00 \uD291\uB2C8\uB2E4.","\uB0B4\uBD80 \uB808\uD37C\uB7F0\uC2A4(kimchi-inside)\uC5D0 \uB9DE\uCD98 4\uB2E8 \uB3D9\uC2EC\uC6D0 \uAD6C\uC870(\uC18D\uB300\xB7\uBC84\uD130\uC610\uB85C\uC6B0 \uC18D\uC2EC \uBD09\uC624\uB9AC\xB7\uB0B4/\uC911/\uAC89\uC78E)\uC640 \uCD08\uC2B9\uB2EC\uD615 \uC591\uB150 \uD328\uB4DC\xB7\uBB34\uCC44\xB7\uCABD\uD30C\xB7\uB9C8\uB298\xB7\uCC38\uAE68 \uC18C\uB97C \uCC44\uC6B0\uACE0, \uC6D0\uC2EC\uB825\xB7\uAC10\uC1E0 \uD0C4\uC131\xB7\uD3EC\uBB3C\uC120 \uB099\uD558 \uBB3C\uB9AC \uB3D9\uC791\uC744 \uC801\uC6A9\uD588\uC2B5\uB2C8\uB2E4.",[.22,0,1.39]],["tiller","\uACBD\uC6B4\uAE30",kd,24e3,"\uCC38\uC870\uD615 \uAE38\uC774 \uC57D 2.3 m","\uC2DC\uB3D9\uC744 \uAC78\uBA74 \uB2E4\uC12F \uBC88\uC758 \uB9E4\uC5F0 \uB4A4\uC5D0 \uD070 \uC5F0\uAE30\uAC00 \uD55C \uBC88 \uD130\uC9D1\uB2C8\uB2E4.","V\uC790 \uC250\uBE0C\uB860 \uD0C0\uC774\uC5B4, 6\uC2A4\uD3EC\uD06C \uD50C\uB77C\uC774\uD720, \uC774\uC911 \uBCA8\uD2B8\uC640 \uD568\uAED8 \uB808\uC778\uCEA1\uC774 \uC5F4\uB9B4 \uB54C \uB4DC\uB7EC\uB098\uB294 \uC18D\uBE48 \uBC30\uAE30\uAD00 \uADF8\uC744\uC74C \uAD6C\uBA4D\xB7\uD78C\uC9C0 \uC554, \uB77C\uB514\uC5D0\uC774\uD130 \uB0B4\uBD80 \uCF54\uC5B4\xB7\uB2E4\uC5FD \uB9E4\uC5F0 \uAD6C\uB984\uC744 \uAD6C\uD604\uD588\uC2B5\uB2C8\uB2E4.",[1.83,0,-.12]],["village-speaker","\uB9C8\uC744 \uBC29\uC1A1 \uD655\uC131\uAE30",Gd,16e3,"\uC804\uBD07\uB300 2.2 m \xB7 \uAC00\uB85C\uB300 1.55 m","\uB450 \uB098\uD314\uC774 \uBD80\uD480\uBA70 \uAC01\uC790 \uC138 \uAC1C\uC758 \uC74C\uD30C \uACE0\uB9AC\uB97C \uB0B4\uBCF4\uB0C5\uB2C8\uB2E4.","\uB3C4\uC790\uAE30 \uC560\uC790\xB7\uB9C8\uC744\uBC29\uC1A1 \uD45C\uC9C0\uD310\xB7\uC544\uC5F0 \uB098\uD314\uACFC \uD568\uAED8 \uB098\uD314 \uB0B4\uBD80 \uC74C\uD5A5 \uD0C0\uACF5 \uB9C1\xB7\uB3C4\uD30C\uAD00 \uBAA9, \uD6C4\uBA74 \uBC29\uC218 \uCF00\uC774\uBE14 \uAE00\uB79C\uB4DC \uCEE4\uB125\uD130, \uD45C\uC9C0\uD310 \uB4B7\uBA74 \uCCA0\uC81C \uBE0C\uB798\uD0B7\uC744 \uCD94\uAC00\uD588\uC2B5\uB2C8\uB2E4.",[-.32,0,-1.62]],["jangdok","\uC7A5\uB3C5\uB300",Vd,2e4,"\uCC38\uC870\uD615 \uD070 \uB3C5 \uC57D 0.84 m","\uC791\uC740 \uB3C5\uBD80\uD130 \uB69C\uAED1\uC774 \uC19F\uACE0 \uD070 \uB3C5\uBD80\uD130 \uCC28\uB840\uB85C \uB0B4\uB824\uC549\uC2B5\uB2C8\uB2E4.","40\uAC01 \uC720\uC57D \uC639\uAE30\xB7\uC790\uC5F0\uC11D \uB3CC\uB2E8\xB7\uAD11\uBAA9\uCC9C \uB9E4\uB4ED\uACFC \uD568\uAED8 \uB69C\uAED1 \uC548\uCABD \uD14C\uB450\uB9AC \uD131, \uD070 \uB3C5(\uAC04\uC7A5\xB7\uCC38\uC22F\xB7\uAC74\uACE0\uCD94)\xB7\uC911\uAC04 \uB3C5(\uACE0\uCD94\uC7A5)\xB7\uC791\uC740 \uB3C5(\uB41C\uC7A5) \uB0B4\uBD80 \uC7A5\uB958 \uD45C\uBA74\uC744 \uCC44\uC6E0\uC2B5\uB2C8\uB2E4.",[1.04,0,-1.73]],["darai","\uBE68\uAC04 \uACE0\uBB34 \uB2E4\uB77C\uC774",Hd,12e3,"\uC9C0\uB984 0.80 m \xB7 \uAE4A\uC774 0.30 m","\uB2E4\uB77C\uC774\uAC00 \uBAA8\uC11C\uB9AC\uB85C \uC77C\uC5B4\uC11C\uC11C \uB3CC\uB2E4\uAC00 \uBA3C\uC9C0\uB97C \uB0B4\uBA70 \uC8FC\uC800\uC549\uC2B5\uB2C8\uB2E4.","48\uAC01 \uACE0\uBB34 \uBAB8\uCCB4\xB71024px \uBB3C\uB54C\uC640 \uAE01\uD798\uC5D0 \uB354\uD574 \uB4A4\uC9D1\uD600 \uD68C\uC804\uD560 \uB54C \uB4DC\uB7EC\uB098\uB294 \uBC11\uBC14\uB2E5 2\uB2E8 \uB3D9\uC2EC\uC6D0 \uBC14\uB2E5 \uB9C1, 8\uAC1C \uBC29\uC0AC\uD615 \uBCF4\uAC15 \uB9AC\uBE0C, \uC0AC\uCD9C \uAC8C\uC774\uD2B8 \uD754\uC801\uACFC 3\uACB9 \uBA3C\uC9C0 \uAD6C\uB984\uC744 \uAD6C\uD604\uD588\uC2B5\uB2C8\uB2E4.",[-.57,0,1.12]],["crt-tv","\uBE0C\uB77C\uC6B4\uAD00 TV",Wd,18e3,"\uB108\uBE44 0.70 m \xB7 \uC548\uD14C\uB098 \uD3EC\uD568 \uC57D 1.04 m","\uC606\uAD6C\uB9AC\uAC00 \uB35C\uCEF9\uD558\uACE0 \uD654\uBA74\uC774 \uAD6C\uB974\uB2E4\uAC00 \uC7A0\uAE50 \uCEEC\uB7EC\uBC14\uB85C \uBC14\uB01D\uB2C8\uB2E4.","\uACE0\uAD11\uD0DD \uCCAD\uB85D \uC720\uB9AC\xB7\uBCA0\uBCA8 \uD569\uD310 \uCE90\uBE44\uB2DB\xB73\uB2E8 \uC548\uD14C\uB098\uC640 \uD568\uAED8 \uBD80\uD488 \uD3BC\uCE58\uAE30 \uBC0F \uD1B5\uD48D\uAD6C\uC5D0\uC11C \uBCF4\uC774\uB294 \uB0B4\uBD80 CRT \uAE54\uB54C\uAE30, \uAD6C\uB9AC \uD3B8\uD5A5 \uCF54\uC77C, \uB179\uC0C9 PCB \uAE30\uD310\uACFC \uC2A4\uD53C\uCEE4 \uCF58\uC744 \uAD6C\uC131\uD588\uC2B5\uB2C8\uB2E4.",[-2.33,0,1.22]],["rice-cooker","\uAF43\uBB34\uB2AC \uBCF4\uC628\uBC25\uC1A5",Xd,16e3,"\uC9C0\uB984 \uC57D 0.32 m \xB7 \uC190\uC7A1\uC774 \uD3EC\uD568 \uC57D 0.37 m","\uC555\uB825\uC774 \uCC28\uBA74 \uAE40\uC774 \uCE58\uC19F\uACE0 \uB69C\uAED1\uACFC \uC190\uC7A1\uC774\uAC00 \uD280\uC5B4 \uC624\uB985\uB2C8\uB2E4.","\uC815\uBA74 \uC911\uC559 \uAF43\uBB34\uB2AC \uB760\xB7\uC2AC\uB86F \uC99D\uAE30\uAD6C\uC640 \uD568\uAED8 \uB69C\uAED1\uC774 \uC5F4\uB9B4 \uB54C \uB4DC\uB7EC\uB098\uB294 \uC218\uC704 \uB208\uAE08 \uB0B4\uC1A5 \uC18D \uC724\uAE30 \uB098\uB294 \uACE0\uBD09 \uD770\uC300\uBC25, \uC2A4\uD14C\uC778\uB9AC\uC2A4 \uC18D\uB69C\uAED1\xB7\uACE0\uBB34 \uD328\uD0B9\xB7\uACBD\uCCA9\uC744 \uAD6C\uD604\uD588\uC2B5\uB2C8\uB2E4.",[.13,0,.76]],["stand-fan","\uC2A4\uD0E0\uB4DC \uC120\uD48D\uAE30",jd,2e4,"\uB192\uC774 \uC57D 1.2 m \xB7 \uB9DD \uC9C0\uB984 0.62 m","\uD130\uBCF4 \uBC84\uD2BC\uC774 \uB20C\uB9AC\uBA74 \uACE0\uAC1C\uB97C \uD754\uB4E4\uACE0 \uBC1B\uCE68\uC774 \uB450 \uBC88 \uB701\uB2C8\uB2E4.","\uB808\uD37C\uB7F0\uC2A4 \uBE44\uC728\uC5D0 \uB9DE\uCD98 \uBBFC\uD2B8 \uB3D4\xB7\uBC18\uD22C\uBA85 \uB0A0\uAC1C\xB720\uC0B4 \uCCA0\uB9DD\uACFC \uD568\uAED8 \uC810\uD504 \uC2DC \uBCF4\uC774\uB294 \uBC11\uBA74 \uC8FC\uCCA0 \uBB34\uAC8C\uCD94\xB7\uCCB4\uACB0 \uBCFC\uD2B8, \uBAA8\uD130 \uB0B4\uBD80 \uAD6C\uB9AC \uCF54\uC77C \uD78C\uD2B8\uC640 \uD68C\uC804\uCD95 \uBD80\uC2F1\uC744 \uBCF4\uAC15\uD588\uC2B5\uB2C8\uB2E4.",[.6,0,-.22]]].map(([i,t,e,n,r,s,a,o])=>({id:i,name:t,create:e,budget:n,size:r,gag:s,difference:a,position:o}));var Le=i=>document.getElementById(i),gh=document.body.dataset.prefix,qd=mh.find(i=>i.id===document.body.dataset.item),Jd=Le("stage"),Ks=Le("scene"),Zn=new Fo({canvas:Ks,antialias:!0,alpha:!1});Zn.setPixelRatio(Math.min(devicePixelRatio,2));Zn.shadowMap.enabled=!0;Zn.shadowMap.type=go;Zn.toneMapping=Hs;Zn.toneMappingExposure=1.04;Zn.outputColorSpace=we;var Pi=new Vi,Yn=new He(32,1,.003,80),er=new zo(Yn,Ks);er.enableDamping=!0;er.maxPolarAngle=Math.PI*.48;var{key:_h}=Ld(Pi,Zn);_h.shadow.intensity=.38;var ts=new se(new Vn(120,120),wt("#e0dfd4"));ts.rotation.x=-Math.PI/2;ts.receiveShadow=!0;ts.position.y=-.012;Pi.add(ts);var nr=new an;nr.name="yard";Pi.add(nr);Se(nr,6.75,.12,4.85,"#b6a083",0,-.072,0);var Vf="#927757",Hf="#aa8b67";for(let i=0;i<10;i++){let t=-3.15+i*.7;pt(nr,.031,.046,.47,Vf,t,.235,-2.24,7)}for(let i of[.18,.36])It(nr,[-3.16,i,-2.24],[3.16,i,-2.24],.026,Hf,6);for(let i=0;i<33;i++){let t=-3.14+i*71%621*.01,e=-2.12+i*31%19*.008,n=.05+i%4*.018;for(let r of[-1,1])It(nr,[t,0,e],[t+r*.025,n,e-.014],.009,"#888b63",3,.001)}var Jn=mh.map(i=>{let t=i.create();Pi.add(t.root);let e=new an;return e.add(Nd(t.root).mesh),Pi.add(e),{...i,api:t,contact:e}}),Wf=Le("list"),Kd=new Map,le=null,$r=!0,ui=!1,vh=null,Qr=!1,Ho=0;for(let i of Jn){let t=document.createElement("button");t.className="row",t.setAttribute("aria-pressed","false");let e=new Image;e.src=gh+"references/"+i.id+".png",e.alt="";let n=document.createElement("b");n.textContent=i.name;let r=document.createElement("small");r.textContent=i.api.triangles.toLocaleString()+" \u25B3",t.append(e,n,r),t.onclick=()=>Xo(i),Wf.append(t),Kd.set(i,t)}function Xf(i){let t=new Set;return i.root.traverse(e=>{e.isGroup&&!["motion",i.root.name].includes(e.name)&&t.add(e.name)}),[...t]}function $s(){let i=new F,t=new F;le?(new Ge().setFromObject(le.api.root).getSize(t),new Ge().setFromObject(le.api.root).getCenter(i)):(i.set(0,.48,-.18),t.set(6.75,2.2,4.8)),le&&Qr&&(le.id==="walker-cart"?(i.z+=.5,t.z+=1.1,t.y=Math.max(t.y,1.24)):le.id==="kimchi"?(i.x=.065,t.x=.78,t.z=.68):(t.multiplyScalar(le.id==="darai"?1.46:1.24),i.y+=t.y*.055));let e=le?Dd(le.id):new F(2.8,3.25,6.45),n=le?Math.max(t.y,t.x/Yn.aspect,t.z*.72/Yn.aspect,(t.x+t.z)*.49):Math.max(4.55,7.05/Yn.aspect),r=(le?1.32:1.13)*n/(2*Math.tan(Ki.degToRad(Yn.fov/2)))+(le?.id==="walker-cart"?.44:0);er.target.copy(i),Yn.position.copy(i).addScaledVector(e.normalize(),r),er.minDistance=r*.2,er.maxDistance=r*3.2,er.update();let s=le?Math.max(n*1.25,1.2):5;Object.assign(_h.shadow.camera,{left:-s,right:s,top:s,bottom:-s}),_h.shadow.camera.updateProjectionMatrix()}function Xo(i){le=i,ui=!1,vh=null,Qr=!1,Ho++;for(let e of Jn)e.api.root.visible=!i||e===i,e.api.root.position.fromArray(i?[0,0,0]:e.position),e.api.root.rotation.y=!i&&e.id==="tiller"?-.68:0,e.contact.position.copy(e.api.root.position),e.contact.rotation.copy(e.api.root.rotation),e.contact.visible=e.api.root.visible,e.api.idleEnabled=$r,e.api.update(0),Kd.get(e).setAttribute("aria-pressed",String(e===i));nr.visible=!i,ts.position.y=i?-6e-4:-.135,Pi.background=new Ut(i?"#eeeee7":"#e2e2d4"),ts.material.color.set(i?"#e3e3d7":"#d4d4c1"),Le("label").textContent=i?i.name:"\uC5F4 \uAC00\uC9C0 \uC18C\uD488\uC774 \uB193\uC778 \uB9C8\uB2F9",Le("gag").textContent=i?"\uAC1C\uADF8!":"\uBAA8\uB450 \uAC1C\uADF8!",Le("explode").hidden=!i,Le("explode").setAttribute("aria-pressed","false"),Le("explode").textContent="\uBD80\uD488 \uD3BC\uCE58\uAE30",Le("stats").textContent=i?i.api.triangles.toLocaleString()+" / "+i.budget.toLocaleString()+" \u25B3":Jn.reduce((e,n)=>e+n.api.triangles,0).toLocaleString()+" \u25B3";let t=Le("detail");if(t.replaceChildren(),i){let e=document.createElement("a");e.href=gh+"references/"+i.id+".png",e.target="_blank";let n=new Image;n.src=e.href,n.alt=i.name+" \uC0DD\uC131 \uB808\uD37C\uB7F0\uC2A4",e.append(n);let r=document.createElement("div"),s=document.createElement("h2");s.textContent=i.name;let a=document.createElement("p");a.className="muted",a.textContent=i.size;let o=document.createElement("p");o.textContent=i.gag;let c=document.createElement("a");c.href=gh+"props/"+i.id+"/"+i.id+".preview.html",c.textContent="\uAC1C\uBCC4 \uBBF8\uB9AC\uBCF4\uAE30";let l=document.createElement("a");l.href=e.href,l.target="_blank",l.textContent="\uB808\uD37C\uB7F0\uC2A4 \uC6D0\uBCF8";let h=document.createElement("details"),u=document.createElement("summary");u.textContent="\uBD80\uD488\uACFC \uB808\uD37C\uB7F0\uC2A4 \uCC28\uC774";let m=document.createElement("p");m.textContent=Xf(i.api).join(" \xB7 ");let p=document.createElement("p");p.textContent=i.difference,h.append(u,p,m),r.append(s,a,o,l,c,h),t.append(e,r)}else{let e=document.createElement("div"),n=document.createElement("h2"),r=document.createElement("p");n.textContent="\uD55C \uB9C8\uB2F9\uC5D0 \uB193\uACE0 \uBCF4\uB294 \uC2E4\uC81C \uD06C\uAE30",r.textContent="\uC18C\uD488\uC744 \uB204\uB974\uBA74 \uAC00\uAE4C\uC774\uC11C \uB3CC\uB824 \uBCF4\uACE0, \uC0DD\uC131 \uC774\uBBF8\uC9C0\uC640 \uAC8C\uC784 \uBAA8\uB378\uC744 \uBE44\uAD50\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",e.append(n,r),t.append(e)}$s()}Le("yard").onclick=()=>Xo(null);Le("gag").onclick=()=>{ui=!1,$d();let i=++Ho;le&&!Qr&&(Qr=!0,$s()),Promise.all((le?[le]:Jn).map(t=>(t.contact.visible=!1,t.api.playGag()))).then(()=>{if(i===Ho)for(let t of le?[le]:Jn)t.contact.visible=t.api.root.visible&&!ui;i===Ho&&Qr&&(Qr=!1,$s())})};Le("idle").onclick=()=>{$r=!$r,Jn.forEach(i=>i.api.idleEnabled=$r),Le("idle").setAttribute("aria-pressed",String($r)),Le("idle").textContent="\uB300\uAE30 \uB3D9\uC791 "+($r?"\uCF1C\uC9D0":"\uAEBC\uC9D0")};function $d(){Le("explode").setAttribute("aria-pressed",String(ui)),Le("explode").textContent=ui?"\uBD80\uD488 \uBAA8\uC73C\uAE30":"\uBD80\uD488 \uD3BC\uCE58\uAE30"}Le("explode").onclick=()=>{ui=!ui,le.contact.visible=!ui,$d()};Le("reset").onclick=$s;var Yd=new zs,Zd=new ot,Wo=null;Ks.addEventListener("pointerdown",i=>Wo=[i.clientX,i.clientY]);Ks.addEventListener("pointerup",i=>{if(!Wo||Math.hypot(i.clientX-Wo[0],i.clientY-Wo[1])>5)return;let t=Ks.getBoundingClientRect();Zd.set(2*(i.clientX-t.left)/t.width-1,1-2*(i.clientY-t.top)/t.height),Yd.setFromCamera(Zd,Yn);let e=[];for(let a of le?[le]:Jn)a.api.root.traverseVisible(o=>{o.isMesh&&e.push(o)});let n=Yd.intersectObjects(e,!1)[0];if(!n)return;let r=n.object;if(le){vh=r.parent.name,Le("label").textContent=le.name+" \xB7 "+vh;return}for(;r.parent&&r.parent!==Pi;)r=r.parent;let s=Jn.find(a=>a.api.root===r);s&&Xo(s)});function Qd(){let{width:i,height:t}=Jd.getBoundingClientRect();Zn.setSize(i,t,!1),Yn.aspect=i/t,Yn.updateProjectionMatrix(),$s()}Qd();Xo(qd?Jn.find(i=>i.id===qd.id):null);new ResizeObserver(Qd).observe(Jd);var fh=0;Zn.setAnimationLoop(i=>{let t=fh?Math.min((i-fh)/1e3,.12):0;fh=i;for(let e of le?[le]:Jn)e.api.update(t);if(le&&ui){let e=new Ge().setFromObject(le.api.root).getCenter(new F);le.api.root.updateMatrixWorld(!0);let n=le.api.root.children[0];n.traverse(r=>{!r.isGroup||r===n||(r.parent===n?r.position.sub(e).multiplyScalar(1.47).add(e):r.position.multiplyScalar(1.29))})}er.update(),Zn.render(Pi,Yn)});})();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
