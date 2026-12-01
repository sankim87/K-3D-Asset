(()=>{var Pi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ii={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Su=0,jl=1,bu=2;var js=1,Mo=2,jr=3,qr=0,We=1,Be=2,Hn=0,qs=1,ql=2,Yl=3,Zl=4,Eu=5;var Yr=100,Tu=101,wu=102,Au=103,Cu=104,Ru=200,Pu=201,Iu=202,Du=203,Lu=204,Nu=205,Uu=206,Fu=207,Ou=208,Bu=209,zu=210,ku=211,Gu=212,Vu=213,Hu=214,Jl=0,Kl=1,$l=2,So=3,Ql=4,tc=5,ec=6,nc=7,Wu=0,Xu=1,ju=2,Pn=0,ic=1,rc=2,sc=3,Ys=4,ac=5,oc=6,lc=7;var cc=300,Zr=301,$i=302,bo=303,Eo=304,Zs=306,Ei=1e3,Ti=1001,Ua=1002,_n=1003,qu=1004;var Js=1005;var He=1006,To=1007;var Qi=1008;var un=1009,hc=1010,uc=1011,Jr=1012,wo=1013,ui=1014,xn=1015,Wn=1016,Ao=1017,Co=1018,Kr=1020,dc=35902,pc=35899,Yu=1021,Zu=1022,In=1023,Di=1026,tr=1027,Ro=1028,Po=1029,$r=1030,mc=1031;var fc=1033,Io=33776,Do=33777,Lo=33778,No=33779,gc=35840,_c=35841,vc=35842,yc=35843,xc=36196,Mc=37492,Sc=37496,bc=37488,Ec=37489,Tc=37490,wc=37491,Ac=37808,Cc=37809,Rc=37810,Pc=37811,Ic=37812,Dc=37813,Lc=37814,Nc=37815,Uc=37816,Fc=37817,Oc=37818,Bc=37819,zc=37820,kc=37821,Gc=36492,Vc=36494,Hc=36495,Wc=36283,Xc=36284,jc=36285,qc=36286;var ys=2300,Fa=2301,Na=2302,Ll=2303,Nl=2400,Ul=2401,Fl=2402;var Ju=0,Ku=1,Dn="",Le="srgb",Xi="srgb-linear",xs="linear",re="srgb";var Wi=7680;var $u=512,Qu=513,td=514,Uo=515,ed=516,nd=517,Fo=518,id=519,Ol=35044;var Yc="300 es",li=2e3,wr=2001;function Pp(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Ms(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function rd(){let r=Ms("canvas");return r.style.display="block",r}var jh={},Ar=null;function Zc(...r){let t="THREE."+r.shift();Ar?Ar("log",t,...r):console.log(t,...r)}function sd(r){let t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=r[1];e&&e.isStackTrace?r[0]+=" "+e.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function At(...r){let t="THREE."+(r=sd(r)).shift();if(Ar)Ar("warn",t,...r);else{let e=r[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...r)}}function wt(...r){let t="THREE."+(r=sd(r)).shift();if(Ar)Ar("error",t,...r);else{let e=r[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...r)}}function Ss(...r){let t=r.join(" ");t in jh||(jh[t]=!0,At(...r))}function ad(r,t,e){return new Promise(function(n,i){setTimeout(function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}},e)})}var od={[Jl]:1,[$l]:6,[Ql]:7,[So]:5,[Kl]:0,[ec]:2,[nc]:4,[tc]:3},zn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n!==void 0&&n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,t);t.target=null}}},ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qh=1234567,Er=Math.PI/180,Cr=180/Math.PI;function er(){let r=4294967295*Math.random()|0,t=4294967295*Math.random()|0,e=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(ke[255&r]+ke[r>>8&255]+ke[r>>16&255]+ke[r>>24&255]+"-"+ke[255&t]+ke[t>>8&255]+"-"+ke[t>>16&15|64]+ke[t>>24&255]+"-"+ke[63&e|128]+ke[e>>8&255]+"-"+ke[e>>16&255]+ke[e>>24&255]+ke[255&n]+ke[n>>8&255]+ke[n>>16&255]+ke[n>>24&255]).toLowerCase()}function Gt(r,t,e){return Math.max(t,Math.min(e,r))}function Bl(r,t){return(r%t+t)%t}function gs(r,t,e){return(1-e)*r+e*t}function br(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Ze(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var nr={DEG2RAD:Er,RAD2DEG:Cr,generateUUID:er,clamp:Gt,euclideanModulo:Bl,mapLinear:function(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)},inverseLerp:function(r,t,e){return r!==t?(e-r)/(t-r):0},lerp:gs,damp:function(r,t,e,n){return gs(r,t,1-Math.exp(-e*n))},pingpong:function(r,t=1){return t-Math.abs(Bl(r,2*t)-t)},smoothstep:function(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t))*r*(3-2*r)},smootherstep:function(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t))*r*r*(r*(6*r-15)+10)},randInt:function(r,t){return r+Math.floor(Math.random()*(t-r+1))},randFloat:function(r,t){return r+Math.random()*(t-r)},randFloatSpread:function(r){return r*(.5-Math.random())},seededRandom:function(r){r!==void 0&&(qh=r);let t=qh+=1831565813;return t=Math.imul(t^t>>>15,1|t),t^=t+Math.imul(t^t>>>7,61|t),((t^t>>>14)>>>0)/4294967296},degToRad:function(r){return r*Er},radToDeg:function(r){return r*Cr},isPowerOfTwo:function(r){return!(r&r-1)&&r!==0},ceilPowerOfTwo:function(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))},floorPowerOfTwo:function(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))},setQuaternionFromProperEuler:function(r,t,e,n,i){let s=Math.cos,a=Math.sin,o=s(e/2),l=a(e/2),c=s((t+n)/2),h=a((t+n)/2),u=s((t-n)/2),p=a((t-n)/2),d=s((n-t)/2),g=a((n-t)/2);switch(i){case"XYX":r.set(o*h,l*u,l*p,o*c);break;case"YZY":r.set(l*p,o*h,l*u,o*c);break;case"ZXZ":r.set(l*u,l*p,o*h,o*c);break;case"XZX":r.set(o*h,l*g,l*d,o*c);break;case"YXY":r.set(l*d,o*h,l*g,o*c);break;case"ZYZ":r.set(l*g,l*d,o*h,o*c);break;default:At("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}},normalize:Ze,denormalize:br},rt=class r{constructor(t=0,e=0){r.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Gt(this.x,t.x,e.x),this.y=Gt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Gt(this.x,t,e),this.y=Gt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Gt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Gt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*i+t.x,this.y=s*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ke=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],p=s[a+0],d=s[a+1],g=s[a+2],m=s[a+3];if(u!==m||l!==p||c!==d||h!==g){let v=l*p+c*d+h*g+u*m;v<0&&(p=-p,d=-d,g=-g,m=-m,v=-v);let f=1-o;if(v<.9995){let _=Math.acos(v),y=Math.sin(_);f=Math.sin(f*_)/y,l=l*f+p*(o=Math.sin(o*_)/y),c=c*f+d*o,h=h*f+g*o,u=u*f+m*o}else{l=l*f+p*o,c=c*f+d*o,h=h*f+g*o,u=u*f+m*o;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[a],p=s[a+1],d=s[a+2],g=s[a+3];return t[e]=o*g+h*u+l*d-c*p,t[e+1]=l*g+h*p+c*u-o*d,t[e+2]=c*g+h*d+o*p-l*u,t[e+3]=h*g-o*u-l*p-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(s/2),p=l(n/2),d=l(i/2),g=l(s/2);switch(a){case"XYZ":this._x=p*h*u+c*d*g,this._y=c*d*u-p*h*g,this._z=c*h*g+p*d*u,this._w=c*h*u-p*d*g;break;case"YXZ":this._x=p*h*u+c*d*g,this._y=c*d*u-p*h*g,this._z=c*h*g-p*d*u,this._w=c*h*u+p*d*g;break;case"ZXY":this._x=p*h*u-c*d*g,this._y=c*d*u+p*h*g,this._z=c*h*g+p*d*u,this._w=c*h*u-p*d*g;break;case"ZYX":this._x=p*h*u-c*d*g,this._y=c*d*u+p*h*g,this._z=c*h*g-p*d*u,this._w=c*h*u+p*d*g;break;case"YZX":this._x=p*h*u+c*d*g,this._y=c*d*u+p*h*g,this._z=c*h*g-p*d*u,this._w=c*h*u-p*d*g;break;case"XZY":this._x=p*h*u-c*d*g,this._y=c*d*u-p*h*g,this._z=c*h*g+p*d*u,this._w=c*h*u+p*d*g;break;default:At("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],p=n+o+u;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(a-i)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(s+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(s-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-i)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Gt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-s*l,this._y=i*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,s=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,s=-s,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class r{constructor(t=0,e=0,n=0){r.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Yh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Yh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-s*i),u=2*(s*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=i+l*u+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Gt(this.x,t.x,e.x),this.y=Gt(this.y,t.y,e.y),this.z=Gt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Gt(this.x,t,e),this.y=Gt(this.y,t,e),this.z=Gt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Gt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return al.copy(this).projectOnVector(t),this.sub(al)}reflect(t){return this.sub(al.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Gt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,4*e)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,3*e)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=2*Math.random()-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},al=new I,Yh=new Ke,zt=class r{constructor(t,e,n,i,s,a,o,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,c)}set(t,e,n,i,s,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],p=n[2],d=n[5],g=n[8],m=i[0],v=i[3],f=i[6],_=i[1],y=i[4],M=i[7],S=i[2],E=i[5],D=i[8];return s[0]=a*m+o*_+l*S,s[3]=a*v+o*y+l*E,s[6]=a*f+o*M+l*D,s[1]=c*m+h*_+u*S,s[4]=c*v+h*y+u*E,s[7]=c*f+h*M+u*D,s[2]=p*m+d*_+g*S,s[5]=p*v+d*y+g*E,s[8]=p*f+d*M+g*D,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*s*h+n*o*l+i*s*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,p=o*l-h*s,d=c*s-a*l,g=e*u+n*p+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/g;return t[0]=u*m,t[1]=(i*c-h*n)*m,t[2]=(o*n-i*a)*m,t[3]=p*m,t[4]=(h*e-i*l)*m,t[5]=(i*s-o*e)*m,t[6]=d*m,t[7]=(n*l-c*e)*m,t[8]=(a*e-n*s)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ol.makeScale(t,e)),this}rotate(t){return this.premultiply(ol.makeRotation(-t)),this}translate(t,e){return this.premultiply(ol.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ol=new zt,Zh=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jh=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ip(){let r={enabled:!0,workingColorSpace:Xi,spaces:{},convert:function(i,s,a){return this.enabled!==!1&&s!==a&&s&&a&&(this.spaces[s].transfer===re&&(i.r=oi(i.r),i.g=oi(i.g),i.b=oi(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===re&&(i.r=Tr(i.r),i.g=Tr(i.g),i.b=Tr(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===""?xs:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return Ss("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return Ss("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Xi]:{primaries:t,whitePoint:n,transfer:xs,toXYZ:Zh,fromXYZ:Jh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Le},outputColorSpaceConfig:{drawingBufferColorSpace:Le}},[Le]:{primaries:t,whitePoint:n,transfer:re,toXYZ:Zh,fromXYZ:Jh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Le}}}),r}var ee=Ip();function oi(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function Tr(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var ur,Oa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ur===void 0&&(ur=Ms("canvas")),ur.width=t.width,ur.height=t.height;let i=ur.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=ur}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ms("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=255*oi(s[a]/255);return n.putImageData(i,0,0),e}if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(255*oi(e[n]/255)):e[n]=oi(e[n]);return{data:e,width:t.width,height:t.height}}return At("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Dp=0,Rr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=er(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(ll(i[a].image)):s.push(ll(i[a]))}else s=ll(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function ll(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Oa.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(At("Texture: Unable to serialize Texture."),{})}var Lp=0,cl=new I,Je=class r extends zn{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=1001,i=1001,s=1006,a=1008,o=1023,l=1009,c=r.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=er(),this.name="",this.source=new Rr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(cl).x}get height(){return this.source.getSize(cl).y}get depth(){return this.source.getSize(cl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){At(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];i!==void 0?i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n:At(`Texture.setValues(): property '${e}' does not exist.`)}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==cc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ei:t.x=t.x-Math.floor(t.x);break;case Ti:t.x=t.x<0?0:1;break;case Ua:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x)}if(t.y<0||t.y>1)switch(this.wrapT){case Ei:t.y=t.y-Math.floor(t.y);break;case Ti:t.y=t.y<0?0:1;break;case Ua:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y)}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Je.DEFAULT_IMAGE=null,Je.DEFAULT_MAPPING=cc,Je.DEFAULT_ANISOTROPY=1;var ue=class r{constructor(t=0,e=0,n=0,i=1){r.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,l=t.elements,c=l[0],h=l[4],u=l[8],p=l[1],d=l[5],g=l[9],m=l[2],v=l[6],f=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-m)<.01&&Math.abs(g-v)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+m)<.1&&Math.abs(g+v)<.1&&Math.abs(c+d+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,M=(d+1)/2,S=(f+1)/2,E=(h+p)/4,D=(u+m)/4,T=(g+v)/4;return y>M&&y>S?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=E/n,s=D/n):M>S?M<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(M),n=E/i,s=T/i):S<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(S),n=D/s,i=T/s),this.set(n,i,s,e),this}let _=Math.sqrt((v-g)*(v-g)+(u-m)*(u-m)+(p-h)*(p-h));return Math.abs(_)<.001&&(_=1),this.x=(v-g)/_,this.y=(u-m)/_,this.z=(p-h)/_,this.w=Math.acos((c+d+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Gt(this.x,t.x,e.x),this.y=Gt(this.y,t.y,e.y),this.z=Gt(this.z,t.z,e.z),this.w=Gt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Gt(this.x,t,e),this.y=Gt(this.y,t,e),this.z=Gt(this.z,t,e),this.w=Gt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Gt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ba=class extends zn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:He,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ue(0,0,t,e),this.scissorTest=!1,this.viewport=new ue(0,0,t,e),this.textures=[];let i={width:t,height:e,depth:n.depth},s=new Je(i),a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:He,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Rr(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ln=class extends Ba{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},bs=class extends Je{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=_n,this.minFilter=_n,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var za=class extends Je{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=_n,this.minFilter=_n,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vt=class r{constructor(t,e,n,i,s,a,o,l,c,h,u,p,d,g,m,v){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,c,h,u,p,d,g,m,v)}set(t,e,n,i,s,a,o,l,c,h,u,p,d,g,m,v){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=i,f[1]=s,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=p,f[3]=d,f[7]=g,f[11]=m,f[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinant()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinant()===0)return this.identity();let e=this.elements,n=t.elements,i=1/dr.setFromMatrixColumn(t,0).length(),s=1/dr.setFromMatrixColumn(t,1).length(),a=1/dr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let p=a*h,d=a*u,g=o*h,m=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=p-m*c,e[9]=-o*l,e[2]=m-p*c,e[6]=g+d*c,e[10]=a*l}else if(t.order==="YXZ"){let p=l*h,d=l*u,g=c*h,m=c*u;e[0]=p+m*o,e[4]=g*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=m+p*o,e[10]=a*l}else if(t.order==="ZXY"){let p=l*h,d=l*u,g=c*h,m=c*u;e[0]=p-m*o,e[4]=-a*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=m-p*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let p=a*h,d=a*u,g=o*h,m=o*u;e[0]=l*h,e[4]=g*c-d,e[8]=p*c+m,e[1]=l*u,e[5]=m*c+p,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let p=a*l,d=a*c,g=o*l,m=o*c;e[0]=l*h,e[4]=m-p*u,e[8]=g*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+g,e[10]=p-m*u}else if(t.order==="XZY"){let p=a*l,d=a*c,g=o*l,m=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=p*u+m,e[5]=a*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*h,e[10]=m*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Np,t,Up)}lookAt(t,e,n){let i=this.elements;return sn.subVectors(t,e),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),gi.crossVectors(n,sn),gi.lengthSq()===0&&(Math.abs(n.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),gi.crossVectors(n,sn)),gi.normalize(),oa.crossVectors(sn,gi),i[0]=gi.x,i[4]=oa.x,i[8]=sn.x,i[1]=gi.y,i[5]=oa.y,i[9]=sn.y,i[2]=gi.z,i[6]=oa.z,i[10]=sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],p=n[9],d=n[13],g=n[2],m=n[6],v=n[10],f=n[14],_=n[3],y=n[7],M=n[11],S=n[15],E=i[0],D=i[4],T=i[8],x=i[12],A=i[1],L=i[5],U=i[9],R=i[13],N=i[2],O=i[6],B=i[10],G=i[14],Q=i[3],Y=i[7],tt=i[11],ht=i[15];return s[0]=a*E+o*A+l*N+c*Q,s[4]=a*D+o*L+l*O+c*Y,s[8]=a*T+o*U+l*B+c*tt,s[12]=a*x+o*R+l*G+c*ht,s[1]=h*E+u*A+p*N+d*Q,s[5]=h*D+u*L+p*O+d*Y,s[9]=h*T+u*U+p*B+d*tt,s[13]=h*x+u*R+p*G+d*ht,s[2]=g*E+m*A+v*N+f*Q,s[6]=g*D+m*L+v*O+f*Y,s[10]=g*T+m*U+v*B+f*tt,s[14]=g*x+m*R+v*G+f*ht,s[3]=_*E+y*A+M*N+S*Q,s[7]=_*D+y*L+M*O+S*Y,s[11]=_*T+y*U+M*B+S*tt,s[15]=_*x+y*R+M*G+S*ht,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],p=t[10],d=t[14],g=t[3],m=t[7],v=t[11],f=t[15],_=l*d-c*p,y=o*d-c*u,M=o*p-l*u,S=a*d-c*h,E=a*p-l*h,D=a*u-o*h;return e*(m*_-v*y+f*M)-n*(g*_-v*S+f*E)+i*(g*y-m*S+f*D)-s*(g*M-m*E+v*D)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],p=t[10],d=t[11],g=t[12],m=t[13],v=t[14],f=t[15],_=e*o-n*a,y=e*l-i*a,M=e*c-s*a,S=n*l-i*o,E=n*c-s*o,D=i*c-s*l,T=h*m-u*g,x=h*v-p*g,A=h*f-d*g,L=u*v-p*m,U=u*f-d*m,R=p*f-d*v,N=_*R-y*U+M*L+S*A-E*x+D*T;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/N;return t[0]=(o*R-l*U+c*L)*O,t[1]=(i*U-n*R-s*L)*O,t[2]=(m*D-v*E+f*S)*O,t[3]=(p*E-u*D-d*S)*O,t[4]=(l*A-a*R-c*x)*O,t[5]=(e*R-i*A+s*x)*O,t[6]=(v*M-g*D-f*y)*O,t[7]=(h*D-p*M+d*y)*O,t[8]=(a*U-o*A+c*T)*O,t[9]=(n*A-e*U-s*T)*O,t[10]=(g*E-m*M+f*_)*O,t[11]=(u*M-h*E-d*_)*O,t[12]=(o*x-a*L-l*T)*O,t[13]=(e*L-n*x+i*T)*O,t[14]=(m*y-g*S-v*_)*O,t[15]=(h*S-u*y+p*_)*O,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,a){return this.set(1,n,s,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,u=o+o,p=s*c,d=s*h,g=s*u,m=a*h,v=a*u,f=o*u,_=l*c,y=l*h,M=l*u,S=n.x,E=n.y,D=n.z;return i[0]=(1-(m+f))*S,i[1]=(d+M)*S,i[2]=(g-y)*S,i[3]=0,i[4]=(d-M)*E,i[5]=(1-(p+f))*E,i[6]=(v+_)*E,i[7]=0,i[8]=(g+y)*D,i[9]=(v-_)*D,i[10]=(1-(p+m))*D,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinant();if(s===0)return n.set(1,1,1),e.identity(),this;let a=dr.set(i[0],i[1],i[2]).length(),o=dr.set(i[4],i[5],i[6]).length(),l=dr.set(i[8],i[9],i[10]).length();s<0&&(a=-a),wn.copy(this);let c=1/a,h=1/o,u=1/l;return wn.elements[0]*=c,wn.elements[1]*=c,wn.elements[2]*=c,wn.elements[4]*=h,wn.elements[5]*=h,wn.elements[6]*=h,wn.elements[8]*=u,wn.elements[9]*=u,wn.elements[10]*=u,e.setFromRotationMatrix(wn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,s,a,o=2e3,l=!1){let c=this.elements,h=2*s/(e-t),u=2*s/(n-i),p=(e+t)/(e-t),d=(n+i)/(n-i),g,m;if(l)g=s/(a-s),m=a*s/(a-s);else if(o===li)g=-(a+s)/(a-s),m=-2*a*s/(a-s);else{if(o!==wr)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);g=-a/(a-s),m=-a*s/(a-s)}return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,a,o=2e3,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-i),p=-(e+t)/(e-t),d=-(n+i)/(n-i),g,m;if(l)g=1/(a-s),m=a/(a-s);else if(o===li)g=-2/(a-s),m=-(a+s)/(a-s);else{if(o!==wr)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);g=-1/(a-s),m=-s/(a-s)}return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},dr=new I,wn=new Vt,Np=new I(0,0,0),Up=new I(1,1,1),gi=new I,oa=new I,sn=new I,Kh=new Vt,$h=new Ke,vn=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],p=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(Gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Gt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Gt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Gt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Gt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:At("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Kh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Kh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $h.setFromEuler(this),this.setFromQuaternion($h,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vn.DEFAULT_ORDER="XYZ";var Pr=class{constructor(){this.mask=1}set(t){this.mask=1<<t>>>0}enable(t){this.mask|=1<<t}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t}disable(t){this.mask&=~(1<<t)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return!!(this.mask&1<<t)}},Fp=0,Qh=new I,pr=new Ke,ei=new Vt,la=new I,cs=new I,Op=new I,Bp=new Ke,tu=new I(1,0,0),eu=new I(0,1,0),nu=new I(0,0,1),iu={type:"added"},zp={type:"removed"},mr={type:"childadded",child:null},hl={type:"childremoved",child:null},Ne=class r extends zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=er(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new I,e=new vn,n=new Ke,i=new I(1,1,1);e._onChange(function(){n.setFromEuler(e,!1)}),n._onChange(function(){e.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Vt},normalMatrix:{value:new zt}}),this.matrix=new Vt,this.matrixWorld=new Vt,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return pr.setFromAxisAngle(t,e),this.quaternion.multiply(pr),this}rotateOnWorldAxis(t,e){return pr.setFromAxisAngle(t,e),this.quaternion.premultiply(pr),this}rotateX(t){return this.rotateOnAxis(tu,t)}rotateY(t){return this.rotateOnAxis(eu,t)}rotateZ(t){return this.rotateOnAxis(nu,t)}translateOnAxis(t,e){return Qh.copy(t).applyQuaternion(this.quaternion),this.position.add(Qh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(tu,t)}translateY(t){return this.translateOnAxis(eu,t)}translateZ(t){return this.translateOnAxis(nu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?la.copy(t):la.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),cs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt(cs,la,this.up):ei.lookAt(la,cs,this.up),this.quaternion.setFromRotationMatrix(ei),i&&(ei.extractRotation(i.matrixWorld),pr.setFromRotationMatrix(ei),this.quaternion.premultiply(pr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(wt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(iu),mr.child=t,this.dispatchEvent(mr),mr.child=null):wt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(zp),hl.child=t,this.dispatchEvent(hl),hl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(iu),mr.child=t,this.dispatchEvent(mr),mr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let s=this.children[n].getObjectByProperty(t,e);if(s!==void 0)return s}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cs,t,Op),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cs,Bp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),this.static!==!1&&(i.static=this.static),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),p=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),t.pivot!==null&&(this.pivot=t.pivot.clone()),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};Ne.DEFAULT_UP=new I(0,1,0),Ne.DEFAULT_MATRIX_AUTO_UPDATE=!0,Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ve=class extends Ne{constructor(){super(),this.isGroup=!0,this.type="Group"}},kp={type:"move"},Ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let m of t.hand.values()){let v=e.getJointPose(m,n),f=this._getHandJoint(c,m);v!==null&&(f.matrix.fromArray(v.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=v.radius),f.visible=v!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&p>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(kp)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ve;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ld={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_i={h:0,s:0,l:0},ca={h:0,s:0,l:0};function ul(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+6*(t-r)*e:e<.5?t:e<2/3?r+6*(t-r)*(2/3-e):r}var Dt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Le){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(255&t)/255,ee.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ee.workingColorSpace){if(t=Bl(t,1),e=Gt(e,0,1),n=Gt(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=ul(a,s,t+1/3),this.g=ul(a,s,t),this.b=ul(a,s,t-1/3)}return ee.colorSpaceToWorking(this,i),this}setStyle(t,e=Le){function n(s){s!==void 0&&parseFloat(s)<1&&At("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:At("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);At("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Le){let n=ld[t.toLowerCase()];return n!==void 0?this.setHex(n,e):At("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=oi(t.r),this.g=oi(t.g),this.b=oi(t.b),this}copyLinearToSRGB(t){return this.r=Tr(t.r),this.g=Tr(t.g),this.b=Tr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Le){return ee.workingToColorSpace(Ge.copy(this),t),65536*Math.round(Gt(255*Ge.r,0,255))+256*Math.round(Gt(255*Ge.g,0,255))+Math.round(Gt(255*Ge.b,0,255))}getHexString(t=Le){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.workingToColorSpace(Ge.copy(this),e);let n=Ge.r,i=Ge.g,s=Ge.b,a=Math.max(n,i,s),o=Math.min(n,i,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.workingToColorSpace(Ge.copy(this),e),t.r=Ge.r,t.g=Ge.g,t.b=Ge.b,t}getStyle(t=Le){ee.workingToColorSpace(Ge.copy(this),t);let e=Ge.r,n=Ge.g,i=Ge.b;return t!==Le?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*e)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(t,e,n){return this.getHSL(_i),this.setHSL(_i.h+t,_i.s+e,_i.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(_i),t.getHSL(ca);let n=gs(_i.h,ca.h,e),i=gs(_i.s,ca.s,e),s=gs(_i.l,ca.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ge=new Dt;Dt.NAMES=ld;var Dr=class r{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Dt(t),this.density=e}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ji=class extends Ne{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},An=new I,ni=new I,dl=new I,ii=new I,fr=new I,gr=new I,ru=new I,pl=new I,ml=new I,fl=new I,gl=new ue,_l=new ue,vl=new ue,ai=class r{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),An.subVectors(t,e),i.cross(An);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){An.subVectors(i,e),ni.subVectors(n,e),dl.subVectors(t,e);let a=An.dot(An),o=An.dot(ni),l=An.dot(dl),c=ni.dot(ni),h=ni.dot(dl),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let p=1/u,d=(c*l-o*h)*p,g=(a*h-o*l)*p;return s.set(1-d-g,g,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ii)!==null&&ii.x>=0&&ii.y>=0&&ii.x+ii.y<=1}static getInterpolation(t,e,n,i,s,a,o,l){return this.getBarycoord(t,e,n,i,ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ii.x),l.addScaledVector(a,ii.y),l.addScaledVector(o,ii.z),l)}static getInterpolatedAttribute(t,e,n,i,s,a){return gl.setScalar(0),_l.setScalar(0),vl.setScalar(0),gl.fromBufferAttribute(t,e),_l.fromBufferAttribute(t,n),vl.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(gl,s.x),a.addScaledVector(_l,s.y),a.addScaledVector(vl,s.z),a}static isFrontFacing(t,e,n,i){return An.subVectors(n,e),ni.subVectors(t,e),An.cross(ni).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return An.subVectors(this.c,this.b),ni.subVectors(this.a,this.b),.5*An.cross(ni).length()}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,a,o;fr.subVectors(i,n),gr.subVectors(s,n),pl.subVectors(t,n);let l=fr.dot(pl),c=gr.dot(pl);if(l<=0&&c<=0)return e.copy(n);ml.subVectors(t,i);let h=fr.dot(ml),u=gr.dot(ml);if(h>=0&&u<=h)return e.copy(i);let p=l*u-h*c;if(p<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(fr,a);fl.subVectors(t,s);let d=fr.dot(fl),g=gr.dot(fl);if(g>=0&&d<=g)return e.copy(s);let m=d*c-l*g;if(m<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(gr,o);let v=h*g-d*u;if(v<=0&&u-h>=0&&d-g>=0)return ru.subVectors(s,i),o=(u-h)/(u-h+(d-g)),e.copy(i).addScaledVector(ru,o);let f=1/(v+m+p);return a=m*f,o=p*f,e.copy(n).addScaledVector(fr,a).addScaledVector(gr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ae=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Cn):Cn.fromBufferAttribute(s,a),Cn.applyMatrix4(t.matrixWorld),this.expandByPoint(Cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ha.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ha.copy(n.boundingBox)),ha.applyMatrix4(t.matrixWorld),this.union(ha)}let i=t.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Cn),Cn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(hs),ua.subVectors(this.max,hs),_r.subVectors(t.a,hs),vr.subVectors(t.b,hs),yr.subVectors(t.c,hs),vi.subVectors(vr,_r),yi.subVectors(yr,vr),ki.subVectors(_r,yr);let e=[0,-vi.z,vi.y,0,-yi.z,yi.y,0,-ki.z,ki.y,vi.z,0,-vi.x,yi.z,0,-yi.x,ki.z,0,-ki.x,-vi.y,vi.x,0,-yi.y,yi.x,0,-ki.y,ki.x,0];return!!yl(e,_r,vr,yr,ua)&&(e=[1,0,0,0,1,0,0,0,1],!!yl(e,_r,vr,yr,ua)&&(da.crossVectors(vi,yi),e=[da.x,da.y,da.z],yl(e,_r,vr,yr,ua)))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=.5*this.getSize(Cn).length()),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()||(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ri)),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ri=[new I,new I,new I,new I,new I,new I,new I,new I],Cn=new I,ha=new Ae,_r=new I,vr=new I,yr=new I,vi=new I,yi=new I,ki=new I,hs=new I,ua=new I,da=new I,Gi=new I;function yl(r,t,e,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){Gi.fromArray(r,s);let o=i.x*Math.abs(Gi.x)+i.y*Math.abs(Gi.y)+i.z*Math.abs(Gi.z),l=t.dot(Gi),c=e.dot(Gi),h=n.dot(Gi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Sf=Gp();function Gp(){let r=new ArrayBuffer(4),t=new Float32Array(r),e=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,i[l]=24,i[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,i[l]=-c-1,i[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,i[l]=13,i[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,i[l]=24,i[256|l]=24):(n[l]=31744,n[256|l]=64512,i[l]=13,i[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:a,offsetTable:o}}var Se=new I,pa=new rt,Vp=0,en=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ol,this.updateRanges=[],this.gpuType=xn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)pa.fromBufferAttribute(this,e),pa.applyMatrix3(t),this.setXY(e,pa.x,pa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=br(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ze(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=br(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=br(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=br(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=br(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),n=Ze(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),n=Ze(n,this.array),i=Ze(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),n=Ze(n,this.array),i=Ze(i,this.array),s=Ze(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ol&&(t.usage=this.usage),t}};var Es=class extends en{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ts=class extends en{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Tt=class extends en{constructor(t,e,n){super(new Float32Array(t),e,n)}},Hp=new Ae,us=new I,xl=new I,yn=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Hp.setFromPoints(t).getCenter(n);let i=0;for(let s=0,a=t.length;s<a;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;us.subVectors(t,this.center);let e=us.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=.5*(n-this.radius);this.center.addScaledVector(us,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(us.copy(t.center).add(xl)),this.expandByPoint(us.copy(t.center).sub(xl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Wp=0,fn=new Vt,Ml=new Ne,xr=new I,an=new Ae,ds=new Ae,De=new I,le=class r extends zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=er(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new((function(e){for(let n=e.length-1;n>=0;--n)if(e[n]>=65535)return!0;return!1})(t)?Ts:Es)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new zt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return fn.makeRotationFromQuaternion(t),this.applyMatrix4(fn),this}rotateX(t){return fn.makeRotationX(t),this.applyMatrix4(fn),this}rotateY(t){return fn.makeRotationY(t),this.applyMatrix4(fn),this}rotateZ(t){return fn.makeRotationZ(t),this.applyMatrix4(fn),this}translate(t,e,n){return fn.makeTranslation(t,e,n),this.applyMatrix4(fn),this}scale(t,e,n){return fn.makeScale(t,e,n),this.applyMatrix4(fn),this}lookAt(t){return Ml.lookAt(t),Ml.updateMatrix(),this.applyMatrix4(Ml.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xr).negate(),this.translate(xr.x,xr.y,xr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Tt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&At("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ae);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)return wt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];an.setFromBufferAttribute(s),this.morphTargetsRelative?(De.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(De),De.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(De)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&wt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)return wt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new I,1/0);if(t){let n=this.boundingSphere.center;if(an.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];ds.setFromBufferAttribute(o),this.morphTargetsRelative?(De.addVectors(an.min,ds.min),an.expandByPoint(De),De.addVectors(an.max,ds.max),an.expandByPoint(De)):(an.expandByPoint(ds.min),an.expandByPoint(ds.max))}an.getCenter(n);let i=0;for(let s=0,a=t.count;s<a;s++)De.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(De));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)De.fromBufferAttribute(o,c),l&&(xr.fromBufferAttribute(t,c),De.add(xr)),i=Math.max(i,n.distanceToSquared(De))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&wt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0)return void wt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new en(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let T=0;T<n.count;T++)o[T]=new I,l[T]=new I;let c=new I,h=new I,u=new I,p=new rt,d=new rt,g=new rt,m=new I,v=new I;function f(T,x,A){c.fromBufferAttribute(n,T),h.fromBufferAttribute(n,x),u.fromBufferAttribute(n,A),p.fromBufferAttribute(s,T),d.fromBufferAttribute(s,x),g.fromBufferAttribute(s,A),h.sub(c),u.sub(c),d.sub(p),g.sub(p);let L=1/(d.x*g.y-g.x*d.y);isFinite(L)&&(m.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(L),v.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(L),o[T].add(m),o[x].add(m),o[A].add(m),l[T].add(v),l[x].add(v),l[A].add(v))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let T=0,x=_.length;T<x;++T){let A=_[T],L=A.start;for(let U=L,R=L+A.count;U<R;U+=3)f(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let y=new I,M=new I,S=new I,E=new I;function D(T){S.fromBufferAttribute(i,T),E.copy(S);let x=o[T];y.copy(x),y.sub(S.multiplyScalar(S.dot(x))).normalize(),M.crossVectors(E,x);let A=M.dot(l[T])<0?-1:1;a.setXYZW(T,y.x,y.y,y.z,A)}for(let T=0,x=_.length;T<x;++T){let A=_[T],L=A.start;for(let U=L,R=L+A.count;U<R;U+=3)D(t.getX(U+0)),D(t.getX(U+1)),D(t.getX(U+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new en(new Float32Array(3*e.count),3),this.setAttribute("normal",n);else for(let p=0,d=n.count;p<d;p++)n.setXYZ(p,0,0,0);let i=new I,s=new I,a=new I,o=new I,l=new I,c=new I,h=new I,u=new I;if(t)for(let p=0,d=t.count;p<d;p+=3){let g=t.getX(p+0),m=t.getX(p+1),v=t.getX(p+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,m),a.fromBufferAttribute(e,v),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,m),c.fromBufferAttribute(n,v),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(v,c.x,c.y,c.z)}else for(let p=0,d=e.count;p<d;p+=3)i.fromBufferAttribute(e,p+0),s.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)De.fromBufferAttribute(t,e),De.normalize(),t.setXYZ(e,De.x,De.y,De.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,p=new c.constructor(l.length*h),d=0,g=0;for(let m=0,v=l.length;m<v;m++){d=o.isInterleavedBufferAttribute?l[m]*o.data.stride+o.offset:l[m]*h;for(let f=0;f<h;f++)p[g++]=c[d++]}return new en(p,h,u)}if(this.index===null)return At("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let o in i){let l=t(i[o],n);e.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let p=t(c[h],n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],u=s[c];for(let p=0,d=u.length;p<d;p++)h.push(u[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};var bf=new I;var Xp=0,ci=class extends zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=er(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wi,this.stencilZFail=Wi,this.stencilZPass=Wi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){At(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];i!==void 0?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n:At(`Material: '${e}' is not a property of THREE.${this.type}.`)}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function i(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Wi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Wi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Wi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),e){let s=i(t.textures),a=i(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ef=new I,Tf=new I,wf=new I,Af=new rt,Cf=new rt,Rf=new Vt,Pf=new I,If=new I,Df=new I,Lf=new rt,Nf=new rt,Uf=new rt;var Ff=new I,Of=new I;var si=new I,Sl=new I,ma=new I,xi=new I,bl=new I,fa=new I,El=new I,kn=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,si)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=si.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(si.copy(this.origin).addScaledVector(this.direction,e),si.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Sl.copy(t).add(e).multiplyScalar(.5),ma.copy(e).sub(t).normalize(),xi.copy(this.origin).sub(Sl);let s=.5*t.distanceTo(e),a=-this.direction.dot(ma),o=xi.dot(this.direction),l=-xi.dot(ma),c=xi.lengthSq(),h=Math.abs(1-a*a),u,p,d,g;if(h>0)if(u=a*l-o,p=a*o-l,g=s*h,u>=0)if(p>=-g)if(p<=g){let m=1/h;u*=m,p*=m,d=u*(u+a*p+2*o)+p*(a*u+p+2*l)+c}else p=s,u=Math.max(0,-(a*p+o)),d=-u*u+p*(p+2*l)+c;else p=-s,u=Math.max(0,-(a*p+o)),d=-u*u+p*(p+2*l)+c;else p<=-g?(u=Math.max(0,-(-a*s+o)),p=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+p*(p+2*l)+c):p<=g?(u=0,p=Math.min(Math.max(-s,-l),s),d=p*(p+2*l)+c):(u=Math.max(0,-(a*s+o)),p=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+p*(p+2*l)+c);else p=a>0?-s:s,u=Math.max(0,-(a*p+o)),d=-u*u+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Sl).addScaledVector(ma,p),d}intersectSphere(t,e){si.subVectors(t.center,this.origin);let n=si.dot(this.direction),i=si.dot(si)-n*n,s=t.radius*t.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return!(t.radius<0)&&this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0?!0:t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,i=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,i=(t.min.x-p.x)*c),h>=0?(s=(t.min.y-p.y)*h,a=(t.max.y-p.y)*h):(s=(t.max.y-p.y)*h,a=(t.min.y-p.y)*h),n>a||s>i?null:((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-p.z)*u,l=(t.max.z-p.z)*u):(o=(t.max.z-p.z)*u,l=(t.min.z-p.z)*u),n>l||o>i?null:((o>n||n!=n)&&(n=o),(l<i||i!=i)&&(i=l),i<0?null:this.at(n>=0?n:i,e)))}intersectsBox(t){return this.intersectBox(t,si)!==null}intersectTriangle(t,e,n,i,s){bl.subVectors(e,t),fa.subVectors(n,t),El.crossVectors(bl,fa);let a,o=this.direction.dot(El);if(o>0){if(i)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}xi.subVectors(this.origin,t);let l=a*this.direction.dot(fa.crossVectors(xi,fa));if(l<0)return null;let c=a*this.direction.dot(bl.cross(xi));if(c<0||l+c>o)return null;let h=-a*xi.dot(El);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qi=class extends ci{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},su=new Vt,Vi=new kn,ga=new yn,au=new I,_a=new I,va=new I,ya=new I,Tl=new I,xa=new I,ou=new I,Ma=new I,ae=class extends Ne{constructor(t=new le,e=new qi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,e=Object.keys(t);if(e.length>0){let n=t[e[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(s&&o){xa.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],u=s[l];h!==0&&(Tl.fromBufferAttribute(u,t),a?xa.addScaledVector(Tl,h):xa.addScaledVector(Tl.sub(e),h))}e.add(xa)}return e}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),ga.copy(n.boundingSphere),ga.applyMatrix4(s),Vi.copy(t.ray).recast(t.near),ga.containsPoint(Vi.origin)===!1&&(Vi.intersectSphere(ga,au)===null||Vi.origin.distanceToSquared(au)>(t.far-t.near)**2))return;su.copy(s).invert(),Vi.copy(t.ray).applyMatrix4(su),n.boundingBox!==null&&Vi.intersectsBox(n.boundingBox)===!1||this._computeIntersections(t,e,Vi)}}_computeIntersections(t,e,n){let i,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,p=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,m=p.length;g<m;g++){let v=p[g],f=a[v.materialIndex];for(let _=Math.max(v.start,d.start),y=Math.min(o.count,Math.min(v.start+v.count,d.start+d.count));_<y;_+=3)i=Sa(this,f,t,n,c,h,u,o.getX(_),o.getX(_+1),o.getX(_+2)),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=v.materialIndex,e.push(i))}else for(let g=Math.max(0,d.start),m=Math.min(o.count,d.start+d.count);g<m;g+=3)i=Sa(this,a,t,n,c,h,u,o.getX(g),o.getX(g+1),o.getX(g+2)),i&&(i.faceIndex=Math.floor(g/3),e.push(i));else if(l!==void 0)if(Array.isArray(a))for(let g=0,m=p.length;g<m;g++){let v=p[g],f=a[v.materialIndex];for(let _=Math.max(v.start,d.start),y=Math.min(l.count,Math.min(v.start+v.count,d.start+d.count));_<y;_+=3)i=Sa(this,f,t,n,c,h,u,_,_+1,_+2),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=v.materialIndex,e.push(i))}else for(let g=Math.max(0,d.start),m=Math.min(l.count,d.start+d.count);g<m;g+=3)i=Sa(this,a,t,n,c,h,u,g,g+1,g+2),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}};function Sa(r,t,e,n,i,s,a,o,l,c){r.getVertexPosition(o,_a),r.getVertexPosition(l,va),r.getVertexPosition(c,ya);let h=(function(u,p,d,g,m,v,f,_){let y;if(y=p.side===1?g.intersectTriangle(f,v,m,!0,_):g.intersectTriangle(m,v,f,p.side===0,_),y===null)return null;Ma.copy(_),Ma.applyMatrix4(u.matrixWorld);let M=d.ray.origin.distanceTo(Ma);return M<d.near||M>d.far?null:{distance:M,point:Ma.clone(),object:u}})(r,t,e,n,_a,va,ya,ou);if(h){let u=new I;ai.getBarycoord(ou,_a,va,ya,u),i&&(h.uv=ai.getInterpolatedAttribute(i,o,l,c,u,new rt)),s&&(h.uv1=ai.getInterpolatedAttribute(s,o,l,c,u,new rt)),a&&(h.normal=ai.getInterpolatedAttribute(a,o,l,c,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new I,materialIndex:0};ai.getNormal(_a,va,ya,p.normal),h.face=p,h.barycoord=u}return h}var Bf=new I,zf=new ue,kf=new ue,Gf=new I,Vf=new Vt,Hf=new I,Wf=new yn,Xf=new Vt,jf=new kn;var ws=class extends Je{constructor(t=null,e=1,n=1,i,s,a,o,l,c=1003,h=1003,u,p){super(null,a,o,l,c,h,i,s,u,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},qf=new Vt,Yf=new Vt;var As=class extends en{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Mr=new Vt,lu=new Vt,ba=[],cu=new Ae,jp=new Vt,ps=new ae,ms=new yn,Cs=class extends ae{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new As(new Float32Array(16*n),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,jp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ae),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Mr),cu.copy(t.boundingBox).applyMatrix4(Mr),this.boundingBox.union(cu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new yn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Mr),ms.copy(t.boundingSphere).applyMatrix4(Mr),this.boundingSphere.union(ms)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=t.previousInstanceMatrix.clone()),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,3*t)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,16*t)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=t*(n.length+1)+1;for(let a=0;a<n.length;a++)n[a]=i[s+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(ps.geometry=this.geometry,ps.material=this.material,ps.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ms.copy(this.boundingSphere),ms.applyMatrix4(n),t.ray.intersectsSphere(ms)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Mr),lu.multiplyMatrices(n,Mr),ps.matrixWorld=lu,ps.raycast(t,ba);for(let a=0,o=ba.length;a<o;a++){let l=ba[a];l.instanceId=s,l.object=this,e.push(l)}ba.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new As(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),e.toArray(this.instanceColor.array,3*t)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,16*t)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ws(new Float32Array(i*this.count),i,this.count,Ro,xn));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},wl=new I,qp=new I,Yp=new zt,gn=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=wl.subVectors(n,e).cross(qp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(wl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Yp.getNormalMatrix(t),i=this.coplanarPoint(wl).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Hi=new yn,Zp=new rt(.5,.5),Ea=new I,wi=class{constructor(t=new gn,e=new gn,n=new gn,i=new gn,s=new gn,a=new gn){this.planes=[t,e,n,i,s,a]}set(t,e,n,i,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2e3,n=!1){let i=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],u=s[5],p=s[6],d=s[7],g=s[8],m=s[9],v=s[10],f=s[11],_=s[12],y=s[13],M=s[14],S=s[15];if(i[0].setComponents(c-a,d-h,f-g,S-_).normalize(),i[1].setComponents(c+a,d+h,f+g,S+_).normalize(),i[2].setComponents(c+o,d+u,f+m,S+y).normalize(),i[3].setComponents(c-o,d-u,f-m,S-y).normalize(),n)i[4].setComponents(l,p,v,M).normalize(),i[5].setComponents(c-l,d-p,f-v,S-M).normalize();else if(i[4].setComponents(c-l,d-p,f-v,S-M).normalize(),e===li)i[5].setComponents(c+l,d+p,f+v,S+M).normalize();else{if(e!==wr)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);i[5].setComponents(l,p,v,M).normalize()}return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hi)}intersectsSprite(t){Hi.center.set(0,0,0);let e=Zp.distanceTo(t.center);return Hi.radius=.7071067811865476+e,Hi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hi)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Ea.x=i.normal.x>0?t.max.x:t.min.x,Ea.y=i.normal.y>0?t.max.y:t.min.y,Ea.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Ea)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Un=new Vt,Fn=new wi,ka=class r{constructor(){this.coordinateSystem=li}intersectsObject(t,e){if(!e.isArrayCamera||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let i=e.cameras[n];if(Un.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Fn.setFromProjectionMatrix(Un,i.coordinateSystem,i.reversedDepth),Fn.intersectsObject(t))return!0}return!1}intersectsSprite(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let i=e.cameras[n];if(Un.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Fn.setFromProjectionMatrix(Un,i.coordinateSystem,i.reversedDepth),Fn.intersectsSprite(t))return!0}return!1}intersectsSphere(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let i=e.cameras[n];if(Un.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Fn.setFromProjectionMatrix(Un,i.coordinateSystem,i.reversedDepth),Fn.intersectsSphere(t))return!0}return!1}intersectsBox(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let i=e.cameras[n];if(Un.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Fn.setFromProjectionMatrix(Un,i.coordinateSystem,i.reversedDepth),Fn.intersectsBox(t))return!0}return!1}containsPoint(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let i=e.cameras[n];if(Un.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Fn.setFromProjectionMatrix(Un,i.coordinateSystem,i.reversedDepth),Fn.containsPoint(t))return!0}return!1}clone(){return new r}};var zl=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,i){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=t,o.count=e,o.z=n,o.index=i}reset(){this.list.length=0,this.index=0}},Zf=new Vt,Jf=new Dt(1,1,1),Kf=new wi,$f=new ka,Qf=new Ae,tg=new yn,eg=new I,ng=new I,ig=new I,rg=new zl,sg=new ae;var ag=new I,og=new I,lg=new Vt,cg=new kn,hg=new yn,ug=new I,dg=new I;var pg=new I,mg=new I;var fg=new Vt,gg=new kn,_g=new yn,vg=new I;var Rs=class extends Je{constructor(t=[],e=301,n,i,s,a,o,l,c,h){super(t,e,n,i,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},hi=class extends Je{constructor(t,e,n,i,s,a,o,l,c){super(t,e,n,i,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ai=class extends Je{constructor(t,e,n=1014,i,s,a,o=1003,l=1003,c,h=1026,u=1){if(h!==Di&&h!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:t,height:e,depth:u},i,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Rr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ga=class extends Ai{constructor(t,e=1014,n=301,i,s,a=1003,o=1003,l,c=1026){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,i,s,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ps=class extends Je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Rn=class r extends le{constructor(t=1,e=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],p=0,d=0;function g(m,v,f,_,y,M,S,E,D,T,x){let A=M/D,L=S/T,U=M/2,R=S/2,N=E/2,O=D+1,B=T+1,G=0,Q=0,Y=new I;for(let tt=0;tt<B;tt++){let ht=tt*L-R;for(let ct=0;ct<O;ct++){let et=ct*A-U;Y[m]=et*_,Y[v]=ht*y,Y[f]=N,c.push(Y.x,Y.y,Y.z),Y[m]=0,Y[v]=0,Y[f]=E>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(ct/D),u.push(1-tt/T),G+=1}}for(let tt=0;tt<T;tt++)for(let ht=0;ht<D;ht++){let ct=p+ht+O*tt,et=p+ht+O*(tt+1),nt=p+(ht+1)+O*(tt+1),ut=p+(ht+1)+O*tt;l.push(ct,et,ut),l.push(et,nt,ut),Q+=6}o.addGroup(d,Q,x),d+=Q,p+=G}g("z","y","x",-1,-1,n,e,t,a,s,0),g("z","y","x",1,-1,n,e,-t,a,s,1),g("x","z","y",1,1,t,n,e,i,a,2),g("x","z","y",1,-1,t,n,-e,i,a,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Tt(c,3)),this.setAttribute("normal",new Tt(h,3)),this.setAttribute("uv",new Tt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Va=class r extends le{constructor(t=1,e=1,n=4,i=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:s},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,p=e,d=2*u+p,g=2*n+s,m=i+1,v=new I,f=new I;for(let _=0;_<=g;_++){let y=0,M=0,S=0,E=0;if(_<=n){let x=_/n,A=x*Math.PI/2;M=-h-t*Math.cos(A),S=t*Math.sin(A),E=-t*Math.cos(A),y=x*u}else if(_<=n+s){let x=(_-n)/s;M=x*e-h,S=t,E=0,y=u+x*p}else{let x=(_-n-s)/n,A=x*Math.PI/2;M=h+t*Math.sin(A),S=t*Math.cos(A),E=t*Math.sin(A),y=u+p+x*u}let D=Math.max(0,Math.min(1,y/d)),T=0;_===0?T=.5/i:_===g&&(T=-.5/i);for(let x=0;x<=i;x++){let A=x/i,L=A*Math.PI*2,U=Math.sin(L),R=Math.cos(L);f.x=-S*R,f.y=M,f.z=S*U,o.push(f.x,f.y,f.z),v.set(-S*R,E,S*U),v.normalize(),l.push(v.x,v.y,v.z),c.push(A+T,D)}if(_>0){let x=(_-1)*m;for(let A=0;A<i;A++){let L=x+A,U=x+A+1,R=_*m+A,N=_*m+A+1;a.push(L,U,R),a.push(U,N,R)}}}this.setIndex(a),this.setAttribute("position",new Tt(o,3)),this.setAttribute("normal",new Tt(l,3)),this.setAttribute("uv",new Tt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ha=class r extends le{constructor(t=1,e=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let s=[],a=[],o=[],l=[],c=new I,h=new rt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,p=3;u<=e;u++,p+=3){let d=n+u/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[p]/t+1)/2,h.y=(a[p+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Tt(a,3)),this.setAttribute("normal",new Tt(o,3)),this.setAttribute("uv",new Tt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Yi=class r extends le{constructor(t=1,e=1,n=1,i=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],p=[],d=[],g=0,m=[],v=n/2,f=0;function _(y){let M=g,S=new rt,E=new I,D=0,T=y===!0?t:e,x=y===!0?1:-1;for(let L=1;L<=i;L++)u.push(0,v*x,0),p.push(0,x,0),d.push(.5,.5),g++;let A=g;for(let L=0;L<=i;L++){let U=L/i*l+o,R=Math.cos(U),N=Math.sin(U);E.x=T*N,E.y=v*x,E.z=T*R,u.push(E.x,E.y,E.z),p.push(0,x,0),S.x=.5*R+.5,S.y=.5*N*x+.5,d.push(S.x,S.y),g++}for(let L=0;L<i;L++){let U=M+L,R=A+L;y===!0?h.push(R,R+1,U):h.push(R+1,R,U),D+=3}c.addGroup(f,D,y===!0?1:2),f+=D}(function(){let y=new I,M=new I,S=0,E=(e-t)/n;for(let D=0;D<=s;D++){let T=[],x=D/s,A=x*(e-t)+t;for(let L=0;L<=i;L++){let U=L/i,R=U*l+o,N=Math.sin(R),O=Math.cos(R);M.x=A*N,M.y=-x*n+v,M.z=A*O,u.push(M.x,M.y,M.z),y.set(N,E,O).normalize(),p.push(y.x,y.y,y.z),d.push(U,1-x),T.push(g++)}m.push(T)}for(let D=0;D<i;D++)for(let T=0;T<s;T++){let x=m[T][D],A=m[T+1][D],L=m[T+1][D+1],U=m[T][D+1];(t>0||T!==0)&&(h.push(x,A,U),S+=3),(e>0||T!==s-1)&&(h.push(A,L,U),S+=3)}c.addGroup(f,S,0),f+=S})(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Tt(u,3)),this.setAttribute("normal",new Tt(p,3)),this.setAttribute("uv",new Tt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Lr=class r extends Yi{constructor(t=1,e=1,n=32,i=1,s=!1,a=0,o=2*Math.PI){super(0,t,e,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new r(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ci=class r extends le{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let s=[],a=[];function o(d,g,m,v){let f=v+1,_=[];for(let y=0;y<=f;y++){_[y]=[];let M=d.clone().lerp(m,y/f),S=g.clone().lerp(m,y/f),E=f-y;for(let D=0;D<=E;D++)_[y][D]=D===0&&y===f?M:M.clone().lerp(S,D/E)}for(let y=0;y<f;y++)for(let M=0;M<2*(f-y)-1;M++){let S=Math.floor(M/2);M%2==0?(l(_[y][S+1]),l(_[y+1][S]),l(_[y][S])):(l(_[y][S+1]),l(_[y+1][S+1]),l(_[y+1][S]))}}function l(d){s.push(d.x,d.y,d.z)}function c(d,g){let m=3*d;g.x=t[m+0],g.y=t[m+1],g.z=t[m+2]}function h(d,g,m,v){v<0&&d.x===1&&(a[g]=d.x-1),m.x===0&&m.z===0&&(a[g]=v/2/Math.PI+.5)}function u(d){return Math.atan2(d.z,-d.x)}function p(d){return Math.atan2(-d.y,Math.sqrt(d.x*d.x+d.z*d.z))}(function(d){let g=new I,m=new I,v=new I;for(let f=0;f<e.length;f+=3)c(e[f+0],g),c(e[f+1],m),c(e[f+2],v),o(g,m,v,d)})(i),(function(d){let g=new I;for(let m=0;m<s.length;m+=3)g.x=s[m+0],g.y=s[m+1],g.z=s[m+2],g.normalize().multiplyScalar(d),s[m+0]=g.x,s[m+1]=g.y,s[m+2]=g.z})(n),(function(){let d=new I;for(let g=0;g<s.length;g+=3){d.x=s[g+0],d.y=s[g+1],d.z=s[g+2];let m=u(d)/2/Math.PI+.5,v=p(d)/Math.PI+.5;a.push(m,1-v)}(function(){let g=new I,m=new I,v=new I,f=new I,_=new rt,y=new rt,M=new rt;for(let S=0,E=0;S<s.length;S+=9,E+=6){g.set(s[S+0],s[S+1],s[S+2]),m.set(s[S+3],s[S+4],s[S+5]),v.set(s[S+6],s[S+7],s[S+8]),_.set(a[E+0],a[E+1]),y.set(a[E+2],a[E+3]),M.set(a[E+4],a[E+5]),f.copy(g).add(m).add(v).divideScalar(3);let D=u(f);h(_,E+0,g,D),h(y,E+2,m,D),h(M,E+4,v,D)}})(),(function(){for(let g=0;g<a.length;g+=6){let m=a[g+0],v=a[g+2],f=a[g+4],_=Math.max(m,v,f),y=Math.min(m,v,f);_>.9&&y<.1&&(m<.2&&(a[g+0]+=1),v<.2&&(a[g+2]+=1),f<.2&&(a[g+4]+=1))}})()})(),this.setAttribute("position",new Tt(s,3)),this.setAttribute("normal",new Tt(s.slice(),3)),this.setAttribute("uv",new Tt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals()}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.vertices,t.indices,t.radius,t.detail)}},Wa=class r extends Ci{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}},Ta=new I,wa=new I,Al=new I,Aa=new ai,Xa=class extends le{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let i=Math.pow(10,4),s=Math.cos(Er*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),p={},d=[];for(let g=0;g<l;g+=3){a?(c[0]=a.getX(g),c[1]=a.getX(g+1),c[2]=a.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:m,b:v,c:f}=Aa;if(m.fromBufferAttribute(o,c[0]),v.fromBufferAttribute(o,c[1]),f.fromBufferAttribute(o,c[2]),Aa.getNormal(Al),u[0]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,u[1]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,u[2]=`${Math.round(f.x*i)},${Math.round(f.y*i)},${Math.round(f.z*i)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let _=0;_<3;_++){let y=(_+1)%3,M=u[_],S=u[y],E=Aa[h[_]],D=Aa[h[y]],T=`${M}_${S}`,x=`${S}_${M}`;x in p&&p[x]?(Al.dot(p[x].normal)<=s&&(d.push(E.x,E.y,E.z),d.push(D.x,D.y,D.z)),p[x]=null):T in p||(p[T]={index0:c[_],index1:c[y],normal:Al.clone()})}}for(let g in p)if(p[g]){let{index0:m,index1:v}=p[g];Ta.fromBufferAttribute(o,m),wa.fromBufferAttribute(o,v),d.push(Ta.x,Ta.y,Ta.z),d.push(wa.x,wa.y,wa.z)}this.setAttribute("position",new Tt(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},cn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){At("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,s=n.length,a;a=e||t*n[s-1];let o,l=0,c=s-1;for(;l<=c;)if(i=Math.floor(l+(c-l)/2),o=n[i]-a,o<0)l=i+1;else{if(!(o>0)){c=i;break}c=i-1}if(i=c,n[i]===a)return i/(s-1);let h=n[i];return(i+(a-h)/(n[i+1]-h))/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);let a=this.getPoint(i),o=this.getPoint(s),l=e||(a.isVector2?new rt:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new I,i=[],s=[],a=[],o=new I,l=new Vt;for(let d=0;d<=t;d++){let g=d/t;i[d]=this.getTangentAt(g,new I)}s[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),p=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),p<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Gt(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(i[d],s[d])}if(e===!0){let d=Math.acos(Gt(s[0].dot(s[t]),-1,1));d/=t,i[0].dot(o.crossVectors(s[0],s[t]))>0&&(d=-d);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(i[g],d*g)),a[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Nr=class extends cn{constructor(t=0,e=0,n=1,i=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new rt){let n=e,i=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(s=a?0:i),this.aClockwise!==!0||a||(s===i?s=-i:s-=i);let o=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=l-this.aX,d=c-this.aY;l=p*h-d*u+this.aX,c=p*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ja=class extends Nr{constructor(t,e,n,i,s,a){super(t,e,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Jc(){let r=0,t=0,e=0,n=0;function i(s,a,o,l){r=s,t=o,e=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){i(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let p=(a-s)/c-(o-s)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;p*=h,d*=h,i(a,o,p,d)},calc:function(s){let a=s*s;return r+t*s+e*a+n*(a*s)}}}var Ca=new I,Cl=new Jc,Rl=new Jc,Pl=new Jc,Ur=class extends cn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new I){let n=e,i=this.points,s=i.length,a=(s-(this.closed?0:1))*t,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?o=i[(c-1)%s]:(Ca.subVectors(i[0],i[1]).add(i[0]),o=Ca);let u=i[c%s],p=i[(c+1)%s];if(this.closed||c+2<s?l=i[(c+2)%s]:(Ca.subVectors(i[s-1],i[s-2]).add(i[s-1]),l=Ca),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(o.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(p),d),v=Math.pow(p.distanceToSquared(l),d);m<1e-4&&(m=1),g<1e-4&&(g=m),v<1e-4&&(v=m),Cl.initNonuniformCatmullRom(o.x,u.x,p.x,l.x,g,m,v),Rl.initNonuniformCatmullRom(o.y,u.y,p.y,l.y,g,m,v),Pl.initNonuniformCatmullRom(o.z,u.z,p.z,l.z,g,m,v)}else this.curveType==="catmullrom"&&(Cl.initCatmullRom(o.x,u.x,p.x,l.x,this.tension),Rl.initCatmullRom(o.y,u.y,p.y,l.y,this.tension),Pl.initCatmullRom(o.z,u.z,p.z,l.z,this.tension));return n.set(Cl.calc(h),Rl.calc(h),Pl.calc(h)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new I().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function hu(r,t,e,n,i){let s=.5*(n-t),a=.5*(i-e),o=r*r;return(2*e-2*n+s+a)*(r*o)+(-3*e+3*n-2*s-a)*o+s*r+e}function _s(r,t,e,n){return(function(i,s){let a=1-i;return a*a*s})(r,t)+(function(i,s){return 2*(1-i)*i*s})(r,e)+(function(i,s){return i*i*s})(r,n)}function vs(r,t,e,n,i){return(function(s,a){let o=1-s;return o*o*o*a})(r,t)+(function(s,a){let o=1-s;return 3*o*o*s*a})(r,e)+(function(s,a){return 3*(1-s)*s*s*a})(r,n)+(function(s,a){return s*s*s*a})(r,i)}var Is=class extends cn{constructor(t=new rt,e=new rt,n=new rt,i=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new rt){let n=e,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(vs(t,i.x,s.x,a.x,o.x),vs(t,i.y,s.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},qa=class extends cn{constructor(t=new I,e=new I,n=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new I){let n=e,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(vs(t,i.x,s.x,a.x,o.x),vs(t,i.y,s.y,a.y,o.y),vs(t,i.z,s.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ds=class extends cn{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ya=class extends cn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ls=class extends cn{constructor(t=new rt,e=new rt,n=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new rt){let n=e,i=this.v0,s=this.v1,a=this.v2;return n.set(_s(t,i.x,s.x,a.x),_s(t,i.y,s.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ns=class extends cn{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){let n=e,i=this.v0,s=this.v1,a=this.v2;return n.set(_s(t,i.x,s.x,a.x),_s(t,i.y,s.y,a.y),_s(t,i.z,s.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Us=class extends cn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){let n=e,i=this.points,s=(i.length-1)*t,a=Math.floor(s),o=s-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(hu(o,l.x,c.x,h.x,u.x),hu(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new rt().fromArray(i))}return this}},Za=Object.freeze({__proto__:null,ArcCurve:ja,CatmullRomCurve3:Ur,CubicBezierCurve:Is,CubicBezierCurve3:qa,EllipseCurve:Nr,LineCurve:Ds,LineCurve3:Ya,QuadraticBezierCurve:Ls,QuadraticBezierCurve3:Ns,SplineCurve:Us}),Ja=class extends cn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Za[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let a=i[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,s=this.curves;i<s.length;i++){let a=s[i],o=a.isEllipseCurve?2*t:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Za[i.type]().fromJSON(i))}return this}},Fs=class extends Ja{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ds(this.currentPoint.clone(),new rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let s=new Ls(this.currentPoint.clone(),new rt(t,e),new rt(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,a){let o=new Is(this.currentPoint.clone(),new rt(t,e),new rt(n,i),new rt(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Us(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,s,a),this}absarc(t,e,n,i,s,a){return this.absellipse(t,e,n,n,i,s,a),this}ellipse(t,e,n,i,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,s,a,o,l),this}absellipse(t,e,n,i,s,a,o,l){let c=new Nr(t,e,n,i,s,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Zi=class extends Fs{constructor(t){super(t),this.uuid=er(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Fs().fromJSON(i))}return this}};function Jp(r,t,e=2){let n=t&&t.length,i=n?t[0]*e:r.length,s=uu(r,0,i,e,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(n&&(s=(function(h,u,p,d){let g=[];for(let m=0,v=u.length;m<v;m++){let f=uu(h,u[m]*d,m<v-1?u[m+1]*d:h.length,d,!1);f===f.next&&(f.steiner=!0),g.push(r0(f))}g.sort(e0);for(let m=0;m<g.length;m++)p=n0(g[m],p);return p})(r,t,s,e)),r.length>80*e){o=r[0],l=r[1];let h=o,u=l;for(let p=e;p<i;p+=e){let d=r[p],g=r[p+1];d<o&&(o=d),g<l&&(l=g),d>h&&(h=d),g>u&&(u=g)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Os(s,a,e,o,l,c,0),a}function uu(r,t,e,n,i){let s;if(i===(function(a,o,l,c){let h=0;for(let u=o,p=l-c;u<l;u+=c)h+=(a[p]-a[u])*(a[u+1]+a[p+1]),p=u;return h})(r,t,e,n)>0)for(let a=t;a<e;a+=n)s=du(a/n|0,r[a],r[a+1],s);else for(let a=e-n;a>=t;a-=n)s=du(a/n|0,r[a],r[a+1],s);return s&&Fr(s,s.next)&&(zs(s),s=s.next),s}function Ji(r,t){if(!r)return r;t||(t=r);let e,n=r;do if(e=!1,n.steiner||!Fr(n,n.next)&&fe(n.prev,n,n.next)!==0)n=n.next;else{if(zs(n),n=t=n.prev,n===n.next)break;e=!0}while(e||n!==t);return t}function Os(r,t,e,n,i,s,a){if(!r)return;!a&&s&&(function(l,c,h,u){let p=l;do p.z===0&&(p.z=kl(p.x,p.y,c,h,u)),p.prevZ=p.prev,p.nextZ=p.next,p=p.next;while(p!==l);p.prevZ.nextZ=null,p.prevZ=null,(function(d){let g,m=1;do{let v,f=d;d=null;let _=null;for(g=0;f;){g++;let y=f,M=0;for(let E=0;E<m&&(M++,y=y.nextZ,y);E++);let S=m;for(;M>0||S>0&&y;)M!==0&&(S===0||!y||f.z<=y.z)?(v=f,f=f.nextZ,M--):(v=y,y=y.nextZ,S--),_?_.nextZ=v:d=v,v.prevZ=_,_=v;f=y}_.nextZ=null,m*=2}while(g>1)})(p)})(r,n,i,s);let o=r;for(;r.prev!==r.next;){let l=r.prev,c=r.next;if(s?$p(r,n,i,s):Kp(r))t.push(l.i,r.i,c.i),zs(r),r=c.next,o=c.next;else if((r=c)===o){a?a===1?Os(r=Qp(Ji(r),t),t,e,n,i,s,2):a===2&&t0(r,t,e,n,i,s):Os(Ji(r),t,e,n,i,s,1);break}}}function Kp(r){let t=r.prev,e=r,n=r.next;if(fe(t,e,n)>=0)return!1;let i=t.x,s=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(i,s,a),u=Math.min(o,l,c),p=Math.max(i,s,a),d=Math.max(o,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=p&&g.y>=u&&g.y<=d&&fs(i,o,s,l,a,c,g.x,g.y)&&fe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function $p(r,t,e,n){let i=r.prev,s=r,a=r.next;if(fe(i,s,a)>=0)return!1;let o=i.x,l=s.x,c=a.x,h=i.y,u=s.y,p=a.y,d=Math.min(o,l,c),g=Math.min(h,u,p),m=Math.max(o,l,c),v=Math.max(h,u,p),f=kl(d,g,t,e,n),_=kl(m,v,t,e,n),y=r.prevZ,M=r.nextZ;for(;y&&y.z>=f&&M&&M.z<=_;){if(y.x>=d&&y.x<=m&&y.y>=g&&y.y<=v&&y!==i&&y!==a&&fs(o,h,l,u,c,p,y.x,y.y)&&fe(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=d&&M.x<=m&&M.y>=g&&M.y<=v&&M!==i&&M!==a&&fs(o,h,l,u,c,p,M.x,M.y)&&fe(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=f;){if(y.x>=d&&y.x<=m&&y.y>=g&&y.y<=v&&y!==i&&y!==a&&fs(o,h,l,u,c,p,y.x,y.y)&&fe(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=_;){if(M.x>=d&&M.x<=m&&M.y>=g&&M.y<=v&&M!==i&&M!==a&&fs(o,h,l,u,c,p,M.x,M.y)&&fe(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Qp(r,t){let e=r;do{let n=e.prev,i=e.next.next;!Fr(n,i)&&hd(n,e,e.next,i)&&Bs(n,i)&&Bs(i,n)&&(t.push(n.i,e.i,i.i),zs(e),zs(e.next),e=r=i),e=e.next}while(e!==r);return Ji(e)}function t0(r,t,e,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&s0(a,o)){let l=ud(a,o);return a=Ji(a,a.next),l=Ji(l,l.next),Os(a,t,e,n,i,s,0),void Os(l,t,e,n,i,s,0)}o=o.next}a=a.next}while(a!==r)}function e0(r,t){let e=r.x-t.x;return e===0&&(e=r.y-t.y,e===0)&&(e=(r.next.y-r.y)/(r.next.x-r.x)-(t.next.y-t.y)/(t.next.x-t.x)),e}function n0(r,t){let e=(function(i,s){let a=s,o=i.x,l=i.y,c,h=-1/0;if(Fr(i,a))return a;do{if(Fr(i,a.next))return a.next;if(l<=a.y&&l>=a.next.y&&a.next.y!==a.y){let m=a.x+(l-a.y)*(a.next.x-a.x)/(a.next.y-a.y);if(m<=o&&m>h&&(h=m,c=a.x<a.next.x?a:a.next,m===o))return c}a=a.next}while(a!==s);if(!c)return null;let u=c,p=c.x,d=c.y,g=1/0;a=c;do{if(o>=a.x&&a.x>=p&&o!==a.x&&cd(l<d?o:h,l,p,d,l<d?h:o,l,a.x,a.y)){let m=Math.abs(l-a.y)/(o-a.x);Bs(a,i)&&(m<g||m===g&&(a.x>c.x||a.x===c.x&&i0(c,a)))&&(c=a,g=m)}a=a.next}while(a!==u);return c})(r,t);if(!e)return t;let n=ud(e,r);return Ji(n,n.next),Ji(e,e.next)}function i0(r,t){return fe(r.prev,r,t.prev)<0&&fe(t.next,r,r.next)<0}function kl(r,t,e,n,i){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-e)*i|0)|r<<8))|r<<4))|r<<2))|r<<1))|(t=1431655765&((t=858993459&((t=252645135&((t=16711935&((t=(t-n)*i|0)|t<<8))|t<<4))|t<<2))|t<<1))<<1}function r0(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function cd(r,t,e,n,i,s,a,o){return(i-a)*(t-o)>=(r-a)*(s-o)&&(r-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(s-o)>=(i-a)*(n-o)}function fs(r,t,e,n,i,s,a,o){return!(r===a&&t===o)&&cd(r,t,e,n,i,s,a,o)}function s0(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!(function(e,n){let i=e;do{if(i.i!==e.i&&i.next.i!==e.i&&i.i!==n.i&&i.next.i!==n.i&&hd(i,i.next,e,n))return!0;i=i.next}while(i!==e);return!1})(r,t)&&(Bs(r,t)&&Bs(t,r)&&(function(e,n){let i=e,s=!1,a=(e.x+n.x)/2,o=(e.y+n.y)/2;do i.y>o!=i.next.y>o&&i.next.y!==i.y&&a<(i.next.x-i.x)*(o-i.y)/(i.next.y-i.y)+i.x&&(s=!s),i=i.next;while(i!==e);return s})(r,t)&&(fe(r.prev,r,t.prev)||fe(r,t.prev,t))||Fr(r,t)&&fe(r.prev,r,r.next)>0&&fe(t.prev,t,t.next)>0)}function fe(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function Fr(r,t){return r.x===t.x&&r.y===t.y}function hd(r,t,e,n){let i=Pa(fe(r,t,e)),s=Pa(fe(r,t,n)),a=Pa(fe(e,n,r)),o=Pa(fe(e,n,t));return i!==s&&a!==o||!(i!==0||!Ra(r,e,t))||!(s!==0||!Ra(r,n,t))||!(a!==0||!Ra(e,r,n))||!(o!==0||!Ra(e,t,n))}function Ra(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function Pa(r){return r>0?1:r<0?-1:0}function Bs(r,t){return fe(r.prev,r,r.next)<0?fe(r,t,r.next)>=0&&fe(r,r.prev,t)>=0:fe(r,t,r.prev)<0||fe(r,r.next,t)<0}function ud(r,t){let e=Gl(r.i,r.x,r.y),n=Gl(t.i,t.x,t.y),i=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function du(r,t,e,n){let i=Gl(r,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function zs(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Gl(r,t,e){return{i:r,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var Vl=class{static triangulate(t,e,n=2){return Jp(t,e,n)}},Bn=class r{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return .5*n}static isClockWise(t){return r.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];pu(t),mu(n,t);let a=t.length;e.forEach(pu);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,mu(n,e[l]);let o=Vl.triangulate(n,i);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function pu(r){let t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function mu(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}var Or=class r extends le{constructor(t=new Zi([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],s=[];for(let o=0,l=t.length;o<l;o++)a(t[o]);function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,p=e.bevelEnabled===void 0||e.bevelEnabled,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,m=e.bevelOffset!==void 0?e.bevelOffset:0,v=e.bevelSegments!==void 0?e.bevelSegments:3,f=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:a0,y,M,S,E,D,T=!1;if(f){y=f.getSpacedPoints(h),T=!0,p=!1;let z=!!f.isCatmullRomCurve3&&f.closed;M=f.computeFrenetFrames(h,z),S=new I,E=new I,D=new I}p||(v=0,d=0,g=0,m=0);let x=o.extractPoints(c),A=x.shape,L=x.holes;if(!Bn.isClockWise(A)){A=A.reverse();for(let z=0,b=L.length;z<b;z++){let F=L[z];Bn.isClockWise(F)&&(L[z]=F.reverse())}}function U(z){let b=10000000000000001e-36,F=z[0];for(let V=1;V<=z.length;V++){let W=V%z.length,J=z[W],K=J.x-F.x,q=J.y-F.y,at=K*K+q*q,it=Math.max(Math.abs(J.x),Math.abs(J.y),Math.abs(F.x),Math.abs(F.y));at<=b*it*it?(z.splice(W,1),V--):F=J}}U(A),L.forEach(U);let R=L.length,N=A;for(let z=0;z<R;z++){let b=L[z];A=A.concat(b)}function O(z,b,F){return b||wt("ExtrudeGeometry: vec does not exist"),z.clone().addScaledVector(b,F)}let B=A.length;function G(z,b,F){let V,W,J,K=z.x-b.x,q=z.y-b.y,at=F.x-z.x,it=F.y-z.y,lt=K*K+q*q,ot=K*it-q*at;if(Math.abs(ot)>Number.EPSILON){let pt=Math.sqrt(lt),It=Math.sqrt(at*at+it*it),Xt=b.x-q/pt,ie=b.y+K/pt,Qt=((F.x-it/It-Xt)*it-(F.y+at/It-ie)*at)/(K*it-q*at);V=Xt+K*Qt-z.x,W=ie+q*Qt-z.y;let _t=V*V+W*W;if(_t<=2)return new rt(V,W);J=Math.sqrt(_t/2)}else{let pt=!1;K>Number.EPSILON?at>Number.EPSILON&&(pt=!0):K<-Number.EPSILON?at<-Number.EPSILON&&(pt=!0):Math.sign(q)===Math.sign(it)&&(pt=!0),pt?(V=-q,W=K,J=Math.sqrt(lt)):(V=K,W=q,J=Math.sqrt(lt/2))}return new rt(V/J,W/J)}let Q=[];for(let z=0,b=N.length,F=b-1,V=z+1;z<b;z++,F++,V++)F===b&&(F=0),V===b&&(V=0),Q[z]=G(N[z],N[F],N[V]);let Y=[],tt,ht,ct=Q.concat();for(let z=0,b=R;z<b;z++){let F=L[z];tt=[];for(let V=0,W=F.length,J=W-1,K=V+1;V<W;V++,J++,K++)J===W&&(J=0),K===W&&(K=0),tt[V]=G(F[V],F[J],F[K]);Y.push(tt),ct=ct.concat(tt)}if(v===0)ht=Bn.triangulateShape(N,L);else{let z=[],b=[];for(let F=0;F<v;F++){let V=F/v,W=d*Math.cos(V*Math.PI/2),J=g*Math.sin(V*Math.PI/2)+m;for(let K=0,q=N.length;K<q;K++){let at=O(N[K],Q[K],J);St(at.x,at.y,-W),V===0&&z.push(at)}for(let K=0,q=R;K<q;K++){let at=L[K];tt=Y[K];let it=[];for(let lt=0,ot=at.length;lt<ot;lt++){let pt=O(at[lt],tt[lt],J);St(pt.x,pt.y,-W),V===0&&it.push(pt)}V===0&&b.push(it)}}ht=Bn.triangulateShape(z,b)}let et=ht.length,nt=g+m;for(let z=0;z<B;z++){let b=p?O(A[z],ct[z],nt):A[z];T?(E.copy(M.normals[0]).multiplyScalar(b.x),S.copy(M.binormals[0]).multiplyScalar(b.y),D.copy(y[0]).add(E).add(S),St(D.x,D.y,D.z)):St(b.x,b.y,0)}for(let z=1;z<=h;z++)for(let b=0;b<B;b++){let F=p?O(A[b],ct[b],nt):A[b];T?(E.copy(M.normals[z]).multiplyScalar(F.x),S.copy(M.binormals[z]).multiplyScalar(F.y),D.copy(y[z]).add(E).add(S),St(D.x,D.y,D.z)):St(F.x,F.y,u/h*z)}for(let z=v-1;z>=0;z--){let b=z/v,F=d*Math.cos(b*Math.PI/2),V=g*Math.sin(b*Math.PI/2)+m;for(let W=0,J=N.length;W<J;W++){let K=O(N[W],Q[W],V);St(K.x,K.y,u+F)}for(let W=0,J=L.length;W<J;W++){let K=L[W];tt=Y[W];for(let q=0,at=K.length;q<at;q++){let it=O(K[q],tt[q],V);T?St(it.x,it.y+y[h-1].y,y[h-1].x+F):St(it.x,it.y,u+F)}}}function ut(z,b){let F=z.length;for(;--F>=0;){let V=F,W=F-1;W<0&&(W=z.length-1);for(let J=0,K=h+2*v;J<K;J++){let q=B*J,at=B*(J+1);C(b+V+q,b+W+q,b+W+at,b+V+at)}}}function St(z,b,F){l.push(z),l.push(b),l.push(F)}function Bt(z,b,F){w(z),w(b),w(F);let V=i.length/3,W=_.generateTopUV(n,i,V-3,V-2,V-1);X(W[0]),X(W[1]),X(W[2])}function C(z,b,F,V){w(z),w(b),w(V),w(b),w(F),w(V);let W=i.length/3,J=_.generateSideWallUV(n,i,W-6,W-3,W-2,W-1);X(J[0]),X(J[1]),X(J[3]),X(J[1]),X(J[2]),X(J[3])}function w(z){i.push(l[3*z+0]),i.push(l[3*z+1]),i.push(l[3*z+2])}function X(z){s.push(z.x),s.push(z.y)}(function(){let z=i.length/3;if(p){let b=0,F=B*b;for(let V=0;V<et;V++){let W=ht[V];Bt(W[2]+F,W[1]+F,W[0]+F)}b=h+2*v,F=B*b;for(let V=0;V<et;V++){let W=ht[V];Bt(W[0]+F,W[1]+F,W[2]+F)}}else{for(let b=0;b<et;b++){let F=ht[b];Bt(F[2],F[1],F[0])}for(let b=0;b<et;b++){let F=ht[b];Bt(F[0]+B*h,F[1]+B*h,F[2]+B*h)}}n.addGroup(z,i.length/3-z,0)})(),(function(){let z=i.length/3,b=0;ut(N,b),b+=N.length;for(let F=0,V=L.length;F<V;F++){let W=L[F];ut(W,b),b+=W.length}n.addGroup(z,i.length/3-z,1)})()}this.setAttribute("position",new Tt(i,3)),this.setAttribute("uv",new Tt(s,2)),this.computeVertexNormals()}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return(function(e,n,i){if(i.shapes=[],Array.isArray(e))for(let s=0,a=e.length;s<a;s++){let o=e[s];i.shapes.push(o.uuid)}else i.shapes.push(e.uuid);return i.options=Object.assign({},n),n.extrudePath!==void 0&&(i.options.extrudePath=n.extrudePath.toJSON()),i})(this.parameters.shapes,this.parameters.options,t)}static fromJSON(t,e){let n=[];for(let s=0,a=t.shapes.length;s<a;s++){let o=e[t.shapes[s]];n.push(o)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Za[i.type]().fromJSON(i)),new r(n,t.options)}},a0={generateTopUV:function(r,t,e,n,i){let s=t[3*e],a=t[3*e+1],o=t[3*n],l=t[3*n+1],c=t[3*i],h=t[3*i+1];return[new rt(s,a),new rt(o,l),new rt(c,h)]},generateSideWallUV:function(r,t,e,n,i,s){let a=t[3*e],o=t[3*e+1],l=t[3*e+2],c=t[3*n],h=t[3*n+1],u=t[3*n+2],p=t[3*i],d=t[3*i+1],g=t[3*i+2],m=t[3*s],v=t[3*s+1],f=t[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new rt(a,1-l),new rt(c,1-u),new rt(p,1-g),new rt(m,1-f)]:[new rt(o,1-l),new rt(h,1-u),new rt(d,1-g),new rt(v,1-f)]}},Ka=class r extends Ci{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}},Br=class r extends le{constructor(t=[new rt(0,-.5),new rt(.5,0),new rt(0,.5)],e=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Gt(i,0,2*Math.PI);let s=[],a=[],o=[],l=[],c=[],h=1/e,u=new I,p=new rt,d=new I,g=new I,m=new I,v=0,f=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:v=t[_+1].x-t[_].x,f=t[_+1].y-t[_].y,d.x=1*f,d.y=-v,d.z=0*f,m.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(m.x,m.y,m.z);break;default:v=t[_+1].x-t[_].x,f=t[_+1].y-t[_].y,d.x=1*f,d.y=-v,d.z=0*f,g.copy(d),d.x+=m.x,d.y+=m.y,d.z+=m.z,d.normalize(),l.push(d.x,d.y,d.z),m.copy(g)}for(let _=0;_<=e;_++){let y=n+_*h*i,M=Math.sin(y),S=Math.cos(y);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*M,u.y=t[E].y,u.z=t[E].x*S,a.push(u.x,u.y,u.z),p.x=_/e,p.y=E/(t.length-1),o.push(p.x,p.y);let D=l[3*E+0]*M,T=l[3*E+1],x=l[3*E+0]*S;c.push(D,T,x)}}for(let _=0;_<e;_++)for(let y=0;y<t.length-1;y++){let M=y+_*t.length,S=M,E=M+t.length,D=M+t.length+1,T=M+1;s.push(S,E,T),s.push(D,T,E)}this.setIndex(s),this.setAttribute("position",new Tt(a,3)),this.setAttribute("uv",new Tt(o,2)),this.setAttribute("normal",new Tt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.points,t.segments,t.phiStart,t.phiLength)}},$a=class r extends Ci{constructor(t=1,e=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}},Gn=class r extends le{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,p=e/l,d=[],g=[],m=[],v=[];for(let f=0;f<h;f++){let _=f*p-a;for(let y=0;y<c;y++){let M=y*u-s;g.push(M,-_,0),m.push(0,0,1),v.push(y/o),v.push(1-f/l)}}for(let f=0;f<l;f++)for(let _=0;_<o;_++){let y=_+c*f,M=_+c*(f+1),S=_+1+c*(f+1),E=_+1+c*f;d.push(y,M,E),d.push(M,S,E)}this.setIndex(d),this.setAttribute("position",new Tt(g,3)),this.setAttribute("normal",new Tt(m,3)),this.setAttribute("uv",new Tt(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}},Qa=class r extends le{constructor(t=.5,e=1,n=32,i=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n);let o=[],l=[],c=[],h=[],u=t,p=(e-t)/(i=Math.max(1,i)),d=new I,g=new rt;for(let m=0;m<=i;m++){for(let v=0;v<=n;v++){let f=s+v/n*a;d.x=u*Math.cos(f),d.y=u*Math.sin(f),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=p}for(let m=0;m<i;m++){let v=m*(n+1);for(let f=0;f<n;f++){let _=f+v,y=_,M=_+n+1,S=_+n+2,E=_+1;o.push(y,M,E),o.push(M,S,E)}}this.setIndex(o),this.setAttribute("position",new Tt(l,3)),this.setAttribute("normal",new Tt(c,3)),this.setAttribute("uv",new Tt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},to=class r extends le{constructor(t=new Zi([new rt(0,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],s=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=i.length/3,p=h.extractPoints(e),d=p.shape,g=p.holes;Bn.isClockWise(d)===!1&&(d=d.reverse());for(let v=0,f=g.length;v<f;v++){let _=g[v];Bn.isClockWise(_)===!0&&(g[v]=_.reverse())}let m=Bn.triangulateShape(d,g);for(let v=0,f=g.length;v<f;v++){let _=g[v];d=d.concat(_)}for(let v=0,f=d.length;v<f;v++){let _=d[v];i.push(_.x,_.y,0),s.push(0,0,1),a.push(_.x,_.y)}for(let v=0,f=m.length;v<f;v++){let _=m[v],y=_[0]+u,M=_[1]+u,S=_[2]+u;n.push(y,M,S),l+=3}}this.setIndex(n),this.setAttribute("position",new Tt(i,3)),this.setAttribute("normal",new Tt(s,3)),this.setAttribute("uv",new Tt(a,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return(function(e,n){if(n.shapes=[],Array.isArray(e))for(let i=0,s=e.length;i<s;i++){let a=e[i];n.shapes.push(a.uuid)}else n.shapes.push(e.uuid);return n})(this.parameters.shapes,t)}static fromJSON(t,e){let n=[];for(let i=0,s=t.shapes.length;i<s;i++){let a=e[t.shapes[i]];n.push(a)}return new r(n,t.curveSegments)}},zr=class r extends le{constructor(t=1,e=32,n=16,i=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new I,p=new I,d=[],g=[],m=[],v=[];for(let f=0;f<=n;f++){let _=[],y=f/n,M=0;f===0&&a===0?M=.5/e:f===n&&l===Math.PI&&(M=-.5/e);for(let S=0;S<=e;S++){let E=S/e;u.x=-t*Math.cos(i+E*s)*Math.sin(a+y*o),u.y=t*Math.cos(a+y*o),u.z=t*Math.sin(i+E*s)*Math.sin(a+y*o),g.push(u.x,u.y,u.z),p.copy(u).normalize(),m.push(p.x,p.y,p.z),v.push(E+M,1-y),_.push(c++)}h.push(_)}for(let f=0;f<n;f++)for(let _=0;_<e;_++){let y=h[f][_+1],M=h[f][_],S=h[f+1][_],E=h[f+1][_+1];(f!==0||a>0)&&d.push(y,M,E),(f!==n-1||l<Math.PI)&&d.push(M,S,E)}this.setIndex(d),this.setAttribute("position",new Tt(g,3)),this.setAttribute("normal",new Tt(m,3)),this.setAttribute("uv",new Tt(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},eo=class r extends Ci{constructor(t=1,e=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}},kr=class r extends le{constructor(t=1,e=.4,n=12,i=48,s=2*Math.PI,a=0,o=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],u=[],p=new I,d=new I,g=new I;for(let m=0;m<=n;m++){let v=a+m/n*o;for(let f=0;f<=i;f++){let _=f/i*s;d.x=(t+e*Math.cos(v))*Math.cos(_),d.y=(t+e*Math.cos(v))*Math.sin(_),d.z=e*Math.sin(v),c.push(d.x,d.y,d.z),p.x=t*Math.cos(_),p.y=t*Math.sin(_),g.subVectors(d,p).normalize(),h.push(g.x,g.y,g.z),u.push(f/i),u.push(m/n)}}for(let m=1;m<=n;m++)for(let v=1;v<=i;v++){let f=(i+1)*m+v-1,_=(i+1)*(m-1)+v-1,y=(i+1)*(m-1)+v,M=(i+1)*m+v;l.push(f,_,M),l.push(_,y,M)}this.setIndex(l),this.setAttribute("position",new Tt(c,3)),this.setAttribute("normal",new Tt(h,3)),this.setAttribute("uv",new Tt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},no=class r extends le{constructor(t=1,e=.4,n=64,i=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:i,p:s,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],u=new I,p=new I,d=new I,g=new I,m=new I,v=new I,f=new I;for(let y=0;y<=n;++y){let M=y/n*s*Math.PI*2;_(M,s,a,t,d),_(M+.01,s,a,t,g),v.subVectors(g,d),f.addVectors(g,d),m.crossVectors(v,f),f.crossVectors(m,v),m.normalize(),f.normalize();for(let S=0;S<=i;++S){let E=S/i*Math.PI*2,D=-e*Math.cos(E),T=e*Math.sin(E);u.x=d.x+(D*f.x+T*m.x),u.y=d.y+(D*f.y+T*m.y),u.z=d.z+(D*f.z+T*m.z),l.push(u.x,u.y,u.z),p.subVectors(u,d).normalize(),c.push(p.x,p.y,p.z),h.push(y/n),h.push(S/i)}}for(let y=1;y<=n;y++)for(let M=1;M<=i;M++){let S=(i+1)*(y-1)+(M-1),E=(i+1)*y+(M-1),D=(i+1)*y+M,T=(i+1)*(y-1)+M;o.push(S,E,T),o.push(E,D,T)}function _(y,M,S,E,D){let T=Math.cos(y),x=Math.sin(y),A=S/M*y,L=Math.cos(A);D.x=E*(2+L)*.5*T,D.y=E*(2+L)*x*.5,D.z=E*Math.sin(A)*.5}this.setIndex(o),this.setAttribute("position",new Tt(l,3)),this.setAttribute("normal",new Tt(c,3)),this.setAttribute("uv",new Tt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},Gr=class r extends le{constructor(t=new Ns(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:s};let a=t.computeFrenetFrames(e,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new I,l=new I,c=new rt,h=new I,u=[],p=[],d=[],g=[];function m(v){h=t.getPointAt(v/e,h);let f=a.normals[v],_=a.binormals[v];for(let y=0;y<=i;y++){let M=y/i*Math.PI*2,S=Math.sin(M),E=-Math.cos(M);l.x=E*f.x+S*_.x,l.y=E*f.y+S*_.y,l.z=E*f.z+S*_.z,l.normalize(),p.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let v=0;v<e;v++)m(v);m(s===!1?e:0),(function(){for(let v=0;v<=e;v++)for(let f=0;f<=i;f++)c.x=v/e,c.y=f/i,d.push(c.x,c.y)})(),(function(){for(let v=1;v<=e;v++)for(let f=1;f<=i;f++){let _=(i+1)*(v-1)+(f-1),y=(i+1)*v+(f-1),M=(i+1)*v+f,S=(i+1)*(v-1)+f;g.push(_,y,S),g.push(y,M,S)}})()})(),this.setIndex(g),this.setAttribute("position",new Tt(u,3)),this.setAttribute("normal",new Tt(p,3)),this.setAttribute("uv",new Tt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new r(new Za[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},io=class extends le{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,i=new I,s=new I;if(t.index!==null){let a=t.attributes.position,o=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],p=u.start;for(let d=p,g=p+u.count;d<g;d+=3)for(let m=0;m<3;m++){let v=o.getX(d+m),f=o.getX(d+(m+1)%3);i.fromBufferAttribute(a,v),s.fromBufferAttribute(a,f),fu(i,s,n)===!0&&(e.push(i.x,i.y,i.z),e.push(s.x,s.y,s.z))}}}else{let a=t.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;i.fromBufferAttribute(a,h),s.fromBufferAttribute(a,u),fu(i,s,n)===!0&&(e.push(i.x,i.y,i.z),e.push(s.x,s.y,s.z))}}this.setAttribute("position",new Tt(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function fu(r,t,e){let n=`${r.x},${r.y},${r.z}-${t.x},${t.y},${t.z}`,i=`${t.x},${t.y},${t.z}-${r.x},${r.y},${r.z}`;return e.has(n)!==!0&&e.has(i)!==!0&&(e.add(n),e.add(i),!0)}var yg=Object.freeze({__proto__:null,BoxGeometry:Rn,CapsuleGeometry:Va,CircleGeometry:Ha,ConeGeometry:Lr,CylinderGeometry:Yi,DodecahedronGeometry:Wa,EdgesGeometry:Xa,ExtrudeGeometry:Or,IcosahedronGeometry:Ka,LatheGeometry:Br,OctahedronGeometry:$a,PlaneGeometry:Gn,PolyhedronGeometry:Ci,RingGeometry:Qa,ShapeGeometry:to,SphereGeometry:zr,TetrahedronGeometry:eo,TorusGeometry:kr,TorusKnotGeometry:no,TubeGeometry:Gr,WireframeGeometry:io});function ir(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(At("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Xe(r){let t={};for(let e=0;e<r.length;e++){let n=ir(r[e]);for(let i in n)t[i]=n[i]}return t}function Kc(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var dd={clone:ir,merge:Xe},hn=class extends ci{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ir(t.uniforms),this.uniformsGroups=(function(e){let n=[];for(let i=0;i<e.length;i++)n.push(e[i].clone());return n})(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let s=this.uniforms[i].value;s&&s.isTexture?e.uniforms[i]={type:"t",value:s.toJSON(t).uuid}:s&&s.isColor?e.uniforms[i]={type:"c",value:s.getHex()}:s&&s.isVector2?e.uniforms[i]={type:"v2",value:s.toArray()}:s&&s.isVector3?e.uniforms[i]={type:"v3",value:s.toArray()}:s&&s.isVector4?e.uniforms[i]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?e.uniforms[i]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?e.uniforms[i]={type:"m4",value:s.toArray()}:e.uniforms[i]={value:s}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ro=class extends hn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Vn=class extends ci{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ks=class extends ci{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},so=class extends ci{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ao=class extends ci{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ia(r,t){return r&&r.constructor!==t?typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r):r}var Ri=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let a=0;a!==i;++a)e[a]=n[s+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},oo=class extends Ri{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nl,endingEnd:Nl}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,a=t+1,o=i[s],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ul:s=t,o=2*e-n;break;case Fl:s=i.length-2,o=e+i[s]-i[s+1];break;default:s=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ul:a=t,l=2*n-e;break;case Fl:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=.5*(n-e),h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,d=this._weightNext,g=(n-e)/(i-e),m=g*g,v=m*g,f=-p*v+2*p*m-p*g,_=(1+p)*v+(-1.5-2*p)*m+(-.5+p)*g+1,y=(-1-d)*v+(1.5+d)*m+.5*g,M=d*v-d*m;for(let S=0;S!==o;++S)s[S]=f*a[h+S]+_*a[c+S]+y*a[l+S]+M*a[u+S];return s}},lo=class extends Ri{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),u=1-h;for(let p=0;p!==o;++p)s[p]=a[c+p]*u+a[l+p]*h;return s}},co=class extends Ri{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},ho=class extends Ri{interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.settings||this.DefaultSettings_,u=h.inTangents,p=h.outTangents;if(!u||!p){let m=(n-e)/(i-e),v=1-m;for(let f=0;f!==o;++f)s[f]=a[c+f]*v+a[l+f]*m;return s}let d=2*o,g=t-1;for(let m=0;m!==o;++m){let v=a[c+m],f=a[l+m],_=g*d+2*m,y=p[_],M=p[_+1],S=t*d+2*m,E=u[S],D=u[S+1],T,x,A,L,U,R=(n-e)/(i-e);for(let N=0;N<8;N++){T=R*R,x=T*R,A=1-R,L=A*A,U=L*A;let O=U*e+3*L*R*y+3*A*T*E+x*i-n;if(Math.abs(O)<1e-10)break;let B=3*L*(y-e)+6*A*R*(E-y)+3*T*(i-E);if(Math.abs(B)<1e-10)break;R-=O/B,R=Math.max(0,Math.min(1,R))}s[m]=U*v+3*L*R*M+3*A*T*D+x*f}return s}},on=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ia(e,this.TimeBufferType),this.values=Ia(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ia(t.times,Array),values:Ia(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new co(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new lo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new oo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ho(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.settings=this.settings),e}setInterpolation(t){let e;switch(t){case ys:e=this.InterpolantFactoryMethodDiscrete;break;case Fa:e=this.InterpolantFactoryMethodLinear;break;case Na:e=this.InterpolantFactoryMethodSmooth;break;case Ll:e=this.InterpolantFactoryMethodBezier}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(t===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return At("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ys;case this.InterpolantFactoryMethodLinear:return Fa;case this.InterpolantFactoryMethodSmooth:return Na;case this.InterpolantFactoryMethodBezier:return Ll}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<t;)++s;for(;a!==-1&&n[a]>e;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(wt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(wt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){wt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){wt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&Pp(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){wt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Na,s=t.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=t[o];if(c!==t[o+1]&&(o!==1||c!==t[0]))if(i)l=!0;else{let h=o*n,u=h-n,p=h+n;for(let d=0;d!==n;++d){let g=e[h+d];if(g!==e[u+d]||g!==e[p+d]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*n,u=a*n;for(let p=0;p!==n;++p)e[u+p]=e[h+p]}++a}}if(s>0){t[a]=t[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=new this.constructor(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}};on.prototype.ValueTypeName="",on.prototype.TimeBufferType=Float32Array,on.prototype.ValueBufferType=Float32Array,on.prototype.DefaultInterpolation=Fa;var Si=class extends on{constructor(t,e,n){super(t,e,n)}};Si.prototype.ValueTypeName="bool",Si.prototype.ValueBufferType=Array,Si.prototype.DefaultInterpolation=ys,Si.prototype.InterpolantFactoryMethodLinear=void 0,Si.prototype.InterpolantFactoryMethodSmooth=void 0;var uo=class extends on{constructor(t,e,n,i){super(t,e,n,i)}};uo.prototype.ValueTypeName="color";var po=class extends on{constructor(t,e,n,i){super(t,e,n,i)}};po.prototype.ValueTypeName="number";var mo=class extends Ri{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)Ke.slerpFlat(s,0,a,c-o,a,c,l);return s}},Gs=class extends on{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new mo(this.times,this.values,this.getValueSize(),t)}};Gs.prototype.ValueTypeName="quaternion",Gs.prototype.InterpolantFactoryMethodSmooth=void 0;var bi=class extends on{constructor(t,e,n){super(t,e,n)}};bi.prototype.ValueTypeName="string",bi.prototype.ValueBufferType=Array,bi.prototype.DefaultInterpolation=ys,bi.prototype.InterpolantFactoryMethodLinear=void 0,bi.prototype.InterpolantFactoryMethodSmooth=void 0;var fo=class extends on{constructor(t,e,n,i){super(t,e,n,i)}};fo.prototype.ValueTypeName="vector";var go=class{constructor(t,e,n){let i=this,s,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,a===!1&&i.onStart!==void 0&&i.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,l),o===l&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},pd=new go,_o=class{constructor(t){this.manager=t!==void 0?t:pd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};_o.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vr=class extends Ne{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Dt(t),this.intensity=e}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Vs=class extends Vr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Dt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Il=new Vt,gu=new I,_u=new I,vo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=un,this.map=null,this.mapPass=null,this.matrix=new Vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wi,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;gu.setFromMatrixPosition(t.matrixWorld),e.position.copy(gu),_u.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(_u),e.updateMatrixWorld(),Il.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Il,e.coordinateSystem,e.reversedDepth),e.coordinateSystem===wr||e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Il)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Da=new I,La=new Ke,On=new I,Hr=class extends Ne{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Vt,this.projectionMatrix=new Vt,this.projectionMatrixInverse=new Vt,this.coordinateSystem=li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Da,La,On),On.x===1&&On.y===1&&On.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Da,La,On.set(1,1,1)).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorld.decompose(Da,La,On),On.x===1&&On.y===1&&On.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Da,La,On.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Mi=new I,vu=new rt,yu=new rt,Oe=class extends Hr{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=2*Cr*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(.5*Er*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return 2*Cr*Math.atan(Math.tan(.5*Er*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Mi.x,Mi.y).multiplyScalar(-t/Mi.z),Mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Mi.x,Mi.y).multiplyScalar(-t/Mi.z)}getViewSize(t,e){return this.getViewBounds(t,vu,yu),e.subVectors(yu,vu)}setViewOffset(t,e,n,i,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(.5*Er*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Hl=class extends vo{constructor(){super(new Oe(90,1,.5,500)),this.isPointLightShadow=!0}},Hs=class extends Vr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Hl}get power(){return 4*this.intensity*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Wr=class extends Hr{constructor(t=-1,e=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Wl=class extends vo{constructor(){super(new Wr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ki=class extends Vr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.target=new Ne,this.shadow=new Wl}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var xg=new Vt,Mg=new Vt,Sg=new Vt;var Sr=-90,yo=class extends Ne{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Oe(Sr,1,t,e);i.layers=this.layers,this.add(i);let s=new Oe(Sr,1,t,e);s.layers=this.layers,this.add(s);let a=new Oe(Sr,1,t,e);a.layers=this.layers,this.add(a);let o=new Oe(Sr,1,t,e);o.layers=this.layers,this.add(o);let l=new Oe(Sr,1,t,e);l.layers=this.layers,this.add(l);let c=new Oe(Sr,1,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,a,o,l]=e;for(let c of e)this.remove(c);if(t===li)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(t!==wr)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let v=!1;v=t.isWebGLRenderer===!0?t.state.buffers.depth.getReversed():t.reversedDepthBuffer,t.setRenderTarget(n,0,i),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,i),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.generateMipmaps=m,t.setRenderTarget(n,5,i),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,p,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},xo=class extends Oe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var bg=new I,Eg=new Ke,Tg=new I,wg=new I,Ag=new I;var Cg=new I,Rg=new Ke,Pg=new I,Ig=new I;var $c="\\[\\]\\.:\\/",o0=new RegExp("["+$c+"]","g"),Dl="[^"+$c+"]",l0="[^"+$c.replace("\\.","")+"]",c0=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Dl)+/(WCOD+)?/.source.replace("WCOD",l0)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Dl)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Dl)+"$"),h0=["material","materials","bones","map"],he=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(o0,"")}static parseTrackName(t){let e=c0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);h0.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t)return void At("PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material)return void wt("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!t.material.materials)return void wt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);t=t.material.materials;break;case"bones":if(!t.skeleton)return void wt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material)return void wt("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!t.material.map)return void wt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);t=t.material.map;break;default:if(t[n]===void 0)return void wt("PropertyBinding: Can not bind to objectName of node undefined.",this);t=t[n]}if(c!==void 0){if(t[c]===void 0)return void wt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);t=t[c]}}let a=t[i];if(a===void 0)return void wt("PropertyBinding: Trying to update property for track: "+e.nodeName+"."+i+" but it wasn't found.",t);let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry)return void wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!t.geometry.morphAttributes)return void wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};he.Composite=class{constructor(r,t,e){let n=e||he.parseTrackName(t);this._targetGroup=r,this._bindings=r.subscribe_(t,n)}getValue(r,t){this.bind();let e=this._targetGroup.nCachedObjects_,n=this._bindings[e];n!==void 0&&n.getValue(r,t)}setValue(r,t){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].setValue(r,t)}bind(){let r=this._bindings;for(let t=this._targetGroup.nCachedObjects_,e=r.length;t!==e;++t)r[t].bind()}unbind(){let r=this._bindings;for(let t=this._targetGroup.nCachedObjects_,e=r.length;t!==e;++t)r[t].unbind()}},he.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},he.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},he.prototype.GetterByBindingType=[he.prototype._getValue_direct,he.prototype._getValue_array,he.prototype._getValue_arrayElement,he.prototype._getValue_toArray],he.prototype.SetterByBindingTypeAndVersioning=[[he.prototype._setValue_direct,he.prototype._setValue_direct_setNeedsUpdate,he.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[he.prototype._setValue_array,he.prototype._setValue_array_setNeedsUpdate,he.prototype._setValue_array_setMatrixWorldNeedsUpdate],[he.prototype._setValue_arrayElement,he.prototype._setValue_arrayElement_setNeedsUpdate,he.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[he.prototype._setValue_fromArray,he.prototype._setValue_fromArray_setNeedsUpdate,he.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Dg=new Float32Array(1);var xu=new Vt,Ws=class{constructor(t,e,n=0,i=1/0){this.ray=new kn(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Pr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):wt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return xu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(xu),this}intersectObject(t,e=!0,n=[]){return Xl(t,this,n,e),n.sort(Mu),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)Xl(t[i],this,n,e);return n.sort(Mu),n}};function Mu(r,t){return r.distance-t.distance}function Xl(r,t,e,n){let i=!0;if(r.layers.test(t.layers)&&r.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let s=r.children;for(let a=0,o=s.length;a<o;a++)Xl(s[a],t,e,!0)}}var Xr=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Gt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Gt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Lg=new rt;var Ng=new I,Ug=new I,Fg=new I,Og=new I,Bg=new I,zg=new I,kg=new I;var Gg=new I;var Vg=new I,Hg=new Vt,Wg=new Vt;var Xg=new I,jg=new Dt,qg=new Dt;var Yg=new I,Zg=new I,Jg=new I;var Kg=new I,$g=new Hr;var Qg=new Ae;var t_=new I;var Xs=class extends zn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){t!==void 0?(this.domElement!==null&&this.disconnect(),this.domElement=t):At("Controls: connect() now requires an element.")}disconnect(){}dispose(){}update(){}};function Qc(r,t,e,n){let i=(function(s){switch(s){case un:case hc:return{byteLength:1,components:1};case Jr:case uc:case Wn:return{byteLength:2,components:1};case Ao:case Co:return{byteLength:2,components:4};case ui:case wo:case xn:return{byteLength:4,components:1};case dc:case pc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)})(n);switch(e){case 1021:return r*t;case Ro:case Po:return r*t/i.components*i.byteLength;case 1030:case 1031:return r*t*2/i.components*i.byteLength;case 1022:return r*t*3/i.components*i.byteLength;case In:case 1033:return r*t*4/i.components*i.byteLength;case 33776:case 33777:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(r,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(r,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:case 37808:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(r/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(r/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"183"}})),typeof window<"u"&&(window.__THREE__?At("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="183");function Fd(){let r=null,t=!1,e=null,n=null;function i(s,a){e(s,a),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function p0(r){let t=new WeakMap;return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(e){e.isInterleavedBufferAttribute&&(e=e.data);let n=t.get(e);n&&(r.deleteBuffer(n.buffer),t.delete(e))},update:function(e,n){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let s=t.get(e);return void((!s||s.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version}))}let i=t.get(e);if(i===void 0)t.set(e,(function(s,a){let o=s.array,l=s.usage,c=o.byteLength,h=r.createBuffer(),u;if(r.bindBuffer(a,h),r.bufferData(a,o,l),s.onUploadCallback(),o instanceof Float32Array)u=r.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)u=r.HALF_FLOAT;else if(o instanceof Uint16Array)u=s.isFloat16BufferAttribute?r.HALF_FLOAT:r.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=r.SHORT;else if(o instanceof Uint32Array)u=r.UNSIGNED_INT;else if(o instanceof Int32Array)u=r.INT;else if(o instanceof Int8Array)u=r.BYTE;else if(o instanceof Uint8Array)u=r.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=r.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:c}})(e,n));else if(i.version<e.version){if(i.size!==e.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let l=a.array,c=a.updateRanges;if(r.bindBuffer(o,s),c.length===0)r.bufferSubData(o,0,l);else{c.sort((u,p)=>u.start-p.start);let h=0;for(let u=1;u<c.length;u++){let p=c[h],d=c[u];d.start<=p.start+p.count+1?p.count=Math.max(p.count,d.start+d.count-p.start):(++h,c[h]=d)}c.length=h+1;for(let u=0,p=c.length;u<p;u++){let d=c[u];r.bufferSubData(o,d.start*l.BYTES_PER_ELEMENT,l,d.start,d.count)}a.clearUpdateRanges()}a.onUploadCallback()})(i.buffer,e,n),i.version=e.version}}}}var Wt={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},mt={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},jn={basic:{uniforms:Xe([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:Xe([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Dt(0)},envMapIntensity:{value:1}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:Xe([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:Xe([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:Xe([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new Dt(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:Xe([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:Xe([mt.points,mt.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:Xe([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:Xe([mt.common,mt.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:Xe([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:Xe([mt.sprite,mt.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distance:{uniforms:Xe([mt.common,mt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distance_vert,fragmentShader:Wt.distance_frag},shadow:{uniforms:Xe([mt.lights,mt.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};jn.physical={uniforms:Xe([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};var Oo={r:0,b:0,g:0},rr=new vn,m0=new Vt;function f0(r,t,e,n,i,s){let a=new Dt(0),o,l,c=i===!0?0:1,h=null,u=0,p=null;function d(m){let v=m.isScene===!0?m.background:null;if(v&&v.isTexture){let f=m.backgroundBlurriness>0;v=t.get(v,f)}return v}function g(m,v){m.getRGB(Oo,Kc(r)),e.buffers.color.setClear(Oo.r,Oo.g,Oo.b,v,s)}return{getClearColor:function(){return a},setClearColor:function(m,v=1){a.set(m),c=v,g(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(m){c=m,g(a,c)},render:function(m){let v=!1,f=d(m);f===null?g(a,c):f&&f.isColor&&(g(f,1),v=!0);let _=r.xr.getEnvironmentBlendMode();_==="additive"?e.buffers.color.setClear(0,0,0,1,s):_==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(r.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))},addToRenderList:function(m,v){let f=d(v);f&&(f.isCubeTexture||f.mapping===Zs)?(l===void 0&&(l=new ae(new Rn(1,1,1),new hn({name:"BackgroundCubeMaterial",uniforms:ir(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(_,y,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),rr.copy(v.backgroundRotation),rr.x*=-1,rr.y*=-1,rr.z*=-1,f.isCubeTexture&&f.isRenderTargetTexture===!1&&(rr.y*=-1,rr.z*=-1),l.material.uniforms.envMap.value=f,l.material.uniforms.flipEnvMap.value=f.isCubeTexture&&f.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(m0.makeRotationFromEuler(rr)),l.material.toneMapped=ee.getTransfer(f.colorSpace)!==re,h===f&&u===f.version&&p===r.toneMapping||(l.material.needsUpdate=!0,h=f,u=f.version,p=r.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null)):f&&f.isTexture&&(o===void 0&&(o=new ae(new Gn(2,2),new hn({name:"BackgroundMaterial",uniforms:ir(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:qr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=f,o.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,o.material.toneMapped=ee.getTransfer(f.colorSpace)!==re,f.matrixAutoUpdate===!0&&f.updateMatrix(),o.material.uniforms.uvTransform.value.copy(f.matrix),h===f&&u===f.version&&p===r.toneMapping||(o.material.needsUpdate=!0,h=f,u=f.version,p=r.toneMapping),o.layers.enableAll(),m.unshift(o,o.geometry,o.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0)}}}function g0(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=c(null),s=i,a=!1;function o(f){return r.bindVertexArray(f)}function l(f){return r.deleteVertexArray(f)}function c(f){let _=[],y=[],M=[];for(let S=0;S<e;S++)_[S]=0,y[S]=0,M[S]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:_,enabledAttributes:y,attributeDivisors:M,object:f,attributes:{},index:null}}function h(){let f=s.newAttributes;for(let _=0,y=f.length;_<y;_++)f[_]=0}function u(f){p(f,0)}function p(f,_){let y=s.newAttributes,M=s.enabledAttributes,S=s.attributeDivisors;y[f]=1,M[f]===0&&(r.enableVertexAttribArray(f),M[f]=1),S[f]!==_&&(r.vertexAttribDivisor(f,_),S[f]=_)}function d(){let f=s.newAttributes,_=s.enabledAttributes;for(let y=0,M=_.length;y<M;y++)_[y]!==f[y]&&(r.disableVertexAttribArray(y),_[y]=0)}function g(f,_,y,M,S,E,D){D===!0?r.vertexAttribIPointer(f,_,y,S,E):r.vertexAttribPointer(f,_,y,M,S,E)}function m(){v(),a=!0,s!==i&&(s=i,o(s.object))}function v(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(f,_,y,M,S){let E=!1,D=(function(T,x,A,L){let U=L.wireframe===!0,R=n[x.id];R===void 0&&(R={},n[x.id]=R);let N=T.isInstancedMesh===!0?T.id:0,O=R[N];O===void 0&&(O={},R[N]=O);let B=O[A.id];B===void 0&&(B={},O[A.id]=B);let G=B[U];return G===void 0&&(G=c(r.createVertexArray()),B[U]=G),G})(f,M,y,_);s!==D&&(s=D,o(s.object)),E=(function(T,x,A,L){let U=s.attributes,R=x.attributes,N=0,O=A.getAttributes();for(let B in O)if(O[B].location>=0){let G=U[B],Q=R[B];if(Q===void 0&&(B==="instanceMatrix"&&T.instanceMatrix&&(Q=T.instanceMatrix),B==="instanceColor"&&T.instanceColor&&(Q=T.instanceColor)),G===void 0||G.attribute!==Q||Q&&G.data!==Q.data)return!0;N++}return s.attributesNum!==N||s.index!==L})(f,M,y,S),E&&(function(T,x,A,L){let U={},R=x.attributes,N=0,O=A.getAttributes();for(let B in O)if(O[B].location>=0){let G=R[B];G===void 0&&(B==="instanceMatrix"&&T.instanceMatrix&&(G=T.instanceMatrix),B==="instanceColor"&&T.instanceColor&&(G=T.instanceColor));let Q={};Q.attribute=G,G&&G.data&&(Q.data=G.data),U[B]=Q,N++}s.attributes=U,s.attributesNum=N,s.index=L})(f,M,y,S),S!==null&&t.update(S,r.ELEMENT_ARRAY_BUFFER),(E||a)&&(a=!1,(function(T,x,A,L){h();let U=L.attributes,R=A.getAttributes(),N=x.defaultAttributeValues;for(let O in R){let B=R[O];if(B.location>=0){let G=U[O];if(G===void 0&&(O==="instanceMatrix"&&T.instanceMatrix&&(G=T.instanceMatrix),O==="instanceColor"&&T.instanceColor&&(G=T.instanceColor)),G!==void 0){let Q=G.normalized,Y=G.itemSize,tt=t.get(G);if(tt===void 0)continue;let ht=tt.buffer,ct=tt.type,et=tt.bytesPerElement,nt=ct===r.INT||ct===r.UNSIGNED_INT||G.gpuType===wo;if(G.isInterleavedBufferAttribute){let ut=G.data,St=ut.stride,Bt=G.offset;if(ut.isInstancedInterleavedBuffer){for(let C=0;C<B.locationSize;C++)p(B.location+C,ut.meshPerAttribute);T.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let C=0;C<B.locationSize;C++)u(B.location+C);r.bindBuffer(r.ARRAY_BUFFER,ht);for(let C=0;C<B.locationSize;C++)g(B.location+C,Y/B.locationSize,ct,Q,St*et,(Bt+Y/B.locationSize*C)*et,nt)}else{if(G.isInstancedBufferAttribute){for(let ut=0;ut<B.locationSize;ut++)p(B.location+ut,G.meshPerAttribute);T.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let ut=0;ut<B.locationSize;ut++)u(B.location+ut);r.bindBuffer(r.ARRAY_BUFFER,ht);for(let ut=0;ut<B.locationSize;ut++)g(B.location+ut,Y/B.locationSize,ct,Q,Y*et,Y/B.locationSize*ut*et,nt)}}else if(N!==void 0){let Q=N[O];if(Q!==void 0)switch(Q.length){case 2:r.vertexAttrib2fv(B.location,Q);break;case 3:r.vertexAttrib3fv(B.location,Q);break;case 4:r.vertexAttrib4fv(B.location,Q);break;default:r.vertexAttrib1fv(B.location,Q)}}}}d()})(f,_,y,M),S!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(S).buffer))},reset:m,resetDefaultState:v,dispose:function(){m();for(let f in n){let _=n[f];for(let y in _){let M=_[y];for(let S in M){let E=M[S];for(let D in E)l(E[D].object),delete E[D];delete M[S]}}delete n[f]}},releaseStatesOfGeometry:function(f){if(n[f.id]===void 0)return;let _=n[f.id];for(let y in _){let M=_[y];for(let S in M){let E=M[S];for(let D in E)l(E[D].object),delete E[D];delete M[S]}}delete n[f.id]},releaseStatesOfObject:function(f){for(let _ in n){let y=n[_],M=f.isInstancedMesh===!0?f.id:0,S=y[M];if(S!==void 0){for(let E in S){let D=S[E];for(let T in D)l(D[T].object),delete D[T];delete S[E]}delete y[M],Object.keys(y).length===0&&delete n[_]}}},releaseStatesOfProgram:function(f){for(let _ in n){let y=n[_];for(let M in y){let S=y[M];if(S[f.id]===void 0)continue;let E=S[f.id];for(let D in E)l(E[D].object),delete E[D];delete S[f.id]}}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:d}}function _0(r,t,e){let n;function i(s,a,o){o!==0&&(r.drawArraysInstanced(n,s,a,o),e.update(a,n,o))}this.setMode=function(s){n=s},this.render=function(s,a){r.drawArrays(n,s,a),e.update(a,n,1)},this.renderInstances=i,this.renderMultiDraw=function(s,a,o){if(o===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,s,0,a,0,o);let l=0;for(let c=0;c<o;c++)l+=a[c];e.update(l,n,1)},this.renderMultiDrawInstances=function(s,a,o,l){if(o===0)return;let c=t.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<s.length;h++)i(s[h],a[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(n,s,0,a,0,l,0,o);let h=0;for(let u=0;u<o;u++)h+=a[u]*l[u];e.update(h,n,1)}}}function v0(r,t,e,n){let i;function s(l){if(l==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";l="mediump"}return l==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=e.precision!==void 0?e.precision:"highp",o=s(a);return o!==a&&(At("WebGLRenderer:",a,"not supported, using",o,"instead."),a=o),{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let l=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(l.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:s,textureFormatReadable:function(l){return l===In||n.convert(l)===r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(l){let c=l===Wn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(l!==un&&n.convert(l)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&l!==xn&&!c)},precision:a,logarithmicDepthBuffer:e.logarithmicDepthBuffer===!0,reversedDepthBuffer:e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),maxTextures:r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),maxVertexTextures:r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),maxTextureSize:r.getParameter(r.MAX_TEXTURE_SIZE),maxCubemapSize:r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:r.getParameter(r.MAX_VERTEX_ATTRIBS),maxVertexUniforms:r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:r.getParameter(r.MAX_VARYING_VECTORS),maxFragmentUniforms:r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),maxSamples:r.getParameter(r.MAX_SAMPLES),samples:r.getParameter(r.SAMPLES)}}function y0(r){let t=this,e=null,n=0,i=!1,s=!1,a=new gn,o=new zt,l={value:null,needsUpdate:!1};function c(h,u,p,d){let g=h!==null?h.length:0,m=null;if(g!==0){if(m=l.value,d!==!0||m===null){let v=p+4*g,f=u.matrixWorldInverse;o.getNormalMatrix(f),(m===null||m.length<v)&&(m=new Float32Array(v));for(let _=0,y=p;_!==g;++_,y+=4)a.copy(h[_]).applyMatrix4(f,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let p=h.length!==0||u||n!==0||i;return i=u,n=h.length,p},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){e=c(h,u,0)},this.setState=function(h,u,p){let d=h.clippingPlanes,g=h.clipIntersection,m=h.clipShadows,v=r.get(h);if(!i||d===null||d.length===0||s&&!m)s?c(null):(function(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0})();else{let f=s?0:n,_=4*f,y=v.clippingState||null;l.value=y,y=c(d,u,_,p);for(let M=0;M!==_;++M)y[M]=e[M];v.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=f}}}var md=[.125,.215,.35,.446,.526,.582],Ks=20,$s=new Wr,fd=new Dt,th=null,eh=0,nh=0,ih=!1,x0=new I,es=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,i=100,s={}){let{size:a=256,position:o=x0}=s;th=this._renderer.getRenderTarget(),eh=this._renderer.getActiveCubeFace(),nh=this._renderer.getActiveMipmapLevel(),ih=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_d(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(th,eh,nh),this._renderer.xr.enabled=ih,t.scissorTest=!1,Qr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Zr||t.mapping===$i?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),th=this._renderer.getRenderTarget(),eh=this._renderer.getActiveCubeFace(),nh=this._renderer.getActiveMipmapLevel(),ih=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:He,minFilter:He,generateMipmaps:!1,type:Wn,format:In,colorSpace:Xi,depthBuffer:!1},i=gd(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=gd(t,e,n);let{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],h=a,u=a-4+1+md.length;for(let p=0;p<u;p++){let d=Math.pow(2,h);o.push(d);let g=1/d;p>a-4?g=md[p-a+4-1]:p===0&&(g=0),l.push(g);let m=1/(d-2),v=-m,f=1+m,_=[v,v,f,v,f,f,v,v,f,f,v,f],y=6,M=6,S=3,E=2,D=1,T=new Float32Array(S*M*y),x=new Float32Array(E*M*y),A=new Float32Array(D*M*y);for(let U=0;U<y;U++){let R=U%3*2/3-1,N=U>2?0:-1,O=[R,N,0,R+2/3,N,0,R+2/3,N+1,0,R,N,0,R+2/3,N+1,0,R,N+1,0];T.set(O,S*M*U),x.set(_,E*M*U);let B=[U,U,U,U,U,U];A.set(B,D*M*U)}let L=new le;L.setAttribute("position",new en(T,S)),L.setAttribute("uv",new en(x,E)),L.setAttribute("faceIndex",new en(A,D)),c.push(new ae(L,null)),h>4&&h--}return{lodMeshes:c,sizeLods:o,sigmas:l}})(s)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(Ks),h=new I(0,1,0);return new hn({name:"SphericalGaussianBlur",defines:{n:Ks,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:zo(),fragmentShader:`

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
		`,blending:Hn,depthTest:!1,depthWrite:!1})})(s,t,e),this._ggxMaterial=(function(a,o,l){return new hn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:256,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:zo(),fragmentShader:`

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
		`,blending:Hn,depthTest:!1,depthWrite:!1})})(s,t,e)}return i}_compileMaterial(t){let e=new ae(new le,t);this._renderer.compile(e,$s)}_sceneToCubeUV(t,e,n,i,s){let a=new Oe(90,1,e,n),o=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],c=this._renderer,h=c.autoClear,u=c.toneMapping;c.getClearColor(fd),c.toneMapping=Pn,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(i),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ae(new Rn,new qi({name:"PMREM.Background",side:We,depthWrite:!1,depthTest:!1})));let p=this._backgroundBox,d=p.material,g=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,g=!0):(d.color.copy(fd),g=!0);for(let v=0;v<6;v++){let f=v%3;f===0?(a.up.set(0,o[v],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x+l[v],s.y,s.z)):f===1?(a.up.set(0,0,o[v]),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y+l[v],s.z)):(a.up.set(0,o[v],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y,s.z+l[v]));let _=this._cubeSize;Qr(i,f*_,v>2?_:0,_,_),c.setRenderTarget(i),g&&c.render(p,a),c.render(t,a)}c.toneMapping=u,c.autoClear=h,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===Zr||t.mapping===$i;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=vd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_d());let s=i?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=s,s.uniforms.envMap.value=t;let o=this._cubeSize;Qr(e,0,0,3*o,2*o),n.setRenderTarget(e),n.render(a,$s)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodMeshes.length;for(let s=1;s<i;s++)this._applyGGXFilter(t,s-1,s);e.autoClear=n}_applyGGXFilter(t,e,n){let i=this._renderer,s=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),u=Math.sqrt(c*c-h*h)*(0+1.25*c),{_lodMax:p}=this,d=this._sizeLods[n],g=3*d*(n>p-4?n-p+4:0),m=4*(this._cubeSize-d);l.envMap.value=t.texture,l.roughness.value=u,l.mipInt.value=p-e,Qr(s,g,m,3*d,2*d),i.setRenderTarget(s),i.render(o,$s),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=p-n,Qr(t,g,m,3*d,2*d),i.setRenderTarget(t),i.render(o,$s)}_blur(t,e,n,i,s){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",s),this._halfBlur(a,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&wt("blur direction must be either latitudinal or longitudinal!");let h=this._lodMeshes[i];h.material=c;let u=c.uniforms,p=this._sizeLods[n]-1,d=isFinite(s)?Math.PI/(2*p):2*Math.PI/39,g=s/d,m=isFinite(s)?1+Math.floor(3*g):Ks;m>Ks&&At(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to 20`);let v=[],f=0;for(let M=0;M<Ks;++M){let S=M/g,E=Math.exp(-S*S/2);v.push(E),M===0?f+=E:M<m&&(f+=2*E)}for(let M=0;M<v.length;M++)v[M]=v[M]/f;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=v,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=d,u.mipInt.value=_-n;let y=this._sizeLods[i];Qr(e,3*y*(i>_-4?i-_+4:0),4*(this._cubeSize-y),3*y,2*y),l.setRenderTarget(e),l.render(h,$s)}};function gd(r,t,e){let n=new ln(r,t,e);return n.texture.mapping=Zs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Qr(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function _d(){return new hn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zo(),fragmentShader:`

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
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function vd(){return new hn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function zo(){return`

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
	`}var ko=class extends ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Rs(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Rn(5,5,5),s=new hn({name:"CubemapFromEquirect",uniforms:ir(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:We,blending:Hn});s.uniforms.tEquirect.value=e;let a=new ae(i,s),o=e.minFilter;return e.minFilter===Qi&&(e.minFilter=He),new yo(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(s)}};function M0(r){let t=new WeakMap,e=new WeakMap,n=null;function i(o,l){return l===bo?o.mapping=Zr:l===Eo&&(o.mapping=$i),o}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(o){let l=o.target;l.removeEventListener("dispose",a);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}return{get:function(o,l=!1){return o==null?null:l?(function(c){if(c&&c.isTexture){let h=c.mapping,u=h===bo||h===Eo,p=h===Zr||h===$i;if(u||p){let d=e.get(c),g=d!==void 0?d.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==g)return n===null&&(n=new es(r)),d=u?n.fromEquirectangular(c,d):n.fromCubemap(c,d),d.texture.pmremVersion=c.pmremVersion,e.set(c,d),d.texture;if(d!==void 0)return d.texture;{let m=c.image;return u&&m&&m.height>0||p&&m&&(function(v){let f=0,_=6;for(let y=0;y<_;y++)v[y]!==void 0&&f++;return f===_})(m)?(n===null&&(n=new es(r)),d=u?n.fromEquirectangular(c):n.fromCubemap(c),d.texture.pmremVersion=c.pmremVersion,e.set(c,d),c.addEventListener("dispose",a),d.texture):null}}}return c})(o):(function(c){if(c&&c.isTexture){let h=c.mapping;if(h===bo||h===Eo){if(t.has(c))return i(t.get(c).texture,c.mapping);{let u=c.image;if(u&&u.height>0){let p=new ko(u.height);return p.fromEquirectangularTexture(r,c),t.set(c,p),c.addEventListener("dispose",s),i(p.texture,c.mapping)}return null}}}return c})(o)},dispose:function(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}}}function S0(r){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=r.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Ss("WebGLRenderer: "+n+" extension not supported."),i}}}function b0(r,t,e,n){let i={},s=new WeakMap;function a(l){let c=l.target;c.index!==null&&t.remove(c.index);for(let u in c.attributes)t.remove(c.attributes[u]);c.removeEventListener("dispose",a),delete i[c.id];let h=s.get(c);h&&(t.remove(h),s.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,e.memory.geometries--}function o(l){let c=[],h=l.index,u=l.attributes.position,p=0;if(u===void 0)return;if(h!==null){let m=h.array;p=h.version;for(let v=0,f=m.length;v<f;v+=3){let _=m[v+0],y=m[v+1],M=m[v+2];c.push(_,y,y,M,M,_)}}else{let m=u.array;p=u.version;for(let v=0,f=m.length/3-1;v<f;v+=3){let _=v+0,y=v+1,M=v+2;c.push(_,y,y,M,M,_)}}let d=new(u.count>=65535?Ts:Es)(c,1);d.version=p;let g=s.get(l);g&&t.remove(g),s.set(l,d)}return{get:function(l,c){return i[c.id]===!0||(c.addEventListener("dispose",a),i[c.id]=!0,e.memory.geometries++),c},update:function(l){let c=l.attributes;for(let h in c)t.update(c[h],r.ARRAY_BUFFER)},getWireframeAttribute:function(l){let c=s.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return s.get(l)}}}function E0(r,t,e){let n,i,s;function a(o,l,c){c!==0&&(r.drawElementsInstanced(n,l,i,o*s,c),e.update(l,n,c))}this.setMode=function(o){n=o},this.setIndex=function(o){i=o.type,s=o.bytesPerElement},this.render=function(o,l){r.drawElements(n,l,i,o*s),e.update(l,n,1)},this.renderInstances=a,this.renderMultiDraw=function(o,l,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,i,o,0,c);let h=0;for(let u=0;u<c;u++)h+=l[u];e.update(h,n,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let p=0;p<o.length;p++)a(o[p]/s,l[p],h[p]);else{u.multiDrawElementsInstancedWEBGL(n,l,0,i,o,0,h,0,c);let p=0;for(let d=0;d<c;d++)p+=l[d]*h[d];e.update(p,n,1)}}}function T0(r){let t={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:t,programs:null,autoReset:!0,reset:function(){t.calls=0,t.triangles=0,t.points=0,t.lines=0},update:function(e,n,i){switch(t.calls++,n){case r.TRIANGLES:t.triangles+=i*(e/3);break;case r.LINES:t.lines+=i*(e/2);break;case r.LINE_STRIP:t.lines+=i*(e-1);break;case r.LINE_LOOP:t.lines+=i*e;break;case r.POINTS:t.points+=i*e;break;default:wt("WebGLInfo: Unknown draw mode:",n)}}}}function w0(r,t,e){let n=new WeakMap,i=new ue;return{update:function(s,a,o){let l=s.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,u=n.get(a);if(u===void 0||u.count!==h){let T=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",T)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],f=a.morphAttributes.color||[],_=0;p===!0&&(_=1),d===!0&&(_=2),g===!0&&(_=3);let y=a.attributes.position.count*_,M=1;y>t.maxTextureSize&&(M=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let S=new Float32Array(y*M*4*h),E=new bs(S,y,M,h);E.type=xn,E.needsUpdate=!0;let D=4*_;for(let x=0;x<h;x++){let A=m[x],L=v[x],U=f[x],R=y*M*4*x;for(let N=0;N<A.count;N++){let O=N*D;p===!0&&(i.fromBufferAttribute(A,N),S[R+O+0]=i.x,S[R+O+1]=i.y,S[R+O+2]=i.z,S[R+O+3]=0),d===!0&&(i.fromBufferAttribute(L,N),S[R+O+4]=i.x,S[R+O+5]=i.y,S[R+O+6]=i.z,S[R+O+7]=0),g===!0&&(i.fromBufferAttribute(U,N),S[R+O+8]=i.x,S[R+O+9]=i.y,S[R+O+10]=i.z,S[R+O+11]=U.itemSize===4?i.w:1)}}u={count:h,texture:E,size:new rt(y,M)},n.set(a,u),a.addEventListener("dispose",T)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(r,"morphTexture",s.morphTexture,e);else{let p=0;for(let g=0;g<l.length;g++)p+=l[g];let d=a.morphTargetsRelative?1:1-p;o.getUniforms().setValue(r,"morphTargetBaseInfluence",d),o.getUniforms().setValue(r,"morphTargetInfluences",l)}o.getUniforms().setValue(r,"morphTargetsTexture",u.texture,e),o.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}}}function A0(r,t,e,n,i){let s=new WeakMap;function a(o){let l=o.target;l.removeEventListener("dispose",a),n.releaseStatesOfObject(l),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:function(o){let l=i.render.frame,c=o.geometry,h=t.get(o,c);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),o.isInstancedMesh&&(o.hasEventListener("dispose",a)===!1&&o.addEventListener("dispose",a),s.get(o)!==l&&(e.update(o.instanceMatrix,r.ARRAY_BUFFER),o.instanceColor!==null&&e.update(o.instanceColor,r.ARRAY_BUFFER),s.set(o,l))),o.isSkinnedMesh){let u=o.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return h},dispose:function(){s=new WeakMap}}}var C0={[ic]:"LINEAR_TONE_MAPPING",[rc]:"REINHARD_TONE_MAPPING",[sc]:"CINEON_TONE_MAPPING",[Ys]:"ACES_FILMIC_TONE_MAPPING",[oc]:"AGX_TONE_MAPPING",[lc]:"NEUTRAL_TONE_MAPPING",[ac]:"CUSTOM_TONE_MAPPING"};function R0(r,t,e,n,i){let s=new ln(t,e,{type:r,depthBuffer:n,stencilBuffer:i}),a=new ln(t,e,{type:Wn,depthBuffer:!1,stencilBuffer:!1}),o=new le;o.setAttribute("position",new Tt([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new Tt([0,2,0,0,2,0],2));let l=new ro({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new ae(o,l),h=new Wr(-1,1,1,-1,0,1),u,p=null,d=null,g=!1,m=null,v=[],f=!1;this.setSize=function(_,y){s.setSize(_,y),a.setSize(_,y);for(let M=0;M<v.length;M++){let S=v[M];S.setSize&&S.setSize(_,y)}},this.setEffects=function(_){v=_,f=v.length>0&&v[0].isRenderPass===!0;let y=s.width,M=s.height;for(let S=0;S<v.length;S++){let E=v[S];E.setSize&&E.setSize(y,M)}},this.begin=function(_,y){if(g||_.toneMapping===Pn&&v.length===0)return!1;if(m=y,y!==null){let M=y.width,S=y.height;s.width===M&&s.height===S||this.setSize(M,S)}return f===!1&&_.setRenderTarget(s),u=_.toneMapping,_.toneMapping=Pn,!0},this.hasRenderPass=function(){return f},this.end=function(_,y){_.toneMapping=u,g=!0;let M=s,S=a;for(let E=0;E<v.length;E++){let D=v[E];if(D.enabled!==!1&&(D.render(_,S,M,y),D.needsSwap!==!1)){let T=M;M=S,S=T}}if(p!==_.outputColorSpace||d!==_.toneMapping){p=_.outputColorSpace,d=_.toneMapping,l.defines={},ee.getTransfer(p)===re&&(l.defines.SRGB_TRANSFER="");let E=C0[d];E&&(l.defines[E]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=M.texture,_.setRenderTarget(m),_.render(c,h),m=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){s.dispose(),a.dispose(),o.dispose(),l.dispose()}}var Od=new Je,ah=new Ai(1,1),Bd=new bs,zd=new za,kd=new Rs,yd=[],xd=[],Md=new Float32Array(16),Sd=new Float32Array(9),bd=new Float32Array(4);function ns(r,t,e){let n=r[0];if(n<=0||n>0)return r;let i=t*e,s=yd[i];if(s===void 0&&(s=new Float32Array(i),yd[i]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function Ce(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function Re(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function Vo(r,t){let e=xd[t];e===void 0&&(e=new Int32Array(t),xd[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function P0(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function I0(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y||(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;r.uniform2fv(this.addr,t),Re(e,t)}}function D0(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z||(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)e[0]===t.r&&e[1]===t.g&&e[2]===t.b||(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ce(e,t))return;r.uniform3fv(this.addr,t),Re(e,t)}}function L0(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z&&e[3]===t.w||(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;r.uniform4fv(this.addr,t),Re(e,t)}}function N0(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,n))return;bd.set(n),r.uniformMatrix2fv(this.addr,!1,bd),Re(e,n)}}function U0(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,n))return;Sd.set(n),r.uniformMatrix3fv(this.addr,!1,Sd),Re(e,n)}}function F0(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,n))return;Md.set(n),r.uniformMatrix4fv(this.addr,!1,Md),Re(e,n)}}function O0(r,t){let e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function B0(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y||(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;r.uniform2iv(this.addr,t),Re(e,t)}}function z0(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z||(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;r.uniform3iv(this.addr,t),Re(e,t)}}function k0(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z&&e[3]===t.w||(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;r.uniform4iv(this.addr,t),Re(e,t)}}function G0(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function V0(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y||(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;r.uniform2uiv(this.addr,t),Re(e,t)}}function H0(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z||(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;r.uniform3uiv(this.addr,t),Re(e,t)}}function W0(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z&&e[3]===t.w||(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;r.uniform4uiv(this.addr,t),Re(e,t)}}function X0(r,t,e){let n=this.cache,i=e.allocateTextureUnit(),s;n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),this.type===r.SAMPLER_2D_SHADOW?(ah.compareFunction=e.isReversedDepthBuffer()?Fo:Uo,s=ah):s=Od,e.setTexture2D(t||s,i)}function j0(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||zd,i)}function q0(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||kd,i)}function Y0(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Bd,i)}function Z0(r,t){r.uniform1fv(this.addr,t)}function J0(r,t){let e=ns(t,this.size,2);r.uniform2fv(this.addr,e)}function K0(r,t){let e=ns(t,this.size,3);r.uniform3fv(this.addr,e)}function $0(r,t){let e=ns(t,this.size,4);r.uniform4fv(this.addr,e)}function Q0(r,t){let e=ns(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function tm(r,t){let e=ns(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function em(r,t){let e=ns(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function nm(r,t){r.uniform1iv(this.addr,t)}function im(r,t){r.uniform2iv(this.addr,t)}function rm(r,t){r.uniform3iv(this.addr,t)}function sm(r,t){r.uniform4iv(this.addr,t)}function am(r,t){r.uniform1uiv(this.addr,t)}function om(r,t){r.uniform2uiv(this.addr,t)}function lm(r,t){r.uniform3uiv(this.addr,t)}function cm(r,t){r.uniform4uiv(this.addr,t)}function hm(r,t,e){let n=this.cache,i=t.length,s=Vo(e,i),a;Ce(n,s)||(r.uniform1iv(this.addr,s),Re(n,s)),a=this.type===r.SAMPLER_2D_SHADOW?ah:Od;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,s[o])}function um(r,t,e){let n=this.cache,i=t.length,s=Vo(e,i);Ce(n,s)||(r.uniform1iv(this.addr,s),Re(n,s));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||zd,s[a])}function dm(r,t,e){let n=this.cache,i=t.length,s=Vo(e,i);Ce(n,s)||(r.uniform1iv(this.addr,s),Re(n,s));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||kd,s[a])}function pm(r,t,e){let n=this.cache,i=t.length,s=Vo(e,i);Ce(n,s)||(r.uniform1iv(this.addr,s),Re(n,s));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Bd,s[a])}var oh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=(function(i){switch(i){case 5126:return P0;case 35664:return I0;case 35665:return D0;case 35666:return L0;case 35674:return N0;case 35675:return U0;case 35676:return F0;case 5124:case 35670:return O0;case 35667:case 35671:return B0;case 35668:case 35672:return z0;case 35669:case 35673:return k0;case 5125:return G0;case 36294:return V0;case 36295:return H0;case 36296:return W0;case 35678:case 36198:case 36298:case 36306:case 35682:return X0;case 35679:case 36299:case 36307:return j0;case 35680:case 36300:case 36308:case 36293:return q0;case 36289:case 36303:case 36311:case 36292:return Y0}})(e.type)}},lh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=(function(i){switch(i){case 5126:return Z0;case 35664:return J0;case 35665:return K0;case 35666:return $0;case 35674:return Q0;case 35675:return tm;case 35676:return em;case 5124:case 35670:return nm;case 35667:case 35671:return im;case 35668:case 35672:return rm;case 35669:case 35673:return sm;case 5125:return am;case 36294:return om;case 36295:return lm;case 36296:return cm;case 35678:case 36198:case 36298:case 36306:case 35682:return hm;case 35679:case 36299:case 36307:return um;case 35680:case 36300:case 36308:case 36293:return dm;case 36289:case 36303:case 36311:case 36292:return pm}})(e.type)}},ch=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let o=i[s];o.setValue(t,e[o.id],n)}}},rh=/(\w+)(\])?(\[|\.)?/g;function Ed(r,t){r.seq.push(t),r.map[t.id]=t}function mm(r,t,e){let n=r.name,i=n.length;for(rh.lastIndex=0;;){let s=rh.exec(n),a=rh.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===i){Ed(e,c===void 0?new oh(o,r,t):new lh(o,r,t));break}{let h=e.map[o];h===void 0&&(h=new ch(o),Ed(e,h)),e=h}}}var ts=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a);mm(o,t.getUniformLocation(e,o.name),this)}let i=[],s=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):s.push(a);i.length>0&&(this.seq=i.concat(s))}setValue(t,e,n,i){let s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,a=e.length;s!==a;++s){let o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function Td(r,t,e){let n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}var fm=0,wd=new zt;function Ad(r,t,e){let n=r.getShaderParameter(t,r.COMPILE_STATUS),i=(r.getShaderInfoLog(t)||"").trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let a=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+(function(o,l){let c=o.split(`
`),h=[],u=Math.max(l-6,0),p=Math.min(l+6,c.length);for(let d=u;d<p;d++){let g=d+1;h.push(`${g===l?">":" "} ${g}: ${c[d]}`)}return h.join(`
`)})(r.getShaderSource(t),a)}return i}function gm(r,t){let e=(function(n){ee._getMatrix(wd,ee.workingColorSpace,n);let i=`mat3( ${wd.elements.map(s=>s.toFixed(4))} )`;switch(ee.getTransfer(n)){case xs:return[i,"LinearTransferOETF"];case re:return[i,"sRGBTransferOETF"];default:return At("WebGLProgram: Unsupported color space: ",n),[i,"LinearTransferOETF"]}})(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var _m={[ic]:"Linear",[rc]:"Reinhard",[sc]:"Cineon",[Ys]:"ACESFilmic",[oc]:"AgX",[lc]:"Neutral",[ac]:"Custom"};function vm(r,t){let e=_m[t];return e===void 0?(At("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Bo=new I;function ym(){return ee.getLuminanceCoefficients(Bo),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Bo.x.toFixed(4)}, ${Bo.y.toFixed(4)}, ${Bo.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Qs(r){return r!==""}function Cd(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Rd(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var xm=/^[ \t]*#include +<([\w\d./]+)>/gm;function hh(r){return r.replace(xm,Sm)}var Mm=new Map;function Sm(r,t){let e=Wt[t];if(e===void 0){let n=Mm.get(t);if(n===void 0)throw new Error("Can not resolve #include <"+t+">");e=Wt[n],At('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n)}return hh(e)}var bm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pd(r){return r.replace(bm,Em)}function Em(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Id(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}var Tm={[js]:"SHADOWMAP_TYPE_PCF",[jr]:"SHADOWMAP_TYPE_VSM"},wm={[Zr]:"ENVMAP_TYPE_CUBE",[$i]:"ENVMAP_TYPE_CUBE",[Zs]:"ENVMAP_TYPE_CUBE_UV"},Am={[$i]:"ENVMAP_MODE_REFRACTION"},Cm={[Wu]:"ENVMAP_BLENDING_MULTIPLY",[Xu]:"ENVMAP_BLENDING_MIX",[ju]:"ENVMAP_BLENDING_ADD"};function Rm(r,t,e,n){let i=r.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,l=(function(L){return Tm[L.shadowMapType]||"SHADOWMAP_TYPE_BASIC"})(e),c=(function(L){return L.envMap===!1?"ENVMAP_TYPE_CUBE":wm[L.envMapMode]||"ENVMAP_TYPE_CUBE"})(e),h=(function(L){return L.envMap===!1?"ENVMAP_MODE_REFLECTION":Am[L.envMapMode]||"ENVMAP_MODE_REFLECTION"})(e),u=(function(L){return L.envMap===!1?"ENVMAP_BLENDING_NONE":Cm[L.combine]||"ENVMAP_BLENDING_NONE"})(e),p=(function(L){let U=L.envMapCubeUVHeight;if(U===null)return null;let R=Math.log2(U)-2,N=1/U;return{texelWidth:1/(3*Math.max(Math.pow(2,R),112)),texelHeight:N,maxMip:R}})(e),d=(function(L){return[L.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",L.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qs).join(`
`)})(e),g=(function(L){let U=[];for(let R in L){let N=L[R];N!==!1&&U.push("#define "+R+" "+N)}return U.join(`
`)})(s),m=i.createProgram(),v,f,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Qs).join(`
`),v.length>0&&(v+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Qs).join(`
`),f.length>0&&(f+=`
`)):(v=[Id(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qs).join(`
`),f=[Id(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Pn?"#define TONE_MAPPING":"",e.toneMapping!==Pn?Wt.tonemapping_pars_fragment:"",e.toneMapping!==Pn?vm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,gm("linearToOutputTexel",e.outputColorSpace),ym(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Qs).join(`
`)),a=hh(a),a=Cd(a,e),a=Rd(a,e),o=hh(o),o=Cd(o,e),o=Rd(o,e),a=Pd(a),o=Pd(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,f=["#define varying in",e.glslVersion===Yc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Yc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let y=_+v+a,M=_+f+o,S=Td(i,i.VERTEX_SHADER,y),E=Td(i,i.FRAGMENT_SHADER,M);function D(L){if(r.debug.checkShaderErrors){let U=i.getProgramInfoLog(m)||"",R=i.getShaderInfoLog(S)||"",N=i.getShaderInfoLog(E)||"",O=U.trim(),B=R.trim(),G=N.trim(),Q=!0,Y=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(Q=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,m,S,E);else{let tt=Ad(i,S,"vertex"),ht=Ad(i,E,"fragment");wt("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+O+`
`+tt+`
`+ht)}else O!==""?At("WebGLProgram: Program Info Log:",O):B!==""&&G!==""||(Y=!1);Y&&(L.diagnostics={runnable:Q,programLog:O,vertexShader:{log:B,prefix:v},fragmentShader:{log:G,prefix:f}})}i.deleteShader(S),i.deleteShader(E),T=new ts(i,m),x=(function(U,R){let N={},O=U.getProgramParameter(R,U.ACTIVE_ATTRIBUTES);for(let B=0;B<O;B++){let G=U.getActiveAttrib(R,B),Q=G.name,Y=1;G.type===U.FLOAT_MAT2&&(Y=2),G.type===U.FLOAT_MAT3&&(Y=3),G.type===U.FLOAT_MAT4&&(Y=4),N[Q]={type:G.type,location:U.getAttribLocation(R,Q),locationSize:Y}}return N})(i,m)}let T,x;i.attachShader(m,S),i.attachShader(m,E),e.index0AttributeName!==void 0?i.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m),this.getUniforms=function(){return T===void 0&&D(this),T},this.getAttributes=function(){return x===void 0&&D(this),x};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=i.getProgramParameter(m,37297)),A},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=fm++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=E,this}var Pm=0,uh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new dh(t),e.set(t,n)),n}},dh=class{constructor(t){this.id=Pm++,this.code=t,this.usedTimes=0}};function Im(r,t,e,n,i,s){let a=new Pr,o=new uh,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,p=n.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(m){return l.add(m),m===0?"uv":`uv${m}`}return{getParameters:function(m,v,f,_,y){let M=_.fog,S=y.geometry,E=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?_.environment:null,D=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,T=t.get(m.envMap||E,D),x=T&&T.mapping===Zs?T.image.height:null,A=d[m.type];m.precision!==null&&(p=n.getMaxPrecision(m.precision),p!==m.precision&&At("WebGLProgram.getParameters:",m.precision,"not supported, using",p,"instead."));let L=S.morphAttributes.position||S.morphAttributes.normal||S.morphAttributes.color,U=L!==void 0?L.length:0,R,N,O,B,G=0;if(S.morphAttributes.position!==void 0&&(G=1),S.morphAttributes.normal!==void 0&&(G=2),S.morphAttributes.color!==void 0&&(G=3),A){let _e=jn[A];R=_e.vertexShader,N=_e.fragmentShader}else R=m.vertexShader,N=m.fragmentShader,o.update(m),O=o.getVertexShaderID(m),B=o.getFragmentShaderID(m);let Q=r.getRenderTarget(),Y=r.state.buffers.depth.getReversed(),tt=y.isInstancedMesh===!0,ht=y.isBatchedMesh===!0,ct=!!m.map,et=!!m.matcap,nt=!!T,ut=!!m.aoMap,St=!!m.lightMap,Bt=!!m.bumpMap,C=!!m.normalMap,w=!!m.displacementMap,X=!!m.emissiveMap,z=!!m.metalnessMap,b=!!m.roughnessMap,F=m.anisotropy>0,V=m.clearcoat>0,W=m.dispersion>0,J=m.iridescence>0,K=m.sheen>0,q=m.transmission>0,at=F&&!!m.anisotropyMap,it=V&&!!m.clearcoatMap,lt=V&&!!m.clearcoatNormalMap,ot=V&&!!m.clearcoatRoughnessMap,pt=J&&!!m.iridescenceMap,It=J&&!!m.iridescenceThicknessMap,Xt=K&&!!m.sheenColorMap,ie=K&&!!m.sheenRoughnessMap,Qt=!!m.specularMap,_t=!!m.specularColorMap,kt=!!m.specularIntensityMap,se=q&&!!m.transmissionMap,Ie=q&&!!m.thicknessMap,gt=!!m.gradientMap,Ht=!!m.alphaMap,jt=m.alphaTest>0,lr=!!m.alphaHash,Ui=!!m.extensions,Ye=Pn;m.toneMapped&&(Q!==null&&Q.isXRRenderTarget!==!0||(Ye=r.toneMapping));let ce={shaderID:A,shaderType:m.type,shaderName:m.name,vertexShader:R,fragmentShader:N,defines:m.defines,customVertexShaderID:O,customFragmentShaderID:B,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:p,batching:ht,batchingColor:ht&&y._colorsTexture!==null,instancing:tt,instancingColor:tt&&y.instanceColor!==null,instancingMorph:tt&&y.morphTexture!==null,outputColorSpace:Q===null?r.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Xi,alphaToCoverage:!!m.alphaToCoverage,map:ct,matcap:et,envMap:nt,envMapMode:nt&&T.mapping,envMapCubeUVHeight:x,aoMap:ut,lightMap:St,bumpMap:Bt,normalMap:C,displacementMap:w,emissiveMap:X,normalMapObjectSpace:C&&m.normalMapType===Ku,normalMapTangentSpace:C&&m.normalMapType===Ju,metalnessMap:z,roughnessMap:b,anisotropy:F,anisotropyMap:at,clearcoat:V,clearcoatMap:it,clearcoatNormalMap:lt,clearcoatRoughnessMap:ot,dispersion:W,iridescence:J,iridescenceMap:pt,iridescenceThicknessMap:It,sheen:K,sheenColorMap:Xt,sheenRoughnessMap:ie,specularMap:Qt,specularColorMap:_t,specularIntensityMap:kt,transmission:q,transmissionMap:se,thicknessMap:Ie,gradientMap:gt,opaque:m.transparent===!1&&m.blending===qs&&m.alphaToCoverage===!1,alphaMap:Ht,alphaTest:jt,alphaHash:lr,combine:m.combine,mapUv:ct&&g(m.map.channel),aoMapUv:ut&&g(m.aoMap.channel),lightMapUv:St&&g(m.lightMap.channel),bumpMapUv:Bt&&g(m.bumpMap.channel),normalMapUv:C&&g(m.normalMap.channel),displacementMapUv:w&&g(m.displacementMap.channel),emissiveMapUv:X&&g(m.emissiveMap.channel),metalnessMapUv:z&&g(m.metalnessMap.channel),roughnessMapUv:b&&g(m.roughnessMap.channel),anisotropyMapUv:at&&g(m.anisotropyMap.channel),clearcoatMapUv:it&&g(m.clearcoatMap.channel),clearcoatNormalMapUv:lt&&g(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&g(m.clearcoatRoughnessMap.channel),iridescenceMapUv:pt&&g(m.iridescenceMap.channel),iridescenceThicknessMapUv:It&&g(m.iridescenceThicknessMap.channel),sheenColorMapUv:Xt&&g(m.sheenColorMap.channel),sheenRoughnessMapUv:ie&&g(m.sheenRoughnessMap.channel),specularMapUv:Qt&&g(m.specularMap.channel),specularColorMapUv:_t&&g(m.specularColorMap.channel),specularIntensityMapUv:kt&&g(m.specularIntensityMap.channel),transmissionMapUv:se&&g(m.transmissionMap.channel),thicknessMapUv:Ie&&g(m.thicknessMap.channel),alphaMapUv:Ht&&g(m.alphaMap.channel),vertexTangents:!!S.attributes.tangent&&(C||F),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!S.attributes.color&&S.attributes.color.itemSize===4,pointsUvs:y.isPoints===!0&&!!S.attributes.uv&&(ct||Ht),fog:!!M,useFog:m.fog===!0,fogExp2:!!M&&M.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||S.attributes.normal===void 0&&C===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Y,skinning:y.isSkinnedMesh===!0,morphTargets:S.morphAttributes.position!==void 0,morphNormals:S.morphAttributes.normal!==void 0,morphColors:S.morphAttributes.color!==void 0,morphTargetsCount:U,morphTextureStride:G,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:m.dithering,shadowMapEnabled:r.shadowMap.enabled&&f.length>0,shadowMapType:r.shadowMap.type,toneMapping:Ye,decodeVideoTexture:ct&&m.map.isVideoTexture===!0&&ee.getTransfer(m.map.colorSpace)===re,decodeVideoTextureEmissive:X&&m.emissiveMap.isVideoTexture===!0&&ee.getTransfer(m.emissiveMap.colorSpace)===re,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Be,flipSided:m.side===We,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Ui&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ui&&m.extensions.multiDraw===!0||ht)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return ce.vertexUv1s=l.has(1),ce.vertexUv2s=l.has(2),ce.vertexUv3s=l.has(3),l.clear(),ce},getProgramCacheKey:function(m){let v=[];if(m.shaderID?v.push(m.shaderID):(v.push(m.customVertexShaderID),v.push(m.customFragmentShaderID)),m.defines!==void 0)for(let f in m.defines)v.push(f),v.push(m.defines[f]);return m.isRawShaderMaterial===!1&&((function(f,_){f.push(_.precision),f.push(_.outputColorSpace),f.push(_.envMapMode),f.push(_.envMapCubeUVHeight),f.push(_.mapUv),f.push(_.alphaMapUv),f.push(_.lightMapUv),f.push(_.aoMapUv),f.push(_.bumpMapUv),f.push(_.normalMapUv),f.push(_.displacementMapUv),f.push(_.emissiveMapUv),f.push(_.metalnessMapUv),f.push(_.roughnessMapUv),f.push(_.anisotropyMapUv),f.push(_.clearcoatMapUv),f.push(_.clearcoatNormalMapUv),f.push(_.clearcoatRoughnessMapUv),f.push(_.iridescenceMapUv),f.push(_.iridescenceThicknessMapUv),f.push(_.sheenColorMapUv),f.push(_.sheenRoughnessMapUv),f.push(_.specularMapUv),f.push(_.specularColorMapUv),f.push(_.specularIntensityMapUv),f.push(_.transmissionMapUv),f.push(_.thicknessMapUv),f.push(_.combine),f.push(_.fogExp2),f.push(_.sizeAttenuation),f.push(_.morphTargetsCount),f.push(_.morphAttributeCount),f.push(_.numDirLights),f.push(_.numPointLights),f.push(_.numSpotLights),f.push(_.numSpotLightMaps),f.push(_.numHemiLights),f.push(_.numRectAreaLights),f.push(_.numDirLightShadows),f.push(_.numPointLightShadows),f.push(_.numSpotLightShadows),f.push(_.numSpotLightShadowsWithMaps),f.push(_.numLightProbes),f.push(_.shadowMapType),f.push(_.toneMapping),f.push(_.numClippingPlanes),f.push(_.numClipIntersection),f.push(_.depthPacking)})(v,m),(function(f,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),f.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),f.push(a.mask)})(v,m),v.push(r.outputColorSpace)),v.push(m.customProgramCacheKey),v.join()},getUniforms:function(m){let v=d[m.type],f;if(v){let _=jn[v];f=dd.clone(_.uniforms)}else f=m.uniforms;return f},acquireProgram:function(m,v){let f=h.get(v);return f!==void 0?++f.usedTimes:(f=new Rm(r,v,m,i),c.push(f),h.set(v,f)),f},releaseProgram:function(m){if(--m.usedTimes===0){let v=c.indexOf(m);c[v]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}},releaseShaderCache:function(m){o.remove(m)},programs:c,dispose:function(){o.dispose()}}}function Dm(){let r=new WeakMap;return{has:function(t){return r.has(t)},get:function(t){let e=r.get(t);return e===void 0&&(e={},r.set(t,e)),e},remove:function(t){r.delete(t)},update:function(t,e,n){r.get(t)[e]=n},dispose:function(){r=new WeakMap}}}function Lm(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.materialVariant!==t.materialVariant?r.materialVariant-t.materialVariant:r.z!==t.z?r.z-t.z:r.id-t.id}function Dd(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Ld(){let r=[],t=0,e=[],n=[],i=[];function s(o){let l=0;return o.isInstancedMesh&&(l+=2),o.isSkinnedMesh&&(l+=1),l}function a(o,l,c,h,u,p){let d=r[t];return d===void 0?(d={id:o.id,object:o,geometry:l,material:c,materialVariant:s(o),groupOrder:h,renderOrder:o.renderOrder,z:u,group:p},r[t]=d):(d.id=o.id,d.object=o,d.geometry=l,d.material=c,d.materialVariant=s(o),d.groupOrder=h,d.renderOrder=o.renderOrder,d.z=u,d.group=p),t++,d}return{opaque:e,transmissive:n,transparent:i,init:function(){t=0,e.length=0,n.length=0,i.length=0},push:function(o,l,c,h,u,p){let d=a(o,l,c,h,u,p);c.transmission>0?n.push(d):c.transparent===!0?i.push(d):e.push(d)},unshift:function(o,l,c,h,u,p){let d=a(o,l,c,h,u,p);c.transmission>0?n.unshift(d):c.transparent===!0?i.unshift(d):e.unshift(d)},finish:function(){for(let o=t,l=r.length;o<l;o++){let c=r[o];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(o,l){e.length>1&&e.sort(o||Lm),n.length>1&&n.sort(l||Dd),i.length>1&&i.sort(l||Dd)}}}function Nm(){let r=new WeakMap;return{get:function(t,e){let n=r.get(t),i;return n===void 0?(i=new Ld,r.set(t,[i])):e>=n.length?(i=new Ld,n.push(i)):i=n[e],i},dispose:function(){r=new WeakMap}}}function Um(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Dt};break;case"SpotLight":e={position:new I,direction:new I,color:new Dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Dt,groundColor:new Dt};break;case"RectAreaLight":e={color:new Dt,position:new I,halfWidth:new I,halfHeight:new I}}return r[t.id]=e,e}}}var Fm=0;function Om(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function Bm(r){let t=new Um,e=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new I);let i=new I,s=new Vt,a=new Vt;return{setup:function(o){let l=0,c=0,h=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let u=0,p=0,d=0,g=0,m=0,v=0,f=0,_=0,y=0,M=0,S=0;o.sort(Om);for(let D=0,T=o.length;D<T;D++){let x=o[D],A=x.color,L=x.intensity,U=x.distance,R=null;if(x.shadow&&x.shadow.map&&(R=x.shadow.map.texture.format===$r?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)l+=A.r*L,c+=A.g*L,h+=A.b*L;else if(x.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(x.sh.coefficients[N],L);S++}else if(x.isDirectionalLight){let N=t.get(x);if(N.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let O=x.shadow,B=e.get(x);B.shadowIntensity=O.intensity,B.shadowBias=O.bias,B.shadowNormalBias=O.normalBias,B.shadowRadius=O.radius,B.shadowMapSize=O.mapSize,n.directionalShadow[u]=B,n.directionalShadowMap[u]=R,n.directionalShadowMatrix[u]=x.shadow.matrix,v++}n.directional[u]=N,u++}else if(x.isSpotLight){let N=t.get(x);N.position.setFromMatrixPosition(x.matrixWorld),N.color.copy(A).multiplyScalar(L),N.distance=U,N.coneCos=Math.cos(x.angle),N.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),N.decay=x.decay,n.spot[d]=N;let O=x.shadow;if(x.map&&(n.spotLightMap[y]=x.map,y++,O.updateMatrices(x),x.castShadow&&M++),n.spotLightMatrix[d]=O.matrix,x.castShadow){let B=e.get(x);B.shadowIntensity=O.intensity,B.shadowBias=O.bias,B.shadowNormalBias=O.normalBias,B.shadowRadius=O.radius,B.shadowMapSize=O.mapSize,n.spotShadow[d]=B,n.spotShadowMap[d]=R,_++}d++}else if(x.isRectAreaLight){let N=t.get(x);N.color.copy(A).multiplyScalar(L),N.halfWidth.set(.5*x.width,0,0),N.halfHeight.set(0,.5*x.height,0),n.rectArea[g]=N,g++}else if(x.isPointLight){let N=t.get(x);if(N.color.copy(x.color).multiplyScalar(x.intensity),N.distance=x.distance,N.decay=x.decay,x.castShadow){let O=x.shadow,B=e.get(x);B.shadowIntensity=O.intensity,B.shadowBias=O.bias,B.shadowNormalBias=O.normalBias,B.shadowRadius=O.radius,B.shadowMapSize=O.mapSize,B.shadowCameraNear=O.camera.near,B.shadowCameraFar=O.camera.far,n.pointShadow[p]=B,n.pointShadowMap[p]=R,n.pointShadowMatrix[p]=x.shadow.matrix,f++}n.point[p]=N,p++}else if(x.isHemisphereLight){let N=t.get(x);N.skyColor.copy(x.color).multiplyScalar(L),N.groundColor.copy(x.groundColor).multiplyScalar(L),n.hemi[m]=N,m++}}g>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=mt.LTC_FLOAT_1,n.rectAreaLTC2=mt.LTC_FLOAT_2):(n.rectAreaLTC1=mt.LTC_HALF_1,n.rectAreaLTC2=mt.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=h;let E=n.hash;E.directionalLength===u&&E.pointLength===p&&E.spotLength===d&&E.rectAreaLength===g&&E.hemiLength===m&&E.numDirectionalShadows===v&&E.numPointShadows===f&&E.numSpotShadows===_&&E.numSpotMaps===y&&E.numLightProbes===S||(n.directional.length=u,n.spot.length=d,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=f,n.pointShadowMap.length=f,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=f,n.spotLightMatrix.length=_+y-M,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=S,E.directionalLength=u,E.pointLength=p,E.spotLength=d,E.rectAreaLength=g,E.hemiLength=m,E.numDirectionalShadows=v,E.numPointShadows=f,E.numSpotShadows=_,E.numSpotMaps=y,E.numLightProbes=S,n.version=Fm++)},setupView:function(o,l){let c=0,h=0,u=0,p=0,d=0,g=l.matrixWorldInverse;for(let m=0,v=o.length;m<v;m++){let f=o[m];if(f.isDirectionalLight){let _=n.directional[c];_.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),c++}else if(f.isSpotLight){let _=n.spot[u];_.position.setFromMatrixPosition(f.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),u++}else if(f.isRectAreaLight){let _=n.rectArea[p];_.position.setFromMatrixPosition(f.matrixWorld),_.position.applyMatrix4(g),a.identity(),s.copy(f.matrixWorld),s.premultiply(g),a.extractRotation(s),_.halfWidth.set(.5*f.width,0,0),_.halfHeight.set(0,.5*f.height,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),p++}else if(f.isPointLight){let _=n.point[h];_.position.setFromMatrixPosition(f.matrixWorld),_.position.applyMatrix4(g),h++}else if(f.isHemisphereLight){let _=n.hemi[d];_.direction.setFromMatrixPosition(f.matrixWorld),_.direction.transformDirection(g),d++}}},state:n}}function Nd(r){let t=new Bm(r),e=[],n=[],i={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:function(s){i.camera=s,e.length=0,n.length=0},state:i,setupLights:function(){t.setup(e)},setupLightsView:function(s){t.setupView(e,s)},pushLight:function(s){e.push(s)},pushShadow:function(s){n.push(s)}}}function zm(r){let t=new WeakMap;return{get:function(e,n=0){let i=t.get(e),s;return i===void 0?(s=new Nd(r),t.set(e,[s])):n>=i.length?(s=new Nd(r),i.push(s)):s=i[n],s},dispose:function(){t=new WeakMap}}}var km=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],Gm=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],Ud=new Vt,ta=new I,sh=new I;function Vm(r,t,e){let n=new wi,i=new rt,s=new rt,a=new ue,o=new so,l=new ao,c={},h=e.maxTextureSize,u={[qr]:We,[We]:qr,[Be]:Be},p=new hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:`void main() {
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
}`}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let g=new le;g.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new ae(g,p),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=js;let f=this.type;function _(E,D){let T=t.update(m);p.defines.VSM_SAMPLES!==E.blurSamples&&(p.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new ln(i.x,i.y,{format:$r,type:Wn})),p.uniforms.shadow_pass.value=E.map.depthTexture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,r.setRenderTarget(E.mapPass),r.clear(),r.renderBufferDirect(D,null,T,p,m,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,r.setRenderTarget(E.map),r.clear(),r.renderBufferDirect(D,null,T,d,m,null)}function y(E,D,T,x){let A=null,L=T.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)A=L;else if(A=T.isPointLight===!0?l:o,r.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0||D.alphaToCoverage===!0){let U=A.uuid,R=D.uuid,N=c[U];N===void 0&&(N={},c[U]=N);let O=N[R];O===void 0&&(O=A.clone(),N[R]=O,D.addEventListener("dispose",S)),A=O}return A.visible=D.visible,A.wireframe=D.wireframe,A.side=x===jr?D.shadowSide!==null?D.shadowSide:D.side:D.shadowSide!==null?D.shadowSide:u[D.side],A.alphaMap=D.alphaMap,A.alphaTest=D.alphaToCoverage===!0?.5:D.alphaTest,A.map=D.map,A.clipShadows=D.clipShadows,A.clippingPlanes=D.clippingPlanes,A.clipIntersection=D.clipIntersection,A.displacementMap=D.displacementMap,A.displacementScale=D.displacementScale,A.displacementBias=D.displacementBias,A.wireframeLinewidth=D.wireframeLinewidth,A.linewidth=D.linewidth,T.isPointLight===!0&&A.isMeshDistanceMaterial===!0&&(r.properties.get(A).light=T),A}function M(E,D,T,x,A){if(E.visible===!1)return;if(E.layers.test(D.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&A===jr)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,E.matrixWorld);let U=t.update(E),R=E.material;if(Array.isArray(R)){let N=U.groups;for(let O=0,B=N.length;O<B;O++){let G=N[O],Q=R[G.materialIndex];if(Q&&Q.visible){let Y=y(E,Q,x,A);E.onBeforeShadow(r,E,D,T,U,Y,G),r.renderBufferDirect(T,null,U,Y,E,G),E.onAfterShadow(r,E,D,T,U,Y,G)}}}else if(R.visible){let N=y(E,R,x,A);E.onBeforeShadow(r,E,D,T,U,N,null),r.renderBufferDirect(T,null,U,N,E,null),E.onAfterShadow(r,E,D,T,U,N,null)}}let L=E.children;for(let U=0,R=L.length;U<R;U++)M(L[U],D,T,x,A)}function S(E){E.target.removeEventListener("dispose",S);for(let D in c){let T=c[D],x=E.target.uuid;x in T&&(T[x].dispose(),delete T[x])}}this.render=function(E,D,T){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||E.length===0)return;this.type===Mo&&(At("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=js);let x=r.getRenderTarget(),A=r.getActiveCubeFace(),L=r.getActiveMipmapLevel(),U=r.state;U.setBlending(Hn),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let R=f!==this.type;R&&D.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(O=>O.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,O=E.length;N<O;N++){let B=E[N],G=B.shadow;if(G===void 0){At("WebGLShadowMap:",B,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);let Q=G.getFrameExtents();i.multiply(Q),s.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/Q.x),i.x=s.x*Q.x,G.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/Q.y),i.y=s.y*Q.y,G.mapSize.y=s.y));let Y=r.state.buffers.depth.getReversed();if(G.camera._reversedDepth=Y,G.map===null||R===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===jr){if(B.isPointLight){At("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new ln(i.x,i.y,{format:$r,type:Wn,minFilter:He,magFilter:He,generateMipmaps:!1}),G.map.texture.name=B.name+".shadowMap",G.map.depthTexture=new Ai(i.x,i.y,xn),G.map.depthTexture.name=B.name+".shadowMapDepth",G.map.depthTexture.format=Di,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=_n,G.map.depthTexture.magFilter=_n}else B.isPointLight?(G.map=new ko(i.x),G.map.depthTexture=new Ga(i.x,ui)):(G.map=new ln(i.x,i.y),G.map.depthTexture=new Ai(i.x,i.y,ui)),G.map.depthTexture.name=B.name+".shadowMap",G.map.depthTexture.format=Di,this.type===js?(G.map.depthTexture.compareFunction=Y?Fo:Uo,G.map.depthTexture.minFilter=He,G.map.depthTexture.magFilter=He):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=_n,G.map.depthTexture.magFilter=_n);G.camera.updateProjectionMatrix()}let tt=G.map.isWebGLCubeRenderTarget?6:1;for(let ht=0;ht<tt;ht++){if(G.map.isWebGLCubeRenderTarget)r.setRenderTarget(G.map,ht),r.clear();else{ht===0&&(r.setRenderTarget(G.map),r.clear());let ct=G.getViewport(ht);a.set(s.x*ct.x,s.y*ct.y,s.x*ct.z,s.y*ct.w),U.viewport(a)}if(B.isPointLight){let ct=G.camera,et=G.matrix,nt=B.distance||ct.far;nt!==ct.far&&(ct.far=nt,ct.updateProjectionMatrix()),ta.setFromMatrixPosition(B.matrixWorld),ct.position.copy(ta),sh.copy(ct.position),sh.add(km[ht]),ct.up.copy(Gm[ht]),ct.lookAt(sh),ct.updateMatrixWorld(),et.makeTranslation(-ta.x,-ta.y,-ta.z),Ud.multiplyMatrices(ct.projectionMatrix,ct.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Ud,ct.coordinateSystem,ct.reversedDepth)}else G.updateMatrices(B);n=G.getFrustum(),M(D,T,G.camera,B,this.type)}G.isPointLightShadow!==!0&&this.type===jr&&_(G,T),G.needsUpdate=!1}f=this.type,v.needsUpdate=!1,r.setRenderTarget(x,A,L)}}function Hm(r,t){let e=new function(){let b=!1,F=new ue,V=null,W=new ue(0,0,0,0);return{setMask:function(J){V===J||b||(r.colorMask(J,J,J,J),V=J)},setLocked:function(J){b=J},setClear:function(J,K,q,at,it){it===!0&&(J*=at,K*=at,q*=at),F.set(J,K,q,at),W.equals(F)===!1&&(r.clearColor(J,K,q,at),W.copy(F))},reset:function(){b=!1,V=null,W.set(-1,0,0,0)}}},n=new function(){let b=!1,F=!1,V=null,W=null,J=null;return{setReversed:function(K){if(F!==K){let q=t.get("EXT_clip_control");K?q.clipControlEXT(q.LOWER_LEFT_EXT,q.ZERO_TO_ONE_EXT):q.clipControlEXT(q.LOWER_LEFT_EXT,q.NEGATIVE_ONE_TO_ONE_EXT),F=K;let at=J;J=null,this.setClear(at)}},getReversed:function(){return F},setTest:function(K){K?nt(r.DEPTH_TEST):ut(r.DEPTH_TEST)},setMask:function(K){V===K||b||(r.depthMask(K),V=K)},setFunc:function(K){if(F&&(K=od[K]),W!==K){switch(K){case Jl:r.depthFunc(r.NEVER);break;case Kl:r.depthFunc(r.ALWAYS);break;case $l:r.depthFunc(r.LESS);break;case So:r.depthFunc(r.LEQUAL);break;case Ql:r.depthFunc(r.EQUAL);break;case tc:r.depthFunc(r.GEQUAL);break;case ec:r.depthFunc(r.GREATER);break;case nc:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}W=K}},setLocked:function(K){b=K},setClear:function(K){J!==K&&(J=K,F&&(K=1-K),r.clearDepth(K))},reset:function(){b=!1,V=null,W=null,J=null,F=!1}}},i=new function(){let b=!1,F=null,V=null,W=null,J=null,K=null,q=null,at=null,it=null;return{setTest:function(lt){b||(lt?nt(r.STENCIL_TEST):ut(r.STENCIL_TEST))},setMask:function(lt){F===lt||b||(r.stencilMask(lt),F=lt)},setFunc:function(lt,ot,pt){V===lt&&W===ot&&J===pt||(r.stencilFunc(lt,ot,pt),V=lt,W=ot,J=pt)},setOp:function(lt,ot,pt){K===lt&&q===ot&&at===pt||(r.stencilOp(lt,ot,pt),K=lt,q=ot,at=pt)},setLocked:function(lt){b=lt},setClear:function(lt){it!==lt&&(r.clearStencil(lt),it=lt)},reset:function(){b=!1,F=null,V=null,W=null,J=null,K=null,q=null,at=null,it=null}}},s=new WeakMap,a=new WeakMap,o={},l={},c=new WeakMap,h=[],u=null,p=!1,d=null,g=null,m=null,v=null,f=null,_=null,y=null,M=new Dt(0,0,0),S=0,E=!1,D=null,T=null,x=null,A=null,L=null,U=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),R=!1,N=0,O=r.getParameter(r.VERSION);O.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(O)[1]),R=N>=1):O.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),R=N>=2);let B=null,G={},Q=r.getParameter(r.SCISSOR_BOX),Y=r.getParameter(r.VIEWPORT),tt=new ue().fromArray(Q),ht=new ue().fromArray(Y);function ct(b,F,V,W){let J=new Uint8Array(4),K=r.createTexture();r.bindTexture(b,K),r.texParameteri(b,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(b,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let q=0;q<V;q++)b===r.TEXTURE_3D||b===r.TEXTURE_2D_ARRAY?r.texImage3D(F,0,r.RGBA,1,1,W,0,r.RGBA,r.UNSIGNED_BYTE,J):r.texImage2D(F+q,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,J);return K}let et={};function nt(b){o[b]!==!0&&(r.enable(b),o[b]=!0)}function ut(b){o[b]!==!1&&(r.disable(b),o[b]=!1)}et[r.TEXTURE_2D]=ct(r.TEXTURE_2D,r.TEXTURE_2D,1),et[r.TEXTURE_CUBE_MAP]=ct(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),et[r.TEXTURE_2D_ARRAY]=ct(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),et[r.TEXTURE_3D]=ct(r.TEXTURE_3D,r.TEXTURE_3D,1,1),e.setClear(0,0,0,1),n.setClear(1),i.setClear(0),nt(r.DEPTH_TEST),n.setFunc(So),w(!1),X(jl),nt(r.CULL_FACE),C(Hn);let St={[Yr]:r.FUNC_ADD,[Tu]:r.FUNC_SUBTRACT,[wu]:r.FUNC_REVERSE_SUBTRACT};St[Au]=r.MIN,St[Cu]=r.MAX;let Bt={[Ru]:r.ZERO,[Pu]:r.ONE,[Iu]:r.SRC_COLOR,[Lu]:r.SRC_ALPHA,[zu]:r.SRC_ALPHA_SATURATE,[Ou]:r.DST_COLOR,[Uu]:r.DST_ALPHA,[Du]:r.ONE_MINUS_SRC_COLOR,[Nu]:r.ONE_MINUS_SRC_ALPHA,[Bu]:r.ONE_MINUS_DST_COLOR,[Fu]:r.ONE_MINUS_DST_ALPHA,[ku]:r.CONSTANT_COLOR,[Gu]:r.ONE_MINUS_CONSTANT_COLOR,[Vu]:r.CONSTANT_ALPHA,[Hu]:r.ONE_MINUS_CONSTANT_ALPHA};function C(b,F,V,W,J,K,q,at,it,lt){if(b!==Hn){if(p===!1&&(nt(r.BLEND),p=!0),b===Eu)J=J||F,K=K||V,q=q||W,F===g&&J===f||(r.blendEquationSeparate(St[F],St[J]),g=F,f=J),V===m&&W===v&&K===_&&q===y||(r.blendFuncSeparate(Bt[V],Bt[W],Bt[K],Bt[q]),m=V,v=W,_=K,y=q),at.equals(M)!==!1&&it===S||(r.blendColor(at.r,at.g,at.b,it),M.copy(at),S=it),d=b,E=!1;else if(b!==d||lt!==E){if(g===Yr&&f===Yr||(r.blendEquation(r.FUNC_ADD),g=Yr,f=Yr),lt)switch(b){case qs:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ql:r.blendFunc(r.ONE,r.ONE);break;case Yl:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Zl:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:wt("WebGLState: Invalid blending: ",b)}else switch(b){case qs:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ql:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Yl:wt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zl:wt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:wt("WebGLState: Invalid blending: ",b)}m=null,v=null,_=null,y=null,M.set(0,0,0),S=0,d=b,E=lt}}else p===!0&&(ut(r.BLEND),p=!1)}function w(b){D!==b&&(b?r.frontFace(r.CW):r.frontFace(r.CCW),D=b)}function X(b){b!==Su?(nt(r.CULL_FACE),b!==T&&(b===jl?r.cullFace(r.BACK):b===bu?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):ut(r.CULL_FACE),T=b}function z(b,F,V){b?(nt(r.POLYGON_OFFSET_FILL),A===F&&L===V||(A=F,L=V,n.getReversed()&&(F=-F),r.polygonOffset(F,V))):ut(r.POLYGON_OFFSET_FILL)}return{buffers:{color:e,depth:n,stencil:i},enable:nt,disable:ut,bindFramebuffer:function(b,F){return l[b]!==F&&(r.bindFramebuffer(b,F),l[b]=F,b===r.DRAW_FRAMEBUFFER&&(l[r.FRAMEBUFFER]=F),b===r.FRAMEBUFFER&&(l[r.DRAW_FRAMEBUFFER]=F),!0)},drawBuffers:function(b,F){let V=h,W=!1;if(b){V=c.get(F),V===void 0&&(V=[],c.set(F,V));let J=b.textures;if(V.length!==J.length||V[0]!==r.COLOR_ATTACHMENT0){for(let K=0,q=J.length;K<q;K++)V[K]=r.COLOR_ATTACHMENT0+K;V.length=J.length,W=!0}}else V[0]!==r.BACK&&(V[0]=r.BACK,W=!0);W&&r.drawBuffers(V)},useProgram:function(b){return u!==b&&(r.useProgram(b),u=b,!0)},setBlending:C,setMaterial:function(b,F){b.side===Be?ut(r.CULL_FACE):nt(r.CULL_FACE);let V=b.side===We;F&&(V=!V),w(V),b.blending===qs&&b.transparent===!1?C(Hn):C(b.blending,b.blendEquation,b.blendSrc,b.blendDst,b.blendEquationAlpha,b.blendSrcAlpha,b.blendDstAlpha,b.blendColor,b.blendAlpha,b.premultipliedAlpha),n.setFunc(b.depthFunc),n.setTest(b.depthTest),n.setMask(b.depthWrite),e.setMask(b.colorWrite);let W=b.stencilWrite;i.setTest(W),W&&(i.setMask(b.stencilWriteMask),i.setFunc(b.stencilFunc,b.stencilRef,b.stencilFuncMask),i.setOp(b.stencilFail,b.stencilZFail,b.stencilZPass)),z(b.polygonOffset,b.polygonOffsetFactor,b.polygonOffsetUnits),b.alphaToCoverage===!0?nt(r.SAMPLE_ALPHA_TO_COVERAGE):ut(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:w,setCullFace:X,setLineWidth:function(b){b!==x&&(R&&r.lineWidth(b),x=b)},setPolygonOffset:z,setScissorTest:function(b){b?nt(r.SCISSOR_TEST):ut(r.SCISSOR_TEST)},activeTexture:function(b){b===void 0&&(b=r.TEXTURE0+U-1),B!==b&&(r.activeTexture(b),B=b)},bindTexture:function(b,F,V){V===void 0&&(V=B===null?r.TEXTURE0+U-1:B);let W=G[V];W===void 0&&(W={type:void 0,texture:void 0},G[V]=W),W.type===b&&W.texture===F||(B!==V&&(r.activeTexture(V),B=V),r.bindTexture(b,F||et[b]),W.type=b,W.texture=F)},unbindTexture:function(){let b=G[B];b!==void 0&&b.type!==void 0&&(r.bindTexture(b.type,null),b.type=void 0,b.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D(...arguments)}catch(b){wt("WebGLState:",b)}},compressedTexImage3D:function(){try{r.compressedTexImage3D(...arguments)}catch(b){wt("WebGLState:",b)}},texImage2D:function(){try{r.texImage2D(...arguments)}catch(b){wt("WebGLState:",b)}},texImage3D:function(){try{r.texImage3D(...arguments)}catch(b){wt("WebGLState:",b)}},updateUBOMapping:function(b,F){let V=a.get(F);V===void 0&&(V=new WeakMap,a.set(F,V));let W=V.get(b);W===void 0&&(W=r.getUniformBlockIndex(F,b.name),V.set(b,W))},uniformBlockBinding:function(b,F){let V=a.get(F).get(b);s.get(F)!==V&&(r.uniformBlockBinding(F,V,b.__bindingPointIndex),s.set(F,V))},texStorage2D:function(){try{r.texStorage2D(...arguments)}catch(b){wt("WebGLState:",b)}},texStorage3D:function(){try{r.texStorage3D(...arguments)}catch(b){wt("WebGLState:",b)}},texSubImage2D:function(){try{r.texSubImage2D(...arguments)}catch(b){wt("WebGLState:",b)}},texSubImage3D:function(){try{r.texSubImage3D(...arguments)}catch(b){wt("WebGLState:",b)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D(...arguments)}catch(b){wt("WebGLState:",b)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D(...arguments)}catch(b){wt("WebGLState:",b)}},scissor:function(b){tt.equals(b)===!1&&(r.scissor(b.x,b.y,b.z,b.w),tt.copy(b))},viewport:function(b){ht.equals(b)===!1&&(r.viewport(b.x,b.y,b.z,b.w),ht.copy(b))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),n.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),o={},B=null,G={},l={},c=new WeakMap,h=[],u=null,p=!1,d=null,g=null,m=null,v=null,f=null,_=null,y=null,M=new Dt(0,0,0),S=0,E=!1,D=null,T=null,x=null,A=null,L=null,tt.set(0,0,r.canvas.width,r.canvas.height),ht.set(0,0,r.canvas.width,r.canvas.height),e.reset(),n.reset(),i.reset()}}}function Wm(r,t,e,n,i,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new rt,h=new WeakMap,u,p=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,w){return d?new OffscreenCanvas(C,w):Ms("canvas")}function m(C,w,X){let z=1,b=Bt(C);if((b.width>X||b.height>X)&&(z=X/Math.max(b.width,b.height)),z<1){if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let F=Math.floor(z*b.width),V=Math.floor(z*b.height);u===void 0&&(u=g(F,V));let W=w?g(F,V):u;return W.width=F,W.height=V,W.getContext("2d").drawImage(C,0,0,F,V),At("WebGLRenderer: Texture has been resized from ("+b.width+"x"+b.height+") to ("+F+"x"+V+")."),W}return"data"in C&&At("WebGLRenderer: Image in DataTexture is too big ("+b.width+"x"+b.height+")."),C}return C}function v(C){return C.generateMipmaps}function f(C){r.generateMipmap(C)}function _(C){return C.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?r.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function y(C,w,X,z,b=!1){if(C!==null){if(r[C]!==void 0)return r[C];At("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let F=w;if(w===r.RED&&(X===r.FLOAT&&(F=r.R32F),X===r.HALF_FLOAT&&(F=r.R16F),X===r.UNSIGNED_BYTE&&(F=r.R8)),w===r.RED_INTEGER&&(X===r.UNSIGNED_BYTE&&(F=r.R8UI),X===r.UNSIGNED_SHORT&&(F=r.R16UI),X===r.UNSIGNED_INT&&(F=r.R32UI),X===r.BYTE&&(F=r.R8I),X===r.SHORT&&(F=r.R16I),X===r.INT&&(F=r.R32I)),w===r.RG&&(X===r.FLOAT&&(F=r.RG32F),X===r.HALF_FLOAT&&(F=r.RG16F),X===r.UNSIGNED_BYTE&&(F=r.RG8)),w===r.RG_INTEGER&&(X===r.UNSIGNED_BYTE&&(F=r.RG8UI),X===r.UNSIGNED_SHORT&&(F=r.RG16UI),X===r.UNSIGNED_INT&&(F=r.RG32UI),X===r.BYTE&&(F=r.RG8I),X===r.SHORT&&(F=r.RG16I),X===r.INT&&(F=r.RG32I)),w===r.RGB_INTEGER&&(X===r.UNSIGNED_BYTE&&(F=r.RGB8UI),X===r.UNSIGNED_SHORT&&(F=r.RGB16UI),X===r.UNSIGNED_INT&&(F=r.RGB32UI),X===r.BYTE&&(F=r.RGB8I),X===r.SHORT&&(F=r.RGB16I),X===r.INT&&(F=r.RGB32I)),w===r.RGBA_INTEGER&&(X===r.UNSIGNED_BYTE&&(F=r.RGBA8UI),X===r.UNSIGNED_SHORT&&(F=r.RGBA16UI),X===r.UNSIGNED_INT&&(F=r.RGBA32UI),X===r.BYTE&&(F=r.RGBA8I),X===r.SHORT&&(F=r.RGBA16I),X===r.INT&&(F=r.RGBA32I)),w===r.RGB&&(X===r.UNSIGNED_INT_5_9_9_9_REV&&(F=r.RGB9_E5),X===r.UNSIGNED_INT_10F_11F_11F_REV&&(F=r.R11F_G11F_B10F)),w===r.RGBA){let V=b?xs:ee.getTransfer(z);X===r.FLOAT&&(F=r.RGBA32F),X===r.HALF_FLOAT&&(F=r.RGBA16F),X===r.UNSIGNED_BYTE&&(F=V===re?r.SRGB8_ALPHA8:r.RGBA8),X===r.UNSIGNED_SHORT_4_4_4_4&&(F=r.RGBA4),X===r.UNSIGNED_SHORT_5_5_5_1&&(F=r.RGB5_A1)}return F!==r.R16F&&F!==r.R32F&&F!==r.RG16F&&F!==r.RG32F&&F!==r.RGBA16F&&F!==r.RGBA32F||t.get("EXT_color_buffer_float"),F}function M(C,w){let X;return C?w===null||w===ui||w===Kr?X=r.DEPTH24_STENCIL8:w===xn?X=r.DEPTH32F_STENCIL8:w===Jr&&(X=r.DEPTH24_STENCIL8,At("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ui||w===Kr?X=r.DEPTH_COMPONENT24:w===xn?X=r.DEPTH_COMPONENT32F:w===Jr&&(X=r.DEPTH_COMPONENT16),X}function S(C,w){return v(C)===!0||C.isFramebufferTexture&&C.minFilter!==_n&&C.minFilter!==He?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function E(C){let w=C.target;w.removeEventListener("dispose",E),(function(X){let z=n.get(X);if(z.__webglInit===void 0)return;let b=X.source,F=p.get(b);if(F){let V=F[z.__cacheKey];V.usedTimes--,V.usedTimes===0&&T(X),Object.keys(F).length===0&&p.delete(b)}n.remove(X)})(w),w.isVideoTexture&&h.delete(w)}function D(C){let w=C.target;w.removeEventListener("dispose",D),(function(X){let z=n.get(X);if(X.depthTexture&&(X.depthTexture.dispose(),n.remove(X.depthTexture)),X.isWebGLCubeRenderTarget)for(let F=0;F<6;F++){if(Array.isArray(z.__webglFramebuffer[F]))for(let V=0;V<z.__webglFramebuffer[F].length;V++)r.deleteFramebuffer(z.__webglFramebuffer[F][V]);else r.deleteFramebuffer(z.__webglFramebuffer[F]);z.__webglDepthbuffer&&r.deleteRenderbuffer(z.__webglDepthbuffer[F])}else{if(Array.isArray(z.__webglFramebuffer))for(let F=0;F<z.__webglFramebuffer.length;F++)r.deleteFramebuffer(z.__webglFramebuffer[F]);else r.deleteFramebuffer(z.__webglFramebuffer);if(z.__webglDepthbuffer&&r.deleteRenderbuffer(z.__webglDepthbuffer),z.__webglMultisampledFramebuffer&&r.deleteFramebuffer(z.__webglMultisampledFramebuffer),z.__webglColorRenderbuffer)for(let F=0;F<z.__webglColorRenderbuffer.length;F++)z.__webglColorRenderbuffer[F]&&r.deleteRenderbuffer(z.__webglColorRenderbuffer[F]);z.__webglDepthRenderbuffer&&r.deleteRenderbuffer(z.__webglDepthRenderbuffer)}let b=X.textures;for(let F=0,V=b.length;F<V;F++){let W=n.get(b[F]);W.__webglTexture&&(r.deleteTexture(W.__webglTexture),a.memory.textures--),n.remove(b[F])}n.remove(X)})(w)}function T(C){let w=n.get(C);r.deleteTexture(w.__webglTexture);let X=C.source;delete p.get(X)[w.__cacheKey],a.memory.textures--}let x=0;function A(C,w){let X=n.get(C);if(C.isVideoTexture&&(function(z){let b=a.render.frame;h.get(z)!==b&&(h.set(z,b),z.update())})(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&X.__version!==C.version){let z=C.image;if(z===null)At("WebGLRenderer: Texture marked for update but no image data found.");else{if(z.complete!==!1)return void G(X,C,w);At("WebGLRenderer: Texture marked for update but image is incomplete")}}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,X.__webglTexture,r.TEXTURE0+w)}let L={[Ei]:r.REPEAT,[Ti]:r.CLAMP_TO_EDGE,[Ua]:r.MIRRORED_REPEAT},U={[_n]:r.NEAREST,[qu]:r.NEAREST_MIPMAP_NEAREST,[Js]:r.NEAREST_MIPMAP_LINEAR,[He]:r.LINEAR,[To]:r.LINEAR_MIPMAP_NEAREST,[Qi]:r.LINEAR_MIPMAP_LINEAR},R={[$u]:r.NEVER,[id]:r.ALWAYS,[Qu]:r.LESS,[Uo]:r.LEQUAL,[td]:r.EQUAL,[Fo]:r.GEQUAL,[ed]:r.GREATER,[nd]:r.NOTEQUAL};function N(C,w){if(w.type!==xn||t.has("OES_texture_float_linear")!==!1||w.magFilter!==He&&w.magFilter!==To&&w.magFilter!==Js&&w.magFilter!==Qi&&w.minFilter!==He&&w.minFilter!==To&&w.minFilter!==Js&&w.minFilter!==Qi||At("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(C,r.TEXTURE_WRAP_S,L[w.wrapS]),r.texParameteri(C,r.TEXTURE_WRAP_T,L[w.wrapT]),C!==r.TEXTURE_3D&&C!==r.TEXTURE_2D_ARRAY||r.texParameteri(C,r.TEXTURE_WRAP_R,L[w.wrapR]),r.texParameteri(C,r.TEXTURE_MAG_FILTER,U[w.magFilter]),r.texParameteri(C,r.TEXTURE_MIN_FILTER,U[w.minFilter]),w.compareFunction&&(r.texParameteri(C,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(C,r.TEXTURE_COMPARE_FUNC,R[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===_n||w.minFilter!==Js&&w.minFilter!==Qi||w.type===xn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");r.texParameterf(C,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function O(C,w){let X=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",E));let z=w.source,b=p.get(z);b===void 0&&(b={},p.set(z,b));let F=(function(V){let W=[];return W.push(V.wrapS),W.push(V.wrapT),W.push(V.wrapR||0),W.push(V.magFilter),W.push(V.minFilter),W.push(V.anisotropy),W.push(V.internalFormat),W.push(V.format),W.push(V.type),W.push(V.generateMipmaps),W.push(V.premultiplyAlpha),W.push(V.flipY),W.push(V.unpackAlignment),W.push(V.colorSpace),W.join()})(w);if(F!==C.__cacheKey){b[F]===void 0&&(b[F]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,X=!0),b[F].usedTimes++;let V=b[C.__cacheKey];V!==void 0&&(b[C.__cacheKey].usedTimes--,V.usedTimes===0&&T(w)),C.__cacheKey=F,C.__webglTexture=b[F].texture}return X}function B(C,w,X){return Math.floor(Math.floor(C/X)/w)}function G(C,w,X){let z=r.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(z=r.TEXTURE_2D_ARRAY),w.isData3DTexture&&(z=r.TEXTURE_3D);let b=O(C,w),F=w.source;e.bindTexture(z,C.__webglTexture,r.TEXTURE0+X);let V=n.get(F);if(F.version!==V.__version||b===!0){e.activeTexture(r.TEXTURE0+X);let W=ee.getPrimaries(ee.workingColorSpace),J=w.colorSpace===Dn?null:ee.getPrimaries(w.colorSpace),K=w.colorSpace===Dn||W===J?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let q=m(w.image,!1,i.maxTextureSize);q=St(w,q);let at=s.convert(w.format,w.colorSpace),it=s.convert(w.type),lt,ot=y(w.internalFormat,at,it,w.colorSpace,w.isVideoTexture);N(z,w);let pt=w.mipmaps,It=w.isVideoTexture!==!0,Xt=V.__version===void 0||b===!0,ie=F.dataReady,Qt=S(w,q);if(w.isDepthTexture)ot=M(w.format===tr,w.type),Xt&&(It?e.texStorage2D(r.TEXTURE_2D,1,ot,q.width,q.height):e.texImage2D(r.TEXTURE_2D,0,ot,q.width,q.height,0,at,it,null));else if(w.isDataTexture)if(pt.length>0){It&&Xt&&e.texStorage2D(r.TEXTURE_2D,Qt,ot,pt[0].width,pt[0].height);for(let _t=0,kt=pt.length;_t<kt;_t++)lt=pt[_t],It?ie&&e.texSubImage2D(r.TEXTURE_2D,_t,0,0,lt.width,lt.height,at,it,lt.data):e.texImage2D(r.TEXTURE_2D,_t,ot,lt.width,lt.height,0,at,it,lt.data);w.generateMipmaps=!1}else It?(Xt&&e.texStorage2D(r.TEXTURE_2D,Qt,ot,q.width,q.height),ie&&(function(_t,kt,se,Ie){let gt=_t.updateRanges;if(gt.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,kt.width,kt.height,se,Ie,kt.data);else{gt.sort((Ye,ce)=>Ye.start-ce.start);let Ht=0;for(let Ye=1;Ye<gt.length;Ye++){let ce=gt[Ht],_e=gt[Ye],Qn=ce.start+ce.count,H=B(_e.start,kt.width,4),Fi=B(ce.start,kt.width,4);_e.start<=Qn+1&&H===Fi&&B(_e.start+_e.count-1,kt.width,4)===H?ce.count=Math.max(ce.count,_e.start+_e.count-ce.start):(++Ht,gt[Ht]=_e)}gt.length=Ht+1;let jt=r.getParameter(r.UNPACK_ROW_LENGTH),lr=r.getParameter(r.UNPACK_SKIP_PIXELS),Ui=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,kt.width);for(let Ye=0,ce=gt.length;Ye<ce;Ye++){let _e=gt[Ye],Qn=Math.floor(_e.start/4),H=Math.ceil(_e.count/4),Fi=Qn%kt.width,as=Math.floor(Qn/kt.width),ve=H;r.pixelStorei(r.UNPACK_SKIP_PIXELS,Fi),r.pixelStorei(r.UNPACK_SKIP_ROWS,as),e.texSubImage2D(r.TEXTURE_2D,0,Fi,as,ve,1,se,Ie,kt.data)}_t.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,jt),r.pixelStorei(r.UNPACK_SKIP_PIXELS,lr),r.pixelStorei(r.UNPACK_SKIP_ROWS,Ui)}})(w,q,at,it)):e.texImage2D(r.TEXTURE_2D,0,ot,q.width,q.height,0,at,it,q.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){It&&Xt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Qt,ot,pt[0].width,pt[0].height,q.depth);for(let _t=0,kt=pt.length;_t<kt;_t++)if(lt=pt[_t],w.format!==In)if(at!==null)if(It){if(ie)if(w.layerUpdates.size>0){let se=Qc(lt.width,lt.height,w.format,w.type);for(let Ie of w.layerUpdates){let gt=lt.data.subarray(Ie*se/lt.data.BYTES_PER_ELEMENT,(Ie+1)*se/lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,_t,0,0,Ie,lt.width,lt.height,1,at,gt)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,_t,0,0,0,lt.width,lt.height,q.depth,at,lt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,_t,ot,lt.width,lt.height,q.depth,0,lt.data,0,0);else At("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else It?ie&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,_t,0,0,0,lt.width,lt.height,q.depth,at,it,lt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,_t,ot,lt.width,lt.height,q.depth,0,at,it,lt.data)}else{It&&Xt&&e.texStorage2D(r.TEXTURE_2D,Qt,ot,pt[0].width,pt[0].height);for(let _t=0,kt=pt.length;_t<kt;_t++)lt=pt[_t],w.format!==In?at!==null?It?ie&&e.compressedTexSubImage2D(r.TEXTURE_2D,_t,0,0,lt.width,lt.height,at,lt.data):e.compressedTexImage2D(r.TEXTURE_2D,_t,ot,lt.width,lt.height,0,lt.data):At("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):It?ie&&e.texSubImage2D(r.TEXTURE_2D,_t,0,0,lt.width,lt.height,at,it,lt.data):e.texImage2D(r.TEXTURE_2D,_t,ot,lt.width,lt.height,0,at,it,lt.data)}else if(w.isDataArrayTexture)if(It){if(Xt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Qt,ot,q.width,q.height,q.depth),ie)if(w.layerUpdates.size>0){let _t=Qc(q.width,q.height,w.format,w.type);for(let kt of w.layerUpdates){let se=q.data.subarray(kt*_t/q.data.BYTES_PER_ELEMENT,(kt+1)*_t/q.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,kt,q.width,q.height,1,at,it,se)}w.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,q.width,q.height,q.depth,at,it,q.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,ot,q.width,q.height,q.depth,0,at,it,q.data);else if(w.isData3DTexture)It?(Xt&&e.texStorage3D(r.TEXTURE_3D,Qt,ot,q.width,q.height,q.depth),ie&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,q.width,q.height,q.depth,at,it,q.data)):e.texImage3D(r.TEXTURE_3D,0,ot,q.width,q.height,q.depth,0,at,it,q.data);else if(w.isFramebufferTexture){if(Xt)if(It)e.texStorage2D(r.TEXTURE_2D,Qt,ot,q.width,q.height);else{let _t=q.width,kt=q.height;for(let se=0;se<Qt;se++)e.texImage2D(r.TEXTURE_2D,se,ot,_t,kt,0,at,it,null),_t>>=1,kt>>=1}}else if(pt.length>0){if(It&&Xt){let _t=Bt(pt[0]);e.texStorage2D(r.TEXTURE_2D,Qt,ot,_t.width,_t.height)}for(let _t=0,kt=pt.length;_t<kt;_t++)lt=pt[_t],It?ie&&e.texSubImage2D(r.TEXTURE_2D,_t,0,0,at,it,lt):e.texImage2D(r.TEXTURE_2D,_t,ot,at,it,lt);w.generateMipmaps=!1}else if(It){if(Xt){let _t=Bt(q);e.texStorage2D(r.TEXTURE_2D,Qt,ot,_t.width,_t.height)}ie&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,at,it,q)}else e.texImage2D(r.TEXTURE_2D,0,ot,at,it,q);v(w)&&f(z),V.__version=F.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function Q(C,w,X,z,b,F){let V=s.convert(X.format,X.colorSpace),W=s.convert(X.type),J=y(X.internalFormat,V,W,X.colorSpace),K=n.get(w),q=n.get(X);if(q.__renderTarget=w,!K.__hasExternalTextures){let at=Math.max(1,w.width>>F),it=Math.max(1,w.height>>F);b===r.TEXTURE_3D||b===r.TEXTURE_2D_ARRAY?e.texImage3D(b,F,J,at,it,w.depth,0,V,W,null):e.texImage2D(b,F,J,at,it,0,V,W,null)}e.bindFramebuffer(r.FRAMEBUFFER,C),ut(w)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,z,b,q.__webglTexture,0,nt(w)):(b===r.TEXTURE_2D||b>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&b<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,z,b,q.__webglTexture,F),e.bindFramebuffer(r.FRAMEBUFFER,null)}function Y(C,w,X){if(r.bindRenderbuffer(r.RENDERBUFFER,C),w.depthBuffer){let z=w.depthTexture,b=z&&z.isDepthTexture?z.type:null,F=M(w.stencilBuffer,b),V=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;ut(w)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,nt(w),F,w.width,w.height):X?r.renderbufferStorageMultisample(r.RENDERBUFFER,nt(w),F,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,F,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,V,r.RENDERBUFFER,C)}else{let z=w.textures;for(let b=0;b<z.length;b++){let F=z[b],V=s.convert(F.format,F.colorSpace),W=s.convert(F.type),J=y(F.internalFormat,V,W,F.colorSpace);ut(w)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,nt(w),J,w.width,w.height):X?r.renderbufferStorageMultisample(r.RENDERBUFFER,nt(w),J,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,J,w.width,w.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function tt(C,w,X){let z=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(r.FRAMEBUFFER,C),!w.depthTexture||!w.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let b=n.get(w.depthTexture);if(b.__renderTarget=w,b.__webglTexture&&w.depthTexture.image.width===w.width&&w.depthTexture.image.height===w.height||(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),z){if(b.__webglInit===void 0&&(b.__webglInit=!0,w.depthTexture.addEventListener("dispose",E)),b.__webglTexture===void 0){b.__webglTexture=r.createTexture(),e.bindTexture(r.TEXTURE_CUBE_MAP,b.__webglTexture),N(r.TEXTURE_CUBE_MAP,w.depthTexture);let K=s.convert(w.depthTexture.format),q=s.convert(w.depthTexture.type),at;w.depthTexture.format===Di?at=r.DEPTH_COMPONENT24:w.depthTexture.format===tr&&(at=r.DEPTH24_STENCIL8);for(let it=0;it<6;it++)r.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,at,w.width,w.height,0,K,q,null)}}else A(w.depthTexture,0);let F=b.__webglTexture,V=nt(w),W=z?r.TEXTURE_CUBE_MAP_POSITIVE_X+X:r.TEXTURE_2D,J=w.depthTexture.format===tr?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(w.depthTexture.format===Di)ut(w)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,J,W,F,0,V):r.framebufferTexture2D(r.FRAMEBUFFER,J,W,F,0);else{if(w.depthTexture.format!==tr)throw new Error("Unknown depthTexture format");ut(w)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,J,W,F,0,V):r.framebufferTexture2D(r.FRAMEBUFFER,J,W,F,0)}}function ht(C){let w=n.get(C),X=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){let z=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),z){let b=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,z.removeEventListener("dispose",b)};z.addEventListener("dispose",b),w.__depthDisposeCallback=b}w.__boundDepthTexture=z}if(C.depthTexture&&!w.__autoAllocateDepthBuffer)if(X)for(let z=0;z<6;z++)tt(w.__webglFramebuffer[z],C,z);else{let z=C.texture.mipmaps;z&&z.length>0?tt(w.__webglFramebuffer[0],C,0):tt(w.__webglFramebuffer,C,0)}else if(X){w.__webglDepthbuffer=[];for(let z=0;z<6;z++)if(e.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[z]),w.__webglDepthbuffer[z]===void 0)w.__webglDepthbuffer[z]=r.createRenderbuffer(),Y(w.__webglDepthbuffer[z],C,!1);else{let b=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,F=w.__webglDepthbuffer[z];r.bindRenderbuffer(r.RENDERBUFFER,F),r.framebufferRenderbuffer(r.FRAMEBUFFER,b,r.RENDERBUFFER,F)}}else{let z=C.texture.mipmaps;if(z&&z.length>0?e.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=r.createRenderbuffer(),Y(w.__webglDepthbuffer,C,!1);else{let b=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,F=w.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,F),r.framebufferRenderbuffer(r.FRAMEBUFFER,b,r.RENDERBUFFER,F)}}e.bindFramebuffer(r.FRAMEBUFFER,null)}let ct=[],et=[];function nt(C){return Math.min(i.maxSamples,C.samples)}function ut(C){let w=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function St(C,w){let X=C.colorSpace,z=C.format,b=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||X!==Xi&&X!==Dn&&(ee.getTransfer(X)===re?z===In&&b===un||At("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):wt("WebGLTextures: Unsupported texture color space:",X)),w}function Bt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=function(){let C=x;return C>=i.maxTextures&&At("WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),x+=1,C},this.resetTextureUnits=function(){x=0},this.setTexture2D=A,this.setTexture2DArray=function(C,w){let X=n.get(C);C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version?G(X,C,w):(C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null),e.bindTexture(r.TEXTURE_2D_ARRAY,X.__webglTexture,r.TEXTURE0+w))},this.setTexture3D=function(C,w){let X=n.get(C);C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version?G(X,C,w):e.bindTexture(r.TEXTURE_3D,X.__webglTexture,r.TEXTURE0+w)},this.setTextureCube=function(C,w){let X=n.get(C);C.isCubeDepthTexture!==!0&&C.version>0&&X.__version!==C.version?(function(z,b,F){if(b.image.length!==6)return;let V=O(z,b),W=b.source;e.bindTexture(r.TEXTURE_CUBE_MAP,z.__webglTexture,r.TEXTURE0+F);let J=n.get(W);if(W.version!==J.__version||V===!0){e.activeTexture(r.TEXTURE0+F);let K=ee.getPrimaries(ee.workingColorSpace),q=b.colorSpace===Dn?null:ee.getPrimaries(b.colorSpace),at=b.colorSpace===Dn||K===q?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let it=b.isCompressedTexture||b.image[0].isCompressedTexture,lt=b.image[0]&&b.image[0].isDataTexture,ot=[];for(let gt=0;gt<6;gt++)ot[gt]=it||lt?lt?b.image[gt].image:b.image[gt]:m(b.image[gt],!0,i.maxCubemapSize),ot[gt]=St(b,ot[gt]);let pt=ot[0],It=s.convert(b.format,b.colorSpace),Xt=s.convert(b.type),ie=y(b.internalFormat,It,Xt,b.colorSpace),Qt=b.isVideoTexture!==!0,_t=J.__version===void 0||V===!0,kt=W.dataReady,se,Ie=S(b,pt);if(N(r.TEXTURE_CUBE_MAP,b),it){Qt&&_t&&e.texStorage2D(r.TEXTURE_CUBE_MAP,Ie,ie,pt.width,pt.height);for(let gt=0;gt<6;gt++){se=ot[gt].mipmaps;for(let Ht=0;Ht<se.length;Ht++){let jt=se[Ht];b.format!==In?It!==null?Qt?kt&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Ht,0,0,jt.width,jt.height,It,jt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Ht,ie,jt.width,jt.height,0,jt.data):At("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qt?kt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Ht,0,0,jt.width,jt.height,It,Xt,jt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Ht,ie,jt.width,jt.height,0,It,Xt,jt.data)}}}else{if(se=b.mipmaps,Qt&&_t){se.length>0&&Ie++;let gt=Bt(ot[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,Ie,ie,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(lt){Qt?kt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,ot[gt].width,ot[gt].height,It,Xt,ot[gt].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ie,ot[gt].width,ot[gt].height,0,It,Xt,ot[gt].data);for(let Ht=0;Ht<se.length;Ht++){let jt=se[Ht].image[gt].image;Qt?kt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Ht+1,0,0,jt.width,jt.height,It,Xt,jt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Ht+1,ie,jt.width,jt.height,0,It,Xt,jt.data)}}else{Qt?kt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,It,Xt,ot[gt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ie,It,Xt,ot[gt]);for(let Ht=0;Ht<se.length;Ht++){let jt=se[Ht];Qt?kt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Ht+1,0,0,It,Xt,jt.image[gt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Ht+1,ie,It,Xt,jt.image[gt])}}}v(b)&&f(r.TEXTURE_CUBE_MAP),J.__version=W.version,b.onUpdate&&b.onUpdate(b)}z.__version=b.version})(X,C,w):e.bindTexture(r.TEXTURE_CUBE_MAP,X.__webglTexture,r.TEXTURE0+w)},this.rebindTextures=function(C,w,X){let z=n.get(C);w!==void 0&&Q(z.__webglFramebuffer,C,C.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),X!==void 0&&ht(C)},this.setupRenderTarget=function(C){let w=C.texture,X=n.get(C),z=n.get(w);C.addEventListener("dispose",D);let b=C.textures,F=C.isWebGLCubeRenderTarget===!0,V=b.length>1;if(V||(z.__webglTexture===void 0&&(z.__webglTexture=r.createTexture()),z.__version=w.version,a.memory.textures++),F){X.__webglFramebuffer=[];for(let W=0;W<6;W++)if(w.mipmaps&&w.mipmaps.length>0){X.__webglFramebuffer[W]=[];for(let J=0;J<w.mipmaps.length;J++)X.__webglFramebuffer[W][J]=r.createFramebuffer()}else X.__webglFramebuffer[W]=r.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){X.__webglFramebuffer=[];for(let W=0;W<w.mipmaps.length;W++)X.__webglFramebuffer[W]=r.createFramebuffer()}else X.__webglFramebuffer=r.createFramebuffer();if(V)for(let W=0,J=b.length;W<J;W++){let K=n.get(b[W]);K.__webglTexture===void 0&&(K.__webglTexture=r.createTexture(),a.memory.textures++)}if(C.samples>0&&ut(C)===!1){X.__webglMultisampledFramebuffer=r.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let W=0;W<b.length;W++){let J=b[W];X.__webglColorRenderbuffer[W]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,X.__webglColorRenderbuffer[W]);let K=s.convert(J.format,J.colorSpace),q=s.convert(J.type),at=y(J.internalFormat,K,q,J.colorSpace,C.isXRRenderTarget===!0),it=nt(C);r.renderbufferStorageMultisample(r.RENDERBUFFER,it,at,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+W,r.RENDERBUFFER,X.__webglColorRenderbuffer[W])}r.bindRenderbuffer(r.RENDERBUFFER,null),C.depthBuffer&&(X.__webglDepthRenderbuffer=r.createRenderbuffer(),Y(X.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(F){e.bindTexture(r.TEXTURE_CUBE_MAP,z.__webglTexture),N(r.TEXTURE_CUBE_MAP,w);for(let W=0;W<6;W++)if(w.mipmaps&&w.mipmaps.length>0)for(let J=0;J<w.mipmaps.length;J++)Q(X.__webglFramebuffer[W][J],C,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+W,J);else Q(X.__webglFramebuffer[W],C,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+W,0);v(w)&&f(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(V){for(let W=0,J=b.length;W<J;W++){let K=b[W],q=n.get(K),at=r.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(at=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(at,q.__webglTexture),N(at,K),Q(X.__webglFramebuffer,C,K,r.COLOR_ATTACHMENT0+W,at,0),v(K)&&f(at)}e.unbindTexture()}else{let W=r.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(W=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(W,z.__webglTexture),N(W,w),w.mipmaps&&w.mipmaps.length>0)for(let J=0;J<w.mipmaps.length;J++)Q(X.__webglFramebuffer[J],C,w,r.COLOR_ATTACHMENT0,W,J);else Q(X.__webglFramebuffer,C,w,r.COLOR_ATTACHMENT0,W,0);v(w)&&f(W),e.unbindTexture()}C.depthBuffer&&ht(C)},this.updateRenderTargetMipmap=function(C){let w=C.textures;for(let X=0,z=w.length;X<z;X++){let b=w[X];if(v(b)){let F=_(C),V=n.get(b).__webglTexture;e.bindTexture(F,V),f(F),e.unbindTexture()}}},this.updateMultisampleRenderTarget=function(C){if(C.samples>0){if(ut(C)===!1){let w=C.textures,X=C.width,z=C.height,b=r.COLOR_BUFFER_BIT,F=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,V=n.get(C),W=w.length>1;if(W)for(let K=0;K<w.length;K++)e.bindFramebuffer(r.FRAMEBUFFER,V.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+K,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,V.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+K,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,V.__webglMultisampledFramebuffer);let J=C.texture.mipmaps;J&&J.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,V.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,V.__webglFramebuffer);for(let K=0;K<w.length;K++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(b|=r.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(b|=r.STENCIL_BUFFER_BIT)),W){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,V.__webglColorRenderbuffer[K]);let q=n.get(w[K]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,q,0)}r.blitFramebuffer(0,0,X,z,0,0,X,z,b,r.NEAREST),l===!0&&(ct.length=0,et.length=0,ct.push(r.COLOR_ATTACHMENT0+K),C.depthBuffer&&C.resolveDepthBuffer===!1&&(ct.push(F),et.push(F),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,et)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ct))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),W)for(let K=0;K<w.length;K++){e.bindFramebuffer(r.FRAMEBUFFER,V.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+K,r.RENDERBUFFER,V.__webglColorRenderbuffer[K]);let q=n.get(w[K]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,V.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+K,r.TEXTURE_2D,q,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,V.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let w=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[w])}}},this.setupDepthRenderbuffer=ht,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=ut,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function Xm(r,t){return{convert:function(e,n=Dn){let i,s=ee.getTransfer(n);if(e===un)return r.UNSIGNED_BYTE;if(e===Ao)return r.UNSIGNED_SHORT_4_4_4_4;if(e===Co)return r.UNSIGNED_SHORT_5_5_5_1;if(e===dc)return r.UNSIGNED_INT_5_9_9_9_REV;if(e===pc)return r.UNSIGNED_INT_10F_11F_11F_REV;if(e===hc)return r.BYTE;if(e===uc)return r.SHORT;if(e===Jr)return r.UNSIGNED_SHORT;if(e===wo)return r.INT;if(e===ui)return r.UNSIGNED_INT;if(e===xn)return r.FLOAT;if(e===Wn)return r.HALF_FLOAT;if(e===Yu)return r.ALPHA;if(e===Zu)return r.RGB;if(e===In)return r.RGBA;if(e===Di)return r.DEPTH_COMPONENT;if(e===tr)return r.DEPTH_STENCIL;if(e===Ro)return r.RED;if(e===Po)return r.RED_INTEGER;if(e===$r)return r.RG;if(e===mc)return r.RG_INTEGER;if(e===fc)return r.RGBA_INTEGER;if(e===Io||e===Do||e===Lo||e===No)if(s===re){if(i=t.get("WEBGL_compressed_texture_s3tc_srgb"),i===null)return null;if(e===Io)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(e===Do)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(e===Lo)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(e===No)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(i=t.get("WEBGL_compressed_texture_s3tc"),i===null)return null;if(e===Io)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(e===Do)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(e===Lo)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(e===No)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(e===gc||e===_c||e===vc||e===yc){if(i=t.get("WEBGL_compressed_texture_pvrtc"),i===null)return null;if(e===gc)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(e===_c)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(e===vc)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(e===yc)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(e===xc||e===Mc||e===Sc||e===bc||e===Ec||e===Tc||e===wc){if(i=t.get("WEBGL_compressed_texture_etc"),i===null)return null;if(e===xc||e===Mc)return s===re?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(e===Sc)return s===re?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(e===bc)return i.COMPRESSED_R11_EAC;if(e===Ec)return i.COMPRESSED_SIGNED_R11_EAC;if(e===Tc)return i.COMPRESSED_RG11_EAC;if(e===wc)return i.COMPRESSED_SIGNED_RG11_EAC}if(e===Ac||e===Cc||e===Rc||e===Pc||e===Ic||e===Dc||e===Lc||e===Nc||e===Uc||e===Fc||e===Oc||e===Bc||e===zc||e===kc){if(i=t.get("WEBGL_compressed_texture_astc"),i===null)return null;if(e===Ac)return s===re?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(e===Cc)return s===re?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(e===Rc)return s===re?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(e===Pc)return s===re?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(e===Ic)return s===re?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(e===Dc)return s===re?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(e===Lc)return s===re?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(e===Nc)return s===re?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(e===Uc)return s===re?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(e===Fc)return s===re?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(e===Oc)return s===re?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(e===Bc)return s===re?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(e===zc)return s===re?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(e===kc)return s===re?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}if(e===Gc||e===Vc||e===Hc){if(i=t.get("EXT_texture_compression_bptc"),i===null)return null;if(e===Gc)return s===re?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(e===Vc)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(e===Hc)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(e===Wc||e===Xc||e===jc||e===qc){if(i=t.get("EXT_texture_compression_rgtc"),i===null)return null;if(e===Wc)return i.COMPRESSED_RED_RGTC1_EXT;if(e===Xc)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(e===jc)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(e===qc)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return e===Kr?r.UNSIGNED_INT_24_8:r[e]!==void 0?r[e]:null}}}var ph=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ps(t.texture);t.depthNear===e.depthNear&&t.depthFar===e.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new hn({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ae(new Gn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},mh=class extends zn{constructor(t,e){super();let n=this,i=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,p=null,d=null,g=null,m=typeof XRWebGLBinding<"u",v=new ph,f={},_=e.getContextAttributes(),y=null,M=null,S=[],E=[],D=new rt,T=null,x=new Oe;x.viewport=new ue;let A=new Oe;A.viewport=new ue;let L=[x,A],U=new xo,R=null,N=null;function O(et){let nt=E.indexOf(et.inputSource);if(nt===-1)return;let ut=S[nt];ut!==void 0&&(ut.update(et.inputSource,et.frame,c||a),ut.dispatchEvent({type:et.type,data:et.inputSource}))}function B(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",G);for(let et=0;et<S.length;et++){let nt=E[et];nt!==null&&(E[et]=null,S[et].disconnect(nt))}R=null,N=null,v.reset();for(let et in f)delete f[et];t.setRenderTarget(y),d=null,p=null,u=null,i=null,M=null,ct.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}function G(et){for(let nt=0;nt<et.removed.length;nt++){let ut=et.removed[nt],St=E.indexOf(ut);St>=0&&(E[St]=null,S[St].disconnect(ut))}for(let nt=0;nt<et.added.length;nt++){let ut=et.added[nt],St=E.indexOf(ut);if(St===-1){for(let C=0;C<S.length;C++){if(C>=E.length){E.push(ut),St=C;break}if(E[C]===null){E[C]=ut,St=C;break}}if(St===-1)break}let Bt=S[St];Bt&&Bt.connect(ut)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let nt=S[et];return nt===void 0&&(nt=new Ir,S[et]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(et){let nt=S[et];return nt===void 0&&(nt=new Ir,S[et]=nt),nt.getGripSpace()},this.getHand=function(et){let nt=S[et];return nt===void 0&&(nt=new Ir,S[et]=nt),nt.getHandSpace()},this.setFramebufferScaleFactor=function(et){s=et,n.isPresenting===!0&&At("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){o=et,n.isPresenting===!0&&At("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(et){c=et},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(et){if(i=et,i!==null){if(y=t.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",B),i.addEventListener("inputsourceschange",G),_.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(D),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let nt=null,ut=null,St=null;_.depth&&(St=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=_.stencil?tr:Di,ut=_.stencil?Kr:ui);let Bt={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:s};u=this.getBinding(),p=u.createProjectionLayer(Bt),i.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),M=new ln(p.textureWidth,p.textureHeight,{format:In,type:un,depthTexture:new Ai(p.textureWidth,p.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let nt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,e,nt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new ln(d.framebufferWidth,d.framebufferHeight,{format:In,type:un,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),ct.setContext(i),ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};let Q=new I,Y=new I;function tt(et,nt){nt===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(nt.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(i===null)return;let nt=et.near,ut=et.far;v.texture!==null&&(v.depthNear>0&&(nt=v.depthNear),v.depthFar>0&&(ut=v.depthFar)),U.near=A.near=x.near=nt,U.far=A.far=x.far=ut,R===U.near&&N===U.far||(i.updateRenderState({depthNear:U.near,depthFar:U.far}),R=U.near,N=U.far),U.layers.mask=6|et.layers.mask,x.layers.mask=-5&U.layers.mask,A.layers.mask=-3&U.layers.mask;let St=et.parent,Bt=U.cameras;tt(U,St);for(let C=0;C<Bt.length;C++)tt(Bt[C],St);Bt.length===2?(function(C,w,X){Q.setFromMatrixPosition(w.matrixWorld),Y.setFromMatrixPosition(X.matrixWorld);let z=Q.distanceTo(Y),b=w.projectionMatrix.elements,F=X.projectionMatrix.elements,V=b[14]/(b[10]-1),W=b[14]/(b[10]+1),J=(b[9]+1)/b[5],K=(b[9]-1)/b[5],q=(b[8]-1)/b[0],at=(F[8]+1)/F[0],it=V*q,lt=V*at,ot=z/(-q+at),pt=ot*-q;if(w.matrixWorld.decompose(C.position,C.quaternion,C.scale),C.translateX(pt),C.translateZ(ot),C.matrixWorld.compose(C.position,C.quaternion,C.scale),C.matrixWorldInverse.copy(C.matrixWorld).invert(),b[10]===-1)C.projectionMatrix.copy(w.projectionMatrix),C.projectionMatrixInverse.copy(w.projectionMatrixInverse);else{let It=V+ot,Xt=W+ot,ie=it-pt,Qt=lt+(z-pt),_t=J*W/Xt*It,kt=K*W/Xt*It;C.projectionMatrix.makePerspective(ie,Qt,_t,kt,It,Xt),C.projectionMatrixInverse.copy(C.projectionMatrix).invert()}})(U,x,A):U.projectionMatrix.copy(x.projectionMatrix),(function(C,w,X){X===null?C.matrix.copy(w.matrixWorld):(C.matrix.copy(X.matrixWorld),C.matrix.invert(),C.matrix.multiply(w.matrixWorld)),C.matrix.decompose(C.position,C.quaternion,C.scale),C.updateMatrixWorld(!0),C.projectionMatrix.copy(w.projectionMatrix),C.projectionMatrixInverse.copy(w.projectionMatrixInverse),C.isPerspectiveCamera&&(C.fov=2*Cr*Math.atan(1/C.projectionMatrix.elements[5]),C.zoom=1)})(et,U,St)},this.getCamera=function(){return U},this.getFoveation=function(){if(p!==null||d!==null)return l},this.setFoveation=function(et){l=et,p!==null&&(p.fixedFoveation=et),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=et)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(U)},this.getCameraTexture=function(et){return f[et]};let ht=null,ct=new Fd;ct.setAnimationLoop(function(et,nt){if(h=nt.getViewerPose(c||a),g=nt,h!==null){let ut=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let St=!1;ut.length!==U.cameras.length&&(U.cameras.length=0,St=!0);for(let C=0;C<ut.length;C++){let w=ut[C],X=null;if(d!==null)X=d.getViewport(w);else{let b=u.getViewSubImage(p,w);X=b.viewport,C===0&&(t.setRenderTargetTextures(M,b.colorTexture,b.depthStencilTexture),t.setRenderTarget(M))}let z=L[C];z===void 0&&(z=new Oe,z.layers.enable(C),z.viewport=new ue,L[C]=z),z.matrix.fromArray(w.transform.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale),z.projectionMatrix.fromArray(w.projectionMatrix),z.projectionMatrixInverse.copy(z.projectionMatrix).invert(),z.viewport.set(X.x,X.y,X.width,X.height),C===0&&(U.matrix.copy(z.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),St===!0&&U.cameras.push(z)}let Bt=i.enabledFeatures;if(Bt&&Bt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&m){u=n.getBinding();let C=u.getDepthInformation(ut[0]);C&&C.isValid&&C.texture&&v.init(C,i.renderState)}if(Bt&&Bt.includes("camera-access")&&m){t.state.unbindTexture(),u=n.getBinding();for(let C=0;C<ut.length;C++){let w=ut[C].camera;if(w){let X=f[w];X||(X=new Ps,f[w]=X);let z=u.getCameraImage(w);X.sourceTexture=z}}}}for(let ut=0;ut<S.length;ut++){let St=E[ut],Bt=S[ut];St!==null&&Bt!==void 0&&Bt.update(St,nt,c||a)}ht&&ht(et,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),g=null}),this.setAnimationLoop=function(et){ht=et},this.dispose=function(){}}},sr=new vn,jm=new Vt;function qm(r,t){function e(i,s){i.matrixAutoUpdate===!0&&i.updateMatrix(),s.value.copy(i.matrix)}function n(i,s){i.opacity.value=s.opacity,s.color&&i.diffuse.value.copy(s.color),s.emissive&&i.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(i.map.value=s.map,e(s.map,i.mapTransform)),s.alphaMap&&(i.alphaMap.value=s.alphaMap,e(s.alphaMap,i.alphaMapTransform)),s.bumpMap&&(i.bumpMap.value=s.bumpMap,e(s.bumpMap,i.bumpMapTransform),i.bumpScale.value=s.bumpScale,s.side===We&&(i.bumpScale.value*=-1)),s.normalMap&&(i.normalMap.value=s.normalMap,e(s.normalMap,i.normalMapTransform),i.normalScale.value.copy(s.normalScale),s.side===We&&i.normalScale.value.negate()),s.displacementMap&&(i.displacementMap.value=s.displacementMap,e(s.displacementMap,i.displacementMapTransform),i.displacementScale.value=s.displacementScale,i.displacementBias.value=s.displacementBias),s.emissiveMap&&(i.emissiveMap.value=s.emissiveMap,e(s.emissiveMap,i.emissiveMapTransform)),s.specularMap&&(i.specularMap.value=s.specularMap,e(s.specularMap,i.specularMapTransform)),s.alphaTest>0&&(i.alphaTest.value=s.alphaTest);let a=t.get(s),o=a.envMap,l=a.envMapRotation;o&&(i.envMap.value=o,sr.copy(l),sr.x*=-1,sr.y*=-1,sr.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(sr.y*=-1,sr.z*=-1),i.envMapRotation.value.setFromMatrix4(jm.makeRotationFromEuler(sr)),i.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,i.reflectivity.value=s.reflectivity,i.ior.value=s.ior,i.refractionRatio.value=s.refractionRatio),s.lightMap&&(i.lightMap.value=s.lightMap,i.lightMapIntensity.value=s.lightMapIntensity,e(s.lightMap,i.lightMapTransform)),s.aoMap&&(i.aoMap.value=s.aoMap,i.aoMapIntensity.value=s.aoMapIntensity,e(s.aoMap,i.aoMapTransform))}return{refreshFogUniforms:function(i,s){s.color.getRGB(i.fogColor.value,Kc(r)),s.isFog?(i.fogNear.value=s.near,i.fogFar.value=s.far):s.isFogExp2&&(i.fogDensity.value=s.density)},refreshMaterialUniforms:function(i,s,a,o,l){s.isMeshBasicMaterial?n(i,s):s.isMeshLambertMaterial?(n(i,s),s.envMap&&(i.envMapIntensity.value=s.envMapIntensity)):s.isMeshToonMaterial?(n(i,s),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(i,s)):s.isMeshPhongMaterial?(n(i,s),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(i,s),s.envMap&&(i.envMapIntensity.value=s.envMapIntensity)):s.isMeshStandardMaterial?(n(i,s),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(i,s),s.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===We&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,c.specularIntensityMapTransform))})(i,s,l)):s.isMeshMatcapMaterial?(n(i,s),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(i,s)):s.isMeshDepthMaterial?n(i,s):s.isMeshDistanceMaterial?(n(i,s),(function(c,h){let u=t.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(i,s)):s.isMeshNormalMaterial?n(i,s):s.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,e(h.map,c.mapTransform))})(i,s),s.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(i,s)):s.isPointsMaterial?(function(c,h,u,p){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*p,h.map&&(c.map.value=h.map,e(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,e(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(i,s,a,o):s.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,e(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,e(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(i,s):s.isShadowMaterial?(i.color.value.copy(s.color),i.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function Ym(r,t,e,n){let i={},s={},a=[],o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(u,p,d,g){let m=u.value,v=p+"_"+d;if(g[v]===void 0)return g[v]=typeof m=="number"||typeof m=="boolean"?m:m.clone(),!0;{let f=g[v];if(typeof m=="number"||typeof m=="boolean"){if(f!==m)return g[v]=m,!0}else if(f.equals(m)===!1)return f.copy(m),!0}return!1}function c(u){let p={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(p.boundary=4,p.storage=4):u.isVector2?(p.boundary=8,p.storage=8):u.isVector3||u.isColor?(p.boundary=16,p.storage=12):u.isVector4?(p.boundary=16,p.storage=16):u.isMatrix3?(p.boundary=48,p.storage=48):u.isMatrix4?(p.boundary=64,p.storage=64):u.isTexture?At("WebGLRenderer: Texture samplers can not be part of an uniforms group."):At("WebGLRenderer: Unsupported uniform value type.",u),p}function h(u){let p=u.target;p.removeEventListener("dispose",h);let d=a.indexOf(p.__bindingPointIndex);a.splice(d,1),r.deleteBuffer(i[p.id]),delete i[p.id],delete s[p.id]}return{bind:function(u,p){let d=p.program;n.uniformBlockBinding(u,d)},update:function(u,p){let d=i[u.id];d===void 0&&((function(v){let f=v.uniforms,_=0,y=16;for(let S=0,E=f.length;S<E;S++){let D=Array.isArray(f[S])?f[S]:[f[S]];for(let T=0,x=D.length;T<x;T++){let A=D[T],L=Array.isArray(A.value)?A.value:[A.value];for(let U=0,R=L.length;U<R;U++){let N=c(L[U]),O=_%y,B=O%N.boundary,G=O+B;_+=B,G!==0&&y-G<N.storage&&(_+=y-G),A.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),A.__offset=_,_+=N.storage}}}let M=_%y;M>0&&(_+=y-M),v.__size=_,v.__cache={}})(u),d=(function(v){let f=(function(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return wt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();v.__bindingPointIndex=f;let _=r.createBuffer(),y=v.__size,M=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,y,M),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,f,_),_})(u),i[u.id]=d,u.addEventListener("dispose",h));let g=p.program;n.updateUBOMapping(u,g);let m=t.render.frame;s[u.id]!==m&&((function(v){let f=i[v.id],_=v.uniforms,y=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,f);for(let M=0,S=_.length;M<S;M++){let E=Array.isArray(_[M])?_[M]:[_[M]];for(let D=0,T=E.length;D<T;D++){let x=E[D];if(l(x,M,D,y)===!0){let A=x.__offset,L=Array.isArray(x.value)?x.value:[x.value],U=0;for(let R=0;R<L.length;R++){let N=L[R],O=c(N);typeof N=="number"||typeof N=="boolean"?(x.__data[0]=N,r.bufferSubData(r.UNIFORM_BUFFER,A+U,x.__data)):N.isMatrix3?(x.__data[0]=N.elements[0],x.__data[1]=N.elements[1],x.__data[2]=N.elements[2],x.__data[3]=0,x.__data[4]=N.elements[3],x.__data[5]=N.elements[4],x.__data[6]=N.elements[5],x.__data[7]=0,x.__data[8]=N.elements[6],x.__data[9]=N.elements[7],x.__data[10]=N.elements[8],x.__data[11]=0):(N.toArray(x.__data,U),U+=O.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,A,x.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)})(u),s[u.id]=m)},dispose:function(){for(let u in i)r.deleteBuffer(i[u]);a=[],i={},s={}}}}var Zm=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Xn=null,Go=class{constructor(t={}){let{canvas:e=rd(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1,outputBufferType:d=un}=t,g;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let m=d,v=new Set([fc,mc,Po]),f=new Set([un,ui,Jr,Kr,Ao,Co]),_=new Uint32Array(4),y=new Int32Array(4),M=null,S=null,E=[],D=[],T=null;this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,A=!1;this._outputColorSpace=Le;let L=0,U=0,R=null,N=-1,O=null,B=new ue,G=new ue,Q=null,Y=new Dt(0),tt=0,ht=e.width,ct=e.height,et=1,nt=null,ut=null,St=new ue(0,0,ht,ct),Bt=new ue(0,0,ht,ct),C=!1,w=new wi,X=!1,z=!1,b=new Vt,F=new I,V=new ue,W={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},J=!1;function K(){return R===null?et:1}let q,at,it,lt,ot,pt,It,Xt,ie,Qt,_t,kt,se,Ie,gt,Ht,jt,lr,Ui,Ye,ce,_e,Qn,H=n;function Fi(P,j){return e.getContext(P,j)}try{let P={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"183"}`),e.addEventListener("webglcontextlost",$o,!1),e.addEventListener("webglcontextrestored",Ih,!1),e.addEventListener("webglcontextcreationerror",Dh,!1),H===null){let j="webgl2";if(H=Fi(j,P),H===null)throw Fi(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw wt("WebGLRenderer: "+P.message),P}function as(){q=new S0(H),q.init(),ce=new Xm(H,q),at=new v0(H,q,t,ce),it=new Hm(H,q),at.reversedDepthBuffer&&p&&it.buffers.depth.setReversed(!0),lt=new T0(H),ot=new Dm,pt=new Wm(H,q,it,ot,at,ce,lt),It=new M0(x),Xt=new p0(H),_e=new g0(H,Xt),ie=new b0(H,Xt,lt,_e),Qt=new A0(H,ie,Xt,_e,lt),lr=new w0(H,at,pt),gt=new y0(ot),_t=new Im(x,It,q,at,_e,gt),kt=new qm(x,ot),se=new Nm,Ie=new zm(q),jt=new f0(x,It,it,Qt,g,l),Ht=new Vm(x,Qt,at),Qn=new Ym(H,lt,at,it),Ui=new _0(H,q,lt),Ye=new E0(H,q,lt),lt.programs=_t.programs,x.capabilities=at,x.extensions=q,x.properties=ot,x.renderLists=se,x.shadowMap=Ht,x.state=it,x.info=lt}as(),m!==un&&(T=new R0(m,e.width,e.height,i,s));let ve=new mh(x,H);function $o(P){P.preventDefault(),Zc("WebGLRenderer: Context Lost."),A=!0}function Ih(){Zc("WebGLRenderer: Context Restored."),A=!1;let P=lt.autoReset,j=Ht.enabled,Z=Ht.autoUpdate,st=Ht.needsUpdate,$=Ht.type;as(),lt.autoReset=P,Ht.enabled=j,Ht.autoUpdate=Z,Ht.needsUpdate=st,Ht.type=$}function Dh(P){wt("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Lh(P){let j=P.target;j.removeEventListener("dispose",Lh),(function(Z){(function(st){let $=ot.get(st).programs;$!==void 0&&($.forEach(function(dt){_t.releaseProgram(dt)}),st.isShaderMaterial&&_t.releaseShaderCache(st))})(Z),ot.remove(Z)})(j)}function Nh(P,j,Z){P.transparent===!0&&P.side===Be&&P.forceSinglePass===!1?(P.side=We,P.needsUpdate=!0,sa(P,j,Z),P.side=qr,P.needsUpdate=!0,sa(P,j,Z),P.side=Be):sa(P,j,Z)}this.xr=ve,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let P=q.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=q.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return et},this.setPixelRatio=function(P){P!==void 0&&(et=P,this.setSize(ht,ct,!1))},this.getSize=function(P){return P.set(ht,ct)},this.setSize=function(P,j,Z=!0){ve.isPresenting?At("WebGLRenderer: Can't change size while VR device is presenting."):(ht=P,ct=j,e.width=Math.floor(P*et),e.height=Math.floor(j*et),Z===!0&&(e.style.width=P+"px",e.style.height=j+"px"),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,P,j))},this.getDrawingBufferSize=function(P){return P.set(ht*et,ct*et).floor()},this.setDrawingBufferSize=function(P,j,Z){ht=P,ct=j,et=Z,e.width=Math.floor(P*Z),e.height=Math.floor(j*Z),this.setViewport(0,0,P,j)},this.setEffects=function(P){if(m!==un){if(P){for(let j=0;j<P.length;j++)if(P[j].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(P||[])}else console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.")},this.getCurrentViewport=function(P){return P.copy(B)},this.getViewport=function(P){return P.copy(St)},this.setViewport=function(P,j,Z,st){P.isVector4?St.set(P.x,P.y,P.z,P.w):St.set(P,j,Z,st),it.viewport(B.copy(St).multiplyScalar(et).round())},this.getScissor=function(P){return P.copy(Bt)},this.setScissor=function(P,j,Z,st){P.isVector4?Bt.set(P.x,P.y,P.z,P.w):Bt.set(P,j,Z,st),it.scissor(G.copy(Bt).multiplyScalar(et).round())},this.getScissorTest=function(){return C},this.setScissorTest=function(P){it.setScissorTest(C=P)},this.setOpaqueSort=function(P){nt=P},this.setTransparentSort=function(P){ut=P},this.getClearColor=function(P){return P.copy(jt.getClearColor())},this.setClearColor=function(){jt.setClearColor(...arguments)},this.getClearAlpha=function(){return jt.getClearAlpha()},this.setClearAlpha=function(){jt.setClearAlpha(...arguments)},this.clear=function(P=!0,j=!0,Z=!0){let st=0;if(P){let $=!1;if(R!==null){let dt=R.texture.format;$=v.has(dt)}if($){let dt=R.texture.type,ft=f.has(dt),Mt=jt.getClearColor(),bt=jt.getClearAlpha(),Nt=Mt.r,$t=Mt.g,te=Mt.b;ft?(_[0]=Nt,_[1]=$t,_[2]=te,_[3]=bt,H.clearBufferuiv(H.COLOR,0,_)):(y[0]=Nt,y[1]=$t,y[2]=te,y[3]=bt,H.clearBufferiv(H.COLOR,0,y))}else st|=H.COLOR_BUFFER_BIT}j&&(st|=H.DEPTH_BUFFER_BIT),Z&&(st|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),st!==0&&H.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",$o,!1),e.removeEventListener("webglcontextrestored",Ih,!1),e.removeEventListener("webglcontextcreationerror",Dh,!1),jt.dispose(),se.dispose(),Ie.dispose(),ot.dispose(),It.dispose(),Qt.dispose(),_e.dispose(),Qn.dispose(),_t.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",Uh),ve.removeEventListener("sessionend",Fh),Oi.stop()},this.renderBufferDirect=function(P,j,Z,st,$,dt){j===null&&(j=W);let ft=$.isMesh&&$.matrixWorld.determinant()<0,Mt=(function(Kt,pe,Fe,Ut,Ft){pe.isScene!==!0&&(pe=W),pt.resetTextureUnits();let bn=pe.fog,el=Ut.isMeshStandardMaterial||Ut.isMeshLambertMaterial||Ut.isMeshPhongMaterial?pe.environment:null,aa=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Xi,os=Ut.isMeshStandardMaterial||Ut.isMeshLambertMaterial&&!Ut.envMap||Ut.isMeshPhongMaterial&&!Ut.envMap,Ln=It.get(Ut.envMap||el,os),cr=Ut.vertexColors===!0&&!!Fe.attributes.color&&Fe.attributes.color.itemSize===4,ti=!!Fe.attributes.tangent&&(!!Ut.normalMap||Ut.anisotropy>0),nl=!!Fe.morphAttributes.position,hr=!!Fe.morphAttributes.normal,Ap=!!Fe.morphAttributes.color,Vh=Pn;Ut.toneMapped&&(R!==null&&R.isXRRenderTarget!==!0||(Vh=x.toneMapping));let Hh=Fe.morphAttributes.position||Fe.morphAttributes.normal||Fe.morphAttributes.color,Cp=Hh!==void 0?Hh.length:0,Zt=ot.get(Ut),Bi=S.state.lights;if(X===!0&&(z===!0||Kt!==O)){let mn=Kt===O&&Ut.id===N;gt.setState(Ut,Kt,mn)}let En=!1;Ut.version===Zt.__version?Zt.needsLights&&Zt.lightsStateVersion!==Bi.state.version||Zt.outputColorSpace!==aa||Ft.isBatchedMesh&&Zt.batching===!1?En=!0:Ft.isBatchedMesh||Zt.batching!==!0?Ft.isBatchedMesh&&Zt.batchingColor===!0&&Ft.colorTexture===null||Ft.isBatchedMesh&&Zt.batchingColor===!1&&Ft.colorTexture!==null||Ft.isInstancedMesh&&Zt.instancing===!1?En=!0:Ft.isInstancedMesh||Zt.instancing!==!0?Ft.isSkinnedMesh&&Zt.skinning===!1?En=!0:Ft.isSkinnedMesh||Zt.skinning!==!0?Ft.isInstancedMesh&&Zt.instancingColor===!0&&Ft.instanceColor===null||Ft.isInstancedMesh&&Zt.instancingColor===!1&&Ft.instanceColor!==null||Ft.isInstancedMesh&&Zt.instancingMorph===!0&&Ft.morphTexture===null||Ft.isInstancedMesh&&Zt.instancingMorph===!1&&Ft.morphTexture!==null||Zt.envMap!==Ln||Ut.fog===!0&&Zt.fog!==bn?En=!0:Zt.numClippingPlanes===void 0||Zt.numClippingPlanes===gt.numPlanes&&Zt.numIntersection===gt.numIntersection?(Zt.vertexAlphas!==cr||Zt.vertexTangents!==ti||Zt.morphTargets!==nl||Zt.morphNormals!==hr||Zt.morphColors!==Ap||Zt.toneMapping!==Vh||Zt.morphTargetsCount!==Cp)&&(En=!0):En=!0:En=!0:En=!0:En=!0:(En=!0,Zt.__version=Ut.version);let zi=Zt.currentProgram;En===!0&&(zi=sa(Ut,pe,Ft));let Wh=!1,ls=!1,il=!1,me=zi.getUniforms(),fi=Zt.uniforms;if(it.useProgram(zi.program)&&(Wh=!0,ls=!0,il=!0),Ut.id!==N&&(N=Ut.id,ls=!0),Wh||O!==Kt){it.buffers.depth.getReversed()&&Kt.reversedDepth!==!0&&(Kt._reversedDepth=!0,Kt.updateProjectionMatrix()),me.setValue(H,"projectionMatrix",Kt.projectionMatrix),me.setValue(H,"viewMatrix",Kt.matrixWorldInverse);let mn=me.map.cameraPosition;mn!==void 0&&mn.setValue(H,F.setFromMatrixPosition(Kt.matrixWorld)),at.logarithmicDepthBuffer&&me.setValue(H,"logDepthBufFC",2/(Math.log(Kt.far+1)/Math.LN2)),(Ut.isMeshPhongMaterial||Ut.isMeshToonMaterial||Ut.isMeshLambertMaterial||Ut.isMeshBasicMaterial||Ut.isMeshStandardMaterial||Ut.isShaderMaterial)&&me.setValue(H,"isOrthographic",Kt.isOrthographicCamera===!0),O!==Kt&&(O=Kt,ls=!0,il=!0)}if(Zt.needsLights&&(Bi.state.directionalShadowMap.length>0&&me.setValue(H,"directionalShadowMap",Bi.state.directionalShadowMap,pt),Bi.state.spotShadowMap.length>0&&me.setValue(H,"spotShadowMap",Bi.state.spotShadowMap,pt),Bi.state.pointShadowMap.length>0&&me.setValue(H,"pointShadowMap",Bi.state.pointShadowMap,pt)),Ft.isSkinnedMesh){me.setOptional(H,Ft,"bindMatrix"),me.setOptional(H,Ft,"bindMatrixInverse");let mn=Ft.skeleton;mn&&(mn.boneTexture===null&&mn.computeBoneTexture(),me.setValue(H,"boneTexture",mn.boneTexture,pt))}Ft.isBatchedMesh&&(me.setOptional(H,Ft,"batchingTexture"),me.setValue(H,"batchingTexture",Ft._matricesTexture,pt),me.setOptional(H,Ft,"batchingIdTexture"),me.setValue(H,"batchingIdTexture",Ft._indirectTexture,pt),me.setOptional(H,Ft,"batchingColorTexture"),Ft._colorsTexture!==null&&me.setValue(H,"batchingColorTexture",Ft._colorsTexture,pt));let rl=Fe.morphAttributes;rl.position===void 0&&rl.normal===void 0&&rl.color===void 0||lr.update(Ft,Fe,zi),(ls||Zt.receiveShadow!==Ft.receiveShadow)&&(Zt.receiveShadow=Ft.receiveShadow,me.setValue(H,"receiveShadow",Ft.receiveShadow)),(Ut.isMeshStandardMaterial||Ut.isMeshLambertMaterial||Ut.isMeshPhongMaterial)&&Ut.envMap===null&&pe.environment!==null&&(fi.envMapIntensity.value=pe.environmentIntensity),fi.dfgLUT!==void 0&&(fi.dfgLUT.value=(Xn===null&&(Xn=new ws(Zm,16,16,$r,Wn),Xn.name="DFG_LUT",Xn.minFilter=He,Xn.magFilter=He,Xn.wrapS=Ti,Xn.wrapT=Ti,Xn.generateMipmaps=!1,Xn.needsUpdate=!0),Xn)),ls&&(me.setValue(H,"toneMappingExposure",x.toneMappingExposure),Zt.needsLights&&(Tn=il,(Nn=fi).ambientLightColor.needsUpdate=Tn,Nn.lightProbe.needsUpdate=Tn,Nn.directionalLights.needsUpdate=Tn,Nn.directionalLightShadows.needsUpdate=Tn,Nn.pointLights.needsUpdate=Tn,Nn.pointLightShadows.needsUpdate=Tn,Nn.spotLights.needsUpdate=Tn,Nn.spotLightShadows.needsUpdate=Tn,Nn.rectAreaLights.needsUpdate=Tn,Nn.hemisphereLights.needsUpdate=Tn),bn&&Ut.fog===!0&&kt.refreshFogUniforms(fi,bn),kt.refreshMaterialUniforms(fi,Ut,et,ct,S.state.transmissionRenderTarget[Kt.id]),ts.upload(H,kh(Zt),fi,pt));var Nn,Tn;if(Ut.isShaderMaterial&&Ut.uniformsNeedUpdate===!0&&(ts.upload(H,kh(Zt),fi,pt),Ut.uniformsNeedUpdate=!1),Ut.isSpriteMaterial&&me.setValue(H,"center",Ft.center),me.setValue(H,"modelViewMatrix",Ft.modelViewMatrix),me.setValue(H,"normalMatrix",Ft.normalMatrix),me.setValue(H,"modelMatrix",Ft.matrixWorld),Ut.isShaderMaterial||Ut.isRawShaderMaterial){let mn=Ut.uniformsGroups;for(let sl=0,Rp=mn.length;sl<Rp;sl++){let Xh=mn[sl];Qn.update(Xh,zi),Qn.bind(Xh,zi)}}return zi})(P,j,Z,st,$);it.setMaterial(st,ft);let bt=Z.index,Nt=1;if(st.wireframe===!0){if(bt=ie.getWireframeAttribute(Z),bt===void 0)return;Nt=2}let $t=Z.drawRange,te=Z.attributes.position,Rt=$t.start*Nt,ne=($t.start+$t.count)*Nt;dt!==null&&(Rt=Math.max(Rt,dt.start*Nt),ne=Math.min(ne,(dt.start+dt.count)*Nt)),bt!==null?(Rt=Math.max(Rt,0),ne=Math.min(ne,bt.count)):te!=null&&(Rt=Math.max(Rt,0),ne=Math.min(ne,te.count));let we=ne-Rt;if(we<0||we===1/0)return;let Me;_e.setup($,st,Mt,Z,bt);let de=Ui;if(bt!==null&&(Me=Xt.get(bt),de=Ye,de.setIndex(Me)),$.isMesh)st.wireframe===!0?(it.setLineWidth(st.wireframeLinewidth*K()),de.setMode(H.LINES)):de.setMode(H.TRIANGLES);else if($.isLine){let Kt=st.linewidth;Kt===void 0&&(Kt=1),it.setLineWidth(Kt*K()),$.isLineSegments?de.setMode(H.LINES):$.isLineLoop?de.setMode(H.LINE_LOOP):de.setMode(H.LINE_STRIP)}else $.isPoints?de.setMode(H.POINTS):$.isSprite&&de.setMode(H.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)Ss("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),de.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(q.get("WEBGL_multi_draw"))de.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let Kt=$._multiDrawStarts,pe=$._multiDrawCounts,Fe=$._multiDrawCount,Ut=bt?Xt.get(bt).bytesPerElement:1,Ft=ot.get(st).currentProgram.getUniforms();for(let bn=0;bn<Fe;bn++)Ft.setValue(H,"_gl_DrawID",bn),de.render(Kt[bn]/Ut,pe[bn])}else if($.isInstancedMesh)de.renderInstances(Rt,we,$.count);else if(Z.isInstancedBufferGeometry){let Kt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,pe=Math.min(Z.instanceCount,Kt);de.renderInstances(Rt,we,pe)}else de.render(Rt,we)},this.compile=function(P,j,Z=null){Z===null&&(Z=P),S=Ie.get(Z),S.init(j),D.push(S),Z.traverseVisible(function($){$.isLight&&$.layers.test(j.layers)&&(S.pushLight($),$.castShadow&&S.pushShadow($))}),P!==Z&&P.traverseVisible(function($){$.isLight&&$.layers.test(j.layers)&&(S.pushLight($),$.castShadow&&S.pushShadow($))}),S.setupLights();let st=new Set;return P.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let dt=$.material;if(dt)if(Array.isArray(dt))for(let ft=0;ft<dt.length;ft++){let Mt=dt[ft];Nh(Mt,Z,$),st.add(Mt)}else Nh(dt,Z,$),st.add(dt)}),S=D.pop(),st},this.compileAsync=function(P,j,Z=null){let st=this.compile(P,j,Z);return new Promise($=>{function dt(){st.forEach(function(ft){ot.get(ft).currentProgram.isReady()&&st.delete(ft)}),st.size!==0?setTimeout(dt,10):$(P)}q.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let Qo=null;function Uh(){Oi.stop()}function Fh(){Oi.start()}let Oi=new Fd;function tl(P,j,Z,st){if(P.visible===!1)return;if(P.layers.test(j.layers)){if(P.isGroup)Z=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(j);else if(P.isLight)S.pushLight(P),P.castShadow&&S.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||w.intersectsSprite(P)){st&&V.setFromMatrixPosition(P.matrixWorld).applyMatrix4(b);let dt=Qt.update(P),ft=P.material;ft.visible&&M.push(P,dt,ft,Z,V.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||w.intersectsObject(P))){let dt=Qt.update(P),ft=P.material;if(st&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),V.copy(P.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),V.copy(dt.boundingSphere.center)),V.applyMatrix4(P.matrixWorld).applyMatrix4(b)),Array.isArray(ft)){let Mt=dt.groups;for(let bt=0,Nt=Mt.length;bt<Nt;bt++){let $t=Mt[bt],te=ft[$t.materialIndex];te&&te.visible&&M.push(P,dt,te,Z,V.z,$t)}}else ft.visible&&M.push(P,dt,ft,Z,V.z,null)}}let $=P.children;for(let dt=0,ft=$.length;dt<ft;dt++)tl($[dt],j,Z,st)}function Oh(P,j,Z,st){let{opaque:$,transmissive:dt,transparent:ft}=P;S.setupLightsView(Z),X===!0&&gt.setGlobalState(x.clippingPlanes,Z),st&&it.viewport(B.copy(st)),$.length>0&&ra($,j,Z),dt.length>0&&ra(dt,j,Z),ft.length>0&&ra(ft,j,Z),it.buffers.depth.setTest(!0),it.buffers.depth.setMask(!0),it.buffers.color.setMask(!0),it.setPolygonOffset(!1)}function Bh(P,j,Z,st){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[st.id]===void 0){let te=q.has("EXT_color_buffer_half_float")||q.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[st.id]=new ln(1,1,{generateMipmaps:!0,type:te?Wn:un,minFilter:Qi,samples:Math.max(4,at.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace})}let $=S.state.transmissionRenderTarget[st.id],dt=st.viewport||B;$.setSize(dt.z*x.transmissionResolutionScale,dt.w*x.transmissionResolutionScale);let ft=x.getRenderTarget(),Mt=x.getActiveCubeFace(),bt=x.getActiveMipmapLevel();x.setRenderTarget($),x.getClearColor(Y),tt=x.getClearAlpha(),tt<1&&x.setClearColor(16777215,.5),x.clear(),J&&jt.render(Z);let Nt=x.toneMapping;x.toneMapping=Pn;let $t=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),S.setupLightsView(st),X===!0&&gt.setGlobalState(x.clippingPlanes,st),ra(P,Z,st),pt.updateMultisampleRenderTarget($),pt.updateRenderTargetMipmap($),q.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let Rt=0,ne=j.length;Rt<ne;Rt++){let we=j[Rt],{object:Me,geometry:de,material:Kt,group:pe}=we;if(Kt.side===Be&&Me.layers.test(st.layers)){let Fe=Kt.side;Kt.side=We,Kt.needsUpdate=!0,zh(Me,Z,st,de,Kt,pe),Kt.side=Fe,Kt.needsUpdate=!0,te=!0}}te===!0&&(pt.updateMultisampleRenderTarget($),pt.updateRenderTargetMipmap($))}x.setRenderTarget(ft,Mt,bt),x.setClearColor(Y,tt),$t!==void 0&&(st.viewport=$t),x.toneMapping=Nt}function ra(P,j,Z){let st=j.isScene===!0?j.overrideMaterial:null;for(let $=0,dt=P.length;$<dt;$++){let ft=P[$],{object:Mt,geometry:bt,group:Nt}=ft,$t=ft.material;$t.allowOverride===!0&&st!==null&&($t=st),Mt.layers.test(Z.layers)&&zh(Mt,j,Z,bt,$t,Nt)}}function zh(P,j,Z,st,$,dt){P.onBeforeRender(x,j,Z,st,$,dt),P.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),$.onBeforeRender(x,j,Z,st,P,dt),$.transparent===!0&&$.side===Be&&$.forceSinglePass===!1?($.side=We,$.needsUpdate=!0,x.renderBufferDirect(Z,j,st,$,P,dt),$.side=qr,$.needsUpdate=!0,x.renderBufferDirect(Z,j,st,$,P,dt),$.side=Be):x.renderBufferDirect(Z,j,st,$,P,dt),P.onAfterRender(x,j,Z,st,$,dt)}function sa(P,j,Z){j.isScene!==!0&&(j=W);let st=ot.get(P),$=S.state.lights,dt=S.state.shadowsArray,ft=$.state.version,Mt=_t.getParameters(P,$.state,dt,j,Z),bt=_t.getProgramCacheKey(Mt),Nt=st.programs;st.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?j.environment:null,st.fog=j.fog;let $t=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;st.envMap=It.get(P.envMap||st.environment,$t),st.envMapRotation=st.environment!==null&&P.envMap===null?j.environmentRotation:P.envMapRotation,Nt===void 0&&(P.addEventListener("dispose",Lh),Nt=new Map,st.programs=Nt);let te=Nt.get(bt);if(te!==void 0){if(st.currentProgram===te&&st.lightsStateVersion===ft)return Gh(P,Mt),te}else Mt.uniforms=_t.getUniforms(P),P.onBeforeCompile(Mt,x),te=_t.acquireProgram(Mt,bt),Nt.set(bt,te),st.uniforms=Mt.uniforms;let Rt=st.uniforms;return(P.isShaderMaterial||P.isRawShaderMaterial)&&P.clipping!==!0||(Rt.clippingPlanes=gt.uniform),Gh(P,Mt),st.needsLights=(function(ne){return ne.isMeshLambertMaterial||ne.isMeshToonMaterial||ne.isMeshPhongMaterial||ne.isMeshStandardMaterial||ne.isShadowMaterial||ne.isShaderMaterial&&ne.lights===!0})(P),st.lightsStateVersion=ft,st.needsLights&&(Rt.ambientLightColor.value=$.state.ambient,Rt.lightProbe.value=$.state.probe,Rt.directionalLights.value=$.state.directional,Rt.directionalLightShadows.value=$.state.directionalShadow,Rt.spotLights.value=$.state.spot,Rt.spotLightShadows.value=$.state.spotShadow,Rt.rectAreaLights.value=$.state.rectArea,Rt.ltc_1.value=$.state.rectAreaLTC1,Rt.ltc_2.value=$.state.rectAreaLTC2,Rt.pointLights.value=$.state.point,Rt.pointLightShadows.value=$.state.pointShadow,Rt.hemisphereLights.value=$.state.hemi,Rt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Rt.spotLightMatrix.value=$.state.spotLightMatrix,Rt.spotLightMap.value=$.state.spotLightMap,Rt.pointShadowMatrix.value=$.state.pointShadowMatrix),st.currentProgram=te,st.uniformsList=null,te}function kh(P){if(P.uniformsList===null){let j=P.currentProgram.getUniforms();P.uniformsList=ts.seqWithValue(j.seq,P.uniforms)}return P.uniformsList}function Gh(P,j){let Z=ot.get(P);Z.outputColorSpace=j.outputColorSpace,Z.batching=j.batching,Z.batchingColor=j.batchingColor,Z.instancing=j.instancing,Z.instancingColor=j.instancingColor,Z.instancingMorph=j.instancingMorph,Z.skinning=j.skinning,Z.morphTargets=j.morphTargets,Z.morphNormals=j.morphNormals,Z.morphColors=j.morphColors,Z.morphTargetsCount=j.morphTargetsCount,Z.numClippingPlanes=j.numClippingPlanes,Z.numIntersection=j.numClipIntersection,Z.vertexAlphas=j.vertexAlphas,Z.vertexTangents=j.vertexTangents,Z.toneMapping=j.toneMapping}Oi.setAnimationLoop(function(P){Qo&&Qo(P)}),typeof self<"u"&&Oi.setContext(self),this.setAnimationLoop=function(P){Qo=P,ve.setAnimationLoop(P),P===null?Oi.stop():Oi.start()},ve.addEventListener("sessionstart",Uh),ve.addEventListener("sessionend",Fh),this.render=function(P,j){if(j!==void 0&&j.isCamera!==!0)return void wt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(A===!0)return;let Z=ve.enabled===!0&&ve.isPresenting===!0,st=T!==null&&(R===null||Z)&&T.begin(x,R);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),ve.enabled!==!0||ve.isPresenting!==!0||T!==null&&T.isCompositing()!==!1||(ve.cameraAutoUpdate===!0&&ve.updateCamera(j),j=ve.getCamera()),P.isScene===!0&&P.onBeforeRender(x,P,j,R),S=Ie.get(P,D.length),S.init(j),D.push(S),b.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),w.setFromProjectionMatrix(b,li,j.reversedDepth),z=this.localClippingEnabled,X=gt.init(this.clippingPlanes,z),M=se.get(P,E.length),M.init(),E.push(M),ve.enabled===!0&&ve.isPresenting===!0){let dt=x.xr.getDepthSensingMesh();dt!==null&&tl(dt,j,-1/0,x.sortObjects)}tl(P,j,0,x.sortObjects),M.finish(),x.sortObjects===!0&&M.sort(nt,ut),J=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,J&&jt.addToRenderList(M,P),this.info.render.frame++,X===!0&&gt.beginShadows();let $=S.state.shadowsArray;if(Ht.render($,P,j),X===!0&&gt.endShadows(),this.info.autoReset===!0&&this.info.reset(),(st&&T.hasRenderPass())===!1){let dt=M.opaque,ft=M.transmissive;if(S.setupLights(),j.isArrayCamera){let Mt=j.cameras;if(ft.length>0)for(let bt=0,Nt=Mt.length;bt<Nt;bt++)Bh(dt,ft,P,Mt[bt]);J&&jt.render(P);for(let bt=0,Nt=Mt.length;bt<Nt;bt++){let $t=Mt[bt];Oh(M,P,$t,$t.viewport)}}else ft.length>0&&Bh(dt,ft,P,j),J&&jt.render(P),Oh(M,P,j)}R!==null&&U===0&&(pt.updateMultisampleRenderTarget(R),pt.updateRenderTargetMipmap(R)),st&&T.end(x),P.isScene===!0&&P.onAfterRender(x,P,j),_e.resetDefaultState(),N=-1,O=null,D.pop(),D.length>0?(S=D[D.length-1],X===!0&&gt.setGlobalState(x.clippingPlanes,S.state.camera)):S=null,E.pop(),M=E.length>0?E[E.length-1]:null},this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(P,j,Z){let st=ot.get(P);st.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,st.__autoAllocateDepthBuffer===!1&&(st.__useRenderToTexture=!1),ot.get(P.texture).__webglTexture=j,ot.get(P.depthTexture).__webglTexture=st.__autoAllocateDepthBuffer?void 0:Z,st.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,j){let Z=ot.get(P);Z.__webglFramebuffer=j,Z.__useDefaultFramebuffer=j===void 0};let Ep=H.createFramebuffer();this.setRenderTarget=function(P,j=0,Z=0){R=P,L=j,U=Z;let st=null,$=!1,dt=!1;if(P){let ft=ot.get(P);if(ft.__useDefaultFramebuffer!==void 0)return it.bindFramebuffer(H.FRAMEBUFFER,ft.__webglFramebuffer),B.copy(P.viewport),G.copy(P.scissor),Q=P.scissorTest,it.viewport(B),it.scissor(G),it.setScissorTest(Q),void(N=-1);if(ft.__webglFramebuffer===void 0)pt.setupRenderTarget(P);else if(ft.__hasExternalTextures)pt.rebindTextures(P,ot.get(P.texture).__webglTexture,ot.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Nt=P.depthTexture;if(ft.__boundDepthTexture!==Nt){if(Nt!==null&&ot.has(Nt)&&(P.width!==Nt.image.width||P.height!==Nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");pt.setupDepthRenderbuffer(P)}}let Mt=P.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(dt=!0);let bt=ot.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(st=Array.isArray(bt[j])?bt[j][Z]:bt[j],$=!0):st=P.samples>0&&pt.useMultisampledRTT(P)===!1?ot.get(P).__webglMultisampledFramebuffer:Array.isArray(bt)?bt[Z]:bt,B.copy(P.viewport),G.copy(P.scissor),Q=P.scissorTest}else B.copy(St).multiplyScalar(et).floor(),G.copy(Bt).multiplyScalar(et).floor(),Q=C;if(Z!==0&&(st=Ep),it.bindFramebuffer(H.FRAMEBUFFER,st)&&it.drawBuffers(P,st),it.viewport(B),it.scissor(G),it.setScissorTest(Q),$){let ft=ot.get(P.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+j,ft.__webglTexture,Z)}else if(dt){let ft=j;for(let Mt=0;Mt<P.textures.length;Mt++){let bt=ot.get(P.textures[Mt]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Mt,bt.__webglTexture,Z,ft)}}else if(P!==null&&Z!==0){let ft=ot.get(P.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,ft.__webglTexture,Z)}N=-1},this.readRenderTargetPixels=function(P,j,Z,st,$,dt,ft,Mt=0){if(!P||!P.isWebGLRenderTarget)return void wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=ot.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&ft!==void 0&&(bt=bt[ft]),bt){it.bindFramebuffer(H.FRAMEBUFFER,bt);try{let Nt=P.textures[Mt],$t=Nt.format,te=Nt.type;if(P.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Mt),!at.textureFormatReadable($t))return void wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!at.textureTypeReadable(te))return void wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");j>=0&&j<=P.width-st&&Z>=0&&Z<=P.height-$&&H.readPixels(j,Z,st,$,ce.convert($t),ce.convert(te),dt)}finally{let Nt=R!==null?ot.get(R).__webglFramebuffer:null;it.bindFramebuffer(H.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(P,j,Z,st,$,dt,ft,Mt=0){if(!P||!P.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=ot.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&ft!==void 0&&(bt=bt[ft]),bt){if(j>=0&&j<=P.width-st&&Z>=0&&Z<=P.height-$){it.bindFramebuffer(H.FRAMEBUFFER,bt);let Nt=P.textures[Mt],$t=Nt.format,te=Nt.type;if(P.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Mt),!at.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!at.textureTypeReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Rt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Rt),H.bufferData(H.PIXEL_PACK_BUFFER,dt.byteLength,H.STREAM_READ),H.readPixels(j,Z,st,$,ce.convert($t),ce.convert(te),0);let ne=R!==null?ot.get(R).__webglFramebuffer:null;it.bindFramebuffer(H.FRAMEBUFFER,ne);let we=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await ad(H,we,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Rt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,dt),H.deleteBuffer(Rt),H.deleteSync(we),dt}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,j=null,Z=0){let st=Math.pow(2,-Z),$=Math.floor(P.image.width*st),dt=Math.floor(P.image.height*st),ft=j!==null?j.x:0,Mt=j!==null?j.y:0;pt.setTexture2D(P,0),H.copyTexSubImage2D(H.TEXTURE_2D,Z,0,0,ft,Mt,$,dt),it.unbindTexture()};let Tp=H.createFramebuffer(),wp=H.createFramebuffer();this.copyTextureToTexture=function(P,j,Z=null,st=null,$=0,dt=0){let ft,Mt,bt,Nt,$t,te,Rt,ne,we,Me=P.isCompressedTexture?P.mipmaps[dt]:P.image;if(Z!==null)ft=Z.max.x-Z.min.x,Mt=Z.max.y-Z.min.y,bt=Z.isBox3?Z.max.z-Z.min.z:1,Nt=Z.min.x,$t=Z.min.y,te=Z.isBox3?Z.min.z:0;else{let Ln=Math.pow(2,-$);ft=Math.floor(Me.width*Ln),Mt=Math.floor(Me.height*Ln),bt=P.isDataArrayTexture?Me.depth:P.isData3DTexture?Math.floor(Me.depth*Ln):1,Nt=0,$t=0,te=0}st!==null?(Rt=st.x,ne=st.y,we=st.z):(Rt=0,ne=0,we=0);let de=ce.convert(j.format),Kt=ce.convert(j.type),pe;j.isData3DTexture?(pt.setTexture3D(j,0),pe=H.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(pt.setTexture2DArray(j,0),pe=H.TEXTURE_2D_ARRAY):(pt.setTexture2D(j,0),pe=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,j.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,j.unpackAlignment);let Fe=H.getParameter(H.UNPACK_ROW_LENGTH),Ut=H.getParameter(H.UNPACK_IMAGE_HEIGHT),Ft=H.getParameter(H.UNPACK_SKIP_PIXELS),bn=H.getParameter(H.UNPACK_SKIP_ROWS),el=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,Me.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Me.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Nt),H.pixelStorei(H.UNPACK_SKIP_ROWS,$t),H.pixelStorei(H.UNPACK_SKIP_IMAGES,te);let aa=P.isDataArrayTexture||P.isData3DTexture,os=j.isDataArrayTexture||j.isData3DTexture;if(P.isDepthTexture){let Ln=ot.get(P),cr=ot.get(j),ti=ot.get(Ln.__renderTarget),nl=ot.get(cr.__renderTarget);it.bindFramebuffer(H.READ_FRAMEBUFFER,ti.__webglFramebuffer),it.bindFramebuffer(H.DRAW_FRAMEBUFFER,nl.__webglFramebuffer);for(let hr=0;hr<bt;hr++)aa&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ot.get(P).__webglTexture,$,te+hr),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ot.get(j).__webglTexture,dt,we+hr)),H.blitFramebuffer(Nt,$t,ft,Mt,Rt,ne,ft,Mt,H.DEPTH_BUFFER_BIT,H.NEAREST);it.bindFramebuffer(H.READ_FRAMEBUFFER,null),it.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if($!==0||P.isRenderTargetTexture||ot.has(P)){let Ln=ot.get(P),cr=ot.get(j);it.bindFramebuffer(H.READ_FRAMEBUFFER,Tp),it.bindFramebuffer(H.DRAW_FRAMEBUFFER,wp);for(let ti=0;ti<bt;ti++)aa?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ln.__webglTexture,$,te+ti):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ln.__webglTexture,$),os?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,cr.__webglTexture,dt,we+ti):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,cr.__webglTexture,dt),$!==0?H.blitFramebuffer(Nt,$t,ft,Mt,Rt,ne,ft,Mt,H.COLOR_BUFFER_BIT,H.NEAREST):os?H.copyTexSubImage3D(pe,dt,Rt,ne,we+ti,Nt,$t,ft,Mt):H.copyTexSubImage2D(pe,dt,Rt,ne,Nt,$t,ft,Mt);it.bindFramebuffer(H.READ_FRAMEBUFFER,null),it.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else os?P.isDataTexture||P.isData3DTexture?H.texSubImage3D(pe,dt,Rt,ne,we,ft,Mt,bt,de,Kt,Me.data):j.isCompressedArrayTexture?H.compressedTexSubImage3D(pe,dt,Rt,ne,we,ft,Mt,bt,de,Me.data):H.texSubImage3D(pe,dt,Rt,ne,we,ft,Mt,bt,de,Kt,Me):P.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,dt,Rt,ne,ft,Mt,de,Kt,Me.data):P.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,dt,Rt,ne,Me.width,Me.height,de,Me.data):H.texSubImage2D(H.TEXTURE_2D,dt,Rt,ne,ft,Mt,de,Kt,Me);H.pixelStorei(H.UNPACK_ROW_LENGTH,Fe),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ut),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Ft),H.pixelStorei(H.UNPACK_SKIP_ROWS,bn),H.pixelStorei(H.UNPACK_SKIP_IMAGES,el),dt===0&&j.generateMipmaps&&H.generateMipmap(pe),it.unbindTexture()},this.initRenderTarget=function(P){ot.get(P).__webglFramebuffer===void 0&&pt.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?pt.setTextureCube(P,0):P.isData3DTexture?pt.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?pt.setTexture2DArray(P,0):pt.setTexture2D(P,0),it.unbindTexture()},this.resetState=function(){L=0,U=0,R=null,it.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}};var Gd={type:"change"},gh={type:"start"},Hd={type:"end"},Ho=new kn,Vd=new gn,Jm=Math.cos(70*nr.DEG2RAD),Pe=new I,nn=2*Math.PI,oe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},fh=1e-6,Wo=class extends Xs{constructor(t,e=null){super(t,e),this.state=oe.NONE,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Pi.ROTATE,MIDDLE:Pi.DOLLY,RIGHT:Pi.PAN},this.touches={ONE:Ii.ROTATE,TWO:Ii.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new I,this._lastQuaternion=new Ke,this._lastTargetPosition=new I,this._quat=new Ke().setFromUnitVectors(t.up,new I(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Xr,this._sphericalDelta=new Xr,this._scale=1,this._panOffset=new I,this._rotateStart=new rt,this._rotateEnd=new rt,this._rotateDelta=new rt,this._panStart=new rt,this._panEnd=new rt,this._panDelta=new rt,this._dollyStart=new rt,this._dollyEnd=new rt,this._dollyDelta=new rt,this._dollyDirection=new I,this._mouse=new rt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=$m.bind(this),this._onPointerDown=Km.bind(this),this._onPointerUp=Qm.bind(this),this._onContextMenu=of.bind(this),this._onMouseWheel=nf.bind(this),this._onKeyDown=rf.bind(this),this._onTouchStart=sf.bind(this),this._onTouchMove=af.bind(this),this._onMouseDown=tf.bind(this),this._onMouseMove=ef.bind(this),this._interceptControlDown=lf.bind(this),this._interceptControlUp=cf.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Gd),this.update(),this.state=oe.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Pe.copy(e).sub(this.target),Pe.applyQuaternion(this._quat),this._spherical.setFromVector3(Pe),this.autoRotate&&this.state===oe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=nn:n>Math.PI&&(n-=nn),i<-Math.PI?i+=nn:i>Math.PI&&(i-=nn),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(Pe.setFromSpherical(this._spherical),Pe.applyQuaternion(this._quatInverse),e.copy(this.target).add(Pe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Pe.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){let o=new I(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;let c=new I(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Pe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Ho.origin.copy(this.object.position),Ho.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ho.direction))<Jm?this.object.lookAt(this.target):(Vd.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ho.intersectPlane(Vd,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>fh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>fh||this._lastTargetPosition.distanceToSquared(this.target)>fh?(this.dispatchEvent(Gd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?nn/60*this.autoRotateSpeed*t:nn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Pe.setFromMatrixColumn(e,0),Pe.multiplyScalar(-t),this._panOffset.add(Pe)}_panUp(t,e){this.screenSpacePanning===!0?Pe.setFromMatrixColumn(e,1):(Pe.setFromMatrixColumn(e,0),Pe.crossVectors(this.object.up,Pe)),Pe.multiplyScalar(t),this._panOffset.add(Pe)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;Pe.copy(i).sub(this.target);let s=Pe.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/n.clientHeight,this.object.matrix),this._panUp(2*e*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=t-n.left,s=e-n.top,a=n.width,o=n.height;this._mouse.x=i/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(nn*this._rotateDelta.x/e.clientHeight),this._rotateUp(nn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panStart.set(n,i)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,s=Math.sqrt(n*n+i*i);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),s=.5*(t.pageY+n.y);this._rotateEnd.set(i,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(nn*this._rotateDelta.x/e.clientHeight),this._rotateUp(nn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,s=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new rt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Km(r){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(r.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(r)&&(this._addPointer(r),r.pointerType==="touch"?this._onTouchStart(r):this._onMouseDown(r),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function $m(r){this.enabled!==!1&&(r.pointerType==="touch"?this._onTouchMove(r):this._onMouseMove(r))}function Qm(r){switch(this._removePointer(r),this._pointers.length){case 0:this.domElement.releasePointerCapture(r.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Hd),this.state=oe.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function tf(r){let t;switch(r.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Pi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(r),this.state=oe.DOLLY;break;case Pi.ROTATE:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=oe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=oe.ROTATE}break;case Pi.PAN:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=oe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=oe.PAN}break;default:this.state=oe.NONE}this.state!==oe.NONE&&this.dispatchEvent(gh)}function ef(r){switch(this.state){case oe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(r);break;case oe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(r);break;case oe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(r);break}}function nf(r){this.enabled===!1||this.enableZoom===!1||this.state!==oe.NONE||(r.preventDefault(),this.dispatchEvent(gh),this._handleMouseWheel(this._customWheelEvent(r)),this.dispatchEvent(Hd))}function rf(r){this.enabled!==!1&&this._handleKeyDown(r)}function sf(r){switch(this._trackPointer(r),this._pointers.length){case 1:switch(this.touches.ONE){case Ii.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(r),this.state=oe.TOUCH_ROTATE;break;case Ii.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(r),this.state=oe.TOUCH_PAN;break;default:this.state=oe.NONE}break;case 2:switch(this.touches.TWO){case Ii.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(r),this.state=oe.TOUCH_DOLLY_PAN;break;case Ii.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(r),this.state=oe.TOUCH_DOLLY_ROTATE;break;default:this.state=oe.NONE}break;default:this.state=oe.NONE}this.state!==oe.NONE&&this.dispatchEvent(gh)}function af(r){switch(this._trackPointer(r),this.state){case oe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(r),this.update();break;case oe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(r),this.update();break;case oe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(r),this.update();break;case oe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(r),this.update();break;default:this.state=oe.NONE}}function of(r){this.enabled!==!1&&r.preventDefault()}function lf(r){r.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function cf(r){r.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Xo=class extends ji{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Rn;t.deleteAttribute("uv");let e=new Vn({side:We}),n=new Vn,i=new Hs(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let s=new ae(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let a=new Cs(t,n,6),o=new Ne;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new ae(t,rs(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new ae(t,rs(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new ae(t,rs(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new ae(t,rs(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let p=new ae(t,rs(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);let d=new ae(t,rs(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function rs(r){return new ks({color:0,emissive:16777215,emissiveIntensity:r})}function Wd(r,t){let e=new Xo,n=new es(t),i=n.fromScene(e,.04);r.environment=i.texture,r.environmentIntensity=.5,e.dispose(),n.dispose();let s=new Vs(14216447,10389608,1.38),a=new Ki(16773332,2.35);a.position.set(-10,16,12),a.castShadow=!0,a.shadow.mapSize.set(2048,2048),a.shadow.normalBias=.008,a.shadow.bias=-18e-5,a.shadow.radius=3,a.shadow.blurSamples=8;let o=new Ki(16771021,.36);o.position.set(6,3.2,8);let l=new Ki(16774110,.68);l.position.set(11,8,-12),r.add(s,a,a.target,o,l);function c(h){h?(r.environmentIntensity=.36,s.color.setHex(16758136),s.groundColor.setHex(5061436),s.intensity=1.18,a.color.setHex(16749639),a.intensity=2.48,a.position.set(-14,7.2,11),o.color.setHex(16757102),o.intensity=.32,l.color.setHex(16746043),l.intensity=.92):(r.environmentIntensity=.5,s.color.setHex(14216447),s.groundColor.setHex(10389608),s.intensity=1.38,a.color.setHex(16773332),a.intensity=2.35,a.position.set(-10,16,12),o.color.setHex(16771021),o.intensity=.36,l.color.setHex(16774110),l.intensity=.68)}return{key:a,fill:s,bounce:o,rim:l,setMood:c,dispose(){r.environment=null,i.dispose(),a.dispose(),o.dispose(),l.dispose(),r.remove(s,a,a.target,o,l)}}}var hf={"grandma-house":[24,17],"stone-gate":[16,15],"village-pump":[22,18],"general-store":[24,16],barbershop:[22,16],"rice-mill":[-26,18],"market-stall":[24,18],"market-arch":[18,13]};function Xd(r){let[t,e]=(hf[r]||[22,16]).map(nr.degToRad);return new I(Math.sin(t)*Math.cos(e),Math.sin(e),Math.cos(t)*Math.cos(e))}function jd(r){r.updateMatrixWorld(!0);let t=new Ae,e=new I,n=[];r.traverseVisible(f=>{if(!f.isMesh||f.material.transparent&&f.material.opacity<.4)return;let _=f.geometry.attributes.position,y=new Float32Array(_.count*3);for(let M=0;M<_.count;M++)e.fromBufferAttribute(_,M).applyMatrix4(f.matrixWorld),t.expandByPoint(e),e.toArray(y,M*3);n.push([y,f.geometry.index?.array])});let i=t.getSize(new I),s=t.getCenter(new I),a=Math.max(i.x,i.z,i.y*.48)*1.48,o=192,l=new Float32Array(o*o).fill(1/0);for(let[f,_]of n){let y=_?.length??f.length/3;for(let M=0;M<y;M+=3){let S=[0,1,2].map(B=>{let G=3*(_?_[M+B]:M+B);return[(f[G]-s.x)/a*o+o/2,(f[G+2]-s.z)/a*o+o/2,f[G+1]-t.min.y]}),[[E,D,T],[x,A,L],[U,R,N]]=S,O=(A-R)*(E-U)+(U-x)*(D-R);if(!(Math.abs(O)<1e-6))for(let B=Math.max(0,Math.floor(Math.min(D,A,R)));B<=Math.min(o-1,Math.ceil(Math.max(D,A,R)));B++)for(let G=Math.max(0,Math.floor(Math.min(E,x,U)));G<=Math.min(o-1,Math.ceil(Math.max(E,x,U)));G++){let Q=((A-R)*(G+.5-U)+(U-x)*(B+.5-R))/O,Y=((R-D)*(G+.5-U)+(E-U)*(B+.5-R))/O;if(Q<0||Y<0||Q+Y>1)continue;let tt=B*o+G;l[tt]=Math.min(l[tt],T*Q+L*Y+N*(1-Q-Y))}}}let c=()=>{let f=document.createElement("canvas");return f.width=f.height=o,f},h=c(),u=c(),p=h.getContext("2d"),d=u.getContext("2d");for(let[f,_,y]of[[.035,.33,1.65],[.15,.24,4.2],[.4,.15,7.3],[1,.08,10.5]]){let M=p.createImageData(o,o);for(let S=0;S<l.length;S++){let E=Math.max(0,1-l[S]/(a*f));M.data[S*4+3]=255*_*E}p.putImageData(M,0,0),d.filter="blur("+y+"px)",d.drawImage(h,0,0)}let g=new hi(u),m=new qi({map:g,transparent:!0,depthWrite:!1,toneMapped:!1}),v=new ae(new Gn(a,a),m);return v.rotation.x=-Math.PI/2,v.position.set(s.x,t.min.y-4e-4,s.z),{mesh:v,dispose(){v.removeFromParent(),v.geometry.dispose(),m.dispose(),g.dispose()}}}var Qv=2*Math.PI;function qd(r,t){let e=r.width,n=r.height,i=document.createElement("canvas");i.width=e,i.height=n;let s=i.getContext("2d"),a=r.getContext("2d").getImageData(0,0,e,n).data,o=s.createImageData(e,n),l=o.data,c=(h,u)=>a[4*((u%n+n)%n*e+(h%e+e)%e)]/255;for(let h=0;h<n;h++)for(let u=0;u<e;u++){let p=c(u-1,h-1),d=c(u,h-1),g=c(u+1,h-1),m=c(u-1,h),v=c(u+1,h),f=c(u-1,h+1),_=c(u,h+1),y=c(u+1,h+1),M=g+2*v+y-(p+2*m+f),S=f+2*_+y-(p+2*d+g),E=-M*t,D=S*t,T=1,x=1/Math.hypot(E,D,T),A=4*(h*e+u);l[A]=Math.round((E*x*.5+.5)*255),l[A+1]=Math.round((D*x*.5+.5)*255),l[A+2]=Math.round((T*x*.5+.5)*255),l[A+3]=255}return s.putImageData(o,0,0),i}var be=Math.PI*2,di=r=>Math.max(0,Math.min(1,r)),jo=r=>(r=di(r),r*r*(3-2*r));var Ot=(r,t,e)=>Math.sin(Math.PI*di((r-t)/(e-t))),qt=(r,t)=>Math.sin(be*t*r),_h=r=>new I(...r),Ue={beige:"#D8C9A8",olive:"#8A8F5A",wood:"#8B5E3C",galv:"#9AA0A3",stone:"#9C907B",rust:"#9A6342",soil:"#B6A083",cream:"#EFE7D2",darkWood:"#5A3E2A"},Et=(r,t={})=>new Vn({color:r,roughness:.84,flatShading:!0,...t});function Pt(r,t,e=0,n=0,i=0){let s=new Ve;return s.name=t,s.position.set(e,n,i),r.add(s),s}function qn(r,t,e,n=0,i=0,s=0){let a=typeof e=="object"?e:Et(e),o=new ae(t,a);return o.position.set(n,i,s),o.castShadow=!0,o.receiveShadow=!0,o.name=r.name+"-surface-"+(r.children.length+1),r.add(o),o}var k=(r,t,e,n,i,s=0,a=0,o=0)=>qn(r,new Rn(t,e,n),i,s,a,o),xt=(r,t,e,n,i,s=0,a=0,o=0,l=10)=>qn(r,new Yi(t,e,n,l),i,s,a,o),Ee=(r,t,e,n,i=0,s=0,a=0,o=8)=>qn(r,new Lr(t,e,o),n,i,s,a);function Lt(r,t,e,n,i,s=0,a=0,o=0,l=10,c=5){let h=qn(r,new zr(1,l,c),i,s,a,o);return h.scale.set(t/2,e/2,n/2),h}function vt(r,t,e,n,i,s=6,a=n){let o=_h(t),l=_h(e),c=l.clone().sub(o),h=o.clone().lerp(l,.5),u=xt(r,a,n,c.length(),i,h.x,h.y,h.z,s);return c.lengthSq()>1e-8&&u.quaternion.setFromUnitVectors(new I(0,1,0),c.normalize()),u}function Mn(r,t,e,n,i=14,s=5){return qn(r,new Gr(new Ur(t.map(_h)),i,e,s,!1),n)}var Qe=(r,t,e,n=14,i=0,s=0,a=0)=>qn(r,new Br(t.map(o=>new rt(...o)),n),e,i,s,a),qo=(r,t,e,n,i=0,s=0,a=0,o=16,l=5)=>qn(r,new kr(t,e,l,o),n,i,s,a);function Yo(r,t,e,n,i,s=0,a=0,o=0){let l=new Zi;l.moveTo(-t/2,0),l.lineTo(t/2,0),l.lineTo(0,e),l.closePath();let c=new Or(l,{depth:n,bevelEnabled:!1,steps:1});return c.translate(0,0,-n/2),qn(r,c,i,s,a,o)}function Yn(r,t,e,n,i,s,a=0,o=0,l=0){let c=Math.max(4,i*2),h=Math.max(.016,n*.65),u=n*.5,p=[],d=[],g=[],m=M=>M%2===0?h:-h;for(let M=0;M<2;M++){let S=M===0?u:-u;for(let E=0;E<=1;E++){let D=(E===0?-.5:.5)*e;for(let T=0;T<=c;T++){let x=T/c,A=(-.5+x)*t;p.push(A,m(T)+S,D),d.push(x,E)}}}let v=c+1,f=0,_=v*2;for(let M=0;M<c;M++){let S=f+M,E=f+M+1,D=f+v+M,T=f+v+M+1;g.push(S,D,T,S,T,E);let x=_+M,A=_+M+1,L=_+v+M,U=_+v+M+1;g.push(x,U,L,x,A,U),g.push(S,E,A,S,A,x),g.push(D,U,T,D,L,U)}g.push(f,_,_+v,f,_+v,f+v),g.push(f+c,f+v+c,_+v+c,f+c,_+v+c,_+c);let y=new le;return y.setAttribute("position",new Tt(p,3)),y.setAttribute("uv",new Tt(d,2)),y.setIndex(g),y.computeVertexNormals(),qn(r,y,s,a,o,l)}function yh(r,t,e,n=.08,i=10,s=8,a,o=0,l=0,c=0){let h=[],u=[],p=[];for(let m=0;m<=s;m++){let v=m/s,f=(v-.5)*e;for(let _=0;_<=i;_++){let y=_/i,M=(y-.5)*t,S=Math.sin(y*Math.PI)*Math.sin(v*Math.PI),E=.01*Math.sin(y*Math.PI*5)*Math.sin(v*Math.PI),D=-n*S+E;h.push(M,D,f),u.push(y,v)}}let d=i+1;for(let m=0;m<s;m++)for(let v=0;v<i;v++){let f=m*d+v,_=f+1,y=f+d,M=y+1;p.push(f,y,M,f,M,_)}let g=new le;return g.setAttribute("position",new Tt(h,3)),g.setAttribute("uv",new Tt(u,2)),g.setIndex(p),g.computeVertexNormals(),qn(r,g,a,o,l,c)}function je(){return null}function $e(r,t=256,e={}){let n=document.createElement("canvas");n.width=n.height=t,r(n.getContext("2d"),t);let i=new hi(n);return i.colorSpace=e.linear?Dn:Le,e.repeat&&(i.wrapS=i.wrapT=Ei,i.repeat.set(e.repeat[0],e.repeat[1])),i.anisotropy=e.anisotropy??4,i.needsUpdate=!0,i}var Jt=r=>{let t=Math.max(0,Math.min(255,Math.round(r*255)));return`rgb(${t},${t},${t})`};function Li(r,t,e,n,i={}){let s=i.repeat?{repeat:i.repeat}:{},a=$e(t,r,s),o=$e(e,r,{...s,linear:!0}),l=$e(n,r,{...s,linear:!0}),c=qd(l.image,i.normalStrength??1.5),h=new hi(c);h.colorSpace=Dn,i.repeat&&(h.wrapS=h.wrapT=Ei,h.repeat.set(i.repeat[0],i.repeat[1])),h.anisotropy=8,h.needsUpdate=!0;let u=i.normalScale??.65;return new Vn({color:i.tint??"#ffffff",map:a,roughnessMap:o,bumpMap:l,bumpScale:i.bumpScale??.018,normalMap:h,normalScale:new rt(u,u),roughness:1,metalness:i.metalness??0,flatShading:i.flatShading??!0,...i.props||{}})}function Ni(r="#DED0B2",t="#B5A37D",e={}){return Li(256,(n,i)=>{n.fillStyle=r,n.fillRect(0,0,i,i);for(let a=0;a<48;a++)n.fillStyle=a%3===0?"#EFE5CC":t,n.globalAlpha=.08+a%5*.03,n.beginPath(),n.arc(a*53%i,a*89%i,12+a%7*8,0,be),n.fill();n.globalAlpha=.14,n.fillStyle=t;for(let a=0;a<14;a++){let o=(a*23+7)%i;n.fillRect(o,0,2+a%3,24+a%5*14)}n.globalAlpha=.28,n.strokeStyle="#8F7E5F",n.lineWidth=1.4;for(let a=0;a<4;a++){let o=36+a*54,l=48+a%2*72;n.beginPath(),n.moveTo(o,l),n.lineTo(o+12,l+20),n.lineTo(o+4,l+44),n.stroke()}n.globalAlpha=1;let s=n.createLinearGradient(0,i*.72,0,i);s.addColorStop(0,"rgba(95, 82, 62, 0)"),s.addColorStop(1,"rgba(95, 82, 62, 0.34)"),n.fillStyle=s,n.fillRect(0,i*.72,i,i*.28)},(n,i)=>{n.fillStyle=Jt(.9),n.fillRect(0,0,i,i);for(let s=0;s<42;s++)n.fillStyle=Jt(.84+s%4*.03),n.beginPath(),n.arc(s*47%i,s*71%i,14+s%5*6,0,be),n.fill();n.fillStyle=Jt(.96),n.fillRect(0,i*.84,i,i*.16)},(n,i)=>{n.fillStyle=Jt(.5),n.fillRect(0,0,i,i);for(let s=0;s<180;s++)n.fillStyle=Jt(s%2===0?.62:.38),n.fillRect(s*37%i,s*59%i,3+s%4,2+s%3);n.strokeStyle=Jt(.18),n.lineWidth=2;for(let s=0;s<4;s++){let a=36+s*54,o=48+s%2*72;n.beginPath(),n.moveTo(a,o),n.lineTo(a+12,o+20),n.lineTo(a+4,o+44),n.stroke()}},{bumpScale:.018,...e})}function Te(r="#8B5E3C",t="#5C3A21",e={}){let n=e.planks??6;return Li(256,(i,s)=>{let a=s/n;for(let o=0;o<n;o++)i.fillStyle=r,i.fillRect(0,o*a,s,a),i.fillStyle=o%2===0?"rgba(255,240,210,0.06)":"rgba(40,22,10,0.08)",i.fillRect(0,o*a,s,a);i.strokeStyle=t;for(let o=0;o<34;o++){i.globalAlpha=.18+o%4*.06,i.lineWidth=1.5+o%3;let l=o/34*s;i.beginPath(),i.moveTo(0,l),i.bezierCurveTo(s*.33,l+Math.sin(o)*7,s*.66,l-Math.cos(o)*7,s,l),i.stroke()}i.globalAlpha=1;for(let o=0;o<n;o++)i.fillStyle="rgba(38,22,12,0.45)",i.fillRect(0,o*a,s,2.5),i.fillStyle="rgba(235,210,175,0.14)",i.fillRect(0,o*a+2.5,s,2)},(i,s)=>{i.fillStyle=Jt(.78),i.fillRect(0,0,s,s);let a=s/n;for(let o=0;o<28;o++){i.strokeStyle=Jt(.68+o%3*.07),i.lineWidth=2;let l=o/28*s;i.beginPath(),i.moveTo(0,l),i.lineTo(s,l),i.stroke()}for(let o=0;o<n;o++)i.fillStyle=Jt(.94),i.fillRect(0,o*a,s,3)},(i,s)=>{i.fillStyle=Jt(.54),i.fillRect(0,0,s,s);let a=s/n;for(let o=0;o<34;o++){i.strokeStyle=Jt(o%2?.64:.44),i.lineWidth=1.5;let l=o/34*s;i.beginPath(),i.moveTo(0,l),i.bezierCurveTo(s*.35,l+Math.sin(o)*6,s*.7,l-Math.cos(o)*6,s,l),i.stroke()}for(let o=0;o<n;o++)i.fillStyle=Jt(.18),i.fillRect(0,o*a,s,3)},{bumpScale:.02,...e})}function Yd(r="#2E6896",t="#8C5435",e={}){return Li(256,(n,i)=>{let s=n.createLinearGradient(0,0,0,i);s.addColorStop(0,r),s.addColorStop(.5,r),s.addColorStop(1,"#234F73"),n.fillStyle=s,n.fillRect(0,0,i,i);for(let a=0;a<22;a++)n.fillStyle="rgba(220, 232, 240, 0.08)",n.beginPath(),n.arc(a*61%i,a*43%(i*.7),10+a%5*6,0,be),n.fill();for(let a=0;a<10;a++){let o=(a*29+11)%i;n.fillStyle=t,n.globalAlpha=.28+a%3*.12,n.fillRect(o,i*.55+a%4*14,5+a%4*3,28+a%3*16)}n.globalAlpha=.25,n.fillStyle="#5D6641",n.fillRect(0,i*.88,i,i*.12)},(n,i)=>{n.fillStyle=Jt(.72),n.fillRect(0,0,i,i);for(let s=0;s<10;s++)n.fillStyle=Jt(.95),n.fillRect((s*29+11)%i,i*.55+s%4*14,7,36);n.fillStyle=Jt(.55);for(let s=0;s<14;s++)n.fillRect(s*41%i,s*23%i,10,4)},(n,i)=>{n.fillStyle=Jt(.5),n.fillRect(0,0,i,i);for(let s=0;s<120;s++)n.fillStyle=Jt(s%2?.62:.36),n.fillRect(s*31%i,s*47%i,3,6)},{bumpScale:.016,metalness:.12,...e})}function Zd(r="#965840",t="#BFB39B",e={}){return Li(256,(n,i)=>{n.fillStyle=t,n.fillRect(0,0,i,i);let s=8,a=4,o=i/s,l=i/a;for(let h=0;h<s;h++){let u=h%2*(l*.5);for(let p=-1;p<=a;p++)n.fillStyle=(h+p)%3===0?"#7E4531":(h*3+p)%4===0?"#A56348":r,n.fillRect(p*l+u+3,h*o+3,l-6,o-6)}let c=n.createLinearGradient(0,0,0,i*.32);c.addColorStop(0,"rgba(35,30,26,0.34)"),c.addColorStop(1,"rgba(35,30,26,0)"),n.fillStyle=c,n.fillRect(0,0,i,i*.32)},(n,i)=>{n.fillStyle=Jt(.95),n.fillRect(0,0,i,i);let s=8,a=4,o=i/s,l=i/a;for(let c=0;c<s;c++){let h=c%2*(l*.5);for(let u=-1;u<=a;u++)n.fillStyle=Jt(.8+(c+u)%3*.04),n.fillRect(u*l+h+3,c*o+3,l-6,o-6)}},(n,i)=>{n.fillStyle=Jt(.22),n.fillRect(0,0,i,i);let s=8,a=4,o=i/s,l=i/a;for(let c=0;c<s;c++){let h=c%2*(l*.5);for(let u=-1;u<=a;u++)n.fillStyle=Jt(.76),n.fillRect(u*l+h+3,c*o+3,l-6,o-6)}},{bumpScale:.025,...e})}function Jd(r="#DFD7C4",t="#9D9584",e=8,n=6,i={}){return Li(256,(s,a)=>{s.fillStyle=t,s.fillRect(0,0,a,a);let o=a/e,l=a/n;for(let h=0;h<n;h++)for(let u=0;u<e;u++)s.fillStyle=(u+h)%3===0?"#D4CCB7":(u*2+h)%5===0?"#EAE3D2":r,s.fillRect(u*o+2.5,h*l+2.5,o-5,l-5);let c=s.createLinearGradient(0,a*.72,0,a);c.addColorStop(0,"rgba(70,62,48,0)"),c.addColorStop(1,"rgba(70,62,48,0.22)"),s.fillStyle=c,s.fillRect(0,a*.72,a,a*.28)},(s,a)=>{s.fillStyle=Jt(.92),s.fillRect(0,0,a,a);let o=a/e,l=a/n;for(let c=0;c<n;c++)for(let h=0;h<e;h++)s.fillStyle=Jt(.34+(h+c)%3*.04),s.fillRect(h*o+2.5,c*l+2.5,o-5,l-5)},(s,a)=>{s.fillStyle=Jt(.2),s.fillRect(0,0,a,a);let o=a/e,l=a/n;for(let c=0;c<n;c++)for(let h=0;h<e;h++)s.fillStyle=Jt(.75),s.fillRect(h*o+2.5,c*l+2.5,o-5,l-5)},{bumpScale:.018,...i})}function Kd(r="#B29F81",t="#877D6C",e={}){return Li(256,(n,i)=>{n.fillStyle=r,n.fillRect(0,0,i,i);for(let s=0;s<36;s++)n.fillStyle=s%3===0?"#797062":s%2===0?t:"#9B917E",n.beginPath(),n.ellipse(s*67%i,s*43%i,14+s%5*4,10+s%4*3,s%5*.3,0,be),n.fill();n.fillStyle="rgba(84, 96, 52, 0.26)",n.fillRect(0,i*.82,i,i*.18)},(n,i)=>{n.fillStyle=Jt(.93),n.fillRect(0,0,i,i);for(let s=0;s<36;s++)n.fillStyle=Jt(.84+s%3*.04),n.beginPath(),n.arc(s*67%i,s*43%i,12,0,be),n.fill()},(n,i)=>{n.fillStyle=Jt(.35),n.fillRect(0,0,i,i);for(let s=0;s<36;s++)n.fillStyle=Jt(.72),n.beginPath(),n.ellipse(s*67%i,s*43%i,13+s%5*3,9+s%4*3,0,0,be),n.fill()},{bumpScale:.024,...e})}function $d(r="#2B857D",t={}){return Li(256,(e,n)=>{e.fillStyle=r,e.fillRect(0,0,n,n),e.strokeStyle="rgba(255,255,255,0.08)",e.lineWidth=1;for(let s=0;s<n;s+=8)e.beginPath(),e.moveTo(s,0),e.lineTo(s,n),e.stroke(),e.beginPath(),e.moveTo(0,s),e.lineTo(n,s),e.stroke();e.strokeStyle="rgba(18, 52, 48, 0.18)",e.lineWidth=3;for(let s=0;s<5;s++)e.beginPath(),e.moveTo(0,30+s*48),e.lineTo(n,45+s*46),e.stroke();let i=e.createLinearGradient(0,n*.78,0,n);i.addColorStop(0,"rgba(92, 82, 64, 0)"),i.addColorStop(1,"rgba(92, 82, 64, 0.28)"),e.fillStyle=i,e.fillRect(0,n*.78,n,n*.22)},(e,n)=>{e.fillStyle=Jt(.68),e.fillRect(0,0,n,n),e.fillStyle=Jt(.88),e.fillRect(0,n*.84,n,n*.16)},(e,n)=>{e.fillStyle=Jt(.5),e.fillRect(0,0,n,n),e.strokeStyle=Jt(.62),e.lineWidth=1;for(let i=0;i<n;i+=8)e.beginPath(),e.moveTo(i,0),e.lineTo(i,n),e.stroke(),e.beginPath(),e.moveTo(0,i),e.lineTo(n,i),e.stroke()},{bumpScale:.012,props:{side:Be},...t})}function ze(r="#969C9F",t={}){return Li(256,(e,n)=>{e.fillStyle=r,e.fillRect(0,0,n,n);for(let i=0;i<70;i++)e.fillStyle=i%2===0?"rgba(235,240,244,0.09)":"rgba(65,70,74,0.08)",e.fillRect(i*37%n,i*53%n,10+i%5*3,10+i%4*3);for(let i=0;i<8;i++)e.fillStyle="rgba(146, 86, 48, 0.32)",e.fillRect((i*34+9)%n,i*41%n,4+i%3,26+i%4*14)},(e,n)=>{e.fillStyle=Jt(.48),e.fillRect(0,0,n,n);for(let i=0;i<8;i++)e.fillStyle=Jt(.86),e.fillRect((i*34+9)%n,i*41%n,6,30)},(e,n)=>{e.fillStyle=Jt(.5),e.fillRect(0,0,n,n);for(let i=0;i<60;i++)e.fillStyle=Jt(i%2?.58:.42),e.fillRect(i*37%n,i*53%n,8,8)},{bumpScale:.012,metalness:t.metalness??.34,...t})}function Qd(r="#D45D2A",t="#EFE7D2",e=8){return $e((n,i)=>{let s=i/e;for(let a=0;a<e;a++)n.fillStyle=a%2===0?r:t,n.fillRect(a*s,0,s+1,i);n.fillStyle="rgba(65, 45, 25, 0.16)",n.fillRect(0,i*.78,i,i*.22)})}function tp(){return $e((r,t)=>{r.fillStyle="#EFE7D2",r.fillRect(0,0,t,t);let e=[["#CC3333",0],["#2E5E99",.34],["#CC3333",.68],["#2E5E99",1.02]];for(let[n,i]of e){r.fillStyle=n;let s=i*t;r.beginPath(),r.moveTo(s-t*.25,0),r.lineTo(s-t*.08,0),r.lineTo(s+t*.38,t),r.lineTo(s+t*.21,t),r.closePath(),r.fill()}})}function uf(r,t={}){let{bg:e="#EFE7D2",fg:n="#2B241D",border:i="#5A3E2A",vertical:s=!1,sub:a=""}=t;return $e((o,l)=>{o.fillStyle=e,o.fillRect(0,0,l,l),o.fillStyle="rgba(130, 100, 65, 0.08)",o.fillRect(0,0,l,l*.16),o.fillRect(0,l*.84,l,l*.16),o.fillStyle="rgba(60, 42, 26, 0.06)";for(let c=44;c<l;c+=52)o.fillRect(0,c,l,2);for(let[c,h]of[[18,18],[l-18,18],[18,l-18],[l-18,l-18]]){let u=o.createRadialGradient(c,h,2,c,h,24);u.addColorStop(0,"rgba(130, 68, 32, 0.35)"),u.addColorStop(1,"rgba(130, 68, 32, 0)"),o.fillStyle=u,o.beginPath(),o.arc(c,h,24,0,be),o.fill()}if(o.strokeStyle=i,o.lineWidth=11,o.strokeRect(10,10,l-20,l-20),o.lineWidth=3,o.strokeRect(22,22,l-44,l-44),o.textAlign="center",o.textBaseline="middle",s){let c=[...r],h=(l-64)/Math.max(1,c.length),u=Math.min(82,Math.floor(h*.85));o.font=`900 ${u}px "AppleMyungjo","Batang","Apple SD Gothic Neo",sans-serif`,c.forEach((p,d)=>{o.fillStyle="rgba(0,0,0,0.22)",o.fillText(p,l*.5+2,38+h*(d+.5),l-60),o.fillStyle=n,o.fillText(p,l*.5,36+h*(d+.5),l-60)})}else{o.save(),o.scale(1,a?1.35:1.72);let c=[...r].length,h=c<=3?68:c===4?54:44;o.font=`900 ${h}px "AppleMyungjo","Batang","Apple SD Gothic Neo",sans-serif`,o.fillStyle="rgba(0,0,0,0.22)",o.fillText(r,l*.5+2,(a?l*.31:l*.295)+2,l-56),o.fillStyle=n,o.fillText(r,l*.5,a?l*.31:l*.295,l-56),o.restore(),a&&(o.fillStyle=n,o.font='700 22px "Apple SD Gothic Neo",sans-serif',o.fillText(a,l*.5,l*.78,l-60))}})}function xe(r,t,e,n,i,s={},a=0,o=0,l=0){let c=Pt(r,"sign-"+t,a,o,l),h=s.frame??Ue.darkWood;k(c,e,n,i,h,0,0,0);let u=.036,p=i*.5+.008;k(c,e+.02,u,.026,h,0,n/2-u/2,p),k(c,e+.02,u,.026,h,0,-n/2+u/2,p),k(c,u,n,.026,h,-e/2+u/2,0,p),k(c,u,n,.026,h,e/2-u/2,0,p);let d=Et("#ffffff",{map:uf(t,s),roughness:.72});k(c,e-.05,n-.05,.008,d,0,0,i*.5+.003);for(let g of[-1,1])for(let m of[-1,1])Lt(c,.026,.026,.022,Ue.rust,g*(e*.44),m*(n*.41),i*.5+.01,6,3);return c}function ep(r,t,e,n,i,s,a,o=0,l=0,c=0){let h=Pt(r,"win",o,l,c),u=Et("#4c6068",{roughness:.24,metalness:.12});a?.(u,"#ffbe62",.92,"#2b3338",.06),k(h,t-.05,e-.05,.02,u,0,0,-.014);let p=.05;k(h,t,p,.075,s,0,e/2-p/2,.012),k(h,t,p,.075,s,0,-e/2+p/2,.012),k(h,p,e,.075,s,-t/2+p/2,0,.012),k(h,p,e,.075,s,t/2-p/2,0,.012);for(let d=1;d<n;d++){let g=-t/2+t*d/n;k(h,.024,e-p,.04,s,g,0,.008)}for(let d=1;d<i;d++){let g=-e/2+e*d/i;k(h,t-p,.024,.04,s,0,g,.008)}return k(h,t+.1,.055,.13,s,0,-e/2-.018,.04),h}function ye(r,t=0,e=0,n=0,i=1){let s=Pt(r,"tuft",t,e,n);return[[-.04,.13,.02,"#7E8552"],[.03,.16,-.02,"#8A8F5A"],[.01,.11,.04,"#6F7748"],[-.02,.1,-.03,"#919560"]].forEach(([o,l,c,h])=>{vt(s,[0,0,0],[o*i,l*i,c*i],.016*i,h,4,.002)}),s}function yt(r,t=.08){let e=r.geometry,n=e.attributes.position,i=[];for(let s=0;s<n.count;s++){let a=1-t*(.5+.5*Math.sin(n.getX(s)*163+n.getY(s)*91+n.getZ(s)*67));i.push(a,a,a)}return e.setAttribute("color",new Tt(i,3)),Array.isArray(r.material)?r.material=r.material.map(s=>{let a=s.clone();return a.vertexColors=!0,a}):(r.material=r.material.clone(),r.material.vertexColors=!0),r}var vh=new WeakMap;function np(r,t=60){let e=vh.get(r);if(!e||!Number.isInteger(t)||t<1)throw new RangeError("Expected a live building API and positive integer steps");return e(t)}function qe(r,t={}){let e=new Ve;e.name=r;let n=Pt(e,"motion"),i={},s=[];function a(c,h=n,u=0,p=0,d=0){return i[c]=Pt(h,c,u,p,d)}function o(c,h="#ffbe66",u=.85,p="#000000",d=0){let g=new Dt(p),m=new Dt(h);return c.emissive.copy(g),c.emissiveIntensity=d,s.push({material:c,dayColor:g,dayIntensity:d,duskColor:m,duskIntensity:u}),c}function l(c,h){let u=[],p=new Set,d=new Set,g=new Set,m=0;n.traverse(x=>{if(x.isGroup&&u.push([x,x.position.clone(),x.quaternion.clone(),x.scale.clone()]),!!x.isMesh){p.add(x.geometry),m+=(x.geometry.index?.count??x.geometry.attributes.position.count)/3;for(let A of[].concat(x.material)){d.add(A);for(let L of Object.values(A))L?.isTexture&&g.add(L)}}});let v=0,f=null,_=null,y=!1,M=0;function S(x,A,L){for(let[U,R,N,O]of u)U.position.copy(R),U.quaternion.copy(N),U.scale.copy(O);h(x,A,L),n.position.y+=M}let E={root:e,parts:i,triangles:Math.round(m),idleEnabled:t.idle!==!1,update(x){y||!Number.isFinite(x)||x<0||(E.idleEnabled&&(v+=x),f!==null&&(f+=x,f>=c&&(f=null,_?.(),_=null)),S(E.idleEnabled?v:0,f===null?0:f/c,f!==null))},playGag(){if(y)return Promise.resolve();_?.(),f=0;let x=new Promise(A=>{_=A});return E.update(0),x},stopGag(){y||(f=null,_?.(),_=null,E.update(0))},dispose(){vh.delete(E),y=!0,_?.(),_=null,e.removeFromParent();for(let x of[...p,...d,...g])x.dispose()}};e.userData.sculptRuntime={parts:Object.keys(i),front:"+Z",metersPerUnit:1,category:"building"},e.userData.nightLights=s,E.update(0),e.updateMatrixWorld(!0);let D=new I,T=1/0;return e.traverseVisible(x=>{if(!x.isMesh||x.material.depthWrite===!1||x.material.transparent&&x.material.opacity<.4)return;let A=x.geometry.attributes.position;for(let L=0;L<A.count;L++)T=Math.min(T,D.fromBufferAttribute(A,L).applyMatrix4(x.matrixWorld).y)}),M=Number.isFinite(T)&&T<0?-T:0,vh.set(E,x=>{let A=new Ae,L=1/0;try{for(let U=0;U<=x;U++)S(0,U/x,!0),e.updateWorldMatrix(!0,!0),A.makeEmpty(),e.traverseVisible(R=>{if(!R.isMesh||R.material.depthWrite===!1||R.material.transparent&&R.material.opacity<.4)return;let N=R.geometry.attributes.position;for(let O=0;O<N.count;O++)A.expandByPoint(D.fromBufferAttribute(N,O).applyMatrix4(R.matrixWorld))}),A.isEmpty()||(L=Math.min(L,A.min.y))}finally{E.update(0),e.updateWorldMatrix(!0,!0)}return L}),console.info(r,E.triangles,"triangles"),E.update(0),E}return{root:e,stage:n,parts:i,part:a,nightLights:s,addLight:o,finish:l}}function ip(r={}){let{stage:t,part:e,addLight:n,finish:i}=qe("grandma-house",r);je(t,7.2,5.3,0,-.08,.24);let s=Yd("#2E6896","#8C5234"),a=Ni("#DED0B2","#B5A37D"),o=Te("#855836","#56361F",{planks:6}),l=Te("#4D3422","#2E1E13",{planks:4}),c=Et("#968B78",{roughness:.92}),h=ze("#9AA0A3"),u=Zd("#97573E","#BDB29C"),p=e("foundation");yt(k(p,5.92,.24,3.72,c,0,.12,-.2),.14);for(let R=0;R<6;R++){let N=-2.4+R*.96;yt(k(p,.68,.08,.13,"#877C6A",N,.08,1.66),.16)}yt(k(p,1.54,.16,.58,"#9B9281",.65,.08,2.28),.15);for(let R of[-.11,.11]){let N=Pt(p,"gomusin",.65+R,.165,2.28);N.rotation.y=R<0?.12:-.09,Qe(N,[[.01,0],[.044,.012],[.048,.045],[.036,.052]],"#1F2022",8,0,.01,0).scale.set(1,.75,2.35),Lt(N,.058,.025,.14,"#3B3936",0,.024,-.015,7,3)}for(let[R,N]of[[-2.94,1.68],[2.94,1.68],[-2.88,-2.06],[2.88,-2.06],[-.18,2.4]])ye(p,R,0,N,1.1);let d=e("walls",t,0,.24,-.2);yt(k(d,5.6,2.12,3.4,a,0,1.06,0),.06);let g=Yo(d,3.4,.98,5.6,a,0,2.12,0);g.rotation.y=Math.PI/2,yt(g,.06);for(let R of[-2.78,-.75,2.78])k(d,.14,2.14,.14,l,R,1.07,1.68);for(let R of[-2.78,0,2.78])k(d,.14,2.14,.14,l,R,1.07,-1.68);k(d,5.74,.12,.15,l,0,2.08,1.68),k(d,5.74,.12,.15,l,0,.08,1.68),k(d,.36,.22,.02,"#A78763",-2.18,.42,1.71),k(d,.26,.18,.02,"#9C7E5C",2.28,.65,1.71),k(d,.22,.3,.1,h,2.78,1.46,1.78),k(d,.11,.1,.02,"#3D4849",2.78,1.5,1.83);for(let R of[1.86,1.98])xt(d,.032,.032,.04,"#EDE7D4",2.86,R,1.75,8);let m=Et("#4c3d2e",{roughness:.9});n(m,"#ffb85c",1.25,"#3b3024",.05),k(d,1.8,1.48,.14,m,.65,.96,1.63),k(d,1.96,1.58,.1,l,.65,.96,1.67),k(d,1.92,.04,.09,l,.65,1.74,1.72),k(d,1.92,.04,.09,l,.65,.2,1.72);let v=e("maru",t,.65,0,1.82);for(let R of[-1.52,-.52,.52,1.52])k(v,.11,.4,.11,l,R,.2,.22),k(v,.16,.07,.16,c,R,.035,.22);k(v,3.24,.18,.04,l,0,.16,.26),k(v,3.4,.06,.74,o,0,.39,0);for(let R=0;R<4;R++)k(v,3.38,.012,.012,l,0,.422,-.24+R*.16);yt(k(v,1.36,.015,.58,"#CBB881",.72,.428,.02),.08),Lt(v,.42,.06,.4,"#A8423B",.98,.455,.04,8,3),Qe(v,[[.01,0],[.075,.01],[.08,.07],[.045,.12],[.055,.135]],"#D6A438",10,.42,.44,.06);let f=Et("#F4EDE0",{roughness:.88});n(f,"#ffd382",.72,"#000000",0);let _=(R,N,O)=>{let B=e(R,t,N,1.2,O),G=.9,Q=1.52,Y=.065;k(B,G,Y,.046,l,0,Q/2-Y/2,0),k(B,G,Y*1.4,.046,l,0,-Q/2+Y*.7,0),k(B,Y,Q,.046,l,-G/2+Y/2,0,0),k(B,Y,Q,.046,l,G/2-Y/2,0,0),k(B,G-Y*1.8,Q-Y*2.2,.014,f,0,.01,0);for(let tt=-1;tt<=1;tt++)k(B,.016,Q-Y*2.2,.024,l,tt*.2,.01,0);for(let tt=-2;tt<=2;tt++)k(B,G-Y*1.8,.016,.024,l,0,tt*.23+.02,0);return qo(B,.025,.006,"#C49A45",-.32,-.05,.032,8,4),B};_("doorL",.22,1.51);let y=_("doorR",1.08,1.55),M=e("window",t,-1.76,1.38,1.52);ep(M,1.28,.96,4,3,"#4C3422",n,0,0,0);let S=e("roof",t,0,2.36,-.2),E=Math.atan2(.98,1.7),D=Pt(S,"pitchF",0,.56,1.08);D.rotation.x=E,yt(Yn(D,6.48,2.6,.048,15,s,0,0,0),.09),k(D,.2,.08,.11,u,2.75,.06,.88),k(D,.2,.08,.11,u,2.48,.06,.94);let T=Pt(S,"pitchB",0,.56,-1.08);T.rotation.x=-E,yt(Yn(T,6.48,2.6,.048,15,s,0,0,0),.09),yt(k(S,6.54,.11,.24,"#245278",0,1.05,0),.08);for(let R of[-3.16,3.16]){let N=k(S,.06,.11,2.52,l,R,.48,1.04);N.rotation.x=E;let O=k(S,.06,.11,2.52,l,R,.48,-1.04);O.rotation.x=-E}for(let R=0;R<9;R++){let N=-2.88+R*.72,O=k(S,.075,.09,.74,l,N,.05,1.92);O.rotation.x=E}k(S,6.48,.075,.095,h,0,-.18,2.24),xt(S,.036,.036,2.2,h,3.06,-1.25,2.16,8);let x=e("eavesProps",t,-1.75,2.18,1.98);vt(x,[-.52,0,0],[.52,0,0],.012,"#8F7B58",5);for(let R=0;R<5;R++){let N=-.44+R*.14,O=Ee(x,.025,.14,"#B93424",N,-.11,0,6);O.rotation.z=Math.PI+(R%2?.12:-.12)}for(let R=0;R<3;R++){let N=.22+R*.14,O=xt(x,.024,.034,.18,"#DFB442",N,-.13,0,7);O.rotation.z=(R-1)*.08}let A=e("chimney",t,-3.04,0,-.58);yt(k(A,.56,.76,.62,c,0,.38,0),.14),k(A,.32,.34,.08,"#3B3631",0,.24,.3),k(A,.24,.24,.04,"#59524B",0,.21,.34);for(let R=0;R<3;R++)for(let N=0;N<3-R%2;N++){let O=-.12+N*.13+(R%2?.06:0),B=.07+R*.1,G=xt(A,.055,.055,.42,N%2?"#7E5434":"#6A4428",O,B,.76,7);G.rotation.z=Math.PI/2}yt(k(A,.42,2.52,.42,u,0,1.98,0),.08),k(A,.5,.08,.5,"#8C8170",0,3.26,0);let L=Pt(A,"chimneyCap",0,3.4,0);for(let R of[-.15,.15])xt(L,.016,.016,.14,h,R,-.06,0,6);Ee(L,.3,.13,h,0,.04,0,8);let U=[];for(let R=0;R<6;R++){let N=Pt(A,"smoke"+R,0,3.38,0),O=Et("#DDD8CE",{transparent:!0,depthWrite:!1,opacity:.4});Lt(N,.22,.18,.22,O,0,0,0,7,4),U.push([N,O])}return i(2.5,(R,N,O)=>{if(x.rotation.z=.035*qt(R,.45)+.14*Ot(N,.12,.85)*qt(N,2.6),x.rotation.x=.025*qt(R+.4,.38),!O)U.forEach(([B,G],Q)=>{let Y=(R*.28+Q/6)%1;B.visible=Q<3,B.visible&&(B.position.set(Y*.18,3.38+Y*.95,Y*.08),B.scale.setScalar(.45+Y*1.15),G.opacity=.42*(1-Y)*Math.sin(Y*Math.PI))});else{let B=Ot(N,.08,.88);y.position.x=1.08-.68*jo(Math.min(1,B*1.25));let G=Ot(N,.62,.9);L.position.y=3.4+G*.24,L.rotation.z=G*.36;let Q=Ot(N,.6,.86)*Math.abs(qt(N,3));S.position.y=2.36+Q*.04,S.scale.set(1+Q*.012,1-Q*.025,1+Q*.012),U.forEach(([Y,tt],ht)=>{let ct=[.06,.18,.3,.42,.54,.65][ht],et=ht===5?.32:.26,nt=(N-ct)/et;Y.visible=nt>0&&nt<1,Y.visible&&(Y.position.set(nt*.22,3.38+nt*(ht===5?1.55:1.05),nt*.12),Y.scale.setScalar(.55+nt*(ht===5?2.8:1.5)),tt.opacity=.62*(1-nt))})}})}function rp(r={}){let{stage:t,part:e,addLight:n,finish:i}=qe("stone-gate",r);je(t,6.2,1.8,0,0,.22);let s=Et("#3E7C59",{roughness:.64,metalness:.22}),a=Et(Ue.rust,{roughness:.86,metalness:.2}),o=Ni("#ACA493","#8B816F"),l=Kd("#B39F82","#867C6B"),c=Et("#575B5F",{roughness:.85}),h=Te("#8B603C","#5C3C23",{planks:3}),u=(E,D,T)=>{let x=e(E,t,D,0,0);yt(k(x,1.78,1.48,.44,l,0,.74,0),.1);let A=["#8F8676","#9D9382","#7E7668","#A69C8B"];for(let R=0;R<4;R++)for(let N=0;N<5;N++){let O=-.68+N*.34+(R%2?.08:-.05),B=.2+R*.33,G=xt(x,.13,.16,.24,A[(R+N)%4],O,B,N%2?.15:-.15,6);G.scale.set(1.18,.85,1.04),G.rotation.z=((R*3+N)%5-2)*.12,yt(G,.14)}k(x,1.82,.04,.48,"#D6D0C0",0,1.49,0);let L=k(x,1.88,.065,.36,c,0,1.55,.14);L.rotation.x=.22;let U=k(x,1.88,.065,.36,c,0,1.55,-.14);U.rotation.x=-.22,k(x,1.9,.08,.14,"#4B4E52",0,1.61,0);for(let R=0;R<6;R++)xt(x,.038,.042,.64,"#62666A",-.75+R*.3,1.56,0,7).rotation.x=Math.PI/2,Lt(x,.075,.06,.04,"#D6D0C0",-.75+R*.3,1.52,.32,6,3);return ye(x,T*.62,0,.28,1.15),ye(x,-T*.45,0,.26,.95),x};u("wallL",-1.9,-1),u("wallR",1.9,1);let p=e("pillarL",t,-.94,0,0);yt(k(p,.32,1.98,.36,o,0,.99,0),.1),k(p,.4,.08,.44,"#8E8677",0,2.02,0),Ee(p,.22,.16,"#867E6F",0,2.14,0,4).rotation.y=Math.PI/4,xe(p,"14-2",.24,.14,.02,{bg:"#2A5585",fg:"#F3EEE2",border:"#EAE3D2",frame:"#4B4E52"},0,1.46,.19);let d=e("pillarR",t,.94,0,0);yt(k(d,.32,1.98,.36,o,0,.99,0),.1),k(d,.4,.08,.44,"#8E8677",0,2.02,0),Ee(d,.22,.16,"#867E6F",0,2.14,0,4).rotation.y=Math.PI/4,xt(d,.025,.03,.14,"#4C4A46",0,2.24,0,8);let g=Et("#ECE4CC",{roughness:.28});n(g,"#ffca6b",1.45,"#000000",0),Lt(d,.2,.22,.2,g,0,2.38,0,10,5);let m=Pt(d,"mailbox",-.02,1.28,.23);yt(k(m,.2,.26,.11,"#A2573B",0,0,0),.14);let v=Pt(m,"mailLid",0,.13,-.05);k(v,.22,.03,.13,a,0,0,.06),xe(d,"\uC6B0\uC720",.18,.22,.11,{bg:"#EFE7D2",fg:"#2B5B84",border:"#5A3E2A",frame:"#6B482C"},.02,.88,.23),k(d,.2,.03,.13,h,.02,1,.23);let f=(E,D,T)=>{let x=e(E,t,D,0,0),A=T*.38;k(x,.76,.07,.055,s,A,1.68,0),k(x,.76,.07,.055,s,A,.08,0),k(x,.06,1.66,.055,s,T*.03,.86,0),k(x,.06,1.66,.055,s,T*.73,.86,0),yt(k(x,.66,.92,.03,s,A,.56,0),.1),k(x,.44,.64,.044,"#33694A",A,.56,0);let L=k(x,.26,.26,.056,"#488C64",A,.56,0);L.rotation.z=Math.PI/4,k(x,.24,.06,.036,a,A-T*.14,.13,0),k(x,.72,.05,.045,s,A,1.06,0);for(let U=1;U<=5;U++){let R=T*(.04+U*.115);xt(x,.014,.014,.64,s,R,1.4,0,6),Ee(x,.024,.07,s,R,1.75,0,6)}k(x,.05,.16,.09,a,T*.7,.96,0),T>0&&vt(x,[.56,1.02,.04],[.8,1.02,.04],.014,"#736D63",6);for(let U of[.34,1.46])xt(x,.022,.022,.09,a,0,U,0,7);return x},_=f("gateL",-.78,1),y=f("gateR",.78,-1),M=e("persimmonBranch",t,-2.35,1.25,-.32);vt(M,[0,-.4,0],[.22,.48,.14],.08,Ue.darkWood,6,.055),vt(M,[.22,.48,.14],[.95,.86,.45],.052,Ue.darkWood,6,.025),vt(M,[.42,.62,.24],[.68,1.02,.1],.032,Ue.darkWood,5,.015);for(let[E,D,T,x,A]of[[.58,.92,.26,.56,Ue.olive],[.92,.88,.44,.52,"#998E55"],[.32,.76,.18,.46,Ue.olive]])yt(Lt(M,x,x*.72,x,A,E,D,T,7,4),.12);let S=[];for(let[E,D,T]of[[.64,.7,.34],[.98,.68,.5],[.82,.78,.22],[.42,.62,.28]]){let x=Pt(M,"persimmon",E,D,T);Lt(x,.095,.08,.095,"#E07428",0,0,0,8,4),k(x,.036,.014,.036,"#485932",0,.04,0),S.push(x)}return i(2.2,(E,D,T)=>{if(M.rotation.z=.024*qt(E,.42)+.08*Ot(D,.2,.85)*qt(D,3),M.rotation.x=.018*qt(E+.3,.35),!T)_.rotation.y=.02*qt(E,.28);else{let x=Ot(D,.06,.86),A=Math.sin(di((D-.06)/.8)*Math.PI)+.18*Math.sin(di((D-.15)/.65)*Math.PI*3)*x;_.rotation.y=1.28*di(A),y.rotation.y=-1.28*di(A);let L=Ot(D,.18,.78)*Math.abs(qt(D,4.5));v.rotation.x=-.68*L,S.forEach((U,R)=>{U.position.y+=.035*Ot(D,.15,.85)*qt(D+R*.12,3.2)})}})}function sp(r={}){let{stage:t,part:e,addLight:n,finish:i}=qe("general-store",r);je(t,5.8,4.8,0,.2,.24);let s=Ni("#DED0B2","#B7A581"),a=Te("#895C3A","#623E25",{planks:6}),o=Te("#533723","#352214",{planks:4}),l=ze("#969C9F"),c=Et("#ffffff",{map:Qd("#D45D2A","#EFE7D2",10),roughness:.84,side:Be}),h=e("base");yt(k(h,4.86,.18,3.82,"#A59B8A",0,.09,.02),.12),k(h,2.24,.1,.44,"#9A9080",-.58,.05,1.98),xt(h,.034,.034,2.85,l,2.28,1.48,1.58,8);for(let[O,B]of[[-2.42,1.92],[2.42,1.9],[-2.38,-1.86],[2.4,-1.86]])ye(h,O,0,B,.95);let u=e("body",t,0,.18,-.1);yt(k(u,4.56,2.74,3.32,s,0,1.37,0),.06),yt(k(u,4.6,.86,3.36,a,0,.43,0),.08),yt(k(u,4.64,.66,.24,"#D3C5A6",0,3.04,1.56),.09),k(u,2.98,.22,.24,"#CBBBA0",0,3.44,1.56),k(u,4.74,.09,.3,"#8D8473",0,3.38,1.56);let p=Et("#4c4134",{roughness:.9});n(p,"#ffbe60",1.05,"#2b241d",.05),k(u,1.24,1,.14,p,1.34,1.48,1.61),k(u,1.32,1.08,.08,o,1.34,1.48,1.66),k(u,1.16,.04,.14,a,1.34,1.32,1.64);for(let[O,B]of[[1.04,"#D64B3A"],[1.32,"#E2B33C"],[1.6,"#2E6896"]])k(u,.18,.24,.1,B,O,1.46,1.66);let d=Et("#88a1a8",{roughness:.18,metalness:.12,transparent:!0,opacity:.42});k(u,1.2,.96,.016,d,1.34,1.48,1.69),xe(u,"\uC5BC\uC74C\uACFC\uC790",.46,.72,.025,{bg:"#EFE7D2",fg:"#2B5B84",border:"#D45D2A",vertical:!0},-1.98,1.42,1.68);let g=Pt(u,"tinRoof",0,2.82,-.08);g.rotation.x=-.16,yt(Yn(g,4.88,3.55,.045,14,l,0,0,0),.1);let m=e("signboard",t,0,3.16,1.62);xe(m,"\uB9CC\uBB3C\uC0C1\uD68C",2.72,.68,.08,{bg:"#EFE7D2",fg:"#33261C",border:"#D45D2A",sub:"\uACFC\uC790 \xB7 \uBB38\uBC29\uAD6C \xB7 \uC7A1\uD654"},0,0,0);for(let O of[-.92,.92]){vt(m,[O,.36,.02],[O,.46,.28],.016,"#4C4A46",5),Ee(m,.09,.08,"#4E5B52",O,.43,.3,8);let B=Et("#EFE7CE",{roughness:.3});n(B,"#ffd070",1.65,"#000000",0),Lt(m,.07,.07,.07,B,O,.39,.3,7,4)}let v=e("awning",t,0,2.52,1.56),f=k(v,4.44,.045,1.06,c,0,-.16,.48);f.rotation.x=.32;let _=Pt(v,"valance",0,-.32,.98);for(let O=0;O<8;O++){let B=-1.94+O*.555;k(_,.54,.18,.024,O%2===0?"#D45D2A":"#EFE7D2",B,-.09,0)}for(let O of[-2.12,2.12])vt(v,[O,-.45,.02],[O,-.3,.92],.015,"#595753",5);vt(v,[2.16,-.02,.04],[2.16,-.78,.04],.012,"#6A6E72",5);let y=Et("#4c4134",{roughness:.9});n(y,"#ffbd60",1.15,"#332c24",.05),k(u,2.14,1.88,.14,y,-.58,.98,1.61),k(u,2.26,1.96,.1,o,-.58,.98,1.65);let M=Et("#6f8388",{roughness:.22,metalness:.1,transparent:!0,opacity:.65});n(M,"#ffd68a",.65,"#000000",0);let S=(O,B,G)=>{let Q=e(O,t,B,1.16,G);return k(Q,1.08,1.88,.05,o,0,0,0),k(Q,.88,1.02,.025,M,0,.3,.004),k(Q,.88,.62,.025,a,0,-.55,.004),k(Q,.04,.18,.04,"#B58E4E",-.4,0,.036),Q};S("doorL",-1.08,1.56);let E=S("doorR",-.06,1.59),D=e("stallDisplay",t,1.38,.18,1.84);k(D,1.48,.72,.54,a,0,.36,0);let T=k(D,1.52,.06,.64,"#9B6C47",0,.74,.04);T.rotation.x=.18;let x=[],A=["#D64B3A","#E2B33C","#5CA06B"],L=Et("#E2ECEB",{roughness:.16,metalness:.08,transparent:!0,opacity:.52});for(let O=0;O<3;O++){let B=Pt(D,"jar"+O,-.44+O*.44,.78,.02);Qe(B,[[.01,0],[.095,0],[.108,.04],[.108,.19],[.075,.23],[.075,.25]],L,10),Lt(B,.14,.14,.14,A[O],0,.1,0,7,4),xt(B,.084,.088,.045,"#C44536",0,.26,0,9),x.push(B)}let U=[];for(let O=0;O<2;O++){let B=Pt(D,"crate"+O,-.36+O*.72,0,.42);if(yt(k(B,.52,.32,.38,"#A67A4F",0,.16,0),.1),O===0)for(let G=0;G<3;G++)for(let Q=0;Q<2;Q++){let Y=(G+Q)%2?"#4D8053":"#8C522E";xt(B,.028,.032,.18,Y,-.14+G*.14,.36,-.07+Q*.14,7)}else Lt(B,.16,.14,.16,"#588B53",-.1,.33,0,7,3),Lt(B,.15,.13,.15,"#E2BA4B",.1,.32,.02,7,3);U.push(B)}let R=Pt(D,"gacha",.96,0,.04);k(R,.28,.54,.28,"#C83B2B",0,.27,0),k(R,.1,.1,.03,"#AEB4B7",0,.36,.145),xt(R,.13,.13,.24,L,0,.66,0,10);for(let O=0;O<5;O++)Lt(R,.08,.08,.08,["#E68A3E","#3A7CA5","#E2B33C","#D64B3A","#588B53"][O],Math.cos(O*1.3)*.05,.6+O%2*.07,Math.sin(O*1.3)*.05,6,3);xt(R,.14,.14,.04,"#C83B2B",0,.8,0,10);let N=e("bench",t,-1.62,.18,2.02);k(N,1.18,.05,.36,a,0,.38,0);for(let O of[-.46,.46])k(N,.07,.38,.32,o,O,.19,0);return i(2.4,(O,B,G)=>{if(_.rotation.x=.05*qt(O,.55)+.22*Ot(B,.15,.85)*qt(B,3.2),!G)return;let Q=Ot(B,.08,.86);E.position.x=-.06-.72*jo(Math.min(1,Q*1.3)),m.rotation.z=.04*Ot(B,.1,.75)*qt(B,4),v.scale.set(1,1+.12*Ot(B,.12,.72),1+.08*Ot(B,.12,.72)),x.forEach((Y,tt)=>{let ht=Ot(B,.14+tt*.08,.58+tt*.08);Y.position.y=.78+ht*.24,Y.scale.set(1-ht*.1,1+ht*.18,1-ht*.1)}),U.forEach((Y,tt)=>{let ht=Ot(B,.28+tt*.1,.72+tt*.1);Y.position.y=ht*.14}),R.rotation.z=.07*Ot(B,.16,.76)*qt(B,5)})}function ap(r={}){let{stage:t,part:e,addLight:n,finish:i}=qe("barbershop",r);je(t,4.9,4.3,0,.1,.24);let s=Jd("#DFD8C6","#9A9180",8,5),a=Ni("#DCD2BC","#B5A88C"),o=Te("#7C5234","#543520",{planks:5}),l=Te("#4C3422","#2E1E12",{planks:4}),c=ze("#969C9E"),h=Et("#C8CFD2",{roughness:.22,metalness:.78}),u=e("base");yt(k(u,4.1,.16,3.45,"#A29A8B",0,.08,0),.12),k(u,1.22,.09,.4,"#948B7B",.98,.045,1.78);for(let[G,Q]of[[-2.04,1.7],[2.04,1.7],[-2.02,-1.7],[2.02,-1.7]])ye(u,G,0,Q,.9);let p=Pt(u,"pottedPlant",1.74,.16,1.66);Qe(p,[[.01,0],[.11,0],[.15,.24],[.16,.26],[.13,.26]],"#B26444",10),xt(p,.13,.13,.03,"#574231",0,.22,0,8);for(let[G,Q,Y]of[[-.04,.36,.02],[.05,.38,-.02],[0,.42,.04],[-.02,.32,-.04]])vt(p,[0,.22,0],[G,.22+Q,Y],.018,"#5D8049",5,.004);let d=Pt(u,"sidewalkSign",-1.58,0,1.96);d.rotation.y=.22;let g=xe(d,"\uC774\uBC1C\xB7\uBA74\uB3C4",.46,.64,.03,{bg:"#EFE7D2",fg:"#2E5E99",border:"#CC3333",frame:"#5A3E2A"},0,.36,.08);g.rotation.x=-.18;let m=k(d,.46,.64,.03,l,0,.36,-.08);m.rotation.x=.18;let v=e("body",t,0,.16,-.08);yt(k(v,3.8,2.94,3.08,a,0,1.47,0),.06),yt(k(v,3.84,1.04,3.12,s,0,.52,0),.04),k(v,3.92,.08,3.16,"#8F8778",0,1.05,0),yt(k(v,3.88,.68,.24,"#D2C8B2",0,3.24,1.44),.08),k(v,2.38,.24,.24,"#C8BDA4",0,3.66,1.44),k(v,3.98,.09,.3,"#8C8373",0,3.58,1.44);let f=Pt(v,"tinRoof",0,2.98,-.06);f.rotation.x=-.15,yt(Yn(f,4.06,3.26,.042,12,c,0,0,0),.1);let _=e("signMain",t,0,3.4,1.48);xe(_,"\uC774\uBC1C\uAD00",2.34,.6,.075,{bg:"#EFE7D2",fg:"#2B241D",border:"#CC3333",sub:"\uC0BC\uAC70\uB9AC \uC774\uC6A9\uC6D0"},0,0,0);let y=e("signVert",t,2.04,2.26,1.32);vt(y,[-.14,.42,0],[.06,.42,0],.018,"#54514C",6),vt(y,[-.14,-.42,0],[.06,-.42,0],.018,"#54514C",6),xe(y,"\uC774\uBC1C\uAD00",.34,1.1,.07,{bg:"#EFE7D2",fg:"#CC3333",border:"#2E5E99",vertical:!0},.1,0,0);let M=e("barberPole",t,-1.78,1.88,1.56);k(M,.08,.64,.14,"#7E7970",0,0,-.1),vt(M,[0,.28,-.06],[0,.32,.02],.016,h,6),vt(M,[0,-.28,-.06],[0,-.32,.02],.016,h,6),xt(M,.115,.125,.07,h,0,.32,.02,10),xt(M,.125,.115,.07,h,0,-.32,.02,10),Lt(M,.15,.12,.15,h,0,.38,.02,8,4);let S=Pt(M,"poleDrum",0,0,.02),E=Et("#ffffff",{map:tp(),roughness:.35});n(E,"#ff9a76",.72,"#000000",0),xt(S,.078,.078,.58,E,0,0,0,14);let D=Et("#E8F1F4",{roughness:.14,metalness:.1,transparent:!0,opacity:.36});xt(M,.102,.102,.58,D,0,0,.02,12);let T=e("windowFront",t,-.56,1.72,1.47),x=Et("#54483c",{roughness:.9});n(x,"#ffcb74",.98,"#383028",.06),k(T,1.74,1.2,.16,x,0,0,-.1),k(T,.62,.64,.02,"#B6C7CC",-.38,.14,-.16),k(T,.34,.38,.2,"#9E382E",.35,-.22,-.11);let A=Et("#7A9298",{roughness:.16,metalness:.14,transparent:!0,opacity:.42});k(T,1.72,1.18,.014,A,0,0,-.01);let L=.055;k(T,1.8,L,.08,l,0,.62-L/2,.01),k(T,1.8,L,.08,l,0,-.62+L/2,.01),k(T,L,1.24,.08,l,-.9+L/2,0,.01),k(T,L,1.24,.08,l,.9-L/2,0,.01);for(let G of[-.3,.3])k(T,.024,1.18,.04,l,G,0,.008);k(T,1.72,.024,.04,l,0,.05,.008),k(T,1.9,.06,.14,l,0,-.635,.04);let U=Pt(T,"curtain",0,-.32,.016);vt(U,[-.84,.22,0],[.84,.22,0],.009,"#C49A45",6);for(let G=0;G<9;G++)k(U,.17,.42,.016,G%2?"#EFE7D2":"#E5DCC3",-.74+G*.185,0,G%2*.006);let R=Et("#473b2f",{roughness:.9});n(R,"#ffca78",1.15,"#2b241d",.04),k(v,.92,1.92,.12,R,1.08,.96,1.52);let N=e("door",t,.62,.16,1.48);k(N,.92,.09,.055,l,.46,1.895,0),k(N,.92,.16,.055,l,.46,.84,0),k(N,.11,1.94,.055,l,.055,.97,0),k(N,.11,1.94,.055,l,.865,.97,0),k(N,.72,.78,.048,o,.46,.39,0),k(N,.48,.48,.058,"#6A452A",.46,.4,0);let O=Et("#d8e2e4",{roughness:.28,metalness:.08});n(O,"#ffd480",.95,"#000000",0),k(N,.7,.94,.022,O,.46,1.38,0),k(N,.04,.18,.04,h,.82,.94,.036),xe(N,"\uC601\uC5C5\uC911",.34,.16,.02,{bg:"#EFE7D2",fg:"#2E5E99",border:"#5A3E2A"},.46,1.15,.024);let B=[];for(let G=0;G<6;G++){let Q=Pt(t,"bubble"+G,1.08,1.1,1.72),Y=Et("#F4F8FA",{roughness:.18,transparent:!0,opacity:.78});Lt(Q,.18,.18,.18,Y,0,0,0,8,5),B.push([Q,Y])}return i(2.2,(G,Q,Y)=>{if(U.rotation.x=.03*qt(G,.5),!Y)S.rotation.y=G*2.4,B.forEach(([tt])=>{tt.visible=!1});else{S.rotation.y=G*2.4+be*6*Q;let tt=Ot(Q,.08,.85);S.scale.set(1-tt*.08,1+tt*.16,1-tt*.08),N.rotation.y=-.95*Ot(Q,.08,.78),B.forEach(([ht,ct],et)=>{let nt=(Q-.12-et*.08)/.52;ht.visible=nt>0&&nt<1,ht.visible&&(ht.position.set(1.08+Math.sin(nt*6+et)*.22,1.05+nt*1.55,1.7+nt*.42),ht.scale.setScalar(.5+nt*1.25),ct.opacity=.78*(1-nt))})}})}function op(r={}){let{stage:t,part:e,addLight:n,finish:i}=qe("rice-mill",r);je(t,6.2,5,0,-.05,.25);let s=Te("#8C6342","#644228",{planks:8}),a=Te("#4D3421","#2E1E12",{planks:4}),o=ze("#9CA1A4",{metalness:.26}),l=ze("#8F9598",{metalness:.34}),c=ze("#575550",{metalness:.48}),h=Y=>Et("#ffffff",{map:$e((tt,ht)=>{tt.fillStyle="#C8B287",tt.fillRect(0,0,ht,ht),tt.strokeStyle="rgba(92, 72, 42, 0.2)";for(let ct=0;ct<ht;ct+=10)tt.beginPath(),tt.moveTo(ct,0),tt.lineTo(ct,ht),tt.stroke(),tt.beginPath(),tt.moveTo(0,ct),tt.lineTo(ht,ct),tt.stroke();tt.fillStyle="#8F3C2C",tt.fillRect(24,92,ht-48,8),tt.fillRect(24,156,ht-48,8),tt.fillStyle="#2B241D",tt.textAlign="center",tt.textBaseline="middle",tt.font='900 44px "AppleMyungjo","Batang",sans-serif',tt.fillText(Y,ht*.5,ht*.5)}),roughness:.94}),u=e("base");yt(k(u,4.76,.22,3.82,"#999080",0,.11,-.1),.12),k(u,2.38,.11,.44,"#8E8677",-.45,.055,1.98),k(u,1.24,.09,.88,a,1.56,.045,2.08);for(let[Y,tt]of[[-2.38,1.82],[2.36,1.82],[-2.36,-2.02],[2.36,-2.02]])ye(u,Y,0,tt,1);let p=Pt(u,"handTruck",2.44,0,1.38);p.rotation.y=-.35,p.rotation.x=-.18;for(let Y of[-.18,.18])vt(p,[Y,.12,0],[Y,1.18,0],.022,"#6E4C2F",6),xt(p,.11,.11,.04,"#3B3936",Y+(Y<0?-.04:.04),.12,0,10).rotation.z=Math.PI/2;k(p,.44,.04,.26,c,0,.12,.13),k(p,.38,.04,.04,"#6E4C2F",0,.65,0),k(p,.38,.04,.04,"#6E4C2F",0,.96,0);let d=e("body",t,0,.22,-.1);yt(k(d,4.42,1.22,3.48,s,0,.61,0),.07),yt(k(d,4.44,1.44,3.5,o,0,1.94,0),.07),yt(Yo(d,4.44,1.04,3.5,o,0,2.66,0),.07);for(let Y of[-2.2,2.2]){for(let tt of[-1.72,1.72])k(d,.13,2.66,.13,a,Y,1.33,tt);vt(d,[Y,2.18,1.72],[Y*.85,2.66,1.72],.042,a,5)}let g=Et("#42372c",{roughness:.9});n(g,"#ffba5a",1.25,"#2b241d",.06),k(d,2.12,2.02,.08,g,-.45,1.01,1.7),k(d,2.26,2.08,.08,a,-.45,1.04,1.72);let m=e("hopper",t,-.45,.22,1.62);k(m,.56,.72,.34,"#6A472B",0,.36,0),Ee(m,.44,.58,"#8C623D",0,.98,0,4).rotation.x=Math.PI,k(m,.64,.08,.46,"#C8B287",0,1.29,0);let v=Math.atan2(1.04,2.22),f=Pt(d,"roofL",-1.24,3.12,0);f.rotation.z=v;let _=Yn(f,3.92,2.68,.045,13,l,0,0,0);_.rotation.y=Math.PI/2,yt(_,.09);let y=Pt(d,"roofR",1.24,3.12,0);y.rotation.z=-v;let M=Yn(y,3.92,2.68,.045,13,l,0,0,0);M.rotation.y=Math.PI/2,yt(M,.09);let S=Pt(d,"cupola",0,3.62,-.15);k(S,.88,.34,.88,a,0,.17,0);for(let Y=0;Y<3;Y++)k(S,.72,.04,.92,"#7E8487",0,.08+Y*.09,0);k(S,.96,.06,.96,"#7E8487",0,.36,0),Ee(S,.68,.24,l,0,.5,0,4).rotation.y=Math.PI/4;let E=e("signboard",t,0,2.94,1.72);xe(E,"\uB5A1\uBC29\uC557\uAC04",2.44,.62,.08,{bg:"#D99B26",fg:"#2B241D",border:"#5A3E2A",sub:"\uBC29\uC544 \xB7 \uCC38\uAE30\uB984 \xB7 \uACE0\uCD94\uBE7B\uAE30"},0,0,0);let D=Pt(t,"rail",-.45,2.34,1.78);vt(D,[-1.5,0,0],[1.5,0,0],.022,c,6);let T=(Y,tt,ht)=>{let ct=e(Y,t,tt,1.24,ht);yt(k(ct,1.08,2.04,.06,s,0,0,0),.09),k(ct,1.08,.08,.075,a,0,.94,0),k(ct,1.08,.08,.075,a,0,-.94,0),vt(ct,[-.46,-.88,.036],[.46,.88,.036],.03,a,4),vt(ct,[.46,-.88,.036],[-.46,.88,.036],.03,a,4);for(let et of[-.36,.36])k(ct,.05,.2,.03,c,et,1.02,.035),xt(ct,.04,.04,.04,"#8A6242",et,1.11,.045,8).rotation.x=Math.PI/2;return ct};T("barnDoorL",-1.24,1.72);let x=T("barnDoorR",.34,1.76),A=e("pulley",t,-2.32,1.46,.35);A.rotation.y=Math.PI/2,xt(A,.42,.42,.11,c,0,0,0,14).rotation.x=Math.PI/2,xt(A,.12,.12,.18,Ue.rust,0,0,0,8).rotation.x=Math.PI/2;for(let Y=0;Y<6;Y++){let tt=Y*be/6;vt(A,[0,0,.06],[.38*Math.cos(tt),.38*Math.sin(tt),.06],.022,"#6E685F",5)}let L=Pt(t,"beltDrive",-2.32,0,0),U=Pt(L,"smallPulley",0,.88,1.18);U.rotation.y=Math.PI/2,xt(U,.18,.18,.09,c,0,0,0,10).rotation.x=Math.PI/2,Mn(L,[[-.02,1.84,.35],[-.02,1.05,1.18],[-.02,.72,1.18],[-.02,1.08,.35],[-.02,1.84,.35]],.018,"#3B3935",16,4),vt(L,[-.14,.72,1.38],[-.14,1.86,.12],.016,Ue.rust,5),vt(L,[-.14,.72,1.38],[0,.72,1.38],.016,Ue.rust,5);let R=e("steamPipe",t,-2.42,0,-.75);vt(R,[.22,1.65,0],[0,1.65,0],.085,l,8),xt(R,.08,.095,2.24,l,0,2.74,0,9),xt(R,.11,.09,.12,Ue.rust,0,3.84,0,9);for(let Y of[2.15,3.1])xt(R,.11,.11,.04,Ue.rust,0,Y,0,8);let N=[];for(let Y=0;Y<6;Y++){let tt=Pt(R,"steam"+Y,0,3.92,0),ht=Et("#F4F2EC",{transparent:!0,depthWrite:!1,opacity:.72});Lt(tt,.28,.24,.28,ht,0,0,0,7,4),N.push([tt,ht])}let O=e("sacks",t,1.56,.09,2.08),B=[],G=h("\uC300"),Q=h("\uB5A1\uC300");for(let[Y,[tt,ht,ct,et]]of[[-.24,.14,.12,.15],[.24,.14,.08,-.18],[-.18,.14,-.22,-.1],[.02,.38,-.02,.28]].entries()){let nt=Pt(O,"sack",tt,ht,ct);nt.rotation.y=et,yt(Lt(nt,.46,.28,.56,Y%2===0?G:Q,0,0,0,8,4),.1),Y===1?(xt(nt,.13,.1,.06,"#F4EFE4",0,.11,.12,8),k(nt,.09,.06,.09,"#A6784C",.05,.15,.14)):Lt(nt,.16,.12,.16,"#B09971",0,.12,.24,6,3),B.push(nt)}return i(2.5,(Y,tt,ht)=>{if(!ht)A.rotation.x=Y*2.2,U.rotation.x=Y*4.4,d.position.y=.22+.004*Math.abs(qt(Y,5)),N.forEach(([ct,et],nt)=>{let ut=(Y*.45+nt/6)%1;ct.visible=nt<3,ct.visible&&(ct.position.set(-ut*.14,3.92+ut*.95,0),ct.scale.setScalar(.55+ut*1.15),et.opacity=.42*(1-ut))});else{A.rotation.x=Y*2.2+be*5*tt,U.rotation.x=Y*4.4+be*10*tt;let ct=Ot(tt,.06,.86)*Math.abs(qt(tt,3.2));d.scale.set(1+ct*.035,1-ct*.045,1+ct*.035),d.position.y=.22+ct*.03,x.position.x=.34+.42*Ot(tt,.08,.85),E.rotation.z=.03*Ot(tt,.08,.82)*qt(tt,4),B.forEach((et,nt)=>{let ut=Ot(tt,.12+nt*.08,.62+nt*.08);et.position.y+=ut*.18}),N.forEach(([et,nt],ut)=>{let St=(tt-.08-ut*.11)/.42;et.visible=St>0&&St<1,et.visible&&(et.position.set(-St*.26,3.92+St*1.85,St*.12),et.scale.setScalar(.65+St*2.4),nt.opacity=.78*(1-St))})}})}function lp(r={}){let{stage:t,part:e,addLight:n,finish:i}=qe("market-stall",r);je(t,4.4,3,0,.1,.24);let s=$d("#2B857D"),a=ze("#878D90"),o=Te("#8C613D","#624024",{planks:5}),l=Te("#573B25","#3A2616",{planks:4}),c=Et("#C19F66",{roughness:.88,side:Be}),h=e("frame");for(let T of[-1.62,1.62]){for(let x of[-.92,.92])yt(xt(h,.13,.15,.16,"#968E7E",T,.08,x,7),.14),xt(h,.026,.026,x>0?2.15:2.38,a,T,(x>0?2.15:2.38)*.5+.08,x,7);vt(h,[T,2.44,-.92],[T,2.22,.92],.022,a,6),Mn(h,[[T*1.08,2.22,.96],[T*1.06,1.25,.95],[T,.16,.92]],.008,"#96866A",8,4)}vt(h,[-1.72,2.74,0],[1.72,2.74,0],.024,a,6),vt(h,[-1.68,2.22,.92],[1.68,2.22,.92],.022,a,6),vt(h,[-1.68,2.44,-.92],[1.68,2.44,-.92],.022,a,6);for(let T of[-1.62,1.62])vt(h,[T,2.74,0],[T,2.22,.92],.02,a,6),vt(h,[T,2.74,0],[T,2.44,-.92],.02,a,6);ye(h,-1.78,0,.98,.9),ye(h,1.76,0,-.96,.85);let u=e("canopy",t,0,2.52,0),p=yh(u,3.58,1.2,.075,10,5,s,0,-.04,.52);p.rotation.x=.44;let d=yh(u,3.58,1.2,.065,10,5,s,0,.06,-.52);d.rotation.x=-.28;let g=Pt(u,"frontFlap",0,-.34,1.05);for(let T=0;T<8;T++)k(g,.43,.22,.018,s,-1.52+T*.434,-.1,T%2*.008);k(u,.02,.36,2.02,s,-1.76,-.24,.04),k(u,.02,.36,2.02,s,1.76,-.24,.04);let m=e("lamp",t,-.15,2.71,.04);vt(m,[0,0,0],[0,-.52,0],.01,"#3D3B37",5),Ee(m,.17,.09,"#3A634C",0,-.535,0,10),Ee(m,.15,.07,"#EFECE2",0,-.555,0,10);let v=Et("#F4ECCE",{roughness:.22});n(v,"#ffd46b",1.85,"#4c4636",.12),Lt(m,.11,.13,.11,v,0,-.6,0,8,4);let f=e("counter",t,-.15,0,.15);for(let T of[-1.25,0,1.25])k(f,.08,.72,.08,l,T,.36,.36),k(f,.08,.84,.08,l,T,.42,-.36);let _=k(f,2.86,.055,.98,o,0,.78,0);_.rotation.x=.14,yt(k(f,.64,.34,.52,"#A57C4F",-.78,.17,.06),.1),yt(k(f,.64,.34,.52,"#997146",.56,.17,.08),.1),xe(f,"\uC2DC\uACE8\uCC44\uC18C",.72,.3,.025,{bg:"#EFE7D2",fg:"#2B241D",border:"#2B857D"},-.82,.58,.48),xe(f,"\uCC9C\uC6D0",.28,.16,.02,{bg:"#F4E5AE",fg:"#B83424",border:"#5A3E2A"},.72,.92,.44);let y=Pt(f,"chiliBox",1.24,.8,-.08);y.rotation.x=.14,k(y,.36,.12,.32,"#9B6F46",0,.06,0);for(let T=0;T<6;T++){let x=Ee(y,.024,.11,"#C43828",-.09+T%3*.09,.14,T<3?-.06:.06,5);x.rotation.z=1.3+T%2*.3}let M=[],S=(T,x,A)=>{let L=e(T,t,x,.8,.18);L.rotation.x=.14,yt(Qe(L,[[.01,0],[.22,0],[.32,.13],[.35,.18],[.32,.18],[.2,.02]],c,12),.08),qo(L,.335,.018,"#A9854E",0,.18,0,12,4).rotation.x=Math.PI/2,A(L),M.push(L)};S("basket0",-1.04,T=>{for(let[x,A,L]of[[-.08,0,.4],[.09,.05,-.3],[0,-.09,.2]]){let U=xt(T,.05,.065,.2,"#EDE9DB",x,.11,A,8);U.rotation.z=L,Lt(T,.09,.07,.09,"#5E8A47",x-L*.09,.19,A,6,3)}}),S("basket1",-.16,T=>{for(let[x,A]of[[-.1,.04],[.1,-.02],[0,-.1]])Lt(T,.19,.17,.18,"#8DA868",x,.13,A,7,4);for(let x=0;x<3;x++)vt(T,[-.14,.2,.08+x*.03],[.16,.25,.06+x*.03],.016,"#5D8A46",5)}),S("basket2",.7,T=>{for(let x=0;x<7;x++){let A=x*1.05,L=x===0?0:.13;Lt(T,.11,.095,.11,x%2?"#E06E27":"#D4482A",Math.cos(A)*L,x===0?.18:.12,Math.sin(A)*L,7,4)}});let E=Et("#ffffff",{map:$e((T,x)=>{T.fillStyle="#EFE7D2",T.fillRect(0,0,x,x),T.strokeStyle="#332C24",T.lineWidth=8,T.beginPath(),T.arc(x/2,x/2,x*.42,0,be),T.stroke();for(let A=0;A<12;A++){let L=A*be/12;T.lineWidth=3,T.beginPath(),T.moveTo(x/2+Math.cos(L)*x*.3,x/2+Math.sin(L)*x*.3),T.lineTo(x/2+Math.cos(L)*x*.4,x/2+Math.sin(L)*x*.4),T.stroke()}T.strokeStyle="#C83B2B",T.lineWidth=5,T.beginPath(),T.moveTo(x/2,x/2),T.lineTo(x/2+48,x/2-42),T.stroke()}),roughness:.5}),D=e("scale",t,1.38,2.2,.88);vt(D,[0,0,0],[0,-.22,0],.008,"#4E4C47",4),xt(D,.115,.115,.045,"#595753",0,-.32,0,10).rotation.x=Math.PI/2,xt(D,.095,.095,.01,E,0,-.32,.025,10).rotation.x=Math.PI/2;for(let T=0;T<3;T++){let x=T*be/3;vt(D,[0,-.43,0],[Math.cos(x)*.16,-.6,Math.sin(x)*.16],.005,"#5C5A55",4)}return Qe(D,[[.01,-.68],[.16,-.66],[.2,-.6]],"#9AA0A3",10),i(2.2,(T,x,A)=>{if(m.rotation.z=.06*qt(T,.48)+.34*Ot(x,.08,.86)*qt(x,3.1),D.rotation.z=.04*qt(T+.3,.42)+.22*Ot(x,.1,.84)*qt(x,2.7),g.rotation.x=-.06+.06*qt(T,.65),!A)v.emissiveIntensity=.12;else{let L=Ot(x,.08,.78);u.position.y=2.52+L*.12,u.scale.set(1,1+L*.16,1);let U=Ot(x,.12,.72)*(.5+.5*Math.abs(qt(x,6)));v.emissive.set("#ffd46b"),v.emissiveIntensity=.25+U*2,M.forEach((R,N)=>{let O=Ot(x,.12+N*.1,.64+N*.1);R.position.y=.8+O*.28,R.scale.set(1+O*.12,1-O*.14,1+O*.12)})}})}function cp(r={}){let{stage:t,part:e,addLight:n,finish:i}=qe("market-arch",r);je(t,7.6,2.2,0,.1,.24);let s=ze("#757B7E",{metalness:.4}),a=Et("#9E9584",{roughness:.9}),o=Et("#A83248",{roughness:.72}),l=Et("#E2B44B",{roughness:.48,metalness:.28}),c=Et("#54585C",{roughness:.85}),h=Et("#ffffff",{map:$e((A,L)=>{A.fillStyle="#E6B422",A.fillRect(0,0,L,L),A.fillStyle="#36332D";for(let U=-2;U<7;U++)A.beginPath(),A.moveTo(U*64,0),A.lineTo(U*64+30,0),A.lineTo(U*64-64,L),A.lineTo(U*64-94,L),A.closePath(),A.fill()}),roughness:.86}),u=(A,L)=>{let U=e(A,t,L,0,0);yt(k(U,.66,.44,.66,a,0,.22,0),.14),k(U,.68,.28,.68,h,0,.56,0),k(U,.74,.1,.74,"#8A8272",0,.75,0);for(let R of[-.18,.18])for(let N of[-.18,.18])xt(U,.032,.036,3.04,s,R,2.32,N,6);for(let R=0;R<5;R++){let N=.92+R*.56,O=N+.56;vt(U,[-.18,N,.18],[.18,O,.18],.015,s,5),vt(U,[.18,N,-.18],[-.18,O,-.18],.015,s,5),k(U,.42,.04,.42,s,0,O,0)}return ye(U,L<0?-.42:.42,0,.36,1),U};u("pillarL",-2.86);let p=u("pillarR",2.86);xe(p,"\uC624\uC77C\uC7A5",.28,.68,.04,{bg:"#EFE7D2",fg:"#A83248",border:"#4F3523",vertical:!0},0,1.85,.24);let d=e("archBeam",t,0,3.74,0),g=[],m=[];for(let A=0;A<=8;A++){let L=A/8,U=-3.05+L*6.1,R=.32*Math.sin(L*Math.PI);g.push([U,.32+R,0]),m.push([U,-.2+R*.72,0])}for(let A of[-.18,.18]){Mn(d,g.map(([L,U])=>[L,U,A]),.036,s,16,5),Mn(d,m.map(([L,U])=>[L,U,A]),.034,s,16,5);for(let L=0;L<8;L++)vt(d,[m[L][0],m[L][1],A],[g[L+1][0],g[L+1][1],A],.018,s,5)}for(let A=1;A<8;A++)vt(d,[g[A][0],g[A][1],-.18],[g[A][0],g[A][1],.18],.018,s,5);let v=e("signMain",t,0,3.92,.28);yt(k(v,4.24,1.06,.18,o,0,0,0),.08),xe(v,"\uC74D\uB0B4\uC2DC\uC7A5",4.02,.9,.14,{bg:"#A83248",fg:"#EFE7D2",border:"#E2B44B",frame:"#4F3523",sub:"\uC804\uD1B5\uC624\uC77C\uC7A5 \xB7 \uD658\uC601"},0,0,.05);let f=k(v,4.54,.07,.28,c,0,.59,.1);f.rotation.x=.26;let _=k(v,4.54,.07,.28,c,0,.59,-.06);_.rotation.x=-.26,k(v,4.58,.08,.12,"#3D4044",0,.65,.02),Ee(v,.14,.28,l,0,.8,.02,6);for(let A of[-2.02,2.02])Lt(v,.14,.18,.14,l,A,.72,.02,6,4);let y=[];for(let A=0;A<10;A++){let L=-1.8+A%5*.9,U=A<5?.48:-.48,R=Et("#F6E8BE",{roughness:.25});n(R,"#ffd260",1.45,"#000000",0),Lt(v,.075,.075,.06,R,L,U,.135,6,4),y.push(R)}let M=[];for(let[A,L]of[["lampL",-2.56],["lampR",2.56]]){let U=e(A,t,L,3.44,.22);vt(U,[0,0,-.18],[0,.14,.16],.022,"#4C4A46",6),Ee(U,.18,.1,"#4F5A52",0,.12,.16,8);let R=Et("#EFE7CE",{roughness:.28});n(R,"#ffd166",1.7,"#000000",0),M.push(R),Lt(U,.24,.26,.24,R,0,-.02,.16,9,5)}let S=e("pennants",t,0,3.24,.22),E=[];for(let A=0;A<=12;A++){let L=A/12,U=-2.55+L*5.1,R=-.34*Math.sin(L*Math.PI);E.push([U,R,0])}Mn(S,E,.01,"#8C7A5C",16,4);let D=[],T=["#EFE7D2","#8A8F5A","#C84B31","#D99B26"];for(let A=0;A<11;A++){let L=(A+1)/12,U=-2.55+L*5.1,R=-.34*Math.sin(L*Math.PI),N=Pt(S,"flag"+A,U,R,0),O=Ee(N,.11,.27,T[A%4],0,-.135,0,3);O.rotation.x=Math.PI,O.scale.set(1,1,.15),D.push(N)}let x=[];for(let A=0;A<6;A++){let L=Pt(t,"sparkle"+A,-1.5+A*.6,4.65,.3),U=Et("#F4CB58",{emissive:"#ffcf54",emissiveIntensity:.9,transparent:!0,opacity:.9});Lt(L,.15,.2,.15,U,0,0,0,4,2),x.push([L,U])}return i(2.4,(A,L,U)=>{if(D.forEach((R,N)=>{let O=.09*qt(A+N*.18,.65),B=U?.58*Ot(L,.08,.88)*qt(L-N*.06,3.6):0;R.rotation.x=O+B}),!U)x.forEach(([R])=>{R.visible=!1});else{let R=Ot(L,.06,.78);v.position.y=3.92+R*.14,v.scale.set(1+R*.04,1-R*.04,1),M.forEach((N,O)=>{let B=Math.max(0,qt(L+O*.25,3.5))*Ot(L,.06,.88);N.emissive.set("#ffd166"),N.emissiveIntensity=Math.max(N.emissiveIntensity,B*1.9)}),y.forEach((N,O)=>{let B=Math.max(0,qt(L-O*.08,4))*Ot(L,.04,.9);N.emissive.set("#ffd260"),N.emissiveIntensity=Math.max(N.emissiveIntensity,B*2.1)}),x.forEach(([N,O],B)=>{let G=(L-.1-B*.07)/.45;N.visible=G>0&&G<1,N.visible&&(N.position.set(-1.5+B*.6+Math.sin(G*6)*.12,4.65+G*.82,.3),N.rotation.y=G*6,N.scale.setScalar(Math.sin(G*Math.PI)*1.25),O.opacity=1-G)})}})}function hp(r={}){let{stage:t,part:e,finish:n}=qe("village-pump",r);je(t,5.2,4.2,.1,-.1,.22);let i=ze("#3A5998",{metalness:.42}),s=ze("#63676B",{metalness:.48}),a=Et("#968D7D",{roughness:.92}),o=Te("#8C5F3B","#603E23",{planks:5}),l=Te("#4E3522","#2E1E12",{planks:4}),c=Et("#6EAEC4",{roughness:.16,metalness:.18}),h=e("apron",t,-1.12,0,.2);yt(xt(h,.96,1.02,.1,a,0,.05,0,8),.14),xt(h,.62,.64,.015,"#6F685B",-.05,.102,.4,10);let u=Pt(h,"trough",-.05,.1,.4);yt(k(u,.74,.06,.58,"#7A7163",0,.03,0),.12),k(u,.74,.2,.07,"#8E8474",0,.12,.255),k(u,.74,.2,.07,"#8E8474",0,.12,-.255),k(u,.07,.2,.44,"#8E8474",-.335,.12,0),k(u,.07,.2,.44,"#8E8474",.335,.12,0);let p=k(u,.6,.02,.44,c,0,.155,0);Qe(u,[[.01,0],[.09,.02],[.11,.08],[.1,.08]],"#E8E2CE",10,.22,.22,.22),vt(u,[.3,.27,.22],[.42,.29,.28],.014,"#E8E2CE",5);let d=Pt(h,"bucket",-.62,.1,.36);Qe(d,[[.01,0],[.13,0],[.17,.28],[.16,.28],[.12,.01]],s,12),Mn(d,[[-.17,.26,0],[-.11,.38,.08],[.11,.38,.08],[.17,.26,0]],.008,"#54575B",10,4),ye(h,-.94,0,.46,1),ye(h,.88,0,-.45,.95);let g=e("pumpBody",t,-1.17,.1,-.18);Qe(g,[[.01,0],[.21,0],[.21,.05],[.13,.09],[.105,.15],[.115,.48],[.095,.56],[.13,.72],[.16,.84],[.15,.88],[.01,.88]],i,12);for(let y=0;y<4;y++){let M=y*1.57+.78;xt(g,.018,.018,.04,"#876342",Math.cos(M)*.16,.06,Math.sin(M)*.16,6)}k(g,.09,.17,.12,"#4A4D52",0,.95,-.02),vt(g,[0,.64,.09],[0,.54,.43],.046,i,8,.038),k(g,.024,.1,.22,i,0,.54,.22),xt(g,.045,.045,.07,"#2E477A",0,.52,.44,8),vt(g,[0,.58,.36],[0,.65,.4],.008,"#4A4D52",5);let m=e("pumpHandle",t,-1.17,1.07,-.2);xt(m,.028,.028,.15,"#595957",0,0,0,8).rotation.z=Math.PI/2,vt(m,[0,0,0],[0,.08,-.66],.024,"#2E477A",7),Lt(m,.095,.095,.13,"#4B3A2C",0,.09,-.68,8,4),vt(m,[0,0,.04],[0,-.22,.04],.016,"#8B8F92",6);let v=[];for(let y=0;y<8;y++){let M=Pt(t,"waterDrop"+y,-1.17,.6,.25),S=Et("#BBE7FA",{roughness:.2,transparent:!0,opacity:.88});Lt(M,.075,.095,.075,S,0,0,0,6,4),v.push([M,S])}let f=e("pyeongsang",t,.92,0,.24);for(let y of[-.94,.94]){for(let M of[-.68,.68])k(f,.11,.42,.11,l,y,.21,M);vt(f,[y,.18,-.68],[y,.39,-.4],.025,l,5),vt(f,[y,.18,.68],[y,.39,.4],.025,l,5)}k(f,2.04,.06,.06,l,0,.18,.68),k(f,2.04,.06,.06,l,0,.18,-.68),k(f,2.16,.07,1.62,l,0,.42,0);for(let y=0;y<6;y++)yt(k(f,2.12,.025,.22,o,0,.465,-.64+y*.256),.08);k(f,1.38,.016,1.05,"#CBB782",-.18,.485,.04),xt(f,.12,.12,.01,"#DFCC96",-.62,.496,.28,8),vt(f,[-.62,.496,.38],[-.62,.496,.54],.01,"#755331",5),xt(f,.29,.26,.04,"#593922",.22,.62,.06,10);for(let y=0;y<4;y++){let M=y*1.57+.78;k(f,.035,.12,.035,"#4A2F1C",.22+Math.cos(M)*.18,.54,.06+Math.sin(M)*.18)}Qe(f,[[.01,0],[.09,.01],[.1,.08],[.06,.14],[.07,.16]],"#D6A438",10,.14,.64,0),xt(f,.03,.024,.045,"#EFE7D2",.04,.66,.15,8),xt(f,.03,.024,.045,"#EFE7D2",.38,.66,.14,8),xt(f,.11,.09,.015,"#EFE7D2",.3,.648,.02,10),Lt(f,.15,.1,.15,"#3E6E3B",.3,.665,.02,8,4),xt(f,.065,.065,.012,"#D9433D",.3,.708,.02,8);let _=e("trellisTree",t,1.55,0,-1.06);for(let y=0;y<3;y++){let M=y*2.1+.4;vt(_,[Math.cos(M)*.24,.04,Math.sin(M)*.24],[0,.26,0],.075,l,5,.05)}yt(vt(_,[0,.015,0],[-.15,1.55,.15],.16,l,7,.12),.14),vt(_,[-.15,1.55,.15],[-.85,2.38,.78],.1,l,6,.055),vt(_,[-.15,1.55,.15],[.55,2.25,.35],.09,l,6,.05);for(let[y,M,S,E,D]of[[-.78,2.48,.85,1.32,Ue.olive],[-.12,2.66,.36,1.48,"#7A824D"],[.54,2.34,.4,1.24,"#929158"],[-1.22,2.24,.96,.95,Ue.olive]])yt(Lt(_,E,E*.74,E*.95,D,y,M,S,7,4),.12);for(let[y,M,S]of[[-.86,2.08,.96],[-.42,2.2,.62],[.24,2.15,.56],[-1.08,1.98,.82],[.55,2.02,.42]])Lt(_,.1,.085,.1,"#E07428",y,M,S,7,4),k(_,.036,.014,.036,"#485932",y,M+.042,S);return ye(_,.22,0,.18,1.1),n(2.3,(y,M,S)=>{if(_.rotation.z=.016*qt(y,.38)+.04*Ot(M,.1,.85)*qt(M,3),p.position.y=.155+.004*qt(y,.8),!S)v.forEach(([E])=>{E.visible=!1});else{let E=Ot(M,.06,.84)*Math.sin(di((M-.06)/.78)*Math.PI*6);m.rotation.x=-.45*E;let D=Math.max(0,-E);g.scale.set(1+D*.08,1-D*.09,1+D*.08),p.scale.set(1+.05*Ot(M,.2,.85),1,1+.05*Ot(M,.2,.85)),v.forEach(([T,x],A)=>{let L=(M-.14-A*.08)/.34;T.visible=L>0&&L<1,T.visible&&(T.position.set(-1.17+Math.sin(A*1.9)*.05,.6-.42*L*L+.04*Math.sin(L*Math.PI),.25+L*.36),T.scale.setScalar(.85+Math.sin(L*Math.PI)*.45),x.opacity=.9*(1-L*.6))})}})}var xh=[{id:"grandma-house",name:"\uD560\uBA38\uB2C8 \uC2AC\uB808\uC774\uD2B8\uC9D1",zone:"\uC2DC\uACE8 \uB9C8\uB2F9",accent:"#2E6896",create:ip,budget:8e3,size:"\uB108\uBE44 6.4 m \xB7 \uB192\uC774 3.45 m \xB7 \uAE4A\uC774 4.6 m",gag:"\uBBF8\uB2EB\uC774 \uCC3D\uD638\uC9C0 \uBB38\uC774 \uC5F4\uB9AC\uACE0 \uAD74\uB69D\uC5D0\uC11C 5\uC5F0\uD0C0 \uC5F0\uAE30 \uACE0\uB9AC\uC640 \uD070 \uB9E4\uC5F0\uC774 \uD130\uC9C0\uBA70 \uCC98\uB9C8\uC758 \uACE0\uCD94\xB7\uC625\uC218\uC218\uAC00 \uD754\uB4E4\uB9BD\uB2C8\uB2E4.",note:"\uC0C8\uB9C8\uC744 \uD30C\uB791 \uACE8\uC2AC\uB808\uC774\uD2B8 \uC9C0\uBD95, \uD207\uB9C8\uB8E8\uC640 \uB3D7\uC790\uB9AC, \uB313\uB3CC \uC704 \uAC80\uC815 \uACE0\uBB34\uC2E0 \uD55C \uCF24\uB808\uAE4C\uC9C0 \uB2F4\uC558\uC2B5\uB2C8\uB2E4.",position:[-6.8,0,-4.6],rotationY:.14},{id:"stone-gate",name:"\uB3CC\uB2F4\uACFC \uCCA0\uB300\uBB38",zone:"\uC2DC\uACE8 \uB9C8\uB2F9",accent:"#3E7C59",create:rp,budget:5e3,size:"\uB108\uBE44 5.6 m \xB7 \uB192\uC774 2.35 m \xB7 \uAE4A\uC774 0.85 m",gag:"\uC591\uCABD \uCD08\uB85D \uCCA0\uB300\uBB38\uC774 \uACBD\uCCA9\uC744 \uCD95\uC73C\uB85C \uD65C\uC9DD \uC5F4\uB838\uB2E4\uAC00 \uD241\uACA8 \uB2EB\uD788\uBA70 \uC6B0\uCCB4\uD1B5 \uB69C\uAED1\uC774 \uC138 \uBC88 \uB35C\uCEF9\uAC70\uB9BD\uB2C8\uB2E4.",note:"\uAE30\uC640\uB97C \uC5B9\uC740 \uB3CC\uB2F4, \uB0A1\uC740 \uC6B0\uCCB4\uD1B5\uACFC \uB300\uBB38 \uB4F1, \uB2F4\uC7A5 \uB108\uBA38\uB85C \uBED7\uC740 \uAC10\uB098\uBB34 \uAC00\uC9C0\uB97C \uBC30\uCE58\uD588\uC2B5\uB2C8\uB2E4.",position:[-6.4,0,2.6],rotationY:.12},{id:"village-pump",name:"\uB9C8\uC744 \uD3C9\uC0C1\uACFC \uC791\uB450\uD38C\uD504",zone:"\uC2DC\uACE8 \uB9C8\uB2F9",accent:"#3A5998",create:hp,budget:6e3,size:"\uB108\uBE44 4.4 m \xB7 \uB192\uC774 3.25 m \xB7 \uAE4A\uC774 3.4 m",gag:"\uC791\uB450\uD38C\uD504 \uC190\uC7A1\uC774\uAC00 \uC138 \uBC88 \uC529\uC529\uD558\uAC8C \uC6C0\uC9C1\uC774\uACE0 \uBB3C\uC904\uAE30\uAC00 \uB3CC\uAD6C\uC720\uB85C \uD3EC\uBB3C\uC120\uC744 \uADF8\uB9AC\uBA70 \uC3DF\uC544\uC9D1\uB2C8\uB2E4.",note:"\uB0A8\uC0C9 \uBB34\uC1E0 \uC791\uB450\uD38C\uD504, \uBB3C\uAD6C\uC720, \uC18C\uBC18\uACFC \uC591\uC740\uC8FC\uC804\uC790\uAC00 \uB193\uC778 \uB098\uBB34 \uD3C9\uC0C1, \uADF8\uB298 \uAC10\uB098\uBB34\uB97C \uD55C \uC138\uD2B8\uB85C \uBB36\uC5C8\uC2B5\uB2C8\uB2E4.",position:[-.85,0,-4.2],rotationY:-.06},{id:"general-store",name:"\uB9CC\uBB3C\uC0C1\uD68C (\uAD6C\uBA4D\uAC00\uAC8C)",zone:"\uC74D\uB0B4 \uC2DC\uC7A5",accent:"#D45D2A",create:sp,budget:8e3,size:"\uB108\uBE44 5.2 m \xB7 \uB192\uC774 3.65 m \xB7 \uAE4A\uC774 4.2 m",gag:"\uC720\uB9AC \uBBF8\uB2EB\uC774\uBB38\uC774 \uC5F4\uB9AC\uACE0 \uAC04\uD310\uC774 \uD754\uB4E4\uB9AC\uBA70 \uC55E\uCABD \uC0AC\uD0D5 \uBCD1\uACFC \uACFC\uC77C \uC0C1\uC790\uAC00 \uCC28\uB840\uB85C \uAED1\uCDA9 \uB701\uB2C8\uB2E4.",note:"\uC8FC\uD669 \uC904\uBB34\uB2AC \uCC28\uC591, \uC30D \uAC13\uB4F1, \uB9CC\uBB3C\uC0C1\uD68C \uD604\uD310, \uB098\uBB34 \uD3C9\uBCA4\uCE58\uC640 \uC88C\uD310\uC758 \uC0AC\uD0D5 \uBCD1 \uC138 \uAC1C\uB97C \uD45C\uD604\uD588\uC2B5\uB2C8\uB2E4.",position:[1.35,0,1.25],rotationY:.48},{id:"barbershop",name:"\uC0BC\uAC70\uB9AC \uC774\uBC1C\uAD00",zone:"\uC74D\uB0B4 \uC2DC\uC7A5",accent:"#CC3333",create:ap,budget:7e3,size:"\uB108\uBE44 4.4 m \xB7 \uB192\uC774 3.85 m \xB7 \uAE4A\uC774 3.8 m",gag:"\uC0BC\uC0C9 \uD68C\uC804\uB4F1\uC774 \uACE0\uC18D \uD68C\uC804\uD558\uBA70 \uC5EC\uB2EB\uC774\uBB38\uC774 \uC5F4\uB9AC\uACE0 \uCD9C\uC785\uBB38\uC5D0\uC11C \uBE44\uB217\uBC29\uC6B8 \uC5EC\uC12F \uAC1C\uAC00 \uB465\uC2E4 \uB5A0\uC624\uB985\uB2C8\uB2E4.",note:"\uD0C0\uC77C \uD5C8\uB9AC\uBCBD\uACFC \uBC14\uB79C \uBBF8\uC7A5\uBCBD, \uAC00\uB85C\xB7\uC138\uB85C \uC774\uBC1C\uAD00 \uAC04\uD310, \uC601\uC5C5\uC911 \uD33B\uB9D0\uACFC \uD68C\uC804\uB4F1\uC744 \uAD6C\uD604\uD588\uC2B5\uB2C8\uB2E4.",position:[8.6,0,-1],rotationY:-.52},{id:"rice-mill",name:"\uB5A1\uBC29\uC557\uAC04",zone:"\uC74D\uB0B4 \uC2DC\uC7A5",accent:"#D99B26",create:op,budget:7500,size:"\uB108\uBE44 5.4 m \xB7 \uB192\uC774 4.15 m \xB7 \uAE4A\uC774 4.4 m",gag:"\uAC74\uBB3C\uC774 \uBC29\uC544 \uCC27\uB4EF \uC138 \uBC88 \uB4E4\uC369\uC774\uACE0 \uAD74\uB69D\uC5D0\uC11C \uD558\uC580 \uAE40\uC774 \uC19F\uAD6C\uCE58\uBA70 \uC300\uC790\uB8E8\uB4E4\uC774 \uD30C\uB81B\uD2B8 \uC704\uC5D0\uC11C \uB701\uB2C8\uB2E4.",note:"\uB178\uB780 \uB5A1\uBC29\uC557\uAC04 \uD604\uD310, \uC678\uBCBD \uD68C\uC804 \uD480\uB9AC, \uD5DB\uAC04\uD615 \uBBF8\uB2EB\uC774\uBB38, \uB9C8\uB300\uC790\uB8E8 \uB124 \uD3EC\uB300\uC640 \uC9C0\uBD95 \uD658\uAE30\uAD6C\uB97C \uB2F4\uC558\uC2B5\uB2C8\uB2E4.",position:[5,0,-5.6],rotationY:-.05},{id:"market-stall",name:"\uC624\uC77C\uC7A5 \uC88C\uD310 \uCC9C\uB9C9",zone:"\uC74D\uB0B4 \uC2DC\uC7A5",accent:"#2B857D",create:lp,budget:5500,size:"\uB108\uBE44 3.6 m \xB7 \uB192\uC774 2.85 m \xB7 \uAE4A\uC774 2.4 m",gag:"\uCCAD\uB85D \uCC9C\uB9C9\uC774 \uBC14\uB78C\uC5D0 \uBD80\uD480\uACE0 \uC54C\uC804\uAD6C \uAC13\uB4F1\uC774 \uD754\uB4E4\uB9AC\uBA70 \uCC44\uC18C\xB7\uAC10 \uBC14\uAD6C\uB2C8 \uC138 \uAC1C\uAC00 \uBC88\uAC08\uC544 \uD280\uC5B4 \uC624\uB985\uB2C8\uB2E4.",note:"\uAE30\uC6B8\uC5B4\uC9C4 \uB098\uBB34 \uC9C4\uC5F4\uB300, \uBB34\xB7\uBC30\uCD94\xB7\uAC10\uC774 \uB2F4\uAE34 \uB300\uBC14\uAD6C\uB2C8, \uB9E4\uB2EC\uB9B0 \uC190\uC800\uC6B8\uACFC \uC2DC\uACE8\uCC44\uC18C \uD33B\uB9D0\uC744 \uBC30\uCE58\uD588\uC2B5\uB2C8\uB2E4.",position:[6.8,0,2.6],rotationY:-.82},{id:"market-arch",name:"\uC74D\uB0B4\uC2DC\uC7A5 \uC785\uAD6C \uC544\uCE58",zone:"\uC74D\uB0B4 \uC2DC\uC7A5",accent:"#A83248",create:cp,budget:5e3,size:"\uB108\uBE44 6.8 m \xB7 \uB192\uC774 4.65 m \xB7 \uAE4A\uC774 1.15 m",gag:"\uC74D\uB0B4\uC2DC\uC7A5 \uAC04\uD310\uC774 \uB4E4\uC369\uC774\uACE0 \uB9CC\uAD6D\uAE30 \uC5F4\uD55C \uC7A5\uC774 \uD384\uB7ED\uC774\uBA70 \uC591\uCABD \uB465\uADFC \uAC00\uB85C\uB4F1\uC774 \uBC88\uAC08\uC544 \uBC18\uC9DD\uC785\uB2C8\uB2E4.",note:"\uCF58\uD06C\uB9AC\uD2B8 \uC8FC\uCDA7\uB3CC \uC704 \uCCA0\uC81C \uD2B8\uB7EC\uC2A4 \uAE30\uB465, \uC8FC\uD64D\uBE5B \uC74D\uB0B4\uC2DC\uC7A5 \uC544\uCE58 \uAC04\uD310, \uC904\uC5D0 \uB9E4\uB2E8 \uC624\uC77C\uC7A5 \uAE43\uBC1C\uC744 \uAD6C\uC131\uD588\uC2B5\uB2C8\uB2E4.",position:[4.5,0,5.4],rotationY:-.18}];var Yt=r=>document.getElementById(r),Sh=document.body.dataset.prefix||"./",up=xh.find(r=>r.id===document.body.dataset.item),fp=Yt("stage"),ss=Yt("scene"),dp=Yt("announcer");function mi(r){dp&&(dp.textContent=r)}var tn;try{tn=new Go({canvas:ss,antialias:!0,alpha:!1})}catch(r){throw Yt("label").textContent="WebGL\uC744 \uCD08\uAE30\uD654\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",Yt("detail").innerHTML='<p class="notice">\uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C WebGL \uB80C\uB354\uB9C1\uC744 \uC9C0\uC6D0\uD558\uC9C0 \uC54A\uC544 3D \uC7A5\uBA74\uC744 \uD45C\uC2DC\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.</p>',r}tn.setPixelRatio(Math.min(devicePixelRatio,2));tn.shadowMap.enabled=!0;tn.shadowMap.type=Mo;tn.toneMapping=Ys;tn.toneMappingExposure=1.04;tn.outputColorSpace=Le;var rn=new ji,Sn=new Oe(34,1,.05,160),pi=new Wo(Sn,ss);pi.enableDamping=!0;pi.maxPolarAngle=Math.PI*.48;var{key:bh,setMood:df}=Wd(rn,tn);bh.shadow.intensity=.44;var pf=Et("#d4d4c1",{roughness:.94}),or=new ae(new Gn(180,180),pf);or.rotation.x=-Math.PI/2;or.receiveShadow=!0;or.position.y=-.015;rn.add(or);var ge=new Ve;ge.name="villageEnv";rn.add(ge);var mf=$e((r,t)=>{r.fillStyle="#BDA888",r.fillRect(0,0,t,t);for(let e=0;e<160;e++)r.fillStyle=e%3===0?"#CEBC9D":e%2===0?"#A99474":"#968264",r.globalAlpha=.14+e%4*.05,r.beginPath(),r.arc(e*73%t,e*131%t,4+e%7*5,0,be),r.fill();r.globalAlpha=.35;for(let e=0;e<240;e++)r.fillStyle=e%2===0?"#7D6E59":"#D5C6AA",r.fillRect(e*47%t,e*89%t,2+e%3,2+e%2)},512,{repeat:[4,3]}),gp=$e((r,t)=>{r.fillStyle="#808080",r.fillRect(0,0,t,t);for(let e=0;e<280;e++)r.fillStyle=e%2===0?"#a8a8a8":"#585858",r.fillRect(e*47%t,e*89%t,3+e%4,3+e%3)},512,{repeat:[4,3],linear:!0}),ff=Et("#ffffff",{map:mf,bumpMap:gp,bumpScale:.016,roughness:.94});yt(k(ge,27.5,.14,18.8,ff,.8,-.085,-.4),.05);k(ge,12.2,.025,10.6,"#C4AF90",-5.4,-.004,-1.2);var _p=Et("#A89479",{bumpMap:gp,bumpScale:.02,roughness:.95}),gf=k(ge,4.4,.025,13.8,_p,4.3,-.003,.2);gf.rotation.y=-.22;for(let r of[-.85,.85]){let t=k(ge,.45,.012,13.2,"#97836A",4.3+r*Math.cos(-.22),.005,.2-r*Math.sin(-.22));t.rotation.y=-.22}var _f=k(ge,15.8,.024,3.1,_p,.2,-.004,-.8);_f.rotation.y=.08;for(let r=0;r<10;r++){let t=-4.2+r*1.15,e=k(ge,.56,.09,.22,r%2?"#8E8575":"#9B9281",1.65-t*.22,.03,t);e.rotation.y=-.22+(r%3-1)*.05}for(let r=0;r<7;r++)k(ge,.62,.1,.24,"#8A8070",-10.8+r*1.45,.03,-7.85);var na=new Ve;na.position.set(-2.5,0,1.9);na.rotation.y=.25;ge.add(na);xt(na,.055,.07,1.55,"#68472C",0,.775,0,7);xe(na,"\uC74D\uB0B4\uC2DC\uC7A5 \u2192",.88,.26,.04,{bg:"#EFE7D2",fg:"#33261C",border:"#8B5E3C",frame:"#5A3E2A"},.12,1.38,.06);for(let r=0;r<20;r++){let t=-11.4+r*1.24;xt(ge,.045,.06,.68,"#8B5E3C",t,.34,-8.8,6)}vt(ge,[-11.5,.24,-8.8],[12.3,.24,-8.8],.032,"#9E734E",6);vt(ge,[-11.5,.5,-8.8],[12.3,.5,-8.8],.032,"#9E734E",6);for(let[r,t,e,n]of[[-11.2,-7.8,1.18,!0],[1.8,-8.4,1,!1],[11,-6.8,1.12,!0]]){let i=new Ve;if(i.position.set(r,0,t),ge.add(i),xt(i,.14*e,.23*e,1.9*e,"#5A3E2A",0,.95*e,0,7),n)yt(Lt(i,2.3*e,1.5*e,2.2*e,"#6E7949",0,2.2*e,0,8,5),.1),yt(Lt(i,1.8*e,1.3*e,1.7*e,"#7F8853",.45*e,2.65*e,.25*e,7,4),.1),yt(Lt(i,1.5*e,1.1*e,1.4*e,"#8A8F5A",-.55*e,2.35*e,-.2*e,7,4),.1);else{yt(Lt(i,2.2*e,1.7*e,2.1*e,"#7F8654",0,2.3*e,0,8,5),.1),yt(Lt(i,1.6*e,1.3*e,1.5*e,"#8A8F5A",.65*e,2*e,.35*e,7,4),.1);for(let[s,a,o]of[[-.5,1.9,.7],[.6,1.8,.5],[.1,2.1,.8]])Lt(i,.11,.095,.11,"#E07428",s*e,a*e,o*e,6,3)}}var Eh=[-10.4,0,4.6],Th=[11.6,0,-4.6];for(let[r,,t]of[Eh,Th]){xt(ge,.09,.12,5.4,"#a69e8c",r,2.7,t,8),k(ge,1.06,.08,.09,"#7a593c",r,4.95,t),vt(ge,[r-.36,4.95,t],[r,4.62,t],.018,"#6B4D33",5),vt(ge,[r+.36,4.95,t],[r,4.62,t],.018,"#6B4D33",5);for(let e of[-.36,.36])xt(ge,.034,.038,.07,"#EAE4D0",r+e,5.02,t,8)}Mn(ge,[[Eh[0]+.36,5.02,Eh[2]],[-3,4.1,1.6],[4.4,4.05,-1.6],[Th[0]-.36,5.02,Th[2]]],.015,"#423d35",18,4);for(let[r,t]of[[-10.6,5.2],[-9.4,-7.2],[-3.2,-7.6],[2.4,-7.4],[9.8,-7.8],[11.8,4.8],[-2.8,5.2],[8.8,5.6]])ye(ge,r,0,t,1.25);var vp=[];for(let r=0;r<16;r++){let t=Et("#ffe6a3",{emissive:"#ffcf66",emissiveIntensity:.9,transparent:!0,opacity:.45}),e=Lt(ge,.06,.06,.06,t,-9+r*1.2,1+r%4*.7,-5+r*3%10,5,3);e.castShadow=!1,vp.push([e,t,e.position.clone(),r])}var pn=xh.map(r=>{let t=r.create();rn.add(t.root);let e=new Ve;return e.add(jd(t.root).mesh),rn.add(e),{...r,api:t,contact:e}}),ar=new Ve;ar.name="companionProps";ar.visible=!1;rn.add(ar);var Kn=null,Zn=!1,Ko="",vf={mompe:{pos:[-9.2,0,-2],rotY:.36},jangdok:{pos:[-3.9,0,-4.2],rotY:-.25},darai:{pos:[-5.6,0,-1.4],rotY:.2},kimchi:{pos:[-5.6,.14,-1.35],rotY:.5},"rice-cooker":{pos:[-5.95,.43,-2.65],rotY:.14},"rice-dispenser":{pos:[-5.45,.43,-2.65],rotY:.14},"crt-tv":{pos:[-7.05,.43,-2.8],rotY:.14},"stand-fan":{pos:[-1.1,.49,-4.55],rotY:-.2},"walker-cart":{pos:[-4.4,0,1.6],rotY:.9},tiller:{pos:[-9.4,0,1],rotY:.85},"village-speaker":{pos:[-2.4,0,-.4],rotY:.25},"yeontan-stove":{pos:[-3.3,0,-2.4],rotY:.3},handcart:{pos:[3.6,0,-2.6],rotY:-.5},popper:{pos:[3.9,0,3.9],rotY:.4},hojokban:{pos:[-5.25,.43,-2.15],rotY:.14},"najeon-box":{pos:[-6.4,.43,-2.25],rotY:.14},"yugi-setting":{pos:[-5.25,.692,-2.15],rotY:.14},gomusin:{pos:[-5.2,0,-1.7],rotY:.14},dosirak:{pos:[3.35,0,2.35],rotY:.14}};function yf(r){let t=document.createElementNS("http://www.w3.org/2000/svg","svg");return t.setAttribute("viewBox","0 0 32 32"),t.setAttribute("width","26"),t.setAttribute("height","26"),t.setAttribute("aria-hidden","true"),t.innerHTML=`<polygon points="4,15 16,5 28,15" fill="${r}"/><rect x="7" y="15" width="18" height="12" fill="#e7dec8" stroke="#5a3e2a" stroke-width="1.5"/><rect x="13" y="19" width="6" height="8" fill="#7c5334"/>`,t}var xf=Yt("list"),yp=new Map,Ct=null,Jn=!0,dn=!1,$n=!1,Zo=null,wh=0;for(let r of pn){let t=document.createElement("li"),e=document.createElement("button");e.className="row",e.type="button",e.setAttribute("aria-pressed","false");let n=document.createElement("span");n.className="thumb",n.append(yf(r.accent));let i=document.createElement("span");i.className="row-text";let s=document.createElement("b");s.textContent=r.name;let a=document.createElement("span");a.className="row-zone",a.textContent=r.zone,i.append(s,a);let o=document.createElement("small");o.textContent=r.api.triangles.toLocaleString()+" \u25B3",e.append(n,i,o),e.onclick=()=>ia(r),t.append(e),xf.append(t),yp.set(r,e)}function Mf(r){let t=new Set;return r.root.traverse(e=>{e.isGroup&&!["motion",r.root.name].includes(e.name)&&t.add(e.name)}),[...t]}function Ch(){df(dn),dn?(rn.background=new Dt(Ct?"#e6b894":"#dca277"),rn.fog=Ct?null:new Dr(14261103,.014),tn.toneMappingExposure=1.02,or.material.color.set(Ct?"#c9a585":"#b99374")):(rn.background=new Dt(Ct?"#eeeee7":"#e5e0d0"),rn.fog=Ct?null:new Dr(15065296,.011),tn.toneMappingExposure=1.04,or.material.color.set(Ct?"#e3e3d7":"#d4d4c1"));for(let r of pn){let t=r.api.root.userData.nightLights||[];for(let e of t)e.material.emissive.copy(dn?e.duskColor:e.dayColor),e.material.emissiveIntensity=dn?e.duskIntensity:e.dayIntensity}}function Rh(){let r=new I,t=new I;if(Ct){let a=new Ae().setFromObject(Ct.api.root);a.getSize(t),a.getCenter(r)}else r.set(.6,1.1,-.5),t.set(24.5,5.2,15.5);let e=Ct?Xd(Ct.id):new I(2,4.2,7.6),n=Ct?Math.max(t.y,t.x/Sn.aspect,t.z/Sn.aspect,(t.x+t.z)*.52):Math.max(9.8,24/Sn.aspect),i=(Ct?1.38:1.24)*n/(2*Math.tan(nr.degToRad(Sn.fov/2)));pi.target.copy(r),Sn.position.copy(r).addScaledVector(e.normalize(),i),pi.minDistance=i*.18,pi.maxDistance=i*3.2,pi.update();let s=Ct?Math.max(n*1.35,3):16.5;Object.assign(bh.shadow.camera,{left:-s,right:s,top:s,bottom:-s,near:1,far:60}),bh.shadow.camera.updateProjectionMatrix()}function Ah(){let r=Yt("detail");if(r.replaceChildren(),Ct){let t=document.createElement("h2");t.textContent=`${Ct.name} (${Ct.zone})`;let e=document.createElement("p");e.className="muted",e.textContent=`${Ct.size} \xB7 \uC0BC\uAC01\uD615 ${Ct.api.triangles.toLocaleString()} / ${Ct.budget.toLocaleString()} \u25B3`;let n=document.createElement("p");n.textContent=Ct.note;let i=document.createElement("p");i.textContent="\uC5F0\uCD9C: "+Ct.gag;let s=document.createElement("div");s.className="detail-links";let a=document.createElement("a");a.href=`${Sh}buildings/${Ct.id}/${Ct.id}.preview.html`,a.textContent="\uAC1C\uBCC4 \uBBF8\uB9AC\uBCF4\uAE30 \uD398\uC774\uC9C0 \uC5F4\uAE30",s.append(a);let o=document.createElement("details"),l=document.createElement("summary");l.textContent="\uC870\uB9BD \uBD80\uD488 \uBAA9\uB85D \uBCF4\uAE30";let c=document.createElement("p");c.textContent=Mf(Ct.api).join(" \xB7 "),o.append(l,c),r.append(t,e,n,i,s,o)}else{let t=document.createElement("h2");t.textContent="1980\u201390\uB144\uB300 \uC2DC\uACE8 \uB9C8\uC744\uACFC \uC74D\uB0B4 \uC2DC\uC7A5 \uBC30\uCE58";let e=document.createElement("p");if(e.textContent="\uC67C\uCABD\uC5D0\uB294 \uD560\uBA38\uB2C8 \uC2AC\uB808\uC774\uD2B8\uC9D1\uACFC \uB3CC\uB2F4\xB7\uB300\uBB38\xB7\uB9C8\uC744 \uD3C9\uC0C1 \uB9C8\uB2F9\uC774, \uC624\uB978\uCABD\uC5D0\uB294 \uB9CC\uBB3C\uC0C1\uD68C\xB7\uC0BC\uAC70\uB9AC \uC774\uBC1C\uAD00\xB7\uB5A1\uBC29\uC557\uAC04\xB7\uC624\uC77C\uC7A5 \uCC9C\uB9C9\uACFC \uC74D\uB0B4\uC2DC\uC7A5 \uC544\uCE58\uAC00 \uC774\uC5B4\uC9D1\uB2C8\uB2E4. \uAC74\uBB3C\uC744 \uD074\uB9AD\uD558\uBA74 \uAC00\uAE4C\uC774\uC11C \uBD80\uD488\uC744 \uC0B4\uD3B4\uBCFC \uC218 \uC788\uC2B5\uB2C8\uB2E4.",r.append(t,e),Ko){let n=document.createElement("p");n.className="notice",n.textContent=Ko,r.append(n)}}}function Ph(){Yt("explode").setAttribute("aria-pressed",String($n)),Yt("explode").textContent=$n?"\uBD80\uD488 \uBAA8\uC73C\uAE30":"\uBD80\uD488 \uD3BC\uCE58\uAE30"}function ia(r){Ct=r,$n=!1,Zo=null,wh++;for(let n of pn)n.api.root.visible=!r||n===r,r?(n.api.root.position.set(0,0,0),n.api.root.rotation.y=0):(n.api.root.position.fromArray(n.position),n.api.root.rotation.y=n.rotationY||0),n.contact.position.copy(n.api.root.position),n.contact.rotation.copy(n.api.root.rotation),n.contact.visible=!!r&&n===r,n.api.idleEnabled=Jn,n.api.stopGag?.(),yp.get(n).setAttribute("aria-pressed",String(n===r));ge.visible=!r,or.position.y=r?-.0012:-.155,ar.visible=!r&&Zn;let t=Yt("main-heading");t&&(t.textContent=r?r.name:"\uC2DC\uACE8\uB3D9\uB124 \xB7 \uC74D\uB0B4\uC2DC\uC7A5 \uC804\uCCB4 \uBC30\uCE58"),Yt("label").textContent=r?r.name:"\uC2DC\uACE8\uB3D9\uB124 \xB7 \uC74D\uB0B4\uC2DC\uC7A5 (8\uAC1C \uC7A5\uC18C)",Yt("gag").textContent=r?"\uC5F0\uCD9C!":"\uB9C8\uC744 \uC804\uCCB4 \uC5F0\uCD9C!",Yt("explode").hidden=!r,Ph(),Yt("props-toggle").hidden=!!r;let e=pn.reduce((n,i)=>n+i.api.triangles,0);Yt("stats").textContent=r?`${r.api.triangles.toLocaleString()} / ${r.budget.toLocaleString()} \u25B3`:`\uCD1D ${e.toLocaleString()} \u25B3 (8\uAC1C \uAC74\uBB3C)`,Ch(),Ah(),Rh(),mi(r?`${r.name} \uC120\uD0DD\uB428`:"\uB9C8\uC744 \uC804\uCCB4 \uBCF4\uAE30\uB85C \uC804\uD658\uB428")}Yt("village").onclick=()=>ia(null);function xp(){$n=!1,Ph();let r=++wh,t=Ct?[Ct]:pn,e=t.map(n=>(n.contact.visible=!1,n.api.playGag()));if(!Ct&&Zn&&Kn)for(let n of Kn)e.push(n.api.playGag());Promise.all(e).then(()=>{if(r===wh)for(let n of t)n.contact.visible=!!Ct&&n===Ct&&!$n}),mi(Ct?`${Ct.name} \uC5F0\uCD9C \uC2E4\uD589`:"\uB9C8\uC744 \uC804\uCCB4 \uC5F0\uCD9C \uC2E4\uD589")}Yt("gag").onclick=xp;Yt("idle").onclick=()=>{Jn=!Jn,pn.forEach(r=>{r.api.idleEnabled=Jn}),Kn&&Kn.forEach(r=>{r.api.idleEnabled=Jn}),Yt("idle").setAttribute("aria-pressed",String(Jn)),Yt("idle").textContent="\uB300\uAE30 \uB3D9\uC791 "+(Jn?"\uCF1C\uC9D0":"\uAEBC\uC9D0"),mi("\uB300\uAE30 \uB3D9\uC791 "+(Jn?"\uCF1C\uC9D0":"\uAEBC\uC9D0"))};Yt("sunset").onclick=()=>{dn=!dn,Yt("sunset").setAttribute("aria-pressed",String(dn)),Yt("sunset").textContent=dn?"\uB0AE \uD587\uC0B4":"\uB178\uC744 \uBD84\uC704\uAE30",Ch(),mi(dn?"\uB178\uC744 \uBD84\uC704\uAE30\uB85C \uC804\uD658":"\uB0AE \uD587\uC0B4\uB85C \uC804\uD658")};Yt("explode").onclick=()=>{$n=!$n,Ct&&(Ct.contact.visible=!$n),Ph(),mi($n?"\uBD80\uD488 \uD3BC\uCE58\uAE30 \uCF1C\uC9D0":"\uBD80\uD488 \uBAA8\uC73C\uAE30")};async function Mp(){if(Kn)return Zn=!Zn,ar.visible=!Ct&&Zn,Yt("props-toggle").setAttribute("aria-pressed",String(Zn)),Yt("props-toggle").textContent=Zn?"\uC2DC\uACE8\uB9C8\uB2F9 \uC18C\uD488 \uC228\uAE30\uAE30":"\uC2DC\uACE8\uB9C8\uB2F9 \uC18C\uD488 \uBD88\uB7EC\uC624\uAE30",mi(Zn?"\uC2DC\uACE8\uB9C8\uB2F9 \uC18C\uD488 \uD45C\uC2DC\uB428":"\uC2DC\uACE8\uB9C8\uB2F9 \uC18C\uD488 \uC228\uAE40"),!0;Yt("props-toggle").disabled=!0,Yt("props-toggle").textContent="\uC18C\uD488 \uBD88\uB7EC\uC624\uB294 \uC911\u2026";try{let r=[`${Sh}../country-yard/catalog.js`,`${Sh}../\uC2DC\uACE8\uB9C8\uB2F9/catalog.js`],t=null;for(let e of r)try{t=await import(e);break}catch{}if(!t)throw new Error("Companion set catalog not found");return Kn=t.catalog.map(e=>{let n=e.create({idle:Jn}),i=vf[e.id]||{pos:e.position,rotY:0};return n.root.position.fromArray(i.pos),n.root.rotation.y=i.rotY,ar.add(n.root),{id:e.id,api:n}}),Zn=!0,ar.visible=!Ct,Ko=`\uC2DC\uACE8\uB9C8\uB2F9 \uC18C\uD488 ${Kn.length}\uC885\uC744 \uD560\uBA38\uB2C8 \uB9C8\uB2F9\uACFC \uD207\uB9C8\uB8E8, \uC2DC\uC7A5 \uAE38\uAC00\uC5D0 \uD568\uAED8 \uBC30\uCE58\uD588\uC2B5\uB2C8\uB2E4.`,Yt("props-toggle").setAttribute("aria-pressed","true"),Yt("props-toggle").textContent="\uC2DC\uACE8\uB9C8\uB2F9 \uC18C\uD488 \uC228\uAE30\uAE30",Ah(),mi(`\uC2DC\uACE8\uB9C8\uB2F9 \uC18C\uD488 ${Kn.length}\uC885\uC744 \uBD88\uB7EC\uC654\uC2B5\uB2C8\uB2E4`),!0}catch(r){return console.warn("Companion props not loaded:",r),Ko="\uC0C1\uC704 \uD3F4\uB354(../country-yard/catalog.js \uB610\uB294 ../\uC2DC\uACE8\uB9C8\uB2F9/catalog.js)\uC5D0\uC11C \uC2E4\uD589\uD558\uBA74 \uC2DC\uACE8\uB9C8\uB2F9 \uC18C\uD488\uB3C4 \uD568\uAED8 \uBD88\uB7EC\uC62C \uC218 \uC788\uC2B5\uB2C8\uB2E4.",Yt("props-toggle").setAttribute("aria-pressed","false"),Yt("props-toggle").textContent="\uC2DC\uACE8\uB9C8\uB2F9 \uC18C\uD488 \uC5C6\uC74C",Ah(),mi("\uC2DC\uACE8\uB9C8\uB2F9 \uC18C\uD488 \uD3F4\uB354\uB97C \uCC3E\uC744 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4"),!1}finally{Yt("props-toggle").disabled=!1}}Yt("props-toggle").onclick=Mp;Yt("reset").onclick=Rh;var pp=new Ws,mp=new rt,Jo=null;ss.addEventListener("pointerdown",r=>{Jo=[r.clientX,r.clientY]});ss.addEventListener("pointerup",r=>{if(!Jo||Math.hypot(r.clientX-Jo[0],r.clientY-Jo[1])>5)return;let t=ss.getBoundingClientRect();mp.set(2*(r.clientX-t.left)/t.width-1,1-2*(r.clientY-t.top)/t.height),pp.setFromCamera(mp,Sn);let e=[];for(let a of Ct?[Ct]:pn)a.api.root.traverseVisible(o=>{o.isMesh&&!o.name.endsWith("-contactShadow")&&e.push(o)});let n=pp.intersectObjects(e,!1)[0];if(!n)return;let i=n.object;if(Ct){let a=i.parent;for(;a&&a.parent&&a.parent.name!=="motion"&&a.parent!==Ct.api.root;)a=a.parent;Zo=a?a.name:i.parent.name,Yt("label").textContent=`${Ct.name} \xB7 ${Zo}`,mi(`${Ct.name} \uBD80\uD488 ${Zo}`);return}for(;i.parent&&i.parent!==rn;)i=i.parent;let s=pn.find(a=>a.api.root===i);s&&ia(s)});function Sp(){let{width:r,height:t}=fp.getBoundingClientRect();r<2||t<2||(tn.setSize(r,t,!1),Sn.aspect=r/t,Sn.updateProjectionMatrix(),Rh())}Sp();ia(up?pn.find(r=>r.id===up.id):null);new ResizeObserver(Sp).observe(fp);var Mh=0,ea=0;function bp(r){Jn&&(ea+=r);for(let t of Ct?[Ct]:pn)t.api.update(r);if(!Ct&&Zn&&Kn)for(let t of Kn)t.api.update(r);if(!Ct)for(let[t,e,n,i]of vp)t.position.set(n.x+Math.sin(ea*.4+i)*.45,n.y+Math.sin(ea*.7+i*1.3)*.25,n.z+Math.cos(ea*.35+i)*.45),e.opacity=(dn?.85:.28)*(.55+.45*Math.sin(ea*2.1+i));if(Ct&&$n){let t=new Ae().setFromObject(Ct.api.root).getCenter(new I);Ct.api.root.updateMatrixWorld(!0);let e=Ct.api.root.children[0];e.traverse(n=>{!n.isGroup||n===e||(n.parent===e?n.position.sub(t).multiplyScalar(1.42).add(t):n.position.multiplyScalar(1.22))})}pi.update(),tn.render(rn,Sn)}tn.setAnimationLoop(r=>{let t=Mh?Math.min((r-Mh)/1e3,.12):0;Mh=r,bp(t)});window.__k3dVillage={selectById(r){ia(r&&pn.find(t=>t.id===r)||null)},setSunset(r){dn=!!r,Yt("sunset").setAttribute("aria-pressed",String(dn)),Yt("sunset").textContent=dn?"\uB0AE \uD587\uC0B4":"\uB178\uC744 \uBD84\uC704\uAE30",Ch()},playGag:xp,step:bp,renderFrame(){pi.update(),tn.render(rn,Sn)},capturePng(){return pi.update(),tn.render(rn,Sn),ss.toDataURL("image/png")},checkAllGround(){return pn.map(r=>({id:r.id,name:r.name,triangles:r.api.triangles,budget:r.budget,minY:Number(np(r.api,40).toFixed(4))}))},loadProps:Mp,getStats(){return pn.map(r=>({id:r.id,name:r.name,triangles:r.api.triangles,budget:r.budget}))}};})();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
