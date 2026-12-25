(()=>{var Yd=0,ku=1,Zd=2;var Ga=1,Jd=2,Gr=3,Ts=0,Cn=1,Gt=2,Js=0,Wr=1,$s=2,zu=3,Gu=4,$d=5;var Ks=100,Kd=101,jd=102,Qd=103,ef=104,tf=200,nf=201,sf=202,rf=203,Wu=204,qu=205,af=206,of=207,lf=208,cf=209,uf=210,hf=211,df=212,ff=213,pf=214,dl=0,fl=1,pl=2,Cr=3,ml=4,gl=5,xl=6,yl=7,Xu=0,mf=1,gf=2,Fi=0,Yu=1,Zu=2,Ju=3,Wa=4,$u=5,Ku=6,qa=7;var ju=300,ss=301,ws=302,Xa=303,Ya=304,ji=1e3,Ci=1001,vl=1002,kt=1003,ql=1004;var Qu=1005;var cn=1006,xf=1007;var js=1008;var Un=1009,eh=1010,th=1011,qr=1012,Xl=1013,gi=1014,Rn=1015,Zn=1016,Yl=1017,Zl=1018,Qs=1020,nh=35902,ih=35899,sh=1021,rh=1022,xi=1023,Pi=1026,Ni=1027,Jl=1028,$l=1029,Cs=1030,Kl=1031;var jl=1033,Za=33776,Ja=33777,$a=33778,Ka=33779,Ql=35840,ec=35841,tc=35842,nc=35843,ic=36196,sc=37492,rc=37496,ac=37488,oc=37489,ja=37490,lc=37491,cc=37808,uc=37809,hc=37810,dc=37811,fc=37812,pc=37813,mc=37814,gc=37815,xc=37816,yc=37817,vc=37818,_c=37819,Sc=37820,Mc=37821,bc=36492,Ac=36494,Ec=36495,Tc=36283,wc=36284,Qa=36285,Cc=36286;var va=2300,_l=2301,cl=2302,Cu=2303,Ru=2400,Pu=2401,Du=2402;var yf=3200;var Rc=0,vf=1,rs="",gn="srgb",_a="srgb-linear",Sa="linear",Ct="srgb";var ul=7680;var _f=519,Sf=512,Mf=513,bf=514,ah=515,Af=516,Ef=517,oh=518,lh=519,Tf=35044;var ch="300 es",ti=2e3,Rr=2001;function Dm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Im={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Im.Float16Array=Float16Array);function Lm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Pr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function wf(){let i=Pr("canvas");return i.style.display="block",i}var cd={},Dr=null;function uh(...i){let e="THREE."+i.shift();Dr?Dr("log",e,...i):console.log(e,...i)}function Cf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ct(...i){i=Cf(i);let e="THREE."+i.shift();if(Dr)Dr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function lt(...i){i=Cf(i);let e="THREE."+i.shift();if(Dr)Dr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ni(...i){let e=i.join(" ");e in cd||(cd[e]=!0,ct(...i))}function Rf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Pf={[dl]:dl,[pl]:xl,[ml]:ml,[Cr]:gl,[fl]:fl,[xl]:pl,[yl]:yl,[gl]:Cr},Di=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ud=1234567,ma=Math.PI/180,Ir=180/Math.PI;function er(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]+"-"+yn[e&255]+yn[e>>8&255]+"-"+yn[e>>16&15|64]+yn[e>>24&255]+"-"+yn[t&63|128]+yn[t>>8&255]+"-"+yn[t>>16&255]+yn[t>>24&255]+yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]).toLowerCase()}function yt(i,e,t){return Math.max(e,Math.min(t,i))}function hh(i,e){return(i%e+e)%e}function Fm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Nm(i,e,t){return i!==e?(t-i)/(e-i):0}function ga(i,e,t){return(1-t)*i+t*e}function Um(i,e,t,n){return ga(i,e,1-Math.exp(-t*n))}function Bm(i,e=1){return e-Math.abs(hh(i,e*2)-e)}function Om(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Hm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Vm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function km(i,e){return i+Math.random()*(e-i)}function zm(i){return i*(.5-Math.random())}function Gm(i){i!==void 0&&(ud=i);let e=ud+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Wm(i){return i*ma}function qm(i){return i*Ir}function Xm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Ym(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function eo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Zm(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(o*u,l*h,l*d,o*c);break;case"YZY":i.set(l*d,o*u,l*h,o*c);break;case"ZXZ":i.set(l*h,l*d,o*u,o*c);break;case"XZX":i.set(o*u,l*m,l*f,o*c);break;case"YXY":i.set(l*f,o*u,l*m,o*c);break;case"ZYZ":i.set(l*m,l*f,o*u,o*c);break;default:ct("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function dh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Df(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=dh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function If(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=dh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var to={DEG2RAD:ma,RAD2DEG:Ir,generateUUID:er,clamp:yt,euclideanModulo:hh,mapLinear:Fm,inverseLerp:Nm,lerp:ga,damp:Um,pingpong:Bm,smoothstep:Om,smootherstep:Hm,randInt:Vm,randFloat:km,randFloatSpread:zm,seededRandom:Gm,degToRad:Wm,radToDeg:qm,isPowerOfTwo:Xm,ceilPowerOfTwo:Ym,floorPowerOfTwo:eo,setQuaternionFromProperEuler:Zm,normalize:If,denormalize:Df},yh=class yh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};yh.prototype.isVector2=!0;var Se=yh,ii=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[a+0],f=r[a+1],m=r[a+2],y=r[a+3];if(h!==y||l!==d||c!==f||u!==m){let g=l*d+c*f+u*m+h*y;g<0&&(d=-d,f=-f,m=-m,y=-y,g=-g);let x=1-o;if(g<.9995){let v=Math.acos(g),b=Math.sin(v);x=Math.sin(x*v)/b,o=Math.sin(o*v)/b,l=l*x+d*o,c=c*x+f*o,u=u*x+m*o,h=h*x+y*o}else{l=l*x+d*o,c=c*x+f*o,u=u*x+m*o,h=h*x+y*o;let v=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=v,c*=v,u*=v,h*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+u*h+l*f-c*d,e[t+1]=l*m+u*d+c*h-o*f,e[t+2]=c*m+u*f+o*d-l*h,e[t+3]=u*m-o*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(r/2),d=l(n/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*u*h+c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h-d*f*m;break;case"YXZ":this._x=d*u*h+c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h+d*f*m;break;case"ZXY":this._x=d*u*h-c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h-d*f*m;break;case"ZYX":this._x=d*u*h-c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h+d*f*m;break;case"YZX":this._x=d*u*h+c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h-d*f*m;break;case"XZY":this._x=d*u*h-c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h+d*f*m;break;default:ct("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+o+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>h){let f=2*Math.sqrt(1+n-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>h){let f=2*Math.sqrt(1+o-n-h);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},vh=class vh{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return iu.copy(this).projectOnVector(e),this.sub(iu)}reflect(e){return this.sub(iu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};vh.prototype.isVector3=!0;var B=vh,iu=new B,hd=new ii,_h=class _h{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],m=n[8],y=s[0],g=s[3],x=s[6],v=s[1],b=s[4],S=s[7],A=s[2],_=s[5],p=s[8];return r[0]=a*y+o*v+l*A,r[3]=a*g+o*b+l*_,r[6]=a*x+o*S+l*p,r[1]=c*y+u*v+h*A,r[4]=c*g+u*b+h*_,r[7]=c*x+u*S+h*p,r[2]=d*y+f*v+m*A,r[5]=d*g+f*b+m*_,r[8]=d*x+f*S+m*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,d=o*l-u*r,f=c*r-a*l,m=t*h+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=h*y,e[1]=(s*c-u*n)*y,e[2]=(o*n-s*a)*y,e[3]=d*y,e[4]=(u*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=f*y,e[7]=(n*l-c*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ni("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(su.makeScale(e,t)),this}rotate(e){return ni("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(su.makeRotation(-e)),this}translate(e,t){return ni("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(su.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};_h.prototype.isMatrix3=!0;var ut=_h,su=new ut,dd=new ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fd=new ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jm(){let i={enabled:!0,workingColorSpace:_a,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ct&&(s.r=Ki(s.r),s.g=Ki(s.g),s.b=Ki(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ct&&(s.r=wr(s.r),s.g=wr(s.g),s.b=wr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===rs?Sa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[_a]:{primaries:e,whitePoint:n,transfer:Sa,toXYZ:dd,fromXYZ:fd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:gn},outputColorSpaceConfig:{drawingBufferColorSpace:gn}},[gn]:{primaries:e,whitePoint:n,transfer:Ct,toXYZ:dd,fromXYZ:fd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:gn}}}),i}var At=Jm();function Ki(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function wr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var dr,Sl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{dr===void 0&&(dr=Pr("canvas")),dr.width=e.width,dr.height=e.height;let s=dr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=dr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Pr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ki(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ki(t[n]/255)*255):t[n]=Ki(t[n]);return{data:t,width:e.width,height:e.height}}else return ct("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},$m=0,Lr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=er(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ru(s[a].image)):r.push(ru(s[a]))}else r=ru(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ru(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Sl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ct("Texture: Unable to serialize Texture."),{})}var Km=0,au=new B,_n=class i extends Di{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ci,s=Ci,r=cn,a=js,o=xi,l=Un,c=i.DEFAULT_ANISOTROPY,u=rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=er(),this.name="",this.source=new Lr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ut,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(au).x}get height(){return this.source.getSize(au).y}get depth(){return this.source.getSize(au).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ct(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ct(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ju)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ji:e.x=e.x-Math.floor(e.x);break;case Ci:e.x=e.x<0?0:1;break;case vl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ji:e.y=e.y-Math.floor(e.y);break;case Ci:e.y=e.y<0?0:1;break;case vl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=ju;_n.DEFAULT_ANISOTROPY=1;var Sh=class Sh{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=yt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],m=l[9],y=l[2],g=l[6],x=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+y)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,S=(f+1)/2,A=(x+1)/2,_=(u+d)/4,p=(h+y)/4,M=(m+g)/4;return b>S&&b>A?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=_/n,r=p/n):S>A?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=_/s,r=M/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=p/r,s=M/r),this.set(n,s,r,t),this}let v=Math.sqrt((g-m)*(g-m)+(h-y)*(h-y)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(h-y)/v,this.z=(d-u)/v,this.w=Math.acos((c+f+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this.w=yt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this.w=yt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Sh.prototype.isVector4=!0;var Rt=Sh,Ml=class extends Di{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new _n({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Lr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},un=class extends Ml{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ma=class extends _n{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=kt,this.minFilter=kt,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var bl=class extends _n{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=kt,this.minFilter=kt,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Wl=class Wl{constructor(e,t,n,s,r,a,o,l,c,u,h,d,f,m,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,h,d,f,m,y,g)}set(e,t,n,s,r,a,o,l,c,u,h,d,f,m,y,g){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=u,x[10]=h,x[14]=d,x[3]=f,x[7]=m,x[11]=y,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Wl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/fr.setFromMatrixColumn(e,0).length(),r=1/fr.setFromMatrixColumn(e,1).length(),a=1/fr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=a*u,f=a*h,m=o*u,y=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+m*c,t[5]=d-y*c,t[9]=-o*l,t[2]=y-d*c,t[6]=m+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,m=c*u,y=c*h;t[0]=d+y*o,t[4]=m*o-f,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=f*o-m,t[6]=y+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,m=c*u,y=c*h;t[0]=d-y*o,t[4]=-a*h,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*u,t[9]=y-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*u,f=a*h,m=o*u,y=o*h;t[0]=l*u,t[4]=m*c-f,t[8]=d*c+y,t[1]=l*h,t[5]=y*c+d,t[9]=f*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,m=o*l,y=o*c;t[0]=l*u,t[4]=y-d*h,t[8]=m*h+f,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*h+m,t[10]=d-y*h}else if(e.order==="XZY"){let d=a*l,f=a*c,m=o*l,y=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+y,t[5]=a*u,t[9]=f*h-m,t[2]=m*h-f,t[6]=o*u,t[10]=y*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(jm,e,Qm)}lookAt(e,t,n){let s=this.elements;return zn.subVectors(e,t),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),xs.crossVectors(n,zn),xs.lengthSq()===0&&(Math.abs(n.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),xs.crossVectors(n,zn)),xs.normalize(),Lo.crossVectors(zn,xs),s[0]=xs.x,s[4]=Lo.x,s[8]=zn.x,s[1]=xs.y,s[5]=Lo.y,s[9]=zn.y,s[2]=xs.z,s[6]=Lo.z,s[10]=zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],m=n[2],y=n[6],g=n[10],x=n[14],v=n[3],b=n[7],S=n[11],A=n[15],_=s[0],p=s[4],M=s[8],D=s[12],w=s[1],R=s[5],I=s[9],L=s[13],N=s[2],O=s[6],W=s[10],k=s[14],q=s[3],V=s[7],Q=s[11],j=s[15];return r[0]=a*_+o*w+l*N+c*q,r[4]=a*p+o*R+l*O+c*V,r[8]=a*M+o*I+l*W+c*Q,r[12]=a*D+o*L+l*k+c*j,r[1]=u*_+h*w+d*N+f*q,r[5]=u*p+h*R+d*O+f*V,r[9]=u*M+h*I+d*W+f*Q,r[13]=u*D+h*L+d*k+f*j,r[2]=m*_+y*w+g*N+x*q,r[6]=m*p+y*R+g*O+x*V,r[10]=m*M+y*I+g*W+x*Q,r[14]=m*D+y*L+g*k+x*j,r[3]=v*_+b*w+S*N+A*q,r[7]=v*p+b*R+S*O+A*V,r[11]=v*M+b*I+S*W+A*Q,r[15]=v*D+b*L+S*k+A*j,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],m=e[3],y=e[7],g=e[11],x=e[15],v=l*f-c*d,b=o*f-c*h,S=o*d-l*h,A=a*f-c*u,_=a*d-l*u,p=a*h-o*u;return t*(y*v-g*b+x*S)-n*(m*v-g*A+x*_)+s*(m*b-y*A+x*p)-r*(m*S-y*_+g*p)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],m=e[12],y=e[13],g=e[14],x=e[15],v=t*o-n*a,b=t*l-s*a,S=t*c-r*a,A=n*l-s*o,_=n*c-r*o,p=s*c-r*l,M=u*y-h*m,D=u*g-d*m,w=u*x-f*m,R=h*g-d*y,I=h*x-f*y,L=d*x-f*g,N=v*L-b*I+S*R+A*w-_*D+p*M;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/N;return e[0]=(o*L-l*I+c*R)*O,e[1]=(s*I-n*L-r*R)*O,e[2]=(y*p-g*_+x*A)*O,e[3]=(d*_-h*p-f*A)*O,e[4]=(l*w-a*L-c*D)*O,e[5]=(t*L-s*w+r*D)*O,e[6]=(g*S-m*p-x*b)*O,e[7]=(u*p-d*S+f*b)*O,e[8]=(a*I-o*w+c*M)*O,e[9]=(n*w-t*I-r*M)*O,e[10]=(m*_-y*S+x*v)*O,e[11]=(h*S-u*_-f*v)*O,e[12]=(o*D-a*R-l*M)*O,e[13]=(t*R-n*D+s*M)*O,e[14]=(y*b-m*A-g*v)*O,e[15]=(u*A-h*b+d*v)*O,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,d=r*c,f=r*u,m=r*h,y=a*u,g=a*h,x=o*h,v=l*c,b=l*u,S=l*h,A=n.x,_=n.y,p=n.z;return s[0]=(1-(y+x))*A,s[1]=(f+S)*A,s[2]=(m-b)*A,s[3]=0,s[4]=(f-S)*_,s[5]=(1-(d+x))*_,s[6]=(g+v)*_,s[7]=0,s[8]=(m+b)*p,s[9]=(g-v)*p,s[10]=(1-(d+y))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=fr.set(s[0],s[1],s[2]).length(),o=fr.set(s[4],s[5],s[6]).length(),l=fr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),hi.copy(this);let c=1/a,u=1/o,h=1/l;return hi.elements[0]*=c,hi.elements[1]*=c,hi.elements[2]*=c,hi.elements[4]*=u,hi.elements[5]*=u,hi.elements[6]*=u,hi.elements[8]*=h,hi.elements[9]*=h,hi.elements[10]*=h,t.setFromRotationMatrix(hi),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=ti,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),m,y;if(l)m=r/(a-r),y=a*r/(a-r);else if(o===ti)m=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Rr)m=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=ti,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),m,y;if(l)m=1/(a-r),y=a/(a-r);else if(o===ti)m=-2/(a-r),y=-(a+r)/(a-r);else if(o===Rr)m=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Wl.prototype.isMatrix4=!0;var Mt=Wl,fr=new B,hi=new Mt,jm=new B(0,0,0),Qm=new B(1,1,1),xs=new B,Lo=new B,zn=new B,pd=new Mt,md=new ii,Qi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-yt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(yt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-yt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:ct("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return pd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return md.setFromEuler(this),this.setFromQuaternion(md,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qi.DEFAULT_ORDER="XYZ";var ba=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},e0=0,gd=new B,pr=new ii,Xi=new Mt,Fo=new B,la=new B,t0=new B,n0=new ii,xd=new B(1,0,0),yd=new B(0,1,0),vd=new B(0,0,1),_d={type:"added"},i0={type:"removed"},mr={type:"childadded",child:null},ou={type:"childremoved",child:null},lu=!0,cu=!0,sn=class i extends Di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=er(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new B,t=new Qi,n=new ii,s=new B(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Mt},normalMatrix:{value:new ut}}),this.matrix=new Mt,this.matrixWorld=new Mt,this.matrixAutoUpdate=lu,this.matrixWorldAutoUpdate=cu,this.matrixWorldNeedsUpdate=!1,this.layers=new ba,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return pr.setFromAxisAngle(e,t),this.quaternion.multiply(pr),this}rotateOnWorldAxis(e,t){return pr.setFromAxisAngle(e,t),this.quaternion.premultiply(pr),this}rotateX(e){return this.rotateOnAxis(xd,e)}rotateY(e){return this.rotateOnAxis(yd,e)}rotateZ(e){return this.rotateOnAxis(vd,e)}translateOnAxis(e,t){return gd.copy(e).applyQuaternion(this.quaternion),this.position.add(gd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xd,e)}translateY(e){return this.translateOnAxis(yd,e)}translateZ(e){return this.translateOnAxis(vd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Fo.copy(e):Fo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),la.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xi.lookAt(la,Fo,this.up):Xi.lookAt(Fo,la,this.up),this.quaternion.setFromRotationMatrix(Xi),s&&(Xi.extractRotation(s.matrixWorld),pr.setFromRotationMatrix(Xi),this.quaternion.premultiply(pr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(lt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_d),mr.child=e,this.dispatchEvent(mr),mr.child=null):lt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(i0),ou.child=e,this.dispatchEvent(ou),ou.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_d),mr.child=e,this.dispatchEvent(mr),mr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(la,e,t0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(la,n0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),lu}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),lu=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),cu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),cu=e}};sn.DEFAULT_UP=new B(0,1,0);var Qe=class extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},s0={type:"move"},Fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,n),x=this._getHandJoint(c,y);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(s0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Qe;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Lf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},Ns={h:0,s:0,l:0};function uu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var rt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=At.workingColorSpace){return this.r=e,this.g=t,this.b=n,At.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=At.workingColorSpace){if(e=hh(e,1),t=yt(t,0,1),n=yt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=uu(a,r,e+1/3),this.g=uu(a,r,e),this.b=uu(a,r,e-1/3)}return At.colorSpaceToWorking(this,s),this}setStyle(e,t=gn){function n(r){r!==void 0&&parseFloat(r)<1&&ct("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ct("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ct("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gn){let n=Lf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ct("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ki(e.r),this.g=Ki(e.g),this.b=Ki(e.b),this}copyLinearToSRGB(e){return this.r=wr(e.r),this.g=wr(e.g),this.b=wr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gn){return At.workingToColorSpace(vn.copy(this),e),Math.round(yt(vn.r*255,0,255))*65536+Math.round(yt(vn.g*255,0,255))*256+Math.round(yt(vn.b*255,0,255))}getHexString(e=gn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=At.workingColorSpace){At.workingToColorSpace(vn.copy(this),t);let n=vn.r,s=vn.g,r=vn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=At.workingColorSpace){return At.workingToColorSpace(vn.copy(this),t),e.r=vn.r,e.g=vn.g,e.b=vn.b,e}getStyle(e=gn){At.workingToColorSpace(vn.copy(this),e);let t=vn.r,n=vn.g,s=vn.b;return e!==gn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(di),this.setHSL(di.h+e,di.s+t,di.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(di),e.getHSL(Ns),di.s===0&&(di.h=Ns.h),Ns.s===0&&(Ns.h=di.h);let n=ga(di.h,Ns.h,t),s=ga(di.s,Ns.s,t),r=ga(di.l,Ns.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new rt;rt.NAMES=Lf;var Aa=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new rt(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ii=class extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qi,this.environmentIntensity=1,this.environmentRotation=new Qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},fi=new B,Yi=new B,hu=new B,Zi=new B,gr=new B,xr=new B,Sd=new B,du=new B,fu=new B,pu=new B,mu=new Rt,gu=new Rt,xu=new Rt,Ea=class i{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),fi.subVectors(e,t),s.cross(fi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){fi.subVectors(s,t),Yi.subVectors(n,t),hu.subVectors(e,t);let a=fi.dot(fi),o=fi.dot(Yi),l=fi.dot(hu),c=Yi.dot(Yi),u=Yi.dot(hu),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-o*u)*d,m=(a*u-o*l)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Zi)===null?!1:Zi.x>=0&&Zi.y>=0&&Zi.x+Zi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Zi.x),l.addScaledVector(a,Zi.y),l.addScaledVector(o,Zi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return mu.setScalar(0),gu.setScalar(0),xu.setScalar(0),mu.fromBufferAttribute(e,t),gu.fromBufferAttribute(e,n),xu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(mu,r.x),a.addScaledVector(gu,r.y),a.addScaledVector(xu,r.z),a}static isFrontFacing(e,t,n,s){return fi.subVectors(n,t),Yi.subVectors(e,t),fi.cross(Yi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fi.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),fi.cross(Yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;gr.subVectors(s,n),xr.subVectors(r,n),du.subVectors(e,n);let l=gr.dot(du),c=xr.dot(du);if(l<=0&&c<=0)return t.copy(n);fu.subVectors(e,s);let u=gr.dot(fu),h=xr.dot(fu);if(u>=0&&h<=u)return t.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(gr,a);pu.subVectors(e,r);let f=gr.dot(pu),m=xr.dot(pu);if(m>=0&&f<=m)return t.copy(r);let y=f*c-l*m;if(y<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(xr,o);let g=u*m-f*h;if(g<=0&&h-u>=0&&f-m>=0)return Sd.subVectors(r,s),o=(h-u)/(h-u+(f-m)),t.copy(s).addScaledVector(Sd,o);let x=1/(g+y+d);return a=y*x,o=d*x,t.copy(n).addScaledVector(gr,a).addScaledVector(xr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Fn=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(pi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(pi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=pi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,pi):pi.fromBufferAttribute(r,a),pi.applyMatrix4(e.matrixWorld),this.expandByPoint(pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),No.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),No.copy(n.boundingBox)),No.applyMatrix4(e.matrixWorld),this.union(No)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,pi),pi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ca),Uo.subVectors(this.max,ca),yr.subVectors(e.a,ca),vr.subVectors(e.b,ca),_r.subVectors(e.c,ca),!yu(r0,yr,vr,_r,Uo)))return!1;ys.subVectors(vr,yr),vs.subVectors(_r,vr),Us.subVectors(yr,_r);let t=[0,-ys.z,ys.y,0,-vs.z,vs.y,0,-Us.z,Us.y,ys.z,0,-ys.x,vs.z,0,-vs.x,Us.z,0,-Us.x,-ys.y,ys.x,0,-vs.y,vs.x,0,-Us.y,Us.x,0];return yu(t,yr,vr,_r,Uo)?(Bo.crossVectors(ys,vs),t=[Bo.x,Bo.y,Bo.z],yu(t,yr,vr,_r,Uo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ji=[new B,new B,new B,new B,new B,new B,new B,new B],pi=new B,No=new Fn,yr=new B,vr=new B,_r=new B,ys=new B,vs=new B,Us=new B,ca=new B,Uo=new B,Bo=new B,Bs=new B,r0=[1,0,0,0,1,0,0,0,1];function yu(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Bs.fromArray(i,r);let o=s.x*Math.abs(Bs.x)+s.y*Math.abs(Bs.y)+s.z*Math.abs(Bs.z),l=e.dot(Bs),c=t.dot(Bs),u=n.dot(Bs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Qt=new B,Oo=new Se,a0=0,Ln=class extends Di{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:a0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Tf,this.updateRanges=[],this.gpuType=Rn,this.version=0,this._normalizationScale=e!==void 0?dh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Oo.fromBufferAttribute(this,t),Oo.applyMatrix3(e),this.setXY(t,Oo.x,Oo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Df(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):If(e,this.array)}};var Nr=class extends Ln{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ur=class extends Ln{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var xt=class extends Ln{constructor(e,t,n){super(new Float32Array(e),t,n)}},o0=new Fn,ua=new B,vu=new B,es=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):o0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ua.subVectors(e,this.center);let t=ua.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ua,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ua.copy(e.center).add(vu)),this.expandByPoint(ua.copy(e.center).sub(vu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},l0=0,ei=new Mt,_u=new sn,Sr=new B,Gn=new Fn,ha=new Fn,Ti=new B,Ho=new B,Vo=new B,Ot=class i extends Di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:l0++}),this.uuid=er(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Dm(e)?Ur:Nr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ut().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ei.makeRotationFromQuaternion(e),this.applyMatrix4(ei),this}rotateX(e){return ei.makeRotationX(e),this.applyMatrix4(ei),this}rotateY(e){return ei.makeRotationY(e),this.applyMatrix4(ei),this}rotateZ(e){return ei.makeRotationZ(e),this.applyMatrix4(ei),this}translate(e,t,n){return ei.makeTranslation(e,t,n),this.applyMatrix4(ei),this}scale(e,t,n){return ei.makeScale(e,t,n),this.applyMatrix4(ei),this}lookAt(e){return _u.lookAt(e),_u.updateMatrix(),this.applyMatrix4(_u.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Sr).negate(),this.translate(Sr.x,Sr.y,Sr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new xt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ct("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Gn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ho.addVectors(this.boundingBox.min,Gn.min),Vo.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(Ho),this.boundingBox.expandByPoint(Vo)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&lt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new es);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let n=this.boundingSphere.center;if(Gn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ha.setFromBufferAttribute(o),this.morphTargetsRelative?(Ho.addVectors(Gn.min,ha.min),Vo.addVectors(Gn.max,ha.max),Gn.expandByPoint(Ho),Gn.expandByPoint(Vo)):(Gn.expandByPoint(ha.min),Gn.expandByPoint(ha.max))}Gn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ti.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ti));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ti.fromBufferAttribute(o,c),l&&(Sr.fromBufferAttribute(e,c),Ti.add(Sr)),s=Math.max(s,n.distanceToSquared(Ti))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&lt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){lt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ln(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new B,l[D]=new B;let u=new B,h=new B,d=new B,f=new Se,m=new Se,y=new Se,g=new B,x=new B;function v(D,w,R){c[D]=c[w]=c[R]=1,u.fromBufferAttribute(n,D),h.fromBufferAttribute(n,w),d.fromBufferAttribute(n,R),f.fromBufferAttribute(r,D),m.fromBufferAttribute(r,w),y.fromBufferAttribute(r,R),h.sub(u),d.sub(u),m.sub(f),y.sub(f);let I=1/(m.x*y.y-y.x*m.y);isFinite(I)&&(g.copy(h).multiplyScalar(y.y).addScaledVector(d,-m.y).multiplyScalar(I),x.copy(d).multiplyScalar(m.x).addScaledVector(h,-y.x).multiplyScalar(I),o[D].add(g),o[w].add(g),o[R].add(g),l[D].add(x),l[w].add(x),l[R].add(x))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let D=0,w=b.length;D<w;++D){let R=b[D],I=R.start,L=R.count;for(let N=I,O=Math.min(e.count,I+L);N<O;N+=3)v(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let S=new B,A=new B,_=new B,p=new B;function M(D){_.fromBufferAttribute(s,D),p.copy(_);let w=o[D];S.copy(w),S.sub(_.multiplyScalar(_.dot(w))).normalize(),S.lengthSq()===0&&(Math.abs(p.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(p,S).normalize()),A.crossVectors(p,w);let I=A.dot(l[D])<0?-1:1;a.setXYZW(D,S.x,S.y,S.z,I)}for(let D=0,w=n.count;D<w;++D)c[D]&&M(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ln(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,u=new B,h=new B;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),y=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,g),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),o.add(u),l.add(u),c.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ti.fromBufferAttribute(e,t),Ti.normalize(),e.setXYZ(t,Ti.x,Ti.y,Ti.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u),f=0,m=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*u;for(let x=0;x<u;x++)d[m++]=c[f++]}return new Ln(d,u,h)}if(this.index===null)return ct("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Su=new B,c0=new B,u0=new ut,Wn=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Su.subVectors(n,t).cross(c0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Su),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||u0.getNormalMatrix(e),s=this.coplanarPoint(Su).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},h0=0,ts=class extends Di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:h0++}),this.uuid=er(),this.name="",this.type="Material",this.blending=Wr,this.side=Ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wu,this.blendDst=qu,this.blendEquation=Ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new rt(0,0,0),this.blendAlpha=0,this.depthFunc=Cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_f,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ul,this.stencilZFail=ul,this.stencilZPass=ul,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ct(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ct(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new rt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Wn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Se().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Se().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var $i=new B,Mu=new B,ko=new B,zo=new B,Ta=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=$i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($i.copy(this.origin).addScaledVector(this.direction,t),$i.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Mu.copy(e).add(t).multiplyScalar(.5),ko.copy(t).sub(e).normalize(),zo.copy(this.origin).sub(Mu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ko),o=zo.dot(this.direction),l=-zo.dot(ko),c=zo.lengthSq(),u=Math.abs(1-a*a),h,d,f,m;if(u>0)if(h=a*l-o,d=a*o-l,m=r*u,h>=0)if(d>=-m)if(d<=m){let y=1/u;h*=y,d*=y,f=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d<=-m?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=m?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Mu).addScaledVector(ko,d),f}intersectSphere(e,t){if(e.radius<0)return null;$i.subVectors(e.center,this.origin);let n=$i.dot(this.direction),s=$i.dot($i)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,$i)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-a.x,d=e.y-a.y,f=e.z-a.z,m=t.x-a.x,y=t.y-a.y,g=t.z-a.z,x=n.x-a.x,v=n.y-a.y,b=n.z-a.z,S=Math.abs(l),A=Math.abs(c),_=Math.abs(u),p,M,D,w,R,I,L,N,O,W,k,q;if(S>=A&&S>=_?(D=l,I=h,O=m,q=x,l>=0?(p=c,M=u,w=d,R=f,L=y,N=g,W=v,k=b):(p=u,M=c,w=f,R=d,L=g,N=y,W=b,k=v)):A>=_?(D=c,I=d,O=y,q=v,c>=0?(p=u,M=l,w=f,R=h,L=g,N=m,W=b,k=x):(p=l,M=u,w=h,R=f,L=m,N=g,W=x,k=b)):(D=u,I=f,O=g,q=b,u>=0?(p=l,M=c,w=h,R=d,L=m,N=y,W=x,k=v):(p=c,M=l,w=d,R=h,L=y,N=m,W=v,k=x)),D===0)return null;let V=p/D,Q=M/D,j=1/D,he=w-V*I,Le=R-Q*I,Y=L-V*O,_e=N-Q*O,be=W-V*q,ie=k-Q*q,ne=be*_e-ie*Y,Ae=he*ie-Le*be,je=Y*Le-_e*he;if(s){if(ne<0||Ae<0||je<0)return null}else if((ne<0||Ae<0||je<0)&&(ne>0||Ae>0||je>0))return null;let Fe=ne+Ae+je;if(Fe===0)return null;let qe=j*(ne*I+Ae*O+je*q);return(Fe>0?qe<0:qe>0)?null:this.at(qe/Fe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ft=class extends ts{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qi,this.combine=Xu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Md=new Mt,Os=new Ta,Go=new es,bd=new B,Wo=new B,qo=new B,Xo=new B,Ad=new B,Ed=new B,Td=new B,Yo=new Se,Zo=new Se,Jo=new Se,bu=new Rt,$o=new Rt,wd=new B,Ko=new B,It=class extends sn{constructor(e=new Ot,t=new Ft){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){$o.setScalar(0);for(let c=0,u=a.length;c<u;c++){let h=l[c];h!==0&&(bu.fromBufferAttribute(a[c],t),o?$o.addScaledVector(bu,h):$o.addScaledVector(bu.sub(n),h))}n.add($o)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Go.copy(n.boundingSphere),Go.applyMatrix4(r),Os.copy(e.ray).recast(e.near),!(Go.containsPoint(Os.origin)===!1&&(Os.intersectSphere(Go,bd)===null||Os.origin.distanceToSquared(bd)>(e.far-e.near)**2))&&(Md.copy(r).invert(),Os.copy(e.ray).applyMatrix4(Md),!(n.boundingBox!==null&&Os.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Os)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,y=d.length;m<y;m++){let g=d[m],x=a[g.materialIndex],v=Math.max(g.start,f.start),b=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let S=v,A=b;S<A;S+=3){let _=o.getX(S),p=o.getX(S+1),M=o.getX(S+2);s=jo(this,x,e,n,c,u,h,_,p,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let g=m,x=y;g<x;g+=3){let v=o.getX(g),b=o.getX(g+1),S=o.getX(g+2);s=jo(this,a,e,n,c,u,h,v,b,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,y=d.length;m<y;m++){let g=d[m],x=a[g.materialIndex],v=Math.max(g.start,f.start),b=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let S=v,A=b;S<A;S+=3){let _=S,p=S+1,M=S+2;s=jo(this,x,e,n,c,u,h,_,p,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let g=m,x=y;g<x;g+=3){let v=g,b=g+1,S=g+2;s=jo(this,a,e,n,c,u,h,v,b,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function d0(i,e,t,n,s,r,a,o){let l;if(e.side===Cn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Ts,o),l===null)return null;Ko.copy(o),Ko.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ko);return c<t.near||c>t.far?null:{distance:c,point:Ko.clone(),object:i}}function jo(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Wo),i.getVertexAttribute("position",l,qo),i.getVertexAttribute("position",c,Xo);let u=d0(i,e,t,n,Wo,qo,Xo,wd);if(u){let h=new B;Ea.getBarycoord(wd,Wo,qo,Xo,h),s&&(i.getVertexAttribute("uv",o,Yo),i.getVertexAttribute("uv",l,Zo),i.getVertexAttribute("uv",c,Jo),u.uv=new Se().addScaledVector(Yo,h.x).addScaledVector(Zo,h.y).addScaledVector(Jo,h.z)),r&&(i.getVertexAttribute("uv1",o,Yo),i.getVertexAttribute("uv1",l,Zo),i.getVertexAttribute("uv1",c,Jo),u.uv1=new Se().addScaledVector(Yo,h.x).addScaledVector(Zo,h.y).addScaledVector(Jo,h.z)),a&&(i.getVertexAttribute("normal",o,Ad),i.getVertexAttribute("normal",l,Ed),i.getVertexAttribute("normal",c,Td),u.normal=new B().addScaledVector(Ad,h.x).addScaledVector(Ed,h.y).addScaledVector(Td,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new B,materialIndex:0};Ea.getNormal(Wo,qo,Xo,d.normal),u.face=d,u.barycoord=h}return u}var wa=class extends _n{constructor(e=null,t=1,n=1,s,r,a,o,l,c=kt,u=kt,h,d){super(null,a,o,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Br=class extends Ln{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Mr=new Mt,Cd=new Mt,Qo=[],Rd=new Fn,f0=new Mt,da=new It,fa=new es,Vs=class extends It{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Br(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,f0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Fn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Mr),Rd.copy(e.boundingBox).applyMatrix4(Mr),this.boundingBox.union(Rd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new es),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Mr),fa.copy(e.boundingSphere).applyMatrix4(Mr),this.boundingSphere.union(fa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(da.geometry=this.geometry,da.material=this.material,da.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fa.copy(this.boundingSphere),fa.applyMatrix4(n),e.ray.intersectsSphere(fa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Mr),Cd.multiplyMatrices(n,Mr),da.matrixWorld=Cd,da.raycast(e,Qo);for(let a=0,o=Qo.length;a<o;a++){let l=Qo[a];l.instanceId=r,l.object=this,t.push(l)}Qo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Br(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new wa(new Float32Array(s*this.count),s,this.count,Jl,Rn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Hs=new es,p0=new Se(.5,.5),el=new B,Ss=class{constructor(e=new Wn,t=new Wn,n=new Wn,s=new Wn,r=new Wn,a=new Wn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ti,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],m=r[8],y=r[9],g=r[10],x=r[11],v=r[12],b=r[13],S=r[14],A=r[15];if(s[0].setComponents(c-a,f-u,x-m,A-v).normalize(),s[1].setComponents(c+a,f+u,x+m,A+v).normalize(),s[2].setComponents(c+o,f+h,x+y,A+b).normalize(),s[3].setComponents(c-o,f-h,x-y,A-b).normalize(),n)s[4].setComponents(l,d,g,S).normalize(),s[5].setComponents(c-l,f-d,x-g,A-S).normalize();else if(s[4].setComponents(c-l,f-d,x-g,A-S).normalize(),t===ti)s[5].setComponents(c+l,f+d,x+g,A+S).normalize();else if(t===Rr)s[5].setComponents(l,d,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Hs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hs)}intersectsSprite(e){Hs.center.set(0,0,0);let t=p0.distanceTo(e.center);return Hs.radius=.7071067811865476+t,Hs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(el.x=s.normal.x>0?e.max.x:e.min.x,el.y=s.normal.y>0?e.max.y:e.min.y,el.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(el)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Pd=new Mt,Al=class i{constructor(){this.coordinateSystem=ti,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Pd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ss),n[s].setFromProjectionMatrix(Pd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ss),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Or=class extends ts{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new rt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Dd=new Mt,Iu=new Ta,tl=new es,nl=new B,ks=class extends sn{constructor(e=new Ot,t=new Or){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),tl.copy(n.boundingSphere),tl.applyMatrix4(s),tl.radius+=r,e.ray.intersectsSphere(tl)===!1)return;Dd.copy(s).invert(),Iu.copy(e.ray).applyMatrix4(Dd);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=d,y=f;m<y;m++){let g=c.getX(m);nl.fromBufferAttribute(h,g),Id(nl,g,l,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let m=d,y=f;m<y;m++)nl.fromBufferAttribute(h,m),Id(nl,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Id(i,e,t,n,s,r,a){let o=Iu.distanceSqToPoint(i);if(o<t){let l=new B;Iu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ca=class extends _n{constructor(e=[],t=ss,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},zs=class extends _n{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ns=class extends _n{constructor(e,t,n=gi,s,r,a,o=kt,l=kt,c,u=Pi,h=1){if(u!==Pi&&u!==Ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Lr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ra=class extends ns{constructor(e,t=gi,n=ss,s,r,a=kt,o=kt,l,c=Pi){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Pa=class extends _n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Sn=class i extends Ot{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new xt(c,3)),this.setAttribute("normal",new xt(u,3)),this.setAttribute("uv",new xt(h,2));function m(y,g,x,v,b,S,A,_,p,M,D){let w=S/p,R=A/M,I=S/2,L=A/2,N=_/2,O=p+1,W=M+1,k=0,q=0,V=new B;for(let Q=0;Q<W;Q++){let j=Q*R-L;for(let he=0;he<O;he++){let Le=he*w-I;V[y]=Le*v,V[g]=j*b,V[x]=N,c.push(V.x,V.y,V.z),V[y]=0,V[g]=0,V[x]=_>0?1:-1,u.push(V.x,V.y,V.z),h.push(he/p),h.push(1-Q/M),k+=1}}for(let Q=0;Q<M;Q++)for(let j=0;j<p;j++){let he=d+j+O*Q,Le=d+j+O*(Q+1),Y=d+(j+1)+O*(Q+1),_e=d+(j+1)+O*Q;l.push(he,Le,_e),l.push(Le,Y,_e),q+=6}o.addGroup(f,q,D),f+=q,d+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var hn=class i extends Ot{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new B,u=new Se;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let f=n+h/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[d]/e+1)/2,u.y=(a[d+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new xt(a,3)),this.setAttribute("normal",new xt(o,3)),this.setAttribute("uv",new xt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},dn=class i extends Ot{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],m=0,y=[],g=n/2,x=0;v(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new xt(h,3)),this.setAttribute("normal",new xt(d,3)),this.setAttribute("uv",new xt(f,2));function v(){let S=new B,A=new B,_=0,p=(t-e)/n;for(let M=0;M<=r;M++){let D=[],w=M/r,R=w*(t-e)+e;for(let I=0;I<=s;I++){let L=I/s,N=L*l+o,O=Math.sin(N),W=Math.cos(N);A.x=R*O,A.y=-w*n+g,A.z=R*W,h.push(A.x,A.y,A.z),S.set(O,p,W).normalize(),d.push(S.x,S.y,S.z),f.push(L,1-w),D.push(m++)}y.push(D)}for(let M=0;M<s;M++)for(let D=0;D<r;D++){let w=y[D][M],R=y[D+1][M],I=y[D+1][M+1],L=y[D][M+1];(e>0||D!==0)&&(u.push(w,R,L),_+=3),(t>0||D!==r-1)&&(u.push(R,I,L),_+=3)}c.addGroup(x,_,0),x+=_}function b(S){let A=m,_=new Se,p=new B,M=0,D=S===!0?e:t,w=S===!0?1:-1;for(let I=1;I<=s;I++)h.push(0,g*w,0),d.push(0,w,0),f.push(.5,.5),m++;let R=m;for(let I=0;I<=s;I++){let N=I/s*l+o,O=Math.cos(N),W=Math.sin(N);p.x=D*W,p.y=g*w,p.z=D*O,h.push(p.x,p.y,p.z),d.push(0,w,0),_.x=O*.5+.5,_.y=W*.5*w+.5,f.push(_.x,_.y),m++}for(let I=0;I<s;I++){let L=A+I,N=R+I;S===!0?u.push(N,N+1,L):u.push(N+1,N,L),M+=3}c.addGroup(x,M,S===!0?1:2),x+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ct("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],d=n[s+1]-u,f=(a-u)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Se:new B);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new B,s=[],r=[],a=[],o=new B,l=new Mt;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new B)}r[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(yt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(yt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Hr=class extends qn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Se){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},El=class extends Hr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function fh(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let d=(a-r)/c-(o-r)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+h)+(l-o)/h;d*=u,f*=u,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Ld=new B,Fd=new B,Au=new fh,Eu=new fh,Tu=new fh,Gs=class extends qn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new B){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Fd.subVectors(s[0],s[1]).add(s[0]),c=Fd);let h=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Ld.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Ld),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(h),f),y=Math.pow(h.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(u),f);y<1e-4&&(y=1),m<1e-4&&(m=y),g<1e-4&&(g=y),Au.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,m,y,g),Eu.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,m,y,g),Tu.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,m,y,g)}else this.curveType==="catmullrom"&&(Au.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),Eu.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),Tu.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(Au.calc(l),Eu.calc(l),Tu.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new B().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Nd(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function m0(i,e){let t=1-i;return t*t*e}function g0(i,e){return 2*(1-i)*i*e}function x0(i,e){return i*i*e}function xa(i,e,t,n){return m0(i,e)+g0(i,t)+x0(i,n)}function y0(i,e){let t=1-i;return t*t*t*e}function v0(i,e){let t=1-i;return 3*t*t*i*e}function _0(i,e){return 3*(1-i)*i*i*e}function S0(i,e){return i*i*i*e}function ya(i,e,t,n,s){return y0(i,e)+v0(i,t)+_0(i,n)+S0(i,s)}var Da=class extends qn{constructor(e=new Se,t=new Se,n=new Se,s=new Se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Se){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ya(e,s.x,r.x,a.x,o.x),ya(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Tl=class extends qn{constructor(e=new B,t=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new B){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ya(e,s.x,r.x,a.x,o.x),ya(e,s.y,r.y,a.y,o.y),ya(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ia=class extends qn{constructor(e=new Se,t=new Se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Se){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wl=class extends qn{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},La=class extends qn{constructor(e=new Se,t=new Se,n=new Se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Se){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(xa(e,s.x,r.x,a.x),xa(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cl=class extends qn{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(xa(e,s.x,r.x,a.x),xa(e,s.y,r.y,a.y),xa(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fa=class extends qn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Se){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(Nd(o,l.x,c.x,u.x,h.x),Nd(o,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Se().fromArray(s))}return this}},Lu=Object.freeze({__proto__:null,ArcCurve:El,CatmullRomCurve3:Gs,CubicBezierCurve:Da,CubicBezierCurve3:Tl,EllipseCurve:Hr,LineCurve:Ia,LineCurve3:wl,QuadraticBezierCurve:La,QuadraticBezierCurve3:Cl,SplineCurve:Fa}),Rl=class extends qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Lu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Lu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Li=class extends Rl{constructor(e){super(),this.type="Path",this.currentPoint=new Se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ia(this.currentPoint.clone(),new Se(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new La(this.currentPoint.clone(),new Se(e,t),new Se(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Da(this.currentPoint.clone(),new Se(e,t),new Se(n,s),new Se(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Fa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Hr(e,t,n,s,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Nn=class extends Li{constructor(e){super(e),this.uuid=er(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Li().fromJSON(s))}return this}};function M0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Ff(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=w0(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let u=o,h=l;for(let d=t;d<s;d+=t){let f=i[d],m=i[d+1];f<o&&(o=f),m<l&&(l=m),f>u&&(u=f),m>h&&(h=m)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return Na(r,a,t,o,l,c,0),a}function Ff(i,e,t,n,s){let r;if(s===O0(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Ud(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Ud(a/n|0,i[a],i[a+1],r);return r&&Vr(r,r.next)&&(Ba(r),r=r.next),r}function Ws(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Vr(t,t.next)||Vt(t.prev,t,t.next)===0)){if(Ba(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Na(i,e,t,n,s,r,a){if(!i)return;!a&&r&&I0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?A0(i,n,s,r):b0(i)){e.push(l.i,i.i,c.i),Ba(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=E0(Ws(i),e),Na(i,e,t,n,s,r,2)):a===2&&T0(i,e,t,n,s,r):Na(Ws(i),e,t,n,s,r,1);break}}}function b0(i){let e=i.prev,t=i,n=i.next;if(Vt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(s,r,a),h=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),m=n.next;for(;m!==e;){if(m.x>=u&&m.x<=d&&m.y>=h&&m.y<=f&&pa(s,o,r,l,a,c,m.x,m.y)&&Vt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function A0(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Vt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,h=r.y,d=a.y,f=Math.min(o,l,c),m=Math.min(u,h,d),y=Math.max(o,l,c),g=Math.max(u,h,d),x=Fu(f,m,e,t,n),v=Fu(y,g,e,t,n),b=i.prevZ,S=i.nextZ;for(;b&&b.z>=x&&S&&S.z<=v;){if(b.x>=f&&b.x<=y&&b.y>=m&&b.y<=g&&b!==s&&b!==a&&pa(o,u,l,h,c,d,b.x,b.y)&&Vt(b.prev,b,b.next)>=0||(b=b.prevZ,S.x>=f&&S.x<=y&&S.y>=m&&S.y<=g&&S!==s&&S!==a&&pa(o,u,l,h,c,d,S.x,S.y)&&Vt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;b&&b.z>=x;){if(b.x>=f&&b.x<=y&&b.y>=m&&b.y<=g&&b!==s&&b!==a&&pa(o,u,l,h,c,d,b.x,b.y)&&Vt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;S&&S.z<=v;){if(S.x>=f&&S.x<=y&&S.y>=m&&S.y<=g&&S!==s&&S!==a&&pa(o,u,l,h,c,d,S.x,S.y)&&Vt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function E0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Vr(n,s)&&Uf(n,t,t.next,s)&&Ua(n,s)&&Ua(s,n)&&(e.push(n.i,t.i,s.i),Ba(t),Ba(t.next),t=i=s),t=t.next}while(t!==i);return Ws(t)}function T0(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&N0(a,o)){let l=Bf(a,o);a=Ws(a,a.next),l=Ws(l,l.next),Na(a,e,t,n,s,r,0),Na(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function w0(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Ff(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(F0(c))}s.sort(C0);for(let r=0;r<s.length;r++)t=R0(s[r],t);return t}function C0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function R0(i,e){let t=P0(i,e);if(!t)return e;let n=Bf(t,i);return Ws(n,n.next),Ws(t,t.next)}function P0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Vr(i,t))return t;do{if(Vr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,a=t.x<t.next.x?t:t.next,h===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Nf(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);Ua(t,i)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&D0(a,t)))&&(a=t,u=h)}t=t.next}while(t!==o);return a}function D0(i,e){return Vt(i.prev,i,e.prev)<0&&Vt(e.next,i,i.next)<0}function I0(i,e,t,n){let s=i;do s.z===0&&(s.z=Fu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,L0(s)}function L0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Fu(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function F0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Nf(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function pa(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Nf(i,e,t,n,s,r,a,o)}function N0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!U0(i,e)&&(Ua(i,e)&&Ua(e,i)&&B0(i,e)&&(Vt(i.prev,i,e.prev)||Vt(i,e.prev,e))||Vr(i,e)&&Vt(i.prev,i,i.next)>0&&Vt(e.prev,e,e.next)>0)}function Vt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Vr(i,e){return i.x===e.x&&i.y===e.y}function Uf(i,e,t,n){let s=sl(Vt(i,e,t)),r=sl(Vt(i,e,n)),a=sl(Vt(t,n,i)),o=sl(Vt(t,n,e));return!!(s!==r&&a!==o||s===0&&il(i,t,e)||r===0&&il(i,n,e)||a===0&&il(t,i,n)||o===0&&il(t,e,n))}function il(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function sl(i){return i>0?1:i<0?-1:0}function U0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Uf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ua(i,e){return Vt(i.prev,i,i.next)<0?Vt(i,e,i.next)>=0&&Vt(i,i.prev,e)>=0:Vt(i,e,i.prev)<0||Vt(i,i.next,e)<0}function B0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Bf(i,e){let t=Nu(i.i,i.x,i.y),n=Nu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Ud(i,e,t,n){let s=Nu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ba(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Nu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function O0(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Uu=class{static triangulate(e,t,n=2){return M0(e,t,n)}},Ri=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Bd(e),Od(n,e);let a=e.length;t.forEach(Bd);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Od(n,t[l]);let o=Uu.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Bd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Od(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var wn=class i extends Ot{constructor(e=new Nn([new Se(.5,.5),new Se(-.5,.5),new Se(-.5,-.5),new Se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new xt(s,3)),this.setAttribute("uv",new xt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:H0,b,S=!1,A,_,p,M;if(x){b=x.getSpacedPoints(u),S=!0,d=!1;let ae=x.isCatmullRomCurve3?x.closed:!1;A=x.computeFrenetFrames(u,ae),_=new B,p=new B,M=new B}d||(g=0,f=0,m=0,y=0);let D=o.extractPoints(c),w=D.shape,R=D.holes;!Ri.isClockWise(w)&&(w=w.reverse());for(let ae=0,ge=R.length;ae<ge;ae++){let ve=R[ae];Ri.isClockWise(ve)&&(R[ae]=ve.reverse())}function L(ae){let ve=10000000000000001e-36,Be=ae[0];for(let we=1;we<=ae.length;we++){let Ze=we%ae.length,Xe=ae[Ze],dt=Xe.x-Be.x,pt=Xe.y-Be.y,bt=dt*dt+pt*pt,H=Math.max(Math.abs(Xe.x),Math.abs(Xe.y),Math.abs(Be.x),Math.abs(Be.y)),ce=ve*H*H;if(bt<=ce){ae.splice(Ze,1),we--;continue}Be=Xe}}L(w),R.forEach(L);let N=R.length,O=w;for(let ae=0;ae<N;ae++){let ge=R[ae];w=w.concat(ge)}function W(ae,ge,ve){return ge||lt("ExtrudeGeometry: vec does not exist"),ae.clone().addScaledVector(ge,ve)}let k=w.length;function q(ae,ge,ve){let Be,we,Ze,Xe=ae.x-ge.x,dt=ae.y-ge.y,pt=ve.x-ae.x,bt=ve.y-ae.y,H=Xe*Xe+dt*dt,ce=Xe*bt-dt*pt;if(Math.abs(ce)>Number.EPSILON){let fe=Math.sqrt(H),Oe=Math.sqrt(pt*pt+bt*bt),le=ge.x-dt/fe,et=ge.y+Xe/fe,Ie=ve.x-bt/Oe,Ue=ve.y+pt/Oe,P=((Ie-le)*bt-(Ue-et)*pt)/(Xe*bt-dt*pt);Be=le+Xe*P-ae.x,we=et+dt*P-ae.y;let E=Be*Be+we*we;if(E<=2)return new Se(Be,we);Ze=Math.sqrt(E/2)}else{let fe=!1;Xe>Number.EPSILON?pt>Number.EPSILON&&(fe=!0):Xe<-Number.EPSILON?pt<-Number.EPSILON&&(fe=!0):Math.sign(dt)===Math.sign(bt)&&(fe=!0),fe?(Be=-dt,we=Xe,Ze=Math.sqrt(H)):(Be=Xe,we=dt,Ze=Math.sqrt(H/2))}return new Se(Be/Ze,we/Ze)}let V=[];for(let ae=0,ge=O.length,ve=ge-1,Be=ae+1;ae<ge;ae++,ve++,Be++)ve===ge&&(ve=0),Be===ge&&(Be=0),V[ae]=q(O[ae],O[ve],O[Be]);let Q=[],j,he=V.concat();for(let ae=0,ge=N;ae<ge;ae++){let ve=R[ae];j=[];for(let Be=0,we=ve.length,Ze=we-1,Xe=Be+1;Be<we;Be++,Ze++,Xe++)Ze===we&&(Ze=0),Xe===we&&(Xe=0),j[Be]=q(ve[Be],ve[Ze],ve[Xe]);Q.push(j),he=he.concat(j)}let Le;if(g===0)Le=Ri.triangulateShape(O,R);else{let ae=[],ge=[];for(let ve=0;ve<g;ve++){let Be=ve/g,we=f*Math.cos(Be*Math.PI/2),Ze=m*Math.sin(Be*Math.PI/2)+y;for(let Xe=0,dt=O.length;Xe<dt;Xe++){let pt=W(O[Xe],V[Xe],Ze);Ae(pt.x,pt.y,-we),Be===0&&ae.push(pt)}for(let Xe=0,dt=N;Xe<dt;Xe++){let pt=R[Xe];j=Q[Xe];let bt=[];for(let H=0,ce=pt.length;H<ce;H++){let fe=W(pt[H],j[H],Ze);Ae(fe.x,fe.y,-we),Be===0&&bt.push(fe)}Be===0&&ge.push(bt)}}Le=Ri.triangulateShape(ae,ge)}let Y=Le.length,_e=m+y;for(let ae=0;ae<k;ae++){let ge=d?W(w[ae],he[ae],_e):w[ae];S?(p.copy(A.normals[0]).multiplyScalar(ge.x),_.copy(A.binormals[0]).multiplyScalar(ge.y),M.copy(b[0]).add(p).add(_),Ae(M.x,M.y,M.z)):Ae(ge.x,ge.y,0)}for(let ae=1;ae<=u;ae++)for(let ge=0;ge<k;ge++){let ve=d?W(w[ge],he[ge],_e):w[ge];S?(p.copy(A.normals[ae]).multiplyScalar(ve.x),_.copy(A.binormals[ae]).multiplyScalar(ve.y),M.copy(b[ae]).add(p).add(_),Ae(M.x,M.y,M.z)):Ae(ve.x,ve.y,h/u*ae)}for(let ae=g-1;ae>=0;ae--){let ge=ae/g,ve=f*Math.cos(ge*Math.PI/2),Be=m*Math.sin(ge*Math.PI/2)+y;for(let we=0,Ze=O.length;we<Ze;we++){let Xe=W(O[we],V[we],Be);Ae(Xe.x,Xe.y,h+ve)}for(let we=0,Ze=R.length;we<Ze;we++){let Xe=R[we];j=Q[we];for(let dt=0,pt=Xe.length;dt<pt;dt++){let bt=W(Xe[dt],j[dt],Be);S?Ae(bt.x,bt.y+b[u-1].y,b[u-1].x+ve):Ae(bt.x,bt.y,h+ve)}}}be(),ie();function be(){let ae=s.length/3;if(d){let ge=0,ve=k*ge;for(let Be=0;Be<Y;Be++){let we=Le[Be];je(we[2]+ve,we[1]+ve,we[0]+ve)}ge=u+g*2,ve=k*ge;for(let Be=0;Be<Y;Be++){let we=Le[Be];je(we[0]+ve,we[1]+ve,we[2]+ve)}}else{for(let ge=0;ge<Y;ge++){let ve=Le[ge];je(ve[2],ve[1],ve[0])}for(let ge=0;ge<Y;ge++){let ve=Le[ge];je(ve[0]+k*u,ve[1]+k*u,ve[2]+k*u)}}n.addGroup(ae,s.length/3-ae,0)}function ie(){let ae=s.length/3,ge=0;ne(O,ge),ge+=O.length;for(let ve=0,Be=R.length;ve<Be;ve++){let we=R[ve];ne(we,ge),ge+=we.length}n.addGroup(ae,s.length/3-ae,1)}function ne(ae,ge){let ve=ae.length;for(;--ve>=0;){let Be=ve,we=ve-1;we<0&&(we=ae.length-1);for(let Ze=0,Xe=u+g*2;Ze<Xe;Ze++){let dt=k*Ze,pt=k*(Ze+1),bt=ge+Be+dt,H=ge+we+dt,ce=ge+we+pt,fe=ge+Be+pt;Fe(bt,H,ce,fe)}}}function Ae(ae,ge,ve){l.push(ae),l.push(ge),l.push(ve)}function je(ae,ge,ve){qe(ae),qe(ge),qe(ve);let Be=s.length/3,we=v.generateTopUV(n,s,Be-3,Be-2,Be-1);Ne(we[0]),Ne(we[1]),Ne(we[2])}function Fe(ae,ge,ve,Be){qe(ae),qe(ge),qe(Be),qe(ge),qe(ve),qe(Be);let we=s.length/3,Ze=v.generateSideWallUV(n,s,we-6,we-3,we-2,we-1);Ne(Ze[0]),Ne(Ze[1]),Ne(Ze[3]),Ne(Ze[1]),Ne(Ze[2]),Ne(Ze[3])}function qe(ae){s.push(l[ae*3+0]),s.push(l[ae*3+1]),s.push(l[ae*3+2])}function Ne(ae){r.push(ae.x),r.push(ae.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return V0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Lu[s.type]().fromJSON(s)),new i(n,e.options)}},H0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new Se(r,a),new Se(o,l),new Se(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],d=e[s*3],f=e[s*3+1],m=e[s*3+2],y=e[r*3],g=e[r*3+1],x=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new Se(a,1-l),new Se(c,1-h),new Se(d,1-m),new Se(y,1-x)]:[new Se(o,1-l),new Se(u,1-h),new Se(f,1-m),new Se(g,1-x)]}};function V0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var is=class i extends Ot{constructor(e=[new Se(0,-.5),new Se(.5,0),new Se(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=yt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/t,h=new B,d=new Se,f=new B,m=new B,y=new B,g=0,x=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:g=e[v+1].x-e[v].x,x=e[v+1].y-e[v].y,f.x=x*1,f.y=-g,f.z=x*0,y.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:g=e[v+1].x-e[v].x,x=e[v+1].y-e[v].y,f.x=x*1,f.y=-g,f.z=x*0,m.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),l.push(f.x,f.y,f.z),y.copy(m)}for(let v=0;v<=t;v++){let b=n+v*u*s,S=Math.sin(b),A=Math.cos(b);for(let _=0;_<=e.length-1;_++){h.x=e[_].x*S,h.y=e[_].y,h.z=e[_].x*A,a.push(h.x,h.y,h.z),d.x=v/t,d.y=_/(e.length-1),o.push(d.x,d.y);let p=l[3*_+0]*S,M=l[3*_+1],D=l[3*_+0]*A;c.push(p,M,D)}}for(let v=0;v<t;v++)for(let b=0;b<e.length-1;b++){let S=b+v*e.length,A=S,_=S+e.length,p=S+e.length+1,M=S+1;r.push(A,_,M),r.push(p,M,_)}this.setIndex(r),this.setAttribute("position",new xt(a,3)),this.setAttribute("uv",new xt(o,2)),this.setAttribute("normal",new xt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var zt=class i extends Ot{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=e/o,d=t/l,f=[],m=[],y=[],g=[];for(let x=0;x<u;x++){let v=x*d-a;for(let b=0;b<c;b++){let S=b*h-r;m.push(S,-v,0),y.push(0,0,1),g.push(b/o),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let v=0;v<o;v++){let b=v+c*x,S=v+c*(x+1),A=v+1+c*(x+1),_=v+1+c*x;f.push(b,S,_),f.push(S,A,_)}this.setIndex(f),this.setAttribute("position",new xt(m,3)),this.setAttribute("normal",new xt(y,3)),this.setAttribute("uv",new xt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var qs=class i extends Ot{constructor(e=new Nn([new Se(0,.5),new Se(-.5,-.5),new Se(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new xt(s,3)),this.setAttribute("normal",new xt(r,3)),this.setAttribute("uv",new xt(a,2));function c(u){let h=s.length/3,d=u.extractPoints(t),f=d.shape,m=d.holes;Ri.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,x=m.length;g<x;g++){let v=m[g];Ri.isClockWise(v)===!0&&(m[g]=v.reverse())}let y=Ri.triangulateShape(f,m);for(let g=0,x=m.length;g<x;g++){let v=m[g];f=f.concat(v)}for(let g=0,x=f.length;g<x;g++){let v=f[g];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let g=0,x=y.length;g<x;g++){let v=y[g],b=v[0]+h,S=v[1]+h,A=v[2]+h;n.push(b,S,A),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return k0(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function k0(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Xs=class i extends Ot{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new B,d=new B,f=[],m=[],y=[],g=[];for(let x=0;x<=n;x++){let v=[],b=x/n,S=a+b*o,A=e*Math.cos(S),_=Math.sqrt(e*e-A*A),p=0;x===0&&a===0?p=.5/t:x===n&&l===Math.PI&&(p=-.5/t);for(let M=0;M<=t;M++){let D=M/t,w=s+D*r;h.x=-_*Math.cos(w),h.y=A,h.z=_*Math.sin(w),m.push(h.x,h.y,h.z),d.copy(h).normalize(),y.push(d.x,d.y,d.z),g.push(D+p,1-b),v.push(c++)}u.push(v)}for(let x=0;x<n;x++)for(let v=0;v<t;v++){let b=u[x][v+1],S=u[x][v],A=u[x+1][v],_=u[x+1][v+1];(x!==0||a>0)&&f.push(b,S,_),(x!==n-1||l<Math.PI)&&f.push(S,A,_)}this.setIndex(f),this.setAttribute("position",new xt(m,3)),this.setAttribute("normal",new xt(y,3)),this.setAttribute("uv",new xt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Mn=class i extends Ot{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],h=[],d=new B,f=new B,m=new B;for(let y=0;y<=n;y++){let g=a+y/n*o;for(let x=0;x<=s;x++){let v=x/s*r;f.x=(e+t*Math.cos(g))*Math.cos(v),f.y=(e+t*Math.cos(g))*Math.sin(v),f.z=t*Math.sin(g),c.push(f.x,f.y,f.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),m.subVectors(f,d).normalize(),u.push(m.x,m.y,m.z),h.push(x/s),h.push(y/n)}}for(let y=1;y<=n;y++)for(let g=1;g<=s;g++){let x=(s+1)*y+g-1,v=(s+1)*(y-1)+g-1,b=(s+1)*(y-1)+g,S=(s+1)*y+g;l.push(x,v,S),l.push(v,b,S)}this.setIndex(l),this.setAttribute("position",new xt(c,3)),this.setAttribute("normal",new xt(u,3)),this.setAttribute("uv",new xt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function tr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Hd(s))s.isRenderTargetTexture?(ct("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Hd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function bn(i){let e={};for(let t=0;t<i.length;t++){let n=tr(i[t]);for(let s in n)e[s]=n[s]}return e}function Hd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function z0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ph(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:At.workingColorSpace}var Pc={clone:tr,merge:bn},G0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,W0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,en=class extends ts{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=G0,this.fragmentShader=W0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=tr(e.uniforms),this.uniformsGroups=z0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new rt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Se().fromArray(s.value);break;case"v3":this.uniforms[n].value=new B().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Rt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ut().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Mt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Pl=class extends en{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Xn=class extends ts{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rc,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},mi=class extends Xn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Se(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new rt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new rt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new rt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return yt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ni('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ni('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Dl=class extends ts{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Il=class extends ts{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function br(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function rl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ms=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ll=class extends Ms{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ru,endingEnd:Ru}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Pu:r=e,o=2*t-n;break;case Du:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Pu:a=e,l=2*n-t;break;case Du:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),y=m*m,g=y*m,x=-d*g+2*d*y-d*m,v=(1+d)*g+(-1.5-2*d)*y+(-.5+d)*m+1,b=(-1-f)*g+(1.5+f)*y+.5*m,S=f*g-f*y;for(let A=0;A!==o;++A)r[A]=x*a[u+A]+v*a[c+A]+b*a[l+A]+S*a[h+A];return r}},Fl=class extends Ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*h+a[l+d]*u;return r}},Nl=class extends Ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ul=class extends Ms{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let m=(n-t)/(s-t),y=1-m;for(let g=0;g!==o;++g)r[g]=a[c+g]*y+a[l+g]*m;return r}let d=o*2,f=e-1;for(let m=0;m!==o;++m){let y=a[c+m],g=a[l+m],x=f*d+m*2,v=h[x],b=h[x+1],S=e*d+m*2,A=u[S],_=u[S+1],p=X0(n,t,v,A,s);r[m]=Of(p,y,b,_,g)}return r}};function Of(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function q0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function X0(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Of(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=q0(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Yn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=br(t,this.TimeBufferType),this.values=br(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:br(e.times,Array),values:br(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),rl(e.settings)&&(n.settings={inTangents:br(e.settings.inTangents,Array),outTangents:br(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Nl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Fl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ll(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ul(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case va:t=this.InterpolantFactoryMethodDiscrete;break;case _l:t=this.InterpolantFactoryMethodLinear;break;case cl:t=this.InterpolantFactoryMethodSmooth;break;case Cu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ct("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return va;case this.InterpolantFactoryMethodLinear:return _l;case this.InterpolantFactoryMethodSmooth:return cl;case this.InterpolantFactoryMethodBezier:return Cu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;rl(this.settings)&&(Vd(this.settings.inTangents,e),Vd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;rl(this.settings)&&(kd(this.settings.inTangents,e),kd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(lt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(lt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){lt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){lt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Lm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){lt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===cl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let h=o*n,d=h-n,f=h+n;for(let m=0;m!==n;++m){let y=t[h+m];if(y!==t[d+m]||y!==t[f+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,rl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Vd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function kd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Yn.prototype.ValueTypeName="";Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=_l;var bs=class extends Yn{constructor(e,t,n){super(e,t,n)}};bs.prototype.ValueTypeName="bool";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=va;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Bl=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}};Bl.prototype.ValueTypeName="color";var Ol=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}};Ol.prototype.ValueTypeName="number";var Hl=class extends Ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)ii.slerpFlat(r,0,a,c-o,a,c,l);return r}},Oa=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Hl(this.times,this.values,this.getValueSize(),e)}};Oa.prototype.ValueTypeName="quaternion";Oa.prototype.InterpolantFactoryMethodSmooth=void 0;var As=class extends Yn{constructor(e,t,n){super(e,t,n)}};As.prototype.ValueTypeName="string";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=va;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;var Vl=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}};Vl.prototype.ValueTypeName="vector";var hl={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(zd(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!zd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function zd(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var kl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],m=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Hf=new kl,kr=class{constructor(e){this.manager=e!==void 0?e:Hf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};kr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ar=new WeakMap,zl=class extends kr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=hl.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=Ar.get(a);h===void 0&&(h=[],Ar.set(a,h)),h.push({onLoad:t,onError:s})}return a}let o=Pr("img");function l(){u(),t&&t(this);let h=Ar.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}Ar.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),hl.remove(`image:${e}`);let d=Ar.get(this)||[];for(let f=0;f<d.length;f++){let m=d[f];m.onError&&m.onError(h)}Ar.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),hl.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Ha=class extends kr{constructor(e){super(e)}load(e,t,n,s){let r=new _n,a=new zl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Va=class extends sn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new rt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var wu=new Mt,Gd=new B,Wd=new B,ka=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Se(512,512),this.mapType=Un,this.map=null,this.mapPass=null,this.matrix=new Mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ss,this._frameExtents=new Se(1,1),this._viewportCount=1,this._viewports=[new Rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Gd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Gd),Wd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Wd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){wu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(wu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Rr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(wu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},al=new B,ol=new ii,wi=new B,za=class extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Mt,this.projectionMatrix=new Mt,this.projectionMatrixInverse=new Mt,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(al,ol,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(al,ol,wi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(al,ol,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(al,ol,wi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},_s=new B,qd=new Se,Xd=new Se,ln=class extends za{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ir*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ma*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ir*2*Math.atan(Math.tan(ma*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){_s.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_s.x,_s.y).multiplyScalar(-e/_s.z),_s.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_s.x,_s.y).multiplyScalar(-e/_s.z)}getViewSize(e,t){return this.getViewBounds(e,qd,Xd),t.subVectors(Xd,qd)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ma*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Bu=class extends ka{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0}},Ys=class extends Va{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Bu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Zs=class extends za{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ou=class extends ka{constructor(){super(new Zs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Es=class extends Va{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.shadow=new Ou}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Er=-90,Tr=1,zr=class extends sn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ln(Er,Tr,e,t);s.layers=this.layers,this.add(s);let r=new ln(Er,Tr,e,t);r.layers=this.layers,this.add(r);let a=new ln(Er,Tr,e,t);a.layers=this.layers,this.add(a);let o=new ln(Er,Tr,e,t);o.layers=this.layers,this.add(o);let l=new ln(Er,Tr,e,t);l.layers=this.layers,this.add(l);let c=new ln(Er,Tr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ti)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Rr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Gl=class extends ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var mh="\\[\\]\\.:\\/",Y0=new RegExp("["+mh+"]","g"),gh="[^"+mh+"]",Z0="[^"+mh.replace("\\.","")+"]",J0=/((?:WC+[\/:])*)/.source.replace("WC",gh),$0=/(WCOD+)?/.source.replace("WCOD",Z0),K0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gh),j0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gh),Q0=new RegExp("^"+J0+$0+K0+j0+"$"),eg=["material","materials","bones","map"],ll=["__proto__","constructor","prototype"],Hu=class{constructor(e,t,n){let s=n||Bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Bt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Y0,"")}static parseTrackName(e){let t=Q0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);eg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ct("PropertyBinding: No target node found for track: "+this.path+".");return}if(ll.includes(n)||ll.includes(t.objectIndex)||ll.includes(s)||ll.includes(r)){lt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){lt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){lt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){lt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){lt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){lt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;lt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){lt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Bt.Composite=Hu;Bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Bt.prototype.GetterByBindingType=[Bt.prototype._getValue_direct,Bt.prototype._getValue_array,Bt.prototype._getValue_arrayElement,Bt.prototype._getValue_toArray];Bt.prototype.SetterByBindingTypeAndVersioning=[[Bt.prototype._setValue_direct,Bt.prototype._setValue_direct_setNeedsUpdate,Bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_array,Bt.prototype._setValue_array_setNeedsUpdate,Bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_arrayElement,Bt.prototype._setValue_arrayElement_setNeedsUpdate,Bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_fromArray,Bt.prototype._setValue_fromArray_setNeedsUpdate,Bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var tS=new Float32Array(1);var Mh=class Mh{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Mh.prototype.isMatrix2=!0;var Vu=Mh;function xh(i,e,t,n){let s=tg(n);switch(t){case sh:return i*e;case Jl:return i*e/s.components*s.byteLength;case $l:return i*e/s.components*s.byteLength;case Cs:return i*e*2/s.components*s.byteLength;case Kl:return i*e*2/s.components*s.byteLength;case rh:return i*e*3/s.components*s.byteLength;case xi:return i*e*4/s.components*s.byteLength;case jl:return i*e*4/s.components*s.byteLength;case Za:case Ja:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case $a:case Ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ec:case nc:return Math.max(i,16)*Math.max(e,8)/4;case Ql:case tc:return Math.max(i,8)*Math.max(e,8)/2;case ic:case sc:case ac:case oc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case rc:case ja:case lc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case cc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case uc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case hc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case dc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case fc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case pc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case mc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case gc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case xc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case yc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case vc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case _c:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Sc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Mc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case bc:case Ac:case Ec:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Tc:case wc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Qa:case Cc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function tg(i){switch(i){case Un:case eh:return{byteLength:1,components:1};case qr:case th:case Zn:return{byteLength:2,components:1};case Yl:case Zl:return{byteLength:2,components:4};case gi:case Xl:case Rn:return{byteLength:4,components:1};case nh:case ih:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ct("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function op(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function lg(i){let e=new WeakMap;function t(l,c){let u=l.array,h=l.usage,d=u.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,u,h),l.onUploadCallback();let m;if(u instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=i.HALF_FLOAT;else if(u instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=i.SHORT;else if(u instanceof Uint32Array)m=i.UNSIGNED_INT;else if(u instanceof Int32Array)m=i.INT;else if(u instanceof Int8Array)m=i.BYTE;else if(u instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,u){let h=c.array,d=c.updateRanges;if(i.bindBuffer(u,l),d.length===0)i.bufferSubData(u,0,h);else{d.sort(s);let f=0;for(let m=1;m<d.length;m++){let y=d[f],g=d[m];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++f,d[f]=g)}d.length=f+1;for(let m=0,y=d.length;m<y;m++){let g=d[m];i.bufferSubData(u,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var cg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ug=`#ifdef USE_ALPHAHASH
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
#endif`,hg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,gg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xg=`#ifdef USE_BATCHING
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
#endif`,yg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_g=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mg=`#ifdef USE_IRIDESCENCE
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
#endif`,bg=`#ifdef USE_BUMPMAP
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
#endif`,Ag=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Eg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Tg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Pg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Dg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ig=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,Lg=`vec3 transformedNormal = objectNormal;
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
#endif`,Fg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ng=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ug=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Og="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,kg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,zg=`#ifdef USE_ENVMAP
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
#endif`,Gg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,qg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,$g=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Kg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,ex=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,tx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ix=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
#endif`,ax=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,ox=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,cx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ux=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,hx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,px=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yx=`#if defined( USE_POINTS_UV )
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
#endif`,vx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_x=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mx=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ax=`#ifdef USE_MORPHTARGETS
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
#endif`,Ex=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,wx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Cx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Px=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Dx=`#ifdef USE_NORMALMAP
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
#endif`,Ix=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Nx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ux=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ox=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,qx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,Xx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,Yx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
}`,Zx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jx=`#ifdef USE_SKINNING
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
#endif`,$x=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Kx=`#ifdef USE_SKINNING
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
#endif`,jx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,e1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,t1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,n1=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,i1=`#ifdef USE_TRANSMISSION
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
#endif`,s1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,r1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,a1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,o1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,l1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,c1=`uniform sampler2D t2D;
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
}`,u1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h1=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p1=`#include <common>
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
}`,m1=`#if DEPTH_PACKING == 3200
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
}`,g1=`#define DISTANCE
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
}`,x1=`#define DISTANCE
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
void main() {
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
}`,y1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,v1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_1=`uniform float scale;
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
}`,S1=`uniform vec3 diffuse;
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
}`,M1=`#include <common>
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
}`,b1=`uniform vec3 diffuse;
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
}`,A1=`#define LAMBERT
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
}`,E1=`#define LAMBERT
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
}`,T1=`#define MATCAP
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
}`,w1=`#define MATCAP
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
}`,C1=`#define NORMAL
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
}`,R1=`#define NORMAL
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
}`,P1=`#define PHONG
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
}`,D1=`#define PHONG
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
}`,I1=`#define STANDARD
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
}`,L1=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
}`,F1=`#define TOON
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
}`,N1=`#define TOON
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
}`,U1=`uniform float size;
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
}`,B1=`uniform vec3 diffuse;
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
}`,O1=`#include <common>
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
}`,H1=`uniform vec3 color;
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
}`,V1=`uniform float rotation;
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
}`,k1=`uniform vec3 diffuse;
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
}`,vt={alphahash_fragment:cg,alphahash_pars_fragment:ug,alphamap_fragment:hg,alphamap_pars_fragment:dg,alphatest_fragment:fg,alphatest_pars_fragment:pg,aomap_fragment:mg,aomap_pars_fragment:gg,batching_pars_vertex:xg,batching_vertex:yg,begin_vertex:vg,beginnormal_vertex:_g,bsdfs:Sg,iridescence_fragment:Mg,bumpmap_pars_fragment:bg,clipping_planes_fragment:Ag,clipping_planes_pars_fragment:Eg,clipping_planes_pars_vertex:Tg,clipping_planes_vertex:wg,color_fragment:Cg,color_pars_fragment:Rg,color_pars_vertex:Pg,color_vertex:Dg,common:Ig,defaultnormal_vertex:Lg,displacementmap_pars_vertex:Fg,displacementmap_vertex:Ng,emissivemap_fragment:Ug,emissivemap_pars_fragment:Bg,colorspace_fragment:Og,colorspace_pars_fragment:Hg,envmap_fragment:Vg,envmap_common_pars_fragment:kg,envmap_pars_fragment:zg,envmap_pars_vertex:Gg,envmap_physical_pars_fragment:ex,envmap_vertex:Wg,fog_vertex:qg,fog_pars_vertex:Xg,fog_fragment:Yg,fog_pars_fragment:Zg,gradientmap_pars_fragment:Jg,lightmap_pars_fragment:$g,lights_lambert_fragment:Kg,lights_lambert_pars_fragment:jg,lights_pars_begin:Qg,lights_toon_fragment:tx,lights_toon_pars_fragment:nx,lights_phong_fragment:ix,lights_phong_pars_fragment:sx,lights_physical_fragment:rx,lights_physical_pars_fragment:ax,lights_fragment_begin:ox,lights_fragment_maps:lx,lights_fragment_end:cx,lightprobes_pars_fragment:ux,logdepthbuf_fragment:hx,logdepthbuf_pars_fragment:dx,logdepthbuf_pars_vertex:fx,logdepthbuf_vertex:px,map_fragment:mx,map_pars_fragment:gx,map_particle_fragment:xx,map_particle_pars_fragment:yx,metalnessmap_fragment:vx,metalnessmap_pars_fragment:_x,morphinstance_vertex:Sx,morphcolor_vertex:Mx,morphnormal_vertex:bx,morphtarget_pars_vertex:Ax,morphtarget_vertex:Ex,normal_fragment_begin:Tx,normal_fragment_maps:wx,normal_pars_fragment:Cx,normal_pars_vertex:Rx,normal_vertex:Px,normalmap_pars_fragment:Dx,clearcoat_normal_fragment_begin:Ix,clearcoat_normal_fragment_maps:Lx,clearcoat_pars_fragment:Fx,iridescence_pars_fragment:Nx,opaque_fragment:Ux,packing:Bx,premultiplied_alpha_fragment:Ox,project_vertex:Hx,dithering_fragment:Vx,dithering_pars_fragment:kx,roughnessmap_fragment:zx,roughnessmap_pars_fragment:Gx,shadowmap_pars_fragment:Wx,shadowmap_pars_vertex:qx,shadowmap_vertex:Xx,shadowmask_pars_fragment:Yx,skinbase_vertex:Zx,skinning_pars_vertex:Jx,skinning_vertex:$x,skinnormal_vertex:Kx,specularmap_fragment:jx,specularmap_pars_fragment:Qx,tonemapping_fragment:e1,tonemapping_pars_fragment:t1,transmission_fragment:n1,transmission_pars_fragment:i1,uv_pars_fragment:s1,uv_pars_vertex:r1,uv_vertex:a1,worldpos_vertex:o1,background_vert:l1,background_frag:c1,backgroundCube_vert:u1,backgroundCube_frag:h1,cube_vert:d1,cube_frag:f1,depth_vert:p1,depth_frag:m1,distance_vert:g1,distance_frag:x1,equirect_vert:y1,equirect_frag:v1,linedashed_vert:_1,linedashed_frag:S1,meshbasic_vert:M1,meshbasic_frag:b1,meshlambert_vert:A1,meshlambert_frag:E1,meshmatcap_vert:T1,meshmatcap_frag:w1,meshnormal_vert:C1,meshnormal_frag:R1,meshphong_vert:P1,meshphong_frag:D1,meshphysical_vert:I1,meshphysical_frag:L1,meshtoon_vert:F1,meshtoon_frag:N1,points_vert:U1,points_frag:B1,shadow_vert:O1,shadow_frag:H1,sprite_vert:V1,sprite_frag:k1},so=class extends un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ca(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Sn(5,5,5),r=new en({name:"CubemapFromEquirect",uniforms:tr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Cn,blending:Js});r.uniforms.tEquirect.value=t;let a=new It(s,r),o=t.minFilter;return t.minFilter===js&&(t.minFilter=cn),new zr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Lc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new zr(1,10,null),this._boxMesh=new It(new Sn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ss||e.mapping===ws?(this._cubemapMaterial===null&&(this._cubemapMaterial=kf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Vf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Fc(i,e,t){return new so(i,{minFilter:js,generateMipmaps:e,type:Zn,colorSpace:_a,depthBuffer:t})}function Zr(i,e,t){return new en({name:i,uniforms:e,vertexShader:vt.cube_vert,fragmentShader:t,side:Cn,blending:Js,depthTest:!1,depthWrite:!1})}function Vf(i){return Zr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function kf(i){return Zr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var z1=256,zf=256,G1=512,Eh=class{constructor(e){this._cubeMapGenerator=new Lc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(eo(6/r),16),z1),o=Math.min(2*a,zf),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Fc(a,!1,!1),n.texture.minFilter=cn);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=W1());let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(h.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ss||e.mapping===ws?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(eo(s),zf),G1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Fc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function W1(){return Zr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ge={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ut}},envmap:{envMap:{value:null},envMapRotation:{value:new ut},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ut},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0},uvTransform:{value:new ut}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}}},Bi={basic:{uniforms:bn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.fog]),vertexShader:vt.meshbasic_vert,fragmentShader:vt.meshbasic_frag},lambert:{uniforms:bn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new rt(0)},envMapIntensity:{value:1}}]),vertexShader:vt.meshlambert_vert,fragmentShader:vt.meshlambert_frag},phong:{uniforms:bn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:vt.meshphong_vert,fragmentShader:vt.meshphong_frag},standard:{uniforms:bn([Ge.common,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.roughnessmap,Ge.metalnessmap,Ge.fog,Ge.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag},toon:{uniforms:bn([Ge.common,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.gradientmap,Ge.fog,Ge.lights,{emissive:{value:new rt(0)}}]),vertexShader:vt.meshtoon_vert,fragmentShader:vt.meshtoon_frag},matcap:{uniforms:bn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,{matcap:{value:null}}]),vertexShader:vt.meshmatcap_vert,fragmentShader:vt.meshmatcap_frag},points:{uniforms:bn([Ge.points,Ge.fog]),vertexShader:vt.points_vert,fragmentShader:vt.points_frag},dashed:{uniforms:bn([Ge.common,Ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:vt.linedashed_vert,fragmentShader:vt.linedashed_frag},depth:{uniforms:bn([Ge.common,Ge.displacementmap]),vertexShader:vt.depth_vert,fragmentShader:vt.depth_frag},normal:{uniforms:bn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,{opacity:{value:1}}]),vertexShader:vt.meshnormal_vert,fragmentShader:vt.meshnormal_frag},sprite:{uniforms:bn([Ge.sprite,Ge.fog]),vertexShader:vt.sprite_vert,fragmentShader:vt.sprite_frag},background:{uniforms:{uvTransform:{value:new ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:vt.background_vert,fragmentShader:vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ut}},vertexShader:vt.backgroundCube_vert,fragmentShader:vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:vt.cube_vert,fragmentShader:vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:vt.equirect_vert,fragmentShader:vt.equirect_frag},distance:{uniforms:bn([Ge.common,Ge.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:vt.distance_vert,fragmentShader:vt.distance_frag},shadow:{uniforms:bn([Ge.lights,Ge.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:vt.shadow_vert,fragmentShader:vt.shadow_frag}};Bi.physical={uniforms:bn([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ut},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ut},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ut},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ut},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ut},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ut},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ut},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ut}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag};var Dc={r:0,b:0,g:0},q1=new Mt,lp=new ut;lp.set(-1,0,0,0,1,0,0,0,1);function X1(i,e,t,n,s,r){let a=new rt(0),o=s===!0?0:1,l,c,u=null,h=0,d=null,f=new WeakMap,m=null;function y(A){let _=A.isScene===!0?A.background:null;if(_&&_.isTexture){let p=_.mapping;(p===ss||p===ws||p===Xa||p===Ya)&&A.backgroundBlurriness>0&&_.isPMREMTexture===!1?_=g(A):_=e.get(_)}return _}function g(A){let _=A.background,p=f.get(A);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},f.set(A,p));let M=A.backgroundBlurriness;if(p.texture!==_||p.version!==_.pmremVersion||p.blurriness!==M){let D=_.image;if(!(D&&(_.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;m===null&&(m=new Eh(i)),p.renderTarget=m.fromTexture(_,M,p.renderTarget),p.texture!==_&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),_.addEventListener("dispose",p.onTextureDispose),p.texture=_),p.version=_.pmremVersion,p.blurriness=M}return p.renderTarget.texture}function x(A){let _=!1,p=y(A);p===null?b(a,o):p&&p.isColor&&(b(p,1),_=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(A,_){let p=y(_);p&&p.isCubeTexture?(c===void 0&&(c=new It(new Sn(1,1,1),new en({name:"BackgroundCubeMaterial",uniforms:tr(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,D,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(q1.makeRotationFromEuler(_.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(lp),c.material.toneMapped=At.getTransfer(p.colorSpace)!==Ct,(u!==p||h!==p.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=p,h=p.version,d=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new It(new zt(2,2),new en({name:"BackgroundMaterial",uniforms:tr(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:Ts,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=At.getTransfer(p.colorSpace)!==Ct,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(u!==p||h!==p.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=p,h=p.version,d=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function b(A,_){A.getRGB(Dc,ph(i)),t.buffers.color.setClear(Dc.r,Dc.g,Dc.b,_,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(A,_=1){a.set(A),o=_,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,b(a,o)},render:x,addToRenderList:v,dispose:S}}function Y1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(R,I,L,N,O){let W=!1,k=h(R,N,L,I);r!==k&&(r=k,c(r.object)),W=f(R,N,L,O),W&&m(R,N,L,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,S(R,I,L,N),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function u(R){return i.deleteVertexArray(R)}function h(R,I,L,N){let O=N.wireframe===!0,W=n[I.id];W===void 0&&(W={},n[I.id]=W);let k=R.isInstancedMesh===!0?R.id:0,q=W[k];q===void 0&&(q={},W[k]=q);let V=q[L.id];V===void 0&&(V={},q[L.id]=V);let Q=V[O];return Q===void 0&&(Q=d(l()),V[O]=Q),Q}function d(R){let I=[],L=[],N=[];for(let O=0;O<t;O++)I[O]=0,L[O]=0,N[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:L,attributeDivisors:N,object:R,attributes:{},index:null}}function f(R,I,L,N){let O=r.attributes,W=I.attributes,k=0,q=L.getAttributes();for(let V in q)if(q[V].location>=0){let j=O[V],he=W[V];if(he===void 0&&(V==="instanceMatrix"&&R.instanceMatrix&&(he=R.instanceMatrix),V==="instanceColor"&&R.instanceColor&&(he=R.instanceColor)),j===void 0||j.attribute!==he||he&&j.data!==he.data)return!0;k++}return r.attributesNum!==k||r.index!==N}function m(R,I,L,N){let O={},W=I.attributes,k=0,q=L.getAttributes();for(let V in q)if(q[V].location>=0){let j=W[V];j===void 0&&(V==="instanceMatrix"&&R.instanceMatrix&&(j=R.instanceMatrix),V==="instanceColor"&&R.instanceColor&&(j=R.instanceColor));let he={};he.attribute=j,j&&j.data&&(he.data=j.data),O[V]=he,k++}r.attributes=O,r.attributesNum=k,r.index=N}function y(){let R=r.newAttributes;for(let I=0,L=R.length;I<L;I++)R[I]=0}function g(R){x(R,0)}function x(R,I){let L=r.newAttributes,N=r.enabledAttributes,O=r.attributeDivisors;L[R]=1,N[R]===0&&(i.enableVertexAttribArray(R),N[R]=1),O[R]!==I&&(i.vertexAttribDivisor(R,I),O[R]=I)}function v(){let R=r.newAttributes,I=r.enabledAttributes;for(let L=0,N=I.length;L<N;L++)I[L]!==R[L]&&(i.disableVertexAttribArray(L),I[L]=0)}function b(R,I,L,N,O,W,k){k===!0?i.vertexAttribIPointer(R,I,L,O,W):i.vertexAttribPointer(R,I,L,N,O,W)}function S(R,I,L,N){y();let O=N.attributes,W=L.getAttributes(),k=I.defaultAttributeValues;for(let q in W){let V=W[q];if(V.location>=0){let Q=O[q];if(Q===void 0&&(q==="instanceMatrix"&&R.instanceMatrix&&(Q=R.instanceMatrix),q==="instanceColor"&&R.instanceColor&&(Q=R.instanceColor)),Q!==void 0){let j=Q.normalized,he=Q.itemSize,Le=e.get(Q);if(Le===void 0)continue;let Y=Le.buffer,_e=Le.type,be=Le.bytesPerElement,ie=_e===i.INT||_e===i.UNSIGNED_INT||Q.gpuType===Xl;if(Q.isInterleavedBufferAttribute){let ne=Q.data,Ae=ne.isInterleavedBuffer===!0?ne.stride:ne.itemSize,je=Q.offset;if(ne.isInstancedInterleavedBuffer||ne.isInstancedBufferAttribute){for(let Fe=0;Fe<V.locationSize;Fe++)x(V.location+Fe,ne.meshPerAttribute);R.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let Fe=0;Fe<V.locationSize;Fe++)g(V.location+Fe);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let Fe=0;Fe<V.locationSize;Fe++)b(V.location+Fe,he/V.locationSize,_e,j,Ae*be,(je+he/V.locationSize*Fe)*be,ie)}else{if(Q.isInstancedBufferAttribute){for(let ne=0;ne<V.locationSize;ne++)x(V.location+ne,Q.meshPerAttribute);R.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ne=0;ne<V.locationSize;ne++)g(V.location+ne);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let ne=0;ne<V.locationSize;ne++)b(V.location+ne,he/V.locationSize,_e,j,he*be,he/V.locationSize*ne*be,ie)}}else if(k!==void 0){let j=k[q];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(V.location,j);break;case 3:i.vertexAttrib3fv(V.location,j);break;case 4:i.vertexAttrib4fv(V.location,j);break;default:i.vertexAttrib1fv(V.location,j)}}}}v()}function A(){D();for(let R in n){let I=n[R];for(let L in I){let N=I[L];for(let O in N){let W=N[O];for(let k in W)u(W[k].object),delete W[k];delete N[O]}}delete n[R]}}function _(R){if(n[R.id]===void 0)return;let I=n[R.id];for(let L in I){let N=I[L];for(let O in N){let W=N[O];for(let k in W)u(W[k].object),delete W[k];delete N[O]}}delete n[R.id]}function p(R){for(let I in n){let L=n[I];for(let N in L){let O=L[N];if(O[R.id]===void 0)continue;let W=O[R.id];for(let k in W)u(W[k].object),delete W[k];delete O[R.id]}}}function M(R){for(let I in n){let L=n[I],N=R.isInstancedMesh===!0?R.id:0,O=L[N];if(O!==void 0){for(let W in O){let k=O[W];for(let q in k)u(k[q].object),delete k[q];delete O[W]}delete L[N],Object.keys(L).length===0&&delete n[I]}}}function D(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:w,dispose:A,releaseStatesOfGeometry:_,releaseStatesOfObject:M,releaseStatesOfProgram:p,initAttributes:y,enableAttribute:g,disableUnusedAttributes:v}}function Z1(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function J1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==xi&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let M=p===Zn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==Un&&p!==Rn&&!M&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(ct("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&ct("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&ct("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),_=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:S,maxSamples:A,samples:_}}function $1(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Wn,o=new ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let m=h.clippingPlanes,y=h.clipIntersection,g=h.clipShadows,x=i.get(h);if(!s||m===null||m.length===0||r&&!g)r?u(null):c();else{let v=r?0:n,b=v*4,S=x.clippingState||null;l.value=S,S=u(m,d,b,f);for(let A=0;A!==b;++A)S[A]=t[A];x.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,m){let y=h!==null?h.length:0,g=null;if(y!==0){if(g=l.value,m!==!0||g===null){let x=f+y*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<x)&&(g=new Float32Array(x));for(let b=0,S=f;b!==y;++b,S+=4)a.copy(h[b]).applyMatrix4(v,o),a.normal.toArray(g,S),g[S+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}var Gf=256,K1=3,j1=20,cp=256,up=16,Q1=3,ey=new B,ty=new rt,Rs=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Lc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=ey}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(ty));let g=new zr(n,s,u);return g.position.copy(o),g.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=m,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Gf,eo(e))}_fromTexture(e,t){e.mapping===ss||e.mapping===ws?this._setSize(e.image.length===0?Gf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Fc(e,!1,!1),n=Math.log2(e)-K1;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Fc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ny(),this._integrationMaterial=iy());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/up);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Q1)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(cp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=sy());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function ny(){return Zr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${cp}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function iy(){return Zr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:up}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function sy(){return Zr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${j1}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function ry(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Xa||f===Ya)if(e.has(d)){let m=e.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let y=new so(m.height);return y.fromEquirectangularTexture(i,d),e.set(d,y),d.addEventListener("dispose",c),o(y.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,m=f===Xa||f===Ya,y=f===ss||f===ws;if(m||y){let g=t.get(d),x=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return n===null&&(n=new Rs(i)),g=m?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let v=d.image;return m&&v&&v.height>0||y&&v&&l(v)?(n===null&&(n=new Rs(i)),g=m?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",u),g.texture):null}}}return d}function o(d,f){return f===Xa?d.mapping=ss:f===Ya&&(d.mapping=ws),d}function l(d){let f=0,m=6;for(let y=0;y<m;y++)d[y]!==void 0&&f++;return f===m}function c(d){let f=d.target;f.removeEventListener("dispose",c);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function ay(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ni("WebGLRenderer: "+n+" extension not supported."),s}}}function oy(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let y=r.get(m);y&&(e.remove(y),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function u(m){let y=m.attributes;for(let g in y)e.update(y[g],i.ARRAY_BUFFER)}function h(m){let y=m.index,g=m.attributes.position,x=0;if(g===void 0)return;let v=y!==null?y.count:g.count-1,b=g.count>=65535?Ur:Nr,S=new b(Math.ceil(v/3)*6,1),A=S.array;if(y!==null){let p=y.array;x=y.version;for(let M=0,D=0;M<v;M+=3){let w=p[M+0],R=p[M+1],I=p[M+2];A[D++]=w,A[D++]=R,A[D++]=R,A[D++]=I,A[D++]=I,A[D++]=w}}else{x=g.version;for(let p=0,M=0;p<v;p+=3){let D=p+0,w=p+1,R=p+2;A[M++]=D,A[M++]=w,A[M++]=w,A[M++]=R,A[M++]=R,A[M++]=D}}S.version=x;let _=r.get(m);_&&e.remove(_),r.set(m,S)}function d(m){let y=r.get(m);if(y){let g=m.index;g!==null&&y.version<g.version&&h(m)}else h(m);return r.get(m)}function f(){for(let m in s){let y=s[m].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function ly(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,d){i.drawElements(n,d,r,h*a),t.update(d,n,1)}function c(h,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,h*a,f),t.update(d,n,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,f);let y=0;for(let g=0;g<f;g++)y+=d[g];t.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function cy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:lt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function uy(i,e,t){let n=new WeakMap,s=new Rt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==h){let D=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",D)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],b=0;f===!0&&(b=1),m===!0&&(b=2),y===!0&&(b=3);let S=o.attributes.position.count*b,A=1;S>e.maxTextureSize&&(A=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let _=new Float32Array(S*A*4*h),p=new Ma(_,S,A,h);p.type=Rn,p.needsUpdate=!0;let M=b*4;for(let w=0;w<h;w++){let R=g[w],I=x[w],L=v[w],N=S*A*4*w;for(let O=0;O<R.count;O++){let W=O*M;f===!0&&(s.fromBufferAttribute(R,O),_[N+W+0]=s.x,_[N+W+1]=s.y,_[N+W+2]=s.z,_[N+W+3]=0),m===!0&&(s.fromBufferAttribute(I,O),_[N+W+4]=s.x,_[N+W+5]=s.y,_[N+W+6]=s.z,_[N+W+7]=0),y===!0&&(s.fromBufferAttribute(L,O),_[N+W+8]=s.x,_[N+W+9]=s.y,_[N+W+10]=s.z,_[N+W+11]=L.itemSize===4?s.w:1)}}d={count:h,texture:p,size:new Se(S,A)},n.set(o,d),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function hy(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,h=c.geometry,d=e.get(c,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var dy={[Yu]:"LINEAR_TONE_MAPPING",[Zu]:"REINHARD_TONE_MAPPING",[Ju]:"CINEON_TONE_MAPPING",[Wa]:"ACES_FILMIC_TONE_MAPPING",[Ku]:"AGX_TONE_MAPPING",[qa]:"NEUTRAL_TONE_MAPPING",[$u]:"CUSTOM_TONE_MAPPING"};function fy(i,e,t,n,s,r){let a=new un(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Ot;u.setAttribute("position",new xt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new xt([0,2,0,0,2,0],2));let h=new Pl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new It(u,h),f=new Zs(-1,1,1,-1,0,1),m=null,y=null,g=!1,x,v=null,b=[],S=!1,A=performance.now();this.setSize=function(_,p){a.setSize(_,p),o!==null&&o.setSize(_,p),l!==null&&l.setSize(_,p);for(let M=0;M<b.length;M++){let D=b[M];D.setSize&&D.setSize(_,p)}},this.setEffects=function(_){b=_,S=b.length>0&&b[0].isRenderPass===!0;let p=a.width,M=a.height;b.length>0&&o===null&&(o=new un(p,M,{type:Zn,depthBuffer:!1,stencilBuffer:!1}),l=new un(p,M,{type:Zn,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&b.some(w=>w.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&c===null&&(c=new ns(p,M),r===!0&&(c.format=Ni,c.type=Qs)),a.dispose(),a.depthTexture=D?c:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let w=0;w<b.length;w++){let R=b[w];R.setSize&&R.setSize(p,M),D&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(_,p){if(g||_.toneMapping===Fi&&b.length===0)return!1;if(v=p,p!==null){let M=p.width,D=p.height;(a.width!==M||a.height!==D)&&this.setSize(M,D)}return S===!1&&_.setRenderTarget(a),x=_.toneMapping,_.toneMapping=Fi,!0},this.hasRenderPass=function(){return S},this.end=function(_){_.toneMapping=x,g=!0;let p=performance.now(),M=(p-A)/1e3;A=p;let D=a,w=o;for(let R=0;R<b.length;R++){let I=b[R];I.enabled!==!1&&(I.render(_,w,D,M),I.needsSwap!==!1&&(D=w,w=w===o?l:o))}if(m!==_.outputColorSpace||y!==_.toneMapping){m=_.outputColorSpace,y=_.toneMapping,h.defines={},At.getTransfer(m)===Ct&&(h.defines.SRGB_TRANSFER="");let R=dy[y];R&&(h.defines[R]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=D.texture,_.setRenderTarget(v),_.render(d,f),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var hp=new _n,dp=new ns(1,1),fp=new Ra(1),pp=new Ma,mp=new bl,gp=new Ca,Wf=[],qf=[],Xf=new Float32Array(16),Yf=new Float32Array(9),Zf=new Float32Array(4);function Jr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Wf[s];if(r===void 0&&(r=new Float32Array(s),Wf[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function rn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function an(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Nc(i,e){let t=qf[e];t===void 0&&(t=new Int32Array(e),qf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function py(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function my(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2fv(this.addr,e),an(t,e)}}function gy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(rn(t,e))return;i.uniform3fv(this.addr,e),an(t,e)}}function xy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4fv(this.addr,e),an(t,e)}}function yy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),an(t,e)}else{if(rn(t,n))return;Zf.set(n),i.uniformMatrix2fv(this.addr,!1,Zf),an(t,n)}}function vy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),an(t,e)}else{if(rn(t,n))return;Yf.set(n),i.uniformMatrix3fv(this.addr,!1,Yf),an(t,n)}}function _y(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),an(t,e)}else{if(rn(t,n))return;Xf.set(n),i.uniformMatrix4fv(this.addr,!1,Xf),an(t,n)}}function Sy(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function My(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2iv(this.addr,e),an(t,e)}}function by(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;i.uniform3iv(this.addr,e),an(t,e)}}function Ay(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4iv(this.addr,e),an(t,e)}}function Ey(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Ty(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2uiv(this.addr,e),an(t,e)}}function wy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;i.uniform3uiv(this.addr,e),an(t,e)}}function Cy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4uiv(this.addr,e),an(t,e)}}function Uc(i){return i.version===0&&(i.compareFunction=lh,i.needsUpdate=!0),i}function Ry(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Uc(dp):r=hp,t.setTexture2D(e||r,s)}function Py(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||mp,s)}function Dy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Uc(fp):r=gp,t.setTextureCube(e||r,s)}function Iy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||pp,s)}function Ly(i){switch(i){case 5126:return py;case 35664:return my;case 35665:return gy;case 35666:return xy;case 35674:return yy;case 35675:return vy;case 35676:return _y;case 5124:case 35670:return Sy;case 35667:case 35671:return My;case 35668:case 35672:return by;case 35669:case 35673:return Ay;case 5125:return Ey;case 36294:return Ty;case 36295:return wy;case 36296:return Cy;case 35678:case 36198:case 36298:case 36306:case 35682:return Ry;case 35679:case 36299:case 36307:return Py;case 35680:case 36300:case 36308:case 36293:return Dy;case 36289:case 36303:case 36311:case 36292:return Iy}}function Fy(i,e){i.uniform1fv(this.addr,e)}function Ny(i,e){let t=Jr(e,this.size,2);i.uniform2fv(this.addr,t)}function Uy(i,e){let t=Jr(e,this.size,3);i.uniform3fv(this.addr,t)}function By(i,e){let t=Jr(e,this.size,4);i.uniform4fv(this.addr,t)}function Oy(i,e){let t=Jr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Hy(i,e){let t=Jr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Vy(i,e){let t=Jr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ky(i,e){i.uniform1iv(this.addr,e)}function zy(i,e){i.uniform2iv(this.addr,e)}function Gy(i,e){i.uniform3iv(this.addr,e)}function Wy(i,e){i.uniform4iv(this.addr,e)}function qy(i,e){i.uniform1uiv(this.addr,e)}function Xy(i,e){i.uniform2uiv(this.addr,e)}function Yy(i,e){i.uniform3uiv(this.addr,e)}function Zy(i,e){i.uniform4uiv(this.addr,e)}function Jy(i,e,t){let n=this.cache,s=e.length,r=Nc(t,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Uc(dp):a=hp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function $y(i,e,t){let n=this.cache,s=e.length,r=Nc(t,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||mp,r[a])}function Ky(i,e,t){let n=this.cache,s=e.length,r=Nc(t,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Uc(fp):a=gp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function jy(i,e,t){let n=this.cache,s=e.length,r=Nc(t,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||pp,r[a])}function Qy(i){switch(i){case 5126:return Fy;case 35664:return Ny;case 35665:return Uy;case 35666:return By;case 35674:return Oy;case 35675:return Hy;case 35676:return Vy;case 5124:case 35670:return ky;case 35667:case 35671:return zy;case 35668:case 35672:return Gy;case 35669:case 35673:return Wy;case 5125:return qy;case 36294:return Xy;case 36295:return Yy;case 36296:return Zy;case 35678:case 36198:case 36298:case 36306:case 35682:return Jy;case 35679:case 36299:case 36307:return $y;case 35680:case 36300:case 36308:case 36293:return Ky;case 36289:case 36303:case 36311:case 36292:return jy}}var Th=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ly(t.type)}},wh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Qy(t.type)}},Ch=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},bh=/(\w+)(\])?(\[|\.)?/g;function Jf(i,e){i.seq.push(e),i.map[e.id]=e}function ev(i,e,t){let n=i.name,s=n.length;for(bh.lastIndex=0;;){let r=bh.exec(n),a=bh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Jf(t,c===void 0?new Th(o,i,e):new wh(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new Ch(o),Jf(t,h)),t=h}}}var Xr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);ev(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function $f(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var tv=37297,nv=0;function iv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Kf=new ut;function sv(i){At._getMatrix(Kf,At.workingColorSpace,i);let e=`mat3( ${Kf.elements.map(t=>t.toFixed(4))} )`;switch(At.getTransfer(i)){case Sa:return[e,"LinearTransferOETF"];case Ct:return[e,"sRGBTransferOETF"];default:return ct("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function jf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+iv(i.getShaderSource(e),o)}else return r}function rv(i,e){let t=sv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var av={[Yu]:"Linear",[Zu]:"Reinhard",[Ju]:"Cineon",[Wa]:"ACESFilmic",[Ku]:"AgX",[qa]:"Neutral",[$u]:"Custom"};function ov(i,e){let t=av[e];return t===void 0?(ct("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ic=new B;function lv(){At.getLuminanceCoefficients(Ic);let i=Ic.x.toFixed(4),e=Ic.y.toFixed(4),t=Ic.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(io).join(`
`)}function uv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function hv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function io(i){return i!==""}function Qf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ep(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var dv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rh(i){return i.replace(dv,fv)}function fv(i,e){let t=vt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Rh(t)}var pv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tp(i){return i.replace(pv,mv)}function mv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function np(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var gv={[Ga]:"SHADOWMAP_TYPE_PCF",[Gr]:"SHADOWMAP_TYPE_VSM"};function xv(i){return gv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var yv={[ws]:"ENVMAP_MODE_REFRACTION"};function vv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":yv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var _v={[Xu]:"ENVMAP_BLENDING_MULTIPLY",[mf]:"ENVMAP_BLENDING_MIX",[gf]:"ENVMAP_BLENDING_ADD"};function Sv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":_v[i.combine]||"ENVMAP_BLENDING_NONE"}function Mv(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=xv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=vv(t),h=Sv(t),d=cv(t),f=uv(r),m=s.createProgram(),y,g,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(io).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(io).join(`
`),g.length>0&&(g+=`
`)):(y=[np(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(io).join(`
`),g=[np(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fi?"#define TONE_MAPPING":"",t.toneMapping!==Fi?vt.tonemapping_pars_fragment:"",t.toneMapping!==Fi?ov("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",vt.colorspace_pars_fragment,rv("linearToOutputTexel",t.outputColorSpace),lv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(io).join(`
`)),a=Rh(a),a=Qf(a,t),a=ep(a,t),o=Rh(o),o=Qf(o,t),o=ep(o,t),a=tp(a),o=tp(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",t.glslVersion===ch?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ch?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=x+y+a,b=x+g+o,S=$f(s,s.VERTEX_SHADER,v),A=$f(s,s.FRAGMENT_SHADER,b);s.attachShader(m,S),s.attachShader(m,A),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function _(w){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(m)||"",I=s.getShaderInfoLog(S)||"",L=s.getShaderInfoLog(A)||"",N=R.trim(),O=I.trim(),W=L.trim(),k=!0,q=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,S,A);else{let V=jf(s,S,"vertex"),Q=jf(s,A,"fragment");lt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+N+`
`+V+`
`+Q)}else N!==""?ct("WebGLProgram: Program Info Log:",N):(O===""||W==="")&&(q=!1);q&&(w.diagnostics={runnable:k,programLog:N,vertexShader:{log:O,prefix:y},fragmentShader:{log:W,prefix:g}})}s.deleteShader(S),s.deleteShader(A),p=new Xr(s,m),M=hv(s,m)}let p;this.getUniforms=function(){return p===void 0&&_(this),p};let M;this.getAttributes=function(){return M===void 0&&_(this),M};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(m,tv)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=nv++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=A,this}var bv=0,Ph=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Dh(e),t.set(e,n)),n}},Dh=class{constructor(e){this.id=bv++,this.code=e,this.usedTimes=0}};function Av(i){return i===Cs||i===ja||i===Qa}function Ev(i,e,t,n,s,r){let a=new ba,o=new Ph,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(p){return l.add(p),p===0?"uv":`uv${p}`}function m(p,M,D,w,R,I){let L=w.fog,N=R.geometry,O=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?w.environment:null,W=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,k=e.get(p.envMap||O,W),q=d[p.type],V=n.precision;p.precision!==null&&(V=n.getMaxPrecision(p.precision),V!==p.precision&&ct("WebGLProgram.getParameters:",p.precision,"not supported, using",V,"instead."));let Q=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,j=Q!==void 0?Q.length:0,he=0;N.morphAttributes.position!==void 0&&(he=1),N.morphAttributes.normal!==void 0&&(he=2),N.morphAttributes.color!==void 0&&(he=3);let Le,Y,_e,be;if(q){let ue=Bi[q];Le=ue.vertexShader,Y=ue.fragmentShader}else{Le=p.vertexShader,Y=p.fragmentShader;let ue=o.getVertexShaderStage(p),Ye=o.getFragmentShaderStage(p);o.update(p,ue,Ye),_e=ue.id,be=Ye.id}let ie=i.getRenderTarget(),ne=i.state.buffers.depth.getReversed(),Ae=R.isInstancedMesh===!0,je=R.isBatchedMesh===!0,Fe=!!p.map,qe=!!p.matcap,Ne=!!k,ae=Ne&&k.isPMREMTexture===!0,ge=!!p.aoMap,ve=!!p.lightMap,Be=!!p.bumpMap&&p.wireframe===!1,we=!!p.normalMap,Ze=!!p.displacementMap,Xe=!!p.emissiveMap,dt=!!p.metalnessMap,pt=!!p.roughnessMap,bt=p.anisotropy>0,H=p.clearcoat>0,ce=p.diffuseRoughness>0,fe=p.dispersion>0,Oe=p.retroreflectivity>0,le=p.iridescence>0,et=p.sheen>0,Ie=p.transmission>0,Ue=bt&&!!p.anisotropyMap,P=H&&!!p.clearcoatMap,E=H&&!!p.clearcoatNormalMap,X=H&&!!p.clearcoatRoughnessMap,de=ce&&!!p.diffuseRoughnessMap,ee=le&&!!p.iridescenceMap,Me=le&&!!p.iridescenceThicknessMap,Te=et&&!!p.sheenColorMap,se=et&&!!p.sheenRoughnessMap,re=!!p.specularMap,Ee=!!p.specularColorMap,He=!!p.specularIntensityMap,F=Ie&&!!p.transmissionMap,oe=Ie&&!!p.thicknessMap,xe=!!p.gradientMap,C=!!p.alphaMap,J=p.alphaTest>0,G=!!p.alphaHash,K=!!p.extensions,z=Fi;p.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(z=i.toneMapping);let pe=ae?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,ye={shaderID:q,shaderType:p.type,shaderName:p.name,vertexShader:Le,fragmentShader:Y,defines:p.defines,customVertexShaderID:_e,customFragmentShaderID:be,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:V,batching:je,batchingColor:je&&R._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&R.instanceColor!==null,instancingMorph:Ae&&R.morphTexture!==null,outputColorSpace:ie===null?i.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:At.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Fe,matcap:qe,envMap:Ne,envMapMode:Ne&&k.mapping,envMapPMREM:ae,envMapMaxLod:ae?pe.length-1:null,envMapSize:ae?pe[0].width:null,aoMap:ge,lightMap:ve,bumpMap:Be,normalMap:we,displacementMap:Ze,emissiveMap:Xe,normalMapObjectSpace:we&&p.normalMapType===vf,normalMapTangentSpace:we&&p.normalMapType===Rc,packedNormalMap:we&&p.normalMapType===Rc&&Av(p.normalMap.format),metalnessMap:dt,roughnessMap:pt,anisotropy:bt,anisotropyMap:Ue,clearcoat:H,clearcoatMap:P,clearcoatNormalMap:E,clearcoatRoughnessMap:X,diffuseRoughness:ce,diffuseRoughnessMap:de,dispersion:fe,retroreflection:Oe,iridescence:le,iridescenceMap:ee,iridescenceThicknessMap:Me,sheen:et,sheenColorMap:Te,sheenRoughnessMap:se,specularMap:re,specularColorMap:Ee,specularIntensityMap:He,transmission:Ie,transmissionMap:F,thicknessMap:oe,gradientMap:xe,opaque:p.transparent===!1&&p.blending===Wr&&p.alphaToCoverage===!1,alphaMap:C,alphaTest:J,alphaHash:G,combine:p.combine,mapUv:Fe&&f(p.map.channel),aoMapUv:ge&&f(p.aoMap.channel),lightMapUv:ve&&f(p.lightMap.channel),bumpMapUv:Be&&f(p.bumpMap.channel),normalMapUv:we&&f(p.normalMap.channel),displacementMapUv:Ze&&f(p.displacementMap.channel),emissiveMapUv:Xe&&f(p.emissiveMap.channel),metalnessMapUv:dt&&f(p.metalnessMap.channel),roughnessMapUv:pt&&f(p.roughnessMap.channel),anisotropyMapUv:Ue&&f(p.anisotropyMap.channel),clearcoatMapUv:P&&f(p.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&f(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:de&&f(p.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&f(p.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&f(p.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&f(p.sheenColorMap.channel),sheenRoughnessMapUv:se&&f(p.sheenRoughnessMap.channel),specularMapUv:re&&f(p.specularMap.channel),specularColorMapUv:Ee&&f(p.specularColorMap.channel),specularIntensityMapUv:He&&f(p.specularIntensityMap.channel),transmissionMapUv:F&&f(p.transmissionMap.channel),thicknessMapUv:oe&&f(p.thicknessMap.channel),alphaMapUv:C&&f(p.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(we||bt),vertexNormals:!!N.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!N.attributes.uv&&(Fe||C),fog:!!L,useFog:p.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||N.attributes.normal===void 0&&we===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ne,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:he,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(ue=>ue.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:z,decodeVideoTexture:Fe&&p.map.isVideoTexture===!0&&At.getTransfer(p.map.colorSpace)===Ct,decodeVideoTextureEmissive:Xe&&p.emissiveMap.isVideoTexture===!0&&At.getTransfer(p.emissiveMap.colorSpace)===Ct,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Gt,flipSided:p.side===Cn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:K&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(K&&p.extensions.multiDraw===!0||je)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return ye.vertexUv1s=l.has(1),ye.vertexUv2s=l.has(2),ye.vertexUv3s=l.has(3),l.clear(),ye}function y(p){let M=[];if(p.shaderID?M.push(p.shaderID):(M.push(p.customVertexShaderID),M.push(p.customFragmentShaderID)),p.defines!==void 0)for(let D in p.defines)M.push(D),M.push(p.defines[D]);return p.isRawShaderMaterial===!1&&(g(M,p),x(M,p)),M.push(p.customProgramCacheKey),M.join()}function g(p,M){p.push(M.precision),p.push(M.outputColorSpace),p.push(M.envMapMode),p.push(M.envMapPMREM),p.push(M.envMapMaxLod),p.push(M.envMapSize),p.push(M.mapUv),p.push(M.alphaMapUv),p.push(M.lightMapUv),p.push(M.aoMapUv),p.push(M.bumpMapUv),p.push(M.normalMapUv),p.push(M.displacementMapUv),p.push(M.emissiveMapUv),p.push(M.metalnessMapUv),p.push(M.roughnessMapUv),p.push(M.anisotropyMapUv),p.push(M.clearcoatMapUv),p.push(M.clearcoatNormalMapUv),p.push(M.clearcoatRoughnessMapUv),p.push(M.diffuseRoughnessMapUv),p.push(M.iridescenceMapUv),p.push(M.iridescenceThicknessMapUv),p.push(M.sheenColorMapUv),p.push(M.sheenRoughnessMapUv),p.push(M.specularMapUv),p.push(M.specularColorMapUv),p.push(M.specularIntensityMapUv),p.push(M.transmissionMapUv),p.push(M.thicknessMapUv),p.push(M.combine),p.push(M.fogExp2),p.push(M.sizeAttenuation),p.push(M.morphTargetsCount),p.push(M.numSunLights),p.push(M.numDirLights),p.push(M.numPointLights),p.push(M.numSpotLights),p.push(M.numSpotLightMaps),p.push(M.numHemiLights),p.push(M.numRectAreaLights),p.push(M.numSunLightShadows),p.push(M.numDirLightShadows),p.push(M.numPointLightShadows),p.push(M.numSpotLightShadows),p.push(M.numSpotLightShadowsWithMaps),p.push(M.numLightProbeGrids),p.push(M.shadowMapType),p.push(M.toneMapping),p.push(M.numClippingPlanes),p.push(M.numClipIntersection),p.push(M.depthPacking)}function x(p,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function v(p){let M=d[p.type],D;if(M){let w=Bi[M];D=Pc.clone(w.uniforms)}else D=p.uniforms;return D}function b(p,M){let D=u.get(M);return D!==void 0?++D.usedTimes:(D=new Mv(i,M,p,s),c.push(D),u.set(M,D)),D}function S(p){if(--p.usedTimes===0){let M=c.indexOf(p);c[M]=c[c.length-1],c.pop(),u.delete(p.cacheKey),p.destroy()}}function A(p){o.remove(p)}function _(){o.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:v,acquireProgram:b,releaseProgram:S,releaseShaderCache:A,programs:c,dispose:_}}function Tv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function wv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function ip(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function sp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,m,y,g,x){let v=i[e];return v===void 0?(v={id:d.id,object:d,geometry:f,material:m,materialVariant:a(d),groupOrder:y,renderOrder:d.renderOrder,z:g,group:x},i[e]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=m,v.materialVariant=a(d),v.groupOrder=y,v.renderOrder=d.renderOrder,v.z=g,v.group=x),e++,v}function l(d,f,m,y,g,x,v){v.reversedDepth===!0&&(g=-g);let b=o(d,f,m,y,g,x);m.transmission>0?n.push(b):m.transparent===!0?s.push(b):t.push(b)}function c(d,f,m,y,g,x){let v=o(d,f,m,y,g,x);m.transmission>0?n.unshift(v):m.transparent===!0?s.unshift(v):t.unshift(v)}function u(d,f){t.length>1&&t.sort(d||wv),n.length>1&&n.sort(f||ip),s.length>1&&s.sort(f||ip)}function h(){for(let d=e,f=i.length;d<f;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function Cv(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new sp,i.set(n,[a])):s>=r.length?(a=new sp,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Rv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new B,color:new rt};break;case"SpotLight":t={position:new B,direction:new B,color:new rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new rt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new rt,groundColor:new rt};break;case"RectAreaLight":t={color:new rt,position:new B,halfWidth:new B,halfHeight:new B};break}return i[e.id]=t,t}}}function Pv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Dv=0;function Iv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Lv(i){let e=new Rv,t=Pv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new B,r=new Mt,a=new Mt;function o(c){let u=0,h=0,d=0,f=0,m=0,y=0,g=0,x=0,v=0,b=0,S=0,A=0,_=0,p=0,M=0,D=0;c.sort(Iv);for(let R=0,I=c.length;R<I;R++){let L=c[R],N=L.color,O=L.intensity,W=L.distance,k=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Cs?k=L.shadow.map.texture:k=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=N.r*O,h+=N.g*O,d+=N.b*O;else if(L.isSunLight){let q=e.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let V=L.shadow,Q=t.get(L);Q.shadowIntensity=V.intensity,Q.shadowBias=V.bias,Q.shadowNormalBias=V.normalBias,Q.shadowRadius=V.radius,Q.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[m]=Q,n.sunShadowMap[m]=k;let j=V.getViewportCount();for(let he=0;he<j;he++)n.sunShadowMatrix[y+he]=V.getMatrix(he),n.sunShadowCascade[y+he]=V._cascadeData[he];y+=j,m++}n.sun[f]=q,f++}else if(L.isDirectionalLight){let q=e.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let V=L.shadow,Q=t.get(L);Q.shadowIntensity=V.intensity,Q.shadowBias=V.bias,Q.shadowNormalBias=V.normalBias,Q.shadowRadius=V.radius,Q.shadowMapSize=V.mapSize,n.directionalShadow[g]=Q,n.directionalShadowMap[g]=k,n.directionalShadowMatrix[g]=L.shadow.matrix,A++}n.directional[g]=q,g++}else if(L.isSpotLight){let q=e.get(L);q.position.setFromMatrixPosition(L.matrixWorld),q.color.copy(N).multiplyScalar(O),q.distance=W,q.coneCos=Math.cos(L.angle),q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),q.decay=L.decay,n.spot[v]=q;let V=L.shadow;if(L.map&&(n.spotLightMap[M]=L.map,M++,V.updateMatrices(L),L.castShadow&&D++),n.spotLightMatrix[v]=V.matrix,L.castShadow){let Q=t.get(L);Q.shadowIntensity=V.intensity,Q.shadowBias=V.bias,Q.shadowNormalBias=V.normalBias,Q.shadowRadius=V.radius,Q.shadowMapSize=V.mapSize,n.spotShadow[v]=Q,n.spotShadowMap[v]=k,p++}v++}else if(L.isRectAreaLight){let q=e.get(L);q.color.copy(N).multiplyScalar(O),q.halfWidth.set(L.width*.5,0,0),q.halfHeight.set(0,L.height*.5,0),n.rectArea[b]=q,b++}else if(L.isPointLight){let q=e.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),q.distance=L.distance,q.decay=L.decay,L.castShadow){let V=L.shadow,Q=t.get(L);Q.shadowIntensity=V.intensity,Q.shadowBias=V.bias,Q.shadowNormalBias=V.normalBias,Q.shadowRadius=V.radius,Q.shadowMapSize=V.mapSize,Q.shadowCameraNear=V.camera.near,Q.shadowCameraFar=V.camera.far,n.pointShadow[x]=Q,n.pointShadowMap[x]=k,n.pointShadowMatrix[x]=L.shadow.matrix,_++}n.point[x]=q,x++}else if(L.isHemisphereLight){let q=e.get(L);q.skyColor.copy(L.color).multiplyScalar(O),q.groundColor.copy(L.groundColor).multiplyScalar(O),n.hemi[S]=q,S++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ge.LTC_FLOAT_1,n.rectAreaLTC2=Ge.LTC_FLOAT_2):(n.rectAreaLTC1=Ge.LTC_HALF_1,n.rectAreaLTC2=Ge.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let w=n.hash;(w.sunLength!==f||w.directionalLength!==g||w.pointLength!==x||w.spotLength!==v||w.rectAreaLength!==b||w.hemiLength!==S||w.numSunShadows!==m||w.numDirectionalShadows!==A||w.numPointShadows!==_||w.numSpotShadows!==p||w.numSpotMaps!==M)&&(n.sun.length=f,n.directional.length=g,n.spot.length=v,n.rectArea.length=b,n.point.length=x,n.hemi.length=S,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=_,n.pointShadowMap.length=_,n.pointShadowMatrix.length=_,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+M-D,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=D,w.sunLength=f,w.directionalLength=g,w.pointLength=x,w.spotLength=v,w.rectAreaLength=b,w.hemiLength=S,w.numSunShadows=m,w.numDirectionalShadows=A,w.numPointShadows=_,w.numSpotShadows=p,w.numSpotMaps=M,n.version=Dv++)}function l(c,u){let h=0,d=0,f=0,m=0,y=0,g=0,x=u.matrixWorldInverse;for(let v=0,b=c.length;v<b;v++){let S=c[v];if(S.isSunLight){let A=n.sun[h];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(x),h++}else if(S.isDirectionalLight){let A=n.directional[d];A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(x),d++}else if(S.isSpotLight){let A=n.spot[m];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(x),A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(x),m++}else if(S.isRectAreaLight){let A=n.rectArea[y];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(x),a.identity(),r.copy(S.matrixWorld),r.premultiply(x),a.extractRotation(r),A.halfWidth.set(S.width*.5,0,0),A.halfHeight.set(0,S.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),y++}else if(S.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(x),f++}else if(S.isHemisphereLight){let A=n.hemi[g];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(x),g++}}}return{setup:o,setupView:l,state:n}}function rp(i){let e=new Lv(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){n.push(h)}function l(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Fv(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new rp(i),e.set(s,[o])):r>=a.length?(o=new rp(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Nv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Uv=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Bv=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],Ov=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],ap=new Mt,no=new B,Ah=new B;function Hv(i,e,t){let n=new Ss,s=new Se,r=new Se,a=new Rt,o=new Dl,l=new Il,c={},u=t.maxTextureSize,h={[Ts]:Cn,[Cn]:Ts,[Gt]:Gt},d=new en({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:Nv,fragmentShader:Uv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new Ot;m.setAttribute("position",new Ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new It(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ga;let x=this.type;this.render=function(_,p,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||_.length===0)return;this.type===Jd&&(ct("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ga);let D=i.getRenderTarget(),w=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Js),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let L=x!==this.type;L&&p.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(O=>O.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,O=_.length;N<O;N++){let W=_[N],k=W.shadow;if(k===void 0){ct("WebGLShadowMap:",W,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let q=k.getFrameExtents();s.multiply(q),r.copy(k.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/q.x),s.x=r.x*q.x,k.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/q.y),s.y=r.y*q.y,k.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=V,k.map===null||L===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Gr){if(W.isPointLight){ct("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new un(s.x,s.y,{format:Cs,type:Zn,minFilter:cn,magFilter:cn,generateMipmaps:!1}),k.map.texture.name=W.name+".shadowMap",k.map.depthTexture=new ns(s.x,s.y,Rn),k.map.depthTexture.name=W.name+".shadowMapDepth",k.map.depthTexture.format=Pi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=kt,k.map.depthTexture.magFilter=kt}else W.isPointLight?(k.map=new so(s.x),k.map.depthTexture=new Ra(s.x,gi)):(k.map=new un(s.x,s.y),k.map.depthTexture=new ns(s.x,s.y,gi)),k.map.depthTexture.name=W.name+".shadowMap",k.map.depthTexture.format=Pi,this.type===Ga?(k.map.depthTexture.compareFunction=V?oh:ah,k.map.depthTexture.minFilter=cn,k.map.depthTexture.magFilter=cn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=kt,k.map.depthTexture.magFilter=kt);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let Q=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();W.isPointLight!==!0&&k.updateMatrices(W,M);let j=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:M.layers;for(let he=0;he<Q;he++){let Le=k.getCamera(he);if(W.isPointLight){let Y=k.camera,_e=k.matrix,be=W.distance||Y.far;be!==Y.far&&(Y.far=be,Y.updateProjectionMatrix()),no.setFromMatrixPosition(W.matrixWorld),Y.position.copy(no),Ah.copy(Y.position),Ah.add(Bv[he]),Y.up.copy(Ov[he]),Y.lookAt(Ah),Y.updateMatrixWorld(),_e.makeTranslation(-no.x,-no.y,-no.z),ap.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),k._frustum.setFromProjectionMatrix(ap,Y.coordinateSystem,Y.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,he),i.clear();else{he===0&&(i.setRenderTarget(k.map),i.clear());let Y=k.getViewport(he);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),I.viewport(a)}n=k.getFrustum(he),S(p,M,Le,W,j,this.type)}k.isPointLightShadow!==!0&&this.type===Gr&&v(k,M),k.needsUpdate=!1}x=this.type,g.needsUpdate=!1,i.setRenderTarget(D,w,R)};function v(_,p){let M=e.update(y);d.defines.VSM_SAMPLES!==_.blurSamples&&(d.defines.VSM_SAMPLES=_.blurSamples,f.defines.VSM_SAMPLES=_.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),_.mapPass===null?_.mapPass=new un(s.x,s.y,{format:Cs,type:Zn}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),d.uniforms.shadow_pass.value=_.map.depthTexture,d.uniforms.resolution.value.set(_.map.width,_.map.height),d.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(p,null,M,d,y,null),f.uniforms.shadow_pass.value=_.mapPass.texture,f.uniforms.resolution.value.set(_.map.width,_.map.height),f.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(p,null,M,f,y,null)}function b(_,p,M,D){let w=null,R=M.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(R!==void 0)w=R;else if(w=M.isPointLight===!0?l:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let I=w.uuid,L=p.uuid,N=c[I];N===void 0&&(N={},c[I]=N);let O=N[L];O===void 0&&(O=w.clone(),N[L]=O,p.addEventListener("dispose",A)),w=O}if(w.visible=p.visible,w.wireframe=p.wireframe,D===Gr?w.side=p.shadowSide!==null?p.shadowSide:p.side:w.side=p.shadowSide!==null?p.shadowSide:h[p.side],w.alphaMap=p.alphaMap,w.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,w.map=p.map,w.clipShadows=p.clipShadows,w.clippingPlanes=p.clippingPlanes,w.clipIntersection=p.clipIntersection,w.displacementMap=p.displacementMap,w.displacementScale=p.displacementScale,w.displacementBias=p.displacementBias,w.wireframeLinewidth=p.wireframeLinewidth,w.linewidth=p.linewidth,M.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let I=i.properties.get(w);I.light=M}return w}function S(_,p,M,D,w,R){if(_.visible===!1)return;if(_.layers.test(w)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&R===Gr)&&(!_.frustumCulled||_.intersectsFrustum(n))){_.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,_.matrixWorld);let N=e.update(_),O=_.material;if(Array.isArray(O)){let W=N.groups;for(let k=0,q=W.length;k<q;k++){let V=W[k],Q=O[V.materialIndex];if(Q&&Q.visible){let j=b(_,Q,D,R);_.onBeforeShadow(i,_,p,M,N,j,V),i.renderBufferDirect(M,null,N,j,_,V),_.onAfterShadow(i,_,p,M,N,j,V)}}}else if(O.visible){let W=b(_,O,D,R);_.onBeforeShadow(i,_,p,M,N,W,null),i.renderBufferDirect(M,null,N,W,_,null),_.onAfterShadow(i,_,p,M,N,W,null)}}let L=_.children;for(let N=0,O=L.length;N<O;N++)S(L[N],p,M,D,w,R)}function A(_){_.target.removeEventListener("dispose",A);for(let M in c){let D=c[M],w=_.target.uuid;w in D&&(D[w].dispose(),delete D[w])}}}function Vv(i,e){function t(){let F=!1,oe=new Rt,xe=null,C=new Rt(0,0,0,0);return{setMask:function(J){xe!==J&&!F&&(i.colorMask(J,J,J,J),xe=J)},setLocked:function(J){F=J},setClear:function(J,G,K,z,pe){pe===!0&&(J*=z,G*=z,K*=z),oe.set(J,G,K,z),C.equals(oe)===!1&&(i.clearColor(J,G,K,z),C.copy(oe))},reset:function(){F=!1,xe=null,C.set(-1,0,0,0)}}}function n(){let F=!1,oe=!1,xe=null,C=null,J=null;return{setReversed:function(G){if(oe!==G){let K=e.get("EXT_clip_control");G?K.clipControlEXT(K.LOWER_LEFT_EXT,K.ZERO_TO_ONE_EXT):K.clipControlEXT(K.LOWER_LEFT_EXT,K.NEGATIVE_ONE_TO_ONE_EXT),oe=G;let z=J;J=null,this.setClear(z)}},getReversed:function(){return oe},setTest:function(G){G?ne(i.DEPTH_TEST):Ae(i.DEPTH_TEST)},setMask:function(G){xe!==G&&!F&&(i.depthMask(G),xe=G)},setFunc:function(G){if(oe&&(G=Pf[G]),C!==G){switch(G){case dl:i.depthFunc(i.NEVER);break;case fl:i.depthFunc(i.ALWAYS);break;case pl:i.depthFunc(i.LESS);break;case Cr:i.depthFunc(i.LEQUAL);break;case ml:i.depthFunc(i.EQUAL);break;case gl:i.depthFunc(i.GEQUAL);break;case xl:i.depthFunc(i.GREATER);break;case yl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}C=G}},setLocked:function(G){F=G},setClear:function(G){J!==G&&(J=G,oe&&(G=1-G),i.clearDepth(G))},reset:function(){F=!1,xe=null,C=null,J=null,oe=!1}}}function s(){let F=!1,oe=null,xe=null,C=null,J=null,G=null,K=null,z=null,pe=null;return{setTest:function(ye){F||(ye?ne(i.STENCIL_TEST):Ae(i.STENCIL_TEST))},setMask:function(ye){oe!==ye&&!F&&(i.stencilMask(ye),oe=ye)},setFunc:function(ye,ue,Ye){(xe!==ye||C!==ue||J!==Ye)&&(i.stencilFunc(ye,ue,Ye),xe=ye,C=ue,J=Ye)},setOp:function(ye,ue,Ye){(G!==ye||K!==ue||z!==Ye)&&(i.stencilOp(ye,ue,Ye),G=ye,K=ue,z=Ye)},setLocked:function(ye){F=ye},setClear:function(ye){pe!==ye&&(i.clearStencil(ye),pe=ye)},reset:function(){F=!1,oe=null,xe=null,C=null,J=null,G=null,K=null,z=null,pe=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,u={},h={},d={},f=new WeakMap,m=[],y=null,g=!1,x=null,v=null,b=null,S=null,A=null,_=null,p=null,M=new rt(0,0,0),D=0,w=!1,R=null,I=null,L=null,N=null,O=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,q=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(V)[1]),k=q>=1):V.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),k=q>=2);let Q=null,j={},he=i.getParameter(i.SCISSOR_BOX),Le=i.getParameter(i.VIEWPORT),Y=new Rt().fromArray(he),_e=new Rt().fromArray(Le);function be(F,oe,xe,C){let J=new Uint8Array(4),G=i.createTexture();i.bindTexture(F,G),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let K=0;K<xe;K++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(oe,0,i.RGBA,1,1,C,0,i.RGBA,i.UNSIGNED_BYTE,J):i.texImage2D(oe+K,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,J);return G}let ie={};ie[i.TEXTURE_2D]=be(i.TEXTURE_2D,i.TEXTURE_2D,1),ie[i.TEXTURE_CUBE_MAP]=be(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[i.TEXTURE_2D_ARRAY]=be(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ie[i.TEXTURE_3D]=be(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ne(i.DEPTH_TEST),a.setFunc(Cr),we(!1),Ze(ku),ne(i.CULL_FACE),ve(Js);function ne(F){u[F]!==!0&&(i.enable(F),u[F]=!0)}function Ae(F){u[F]!==!1&&(i.disable(F),u[F]=!1)}function je(F,oe){return F===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===oe&&d[i.READ_FRAMEBUFFER]===oe?!1:(i.bindFramebuffer(i.FRAMEBUFFER,oe),d[i.DRAW_FRAMEBUFFER]=oe,d[i.READ_FRAMEBUFFER]=oe,!0):d[F]===oe?!1:(i.bindFramebuffer(F,oe),d[F]=oe,!0)}function Fe(F){return F===i.FRAMEBUFFER&&(F=i.DRAW_FRAMEBUFFER),d[F]||null}function qe(F,oe){let xe=m,C=!1;if(F){xe=f.get(oe),xe===void 0&&(xe=[],f.set(oe,xe));let J=F.textures;if(xe.length!==J.length||xe[0]!==i.COLOR_ATTACHMENT0){for(let G=0,K=J.length;G<K;G++)xe[G]=i.COLOR_ATTACHMENT0+G;xe.length=J.length,C=!0}}else xe[0]!==i.BACK&&(xe[0]=i.BACK,C=!0);C&&i.drawBuffers(xe)}function Ne(F){return y!==F?(i.useProgram(F),y=F,!0):!1}let ae={[Ks]:i.FUNC_ADD,[Kd]:i.FUNC_SUBTRACT,[jd]:i.FUNC_REVERSE_SUBTRACT};ae[Qd]=i.MIN,ae[ef]=i.MAX;let ge={[tf]:i.ZERO,[nf]:i.ONE,[sf]:i.SRC_COLOR,[Wu]:i.SRC_ALPHA,[uf]:i.SRC_ALPHA_SATURATE,[lf]:i.DST_COLOR,[af]:i.DST_ALPHA,[rf]:i.ONE_MINUS_SRC_COLOR,[qu]:i.ONE_MINUS_SRC_ALPHA,[cf]:i.ONE_MINUS_DST_COLOR,[of]:i.ONE_MINUS_DST_ALPHA,[hf]:i.CONSTANT_COLOR,[df]:i.ONE_MINUS_CONSTANT_COLOR,[ff]:i.CONSTANT_ALPHA,[pf]:i.ONE_MINUS_CONSTANT_ALPHA};function ve(F,oe,xe,C,J,G,K,z,pe,ye){if(F===Js){g===!0&&(Ae(i.BLEND),g=!1);return}if(g===!1&&(ne(i.BLEND),g=!0),F!==$d){if(F!==x||ye!==w){if((v!==Ks||A!==Ks)&&(i.blendEquation(i.FUNC_ADD),v=Ks,A=Ks),ye)switch(F){case Wr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $s:i.blendFunc(i.ONE,i.ONE);break;case zu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:lt("WebGLState: Invalid blending: ",F);break}else switch(F){case Wr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case zu:lt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gu:lt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:lt("WebGLState: Invalid blending: ",F);break}b=null,S=null,_=null,p=null,M.set(0,0,0),D=0,x=F,w=ye}return}J=J||oe,G=G||xe,K=K||C,(oe!==v||J!==A)&&(i.blendEquationSeparate(ae[oe],ae[J]),v=oe,A=J),(xe!==b||C!==S||G!==_||K!==p)&&(i.blendFuncSeparate(ge[xe],ge[C],ge[G],ge[K]),b=xe,S=C,_=G,p=K),(z.equals(M)===!1||pe!==D)&&(i.blendColor(z.r,z.g,z.b,pe),M.copy(z),D=pe),x=F,w=!1}function Be(F,oe){F.side===Gt?Ae(i.CULL_FACE):ne(i.CULL_FACE);let xe=F.side===Cn;oe&&(xe=!xe),we(xe),F.blending===Wr&&F.transparent===!1?ve(Js):ve(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let C=F.stencilWrite;o.setTest(C),C&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),dt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ne(i.SAMPLE_ALPHA_TO_COVERAGE):Ae(i.SAMPLE_ALPHA_TO_COVERAGE)}function we(F){R!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),R=F)}function Ze(F){F!==Yd?(ne(i.CULL_FACE),F!==I&&(F===ku?i.cullFace(i.BACK):F===Zd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ae(i.CULL_FACE),I=F}function Xe(F){F!==L&&(k&&i.lineWidth(F),L=F)}function dt(F,oe,xe){F?(ne(i.POLYGON_OFFSET_FILL),(N!==oe||O!==xe)&&(N=oe,O=xe,a.getReversed()&&(oe=-oe,xe=-xe),i.polygonOffset(oe,xe))):Ae(i.POLYGON_OFFSET_FILL)}function pt(F){F?ne(i.SCISSOR_TEST):Ae(i.SCISSOR_TEST)}function bt(F){F===void 0&&(F=i.TEXTURE0+W-1),Q!==F&&(i.activeTexture(F),Q=F)}function H(F,oe,xe){xe===void 0&&(Q===null?xe=i.TEXTURE0+W-1:xe=Q);let C=j[xe];C===void 0&&(C={type:void 0,texture:void 0},j[xe]=C),(C.type!==F||C.texture!==oe)&&(Q!==xe&&(i.activeTexture(xe),Q=xe),i.bindTexture(F,oe||ie[F]),C.type=F,C.texture=oe)}function ce(){let F=j[Q];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function fe(){try{i.compressedTexImage2D(...arguments)}catch(F){lt("WebGLState:",F)}}function Oe(){try{i.compressedTexImage3D(...arguments)}catch(F){lt("WebGLState:",F)}}function le(){try{i.texSubImage2D(...arguments)}catch(F){lt("WebGLState:",F)}}function et(){try{i.texSubImage3D(...arguments)}catch(F){lt("WebGLState:",F)}}function Ie(){try{i.compressedTexSubImage2D(...arguments)}catch(F){lt("WebGLState:",F)}}function Ue(){try{i.compressedTexSubImage3D(...arguments)}catch(F){lt("WebGLState:",F)}}function P(){try{i.texStorage2D(...arguments)}catch(F){lt("WebGLState:",F)}}function E(){try{i.texStorage3D(...arguments)}catch(F){lt("WebGLState:",F)}}function X(){try{i.texImage2D(...arguments)}catch(F){lt("WebGLState:",F)}}function de(){try{i.texImage3D(...arguments)}catch(F){lt("WebGLState:",F)}}function ee(F){return h[F]!==void 0?h[F]:i.getParameter(F)}function Me(F,oe){h[F]!==oe&&(i.pixelStorei(F,oe),h[F]=oe)}function Te(F){Y.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),Y.copy(F))}function se(F){_e.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),_e.copy(F))}function re(F,oe){let xe=c.get(oe);xe===void 0&&(xe=new WeakMap,c.set(oe,xe));let C=xe.get(F);C===void 0&&(C=i.getUniformBlockIndex(oe,F.name),i.uniformBlockBinding(oe,C,C),xe.set(F,C))}function Ee(F,oe,xe){let J=c.get(oe).get(F);l[J]!==xe&&(i.bindBufferBase(i.UNIFORM_BUFFER,J,xe),l[J]=xe)}function He(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},Q=null,j={},d={},l={},f=new WeakMap,m=[],y=null,g=!1,x=null,v=null,b=null,S=null,A=null,_=null,p=null,M=new rt(0,0,0),D=0,w=!1,R=null,I=null,L=null,N=null,O=null,Y.set(0,0,i.canvas.width,i.canvas.height),_e.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ne,disable:Ae,bindFramebuffer:je,getBoundFramebuffer:Fe,drawBuffers:qe,useProgram:Ne,setBlending:ve,setMaterial:Be,setFlipSided:we,setCullFace:Ze,setLineWidth:Xe,setPolygonOffset:dt,setScissorTest:pt,activeTexture:bt,bindTexture:H,unbindTexture:ce,compressedTexImage2D:fe,compressedTexImage3D:Oe,texImage2D:X,texImage3D:de,pixelStorei:Me,getParameter:ee,updateUBOMapping:re,uniformBlockBinding:Ee,texStorage2D:P,texStorage3D:E,texSubImage2D:le,texSubImage3D:et,compressedTexSubImage2D:Ie,compressedTexSubImage3D:Ue,scissor:Te,viewport:se,reset:He}}function kv(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Se,u=new WeakMap,h=new Set,d,f=new WeakMap,m=new Set,y=new FinalizationRegistry(P=>m.delete(P)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,E){return g?new OffscreenCanvas(P,E):Pr("canvas")}function v(P,E,X){let de=1,ee=Ue(P);if((ee.width>X||ee.height>X)&&(de=X/Math.max(ee.width,ee.height)),de<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Me=Math.floor(de*ee.width),Te=Math.floor(de*ee.height);d===void 0&&(d=x(Me,Te));let se=E?x(Me,Te):d;return se.width=Me,se.height=Te,se.getContext("2d").drawImage(P,0,0,Me,Te),ct("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+Me+"x"+Te+")."),se}else return"data"in P&&ct("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),P;return P}function b(P){return P.type===Rn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function S(P){i.generateMipmap(P)}function A(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(P,E,X,de,ee,Me=!1){if(P!==null){if(i[P]!==void 0)return i[P];ct("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Te;de&&(Te=e.get("EXT_texture_norm16"),Te||ct("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let se=E;if(E===i.RED&&(X===i.FLOAT&&(se=i.R32F),X===i.HALF_FLOAT&&(se=i.R16F),X===i.UNSIGNED_BYTE&&(se=i.R8),X===i.UNSIGNED_SHORT&&Te&&(se=Te.R16_EXT),X===i.SHORT&&Te&&(se=Te.R16_SNORM_EXT)),E===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(se=i.R8UI),X===i.UNSIGNED_SHORT&&(se=i.R16UI),X===i.UNSIGNED_INT&&(se=i.R32UI),X===i.BYTE&&(se=i.R8I),X===i.SHORT&&(se=i.R16I),X===i.INT&&(se=i.R32I)),E===i.RG&&(X===i.FLOAT&&(se=i.RG32F),X===i.HALF_FLOAT&&(se=i.RG16F),X===i.UNSIGNED_BYTE&&(se=i.RG8),X===i.UNSIGNED_SHORT&&Te&&(se=Te.RG16_EXT),X===i.SHORT&&Te&&(se=Te.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(se=i.RG8UI),X===i.UNSIGNED_SHORT&&(se=i.RG16UI),X===i.UNSIGNED_INT&&(se=i.RG32UI),X===i.BYTE&&(se=i.RG8I),X===i.SHORT&&(se=i.RG16I),X===i.INT&&(se=i.RG32I)),E===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(se=i.RGB8UI),X===i.UNSIGNED_SHORT&&(se=i.RGB16UI),X===i.UNSIGNED_INT&&(se=i.RGB32UI),X===i.BYTE&&(se=i.RGB8I),X===i.SHORT&&(se=i.RGB16I),X===i.INT&&(se=i.RGB32I)),E===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(se=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(se=i.RGBA16UI),X===i.UNSIGNED_INT&&(se=i.RGBA32UI),X===i.BYTE&&(se=i.RGBA8I),X===i.SHORT&&(se=i.RGBA16I),X===i.INT&&(se=i.RGBA32I)),E===i.RGB&&(X===i.UNSIGNED_SHORT&&Te&&(se=Te.RGB16_EXT),X===i.SHORT&&Te&&(se=Te.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(se=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(se=i.R11F_G11F_B10F)),E===i.RGBA){let re=Me?Sa:At.getTransfer(ee);X===i.FLOAT&&(se=i.RGBA32F),X===i.HALF_FLOAT&&(se=i.RGBA16F),X===i.UNSIGNED_BYTE&&(se=re===Ct?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&Te&&(se=Te.RGBA16_EXT),X===i.SHORT&&Te&&(se=Te.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(se=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(se=i.RGB5_A1)}return(se===i.R16F||se===i.R32F||se===i.RG16F||se===i.RG32F||se===i.RGBA16F||se===i.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function p(P,E){let X;return P?E===null||E===gi||E===Qs?X=i.DEPTH24_STENCIL8:E===Rn?X=i.DEPTH32F_STENCIL8:E===qr&&(X=i.DEPTH24_STENCIL8,ct("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===gi||E===Qs?X=i.DEPTH_COMPONENT24:E===Rn?X=i.DEPTH_COMPONENT32F:E===qr&&(X=i.DEPTH_COMPONENT16),X}function M(P,E){return b(P)===!0||P.isFramebufferTexture&&P.minFilter!==kt&&P.minFilter!==cn?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function D(P){let E=new WeakRef(P);n.get(P).__ref=E,m.add(E),y.register(P,E,E)}function w(P){let E=n.get(P).__ref;E!==void 0&&(m.delete(E),y.unregister(E))}function R(P){L(P.target)}function I(P){N(P.target)}function L(P){P.removeEventListener("dispose",R),w(P),W(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&h.delete(P)}function N(P){P.removeEventListener("dispose",I),w(P),q(P)}function O(){for(let P of m){let E=P.deref();E!==void 0&&(E.isRenderTarget===!0?N(E):L(E))}m.clear(),h.clear()}function W(P){let E=n.get(P);if(E.__webglInit===void 0)return;let X=P.source,de=f.get(X);if(de){let ee=de[E.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&k(P),Object.keys(de).length===0&&f.delete(X)}n.remove(P)}function k(P){let E=n.get(P);i.deleteTexture(E.__webglTexture);let X=P.source,de=f.get(X);delete de[E.__cacheKey],a.memory.textures--}function q(P){let E=n.get(P);E.__depthDisposeCallback&&E.__depthDisposeCallback();let X=P.depthTexture;if(X&&X.renderTarget===P&&L(X),P.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(E.__webglFramebuffer[ee]))for(let Me=0;Me<E.__webglFramebuffer[ee].length;Me++)i.deleteFramebuffer(E.__webglFramebuffer[ee][Me]);else i.deleteFramebuffer(E.__webglFramebuffer[ee]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[ee])}else{if(Array.isArray(E.__webglFramebuffer))for(let ee=0;ee<E.__webglFramebuffer.length;ee++)i.deleteFramebuffer(E.__webglFramebuffer[ee]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ee=0;ee<E.__webglColorRenderbuffer.length;ee++)E.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[ee]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let de=P.textures;for(let ee=0,Me=de.length;ee<Me;ee++){let Te=n.get(de[ee]);Te.__webglTexture&&(i.deleteTexture(Te.__webglTexture),a.memory.textures--),n.remove(de[ee])}n.remove(P)}let V=0;function Q(){V=0}function j(){return V}function he(P){V=P}function Le(){let P=V;return P>=s.maxTextures&&ct("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,P}function Y(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.mipmapsAutoUpdate),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function _e(P,E){let X=n.get(P);if(P.isVideoTexture&&et(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&X.__version!==P.version){let de=P.image;if(de===null)ct("WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)ct("WebGLRenderer: Texture marked for update but image is incomplete");else{ve(X,P,E);return}}else P.isExternalTexture&&(X.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+E)}function be(P,E){let X=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&X.__version!==P.version){ve(X,P,E);return}else P.isExternalTexture&&(X.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+E)}function ie(P,E){let X=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&X.__version!==P.version){ve(X,P,E);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+E)}function ne(P,E){let X=n.get(P);if(P.version>0&&X.__version!==P.version){Be(X,P,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+E)}let Ae={[ji]:i.REPEAT,[Ci]:i.CLAMP_TO_EDGE,[vl]:i.MIRRORED_REPEAT},je={[kt]:i.NEAREST,[ql]:i.NEAREST_MIPMAP_NEAREST,[Qu]:i.NEAREST_MIPMAP_LINEAR,[cn]:i.LINEAR,[xf]:i.LINEAR_MIPMAP_NEAREST,[js]:i.LINEAR_MIPMAP_LINEAR},Fe={[Sf]:i.NEVER,[lh]:i.ALWAYS,[Mf]:i.LESS,[ah]:i.LEQUAL,[bf]:i.EQUAL,[oh]:i.GEQUAL,[Af]:i.GREATER,[Ef]:i.NOTEQUAL};function qe(P,E){let X=E.magFilter,de=E.minFilter;if(E.type===Rn&&E.format!==Pi&&E.format!==Ni&&e.has("OES_texture_float_linear")===!1&&((X!==kt||de!==kt&&de!==ql)&&ni("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=kt,de=de!==kt&&de!==cn&&E.mipmaps.length>0?ql:kt),i.texParameteri(P,i.TEXTURE_WRAP_S,Ae[E.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Ae[E.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Ae[E.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,je[X]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,je[de]),E.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Fe[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===kt||E.minFilter!==Qu&&E.minFilter!==js||E.type===Rn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Ne(P,E){let X=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",R),D(E));let de=E.source,ee=f.get(de);ee===void 0&&(ee={},f.set(de,ee));let Me=Y(E);if(Me!==P.__cacheKey){ee[Me]===void 0&&(ee[Me]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,X=!0),ee[Me].usedTimes++;let Te=ee[P.__cacheKey];Te!==void 0&&(ee[P.__cacheKey].usedTimes--,Te.usedTimes===0&&k(E)),P.__cacheKey=Me,P.__webglTexture=ee[Me].texture}return X}function ae(P,E,X){return Math.floor(Math.floor(P/X)/E)}function ge(P,E,X,de){let Me=P.updateRanges;if(Me.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,X,de,E.data);else{Me.sort((He,F)=>He.start-F.start);let Te=0;for(let He=1;He<Me.length;He++){let F=Me[Te],oe=Me[He],xe=F.start+F.count,C=ae(oe.start,E.width,4),J=ae(F.start,E.width,4);oe.start<=xe+1&&C===J&&ae(oe.start+oe.count-1,E.width,4)===C?F.count=Math.max(F.count,oe.start+oe.count-F.start):(++Te,Me[Te]=oe)}Me.length=Te+1;let se=t.getParameter(i.UNPACK_ROW_LENGTH),re=t.getParameter(i.UNPACK_SKIP_PIXELS),Ee=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let He=0,F=Me.length;He<F;He++){let oe=Me[He],xe=Math.floor(oe.start/4),C=Math.ceil(oe.count/4),J=xe%E.width,G=Math.floor(xe/E.width),K=C,z=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,J),t.pixelStorei(i.UNPACK_SKIP_ROWS,G),t.texSubImage2D(i.TEXTURE_2D,0,J,G,K,z,X,de,E.data)}P.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,se),t.pixelStorei(i.UNPACK_SKIP_PIXELS,re),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ee)}}function ve(P,E,X){let de=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(de=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(de=i.TEXTURE_3D);let ee=Ne(P,E),Me=E.source;t.bindTexture(de,P.__webglTexture,i.TEXTURE0+X);let Te=n.get(Me);if(Me.version!==Te.__version||ee===!0){if(t.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let z=At.getPrimaries(At.workingColorSpace),pe=E.colorSpace===rs?null:At.getPrimaries(E.colorSpace),ye=E.colorSpace===rs||z===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let re=v(E.image,!1,s.maxTextureSize);re=Ie(E,re);let Ee=r.convert(E.format,E.colorSpace),He=r.convert(E.type),F=_(E.internalFormat,Ee,He,E.normalized,E.colorSpace,E.isVideoTexture);qe(de,E);let oe,xe=E.mipmaps,C=E.isVideoTexture!==!0,J=Te.__version===void 0||ee===!0,G=Me.dataReady,K=M(E,re);if(E.isDepthTexture)F=p(E.format===Ni,E.type),J&&(C?t.texStorage2D(i.TEXTURE_2D,1,F,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,F,re.width,re.height,0,Ee,He,null));else if(E.isDataTexture)if(xe.length>0){C&&J&&t.texStorage2D(i.TEXTURE_2D,K,F,xe[0].width,xe[0].height);for(let z=0,pe=xe.length;z<pe;z++)oe=xe[z],C?G&&t.texSubImage2D(i.TEXTURE_2D,z,0,0,oe.width,oe.height,Ee,He,oe.data):t.texImage2D(i.TEXTURE_2D,z,F,oe.width,oe.height,0,Ee,He,oe.data);E.generateMipmaps=!1}else C?(J&&t.texStorage2D(i.TEXTURE_2D,K,F,re.width,re.height),G&&ge(E,re,Ee,He)):t.texImage2D(i.TEXTURE_2D,0,F,re.width,re.height,0,Ee,He,re.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){C&&J&&t.texStorage3D(i.TEXTURE_2D_ARRAY,K,F,xe[0].width,xe[0].height,re.depth);for(let z=0,pe=xe.length;z<pe;z++)if(oe=xe[z],E.format!==xi)if(Ee!==null)if(C){if(G)if(E.layerUpdates.size>0){let ye=xh(oe.width,oe.height,E.format,E.type);for(let ue of E.layerUpdates){let Ye=oe.data.subarray(ue*ye/oe.data.BYTES_PER_ELEMENT,(ue+1)*ye/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,z,0,0,ue,oe.width,oe.height,1,Ee,Ye)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,z,0,0,0,oe.width,oe.height,re.depth,Ee,oe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,z,F,oe.width,oe.height,re.depth,0,oe.data,0,0);else ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else C?G&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,z,0,0,0,oe.width,oe.height,re.depth,Ee,He,oe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,z,F,oe.width,oe.height,re.depth,0,Ee,He,oe.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{C&&J&&t.texStorage2D(i.TEXTURE_2D,K,F,xe[0].width,xe[0].height);for(let z=0,pe=xe.length;z<pe;z++)oe=xe[z],E.format!==xi?Ee!==null?C?G&&t.compressedTexSubImage2D(i.TEXTURE_2D,z,0,0,oe.width,oe.height,Ee,oe.data):t.compressedTexImage2D(i.TEXTURE_2D,z,F,oe.width,oe.height,0,oe.data):ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):C?G&&t.texSubImage2D(i.TEXTURE_2D,z,0,0,oe.width,oe.height,Ee,He,oe.data):t.texImage2D(i.TEXTURE_2D,z,F,oe.width,oe.height,0,Ee,He,oe.data)}else if(E.isDataArrayTexture)if(C){if(J&&t.texStorage3D(i.TEXTURE_2D_ARRAY,K,F,re.width,re.height,re.depth),G)if(E.layerUpdates.size>0){let z=xh(re.width,re.height,E.format,E.type);for(let pe of E.layerUpdates){let ye=re.data.subarray(pe*z/re.data.BYTES_PER_ELEMENT,(pe+1)*z/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,pe,re.width,re.height,1,Ee,He,ye)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,Ee,He,re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,F,re.width,re.height,re.depth,0,Ee,He,re.data);else if(E.isData3DTexture)C?(J&&t.texStorage3D(i.TEXTURE_3D,K,F,re.width,re.height,re.depth),G&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,Ee,He,re.data)):t.texImage3D(i.TEXTURE_3D,0,F,re.width,re.height,re.depth,0,Ee,He,re.data);else if(E.isFramebufferTexture){if(J)if(C)t.texStorage2D(i.TEXTURE_2D,K,F,re.width,re.height);else{let z=re.width,pe=re.height;for(let ye=0;ye<K;ye++)t.texImage2D(i.TEXTURE_2D,ye,F,z,pe,0,Ee,He,null),z>>=1,pe>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let z=i.canvas;if(z.getAttribute("content")!=="drawable"&&z.setAttribute("content","drawable"),re.hasAttribute("drawable")||re.setAttribute("drawable",""),re.parentNode!==z){z.appendChild(re),h.add(E),z.onpaint=Ye=>{let at=Ye.changedElements;for(let mt of h)at.includes(mt.image)&&(mt.needsUpdate=!0)},z.requestPaint();return}let pe;try{pe=z.getElementImageDefaultSize(re)}catch(Ye){if(Ye.name!=="InvalidStateError")throw Ye;z.requestPaint();return}let ye=Math.ceil(pe.width),ue=Math.ceil(pe.height);if(ye===0||ue===0)return;(J||P.__width!==ye||P.__height!==ue)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,ye,ue,0,i.RGBA,i.UNSIGNED_BYTE,null),P.__width=ye,P.__height=ue),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,re,{width:ye,height:ue}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(xe.length>0){if(C&&J){let z=Ue(xe[0]);t.texStorage2D(i.TEXTURE_2D,K,F,z.width,z.height)}for(let z=0,pe=xe.length;z<pe;z++)oe=xe[z],C?G&&t.texSubImage2D(i.TEXTURE_2D,z,0,0,Ee,He,oe):t.texImage2D(i.TEXTURE_2D,z,F,Ee,He,oe);E.generateMipmaps=!1}else if(C){if(J){let z=Ue(re);t.texStorage2D(i.TEXTURE_2D,K,F,z.width,z.height)}G&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ee,He,re)}else t.texImage2D(i.TEXTURE_2D,0,F,Ee,He,re);b(E)&&E.mipmapsAutoUpdate===!0&&S(de),Te.__version=Me.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Be(P,E,X){if(E.image.length!==6)return;let de=Ne(P,E),ee=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+X);let Me=n.get(ee);if(ee.version!==Me.__version||de===!0){t.activeTexture(i.TEXTURE0+X);let Te=At.getPrimaries(At.workingColorSpace),se=E.colorSpace===rs?null:At.getPrimaries(E.colorSpace),re=E.colorSpace===rs||Te===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let Ee=E.isCompressedTexture||E.image[0].isCompressedTexture,He=E.image[0]&&E.image[0].isDataTexture,F=[];for(let ue=0;ue<6;ue++)!Ee&&!He?F[ue]=v(E.image[ue],!0,s.maxCubemapSize):F[ue]=He?E.image[ue].image:E.image[ue],F[ue]=Ie(E,F[ue]);let oe=F[0],xe=r.convert(E.format,E.colorSpace),C=r.convert(E.type),J=_(E.internalFormat,xe,C,E.normalized,E.colorSpace),G=E.isVideoTexture!==!0,K=Me.__version===void 0||de===!0,z=ee.dataReady,pe=M(E,oe);qe(i.TEXTURE_CUBE_MAP,E);let ye;if(E.isDepthTexture){if(J=p(E.format===Ni,E.type),K)if(G)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,J,oe.width,oe.height);else for(let ue=0;ue<6;ue++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,J,oe.width,oe.height,0,xe,C,null)}else if(Ee){G&&K&&t.texStorage2D(i.TEXTURE_CUBE_MAP,pe,J,oe.width,oe.height);for(let ue=0;ue<6;ue++){ye=F[ue].mipmaps;for(let Ye=0;Ye<ye.length;Ye++){let at=ye[Ye];E.format!==xi?xe!==null?G?z&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ye,0,0,at.width,at.height,xe,at.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ye,J,at.width,at.height,0,at.data):ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ye,0,0,at.width,at.height,xe,C,at.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ye,J,at.width,at.height,0,xe,C,at.data)}}}else{if(ye=E.mipmaps,G&&K){ye.length>0&&pe++;let ue=Ue(F[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,pe,J,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(He){G?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,F[ue].width,F[ue].height,xe,C,F[ue].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,J,F[ue].width,F[ue].height,0,xe,C,F[ue].data);for(let Ye=0;Ye<ye.length;Ye++){let mt=ye[Ye].image[ue].image;G?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ye+1,0,0,mt.width,mt.height,xe,C,mt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ye+1,J,mt.width,mt.height,0,xe,C,mt.data)}}else{G?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,xe,C,F[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,J,xe,C,F[ue]);for(let Ye=0;Ye<ye.length;Ye++){let at=ye[Ye];G?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ye+1,0,0,xe,C,at.image[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ye+1,J,xe,C,at.image[ue])}}}b(E)&&E.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),Me.__version=ee.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function we(P,E,X,de,ee,Me){let Te=r.convert(X.format,X.colorSpace),se=r.convert(X.type),re=_(X.internalFormat,Te,se,X.normalized,X.colorSpace),Ee=n.get(E),He=n.get(X);if(He.__renderTarget=E,!Ee.__hasExternalTextures){let F=Math.max(1,E.width>>Me),oe=Math.max(1,E.height>>Me);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,Me,re,F,oe,E.depth,0,Te,se,null):t.texImage2D(ee,Me,re,F,oe,0,Te,se,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),le(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,ee,He.__webglTexture,0,Oe(E)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,de,ee,He.__webglTexture,Me),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ze(P,E,X){if(i.bindRenderbuffer(i.RENDERBUFFER,P),E.depthBuffer){let de=E.depthTexture,ee=de&&de.isDepthTexture?de.type:null,Me=p(E.stencilBuffer,ee),Te=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;le(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Oe(E),Me,E.width,E.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe(E),Me,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Me,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,P)}else{let de=E.textures;for(let ee=0;ee<de.length;ee++){let Me=de[ee],Te=r.convert(Me.format,Me.colorSpace),se=r.convert(Me.type),re=_(Me.internalFormat,Te,se,Me.normalized,Me.colorSpace);le(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Oe(E),re,E.width,E.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe(E),re,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,re,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Xe(P,E,X){let de=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=n.get(E.depthTexture);ee.__renderTarget=E;let Me=de?E.depthTexture.image[0]:E.depthTexture.image;(!ee.__webglTexture||Me.width!==E.width||Me.height!==E.height)&&(Me.width=E.width,Me.height=E.height,E.depthTexture.needsUpdate=!0),de?ne(E.depthTexture,0):_e(E.depthTexture,0);let Te=ee.__webglTexture,se=Oe(E),re=de?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,Ee=E.depthTexture.format===Ni?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===Pi)le(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ee,re,Te,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,Ee,re,Te,0);else if(E.depthTexture.format===Ni)le(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ee,re,Te,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,Ee,re,Te,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function dt(P){let E=n.get(P),X=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let de=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),de){let ee=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,de.removeEventListener("dispose",ee)};de.addEventListener("dispose",ee),E.__depthDisposeCallback=ee}E.__boundDepthTexture=de}if(P.depthTexture&&!E.__autoAllocateDepthBuffer)if(X)for(let de=0;de<6;de++)Xe(E.__webglFramebuffer[de],P,de);else P.texture.mipmaps.length>0?Xe(E.__webglFramebuffer[0],P,0):Xe(E.__webglFramebuffer,P,0);else if(X){E.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[de]),E.__webglDepthbuffer[de]===void 0)E.__webglDepthbuffer[de]=i.createRenderbuffer(),Ze(E.__webglDepthbuffer[de],P,!1);else{let ee=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=E.__webglDepthbuffer[de];i.bindRenderbuffer(i.RENDERBUFFER,Me),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,Me)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Ze(E.__webglDepthbuffer,P,!1);else{let ee=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Me),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,Me)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(P,E,X){let de=n.get(P);E!==void 0&&we(de.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&dt(P)}function bt(P){let E=P.texture,X=n.get(P),de=n.get(E);P.addEventListener("dispose",I),D(P);let ee=P.textures,Me=P.isWebGLCubeRenderTarget===!0,Te=ee.length>1;if(Te||(de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture()),de.__version=E.version,a.memory.textures++),Me){X.__webglFramebuffer=[];for(let se=0;se<6;se++)if(E.mipmaps.length>0){X.__webglFramebuffer[se]=[];for(let re=0;re<E.mipmaps.length;re++)X.__webglFramebuffer[se][re]=i.createFramebuffer()}else X.__webglFramebuffer[se]=i.createFramebuffer()}else{if(E.mipmaps.length>0){X.__webglFramebuffer=[];for(let se=0;se<E.mipmaps.length;se++)X.__webglFramebuffer[se]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(Te)for(let se=0,re=ee.length;se<re;se++){let Ee=n.get(ee[se]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&le(P)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let se=0;se<ee.length;se++){let re=ee[se];X.__webglColorRenderbuffer[se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[se]);let Ee=r.convert(re.format,re.colorSpace),He=r.convert(re.type),F=_(re.internalFormat,Ee,He,re.normalized,re.colorSpace,P.isXRRenderTarget===!0),oe=Oe(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,F,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,X.__webglColorRenderbuffer[se])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),Ze(X.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Me){t.bindTexture(i.TEXTURE_CUBE_MAP,de.__webglTexture),qe(i.TEXTURE_CUBE_MAP,E);for(let se=0;se<6;se++)if(E.mipmaps.length>0)for(let re=0;re<E.mipmaps.length;re++)we(X.__webglFramebuffer[se][re],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,re);else we(X.__webglFramebuffer[se],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);b(E)?S(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(Te){for(let se=0,re=ee.length;se<re;se++){let Ee=ee[se],He=n.get(Ee),F=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(F=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(F,He.__webglTexture),qe(F,Ee),we(X.__webglFramebuffer,P,Ee,i.COLOR_ATTACHMENT0+se,F,0),b(Ee)&&S(F)}t.unbindTexture()}else{let se=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(se=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,de.__webglTexture),qe(se,E),E.mipmaps.length>0)for(let re=0;re<E.mipmaps.length;re++)we(X.__webglFramebuffer[re],P,E,i.COLOR_ATTACHMENT0,se,re);else we(X.__webglFramebuffer,P,E,i.COLOR_ATTACHMENT0,se,0);b(E)?S(se):E.mipmaps.length>0&&i.texParameteri(se,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&dt(P)}function H(P){let E=P.textures;for(let X=0,de=E.length;X<de;X++){let ee=E[X];if(b(ee)&&ee.mipmapsAutoUpdate===!0){let Me=A(P),Te=n.get(ee).__webglTexture;t.bindTexture(Me,Te),S(Me),t.unbindTexture()}}}let ce=[];function fe(P){if(P.samples>0){if(le(P)===!1){let E=P.textures,X=P.width,de=P.height,ee=i.COLOR_BUFFER_BIT,Me=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=n.get(P),se=E.length>1;if(se)for(let Ee=0;Ee<E.length;Ee++)t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Ee=0;Ee<E.length;Ee++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Te.__webglColorRenderbuffer[Ee]);let He=n.get(E[Ee]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,He,0)}i.blitFramebuffer(0,0,X,de,0,0,X,de,ee,i.NEAREST),l===!0&&(ce.length=0,ce.push(i.COLOR_ATTACHMENT0+Ee),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&ce.push(Me),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ce))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),se)for(let Ee=0;Ee<E.length;Ee++){t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,Te.__webglColorRenderbuffer[Ee]);let He=n.get(E[Ee]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,He,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let E=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Oe(P){return Math.min(s.maxSamples,P.samples)}function le(P){let E=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function et(P){let E=a.render.frame;u.get(P)!==E&&(u.set(P,E),P.update())}function Ie(P,E){let X=P.colorSpace,de=P.format,ee=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||X!==_a&&X!==rs&&(At.getTransfer(X)===Ct?(de!==xi||ee!==Un)&&ct("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):lt("WebGLTextures: Unsupported texture color space:",X)),E}function Ue(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Le,this.resetTextureUnits=Q,this.getTextureUnits=j,this.setTextureUnits=he,this.setTexture2D=_e,this.setTexture2DArray=be,this.setTexture3D=ie,this.setTextureCube=ne,this.rebindTextures=pt,this.setupRenderTarget=bt,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=dt,this.setupFrameBufferTexture=we,this.useMultisampledRTT=le,this.dispose=O}function zv(i,e){function t(n,s=rs){let r,a=At.getTransfer(s);if(n===Un)return i.UNSIGNED_BYTE;if(n===Yl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Zl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===nh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ih)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===eh)return i.BYTE;if(n===th)return i.SHORT;if(n===qr)return i.UNSIGNED_SHORT;if(n===Xl)return i.INT;if(n===gi)return i.UNSIGNED_INT;if(n===Rn)return i.FLOAT;if(n===Zn)return i.HALF_FLOAT;if(n===sh)return i.ALPHA;if(n===rh)return i.RGB;if(n===xi)return i.RGBA;if(n===Pi)return i.DEPTH_COMPONENT;if(n===Ni)return i.DEPTH_STENCIL;if(n===Jl)return i.RED;if(n===$l)return i.RED_INTEGER;if(n===Cs)return i.RG;if(n===Kl)return i.RG_INTEGER;if(n===jl)return i.RGBA_INTEGER;if(n===Za||n===Ja||n===$a||n===Ka)if(a===Ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Za)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Za)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ja)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$a)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ka)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ql||n===ec||n===tc||n===nc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ql)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ec)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===tc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===nc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ic||n===sc||n===rc||n===ac||n===oc||n===ja||n===lc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ic||n===sc)return a===Ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===rc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ac)return r.COMPRESSED_R11_EAC;if(n===oc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ja)return r.COMPRESSED_RG11_EAC;if(n===lc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===cc||n===uc||n===hc||n===dc||n===fc||n===pc||n===mc||n===gc||n===xc||n===yc||n===vc||n===_c||n===Sc||n===Mc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===cc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===uc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===hc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===dc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===pc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===mc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===gc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===yc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===vc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_c)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Sc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Mc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===bc||n===Ac||n===Ec)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===bc)return a===Ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ac)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ec)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Tc||n===wc||n===Qa||n===Cc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Tc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===wc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Qa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Cc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Gv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Wv=`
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

}`,Ih=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Pa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new en({vertexShader:Gv,fragmentShader:Wv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new It(new zt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Lh=class extends Di{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,m=null,y=typeof XRWebGLBinding<"u",g=new Ih,x={},v=t.getContextAttributes(),b=null,S=null,A=[],_=[],p=new Se,M=null,D=null,w=new ln;w.viewport=new Rt;let R=new ln;R.viewport=new Rt;let I=[w,R],L=new Gl,N=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let _e=A[Y];return _e===void 0&&(_e=new Fr,A[Y]=_e),_e.getTargetRaySpace()},this.getControllerGrip=function(Y){let _e=A[Y];return _e===void 0&&(_e=new Fr,A[Y]=_e),_e.getGripSpace()},this.getHand=function(Y){let _e=A[Y];return _e===void 0&&(_e=new Fr,A[Y]=_e),_e.getHandSpace()};function W(Y){let _e=_.indexOf(Y.inputSource);if(_e===-1)return;let be=A[_e];be!==void 0&&(be.update(Y.inputSource,Y.frame,c||a),be.dispatchEvent({type:Y.type,data:Y.inputSource}))}function k(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",q);for(let Y=0;Y<A.length;Y++){let _e=_[Y];_e!==null&&(_[Y]=null,A[Y].disconnect(_e))}N=null,O=null,g.reset();for(let Y in x)delete x[Y];if(e.setRenderTarget(b),f=null,d=null,h=null,s=null,S=null,Le.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(p.width,p.height,!1),D!==null){let Y=D.camera;Y.fov=D.fov,Y.zoom=D.zoom,Y.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&ct("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&ct("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",k),s.addEventListener("inputsourceschange",q),v.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(p),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,ie=null,ne=null;v.depth&&(ne=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=v.stencil?Ni:Pi,ie=v.stencil?Qs:gi);let Ae={colorFormat:t.RGBA8,depthFormat:ne,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Ae),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new un(d.textureWidth,d.textureHeight,{format:xi,type:Un,depthTexture:new ns(d.textureWidth,d.textureHeight,ie,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let be={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,be),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new un(f.framebufferWidth,f.framebufferHeight,{format:xi,type:Un,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Le.setContext(s),Le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function q(Y){for(let _e=0;_e<Y.removed.length;_e++){let be=Y.removed[_e],ie=_.indexOf(be);ie>=0&&(_[ie]=null,A[ie].disconnect(be))}for(let _e=0;_e<Y.added.length;_e++){let be=Y.added[_e],ie=_.indexOf(be);if(ie===-1){for(let Ae=0;Ae<A.length;Ae++)if(Ae>=_.length){_.push(be),ie=Ae;break}else if(_[Ae]===null){_[Ae]=be,ie=Ae;break}if(ie===-1)break}let ne=A[ie];ne&&ne.connect(be)}}function V(Y,_e){_e===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(_e.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let _e=Y.near,be=Y.far;g.texture!==null&&(g.depthNear>0&&(_e=g.depthNear),g.depthFar>0&&(be=g.depthFar)),L.near=R.near=w.near=_e,L.far=R.far=w.far=be,(N!==L.near||O!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),N=L.near,O=L.far),L.layers.mask=Y.layers.mask|6,w.layers.mask=L.layers.mask&-5,R.layers.mask=L.layers.mask&-3;let ie=Y.parent,ne=L.cameras;V(L,ie);for(let Ae=0;Ae<ne.length;Ae++)V(ne[Ae],ie);L.projectionMatrix.copy(w.projectionMatrix),L.projectionMatrixInverse.copy(w.projectionMatrixInverse),D===null&&Y.isPerspectiveCamera&&(D={camera:Y,fov:Y.fov,zoom:Y.zoom}),Q(Y,L,ie)};function Q(Y,_e,be){be===null?Y.matrix.copy(_e.matrixWorld):(Y.matrix.copy(be.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(_e.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(_e.projectionMatrix),Y.projectionMatrixInverse.copy(_e.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ir*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(Y){return x[Y]};let j=null;function he(Y,_e){if(u=_e.getViewerPose(c||a),m=_e,u!==null){let be=u.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let ie=!1;be.length!==L.cameras.length&&(L.cameras.length=0,ie=!0);for(let Fe=0;Fe<be.length;Fe++){let qe=be[Fe],Ne=null;if(f!==null)Ne=f.getViewport(qe);else{let ge=h.getViewSubImage(d,qe);Ne=ge.viewport,Fe===0&&(e.setRenderTargetTextures(S,ge.colorTexture,ge.depthStencilTexture),e.setRenderTarget(S))}let ae=I[Fe];ae===void 0&&(ae=new ln,ae.layers.enable(Fe),ae.viewport=new Rt,I[Fe]=ae),ae.matrix.fromArray(qe.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(qe.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),Fe===0&&(L.matrix.copy(ae.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),ie===!0&&L.cameras.push(ae)}let ne=s.enabledFeatures;if(ne&&ne.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){h=n.getBinding();let Fe=h.getDepthInformation(be[0]);Fe&&Fe.isValid&&Fe.texture&&g.init(Fe,s.renderState)}if(ne&&ne.includes("camera-access")&&y){e.state.unbindTexture(),h=n.getBinding();for(let Fe=0;Fe<be.length;Fe++){let qe=be[Fe].camera;if(qe){let Ne=x[qe];Ne||(Ne=new Pa,x[qe]=Ne);let ae=h.getCameraImage(qe);Ne.sourceTexture=ae}}}}for(let be=0;be<A.length;be++){let ie=_[be],ne=A[be];ie!==null&&ne!==void 0&&ne.update(ie,_e,c||a)}j&&j(Y,_e),_e.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_e}),m=null}let Le=new op;Le.setAnimationLoop(he),this.setAnimationLoop=function(Y){j=Y},this.dispose=function(){}}},qv=new Mt,xp=new ut;xp.set(-1,0,0,0,1,0,0,0,1);function Xv(i,e){function t(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function n(g,x){x.color.getRGB(g.fogColor.value,ph(i)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function s(g,x,v,b,S){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),h(g,x)):x.isMeshPhongMaterial?(r(g,x),u(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),d(g,x),x.isMeshPhysicalMaterial&&f(g,x,S)):x.isMeshMatcapMaterial?(r(g,x),m(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),y(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(a(g,x),x.isLineDashedMaterial&&o(g,x)):x.isPointsMaterial?l(g,x,v,b):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,t(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,t(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===Cn&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,t(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===Cn&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,t(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,t(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let v=e.get(x),b=v.envMap,S=v.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(qv.makeRotationFromEuler(S)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(xp),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,g.aoMapTransform))}function a(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,t(x.map,g.mapTransform))}function o(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,v,b){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*v,g.scale.value=b*.5,x.map&&(g.map.value=x.map,t(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,t(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function u(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function h(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function d(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function f(g,x,v){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Cn&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,x){x.matcap&&(g.matcap.value=x.matcap)}function y(g,x){let v=e.get(x).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Yv(i,e,t,n){let s={},r={};function a(v,b){let S=b.program;n.uniformBlockBinding(v,S,s[v.id])}function o(v,b){let S=s[v.id];S===void 0&&(m(v),S=l(v),s[v.id]=S,v.addEventListener("dispose",g));let A=b.program;n.updateUBOMapping(v,A);let _=e.render.frame;r[v.id]!==_&&(c(v),r[v.id]=_)}function l(v){let b=i.createBuffer(),S=v.__size,A=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,S,A),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(v){let b=s[v.id],S=v.uniforms,A=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let _=0,p=S.length;_<p;_++){let M=S[_];if(Array.isArray(M))for(let D=0,w=M.length;D<w;D++)u(M[D],_,D,A);else u(M,_,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,b,S,A){if(d(v,b,S,A)===!0){let _=v.__offset,p=v.value;if(Array.isArray(p)){let M=0;for(let D=0;D<p.length;D++){let w=p[D],R=y(w,!0);h(w,v.__data,M),M+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else h(p,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,v.__data)}}function h(v,b,S){typeof v=="number"||typeof v=="boolean"?b[S]=v:v.isMatrix3?(b[S]=v.elements[0],b[S+1]=v.elements[1],b[S+2]=v.elements[2],b[S+3]=0,b[S+4]=v.elements[3],b[S+5]=v.elements[4],b[S+6]=v.elements[5],b[S+7]=0,b[S+8]=v.elements[6],b[S+9]=v.elements[7],b[S+10]=v.elements[8],b[S+11]=0):ArrayBuffer.isView(v)?b.set(v.subarray(0,b.length-S),S):v.toArray(b,S)}function d(v,b,S,A){let _=v.value,p=b+"_"+S;if(Array.isArray(_)){A[p]===void 0&&(A[p]=[]);let M=A[p],D=!1;for(let w=0;w<_.length;w++)f(_[w],M,w)===!0&&(D=!0);return D}return f(_,A,p)}function f(v,b,S){if(b[S]===void 0)return typeof v=="number"||typeof v=="boolean"?b[S]=v:ArrayBuffer.isView(v)?b[S]=v.slice():b[S]=v.clone(),!0;{let A=b[S];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return b[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(A.equals(v)===!1)return A.copy(v),!0}}return!1}function m(v){let b=v.uniforms,S=0,A=16;for(let p=0,M=b.length;p<M;p++){let D=Array.isArray(b[p])?b[p]:[b[p]];for(let w=0,R=D.length;w<R;w++){let I=D[w],L=Array.isArray(I.value)?I.value:[I.value],N=Array.isArray(b[p])||Array.isArray(I.value),O=S;for(let k=0,q=L.length;k<q;k++){let V=L[k],Q=y(V,N),j=S%A,he=j%Q.boundary,Le=j+he;S+=he,Le!==0&&A-Le<Q.storage&&(S+=A-Le),k===0&&(O=S),S+=Q.storage}let W=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new W((S-O)/Float32Array.BYTES_PER_ELEMENT),I.__offset=O}}let _=S%A;return _>0&&(S+=A-_),v.__size=S,v.__cache={},this}function y(v,b){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?ct("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):ct("WebGLRenderer: Unsupported uniform value type.",v),b===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(v){let b=v.target;b.removeEventListener("dispose",g),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function x(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:x}}var Zv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ui=null;function Jv(){return Ui===null&&(Ui=new wa(Zv,16,16,Cs,Zn),Ui.name="DFG_LUT",Ui.minFilter=cn,Ui.magFilter=cn,Ui.wrapS=Ci,Ui.wrapT=Ci,Ui.generateMipmaps=!1,Ui.needsUpdate=!0),Ui}var Yr=class{constructor(e={}){let{canvas:t=wf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Un}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let y=f,g=new Set([jl,Kl,$l]),x=new Set([Un,gi,qr,Qs,Yl,Zl]),v=new Uint32Array(4),b=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,_=null,p=[],M=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,R=!1,I=null,L=null,N=null,O=null;this._outputColorSpace=gn;let W=0,k=0,q=null,V=-1,Q=null,j=new Rt,he=new Rt,Le=null,Y=new rt(0),_e=0,be=t.width,ie=t.height,ne=1,Ae=null,je=null,Fe=new Rt(0,0,be,ie),qe=new Rt(0,0,be,ie),Ne=!1,ae=new Ss,ge=new Al,ve=!1,Be=!1,we=new Mt,Ze=new B,Xe=new Rt,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pt=!1;function bt(){return q===null?ne:1}let H=n;function ce(T,U){return t.getContext(T,U)}let fe,Oe,le,et,Ie,Ue,P,E,X,de,ee,Me,Te,se,re,Ee,He,F,oe,xe,C,J,G;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",pe,!1),t.addEventListener("webglcontextrestored",ye,!1),t.addEventListener("webglcontextcreationerror",ue,!1),H===null){let U="webgl2";if(H=ce(U,T),H===null)throw ce(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}K()}catch(T){throw t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",ye,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),lt("WebGLRenderer: "+T.message),T}function K(){fe=new ay(H),fe.init(),C=new zv(H,fe),Oe=new J1(H,fe,e,C),le=new Vv(H,fe),Oe.reversedDepthBuffer&&d&&le.buffers.depth.setReversed(!0),L=H.createFramebuffer(),N=H.createFramebuffer(),O=H.createFramebuffer(),et=new cy(H),Ie=new Tv,Ue=new kv(H,fe,le,Ie,Oe,C,et),P=new ry(w),E=new lg(H),J=new Y1(H,E),X=new oy(H,E,et,J),de=new hy(H,X,E,J,et),F=new uy(H,Oe,Ue),re=new $1(Ie),ee=new Ev(w,P,fe,Oe,J,re),Me=new Xv(w,Ie),Te=new Cv,se=new Fv(fe),He=new X1(w,P,le,de,m,l),Ee=new Hv(w,de,Oe),G=new Yv(H,et,Oe,le),oe=new Z1(H,fe,et),xe=new ly(H,fe,et),et.programs=ee.programs,w.capabilities=Oe,w.extensions=fe,w.properties=Ie,w.renderLists=Te,w.shadowMap=Ee,w.state=le,w.info=et}y!==Un&&(D=new fy(y,t.width,t.height,o,s,r));let z=new Lh(w,H);this.xr=z,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let T=fe.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=fe.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(T){T===void 0||T===ne||(ne=T,this.setSize(be,ie,!1))},this.getSize=function(T){return T.set(be,ie)},this.setSize=function(T,U,te=!0){if(z.isPresenting){ct("WebGLRenderer: Can't change size while VR device is presenting.");return}be=T,ie=U,t.width=Math.floor(T*ne),t.height=Math.floor(U*ne),te===!0&&(t.style.width=T+"px",t.style.height=U+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set(be*ne,ie*ne).floor()},this.setDrawingBufferSize=function(T,U,te){be=T,ie=U,ne=te,t.width=Math.floor(T*te),t.height=Math.floor(U*te),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,T,U)},this.setEffects=function(T){if(y===Un){lt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let U=0;U<T.length;U++)if(T[U].isOutputPass===!0){ct("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(j)},this.getViewport=function(T){return T.copy(Fe)},this.setViewport=function(T,U,te,$){T.isVector4?Fe.set(T.x,T.y,T.z,T.w):Fe.set(T,U,te,$),le.viewport(j.copy(Fe).multiplyScalar(bt()).round())},this.getScissor=function(T){return T.copy(qe)},this.setScissor=function(T,U,te,$){T.isVector4?qe.set(T.x,T.y,T.z,T.w):qe.set(T,U,te,$),le.scissor(he.copy(qe).multiplyScalar(bt()).round())},this.getScissorTest=function(){return Ne},this.setScissorTest=function(T){le.setScissorTest(Ne=T)},this.setOpaqueSort=function(T){Ae=T},this.setTransparentSort=function(T){je=T},this.getClearColor=function(T){return T.copy(He.getClearColor())},this.setClearColor=function(){He.setClearColor(...arguments)},this.getClearAlpha=function(){return He.getClearAlpha()},this.setClearAlpha=function(){He.setClearAlpha(...arguments)},this.clear=function(T=!0,U=!0,te=!0){let $=0;if(T){let Z=!1;if(q!==null){let De=q.texture.format;Z=g.has(De)}if(Z){let De=q.texture.type,Je=x.has(De),Re=He.getClearColor(),ze=He.getClearAlpha(),tt=Re.r,ot=Re.g,St=Re.b;Je?(v[0]=tt,v[1]=ot,v[2]=St,v[3]=ze,H.clearBufferuiv(H.COLOR,0,v)):(b[0]=tt,b[1]=ot,b[2]=St,b[3]=ze,H.clearBufferiv(H.COLOR,0,b))}else $|=H.COLOR_BUFFER_BIT}U&&($|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&($|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&H.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),I=T},this.dispose=function(){t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",ye,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),D!==null&&D.dispose(),He.dispose(),Te.dispose(),se.dispose(),Ue.dispose(),Ie.dispose(),P.dispose(),de.dispose(),X.dispose(),J.dispose(),G.dispose(),ee.dispose(),z.dispose(),z.removeEventListener("sessionstart",Ls),z.removeEventListener("sessionend",ur),Gi.stop()};function pe(T){T.preventDefault(),uh("WebGLRenderer: Context Lost."),R=!0}function ye(){uh("WebGLRenderer: Context Restored."),R=!1;let T=et.autoReset,U=Ee.enabled,te=Ee.autoUpdate,$=Ee.needsUpdate,Z=Ee.type;K(),et.autoReset=T,Ee.enabled=U,Ee.autoUpdate=te,Ee.needsUpdate=$,Ee.type=Z}function ue(T){lt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ye(T){let U=T.target;U.removeEventListener("dispose",Ye),at(U)}function at(T){mt(T),Ie.remove(T)}function mt(T){let U=Ie.get(T).programs;U!==void 0&&(U.forEach(function(te){ee.releaseProgram(te)}),(T.isShaderMaterial||T.isNodeMaterial)&&ee.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,te,$,Z,De){U===null&&(U=dt);let Je=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Re=Io(T,U,te,$,Z);le.setMaterial($,Je);let ze=te.index,tt=1;if($.wireframe===!0){if(ze=X.getWireframeAttribute(te),ze===void 0)return;tt=2}let ot=te.drawRange,St=te.attributes.position,Ke=ot.start*tt,ft=(ot.start+ot.count)*tt;De!==null&&(Ke=Math.max(Ke,De.start*tt),ft=Math.min(ft,(De.start+De.count)*tt)),ze!==null?(Ke=Math.max(Ke,0),ft=Math.min(ft,ze.count)):St!=null&&(Ke=Math.max(Ke,0),ft=Math.min(ft,St.count));let Ve=ft-Ke;if(Ve<0||Ve===1/0)return;J.setup(Z,$,Re,te,ze);let $e,nt=oe;if(ze!==null&&($e=E.get(ze),nt=xe,nt.setIndex($e)),Z.isMesh)$.wireframe===!0?(le.setLineWidth($.wireframeLinewidth*bt()),nt.setMode(H.LINES)):nt.setMode(H.TRIANGLES);else if(Z.isLine){let Dt=$.linewidth;Dt===void 0&&(Dt=1),le.setLineWidth(Dt*bt()),Z.isLineSegments?nt.setMode(H.LINES):Z.isLineLoop?nt.setMode(H.LINE_LOOP):nt.setMode(H.LINE_STRIP)}else Z.isPoints?nt.setMode(H.POINTS):Z.isSprite&&nt.setMode(H.TRIANGLES);if(Z.isBatchedMesh)if(fe.get("WEBGL_multi_draw"))nt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Dt=Z._multiDrawStarts,Pe=Z._multiDrawCounts,$t=Z._multiDrawCount,gt=ze?E.get(ze).bytesPerElement:1,Tn=Ie.get($).currentProgram.getUniforms();for(let on=0;on<$t;on++)Tn.setValue(H,"_gl_DrawID",on),nt.render(Dt[on]/gt,Pe[on])}else if(Z.isInstancedMesh)nt.renderInstances(Ke,Ve,Z.count);else if(te.isInstancedBufferGeometry){let Dt=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Pe=Math.min(te.instanceCount,Dt);nt.renderInstances(Ke,Ve,Pe)}else nt.render(Ke,Ve)};function Jt(T,U,te,$){I!==null&&T.isNodeMaterial&&I.setObject($,T),ve===!0&&re.setState(T,te,!1),T.transparent===!0&&T.side===Gt&&T.forceSinglePass===!1?(T.side=Cn,T.needsUpdate=!0,Fs(T,U,$),T.side=Ts,T.needsUpdate=!0,Fs(T,U,$),T.side=Gt):Fs(T,U,$)}this.compile=function(T,U,te=null){te===null&&(te=T),I!==null&&I.renderStart(T,U,te),_=se.get(te),_.init(U),M.push(_),te.traverseVisible(function(Z){Z.isLight&&Z.layers.test(U.layers)&&(_.pushLight(Z),Z.castShadow&&_.pushShadow(Z))}),T!==te&&T.traverseVisible(function(Z){Z.isLight&&Z.layers.test(U.layers)&&(_.pushLight(Z),Z.castShadow&&_.pushShadow(Z))}),_.setupLights(),I!==null&&I.updateLights(_.state.lightsArray),Be=this.localClippingEnabled,ve=re.init(this.clippingPlanes,Be),ve===!0&&re.setGlobalState(this.clippingPlanes,U),I!==null&&Ee.render(_.state.shadowsArray,te,U);let $=new Set;return T.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let De=Z.material;if(De)if(Array.isArray(De))for(let Je=0;Je<De.length;Je++){let Re=De[Je];Jt(Re,te,U,Z),$.add(Re)}else Jt(De,te,U,Z),$.add(De)}),_=M.pop(),I!==null&&I.renderEnd(),$},this.compileAsync=function(T,U,te=null){let $=this.compile(T,U,te);return new Promise(Z=>{function De(){if($.forEach(function(Je){let ze=Ie.get(Je).currentProgram;(ze===void 0||ze.isReady())&&$.delete(Je)}),$.size===0){Z(T);return}setTimeout(De,10)}fe.get("KHR_parallel_shader_compile")!==null?De():setTimeout(De,10)})};let ms=null;function Ro(T){ms&&ms(T)}function Ls(){Gi.stop()}function ur(){Gi.start()}let Gi=new op;Gi.setAnimationLoop(Ro),typeof self<"u"&&Gi.setContext(self),this.setAnimationLoop=function(T){ms=T,z.setAnimationLoop(T),T===null?Gi.stop():Gi.start()},z.addEventListener("sessionstart",Ls),z.addEventListener("sessionend",ur),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){lt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;I!==null&&I.renderStart(T,U);let te=z.enabled===!0&&z.isPresenting===!0,$=D!==null&&(q===null||te)&&D.begin(w,q);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),z.enabled===!0&&z.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(z.cameraAutoUpdate===!0&&z.updateCamera(U),U=z.getCamera()),T.isScene===!0&&T.onBeforeRender(w,T,U,q),_=se.get(T,M.length),_.init(U),_.state.textureUnits=Ue.getTextureUnits(),M.push(_),we.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?ge.setFromArrayCamera(U):ae.setFromProjectionMatrix(we,ti,U.reversedDepth),Be=this.localClippingEnabled,ve=re.init(this.clippingPlanes,Be),A=Te.get(T,p.length),A.init(),p.push(A),this.info.render.frame++,z.enabled===!0&&z.isPresenting===!0){let Je=w.xr.getDepthSensingMesh();Je!==null&&ra(Je,U,-1/0,w.sortObjects)}ra(T,U,0,w.sortObjects),A.finish(),I!==null&&I.updateLights(_.state.lightsArray),w.sortObjects===!0&&A.sort(Ae,je),pt=z.enabled===!1||z.isPresenting===!1||z.hasDepthSensing()===!1,pt&&He.addToRenderList(A,T),this.info.autoReset===!0&&this.info.reset(),ve===!0&&re.beginShadows();let Z=_.state.shadowsArray;if(Ee.render(Z,T,U),ve===!0&&re.endShadows(),($&&D.hasRenderPass())===!1){let Je=A.opaque,Re=A.transmissive;if(_.setupLights(),U.isArrayCamera){let ze=U.cameras;if(Re.length>0)for(let tt=0,ot=ze.length;tt<ot;tt++){let St=ze[tt];Wi(Je,Re,T,St)}pt&&He.render(T);for(let tt=0,ot=ze.length;tt<ot;tt++){let St=ze[tt];bi(A,T,St,St.viewport)}}else Re.length>0&&Wi(Je,Re,T,U),pt&&He.render(T),bi(A,T,U)}q!==null&&k===0&&(Ue.updateMultisampleRenderTarget(q),Ue.updateRenderTargetMipmap(q)),$&&D.end(w),T.isScene===!0&&T.onAfterRender(w,T,U),J.resetDefaultState(),V=-1,Q=null,M.pop(),M.length>0?(_=M[M.length-1],Ue.setTextureUnits(_.state.textureUnits),ve===!0&&re.setGlobalState(w.clippingPlanes,_.state.camera)):_=null,p.pop(),p.length>0?A=p[p.length-1]:A=null,I!==null&&I.renderEnd()};function ra(T,U,te,$){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)te=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLight)_.pushLight(T),T.castShadow&&_.pushShadow(T);else if(T.isSprite){let Je=U.isArrayCamera?ge:ae;if(!T.frustumCulled||T.intersectsFrustum(Je)){$&&Xe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(we);let Re=de.update(T),ze=T.material;ze.visible&&A.push(T,Re,ze,te,Xe.z,null,U)}}else if(T.isMesh||T.isLine||T.isPoints){let Je=U.isArrayCamera?ge:ae;if(!T.frustumCulled||T.intersectsFrustum(Je)){let Re=de.update(T),ze=T.material;if($&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Xe.copy(T.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),Xe.copy(Re.boundingSphere.center)),Xe.applyMatrix4(T.matrixWorld).applyMatrix4(we)),Array.isArray(ze)){let tt=Re.groups;for(let ot=0,St=tt.length;ot<St;ot++){let Ke=tt[ot],ft=ze[Ke.materialIndex];ft&&ft.visible&&A.push(T,Re,ft,te,Xe.z,Ke,U)}}else ze.visible&&A.push(T,Re,ze,te,Xe.z,null,U)}}}let De=T.children;for(let Je=0,Re=De.length;Je<Re;Je++)ra(De[Je],U,te,$)}function bi(T,U,te,$){let{opaque:Z,transmissive:De,transparent:Je}=T;_.setupLightsView(te),ve===!0&&re.setGlobalState(w.clippingPlanes,te),$&&le.viewport(j.copy($)),Z.length>0&&Qn(Z,U,te),De.length>0&&Qn(De,U,te),Je.length>0&&Qn(Je,U,te),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function Wi(T,U,te,$){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[$.id]===void 0){let Ke=fe.has("EXT_color_buffer_half_float")||fe.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[$.id]=new un(1,1,{generateMipmaps:!0,type:Ke?Zn:Un,minFilter:js,samples:Math.max(4,Oe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:At.workingColorSpace})}let De=_.state.transmissionRenderTarget[$.id],Je=$.viewport||j;De.setSize(Je.z*w.transmissionResolutionScale,Je.w*w.transmissionResolutionScale);let Re=w.getRenderTarget(),ze=w.getActiveCubeFace(),tt=w.getActiveMipmapLevel();w.setRenderTarget(De),w.getClearColor(Y),_e=w.getClearAlpha(),_e<1&&w.setClearColor(16777215,.5),w.clear(),pt&&He.render(te);let ot=w.toneMapping;w.toneMapping=Fi;let St=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),_.setupLightsView($),ve===!0&&re.setGlobalState(w.clippingPlanes,$),Qn(T,te,$),Ue.updateMultisampleRenderTarget(De),Ue.updateRenderTargetMipmap(De),fe.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let ft=0,Ve=U.length;ft<Ve;ft++){let $e=U[ft],{object:nt,geometry:Dt,material:Pe,group:$t}=$e;if(Pe.side===Gt&&nt.layers.test($.layers)){let gt=Pe.side;Pe.side=Cn,Pe.needsUpdate=!0,aa(nt,te,$,Dt,Pe,$t),Pe.side=gt,Pe.needsUpdate=!0,Ke=!0}}Ke===!0&&(Ue.updateMultisampleRenderTarget(De),Ue.updateRenderTargetMipmap(De))}w.setRenderTarget(Re,ze,tt),w.setClearColor(Y,_e),St!==void 0&&($.viewport=St),w.toneMapping=ot}function Qn(T,U,te){let $=U.isScene===!0?U.overrideMaterial:null;for(let Z=0,De=T.length;Z<De;Z++){let Je=T[Z],{object:Re,geometry:ze,group:tt}=Je,ot=Je.material;ot.allowOverride===!0&&$!==null&&(ot=$),Re.layers.test(te.layers)&&aa(Re,U,te,ze,ot,tt)}}function aa(T,U,te,$,Z,De){I!==null&&Z.isNodeMaterial&&I.setObject(T,Z),T.onBeforeRender(w,U,te,$,Z,De),T.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Z.onBeforeRender(w,U,te,$,T,De),Z.transparent===!0&&Z.side===Gt&&Z.forceSinglePass===!1?(Z.side=Cn,Z.needsUpdate=!0,w.renderBufferDirect(te,U,$,Z,T,De),Z.side=Ts,Z.needsUpdate=!0,w.renderBufferDirect(te,U,$,Z,T,De),Z.side=Gt):w.renderBufferDirect(te,U,$,Z,T,De),T.onAfterRender(w,U,te,$,Z,De)}function gs(T){let U=0;for(let te of T)te.texture!==null&&U++;return U}function Fs(T,U,te){U.isScene!==!0&&(U=dt);let $=Ie.get(T),Z=_.state.lights,De=_.state.shadowsArray,Je=Z.state.version,Re=ee.getParameters(T,Z.state,De,U,te,_.state.lightProbeGridArray),ze=ee.getProgramCacheKey(Re),tt=$.programs;$.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?U.environment:null,$.fog=U.fog;let ot=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;$.envMap=P.get(T.envMap||$.environment,ot),$.envMapRotation=$.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,tt===void 0&&(T.addEventListener("dispose",Ye),tt=new Map,$.programs=tt,$.programVariants=new Map);let St=tt.get(ze);if(St!==void 0){if($.currentProgram===St&&$.lightsStateVersion===Je)return Do(T,Re),St}else Re.uniforms=ee.getUniforms(T),I!==null&&T.isNodeMaterial&&I.build(T,te,Re),T.onBeforeCompile(Re,w),St=ee.acquireProgram(Re,ze),tt.set(ze,St),$.uniforms=Re.uniforms;let Ke=$.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ke.clippingPlanes=re.uniform),Do(T,Re),$.needsLights=Kt(T),$.lightsStateVersion=Je,$.needsLights&&(Ke.ambientLightColor.value=Z.state.ambient,Ke.sunLights.value=Z.state.sun,Ke.sunLightShadows.value=Z.state.sunShadow,Ke.directionalLights.value=Z.state.directional,Ke.directionalLightShadows.value=Z.state.directionalShadow,Ke.spotLights.value=Z.state.spot,Ke.spotLightShadows.value=Z.state.spotShadow,Ke.rectAreaLights.value=Z.state.rectArea,Ke.ltc_1.value=Z.state.rectAreaLTC1,Ke.ltc_2.value=Z.state.rectAreaLTC2,Ke.pointLights.value=Z.state.point,Ke.pointLightShadows.value=Z.state.pointShadow,Ke.hemisphereLights.value=Z.state.hemi,Ke.sunShadowMatrix.value=Z.state.sunShadowMatrix,Ke.sunShadowCascade.value=Z.state.sunShadowCascade,Ke.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ke.spotLightMatrix.value=Z.state.spotLightMatrix,Ke.spotLightMap.value=Z.state.spotLightMap,Ke.pointShadowMatrix.value=Z.state.pointShadowMatrix),$.numLightProbeGrids=gs(_.state.lightProbeGridArray),$.currentProgram=St,$.uniformsList=null,St}function oa(T,U,te,$,Z){let De=Ie.get(T),Je=De.currentProgram.id+","+$+","+Z,Re=De.programVariants.get(Je);return Re===void 0?(Re=Fs(T,U,te),De.programVariants.set(Je,Re)):(De.currentProgram=Re,De.uniformsList=null,De.outputColorSpace=$,De.toneMapping=Z),Re}function Po(T){if(T.uniformsList===null){let U=T.currentProgram.getUniforms();T.uniformsList=Xr.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function Do(T,U){let te=Ie.get(T);te.outputColorSpace=U.outputColorSpace,te.batching=U.batching,te.batchingColor=U.batchingColor,te.instancing=U.instancing,te.instancingColor=U.instancingColor,te.instancingMorph=U.instancingMorph,te.skinning=U.skinning,te.morphTargets=U.morphTargets,te.morphNormals=U.morphNormals,te.morphColors=U.morphColors,te.morphTargetsCount=U.morphTargetsCount,te.numClippingPlanes=U.numClippingPlanes,te.numIntersection=U.numClipIntersection,te.vertexAlphas=U.vertexAlphas,te.vertexTangents=U.vertexTangents,te.toneMapping=U.toneMapping}function Io(T,U,te,$,Z){U.isScene!==!0&&(U=dt),Ue.resetTextureUnits();let De=U.fog,Je=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?U.environment:null,Re=q===null?w.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:At.workingColorSpace,ze=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,tt=P.get($.envMap||Je,ze),ot=$.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,St=!!te.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ke=!!te.morphAttributes.position,ft=!!te.morphAttributes.normal,Ve=!!te.morphAttributes.color,$e=Fi;$.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&($e=w.toneMapping);let nt=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,Dt=nt!==void 0?nt.length:0,Pe=Ie.get($),$t=_.state.lights;if(ve===!0&&(Be===!0||T!==Q)){let Lt=T===Q&&$.id===V;re.setState($,T,Lt)}let gt=!1,Tn=!1;$.version===Pe.__version?Pe.needsLights&&Pe.lightsStateVersion!==$t.state.version||Z.isBatchedMesh&&Pe.batching===!1||!Z.isBatchedMesh&&Pe.batching===!0||Z.isBatchedMesh&&Pe.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Pe.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Pe.instancing===!1||!Z.isInstancedMesh&&Pe.instancing===!0||Z.isSkinnedMesh&&Pe.skinning===!1||!Z.isSkinnedMesh&&Pe.skinning===!0||Z.isInstancedMesh&&Pe.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Pe.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Pe.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Pe.instancingMorph===!1&&Z.morphTexture!==null||Pe.envMap!==tt||$.fog===!0&&Pe.fog!==De||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==re.numPlanes||Pe.numIntersection!==re.numIntersection)||Pe.vertexAlphas!==ot||Pe.vertexTangents!==St||Pe.morphTargets!==Ke||Pe.morphNormals!==ft||Pe.morphColors!==Ve||Pe.morphTargetsCount!==Dt||Pe.numLightProbeGrids!==gs(_.state.lightProbeGridArray)?gt=!0:(Pe.outputColorSpace!==Re||Pe.toneMapping!==$e)&&(Tn=!0):(gt=!0,Pe.__version=$.version);let on=Pe.currentProgram;(gt===!0||Tn===!0)&&(on=Tn===!0?oa($,U,Z,Re,$e):Fs($,U,Z),I&&$.isNodeMaterial&&I.onUpdateProgram($,on,Pe));let hr=!1,Ai=!1,qi=!1,Et=on.getUniforms(),jt=Pe.uniforms;if(le.useProgram(on.program)&&(hr=!0,Ai=!0,qi=!0),$.id!==V&&(V=$.id,Ai=!0),hr||Q!==T){le.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Et.setValue(H,"projectionMatrix",T.projectionMatrix),Et.setValue(H,"viewMatrix",T.matrixWorldInverse);let nn=Et.map.cameraPosition;nn!==void 0&&nn.setValue(H,Ze.setFromMatrixPosition(T.matrixWorld)),Oe.logarithmicDepthBuffer&&Et.setValue(H,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Et.setValue(H,"isOrthographic",T.isOrthographicCamera===!0),Q!==T&&(Q=T,Ai=!0,qi=!0)}if(Pe.needsLights&&($t.state.sunShadowMap.length>0&&Et.setValue(H,"sunShadowMap",$t.state.sunShadowMap,Ue),$t.state.directionalShadowMap.length>0&&Et.setValue(H,"directionalShadowMap",$t.state.directionalShadowMap,Ue),$t.state.spotShadowMap.length>0&&Et.setValue(H,"spotShadowMap",$t.state.spotShadowMap,Ue),$t.state.pointShadowMap.length>0&&Et.setValue(H,"pointShadowMap",$t.state.pointShadowMap,Ue)),Z.isSkinnedMesh){Et.setOptional(H,Z,"bindMatrix"),Et.setOptional(H,Z,"bindMatrixInverse");let Lt=Z.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),Et.setValue(H,"boneTexture",Lt.boneTexture,Ue))}Z.isBatchedMesh&&(Et.setOptional(H,Z,"batchingTexture"),Et.setValue(H,"batchingTexture",Z._matricesTexture,Ue),Et.setOptional(H,Z,"batchingIdTexture"),Et.setValue(H,"batchingIdTexture",Z._indirectTexture,Ue),Et.setOptional(H,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Et.setValue(H,"batchingColorTexture",Z._colorsTexture,Ue));let kn=te.morphAttributes;if((kn.position!==void 0||kn.normal!==void 0||kn.color!==void 0)&&F.update(Z,te,on),(Ai||Pe.receiveShadow!==Z.receiveShadow)&&(Pe.receiveShadow=Z.receiveShadow,Et.setValue(H,"receiveShadow",Z.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&U.environment!==null&&(jt.envMapIntensity.value=U.environmentIntensity),jt.dfgLUT!==void 0&&(jt.dfgLUT.value=Jv()),Ai){if(Et.setValue(H,"toneMappingExposure",w.toneMappingExposure),Pe.needsLights&&An(jt,qi),De&&$.fog===!0&&Me.refreshFogUniforms(jt,De),Me.refreshMaterialUniforms(jt,$,ne,ie,_.state.transmissionRenderTarget[T.id]),Pe.needsLights&&Pe.numLightProbeGrids>0){let Lt=S,nn=0;for(let Ei of _.state.lightProbeGridArray)Ei.texture!==null&&(Lt.textures[nn]=Ei.texture,Lt.min[nn]=Ei.boundingBox.min,Lt.max[nn]=Ei.boundingBox.max,Lt.resolution[nn]=Ei.resolution,Lt.intensity[nn]=Ei.intensity,nn++);for(let Ei in Lt)Lt[Ei].length=nn;jt.probesSH.value=Lt.textures,jt.probesMin.value=Lt.min,jt.probesMax.value=Lt.max,jt.probesResolution.value=Lt.resolution,jt.probesIntensity.value=Lt.intensity}Xr.upload(H,Po(Pe),jt,Ue)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Xr.upload(H,Po(Pe),jt,Ue),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Et.setValue(H,"center",Z.center),Et.setValue(H,"modelViewMatrix",Z.modelViewMatrix),Et.setValue(H,"normalMatrix",Z.normalMatrix),Et.setValue(H,"modelMatrix",Z.matrixWorld),$.uniformsGroups!==void 0){let Lt=$.uniformsGroups;for(let nn=0,Ei=Lt.length;nn<Ei;nn++){let ld=Lt[nn];G.update(ld,on),G.bind(ld,on)}}return on}function An(T,U){T.ambientLightColor.needsUpdate=U,T.sunLights.needsUpdate=U,T.sunLightShadows.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function Kt(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(T,U,te){let $=Ie.get(T);$.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Ie.get(T.texture).__webglTexture=U,Ie.get(T.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:te,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,U){let te=Ie.get(T);te.__webglFramebuffer=U,te.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(T,U=0,te=0){q=T,W=U,k=te;let $=null,Z=!1,De=!1;if(T){let Re=Ie.get(T);if(Re.__useDefaultFramebuffer!==void 0){le.bindFramebuffer(H.FRAMEBUFFER,Re.__webglFramebuffer),j.copy(T.viewport),he.copy(T.scissor),Le=T.scissorTest,le.viewport(j),le.scissor(he),le.setScissorTest(Le),V=-1;return}else if(Re.__webglFramebuffer===void 0)Ue.setupRenderTarget(T);else if(Re.__hasExternalTextures)Ue.rebindTextures(T,Ie.get(T.texture).__webglTexture,Ie.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let ot=T.depthTexture;if(Re.__boundDepthTexture!==ot){if(ot!==null&&Ie.has(ot)&&(T.width!==ot.image.width||T.height!==ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ue.setupDepthRenderbuffer(T)}}let ze=T.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(De=!0);let tt=Ie.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(tt[U])?$=tt[U][te]:$=tt[U],Z=!0):T.samples>0&&Ue.useMultisampledRTT(T)===!1?$=Ie.get(T).__webglMultisampledFramebuffer:Array.isArray(tt)?$=tt[te]:$=tt,j.copy(T.viewport),he.copy(T.scissor),Le=T.scissorTest}else j.copy(Fe).multiplyScalar(ne).round(),he.copy(qe).multiplyScalar(ne).round(),Le=Ne;if(te!==0&&($=L),le.bindFramebuffer(H.FRAMEBUFFER,$)&&le.drawBuffers(T,$),le.viewport(j),le.scissor(he),le.setScissorTest(Le),Z){let Re=Ie.get(T.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+U,Re.__webglTexture,te)}else if(De){let Re=U;for(let ze=0;ze<T.textures.length;ze++){let tt=Ie.get(T.textures[ze]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+ze,tt.__webglTexture,te,Re)}}else if(T!==null&&te!==0){let Re=Ie.get(T.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Re.__webglTexture,te)}V=-1};function En(T){let U=Ie.get(T);return(U.__readFormat!==T.format||U.__readType!==T.type)&&(U.__readFormat=T.format,U.__readType=T.type,U.__formatReadable=Oe.textureFormatReadable(T.format),U.__typeReadable=Oe.textureTypeReadable(T.type)),U}this.readRenderTargetPixels=function(T,U,te,$,Z,De,Je,Re=0){if(!(T&&T.isWebGLRenderTarget)){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=Ie.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Je!==void 0&&(ze=ze[Je]),Array.isArray(ze)&&(ze=ze[0]),ze){let tt=le.getBoundFramebuffer(H.READ_FRAMEBUFFER);le.bindFramebuffer(H.READ_FRAMEBUFFER,ze);try{let ot=T.textures[Re],St=ot.format,Ke=ot.type;T.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Re);let ft=En(ot);if(ft.__formatReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ft.__typeReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-$&&te>=0&&te<=T.height-Z&&H.readPixels(U,te,$,Z,C.convert(St),C.convert(Ke),De)}finally{le.bindFramebuffer(H.READ_FRAMEBUFFER,tt)}}},this.readRenderTargetPixelsAsync=async function(T,U,te,$,Z,De,Je,Re=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=Ie.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Je!==void 0&&(ze=ze[Je]),Array.isArray(ze)&&(ze=ze[0]),ze)if(U>=0&&U<=T.width-$&&te>=0&&te<=T.height-Z){let tt=le.getBoundFramebuffer(H.READ_FRAMEBUFFER);le.bindFramebuffer(H.READ_FRAMEBUFFER,ze);let ot=T.textures[Re],St=ot.format,Ke=ot.type;T.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Re);let ft=En(ot);if(ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ve=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Ve),H.bufferData(H.PIXEL_PACK_BUFFER,De.byteLength,H.STREAM_READ),H.readPixels(U,te,$,Z,C.convert(St),C.convert(Ke),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),le.bindFramebuffer(H.READ_FRAMEBUFFER,tt);let $e=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Rf(H,$e,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Ve),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,De),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(Ve),H.deleteSync($e),De}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,U=null,te=0){let $=Math.pow(2,-te),Z=Math.floor(T.image.width*$),De=Math.floor(T.image.height*$),Je=U!==null?U.x:0,Re=U!==null?U.y:0;Ue.setTexture2D(T,0),le.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,te,0,0,Je,Re,Z,De),le.unbindTexture()},this.copyTextureToTexture=function(T,U,te=null,$=null,Z=0,De=0){let Je,Re,ze,tt,ot,St,Ke,ft,Ve,$e=T.isCompressedTexture?T.mipmaps[De]:T.image;if(te!==null)Je=te.max.x-te.min.x,Re=te.max.y-te.min.y,ze=te.isBox3?te.max.z-te.min.z:1,tt=te.min.x,ot=te.min.y,St=te.isBox3?te.min.z:0;else{let Et=Math.pow(2,-Z);Je=Math.floor(T.width*Et),Re=Math.floor(T.height*Et),T.isDataArrayTexture?ze=$e.depth:T.isData3DTexture?ze=Math.floor($e.depth*Et):ze=1,tt=0,ot=0,St=0}$!==null?(Ke=$.x,ft=$.y,Ve=$.z):(Ke=0,ft=0,Ve=0);let nt=C.convert(U.format),Dt=C.convert(U.type),Pe;U.isData3DTexture?(Ue.setTexture3D(U,0),Pe=H.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Ue.setTexture2DArray(U,0),Pe=H.TEXTURE_2D_ARRAY):(Ue.setTexture2D(U,0),Pe=H.TEXTURE_2D),le.activeTexture(H.TEXTURE0),le.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,U.flipY),le.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),le.pixelStorei(H.UNPACK_ALIGNMENT,U.unpackAlignment);let $t=le.getParameter(H.UNPACK_ROW_LENGTH),gt=le.getParameter(H.UNPACK_IMAGE_HEIGHT),Tn=le.getParameter(H.UNPACK_SKIP_PIXELS),on=le.getParameter(H.UNPACK_SKIP_ROWS),hr=le.getParameter(H.UNPACK_SKIP_IMAGES);le.pixelStorei(H.UNPACK_ROW_LENGTH,$e.width),le.pixelStorei(H.UNPACK_IMAGE_HEIGHT,$e.height),le.pixelStorei(H.UNPACK_SKIP_PIXELS,tt),le.pixelStorei(H.UNPACK_SKIP_ROWS,ot),le.pixelStorei(H.UNPACK_SKIP_IMAGES,St);let Ai=T.isDataArrayTexture||T.isData3DTexture,qi=U.isDataArrayTexture||U.isData3DTexture;if(T.isDepthTexture){let Et=Ie.get(T),jt=Ie.get(U),kn=Ie.get(Et.__renderTarget),Lt=Ie.get(jt.__renderTarget);le.bindFramebuffer(H.READ_FRAMEBUFFER,kn.__webglFramebuffer),le.bindFramebuffer(H.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let nn=0;nn<ze;nn++)Ai&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ie.get(T).__webglTexture,Z,St+nn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ie.get(U).__webglTexture,De,Ve+nn)),H.blitFramebuffer(tt,ot,tt+Je,ot+Re,Ke,ft,Ke+Je,ft+Re,H.DEPTH_BUFFER_BIT,H.NEAREST);le.bindFramebuffer(H.READ_FRAMEBUFFER,null),le.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(Z!==0||T.isRenderTargetTexture||Ie.has(T)){let Et=Ie.get(T),jt=Ie.get(U);le.bindFramebuffer(H.READ_FRAMEBUFFER,N),le.bindFramebuffer(H.DRAW_FRAMEBUFFER,O);for(let kn=0;kn<ze;kn++)Ai?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Et.__webglTexture,Z,St+kn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Et.__webglTexture,Z),qi?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,jt.__webglTexture,De,Ve+kn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,jt.__webglTexture,De),Z!==0?H.blitFramebuffer(tt,ot,tt+Je,ot+Re,Ke,ft,Ke+Je,ft+Re,H.COLOR_BUFFER_BIT,H.NEAREST):qi?H.copyTexSubImage3D(Pe,De,Ke,ft,Ve+kn,tt,ot,Je,Re):H.copyTexSubImage2D(Pe,De,Ke,ft,tt,ot,Je,Re);le.bindFramebuffer(H.READ_FRAMEBUFFER,null),le.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else qi?T.isDataTexture||T.isData3DTexture?H.texSubImage3D(Pe,De,Ke,ft,Ve,Je,Re,ze,nt,Dt,$e.data):U.isCompressedArrayTexture?H.compressedTexSubImage3D(Pe,De,Ke,ft,Ve,$e.width,$e.height,ze,nt,$e.data):H.texSubImage3D(Pe,De,Ke,ft,Ve,Je,Re,ze,nt,Dt,$e):T.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,De,Ke,ft,Je,Re,nt,Dt,$e.data):T.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,De,Ke,ft,$e.width,$e.height,nt,$e.data):H.texSubImage2D(H.TEXTURE_2D,De,Ke,ft,Je,Re,nt,Dt,$e);le.pixelStorei(H.UNPACK_ROW_LENGTH,$t),le.pixelStorei(H.UNPACK_IMAGE_HEIGHT,gt),le.pixelStorei(H.UNPACK_SKIP_PIXELS,Tn),le.pixelStorei(H.UNPACK_SKIP_ROWS,on),le.pixelStorei(H.UNPACK_SKIP_IMAGES,hr),De===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&H.generateMipmap(Pe),le.unbindTexture()},this.initRenderTarget=function(T){Ie.get(T).__webglFramebuffer===void 0&&Ue.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ue.setTextureCube(T,0):T.isData3DTexture?Ue.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ue.setTexture2DArray(T,0):Ue.setTexture2D(T,0),le.unbindTexture()},this.resetState=function(){W=0,k=0,q=null,le.reset(),J.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=At._getDrawingBufferColorSpace(e),t.unpackColorSpace=At._getUnpackColorSpace()}};var ro=class i extends It{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,s=t.color!==void 0?new rt(t.color):new rt(8355711),r=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,l=t.shader||i.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,u=new Wn,h=new B,d=new B,f=new B,m=new Mt,y=new B(0,0,-1),g=new Rt,x=new B,v=new B,b=new Rt,S=new Mt,A=new un(r,a,{samples:c,type:Zn}),_=new en({name:l.name!==void 0?l.name:"unspecified",uniforms:Pc.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});_.uniforms.tDiffuse.value=A.texture,_.uniforms.color.value=s,_.uniforms.textureMatrix.value=S,this.material=_,this.onBeforeRender=function(p,M,D){let w=this.getReflectionCamera(D);if(d.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(D.matrixWorld),m.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(m),x.subVectors(d,f),x.dot(h)>0===!0&&this.forceUpdate===!1)return;x.reflect(h).negate(),x.add(d),m.extractRotation(D.matrixWorld),y.set(0,0,-1),y.applyMatrix4(m),y.add(f),v.subVectors(d,y),v.reflect(h).negate(),v.add(d),w.position.copy(x),w.up.set(0,1,0),w.up.applyMatrix4(m),w.up.reflect(h),w.lookAt(v),w.far=D.far,w.updateMatrixWorld(),w.projectionMatrix.copy(D.projectionMatrix),w.projectionMatrix.elements[8]*=-1,w.projectionMatrix.elements[12]*=-1,S.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),S.multiply(w.projectionMatrix),S.multiply(w.matrixWorldInverse),S.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(h,d),u.applyMatrix4(w.matrixWorldInverse),g.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let I=w.projectionMatrix;w.isOrthographicCamera?(b.x=(Math.sign(g.x)+I.elements[8])/I.elements[0],b.y=(Math.sign(g.y)+I.elements[9])/I.elements[5],b.z=-D.far,b.w=1):(b.x=(Math.sign(g.x)+I.elements[8])/I.elements[0],b.y=(Math.sign(g.y)+I.elements[9])/I.elements[5],b.z=-1,b.w=(1+I.elements[10])/I.elements[14]),g.multiplyScalar(2/g.dot(b)),I.elements[2]=g.x,I.elements[6]=g.y,w.isOrthographicCamera?(I.elements[10]=g.z-o,I.elements[14]=g.w-1):(I.elements[10]=g.z+1-o,I.elements[14]=g.w),n.visible=!1;let L=p.getRenderTarget(),N=p.xr.enabled,O=p.shadowMap.autoUpdate;p.xr.enabled=!1,p.shadowMap.autoUpdate=!1,p.setRenderTarget(A),p.state.buffers.depth.setMask(!0),p.autoClear===!1&&p.clear(),p.render(M,w),p.xr.enabled=N,p.shadowMap.autoUpdate=O,p.setRenderTarget(L);let W=D.viewport;W!==void 0&&p.state.viewport(W),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return A},this.dispose=()=>{super.dispose(),A.dispose(),n.material.dispose()},this.getReflectionCamera=function(p){let M=this._reflectionCameras.get(p);return M===void 0&&(M=p.clone(),this._reflectionCameras.set(p,M)),M}}};ro.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var ao=new B;function si(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;ao.copy(e),ao[n]=0,ao.normalize();let c=.5*a/(a+o),u=1-ao.angleTo(i)/l;return Math.sign(ao[t])===1?u*c:o/(a+o)+c+c*(1-u)}var yi=class i extends Sn{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new B,c=new B,u=new B(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=h.length/6,y=new B,g=.5/a;for(let x=0,v=0;x<h.length;x+=3,v+=2)switch(l.fromArray(h,x),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),h[x+0]=u.x*Math.sign(l.x)+c.x*r,h[x+1]=u.y*Math.sign(l.y)+c.y*r,h[x+2]=u.z*Math.sign(l.z)+c.z*r,d[x+0]=c.x,d[x+1]=c.y,d[x+2]=c.z,Math.floor(x/m)){case 0:y.set(1,0,0),f[v+0]=si(y,c,"z","y",r,n),f[v+1]=1-si(y,c,"y","z",r,t);break;case 1:y.set(-1,0,0),f[v+0]=1-si(y,c,"z","y",r,n),f[v+1]=1-si(y,c,"y","z",r,t);break;case 2:y.set(0,1,0),f[v+0]=1-si(y,c,"x","z",r,e),f[v+1]=si(y,c,"z","x",r,n);break;case 3:y.set(0,-1,0),f[v+0]=1-si(y,c,"x","z",r,e),f[v+1]=1-si(y,c,"z","x",r,n);break;case 4:y.set(0,0,1),f[v+0]=1-si(y,c,"x","y",r,e),f[v+1]=1-si(y,c,"y","x",r,t);break;case 5:y.set(0,0,-1),f[v+0]=si(y,c,"x","y",r,e),f[v+1]=1-si(y,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Pn=3.2,fn=1.8,yp=15073298,it=(i,e={})=>new Xn({color:i,roughness:.5,metalness:.1,...e}),Tt=(i,e,t=0,n=0,s=0)=>{let r=new It(i,e);return r.position.set(t,n,s),r},Ht=(i,e,t,n,s,r,a)=>Tt(new Sn(i,e,t),n,s,r,a),xn=(i,e,t,n,s,r,a,o,l=4)=>Tt(new yi(i,e,t,l,n),s,r,a,o),Bn=(i,e,t,n,s,r)=>Tt(new zt(i,e),t,n,s,r);function oo(i,e,t,n=Nn){let s=new n,r=-i/2,a=-e/2;return s.moveTo(r+t,a),s.lineTo(r+i-t,a),s.quadraticCurveTo(r+i,a,r+i,a+t),s.lineTo(r+i,a+e-t),s.quadraticCurveTo(r+i,a+e,r+i-t,a+e),s.lineTo(r+t,a+e),s.quadraticCurveTo(r,a+e,r,a+e-t),s.lineTo(r,a+t),s.quadraticCurveTo(r,a,r+t,a),s}function Fh(i,e,t,n,s=.03,r=.008){let a=oo(i,e,s);return a.holes.push(oo(i-t*2,e-t*2,.008,Li)),new wn(a,{depth:n,bevelEnabled:r>0,bevelSize:r,bevelThickness:r,bevelSegments:2,curveSegments:6})}function Wt(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e;let s=n.getContext("2d"),r=new zs(n);return r.colorSpace=gn,r.anisotropy=8,r.redraw=(...a)=>{s.clearRect(0,0,i,e),t(s,i,e,...a),r.needsUpdate=!0},r.redraw(),r}var $v='"Hanken Grotesk","Noto Sans TC","PingFang TC","Microsoft JhengHei",system-ui,sans-serif';function lo(i,e,t,n,s,r,{weight:a=750,align:o="center",stretch:l="expanded"}={}){i.textAlign=o,i.textBaseline="middle","fontStretch"in i&&(i.fontStretch=l);let c=h=>{i.font=`${a} ${h}px ${$v}`,"letterSpacing"in i&&(i.letterSpacing=`${(-h*.035).toFixed(1)}px`)};c(r);let u=i.measureText(e).width;return u>s&&(r*=s/u,c(r)),i.fillText(e,t,n),r}var Kv,jv=()=>Kv??=(()=>{let i=document.querySelector(".logo svg"),e=[...i.querySelectorAll("path")],t=i.getBBox();return{red:new Path2D(e[0].getAttribute("d")),dark:new Path2D(e[1].getAttribute("d")),x:t.x,y:t.y,w:t.width,h:t.height}})();function ai(i,e,t,n,s,r,{dark:a="#0b0b0c",red:o="#e60012",tall:l=1.55,...c}={}){if(e)return i.fillStyle=a,lo(i,e,t,n,s,r,c);let u=jv(),h=Math.min(s/u.w,r*l/u.h);i.save(),i.translate(t-u.w*h/2,n-u.h*h/2),i.scale(h,h),i.translate(-u.x,-u.y),i.fillStyle=o,i.fill(u.red,"evenodd"),i.fillStyle=a,i.fill(u.dark,"evenodd"),i.restore()}function vp(i){return new en({toneMapped:!1,uniforms:{uT:{value:0},uMask:{value:i},uOn:{value:1},uHome:{value:0},uDim:{value:1},uPulse:{value:9},uPix:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`
      precision highp float; varying vec2 vUv;
      uniform float uT,uOn,uHome,uDim,uPulse,uPix; uniform sampler2D uMask;
      vec3 hue(float x){ vec3 a=vec3(.55,.0,.04), b=vec3(.95,.02,.08), c=vec3(1.,.16,.14), d=vec3(1.,.62,.52);
        x=clamp(x,0.,1.)*3.; return x<1.?mix(a,b,x):x<2.?mix(b,c,x-1.):mix(c,d,x-2.); }
      float rr(vec2 p,vec2 b,float r){ vec2 q=abs(p)-b+r; return length(max(q,0.))+min(max(q.x,q.y),0.)-r; }
      vec3 wall(vec2 p){ // white, with red silk running along the bottom and up the right
        vec3 c=vec3(1.)-vec3(.012,.022,.022)*smoothstep(.5,1.4,distance(p,vec2(.6,.75)));
        for(int i=0;i<16;i++){ float f=float(i)/15.;
          float y=.155+.10*sin(p.x*1.65+f*1.9+uT*.22)*(.7+.3*sin(uT*.17+f*4.))+(f-.5)*(.07+.74*pow(p.x/1.78,2.6))+.035*sin(p.x*4.1-uT*.31+f*3.);
          float d=p.y-y; vec3 h=mix(vec3(.72,.0,.05),vec3(1.,.10,.12),clamp(f*.8+p.x*.12,0.,1.));
          c=mix(c,h,.16*exp(-max(-d,0.)*7.5)*step(d,0.));
          c=mix(c,h,clamp(.0021/(abs(d)+.0012),0.,1.)*(.35+.5*f)); }
        return c; }
      void main(){
        vec2 uv=vUv;
        if(uPix>.001){ vec2 n=vec2(96.,54.); uv=mix(uv,(floor(uv*n)+.5)/n,step(.5,uPix)); }
        vec2 p=vec2(uv.x*1.7778,uv.y);
        float r=distance(p,vec2(.889,.5)), w=uPulse*1.5;
        float ring=exp(-pow((r-w)*9.,2.))*exp(-uPulse*2.2);
        vec3 c=wall(p+normalize(p-vec2(.889,.5)+1e-4)*ring*.05);
        c=mix(c,vec3(1.),.86*exp(-pow((p.y-.58)*4.2,4.))*exp(-pow((p.x-.889)*1.35,4.))); // keep the logo's own ground clear
        c=mix(c,vec3(.93,.05,.09),ring*.35);
        vec4 m=texture2D(uMask,vec2(uv.x,uv.y-uHome*.16)); c=mix(c,pow(m.rgb,vec3(1./2.1)),m.a);
        if(uHome>.001){ vec2 q=p-vec2(.0,-.36*(1.-uHome));
          c=mix(c,c*.25,smoothstep(.52,.40,q.y)*uHome);
          for(int j=0;j<2;j++) for(int i=0;i<6;i++){ float fi=float(i),fj=float(j);
            float d=rr(q-vec2(.232+fi*.265,.325-fj*.175),vec2(.118,.068),.016);
            float k=fract(sin(fi*7.3+fj*3.1)*43.7); vec3 t=mix(hue(k)*.62,hue(fract(k+.25))*.30,(q.x-.1)*.5+.5*uv.y);
            c=mix(c,t,smoothstep(.004,.0,d)*uHome); } }
        if(uPix>.02){ vec2 g=fract(vUv*vec2(96.,54.)); vec3 s=vec3(step(g.x,.30),step(.35,g.x)*step(g.x,.64),step(.69,g.x)*step(g.x,.98))*step(.06,g.y)*2.6;
          c=mix(c,c*s,uPix*.8); }
        float open=smoothstep(0.,.55,uOn), slit=abs(vUv.y-.5)*2.;
        c*=step(slit,open+.002)*step(abs(vUv.x-.5)*2.,smoothstep(0.,.25,uOn)+.001);
        c+=vec3(.8,.8,1.)*exp(-uOn*7.)*step(.001,uOn)*step(slit,open+.004)*1.2;
        gl_FragColor=vec4(pow(max(c,0.)*uDim,vec3(2.1)),1.);
        #include <colorspace_fragment>
      }`})}function _p(i,e,t){let n=new Qe,s={},r=q=>{let V=new Qe;return V.userData.mats=[],n.add(V),s[q]=V,V},a=(q,V)=>(V.userData.c=V.color.clone(),V.userData.e=V.emissiveIntensity??0,V.userData.env=V.envMapIntensity??1,q.userData.mats.push(V),V),o=r("frame"),l=a(o,it(1776415,{metalness:.9,roughness:.3}));o.add(Tt(Fh(Pn+.036,fn+.036,.018,.036,.024,.005),l,0,0,0)),o.add(xn(.56,.05,.034,.012,l,0,-fn/2-.034,.02));let c=a(o,new Ft({map:e,transparent:!0,toneMapped:!1}));o.add(Bn(.448,.042,c,0,-fn/2-.036,.0375));let u=a(o,new Ft({color:yp,toneMapped:!1})),h=Bn(.011,.011,u,.245,-fn/2-.036,.0375);h.rotation.z=Math.PI/4,o.add(h);let d=r("panel");d.add(Bn(Pn,fn,i,0,0,.012)),d.add(Ht(Pn+.01,fn+.01,.016,a(d,it(657933,{roughness:.3})),0,0,0));let f=a(d,new mi({color:0,transparent:!0,opacity:.022,roughness:.08,metalness:0,clearcoat:1,envMapIntensity:1.1}));d.add(Bn(Pn,fn,f,0,0,.016));let m=r("diffuser"),y=a(m,new Xn({color:13225172,transparent:!0,opacity:.46,roughness:.75,emissive:16777215,emissiveIntensity:.1,side:Gt,depthWrite:!1}));m.add(Bn(Pn-.02,fn-.02,y,0,0,0)),m.add(Tt(Fh(Pn,fn,.012,.008,.02,0),a(m,it(12106955,{roughness:.4,metalness:.3})),0,0,0));let g=r("light");g.add(Ht(Pn,fn,.02,a(g,it(3816e3,{roughness:.8})),0,0,-.02)),g.add(Tt(Fh(Pn+.02,fn+.02,.02,.06,.02,0),a(g,it(9475232,{metalness:.9,roughness:.35})),0,0,-.03));let x=12,v=6,b=x*v,S=a(g,new Xn({color:16777215,emissive:16777215,emissiveIntensity:5})),A=new Vs(new Xs(.026,12,8,0,6.3,0,1.6),S,b),_=new Mt().makeRotationX(Math.PI/2),p=[];for(let q=0;q<b;q++){let V=(q%x-(x-1)/2)*.262,Q=(Math.floor(q/x)-(v-1)/2)*.29;_.setPosition(V,Q,-.005),A.setMatrixAt(q,_),p.push(V,Q,.02)}for(let q=0;q<v;q++)g.add(Ht(Pn-.1,.05,.006,a(g,it(11844044,{roughness:.6})),0,(q-(v-1)/2)*.29,-.007));g.add(A);let M=new Ot;M.setAttribute("position",new xt(p,3));let D=a(g,new Or({size:.74,map:e_(),transparent:!0,blending:$s,depthWrite:!1,color:16777215,opacity:.85,toneMapped:!1}));g.add(new ks(M,D)),s.glowMat=D;let w=r("board"),R=a(w,it(10132643,{metalness:.85,roughness:.45}));w.add(Ht(Pn-.04,fn-.04,.02,R,0,0,0));for(let q of[-.55,0,.55])w.add(Ht(Pn-.3,.03,.022,R,0,q,.004));Qv(w,a);let I=r("sound"),L=a(I,it(921105,{roughness:.6})),N=a(I,it(3816006,{metalness:.5,roughness:.35}));s.cones=[];for(let q of[-1,1]){I.add(xn(.62,.2,.1,.03,L,q*1.12,-.76,0));for(let V of[-.15,.15]){let Q=Tt(new Xs(.085,24,12,0,6.3,0,1.1),N,q*1.12+V,-.76,-0);Q.rotation.x=Math.PI/2,Q.scale.set(1,.7,1),I.add(Q),s.cones.push(Q);let j=Tt(new Mn(.082,.008,8,32),N,q*1.12+V,-.76,.052);I.add(j)}}let O=r("cover"),W=a(O,it(1315864,{roughness:.55,metalness:.25}));O.add(xn(Pn+.03,fn+.03,.03,.014,W,0,0,0)),O.add(xn(Pn-.7,.9,.11,.045,W,0,-.34,-.05));let k=a(O,it(328966,{roughness:.9}));for(let q=0;q<26;q++)O.add(Ht(.05,.12,.01,k,-1.2+q*.096,.55,-.026));s.feet=new Qe,O.add(s.feet);{let q=a(O,it(2763568,{metalness:.95,roughness:.34})),V=new wn(oo(1.36,.5,.07),{depth:.012,bevelEnabled:!0,bevelSize:.004,bevelThickness:.004,bevelSegments:2,curveSegments:10}),Q=Tt(V,q,0,-fn/2-.285,.02);Q.rotation.x=-Math.PI/2,s.feet.add(Q),s.feet.add(xn(.46,.42,.03,.012,q,0,-fn/2-.075,-.045))}return{group:n,L:s}}function Qv(i,e){let t=Wt(1024,640,(d,f,m)=>{d.fillStyle="#0c4634",d.fillRect(0,0,f,m),d.strokeStyle="rgba(120,205,160,.34)",d.lineWidth=2;let y=7,g=()=>(y=y*16807%2147483647)/2147483647;for(let x=0;x<150;x++){let v=g()*f,b=g()*m;d.beginPath(),d.moveTo(v,b);for(let S=0;S<4;S++){let A=20+g()*110,_=Math.floor(g()*8)*Math.PI/4;v+=Math.cos(_)*A,b+=Math.sin(_)*A,d.lineTo(v,b)}d.stroke(),d.fillStyle="rgba(222,190,110,.8)",d.beginPath(),d.arc(v,b,3.4,0,7),d.fill()}d.fillStyle="rgba(240,250,245,.75)",d.font="600 15px monospace",["HDMI1","HDMI2","HDMI3","USB1","USB2","CI+","LAN","TUNER","OPTICAL"].forEach((x,v)=>d.fillText(x,40+v*106,m-20));for(let x=0;x<130;x++)d.fillStyle=g()>.5?"#c9b48a":"#1d1d20",d.fillRect(g()*f,g()*m,9,5)}),n=new Qe;n.position.set(.52,-.12,.03),i.add(n),i.userData.main=n,n.add(Ht(1.2,.75,.018,e(i,it(16777215,{map:t,roughness:.5})),0,0,0));let s=e(i,it(1118484,{roughness:.4})),r=e(i,it(13883620,{metalness:.55,roughness:.35})),a=e(i,it(13214810,{metalness:1,roughness:.3})),o=e(i,it(2371662,{roughness:.4,metalness:.3}));n.add(Ht(.3,.3,.02,s,-.08,.08,.02));for(let d=0;d<9;d++)n.add(Ht(.022,.27,.085,r,-.2+d*.03,.08,.07));n.add(Ht(.13,.1,.02,s,.2,.16,.018)),n.add(Ht(.13,.1,.02,s,.2,.02,.018)),n.add(Ht(.2,.12,.03,r,-.42,.24,.02));let l=new Qe;n.add(l),i.userData.ports=l;let c=e(i,it(12830674,{metalness:1,roughness:.25,emissive:yp,emissiveIntensity:0}));i.userData.portMat=c,[.09,.09,.09,.08,.08,.14,.1,.1,.06].reduce((d,f,m)=>(l.add(Ht(f,.1,m===7?.12:.07,m===8?a:c,d+f/2,-.33,.045)),d+f+.035),-.565);let u=new Qe;u.position.set(-.75,-.1,.03),i.add(u),u.add(Ht(.85,.7,.018,e(i,it(12162910,{roughness:.7})),0,0,0));for(let[d,f,m]of[[-.25,.15,.06],[-.1,.17,.06],[-.28,-.05,.045],[.28,-.2,.04],[.18,-.2,.04]]){let y=Tt(new dn(m,m,.16,20),o,d,f,.085);y.rotation.x=Math.PI/2,u.add(y)}u.add(Ht(.2,.2,.14,e(i,it(14726466,{roughness:.6})),.1,.08,.07)),u.add(Ht(.03,.3,.12,r,.32,.12,.06)),u.add(Ht(.03,.3,.12,r,-.02,-.18,.06));let h=e(i,it(15263982,{roughness:.6}));i.add(Ht(.34,.06,.006,h,-.2,-.02,.05)),i.add(Ht(.16,.5,.006,h,.45,.5,.03)),i.add(Ht(1.1,.12,.018,e(i,it(16777215,{map:t})),.45,.74,.03))}var Oc;function e_(){return Oc||(Oc=Wt(128,128,i=>{let e=i.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.25,"rgba(255,255,255,.38)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.fillRect(0,0,128,128)}),Oc)}var Nh=(i,e,t)=>{let n=new qs(oo(i,e,t),12),s=n.attributes.position,r=n.attributes.uv;for(let a=0;a<s.count;a++)r.setXY(a,s.getX(a)/i+.5,s.getY(a)/e+.5);return n};function Sp(i){let e=new Qe,t=it(11843518,{metalness:1,roughness:.3}),n=new wn(oo(2.5,1.61,.15),{depth:.056,bevelEnabled:!0,bevelSize:.008,bevelThickness:.008,bevelSegments:3,curveSegments:14});e.add(Tt(n,t,0,0,-.028)),e.add(Tt(Nh(2.5,1.61,.15),new mi({color:131587,roughness:.1,clearcoat:1}),0,0,.0365));let s=new Ft({map:i,toneMapped:!1});e.add(Tt(Nh(2.37,1.481,.09),s,0,0,.038)),e.add(Tt(Nh(2.37,1.481,.09),new mi({color:0,transparent:!0,opacity:.02,roughness:.05,clearcoat:1}),0,0,.04));let r=Tt(new dn(.07,.07,.02,32),it(328967,{roughness:.1,metalness:.9}),1.04,.6,-.045);return r.rotation.x=Math.PI/2,e.add(r),{group:e,scr:s}}function Mp(i){let e=new Qe,t=it(9277592,{metalness:1,roughness:.24}),n=it(1513243,{roughness:.72}),s=[[0,-.1],[.58,-.1],[.67,-.055],[.703,.01],[.7,.07],[.68,.103],[.662,.108],[.655,.1]].map(m=>new Se(...m)),r=Tt(new is(s,96),t);r.rotation.x=Math.PI/2,e.add(r),e.add(Tt(new hn(.66,96),new mi({color:131587,roughness:.08,clearcoat:1}),0,0,.103));let a=new Ft({map:i,transparent:!0,toneMapped:!1});e.add(Tt(new hn(.64,96),a,0,0,.106));let o=Tt(new dn(.06,.06,.07,32),t,.725,0,0);o.rotation.z=Math.PI/2,e.add(o);let l=new Nn,c=new Li,u=90,h=(m,y)=>{let g=Math.sin(m);return[Math.cos(m)*(.8-y),g*(.86-y)]};for(let m=0;m<=u;m++){let y=m/u*Math.PI*2,g=h(y,0),x=h(y,.075);m?l.lineTo(...g):l.moveTo(...g),m?c.lineTo(...x):c.moveTo(...x)}l.holes.push(c);let d=new wn(l,{depth:.62,bevelEnabled:!0,bevelSize:.015,bevelThickness:.02,bevelSegments:2});d.translate(0,0,-.31);let f=d.attributes.position;for(let m=0;m<f.count;m++){let y=f.getX(m),g=to.clamp((y+.8)/1.6,0,1),x=.7+.42*g;f.setZ(m,f.getZ(m)*x)}d.rotateY(-Math.PI/2),d.computeVertexNormals(),e.add(Tt(d,n,0,0,-.74));for(let m of[-.34,-.2,.2,.34])e.add(Ht(.075,.045,.03,it(263173),0,m,-1.535));return e.add(Tt(new Mn(0,0,3,3),t)),{group:e,scr:a}}function bp(i,e,t){let n=new Qe,s=Wt(512,64,(h,d,f)=>{h.fillStyle="#1a1a1f",h.fillRect(0,0,d,f),h.fillStyle="#060608";for(let m=0;m<f;m+=6)for(let y=m/6%2*3;y<d;y+=6)h.beginPath(),h.arc(y,m,1.9,0,7),h.fill()});s.wrapS=s.wrapT=ji,s.repeat.set(4,1);let r=it(16777215,{map:s,roughness:.65,metalness:.4}),a=it(657932,{roughness:.15,metalness:.5});n.add(xn(3.5,.28,.3,.1,a,0,.16,0,8)),n.add(xn(3.4,.17,.03,.014,r,0,.165,.139)),n.add(Bn(.36,.12,new Ft({map:i,transparent:!0,toneMapped:!1}),0,.175,.158)),n.add(Bn(.4,.1,new Ft({map:e,transparent:!0,toneMapped:!1}),1.36,.175,.158));let o=new Qe;o.position.set(-1.25,0,-1.15),n.add(o),o.add(Bn(.44,.11,new Ft({map:e,transparent:!0,toneMapped:!1}),0,.235,.478));let l=it(1184278,{roughness:.8});o.add(xn(.95,1.18,.95,.03,l,0,.71,0));for(let h of[-.36,.36])for(let d of[-.36,.36])o.add(Tt(new dn(.05,.04,.12,16),it(13159638,{metalness:1,roughness:.2}),h,.06,d));let c=Tt(new Xs(.3,40,16,0,6.3,0,1),it(2500141,{roughness:.35,metalness:.4}),0,.66,.36);c.rotation.x=Math.PI/2,c.scale.set(1.05,.55,1.05),o.add(c),o.add(Tt(new Mn(.325,.026,12,60),it(3816002,{metalness:1,roughness:.3}),0,.66,.478));let u=[15073298,15329774,9211028,1776415].map((h,d)=>{let f=new Qe,m=it(h,{metalness:.75,roughness:.34});return f.add(xn(.5,.42,.5,.075,m,0,.22,0,6)),f.add(xn(.44,.03,.44,.014,it(526346,{roughness:.8}),0,.43,0)),f.add(Bn(.34,.085,new Ft({map:d===1?t:e,transparent:!0,toneMapped:!1}),0,.2,.2515)),f.position.set([.35,1,1.62,.98][d],0,[-.95,-1.25,-.9,-.6][d]),f.rotation.y=[.35,-.15,-.5,.2][d],n.add(f),f});return{group:n,sub:o,cone:c,cubes:u}}function Ap(i){let e=new Qe,t=it(855312,{roughness:.28,metalness:.35}),n=new mi({color:15856115,roughness:.3,clearcoat:.6}),s=it(9278110,{metalness:1,roughness:.25}),r=[[0,.02],[.74,.02],[.79,.06],[.8,.2],[.78,.27],[.74,.3],[0,.3]].map(d=>new Se(...d));e.add(Tt(new is(r,96),t));let a=Tt(new hn(.735,90),n,0,.3015,0);a.rotation.x=-Math.PI/2,e.add(a);let o=Tt(new Mn(.742,.009,8,96),s,0,.3,0);o.rotation.x=Math.PI/2,e.add(o),e.add(xn(.27,.012,.46,.006,it(1908002,{roughness:.4}),0,.305,-.42));let l=Tt(new dn(.075,.075,.02,40),s,0,.31,-.18);e.add(l);let c=Bn(.66,.165,new Ft({map:i,transparent:!0,toneMapped:!1}),0,.304,.29);c.rotation.set(-Math.PI/2,0,Math.PI/2),e.add(c);let u=Tt(new hn(.018,20),new Ft({color:15073298,toneMapped:!1}),0,.3225,-.18);u.rotation.x=-Math.PI/2,e.add(u);let h=[-1,1].map(d=>{let f=new Qe;f.position.set(d*.52,.03,-.58);for(let m=0;m<3;m++){let y=new Qe;y.rotation.y=m*Math.PI*2/3,y.add(Ht(.34,.008,.03,it(3947588),.17,0,0)),f.add(y)}return e.add(f),f});return{group:e,brushes:h}}function Ep(i){let e=new Qe,t=it(13027794,{metalness:.72,roughness:.36}),n=it(1118484,{roughness:.4});e.add(xn(.95,1.45,.95,.15,t,0,.8,0,8)),e.add(xn(.97,.12,.97,.05,n,0,.06,0)),e.add(xn(.99,.2,.99,.09,n,0,1.5,0,6)),e.add(Bn(.62,.155,new Ft({map:i,transparent:!0,toneMapped:!1}),0,1.12,.4765));let s=Ht(.7,.02,.7,it(0,{roughness:1}),0,1.602,0);e.add(s);let r=new Qe;r.position.set(0,1.61,-.4),r.add(xn(.8,.05,.8,.025,it(3882052,{roughness:.35,metalness:.5}),0,.02,.4)),r.add(xn(.3,.012,.12,.005,it(2763313,{roughness:.2}),0,.05,.66));let a=Tt(new hn(.02,16),new Ft({color:15073298,toneMapped:!1}),0,.058,.66);return a.rotation.x=-Math.PI/2,r.add(a),e.add(r),{group:e,lid:r}}function Tp(i){let e=new Qe,t=it(15132910,{roughness:.42}),n=it(1052692,{roughness:.2}),s=Wt(1024,256,(o,l,c)=>{o.fillStyle="#e6e8ee",o.fillRect(0,0,l,c),o.fillStyle="#55575f";for(let u=14;u<c-6;u+=13)for(let h=6;h<l;h+=13)o.beginPath(),o.arc(h,u,3.1,0,7),o.fill()});e.add(Tt(new dn(.56,.58,.82,64,1,!0),t,0,1.02,0)),e.add(Tt(new dn(.58,.57,.6,64,1,!0),it(16777215,{map:s,roughness:.5}),0,.33,0)),e.add(Tt(new dn(.53,.565,.07,64),n,0,1.46,0)),e.add(xn(.3,1.42,.12,.05,n,0,.74,.54));let r=Tt(new Mn(.045,.008,8,30),new Ft({color:15073298,toneMapped:!1}),0,.3,.605);e.add(r);let a=Bn(.5,.125,new Ft({map:i,transparent:!0,toneMapped:!1}),0,.86,.603);return a.rotation.z=Math.PI/2,e.add(a),{group:e}}var ri=3.6,Dn=2.3,Jn=.62;function wp(i,e,t){let n=it(12159577,{roughness:.92,metalness:0}),s=it(8149559,{roughness:1}),r=it(16777215,{map:i,roughness:.92,metalness:0}),a=it(16777215,{map:e,roughness:.92,metalness:0}),o=it(16777215,{map:t,roughness:.92,metalness:0}),l=new Qe,c=.012,u=(y,g,x,v,b,S,A)=>{let _=Bn(y,g,x,v,b,S);_.rotation.y=A,l.add(_);let p=Bn(y,g,s,v,b,S);p.rotation.y=A+Math.PI,p.position.x-=Math.sin(A)*c,p.position.z-=Math.cos(A)*c,l.add(p)};u(ri,Dn,r,0,Dn/2,Jn/2,0),u(ri,Dn,r,0,Dn/2,-Jn/2,Math.PI),u(Jn,Dn,a,ri/2,Dn/2,0,Math.PI/2),u(Jn,Dn,a,-ri/2,Dn/2,0,-Math.PI/2);let h=[],d=(y,g,x,v,b,S)=>{let A=new Qe,_=new Qe;A.position.set(x,Dn,v),A.rotation.y=b,A.add(_),_.add(Ht(y,.012,g,n,0,0,-g/2)),l.add(A),h.push({k:_,long:S})};d(Jn,.4,ri/2,0,Math.PI/2,!1),d(Jn,.4,-ri/2,0,-Math.PI/2,!1),d(ri,Jn/2,0,Jn/2,0,!0),d(ri,Jn/2,0,-Jn/2,Math.PI,!0);let f=Ht(ri+.01,.004,.14,it(14268810,{roughness:.35}),0,Dn+.012,0);return l.add(f),{group:l,flaps:h,tape:f,solid:[a,a,o,n,r,r],set(y){for(let g of h){let x=g.long?y:to.clamp(y*1.7-0,0,1);g.k.rotation.x=x*2.35,g.k.position.y=g.long?.008:0}f.visible=y<.01}}}var pn=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),ht=(i,e,t)=>{let n=pn((t-i)/(e-i));return n*n*(3-2*n)},Xt=(i,e,t)=>i+(e-i)*t,vi=(i,e)=>{if(i<=e[0][0])return e[0][1];for(let t=1;t<e.length;t++)if(i<e[t][0]){let[n,s]=e[t-1],[r,a]=e[t],o=ht(n,r,i);return Array.isArray(s)?s.map((l,c)=>Xt(l,a[c],o)):Xt(s,a,o)}return e[e.length-1][1]},ir=[18.5,21.5,24,25,32,40,43,50,55,58,65,70,75,82],n_=["panel","light","board","ports","sound","cover"],nr=0,Uh=8.5,Bh=15.5,co=23,Hc=32,qt=46;function Cp(i,{reduced:e=!1}={}){let t=Math.min(innerWidth,innerHeight)<600||matchMedia("(pointer:coarse)").matches,n=new Yr({canvas:i,antialias:!0,powerPreference:"high-performance"});n.toneMapping=Wa,n.toneMappingExposure=1.05;let s=new Ii;s.background=new rt(16777215),s.fog=new Aa(16777215,14,30);let r=new ln(26,1,.1,260);{let C=new Ii,J=(K,z,pe,ye,ue,Ye,at)=>{let mt=new It(new zt(K,z),new Ft({color:new rt(Ye).multiplyScalar(at),side:Gt}));mt.position.set(pe,ye,ue),mt.lookAt(0,0,0),C.add(mt)};C.background=new rt(5592410),J(10,5,0,8,1,16777215,5),J(2.4,9,-8,2,3,16777215,6),J(2.4,9,8.5,2,1,16777215,5),J(14,3,0,3,-9,16777215,3),J(5,2,2,2.4,10,16777215,1.4),J(30,30,0,-9,0,16777215,.9);let G=new Rs(n);s.environment=G.fromScene(C,.035).texture,s.environmentIntensity=1,G.dispose()}let a=new Es(16777215,1.7);a.position.set(-3,7,6),s.add(a,a.target);let o=new Es(16777215,1);o.position.set(5,4,-6),s.add(o,o.target);let l=new ro(new zt(90,40),{textureWidth:t?384:900,textureHeight:t?512:560,clipBias:.002,multisample:t?0:4,shader:{name:"WetFloor",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},uF:{value:26},uK:{value:.26}},vertexShader:"uniform mat4 textureMatrix; varying vec4 vUv; varying vec3 vW; void main(){ vUv=textureMatrix*vec4(position,1.); vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`uniform sampler2D tDiffuse; uniform vec3 color; uniform float uK,uF; varying vec4 vUv; varying vec3 vW;
        void main(){ vec2 u=vUv.xy/vUv.w; vec3 c=vec3(0.); float s=0.;
          for(int i=-5;i<=5;i++){ float f=float(i), k=exp(-f*f*.09); c+=texture2D(tDiffuse,u+vec2(f*.0011,f*.0062)).rgb*k; c+=texture2D(tDiffuse,u+vec2(-f*.0024,f*.0030)).rgb*k; s+=2.*k; }
          c=min(c/s,1.); float d=length(vW-cameraPosition); c=mix(vec3(1.),c,uK*smoothstep(uF,uF*.42,d));
          gl_FragColor=vec4(c,1.);
          #include <colorspace_fragment>
        }`}});l.rotation.x=-Math.PI/2,l.position.set(22,0,0),s.add(l);let c="",u=Wt(t?1600:2560,t?900:1440,(C,J,G,K="")=>{ai(C,K,J/2,G*.42,J*(K?.78:.62),G*.24,{weight:700,stretch:"ultra-expanded"})}),h=Wt(1024,96,(C,J,G,K="")=>{ai(C,K,J/2,G*.54,J*.94,K?74:60,{dark:"#f1f1f4",red:"#ff2433",weight:700,stretch:"expanded"})}),d=Wt(1280,800,(C,J,G,K="")=>{C.fillStyle="#fff",C.fillRect(0,0,J,G);for(let z=0;z<26;z++){let pe=z/25,ye=ue=>G*(.7+.07*Math.sin(ue*.0026+z*.1)+(pe-.5)*(-.1-.62*Math.pow(ue/J,2.6)));C.beginPath(),C.moveTo(0,G);for(let ue=0;ue<=J;ue+=16)C.lineTo(ue,ye(ue));C.lineTo(J,G),C.fillStyle=`rgba(${200+50*pe},${20*pe},${18+22*pe},.085)`,C.fill(),C.beginPath();for(let ue=0;ue<=J;ue+=16)C.lineTo(ue,ye(ue));C.lineWidth=2,C.strokeStyle=`rgba(${200+40*pe},0,20,.4)`,C.stroke()}C.fillStyle="#0b0b0c",lo(C,"10:09",74,150,460,190,{weight:600,align:"left",stretch:"normal"}),ai(C,K,J-(K?350:300),152,K?560:440,K?110:120,{weight:700}),C.fillStyle="rgba(255,255,255,.7)",C.beginPath(),C.roundRect(J/2-440,G-196,880,164,50),C.fill(),["#0b0b0c","#e60012","#ffffff","#0b0b0c","#e60012","#ffffff"].forEach((z,pe)=>{let ye=J/2-402+pe*139,ue=G-168,Ye=z==="#ffffff"?"#e60012":"#fff";C.fillStyle=z,C.beginPath(),C.roundRect(ye,ue,108,108,30),C.fill(),C.fillStyle=Ye,C.beginPath(),pe%3===0?C.arc(ye+54,ue+54,22,0,7):pe%3===1?(C.moveTo(ye+42,ue+32),C.lineTo(ye+76,ue+54),C.lineTo(ye+42,ue+76)):C.roundRect(ye+32,ue+32,44,44,10),C.fill()})}),f=Wt(1024,1024,(C,J,G,K="")=>{C.save(),C.scale(J/640,G/640),C.fillStyle="#060607",C.beginPath(),C.arc(320,320,320,0,7),C.fill(),C.lineCap="round",C.lineWidth=22,[["#ff1a2c",.78,294],["#ffffff",.58,263],["#85858d",.86,232]].forEach(([pe,ye,ue])=>{C.strokeStyle=pe+"33",C.beginPath(),C.arc(320,320,ue,0,7),C.stroke(),C.strokeStyle=pe,C.beginPath(),C.arc(320,320,ue,-Math.PI/2,-Math.PI/2+ye*Math.PI*2),C.stroke()}),C.fillStyle="#fff",lo(C,"10:09",320,286,340,150,{weight:600,stretch:"normal"}),ai(C,K,320,404,K?290:240,K?46:60,{dark:K?"#ff3b46":"#fff",red:"#ff2433",weight:650}),C.restore()}),m=Wt(192,64,(C,J,G,K="bt")=>{C.fillStyle="#ff2a2a";let z=(ye,ue)=>{let Ye=[[4,0,22,5],[24,4,5,22],[24,30,5,22],[4,51,22,5],[0,30,5,22],[0,4,5,22],[4,25,22,5]];ue.split("").forEach((at,mt)=>{at==="1"&&C.fillRect(ye+Ye[mt][0],4+Ye[mt][1],Ye[mt][2],Ye[mt][3])})},pe={b:"0011111",t:"0001111",4:"0110011",0:"1111110"," ":"0000000"};(" "+K+" ").slice(0,4).split("").forEach((ye,ue)=>z(8+ue*45,pe[ye]||pe[" "]))}),y=Wt(768,192,(C,J,G,K="")=>{ai(C,K,J/2,G/2,J*.96,K?140:112,{dark:"#fff",red:"#fff",weight:700})}),g=Wt(1024,256,(C,J,G,K="")=>{ai(C,K,J/2,G/2,J*.96,K?190:150,{weight:700})}),x=(C,J,G)=>{C.fillStyle="#b98a59",C.fillRect(0,0,J,G);let K=11;for(let z=0;z<2600;z++){K=K*16807%2147483647;let pe=K%J,ye=(K>>9)%G;C.fillStyle=z%2?"rgba(70,40,15,.10)":"rgba(255,230,190,.10)",C.fillRect(pe,ye,14,1.4)}},v="#1c130b",b=(C,J,G,K)=>{C.strokeStyle=C.fillStyle=v,C.lineWidth=K*.05;let z=pe=>J+pe*K*1.25;for(let pe=0;pe<3;pe++)C.strokeRect(z(pe),G,K,K);for(let pe of[.3,.7])C.beginPath(),C.moveTo(z(0)+K*pe,G+K*.14),C.lineTo(z(0)+K*(pe+.16),G+K*.4),C.lineTo(z(0)+K*(pe-.16),G+K*.4),C.fill(),C.fillRect(z(0)+K*(pe-.05),G+K*.38,K*.1,K*.36);C.fillRect(z(0)+K*.12,G+K*.8,K*.76,K*.06),C.beginPath(),C.moveTo(z(1)+K*.28,G+K*.14),C.lineTo(z(1)+K*.72,G+K*.14),C.quadraticCurveTo(z(1)+K*.72,G+K*.56,z(1)+K*.54,G+K*.58),C.lineTo(z(1)+K*.54,G+K*.8),C.lineTo(z(1)+K*.7,G+K*.86),C.lineTo(z(1)+K*.3,G+K*.86),C.lineTo(z(1)+K*.46,G+K*.8),C.lineTo(z(1)+K*.46,G+K*.58),C.quadraticCurveTo(z(1)+K*.28,G+K*.56,z(1)+K*.28,G+K*.14),C.fill(),C.beginPath(),C.arc(z(2)+K*.5,G+K*.5,K*.36,Math.PI,0),C.fill(),C.fillRect(z(2)+K*.47,G+K*.45,K*.06,K*.36)},S=Wt(1440,920,(C,J,G,K="")=>{x(C,J,G),ai(C,K,J/2,G*.37,J*(K?.82:.74),250,{dark:v,weight:800,stretch:"ultra-expanded"}),C.fillStyle=v,C.fillRect(90,G*.66,J-180,5),lo(C,"55\u2033  4K UHD LED TV",90,G*.78,720,62,{weight:700,align:"left"}),C.font='500 28px "Hanken Grotesk",sans-serif',C.fillText("3840 x 2160   DVB-T2/C/S2   CI+",92,G*.865),b(C,J-470,G*.72,108)}),A=Wt(256,920,(C,J,G,K="")=>{x(C,J,G),C.fillStyle=v,C.save(),C.translate(J*.5,G*.36),C.rotate(-Math.PI/2),ai(C,K,0,0,G*.56,110,{dark:v,weight:800,stretch:"expanded"}),C.restore(),C.fillStyle=v;let z=34,pe=5;for(;z<J-34;){pe=pe*16807%2147483647;let ye=2+pe%6;C.fillRect(z,G*.74,ye,150),z+=ye+2+(pe>>5)%5}}),_=Wt(1440,256,(C,J,G)=>{x(C,J,G),C.fillStyle="rgba(224,192,146,.9)",C.fillRect(0,G/2-30,J,60),C.fillStyle="rgba(60,35,12,.6)",C.fillRect(0,G/2-1.5,J,3)}),p=[u,h,d,f,y,g,S,A],M=vp(u),D=M.uniforms,w=_p(M,h,t),R=w.L,I=fn/2+.36;s.add(w.group);let L=new Qe;w.group.children.slice().forEach(C=>L.add(C)),L.position.y=I,w.group.add(L);let N=new It(new zt(9,5.6),new en({transparent:!0,depthWrite:!1,blending:$s,toneMapped:!1,uniforms:{uK:{value:0}},vertexShader:"varying vec2 u; void main(){u=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u; uniform float uK; void main(){ float d=length(u*vec2(1.,1.05)); float a=pow(clamp(1.-d,0.,1.),2.2); vec3 c=mix(vec3(.10,.09,.50),vec3(.42,.05,.30),smoothstep(-.6,.7,u.x)); gl_FragColor=vec4(c*a*uK,1.);} "}));N.visible=!1;let O=ir.map(C=>{let J=C/55,G=(Pn+.07)*J,K=(fn+.07)*J,z=.011,pe=new Ft({color:0,transparent:!0,toneMapped:!1}),ye=new Qe,ue=(Ye,at,mt,Jt)=>{let ms=new It(new zt(Ye,at),pe);ms.position.set(mt,Jt,0),ye.add(ms)};return ue(G,z,0,0),ue(G,z,0,K),ue(z,K,-G/2,K/2),ue(z,K,G/2,K/2),ye.position.set(0,.3*J,-.12),ye.userData.m=pe,s.add(ye),ye}),W=Sp(d),k=Mp(f),q=bp(m,y,g),V=Ap(g),Q=Ep(g),j=Tp(y);for(let C of[W,k,q,V,Q,j])s.add(C.group);let he=Wt(256,256,C=>{let J=C.createRadialGradient(128,128,0,128,128,128);for(let G=0;G<=10;G++)J.addColorStop(G/10,`rgba(0,0,0,${Math.pow(1-G/10,1.7)})`);C.fillStyle=J,C.fillRect(0,0,256,256)}),Le=()=>{let C=new It(new zt(1,1),new Ft({map:he,transparent:!0,depthWrite:!1,toneMapped:!1,fog:!1}));return C.rotation.order="YXZ",C.rotation.x=-Math.PI/2,C.position.y=.004,C.renderOrder=1,s.add(C),C},Y=Object.fromEntries(["tv","tab","wat","bar","sub","vac","bin","pur","box"].map(C=>[C,Le()])),_e=[0,1,2,3].map(Le),be=(C,J,G,K,z,pe,ye,ue=0)=>{C.visible=J&&ye>.01,C.visible&&(C.position.x=G,C.position.z=K,C.scale.set(z,pe,1),C.rotation.y=ue,C.material.opacity=ye)},ie=19,ne=36.4,Ae=-2.6,je=2.08,Fe=t?.15:.115,qe=[];for(let C=Ae;C<=je;C+=Fe)for(let J=ie+(C/Fe&1?Fe/2:0);J<=ne;J+=Fe)qe.push(J+(Math.random()-.5)*.03,.012,C+(Math.random()-.5)*.03);let Ne={x0:29.6,x1:34.3,z0:1.5,dz:-1.22,n:3};Ne.len=Ne.x1-Ne.x0;let ae={uT:{value:0},uAmp:{value:0},uS:{value:-1},uK:{value:1},uPx:{value:1}},ge=new Ot;ge.setAttribute("position",new xt(qe,3));let ve=new ks(ge,new en({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:ae,vertexShader:`uniform float uT,uAmp,uS,uPx; varying float vA; varying vec3 vC;
      void main(){ vec3 p=position; vec2 d=p.xz-vec2(${co.toFixed(1)}+.0,.0); float r=length(d*vec2(.72,1.)); float w=sin(r*7.-uT*6.5)*exp(-r*.32);
        float near=smoothstep(7.5,3.5,abs(p.x-${co.toFixed(1)}-.3)); p.y+=max(w,0.)*.30*uAmp*near;
        vA=.46+.54*max(w,0.)*uAmp*near; vC=mix(vec3(.42),vec3(.90,.0,.07),smoothstep(.02,.45,max(w,0.)*uAmp*near));
        float row=floor((p.z-${Ne.z0.toFixed(2)})/(${Ne.dz.toFixed(2)})+.5); float inside=step(-.5,row)*step(row,${(Ne.n-1).toFixed(1)}+.5)*step(${(Ne.x0-.8).toFixed(2)},p.x)*step(p.x,40.);
        float dir=mod(row,2.); float s=row*${Ne.len.toFixed(2)}+(dir<.5? p.x-${Ne.x0.toFixed(2)} : ${Ne.x1.toFixed(2)}-p.x);
        if(row<.5) s=p.x-${Ne.x0.toFixed(2)};
        vA*=1.-step(abs(p.x-23.),1.95)*step(-1.85,p.z)*step(p.z,.42); vA*=1.-inside*smoothstep(s-.05,s+.25,uS);
        vA*=smoothstep(${ie.toFixed(1)},${(ie+2).toFixed(1)},p.x)*smoothstep(${ne.toFixed(1)},${(ne-1.6).toFixed(1)},p.x);
        vec4 m=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*m; gl_PointSize=uPx*(.038+.03*max(w,0.)*uAmp*near)/-m.z; }`,fragmentShader:"varying float vA; varying vec3 vC; uniform float uK; void main(){ vec2 q=abs(gl_PointCoord-.5); float d=q.x+q.y; if(d>.5) discard; gl_FragColor=vec4(vC,vA*uK); }"}));ve.frustumCulled=!1,s.add(ve);let Be=wp(S,A,_);s.add(Be.group);let we=t?44:74,Ze=new Vs(new Sn(ri,Dn,Jn),Be.solid,we);Ze.frustumCulled=!1,s.add(Ze);let Xe=new Qe;{let C=new Ft({color:15073298,toneMapped:!1,transparent:!0});Xe.userData.m=C;let J=(G,K,z,pe)=>Xe.add(new It(new Sn(G,K,.05),C).translateX(z).translateY(pe));J(.05,3.1,-1.05,1.55),J(.05,3.1,1.05,1.55),J(2.15,.05,0,3.1)}s.add(Xe);let dt=new Ys(16719920,0,5,1.6);s.add(dt);let pt=[[0,[nr,1.1,0,0,.05,3.35,2.6]],[1,[nr,1.2,0,0,.09,4,3]],[2,[nr,1.25,0,0,.15,4.6,3.3]],[3,[nr,1.25,0,0,.12,4.4,3.2]],[3.8,[nr,1.42,0,0,.035,5.5,3.5]],[5,[nr,1.42,0,0,.035,5.5,3.5]]],bt=[[-1,[0,0,0,0,.15,4.6,3.3]],[-.35,[0,.02,-.2,0,.2,5.3,3.5]],[.12,[0,.02,-.2,.02,.2,5.2,3.5]],[.55,[0,.05,.9,.06,.1,3.9,2.6]],[.9,[0,.05,.8,.06,.1,3.8,2.6]],[1.4,[0,.02,.1,.1,.12,3.8,2.6]],[1.9,[0,.02,.1,.06,.12,3.7,2.5]],[2.4,[.08,-.02,-.6,.06,.1,3,2.1]],[2.85,[.15,-.05,-.6,-.02,.08,2.6,1.9]],[3.3,[.55,-.42,-.5,-.34,.12,1.5,1]],[3.85,[.62,-.42,-.5,-.02,.14,1.45,.95]],[4.35,[0,-.42,-.6,.05,.03,3.4,1.9]],[4.85,[0,-.42,-.6,.16,.03,3.3,1.9]],[5.45,[.12,-.8,.05,.16,.05,1.35,.9]],[6.1,[.1,-.8,.05,-.02,.05,1.3,.86]],[7,[0,0,0,0,.12,4.4,3.2]]],H=[[0,[Uh,1.12,0,0,.09,3,2.3]],[.8,[Uh,1.12,0,-.08,.09,2.9,2.25]],[1.12,[Bh,1.18,-.3,0,.06,2.5,2.4]],[1.8,[Bh,1.18,-.3,.06,.06,2.4,2.3]],[2.12,[co,.75,-.4,.14,.22,4.6,2.9]],[2.8,[co,.75,-.4,-.12,.24,4.4,2.8]],[3.14,[Hc,.55,0,.1,.42,5.6,3.6]],[4,[Hc,.55,0,-.06,.4,5.6,3.6]]],ce=[[-.6,[qt+.1,1.05,0,0,.13,7,3.7]],[.55,[qt+.1,1.05,0,0,.13,6.6,3.6]],[1.05,[qt,1.2,0,0,.08,4.1,3]],[1.7,[qt,1.2,0,.05,.08,4,2.9]],[2.05,[qt,2,0,.3,.22,5,5]],[2.45,[qt,1.9,0,.32,.26,5,5]],[2.95,[qt,1.2,0,.22,.16,4.7,3.3]],[3.35,[qt+1.2,1.1,0,-.85,.3,8.2,5.2]],[4.05,[qt+.6,1.1,0,-.95,.28,7.4,4.8]],[4.8,[qt+.4,1.2,0,-.8,.22,6.4,4.3]],[5.3,[qt,2.6,0,-.34,.14,13,7.6]],[6,[qt,3,0,-.16,.1,17,9.2]]],fe=0,Oe=!1,le=0,et=1,Ie=1,Ue=[0,0,1,1],P=null,E=C=>{let J=getComputedStyle(document.documentElement),G=at=>parseFloat(J.getPropertyValue(at))||0,K=et<Ie&&et<=1100,z=P?P.length:0,pe=Math.min(Math.floor(Math.max(C,0)/2),z-1),ye=Math.min(pe+1,z-1),ue=ht(2*pe+1,2*pe+2,C),Ye=at=>P[pe][at]+(P[ye][at]-P[pe][at])*ue;if(K){let at=.07+pn(G("--sat")/Ie,0,.15);Ue=[0,at,1,z?pn(Ye(0)/Ie-at-.015,.15,.5):.5]}else if(et>900){let at=pn(80/Ie,.06,.16);Ue=[.36,at,.615,.97-at]}else{let at=z?pn(Ye(1)/et+.015,.4,.6):.44;Ue=[at,.13,1-at-G("--sar")/et,.84]}},X=()=>{et=i.clientWidth||innerWidth,Ie=i.clientHeight||innerHeight;let C=devicePixelRatio||1,J=pn(C,1.5,2),G=C>1.4?1.35:1,K=Oe&&fe?Math.max(G,J*[1,.82,.66][fe]):J;n.setPixelRatio(K),n.setSize(et,Ie,!1),E(0),r.aspect=et/Ie,ae.uPx.value=Ie*K/(2*Math.tan(r.fov*Math.PI/360))};X(),addEventListener("resize",X);let de=l.onBeforeRender;l.onBeforeRender=(...C)=>{(!fe||!Oe||le++%2===0)&&de.apply(l,C)};let ee=C=>{let[J,G,K,z,pe,ye,ue]=C,Ye=Math.tan(r.fov*Math.PI/360),at=Math.max(ue/(2*Ye*Ue[3]),ye/(2*Ye*r.aspect*Ue[2]));r.position.set(J+Math.sin(z)*Math.cos(pe)*at,G+Math.sin(pe)*at,K+Math.cos(z)*Math.cos(pe)*at),r.position.y<.12&&(r.position.y=.12),r.lookAt(J,G,K);let mt=Ue[0]+Ue[2]/2-.5,Jt=Ue[1]+Ue[3]/2-.5;r.setViewOffset(et,Ie,-mt*et,-Jt*Ie,et,Ie),r.updateMatrixWorld(),s.fog.near=at+5,s.fog.far=at+22,l.material.uniforms.uF.value=at*1.9,a.position.set(J-3,7,6),a.target.position.set(J,.8,0),o.position.set(J+5,4,-6),o.target.position.set(J,.8,0)},Me=(C,J,G=J)=>{for(let K of C.userData.mats)K.color.copy(K.userData.c).multiplyScalar(J),K.envMapIntensity=K.userData.env*J,K.userData.e!==void 0&&K.emissive&&(K.emissiveIntensity=K.userData.e*G)},Te=-9,se=-1,re=0,Ee=new Mt,He=new B,F=new ii,oe=new B(1,1,1),xe={renderer:n,camera:r,scene:s,setBrand(C,J=!0){c=C,p.forEach(G=>G.redraw(c)),J&&(Te=re)},powerOn(){se=re},get level(){return fe},set level(C){fe=pn(C,0,2),X()},motion(C){C!==Oe&&(Oe=C,fe&&X())},fit(C){P=C},frame(C,J){E(C),re+=e?0:J;let G=re;D.uT.value=G+4,D.uPulse.value=e?9:G-Te,D.uOn.value=e?1:se<0?0:pn((G-se)*.9,0,3);let K=C<5?-1:C<6?Xt(-.9,0,C-5):pn(C-6)*4,z=C<7?-1:C<8?Xt(-.95,0,C-7):pn(C-8)*6,pe=C<=5?vi(C,pt):null;if(C>5&&C<7){let Ve=pt[pt.length-1][1],$e=vi(Math.max(K,0),H),nt=ht(5,5.95,C);pe=C<6?Ve.map((Dt,Pe)=>Xt(Dt,$e[Pe],nt)):$e}if(C>=7){let Ve=vi(z,ce).slice();Ue[2]===1&&(Ve[5]*=Xt(1.2,1,ht(.6,1,z)));let $e=H[H.length-1][1],nt=ht(7,7.95,C);pe=C<8?$e.map((Dt,Pe)=>Xt(Dt,Ve[Pe],nt)):Ve}let ye=C>6.4,ue=pn(C-2),Ye=(ue-.13)/.125,at=pn(Ye,0,6),mt=ht(-.85,-.2,Ye)*(1-ht(4.85,5.4,Ye)),Jt=w.group;Jt.visible=C<6||ye,Jt.position.x=ye?qt:nr;let ms=C>3&&C<6.4?vi(C,[[3,55],[3.75,18.5],[4.05,18.5],[4.9,82],[5,82]]):55,Ro=ir.length,Ls=ms;if(C>4&&C<5){let Ve=pn((C-4.04)/.84)*(Ro-1),$e=Math.floor(Ve),nt=Ve-$e;Ls=Xt(ir[$e],ir[Math.min($e+1,Ro-1)],ht(.35,.95,nt))}let ur=Ls/55;Jt.scale.setScalar(ur);let Gi=z>0?vi(z,[[1.6,0],[1.98,2.42],[2.08,2.42],[2.46,0]]):0,ra=ye?0:mt*.12;Jt.position.y=Gi+ra,Jt.rotation.y=ye?vi(z,[[.6,0],[1.05,-.42],[1.6,.34],[1.92,0]]):vi(C,[[0,-.44],[1,-.62],[2,-.8],[2.14,-.86],[2.21,-.52],[2.32,-.42],[2.5,-.3],[2.62,-.34],[2.72,-.26],[2.82,-.4],[2.88,-.44],[3,-.55],[3.7,0]]),C>2&&C<3&&(pe=vi(Ye,bt),He.set(pe[0],pe[1]+I,pe[2]).applyAxisAngle(sn.DEFAULT_UP,Jt.rotation.y),pe=[He.x+Jt.position.x,He.y+Jt.position.y,He.z,...pe.slice(3)],pe[3]+=vi(Ye,[[-.35,0],[.55,-.12],[6.1,-.12],[7,0]])),ee(pe);let bi=n_.map((Ve,$e)=>ht($e-.08,$e+.3,Ye)*(1-ht($e+.85,$e+1.15,Ye))),Wi={panel:bi[0],light:bi[1],board:Math.max(bi[2],bi[3]),sound:bi[4],cover:bi[5]},Qn=(Ve,$e,nt=0,Dt=0)=>{R[Ve].position.set(Dt,nt,$e)},aa=1-ht(4.8,5.35,Ye),gs=Ve=>ht(Ve,Ve+.42,Ye)*aa,Fs=1-.45*ht(.2,.6,Ye)*aa;Qn("frame",mt*1.5*Fs,gs(.88)*4.2),Qn("panel",-.012+mt*1.05,gs(.95)*4),Qn("diffuser",-.03+mt*.45,gs(1.3)*3.6),Qn("light",-.045+mt*-.02,gs(1.92)*3.6),Qn("board",-.075+mt*-.7,0),Qn("sound",-.075+mt*Xt(-1.12,-.62,gs(3.95)),0),Qn("cover",-.09+mt*-1.62,0),R.board.scale.z=Xt(.1,1,mt);for(let Ve of["diffuser","light","board","sound"])R[Ve].visible=mt>.004;let oa=1-ht(.1,.5,Ye),Po=1-.55*mt*(1-oa*.75);for(let Ve of["frame","diffuser","light","board","sound","cover"]){let $e=Ve==="diffuser"?Wi.light:Ve==="frame"?Wi.cover:Wi[Ve];Me(R[Ve],Xt(Po,Ve==="sound"?5.5:1.1,$e),Xt(mt<.01?0:.16+.5*oa,1,$e))}R.glowMat.color.setHex(16777215).multiplyScalar(mt*(.1+.4*oa+.8*Wi.light)),R.board.userData.portMat.emissiveIntensity=bi[3]*(.24+.12*Math.sin(G*5)),D.uDim.value=1,D.uPix.value=ht(.28,.5,Ye)*(1-ht(.78,.95,Ye)),R.board.userData.main.position.z=.03+Wi.board*.1,R.feet.position.y=-mt*0;let Do=Math.pow(Math.max(0,Math.sin(G*7.2)),3);R.cones.forEach((Ve,$e)=>Ve.scale.setY(.7+Wi.sound*Do*.5)),D.uHome.value=0,N.material.uniforms.uK.value=(1-mt*.8)*pn(D.uOn.value*1.4)*(ye?vi(z,[[1.6,1],[2.1,0]]):1);let Io=ht(3.55,3.95,C)*(1-ht(4.98,5.25,C));O.forEach((Ve,$e)=>{Ve.visible=Io>.01,Ve.userData.m.opacity=Io*(ir[$e]>Ls+.2?.3:0)});let An=z>-.62,Kt=K,En=W.group;if(En.visible=C>5&&(Kt<1.7||An),!An){let Ve=pn((Kt+.55)/1.05);En.position.set(Uh,1.12+Math.sin(G*.9)*.025,0),En.scale.setScalar(1),En.rotation.set(Xt(.55,-.06,ht(0,1,Ve)),Xt(-3,-.42,ht(0,1,Ve))+ht(.6,1.1,Kt)*.5,Xt(-.75,.06,ht(0,1,Ve))),W.scr.color.setScalar(ht(.02,.3,Kt))}let T=k.group;if(T.visible=C>5.4&&(Kt>.3&&Kt<2.6||An),!An){let Ve=pn((Kt-.55)/.85);T.position.set(Bh,1.18+Math.sin(G*.8+1)*.025,0),T.scale.setScalar(1.18),T.rotation.set(Xt(-.5,.1,ht(0,1,Ve)),Xt(2.35,-.5,ht(0,1,Ve))+ht(1.55,2.1,Kt)*.4,Xt(.4,-.1,ht(0,1,Ve))),k.scr.opacity=ht(.95,1.25,Kt)}let U=q.group,te=ht(1.85,2.2,Kt)*(1-ht(2.75,3.05,Kt));U.visible=C>5.4&&Kt>1.2&&!An||An,An||(U.position.set(co,0,0),U.scale.setScalar(1));let $=te*Math.pow(Math.max(0,Math.sin(G*6.5)),4);q.cone.scale.y=.55+$*.35,q.cubes.forEach((Ve,$e)=>{let nt=An?0:te*Math.pow(Math.max(0,Math.sin(G*6.5-$e*.9)),2);Ve.position.y=nt*.16,Ve.scale.set(1-nt*.03,1+nt*.05,1-nt*.03)}),ve.visible=C>5.4&&C<7.7,ae.uT.value=G,ae.uAmp.value=te,ae.uK.value=1-ht(7.2,7.6,C);let Z=V.group,De=Ne.len*Ne.n,Je=vi(Kt,[[2.95,-3.2],[3.12,0],[3.95,De-1.2],[4,De]])+(C>7?(C-7)*14:0);if(!An){let Ve=pn(Math.floor(Je/Ne.len),0,Ne.n-1),$e=Je-Ve*Ne.len,nt=Ve%2,Dt=nt?Ne.x1-$e:Ne.x0+$e,Pe=Ne.z0+Ve*Ne.dz,$t=nt?Math.PI/2:-Math.PI/2,gt=.42;if(Ve<Ne.n-1&&$e>Ne.len-gt){let Tn=($e-Ne.len+gt)/(2*gt);Pe+=Ne.dz*ht(0,1,Tn),$t+=(nt?-1:1)*Math.PI*ht(0,1,Tn)}if(Ve>0&&$e<gt){let Tn=.5+$e/(2*gt);Pe-=Ne.dz*(1-ht(0,1,Tn)),$t-=(nt?1:-1)*Math.PI*(1-ht(0,1,Tn))*-1}Z.position.set(Dt,0,Pe),Z.rotation.y=$t,Z.scale.setScalar(.82)}if(Z.visible=C>5.8&&(Kt>2.4||An),ae.uS.value=Kt>2.7?Je:-5,V.brushes.forEach((Ve,$e)=>{Ve.rotation.y=($e?1:-1)*(Je*4+G*3)}),Q.group.visible=j.group.visible=Kt>2.2&&C<7.8,Q.group.position.set(Hc+1.9,0,-2.75),j.group.position.set(Hc-.3,0,-2.85),j.group.scale.setScalar(.92),Q.group.scale.setScalar(.92),Q.lid.rotation.x=-1.25*ht(3.45,3.62,Kt)*(1-ht(3.86,3.98,Kt)),An){let Ve=ht(.62,1.05,z),$e=Ve*Ve,nt=z<1.1;for(let Dt of[W,k,q,V])Dt.group.visible=nt;En.position.set(qt+2.55+$e*6,.52,1),En.scale.setScalar(.62),En.rotation.set(-.2,-.35,0),W.scr.color.setScalar(1),T.position.set(qt+1.35+$e*7,.5,1.75),T.scale.setScalar(.46),T.rotation.set(-.12,-.25,0),k.scr.opacity=1,U.position.set(qt-2.15-$e*7,0,.95),U.scale.setScalar(.62),Z.position.set(qt-.1-$e*8,0,2),Z.scale.setScalar(.5),Z.rotation.y=.6}let Re=Be.group,ze=ht(1.55,1.98,z);if(Re.visible=z>1.5&&z<3.02,Re.position.set(qt+(1-ze)*9,0,0),Be.set(1-ht(2.52,2.86,z)),ye&&z>2.5&&(Jt.visible=!1),ye&&z>2.2?R.feet.visible=z<2.2:R.feet.visible=!0,Ze.visible=z>2.98,Ze.visible){let Ve=(z-3)*2.2,$e=Pe=>ht(0,1,pn((z-4.75-Pe%9*.035)/.62)),nt=t?4:6,Dt=4;for(let Pe=0;Pe<we;Pe++){let $t=qt-Math.ceil(Pe/2)*(Pe%2?1:-1)*1.5*ht(3,3.45,z+(Pe<1?1:0)),gt=$e(Pe),Tn=ht(3,3.4,z),on=Pe%nt,hr=Math.floor(Pe/nt)%Dt,Ai=Math.floor(Pe/(nt*Dt)),qi=qt+(on-(nt-1)/2)*(ri+.05),Et=Dn/2+hr*(Dn+.015),jt=-Ai*(Jn+.06)-.4,kn=$t-Ve%1.5*1,Lt=Pe>0&&z<3.02?-50:0;He.set(Xt(kn,qi,gt),Xt(Dn/2,Et,gt)+Math.sin(gt*Math.PI)*1.6,Xt(0,jt,gt)+Lt),F.setFromAxisAngle(sn.DEFAULT_UP,Xt(Tn*Math.PI/2*-1,0,gt)),Ee.compose(He,F,oe),Ze.setMatrixAt(Pe,Ee)}Ze.instanceMatrix.needsUpdate=!0}let tt=ht(3.85,4.15,z)*(1-ht(4.72,4.95,z));Xe.visible=tt>.01,Xe.position.set(qt+.2,0,0),Xe.scale.set(2.1,1,1),Xe.rotation.y=Math.PI/2,Xe.userData.m.opacity=tt,dt.position.set(qt+.2,1.6,1.4*Math.sin(G*2.4)),dt.intensity=tt*26;let ot=Jt.position.x,St=Jt.position.y,Ke=1/(1+St*1.6),ft=U.scale.x;return be(Y.tv,Jt.visible,ot,Jt.position.z,4.3*ur*(1+St*.25),(1.1+mt*3.4)*ur,(.42-mt*.12)*Ke,Jt.rotation.y),be(Y.tab,En.visible,En.position.x,En.position.z,3*En.scale.x,1.2*En.scale.x,An?.34:.22,0),be(Y.wat,T.visible,T.position.x,T.position.z-.5*T.scale.x,2.1*T.scale.x,1.6*T.scale.x,An?.32:.22,0),be(Y.bar,U.visible,U.position.x,U.position.z+.02,4.3*ft,.85*ft,.5),be(Y.sub,U.visible,U.position.x-1.25*ft,U.position.z-1.15*ft,1.75*ft,1.75*ft,.5),be(Y.vac,Z.visible,Z.position.x,Z.position.z,2.15*Z.scale.x,2.15*Z.scale.x,.55),be(Y.bin,Q.group.visible,Q.group.position.x,Q.group.position.z,1.65,1.65,.5),be(Y.pur,j.group.visible,j.group.position.x,j.group.position.z,1.8,1.8,.45),be(Y.box,Re.visible,Re.position.x,0,4.9,1.7,.5),_e.forEach((Ve,$e)=>{let nt=ht(5.1,5.7,z);$e===0?be(Ve,Ze.visible,qt,-.5,30,3.4,.42*nt):be(Ve,!1)}),n.render(s,r),{sz:Ls,seg:at,ex:mt,r:K,p:z}}};return p.forEach(C=>C.redraw(c)),xe}var $r={en:{title:"Jaynics: electronics made under your brand",desc:"Jaynics sources and supplies TVs, tablets, wearables, audio and home appliances under your brand name. OEM and ODM from Taiwan since 2002.",skip:"Skip to the products",menu:"Menu",close:"Close","nav.parts":"TVs","nav.range":"Range","nav.process":"How it works","nav.company":"Company","nav.catalogue":"Catalogue","nav.quote":"Request a quote","hero.h":"Put your name on it.","hero.p":"We get TVs, tablets, wearables, audio and home appliances made for other brands. Type yours and watch it appear.","show.label":"Product highlights","show.pause":"Pause the moving banner","show.play":"Play the moving banner","show.0":"82 inches, 4K, streaming built in.","show.1":"Android on 10.1 inches, in black or white.","show.2":"Calls, sleep and heart rate on your wrist.","show.3":"A soundbar and a subwoofer, no cable between them.","show.4":"140 m\xB3 of clean air an hour.","hero.label":"Your brand name","hero.ph":"Your brand","hero.browse":"Browse {n} products","hero.hint":"Scroll to take the TV apart","parts.h":"Every part is a choice.","parts.p":"It carries your name, so you decide what goes inside.","parts.0.h":"Panel","parts.0.p":"14 sizes from 18.5 to 82 inches, in HD, Full HD or 4K UHD.","parts.1.h":"Backlight","parts.1.p":"LED backlight on every model, rated for 30,000 hours.","parts.2.h":"System","parts.2.p":"Android TV, VIDAA with Netflix and YouTube built in, or a plain TV with no smart system.","parts.3.h":"Tuner and ports","parts.3.p":"DVB-T2, C and S2 with a CI+ slot, plus HDMI and USB. Some models add a DVD player or 12 V power.","parts.4.h":"Sound","parts.4.p":"Two full-range speakers, up to 8 W each.","parts.5.h":"Frame and logo","parts.5.p":"Your logo goes here. The on-screen menu comes in seven languages.","sizes.h":"Fourteen sizes from one supplier.","sizes.p":"{n} TVs to start from. 4K UHD begins at 43 inches.","sizes.a":"See all {n} TVs","sizes.as":"Available as","range.0.h":"Tablets","range.0.p":"7 and 10.1 inch Android tablets with Wi-Fi, some with a 3G or 4G SIM slot.","range.0.a":"See {n} tablets","range.1.h":"Watches and trackers","range.1.p":"Heart rate, sleep and step tracking, with call and message alerts on the wrist.","range.1.a":"See {n} wearables","range.2.h":"Soundbars and speakers","range.2.p":"Soundbars with HDMI ARC or a wireless subwoofer, and small Bluetooth speakers that pair up for stereo.","range.2.a":"See {n} audio products","range.3.h":"Home appliances","range.3.p":"Robot vacuums, air purifiers with HEPA filters, bins that open on their own, and a double-blade mixer.","range.3.a":"See {n} appliances","proc.h":"From first message to your warehouse.","proc.0.h":"Sourcing","proc.0.p":"Tell us what you need and the price you have to hit. We have over 20 years of factory contacts to find it.","proc.1.h":"OEM and ODM","proc.1.p":"Put your brand on one of our models, or have a product made to your specification.","proc.2.h":"Your packaging","proc.2.p":"Our artwork team designs the gift box, carton, manual and warranty card, and gets the manual translated for your market.","proc.3.h":"Production tracking","proc.3.p":"We follow your order from the first material check to the finished goods, so problems show up before shipping.","proc.4.h":"Quality control","proc.4.p":"We can arrange inspections with accredited bodies such as VDE and SGS, whom we have worked with for decades.","proc.5.h":"Shipping","proc.5.p":"Our logistics team arranges delivery and deals with whatever comes up on the way.","co.h":"In this business since 2002.","co.p1":"Jaynics started as a purchasing office for a German customer. The job is still the same: find the right factory, agree the price, and stay with the order until it ships.","co.p2":"Buying from China gets hard when the time zone, the language and the way of working are all different. We sit in the same time zone as the factories, so your questions get asked while they are open.","co.you":"Your time","co.we":"Our time in New Taipei City","cat.h":"The catalogue","cat.search":"Search by size, name or model","cat.all":"All","cat.vidaa":"VIDAA TV","cat.android":"Android TV","cat.led":"LED TV","cat.tablet":"Tablets","cat.watch":"Smart watches","cat.band":"Fitness trackers","cat.speaker":"Audio","cat.home":"Home","cat.tv":"All TVs","cat.wear":"Wearables","cat.count":"{n} products","cat.count1":"1 product","cat.more":"Show all {n}","cat.add":"Add to quote","cat.added":"Added","cat.none":"Nothing matches \u201C{q}\u201D. Try a size such as 55, or ask us to source it.","cat.ask":"Ask us to source it","cat.open":"Specifications","q.h":"Tell us what you need.","q.p":"This writes an email to our sales team. You can check it before you send it.","q.name":"Your name","q.company":"Brand or company","q.mail":"Email","q.country":"Country","q.qty":"Quantity","q.qtyph":"e.g. 500 units","q.items":"Products","q.noitems":"None yet. Add some from the catalogue, or describe what you need below.","q.remove":"Remove {x}","q.cust":"What should carry your brand?","q.c0":"Product logo","q.c1":"Packaging","q.c2":"Manual and translation","q.msg":"Anything else","q.msgph":"Target price, certificates, delivery date","q.send":"Open as email","q.copy":"Copy the text","q.sent":"Your email app should now be open. If it is not, copy the text and send it to sales@jaynics.com.","q.copied":"Copied. Paste it into an email to sales@jaynics.com.","q.nocopy":"Copying is blocked in this browser. Please write to sales@jaynics.com.","q.err":"Please add your name and an email address so we can reply.","ft.phone":"Phone","ft.mail":"Email","ft.addr":"Address","ft.terms":"Terms","ft.disc":"Disclaimer","spec.note":"","nav.places":"Scenes","place.label":"Products in dramatic places","place.see":"See it in 3D","place.92":"Zinc alloy case, IP67 rated.","place.108":"Eighty-two inches of 4K.","place.94":"Fifteen grams on your wrist.","place.132":"Four colours. Two pair up for stereo.","place.93":"Steps, sleep, heart rate, temperature.","place.84":"A speaker with a flame inside.","place.98":"Mountain air, at home.","place.133":"10.1 inches, 485 grams.","place.89":"Steel bracelet, smart inside.","place.83":"Chops, mixes, purees.","place.104":"Forty watts, and no cable to the bass.","place.85":"Cleans for up to two hours, then drives itself home.","one.tablet":"Android tablet","pp.back":"All products","pp.drag":"Drag to turn it","pp.view":"3D view of {x}. Use the arrow keys to turn it.","pp.brand":"Put your brand on it","pp.in":"Zoom in","pp.out":"Zoom out","pp.full":"Full view","pp.exit":"Leave full view","pp.save":"Save","pp.saved":"Saved","pp.cmp":"Compare","pp.cmpd":"In your comparison","pp.copy":"Copy link","pp.copied":"Link copied","pp.print":"Print spec sheet","pp.also":"More in this range","pp.seen":"You looked at","pp.prev":"Back","pp.next":"Forward","pp.colour":"Colour","act.power":"Turn it on|Turn it off","act.flame":"Light the flame|Put it out","act.lid":"Open the lid|Close the lid","act.air":"Start the fan|Stop the fan","act.clean":"Start cleaning|Stop cleaning","act.blend":"Blend|Stop","cmp.h":"Compare","cmp.go":"Compare {n}","cmp.one":"Pick one more to compare","cmp.clear":"Clear the comparison","cmp.diff":"Only what differs","cmp.yes":"Yes","cmp.no":"No","cat.saved":"Saved","cat.nosaved":"Nothing saved yet. Tap the heart on a product to keep it here.","sort.label":"Sort","sort.0":"Our order","sort.1":"Smallest first","sort.2":"Largest first","sort.3":"Name","faq.h":"Common questions","faq.0.q":"Can the products carry our own brand?","faq.0.a":"Yes, that is what we do. Put your brand on one of our models, or have a product made to your specification. Type your name on any product page to see it.","faq.1.q":"Who takes care of the box and the manual?","faq.1.a":"Our artwork team. They design the gift box, carton, manual and warranty card, and get the manual translated for your market.","faq.2.q":"How is quality checked?","faq.2.a":"We follow your order from the first material check to the finished goods, and can arrange inspections with accredited bodies such as VDE and SGS.","faq.3.q":"Which languages does the TV menu speak?","faq.3.a":"German, English, French, Italian, Spanish, Portuguese and Dutch.","faq.4.q":"The product I need is not in the catalogue.","faq.4.a":"Tell us what it is and the price you have to hit. Finding it is part of the job.","faq.5.q":"How do I get a price?","faq.5.a":"Add the products you like to your quote, fill in the short form below, and send it to our sales team.","help.h":"Contact us","help.p":"Write to us or call. We are in New Taipei City, Taiwan.","help.top":"Back to the top"},zh:{title:"Jaynics\uFF1A\u639B\u4E0A\u60A8\u54C1\u724C\u7684\u6D88\u8CBB\u6027\u96FB\u5B50\u7522\u54C1",desc:"Jaynics \u4EE5\u60A8\u7684\u54C1\u724C\u4F9B\u61C9\u96FB\u8996\u3001\u5E73\u677F\u3001\u7A7F\u6234\u88DD\u7F6E\u3001\u97F3\u97FF\u8207\u5BB6\u96FB\u30022002 \u5E74\u8D77\u65BC\u53F0\u7063\u63D0\u4F9B OEM\uFF0FODM \u670D\u52D9\u3002",skip:"\u8DF3\u5230\u7522\u54C1",menu:"\u9078\u55AE",close:"\u95DC\u9589","nav.parts":"\u96FB\u8996","nav.range":"\u7522\u54C1\u7DDA","nav.process":"\u5408\u4F5C\u6D41\u7A0B","nav.company":"\u95DC\u65BC\u6211\u5011","nav.catalogue":"\u7522\u54C1\u578B\u9304","nav.quote":"\u7D22\u53D6\u5831\u50F9","hero.h":"\u639B\u4E0A\u60A8\u7684\u54C1\u724C\u3002","hero.p":"\u96FB\u8996\u3001\u5E73\u677F\u3001\u7A7F\u6234\u88DD\u7F6E\u3001\u97F3\u97FF\u3001\u5BB6\u96FB\uFF0C\u6211\u5011\u70BA\u5404\u5730\u54C1\u724C\u627E\u5DE5\u5EE0\u3001\u505A\u7522\u54C1\u3002\u8F38\u5165\u60A8\u7684\u54C1\u724C\uFF0C\u99AC\u4E0A\u770B\u898B\u6210\u54C1\u7684\u6A23\u5B50\u3002","show.label":"\u7522\u54C1\u7CBE\u9078","show.pause":"\u66AB\u505C\u8F2A\u64AD","show.play":"\u64AD\u653E\u8F2A\u64AD","show.0":"82 \u540B 4K\uFF0C\u5167\u5EFA\u4E32\u6D41\u5F71\u97F3\u3002","show.1":"10.1 \u540B Android \u5E73\u677F\uFF0C\u9ED1\u767D\u5169\u8272\u3002","show.2":"\u4F86\u96FB\u3001\u7761\u7720\u3001\u5FC3\u7387\uFF0C\u62AC\u8155\u5C31\u770B\u5F97\u5230\u3002","show.3":"\u8072\u9738\u52A0\u91CD\u4F4E\u97F3\u5587\u53ED\uFF0C\u4E2D\u9593\u4E0D\u7528\u63A5\u7DDA\u3002","show.4":"\u6BCF\u5C0F\u6642 140 \u7ACB\u65B9\u516C\u5C3A\u7684\u4E7E\u6DE8\u7A7A\u6C23\u3002","hero.label":"\u60A8\u7684\u54C1\u724C\u540D\u7A31","hero.ph":"\u60A8\u7684\u54C1\u724C","hero.browse":"\u700F\u89BD {n} \u6B3E\u7522\u54C1","hero.hint":"\u5F80\u4E0B\u6372\u52D5\uFF0C\u62C6\u958B\u9019\u53F0\u96FB\u8996","parts.h":"\u6BCF\u500B\u96F6\u4EF6\uFF0C\u90FD\u7531\u60A8\u6C7A\u5B9A\u3002","parts.p":"\u639B\u7684\u662F\u60A8\u7684\u540D\u5B57\uFF0C\u88E1\u9762\u7528\u4EC0\u9EBC\u7576\u7136\u7531\u60A8\u9078\u3002","parts.0.h":"\u9762\u677F","parts.0.p":"18.5 \u5230 82 \u540B\u5171 14 \u7A2E\u5C3A\u5BF8\uFF0CHD\u3001Full HD \u6216 4K UHD\u3002","parts.1.h":"\u80CC\u5149","parts.1.p":"\u5168\u7CFB\u5217\u63A1\u7528 LED \u80CC\u5149\uFF0C\u6A19\u793A\u58FD\u547D 30,000 \u5C0F\u6642\u3002","parts.2.h":"\u7CFB\u7D71","parts.2.p":"Android TV\u3001\u5167\u5EFA Netflix \u8207 YouTube \u7684 VIDAA\uFF0C\u6216\u4E0D\u542B\u667A\u6167\u7CFB\u7D71\u7684\u4E00\u822C\u96FB\u8996\u3002","parts.3.h":"\u8ABF\u8AE7\u5668\u8207\u9023\u63A5\u57E0","parts.3.p":"\u652F\u63F4 DVB-T2\u3001C\u3001S2 \u8207 CI+ \u63D2\u69FD\uFF0C\u53E6\u6709 HDMI \u8207 USB\u3002\u90E8\u5206\u6A5F\u578B\u9644 DVD \u64AD\u653E\u5668\u6216 12 V \u4F9B\u96FB\u3002","parts.4.h":"\u8072\u97F3","parts.4.p":"\u5169\u9846\u5168\u97F3\u57DF\u5587\u53ED\uFF0C\u6BCF\u9846\u6700\u9AD8 8 W\u3002","parts.5.h":"\u5916\u6846\u8207\u5546\u6A19","parts.5.p":"\u60A8\u7684\u5546\u6A19\u5C31\u5728\u9019\u88E1\u3002\u87A2\u5E55\u9078\u55AE\u63D0\u4F9B\u4E03\u7A2E\u8A9E\u8A00\u3002","sizes.h":"\u5341\u56DB\u7A2E\u5C3A\u5BF8\uFF0C\u4E00\u5BB6\u4F9B\u61C9\u5546\u3002","sizes.p":"{n} \u6B3E\u96FB\u8996\u53EF\u4F5C\u70BA\u8D77\u9EDE\uFF0C43 \u540B\u8D77\u6709 4K UHD\u3002","sizes.a":"\u67E5\u770B\u5168\u90E8 {n} \u6B3E\u96FB\u8996","sizes.as":"\u53EF\u9078","range.0.h":"\u5E73\u677F\u96FB\u8166","range.0.p":"7 \u540B\u8207 10.1 \u540B Android \u5E73\u677F\uFF0C\u652F\u63F4 Wi-Fi\uFF0C\u90E8\u5206\u6A5F\u578B\u53EF\u63D2 3G \u6216 4G SIM \u5361\u3002","range.0.a":"\u67E5\u770B {n} \u6B3E\u5E73\u677F","range.1.h":"\u667A\u6167\u624B\u9336\u8207\u624B\u74B0","range.1.p":"\u5FC3\u7387\u3001\u7761\u7720\u8207\u6B65\u6578\u8FFD\u8E64\uFF0C\u4F86\u96FB\u548C\u8A0A\u606F\u76F4\u63A5\u5728\u624B\u8155\u4E0A\u63D0\u9192\u3002","range.1.a":"\u67E5\u770B {n} \u6B3E\u7A7F\u6234\u88DD\u7F6E","range.2.h":"\u8072\u9738\u8207\u5587\u53ED","range.2.p":"\u6709 HDMI ARC \u6216\u642D\u914D\u7121\u7DDA\u91CD\u4F4E\u97F3\u7684\u8072\u9738\uFF0C\u4E5F\u6709\u53EF\u5169\u9846\u914D\u5C0D\u6210\u7ACB\u9AD4\u8072\u7684\u5C0F\u578B\u85CD\u7259\u5587\u53ED\u3002","range.2.a":"\u67E5\u770B {n} \u6B3E\u97F3\u97FF","range.3.h":"\u5BB6\u7528\u96FB\u5668","range.3.p":"\u6383\u5730\u6A5F\u5668\u4EBA\u3001HEPA \u6FFE\u7DB2\u7A7A\u6C23\u6E05\u6DE8\u6A5F\u3001\u81EA\u52D5\u611F\u61C9\u5783\u573E\u6876\uFF0C\u4EE5\u53CA\u96D9\u5200\u8ABF\u7406\u6A5F\u3002","range.3.a":"\u67E5\u770B {n} \u6B3E\u5BB6\u96FB","proc.h":"\u5F9E\u7B2C\u4E00\u5C01\u4FE1\uFF0C\u5230\u8CA8\u9032\u60A8\u7684\u5009\u5EAB\u3002","proc.0.h":"\u7522\u54C1\u63A1\u8CFC","proc.0.p":"\u544A\u8A34\u6211\u5011\u60A8\u8981\u4EC0\u9EBC\u3001\u76EE\u6A19\u50F9\u662F\u591A\u5C11\u3002\u6211\u5011\u6709\u4E8C\u5341\u591A\u5E74\u7684\u5DE5\u5EE0\u4EBA\u8108\uFF0C\u5E6B\u60A8\u627E\u5230\u3002","proc.1.h":"OEM \u8207 ODM","proc.1.p":"\u53EF\u5728\u73FE\u6709\u6A5F\u578B\u4E0A\u639B\u60A8\u7684\u54C1\u724C\uFF0C\u4E5F\u53EF\u4F9D\u60A8\u7684\u898F\u683C\u751F\u7522\u3002","proc.2.h":"\u5BA2\u88FD\u5305\u88DD","proc.2.p":"\u7F8E\u7DE8\u5718\u968A\u8CA0\u8CAC\u5F69\u76D2\u3001\u5916\u7BB1\u3001\u8AAA\u660E\u66F8\u8207\u4FDD\u56FA\u5361\u8A2D\u8A08\uFF0C\u4E26\u4F9D\u60A8\u7684\u5E02\u5834\u7FFB\u8B6F\u8AAA\u660E\u66F8\u3002","proc.3.h":"\u751F\u7522\u8FFD\u8E64","proc.3.p":"\u5F9E\u9032\u6599\u6AA2\u9A57\u4E00\u8DEF\u8DDF\u5230\u6210\u54C1\uFF0C\u554F\u984C\u5728\u51FA\u8CA8\u524D\u5C31\u6703\u88AB\u767C\u73FE\u3002","proc.4.h":"\u54C1\u8CEA\u7BA1\u63A7","proc.4.p":"\u53EF\u5B89\u6392 VDE\u3001SGS \u7B49\u8A8D\u8B49\u6A5F\u69CB\u9A57\u8CA8\uFF0C\u6211\u5011\u8207\u9019\u4E9B\u6A5F\u69CB\u5408\u4F5C\u5DF2\u6709\u6578\u5341\u5E74\u3002","proc.5.h":"\u7269\u6D41\u5B89\u6392","proc.5.p":"\u7269\u6D41\u5718\u968A\u5B89\u6392\u904B\u9001\uFF0C\u9014\u4E2D\u6709\u7A81\u767C\u72C0\u6CC1\u4E5F\u7531\u6211\u5011\u8655\u7406\u3002","co.h":"2002 \u5E74\u8D77\uFF0C\u5C08\u6CE8\u505A\u9019\u4EF6\u4E8B\u3002","co.p1":"Jaynics \u6700\u65E9\u662F\u4E00\u5BB6\u5FB7\u570B\u5BA2\u6236\u7684\u63A1\u8CFC\u4E2D\u5FC3\u3002\u4E8C\u5341\u591A\u5E74\u4F86\u5DE5\u4F5C\u6C92\u6709\u8B8A\uFF1A\u627E\u5C0D\u5DE5\u5EE0\u3001\u8AC7\u597D\u50F9\u683C\uFF0C\u4E00\u8DEF\u8DDF\u5230\u51FA\u8CA8\u3002","co.p2":"\u6642\u5340\u3001\u8A9E\u8A00\u548C\u505A\u4E8B\u65B9\u5F0F\u90FD\u4E0D\u540C\u6642\uFF0C\u5411\u4E2D\u570B\u63A1\u8CFC\u4E26\u4E0D\u5BB9\u6613\u3002\u6211\u5011\u548C\u5DE5\u5EE0\u5728\u540C\u4E00\u500B\u6642\u5340\uFF0C\u60A8\u7684\u554F\u984C\u80FD\u5728\u5DE5\u5EE0\u4E0A\u73ED\u6642\u9593\u5C31\u554F\u6E05\u695A\u3002","co.you":"\u60A8\u7684\u6642\u9593","co.we":"\u6211\u5011\u7684\u6642\u9593\uFF08\u65B0\u5317\u5E02\uFF09","cat.h":"\u7522\u54C1\u578B\u9304","cat.search":"\u641C\u5C0B\u5C3A\u5BF8\u3001\u540D\u7A31\u6216\u578B\u865F","cat.all":"\u5168\u90E8","cat.vidaa":"VIDAA \u96FB\u8996","cat.android":"Android \u96FB\u8996","cat.led":"LED \u96FB\u8996","cat.tablet":"\u5E73\u677F","cat.watch":"\u667A\u6167\u624B\u9336","cat.band":"\u904B\u52D5\u624B\u74B0","cat.speaker":"\u97F3\u97FF","cat.home":"\u5BB6\u96FB","cat.tv":"\u6240\u6709\u96FB\u8996","cat.wear":"\u7A7F\u6234\u88DD\u7F6E","cat.count":"{n} \u6B3E\u7522\u54C1","cat.count1":"1 \u6B3E\u7522\u54C1","cat.more":"\u986F\u793A\u5168\u90E8 {n} \u6B3E","cat.add":"\u52A0\u5165\u8A62\u50F9","cat.added":"\u5DF2\u52A0\u5165","cat.none":"\u627E\u4E0D\u5230\u300C{q}\u300D\u3002\u53EF\u4EE5\u8A66\u8A66\u5C3A\u5BF8\uFF0C\u4F8B\u5982 55\uFF0C\u6216\u76F4\u63A5\u8ACB\u6211\u5011\u5E6B\u60A8\u627E\u3002","cat.ask":"\u8ACB\u6211\u5011\u5E6B\u60A8\u627E","cat.open":"\u898F\u683C","q.h":"\u544A\u8A34\u6211\u5011\u60A8\u7684\u9700\u6C42\u3002","q.p":"\u7CFB\u7D71\u6703\u5E6B\u60A8\u5BEB\u597D\u4E00\u5C01\u7D66\u696D\u52D9\u5718\u968A\u7684\u4FE1\uFF0C\u5BC4\u51FA\u524D\u53EF\u4EE5\u518D\u78BA\u8A8D\u3002","q.name":"\u60A8\u7684\u59D3\u540D","q.company":"\u54C1\u724C\u6216\u516C\u53F8","q.mail":"\u96FB\u5B50\u90F5\u4EF6","q.country":"\u570B\u5BB6","q.qty":"\u6578\u91CF","q.qtyph":"\u4F8B\u5982 500 \u53F0","q.items":"\u7522\u54C1","q.noitems":"\u9084\u6C92\u6709\u9078\u64C7\u3002\u53EF\u5F9E\u578B\u9304\u52A0\u5165\uFF0C\u6216\u5728\u4E0B\u65B9\u63CF\u8FF0\u9700\u6C42\u3002","q.remove":"\u79FB\u9664 {x}","q.cust":"\u54EA\u4E9B\u5730\u65B9\u8981\u653E\u60A8\u7684\u54C1\u724C\uFF1F","q.c0":"\u7522\u54C1\u5546\u6A19","q.c1":"\u5305\u88DD","q.c2":"\u8AAA\u660E\u66F8\u8207\u7FFB\u8B6F","q.msg":"\u5176\u4ED6\u9700\u6C42","q.msgph":"\u76EE\u6A19\u50F9\u3001\u8A8D\u8B49\u3001\u4EA4\u671F","q.send":"\u7528\u96FB\u5B50\u90F5\u4EF6\u958B\u555F","q.copy":"\u8907\u88FD\u6587\u5B57","q.sent":"\u90F5\u4EF6\u7A0B\u5F0F\u61C9\u8A72\u5DF2\u7D93\u958B\u555F\u3002\u5982\u679C\u6C92\u6709\uFF0C\u8ACB\u8907\u88FD\u6587\u5B57\u4E26\u5BC4\u5230 sales@jaynics.com\u3002","q.copied":"\u5DF2\u8907\u88FD\uFF0C\u8ACB\u8CBC\u5230\u90F5\u4EF6\u4E26\u5BC4\u5230 sales@jaynics.com\u3002","q.nocopy":"\u6B64\u700F\u89BD\u5668\u7121\u6CD5\u8907\u88FD\uFF0C\u8ACB\u76F4\u63A5\u4F86\u4FE1 sales@jaynics.com\u3002","q.err":"\u8ACB\u586B\u5BEB\u59D3\u540D\u8207\u96FB\u5B50\u90F5\u4EF6\uFF0C\u6211\u5011\u624D\u80FD\u56DE\u8986\u60A8\u3002","ft.phone":"\u96FB\u8A71","ft.mail":"\u96FB\u5B50\u90F5\u4EF6","ft.addr":"\u5730\u5740","ft.terms":"\u4F7F\u7528\u689D\u6B3E","ft.disc":"\u514D\u8CAC\u8072\u660E","spec.note":"\u8A73\u7D30\u898F\u683C\u4EE5\u82F1\u6587\u63D0\u4F9B\u3002","nav.places":"\u60C5\u5883","place.label":"\u7522\u54C1\u60C5\u5883\u5716","place.see":"\u7528 3D \u770B\u770B","place.92":"\u92C5\u5408\u91D1\u9336\u6BBC\uFF0CIP67 \u9632\u8B77\u3002","place.108":"82 \u540B\u7684 4K \u756B\u9762\u3002","place.94":"\u624B\u8155\u4E0A\u53EA\u591A\u4E86 15 \u516C\u514B\u3002","place.132":"\u56DB\u7A2E\u984F\u8272\uFF0C\u5169\u9846\u5C31\u662F\u7ACB\u9AD4\u8072\u3002","place.93":"\u6B65\u6578\u3001\u7761\u7720\u3001\u5FC3\u7387\u3001\u9AD4\u6EAB\u3002","place.84":"\u6703\u653E\u97F3\u6A02\u7684\u706B\u7130\u71C8\u3002","place.98":"\u628A\u5C71\u4E0A\u7684\u7A7A\u6C23\u5E36\u56DE\u5BB6\u3002","place.133":"10.1 \u540B\uFF0C485 \u516C\u514B\u3002","place.89":"\u92FC\u9336\u5E36\uFF0C\u88E1\u9762\u5F88\u8070\u660E\u3002","place.83":"\u5207\u788E\u3001\u652A\u62CC\u3001\u6253\u6210\u6CE5\u3002","place.104":"40 \u74E6\uFF0C\u91CD\u4F4E\u97F3\u4E0D\u7528\u63A5\u7DDA\u3002","place.85":"\u6700\u9577\u6383\u5169\u5C0F\u6642\uFF0C\u6383\u5B8C\u81EA\u5DF1\u56DE\u5BB6\u3002","one.tablet":"Android \u5E73\u677F","pp.back":"\u6240\u6709\u7522\u54C1","pp.drag":"\u62D6\u66F3\u5373\u53EF\u65CB\u8F49","pp.view":"{x} \u7684 3D \u6A21\u578B\uFF0C\u53EF\u7528\u65B9\u5411\u9375\u65CB\u8F49\u3002","pp.brand":"\u653E\u4E0A\u60A8\u7684\u54C1\u724C","pp.in":"\u653E\u5927","pp.out":"\u7E2E\u5C0F","pp.full":"\u5168\u87A2\u5E55\u6AA2\u8996","pp.exit":"\u96E2\u958B\u5168\u87A2\u5E55","pp.save":"\u6536\u85CF","pp.saved":"\u5DF2\u6536\u85CF","pp.cmp":"\u6BD4\u8F03","pp.cmpd":"\u5DF2\u52A0\u5165\u6BD4\u8F03","pp.copy":"\u8907\u88FD\u9023\u7D50","pp.copied":"\u5DF2\u8907\u88FD\u9023\u7D50","pp.print":"\u5217\u5370\u898F\u683C\u8868","pp.also":"\u540C\u7CFB\u5217\u7522\u54C1","pp.seen":"\u6700\u8FD1\u770B\u904E","pp.prev":"\u4E0A\u4E00\u9801","pp.next":"\u4E0B\u4E00\u9801","pp.colour":"\u984F\u8272","act.power":"\u958B\u6A5F|\u95DC\u6A5F","act.flame":"\u9EDE\u4EAE\u706B\u7130|\u7184\u6EC5\u706B\u7130","act.lid":"\u6253\u958B\u84CB\u5B50|\u95DC\u4E0A\u84CB\u5B50","act.air":"\u555F\u52D5\u98A8\u6247|\u505C\u6B62\u98A8\u6247","act.clean":"\u958B\u59CB\u6E05\u6383|\u505C\u6B62\u6E05\u6383","act.blend":"\u958B\u59CB\u652A\u62CC|\u505C\u6B62","cmp.h":"\u7522\u54C1\u6BD4\u8F03","cmp.go":"\u6BD4\u8F03 {n} \u6B3E","cmp.one":"\u518D\u9078\u4E00\u6B3E\u5C31\u80FD\u6BD4\u8F03","cmp.clear":"\u6E05\u9664\u6BD4\u8F03","cmp.diff":"\u53EA\u770B\u4E0D\u540C\u4E4B\u8655","cmp.yes":"\u6709","cmp.no":"\u7121","cat.saved":"\u6536\u85CF","cat.nosaved":"\u9084\u6C92\u6709\u6536\u85CF\u3002\u9EDE\u7522\u54C1\u4E0A\u7684\u611B\u5FC3\uFF0C\u5C31\u6703\u7559\u5728\u9019\u88E1\u3002","sort.label":"\u6392\u5E8F","sort.0":"\u9810\u8A2D","sort.1":"\u5C3A\u5BF8\u7531\u5C0F\u5230\u5927","sort.2":"\u5C3A\u5BF8\u7531\u5927\u5230\u5C0F","sort.3":"\u540D\u7A31","faq.h":"\u5E38\u898B\u554F\u984C","faq.0.q":"\u7522\u54C1\u53EF\u4EE5\u639B\u6211\u5011\u81EA\u5DF1\u7684\u54C1\u724C\u55CE\uFF1F","faq.0.a":"\u53EF\u4EE5\uFF0C\u9019\u6B63\u662F\u6211\u5011\u7684\u5DE5\u4F5C\u3002\u60A8\u53EF\u4EE5\u5728\u73FE\u6709\u6A5F\u578B\u4E0A\u639B\u81EA\u5DF1\u7684\u54C1\u724C\uFF0C\u4E5F\u53EF\u4EE5\u7167\u60A8\u7684\u898F\u683C\u958B\u767C\u3002\u5728\u4EFB\u4F55\u7522\u54C1\u9801\u8F38\u5165\u540D\u7A31\uFF0C\u5C31\u80FD\u770B\u5230\u6A23\u5B50\u3002","faq.1.q":"\u5305\u88DD\u548C\u8AAA\u660E\u66F8\u7531\u8AB0\u8655\u7406\uFF1F","faq.1.a":"\u7531\u6211\u5011\u7684\u7F8E\u7DE8\u5718\u968A\u8CA0\u8CAC\uFF1A\u5F69\u76D2\u3001\u5916\u7BB1\u3001\u8AAA\u660E\u66F8\u8207\u4FDD\u56FA\u5361\u90FD\u80FD\u8A2D\u8A08\uFF0C\u8AAA\u660E\u66F8\u4E5F\u6703\u7FFB\u8B6F\u6210\u7576\u5730\u8A9E\u8A00\u3002","faq.2.q":"\u54C1\u8CEA\u600E\u9EBC\u628A\u95DC\uFF1F","faq.2.a":"\u5F9E\u7B2C\u4E00\u6B21\u7269\u6599\u6AA2\u67E5\u5230\u6210\u54C1\uFF0C\u6211\u5011\u5168\u7A0B\u8DDF\u55AE\uFF0C\u4E5F\u80FD\u5B89\u6392 VDE\u3001SGS \u7B49\u8A8D\u8B49\u6A5F\u69CB\u9A57\u8CA8\u3002","faq.3.q":"\u96FB\u8996\u9078\u55AE\u6709\u54EA\u4E9B\u8A9E\u8A00\uFF1F","faq.3.a":"\u5FB7\u6587\u3001\u82F1\u6587\u3001\u6CD5\u6587\u3001\u7FA9\u5927\u5229\u6587\u3001\u897F\u73ED\u7259\u6587\u3001\u8461\u8404\u7259\u6587\u8207\u8377\u862D\u6587\u3002","faq.4.q":"\u578B\u9304\u88E1\u6C92\u6709\u6211\u8981\u7684\u7522\u54C1\u600E\u9EBC\u8FA6\uFF1F","faq.4.a":"\u544A\u8A34\u6211\u5011\u60A8\u8981\u4EC0\u9EBC\u3001\u76EE\u6A19\u50F9\u591A\u5C11\uFF0C\u5E6B\u60A8\u627E\u5230\u5C31\u662F\u6211\u5011\u7684\u5DE5\u4F5C\u3002","faq.5.q":"\u600E\u9EBC\u53D6\u5F97\u5831\u50F9\uFF1F","faq.5.a":"\u628A\u559C\u6B61\u7684\u7522\u54C1\u52A0\u5165\u8A62\u50F9\u55AE\uFF0C\u586B\u597D\u4E0B\u65B9\u7C21\u77ED\u7684\u8868\u55AE\uFF0C\u5BC4\u7D66\u6211\u5011\u7684\u696D\u52D9\u5718\u968A\u5373\u53EF\u3002","help.h":"\u806F\u7D61\u6211\u5011","help.p":"\u6B61\u8FCE\u4F86\u4FE1\u6216\u4F86\u96FB\u3002\u6211\u5011\u5728\u53F0\u7063\u65B0\u5317\u5E02\u3002","help.top":"\u56DE\u5230\u6700\u4E0A\u9762"},de:{title:"Jaynics: Elektronik unter Ihrer Marke",desc:"Jaynics liefert Fernseher, Tablets, Wearables, Audio und Haushaltsger\xE4te unter Ihrer Marke. OEM und ODM aus Taiwan seit 2002.",skip:"Zu den Produkten springen",menu:"Men\xFC",close:"Schlie\xDFen","nav.parts":"Fernseher","nav.range":"Sortiment","nav.process":"Ablauf","nav.company":"Unternehmen","nav.catalogue":"Katalog","nav.quote":"Angebot anfragen","hero.h":"Mit Ihrem Namen drauf.","hero.p":"Wir lassen Fernseher, Tablets, Wearables, Audio und Haushaltsger\xE4te f\xFCr andere Marken fertigen. Geben Sie Ihre ein und sehen Sie, wie es aussieht.","show.label":"Produkt-Highlights","show.pause":"Laufendes Banner anhalten","show.play":"Laufendes Banner starten","show.0":"82 Zoll, 4K, Streaming eingebaut.","show.1":"Android auf 10,1 Zoll, in Schwarz oder Wei\xDF.","show.2":"Anrufe, Schlaf und Puls am Handgelenk.","show.3":"Soundbar und Subwoofer, ohne Kabel dazwischen.","show.4":"140 m\xB3 saubere Luft pro Stunde.","hero.label":"Ihr Markenname","hero.ph":"Ihre Marke","hero.browse":"{n} Produkte ansehen","hero.hint":"Scrollen, um den Fernseher zu zerlegen","parts.h":"Jedes Teil ist Ihre Wahl.","parts.p":"Ihr Name steht drauf. Also entscheiden Sie, was drinsteckt.","parts.0.h":"Panel","parts.0.p":"14 Gr\xF6\xDFen von 18,5 bis 82 Zoll, in HD, Full HD oder 4K UHD.","parts.1.h":"Hintergrundbeleuchtung","parts.1.p":"LED bei allen Modellen, ausgelegt auf 30.000 Stunden.","parts.2.h":"System","parts.2.p":"Android TV, VIDAA mit Netflix und YouTube oder ein einfacher Fernseher ohne Smart-System.","parts.3.h":"Tuner und Anschl\xFCsse","parts.3.p":"DVB-T2, C und S2 mit CI+-Schacht, dazu HDMI und USB. Einige Modelle mit DVD-Player oder 12-V-Betrieb.","parts.4.h":"Ton","parts.4.p":"Zwei Breitbandlautsprecher mit bis zu je 8 W.","parts.5.h":"Rahmen und Logo","parts.5.p":"Hier sitzt Ihr Logo. Das Bildschirmmen\xFC gibt es in sieben Sprachen.","sizes.h":"Vierzehn Gr\xF6\xDFen von einem Lieferanten.","sizes.p":"{n} Fernseher als Ausgangspunkt. 4K UHD gibt es ab 43 Zoll.","sizes.a":"Alle {n} Fernseher ansehen","sizes.as":"Erh\xE4ltlich als","range.0.h":"Tablets","range.0.p":"Android-Tablets mit 7 und 10,1 Zoll und WLAN, teils mit 3G- oder 4G-SIM-Schacht.","range.0.a":"{n} Tablets ansehen","range.1.h":"Uhren und Tracker","range.1.p":"Puls, Schlaf und Schritte, dazu Anrufe und Nachrichten direkt am Handgelenk.","range.1.a":"{n} Wearables ansehen","range.2.h":"Soundbars und Lautsprecher","range.2.p":"Soundbars mit HDMI ARC oder kabellosem Subwoofer und kleine Bluetooth-Lautsprecher, die sich zum Stereopaar koppeln lassen.","range.2.a":"{n} Audioprodukte ansehen","range.3.h":"Haushaltsger\xE4te","range.3.p":"Saugroboter, Luftreiniger mit HEPA-Filter, Abfalleimer mit Sensor und ein Mixer mit Doppelklinge.","range.3.a":"{n} Ger\xE4te ansehen","proc.h":"Von der ersten Nachricht bis in Ihr Lager.","proc.0.h":"Beschaffung","proc.0.p":"Sagen Sie uns, was Sie brauchen und welchen Preis Sie erreichen m\xFCssen. Wir finden es, mit \xFCber 20 Jahren Fabrikkontakten.","proc.1.h":"OEM und ODM","proc.1.p":"Ihre Marke auf einem unserer Modelle oder ein Produkt nach Ihrer Spezifikation.","proc.2.h":"Ihre Verpackung","proc.2.p":"Unser Grafikteam gestaltet Geschenkbox, Karton, Anleitung und Garantiekarte und l\xE4sst die Anleitung f\xFCr Ihren Markt \xFCbersetzen.","proc.3.h":"Produktionsverfolgung","proc.3.p":"Wir begleiten Ihren Auftrag von der Wareneingangspr\xFCfung bis zum fertigen Produkt. So fallen Probleme vor dem Versand auf.","proc.4.h":"Qualit\xE4tskontrolle","proc.4.p":"Auf Wunsch organisieren wir Pr\xFCfungen durch akkreditierte Stellen wie VDE und SGS, mit denen wir seit Jahrzehnten arbeiten.","proc.5.h":"Versand","proc.5.p":"Unser Logistikteam organisiert die Lieferung und k\xFCmmert sich, wenn unterwegs etwas dazwischenkommt.","co.h":"Seit 2002 im Gesch\xE4ft.","co.p1":"Jaynics begann als Einkaufsb\xFCro f\xFCr einen deutschen Kunden. Die Aufgabe ist geblieben: die richtige Fabrik finden, den Preis verhandeln und den Auftrag bis zum Versand begleiten.","co.p2":"Einkaufen in China wird schwierig, wenn Zeitzone, Sprache und Arbeitsweise anders sind. Wir arbeiten in derselben Zeitzone wie die Fabriken und kl\xE4ren Ihre Fragen, solange dort jemand da ist.","co.you":"Ihre Uhrzeit","co.we":"Unsere Uhrzeit in Neu-Taipeh","cat.h":"Der Katalog","cat.search":"Gr\xF6\xDFe, Name oder Modell suchen","cat.all":"Alle","cat.vidaa":"VIDAA-TV","cat.android":"Android-TV","cat.led":"LED-TV","cat.tablet":"Tablets","cat.watch":"Smartwatches","cat.band":"Fitnesstracker","cat.speaker":"Audio","cat.home":"Haushalt","cat.tv":"Alle Fernseher","cat.wear":"Wearables","cat.count":"{n} Produkte","cat.count1":"1 Produkt","cat.more":"Alle {n} anzeigen","cat.add":"Zur Anfrage","cat.added":"Hinzugef\xFCgt","cat.none":"Keine Treffer f\xFCr \u201E{q}\u201C. Versuchen Sie eine Gr\xF6\xDFe wie 55 oder lassen Sie uns danach suchen.","cat.ask":"Suche beauftragen","cat.open":"Technische Daten","q.h":"Sagen Sie uns, was Sie brauchen.","q.p":"Hier entsteht eine E-Mail an unser Verkaufsteam. Sie k\xF6nnen sie vor dem Senden pr\xFCfen.","q.name":"Ihr Name","q.company":"Marke oder Firma","q.mail":"E-Mail","q.country":"Land","q.qty":"Menge","q.qtyph":"z. B. 500 St\xFCck","q.items":"Produkte","q.noitems":"Noch keine. F\xFCgen Sie welche aus dem Katalog hinzu oder beschreiben Sie unten Ihren Bedarf.","q.remove":"{x} entfernen","q.cust":"Was soll Ihre Marke tragen?","q.c0":"Logo am Produkt","q.c1":"Verpackung","q.c2":"Anleitung und \xDCbersetzung","q.msg":"Weitere Angaben","q.msgph":"Zielpreis, Zertifikate, Liefertermin","q.send":"Als E-Mail \xF6ffnen","q.copy":"Text kopieren","q.sent":"Ihr E-Mail-Programm sollte jetzt ge\xF6ffnet sein. Falls nicht, kopieren Sie den Text und senden Sie ihn an sales@jaynics.com.","q.copied":"Kopiert. F\xFCgen Sie den Text in eine E-Mail an sales@jaynics.com ein.","q.nocopy":"Kopieren ist in diesem Browser gesperrt. Bitte schreiben Sie an sales@jaynics.com.","q.err":"Bitte geben Sie Ihren Namen und eine E-Mail-Adresse an, damit wir antworten k\xF6nnen.","ft.phone":"Telefon","ft.mail":"E-Mail","ft.addr":"Adresse","ft.terms":"Nutzungsbedingungen","ft.disc":"Haftungsausschluss","spec.note":"Technische Daten auf Englisch.","nav.places":"Szenen","place.label":"Produkte in Szene gesetzt","place.see":"In 3D ansehen","place.92":"Geh\xE4use aus Zinklegierung, Schutzart IP67.","place.108":"82 Zoll in 4K.","place.94":"15 Gramm am Handgelenk.","place.132":"Vier Farben. Zwei davon ergeben Stereo.","place.93":"Schritte, Schlaf, Puls, Temperatur.","place.84":"Ein Lautsprecher mit Flamme.","place.98":"Bergluft f\xFCr zu Hause.","place.133":"10,1 Zoll, 485 Gramm.","place.89":"Stahlband, innen smart.","place.83":"Hackt, mixt, p\xFCriert.","place.104":"40 Watt, und kein Kabel zum Bass.","place.85":"Saugt bis zu zwei Stunden und f\xE4hrt dann selbst heim.","one.tablet":"Android-Tablet","pp.back":"Alle Produkte","pp.drag":"Zum Drehen ziehen","pp.view":"3D-Ansicht von {x}. Mit den Pfeiltasten drehen.","pp.brand":"Mit Ihrer Marke ansehen","pp.in":"Vergr\xF6\xDFern","pp.out":"Verkleinern","pp.full":"Vollansicht","pp.exit":"Vollansicht verlassen","pp.save":"Merken","pp.saved":"Gemerkt","pp.cmp":"Vergleichen","pp.cmpd":"Im Vergleich","pp.copy":"Link kopieren","pp.copied":"Link kopiert","pp.print":"Datenblatt drucken","pp.also":"Mehr aus dieser Reihe","pp.seen":"Zuletzt angesehen","pp.prev":"Zur\xFCck","pp.next":"Weiter","pp.colour":"Farbe","act.power":"Einschalten|Ausschalten","act.flame":"Flamme an|Flamme aus","act.lid":"Deckel \xF6ffnen|Deckel schlie\xDFen","act.air":"L\xFCfter an|L\xFCfter aus","act.clean":"Reinigung starten|Anhalten","act.blend":"Mixen|Stopp","cmp.h":"Vergleich","cmp.go":"{n} vergleichen","cmp.one":"Noch ein Produkt ausw\xE4hlen","cmp.clear":"Vergleich leeren","cmp.diff":"Nur Unterschiede","cmp.yes":"Ja","cmp.no":"Nein","cat.saved":"Gemerkt","cat.nosaved":"Noch nichts gemerkt. Tippen Sie auf das Herz an einem Produkt.","sort.label":"Sortieren","sort.0":"Unsere Reihenfolge","sort.1":"Kleinste zuerst","sort.2":"Gr\xF6\xDFte zuerst","sort.3":"Name","faq.h":"H\xE4ufige Fragen","faq.0.q":"K\xF6nnen die Produkte unsere Marke tragen?","faq.0.a":"Ja, genau das machen wir. Ihre Marke kommt auf eines unserer Modelle, oder wir lassen ein Produkt nach Ihren Vorgaben fertigen. Geben Sie auf einer Produktseite Ihren Namen ein, dann sehen Sie es.","faq.1.q":"Wer k\xFCmmert sich um Karton und Anleitung?","faq.1.a":"Unser Grafikteam. Es gestaltet Geschenkkarton, Umkarton, Anleitung und Garantiekarte und l\xE4sst die Anleitung f\xFCr Ihren Markt \xFCbersetzen.","faq.2.q":"Wie wird die Qualit\xE4t gepr\xFCft?","faq.2.a":"Wir begleiten Ihren Auftrag von der ersten Materialpr\xFCfung bis zur fertigen Ware und k\xF6nnen Pr\xFCfungen durch akkreditierte Stellen wie VDE und SGS veranlassen.","faq.3.q":"Welche Sprachen hat das TV-Men\xFC?","faq.3.a":"Deutsch, Englisch, Franz\xF6sisch, Italienisch, Spanisch, Portugiesisch und Niederl\xE4ndisch.","faq.4.q":"Mein Produkt steht nicht im Katalog.","faq.4.a":"Sagen Sie uns, was Sie brauchen und welchen Preis Sie erreichen m\xFCssen. Das Finden geh\xF6rt zu unserer Arbeit.","faq.5.q":"Wie bekomme ich einen Preis?","faq.5.a":"F\xFCgen Sie passende Produkte zur Anfrage hinzu, f\xFCllen Sie das kurze Formular unten aus und schicken Sie es an unser Verkaufsteam.","help.h":"Kontakt","help.p":"Schreiben Sie uns oder rufen Sie an. Wir sitzen in New Taipei City, Taiwan.","help.top":"Nach oben"}},Rp={Features:["\u7522\u54C1\u7279\u8272","Merkmale"],Specifications:["\u898F\u683C","Technische Daten"],Specification:["\u898F\u683C","Technische Daten"],"Features & specification":["\u7279\u8272\u8207\u898F\u683C","Merkmale und Daten"],Accessories:["\u914D\u4EF6","Zubeh\xF6r"],Display:["\u986F\u793A","Display"],"Atv system":["\u985E\u6BD4\u96FB\u8996","Analog-TV"],"Dtv system":["\u6578\u4F4D\u96FB\u8996","Digital-TV"],"Video input":["\u5F71\u50CF\u8F38\u5165","Videoeingang"],"Audio output":["\u97F3\u8A0A\u8F38\u51FA","Audioausgang"],"Smart tv":["\u667A\u6167\u96FB\u8996","Smart-TV"],Others:["\u5176\u4ED6","Sonstiges"],"Supported discs":["\u652F\u63F4\u5149\u789F","Unterst\xFCtzte Discs"],"The air is cleaned in four steps:":["\u56DB\u6B65\u9A5F\u6DE8\u5316\u7A7A\u6C23","So wird die Luft gereinigt"],Resolution:["\u89E3\u6790\u5EA6","Aufl\xF6sung"],"Contrast Ratio":["\u5C0D\u6BD4\u5EA6","Kontrast"],Luminance:["\u4EAE\u5EA6","Helligkeit"],"View Angle":["\u53EF\u8996\u89D2\u5EA6","Blickwinkel"],"Response Time":["\u53CD\u61C9\u6642\u9593","Reaktionszeit"],"Life Time":["\u58FD\u547D","Lebensdauer"],"Video System":["\u5F71\u50CF\u7CFB\u7D71","Videosystem"],"Sound System":["\u97F3\u8A0A\u7CFB\u7D71","Tonsystem"],"Basic Function":["\u57FA\u672C\u529F\u80FD","Grundfunktionen"],"AV Color System":["AV \u5F69\u8272\u7CFB\u7D71","AV-Farbsystem"],"HD-Input Format":["HD \u8F38\u5165\u683C\u5F0F","HD-Eingangsformate"],"Output Power":["\u8F38\u51FA\u529F\u7387","Ausgangsleistung"],"Speaker Unit":["\u5587\u53ED\u55AE\u9AD4","Lautsprecher"],Processor:["\u8655\u7406\u5668","Prozessor"],CPU:["\u8655\u7406\u5668","Prozessor"],RAM:["\u8A18\u61B6\u9AD4","Arbeitsspeicher"],"NAND Flash":["\u5132\u5B58\u7A7A\u9593","Speicher"],"Internal Memory":["\u5132\u5B58\u7A7A\u9593","Speicher"],"Internet Connection":["\u7DB2\u8DEF\u9023\u7DDA","Internetverbindung"],Connector:["\u9023\u63A5\u57E0","Anschl\xFCsse"],"OSD Languages":["\u9078\u55AE\u8A9E\u8A00","Men\xFCsprachen"],"Power Source":["\u96FB\u6E90","Stromversorgung"],"Power Supply":["\u96FB\u6E90","Stromversorgung"],"Power Saving":["\u5F85\u6A5F\u8017\u96FB","Standby-Verbrauch"],Dimension:["\u5C3A\u5BF8","Abmessungen"],Dimensions:["\u5C3A\u5BF8","Abmessungen"],"Dimension (mm)":["\u5C3A\u5BF8 (mm)","Abmessungen (mm)"],Weight:["\u91CD\u91CF","Gewicht"],Material:["\u6750\u8CEA","Material"],Battery:["\u96FB\u6C60","Akku"],Charging:["\u5145\u96FB\u65B9\u5F0F","Laden"],Waterproof:["\u9632\u6C34\u7B49\u7D1A","Schutzart"],"Operating System":["\u4F5C\u696D\u7CFB\u7D71","Betriebssystem"],"Display Size":["\u87A2\u5E55\u5C3A\u5BF8","Displaygr\xF6\xDFe"],"Display Type":["\u87A2\u5E55\u985E\u578B","Displaytyp"],"Display Resolution":["\u87A2\u5E55\u89E3\u6790\u5EA6","Displayaufl\xF6sung"],Camera:["\u76F8\u6A5F","Kamera"],Connectivity:["\u9023\u7DDA","Konnektivit\xE4t"],Adaptor:["\u8B8A\u58D3\u5668","Netzteil"],Connection:["\u9023\u63A5\u65B9\u5F0F","Anschluss"],"Free APP":["\u642D\u914D App","Kostenlose App"],"Heart rate chip":["\u5FC3\u7387\u6676\u7247","Pulssensor"],"Frequency Range":["\u983B\u7387\u7BC4\u570D","Frequenzbereich"],"Frequency Response":["\u983B\u7387\u97FF\u61C9","Frequenzgang"],"Signal to Noise Ratio":["\u8A0A\u566A\u6BD4","Signal-Rausch-Abstand"],"External Expansion":["\u64F4\u5145","Erweiterung"],"Built-in microphone":["\u5167\u5EFA\u9EA5\u514B\u98A8","Mikrofon"],"Built-in speaker":["\u5167\u5EFA\u5587\u53ED","Lautsprecher"],Output:["\u8F38\u51FA","Ausgang"],Housing:["\u5916\u6BBC","Geh\xE4use"]},Kr=(i,e)=>e==="en"||!Rp[i]?i.replace("Atv","ATV").replace("Dtv","DTV").replace("Smart tv","Smart TV"):Rp[i][e==="zh"?0:1];var On=[{id:108,name:'82" VIDAA 4K UHD TV',desc:"81.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / VIDAA, built-in Netflix, Disney+, YouTube, Prime Video, etc.",cat:"vidaa",size:82,n:1,secs:[["Display",[["Display","207 cm / 82-Inch (81.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL"]]],["Dtv system",[["Video System","MPEG-2, MPEG-4, H.265.Main@L5.1-4096*2160@75fps"],["Sound System","MPEG-1 layer 1/2,MPEG-2 layer 2/AC3/EAC3"],["Basic Function","EPG, Subtitle, LCN, TELETEXT"]]],["Video input",[["AV Color System","PAL, NTSC"],["HD-Input Format","480i, 480p, 720p, 1080i, 1080p, 2160P"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9602, ARM CA53*4-core"],["RAM","1.5 GB"],["NAND Flash","4 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n/ac, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Optical, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1833 (W) x 379 (D) x 1124 (H) (with Stand), 1833 (W) x 77 (D) x 1064 (H) (without Stand)"],["Weight","Approx. 41.1 kg (with Stand), Approx. 39.9 kg (without Stand)"]]]],g:["m",0],a:"w"},{id:107,name:'75" VIDAA 4K UHD TV',desc:"74.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / VIDAA, built-in Netflix, Disney+, YouTube, Prime Video, etc.",cat:"vidaa",size:75,n:3,secs:[["Display",[["Display","189 cm / 75-Inch (74.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL"]]],["Dtv system",[["Video System","MPEG-2, MPEG-4, H.265.Main@L5.1-4096*2160@75fps"],["Sound System","MPEG-1 layer 1/2,MPEG-2 layer 2/AC3/EAC3"],["Basic Function","EPG, Subtitle, LCN, TELETEXT"]]],["Video input",[["AV Color System","PAL, NTSC"],["HD-Input Format","480i, 480p, 720p, 1080i, 1080p, 2160P"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9602, ARM CA53*4-core"],["RAM","1.5 GB"],["NAND Flash","4 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n/ac, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Optical, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1684 (W) x 289 (D) x 1028 (H) (with Stand), 1684 (W) x 85 (D) x 965 (H) (without Stand)"],["Weight","Approx. 31.4 kg (with Stand), Approx. 30.8 kg (without Stand)"]]]],g:["m",1,2],a:"r"},{id:106,name:'70" VIDAA 4K UHD TV',desc:"69.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / VIDAA, built-in Netflix, Disney+, YouTube, Prime Video, etc.",cat:"vidaa",size:70,n:2,secs:[["Display",[["Display","178 cm / 70-Inch (69.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL"]]],["Dtv system",[["Video System","MPEG-2, MPEG-4, H.265.Main@L5.1-4096*2160@75fps"],["Sound System","MPEG-1 layer 1/2,MPEG-2 layer 2/AC3/EAC3"],["Basic Function","EPG, Subtitle, LCN, TELETEXT"]]],["Video input",[["AV Color System","PAL, NTSC"],["HD-Input Format","480i, 480p, 720p, 1080i, 1080p, 2160P"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9602, ARM CA53*4-core"],["RAM","1.5 GB"],["NAND Flash","4 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n/ac, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Optical, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1581 (W) x 254 (D) x 944 (H) (with Stand), 1581 (W) x 82 (D) x 882 (H) (without Stand)"],["Weight","Approx. 21.2 kg (with Stand), Approx. 21.0 kg (without Stand)"]]]],g:["m",0,1],a:"k"},{id:82,name:'65" VIDAA 4K UHD TV',desc:"64.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / VIDAA, built-in Netflix, Disney+, YouTube, Prime Video, etc.",cat:"vidaa",size:65,n:4,secs:[["Display",[["Display","164 cm / 65-Inch (64.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL"]]],["Dtv system",[["Video System","MPEG-2, MPEG-4, H.265.Main@L5.1-4096*2160@75fps"],["Sound System","MPEG-1 layer 1/2,MPEG-2 layer 2/AC3/EAC3"],["Basic Function","EPG, Subtitle, LCN, TELETEXT"]]],["Video input",[["AV Color System","PAL, NTSC"],["HD-Input Format","480i, 480p, 720p, 1080i, 1080p, 2160P"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9602, ARM CA53*4-core"],["RAM","1.5 GB"],["NAND Flash","4 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n/ac, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Optical, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1461 (W) x 254 (D) x 905 (H) (with Stand), 1461 (W) x 81 (D) x 843 (H) (without Stand)"],["Weight","Approx. 16.8 kg (with Stand), Approx. 16.6 kg (without Stand)"]]]],g:["m",0,1,2,3],a:"w"},{id:81,name:'55" VIDAA 4K UHD TV',desc:"54.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / VIDAA, built-in Netflix, Disney+, YouTube, Prime Video, etc.",cat:"vidaa",size:55,n:4,secs:[["Display",[["Display","139 cm / 55-Inch (54.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL"]]],["Dtv system",[["Video System","MPEG-2, MPEG-4, H.265.Main@L5.1-4096*2160@75fps"],["Sound System","MPEG-1 layer 1/2,MPEG-2 layer 2/AC3/EAC3"],["Basic Function","EPG, Subtitle, LCN, TELETEXT"]]],["Video input",[["AV Color System","PAL, NTSC"],["HD-Input Format","480i, 480p, 720p, 1080i, 1080p, 2160P"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9602, ARM CA53*4-core"],["RAM","1.5 GB"],["NAND Flash","4 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n/ac, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Optical, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1244 (W) x 243 (D) x 781 (H) (with Stand), 1244 (W) x 79 (D) x 723 (H) (without Stand)"],["Weight","Approx. 11.5 kg (with Stand), Approx. 11.4 kg (without Stand)"]]]],g:["m",0,1,2,3],a:"r"},{id:80,name:'50" VIDAA 4K UHD TV',desc:"49.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / VIDAA, built-in Netflix, Disney+, YouTube, Prime Video, etc.",cat:"vidaa",size:50,n:4,secs:[["Display",[["Display","126 cm / 50-Inch (49.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL"]]],["Dtv system",[["Video System","MPEG-2, MPEG-4, H.265.Main@L5.1-4096*2160@75fps"],["Sound System","MPEG-1 layer 1/2,MPEG-2 layer 2/AC3/EAC3"],["Basic Function","EPG, Subtitle, LCN, TELETEXT"]]],["Video input",[["AV Color System","PAL, NTSC"],["HD-Input Format","480i, 480p, 720p, 1080i, 1080p, 2160P"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9602, ARM CA53*4-core"],["RAM","1.5 GB"],["NAND Flash","4 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n/ac, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Optical, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1130 (W) x 243 (D) x 718 (H) (with Stand), 1130 (W) x 79 (D) x 659 (H) (without Stand)"],["Weight","Approx. 8.8 kg (with Stand), Approx. 8.7 kg (without Stand)"]]]],g:["m",0,1,2,3],a:"k"},{id:140,name:'43" VIDAA 4K UHD TV',desc:"42.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / VIDAA, built-in Netflix, Disney+, YouTube, Prime Video, etc.",cat:"vidaa",size:43,n:4,secs:[["Display",[["Display","108 cm / 43-Inch (42.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL"]]],["Dtv system",[["Video System","MPEG-2, MPEG-4, H.265.Main@L5.1-4096*2160@75fps"],["Sound System","MPEG-1 layer 1/2,MPEG-2 layer 2/AC3/EAC3"],["Basic Function","EPG, Subtitle, LCN, TELETEXT"]]],["Video input",[["AV Color System","PAL, NTSC"],["HD-Input Format","480i, 480p, 720p, 1080i, 1080p, 2160P"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9602, ARM CA53*4-core"],["RAM","1.5 GB"],["NAND Flash","4 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n/ac, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Optical, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","973 (W) x 207 (D) x 616 (H) (with Stand), 973 (W) x 83 (D) x 566 (H) (without Stand)"],["Weight","Approx. 6.80 kg (with Stand), Approx. 6.75 kg (without Stand)"]]]],g:["m",0,1,2,3],a:"w"},{id:78,name:'40" VIDAA FHD TV',desc:"39.5-inch / 1920x1080 / HDMI / CI+ / DVB-T2, C, S2 / VIDAA, built-in Netflix, Disney+, YouTube, Prime Video, etc.",cat:"vidaa",size:40,n:4,secs:[["Display",[["Display","100 cm / 40-Inch (39.5\u201D) TFT panel with LED backlight"],["Resolution","1920 x 1080 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30.000 Hours"]]],["Atv system",[["Video System","PAL"]]],["Dtv system",[["Video System","MPEG-2, MPEG-4, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2/AC3/EAC3"],["Basic Function","EPG, Subtitle, LCN, TELETEXT"]]],["Video input",[["AV Color System","PAL, NTSC"],["HD-Input Format","480i, 480p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9602, ARM CA53*4-Core"],["RAM","1 GB"],["NAND Flash","4 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Optical, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","907 (W) x 207 (D) x 568 (H) (with Stand), 907 (W) x 81 (D) x 519 (H) (without Stand)"],["Weight","Approx. 5.5 kg (with Stand), Approx. 5.4 kg (without Stand)"]]]],g:["m",0,1,2,3],a:"r"},{id:77,name:'32" VIDAA HD TV',desc:"31.5-inch / 1366x768 / HDMI / CI+ / DVB-T2, C, S2 / VIDAA, built-in Netflix, Disney+, YouTube, Prime Video, etc.",cat:"vidaa",size:32,n:4,secs:[["Display",[["Display","80 cm / 32-Inch (31.5\u201D) TFT panel with LED backlight"],["Resolution","1366 x 768 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30.000 Hours"]]],["Atv system",[["Video System","PAL"]]],["Dtv system",[["Video System","MPEG-2, MPEG-4, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2/AC3/EAC3"],["Basic Function","EPG, Subtitle, LCN, TELETEXT"]]],["Video input",[["AV Color System","PAL, NTSC"],["HD-Input Format","480i, 480p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9602, ARM CA53*4-Core"],["RAM","1 GB"],["NAND Flash","4 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Optical, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","732 (W) x 191 (D) x 481 (H) (with Stand), 732 (W) x 70 (D) x 434 (H) (without Stand)"],["Weight","Approx. 3.8 kg (with Stand), Approx. 3.7 kg (without Stand)"]]]],g:["m",0,1,2,3],a:"k"},{id:76,name:'82" Android 4K UHD TV',desc:"81.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / Android",cat:"android",size:82,n:3,secs:[["Display",[["Display","207 cm / 82-Inch (81.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p, 2160p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9632, A53*4-core"],["RAM","1.5 GB"],["NAND Flash","8 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1833 (W) x 379 (D) x 1124 (H) (with Stand), 1833 (W) x 77 (D) x 1064 (H) (without Stand)"],["Weight","Approx. 41.1 kg (with Stand), Approx. 39.9 kg (without Stand)"]]]],g:["m",1,2],a:"w"},{id:75,name:'75" Android 4K UHD TV',desc:"74.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / Android",cat:"android",size:75,n:4,secs:[["Display",[["Display","189 cm / 75-Inch (74.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p, 2160p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (12W/8\u03A9)"]]],["Smart tv",[["Processor","9632, A53*4-core"],["RAM","1.5 GB"],["NAND Flash","8 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1684 (W) x 289 (D) x 1028 (H) (with Stand), 1684 (W) x 85 (D) x 965 (H) (without Stand)"],["Weight","Approx. 31.4 kg (with Stand), Approx. 30.8 kg (without Stand)"]]]],g:["m",1,2,3],a:"r"},{id:74,name:'70" Android 4K UHD TV',desc:"69.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / Android",cat:"android",size:70,n:4,secs:[["Display",[["Display","178 cm / 70-Inch (69.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p, 2160p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9632, A53*4-core"],["RAM","1.5 GB"],["NAND Flash","8 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1581 (W) x 254 (D) x 944 (H) (with Stand), 1581 (W) x 82 (D) x 882 (H) (without Stand)"],["Weight","Approx. 21.2 kg (with Stand), Approx. 21.0 kg (without Stand)"]]]],g:["m",1,2,3],a:"k"},{id:73,name:'65" Android 4K UHD TV',desc:"64.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / Android",cat:"android",size:65,n:3,secs:[["Display",[["Display","164 cm / 65-Inch (64.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p, 2160p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9632, A53*4-core"],["RAM","1.5 GB"],["NAND Flash","8 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1461 (W) x 254 (D) x 905 (H) (with Stand), 1461 (W) x 81 (D) x 843 (H) (without Stand)"],["Weight","Approx. 17.3 kg (with Stand), Approx. 17.1 kg (without Stand)"]]]],g:["m",1,2],a:"w"},{id:72,name:'58" Android 4K UHD TV',desc:"57.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / Android",cat:"android",size:58,n:3,secs:[["Display",[["Display","147 cm / 58-Inch (57.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p, 2160p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9632, A53*4-core"],["RAM","1.5 GB"],["NAND Flash","8 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1299 (W) x 243 (D) x 822 (H) (with Stand), 1299 (W) x 79 (D) x 759 (H) (without Stand)"],["Weight","Approx. 13.6 kg (with Stand), Approx. 13.5 kg (without Stand)"]]]],g:["m",1,2],a:"r"},{id:71,name:'55" Android 4K UHD TV',desc:"54.6-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / Android",cat:"android",size:55,n:3,secs:[["Display",[["Display","139 cm / 55-Inch (54.6\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p, 2160p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9632, A53*4-core"],["RAM","1.5 GB"],["NAND Flash","8 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1244 (W) x 243 (D) x 782 (H) (with Stand), 1244 (W) x 79 (D) x 722 (H) (without Stand)"],["Weight","Approx. 11.1 kg (with Stand), Approx. 11.0 kg (without Stand)"]]]],g:["m",1,2],a:"k"},{id:70,name:'50" Android 4K UHD TV',desc:"49.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / Android",cat:"android",size:50,n:4,secs:[["Display",[["Display","126 cm / 50-Inch (49.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p, 2160p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9632, A53*4-core"],["RAM","1.5 GB"],["NAND Flash","8 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1130 (W) x 243 (D) x 718 (H) (with Stand), 1130 (W) x 79 (D) x 659 (H) (without Stand)"],["Weight","Approx. 9.5 kg (with Stand), Approx. 9.4 kg (without Stand)"]]]],g:["m",1,2,3],a:"w"},{id:69,name:'43" Android 4K UHD TV',desc:"42.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / Android",cat:"android",size:43,n:4,secs:[["Display",[["Display","108 cm / 43-Inch (42.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p, 2160p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9632, A53*4-core"],["RAM","1.5 GB"],["NAND Flash","8 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","973 (W) x 207 (D) x 616 (H) (with Stand), 973 (W) x 83 (D) x 566 (H) (without Stand)"],["Weight","Approx. 6.9 kg (with Stand), Approx. 6.8 kg (without Stand)"]]]],g:["m",1,2,3],a:"r"},{id:68,name:'40" Android FHD TV',desc:"39.5-inch / 1920x1080 / HDMI / CI+ / DVB-T2, C, S2 / Android",cat:"android",size:40,n:4,secs:[["Display",[["Display","100 cm / 40-Inch (39.5\u201D) TFT panel with LED backlight"],["Resolution","1920 x 1080 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","6681, A53*4-core"],["RAM","1 GB"],["NAND Flash","8 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, PC-RGB (VGA), A/V, LAN (RJ45), Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","907 (W) x 207 (D) x 568 (H) (with Stand), 907 (W) x 81 (D) x 519 (H) (without Stand)"],["Weight","Approx. 5.8 kg (with Stand), Approx. 5.7 kg (without Stand)"]]]],g:["m",1,2,3],a:"k"},{id:67,name:'32" Android HD TV',desc:"31.5-inch / 1366x768 / HDMI / CI+ / DVB-T2, C, S2 / Android",cat:"android",size:32,n:4,secs:[["Display",[["Display","80 cm / 32-Inch (31.5\u201D) TFT panel with LED backlight"],["Resolution","1366 x 768 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","6681, A53*4-core"],["RAM","1 GB"],["NAND Flash","8 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, PC-RGB (VGA), A/V, LAN (RJ45), Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","732 (W) x 191 (D) x 481 (H) (with Stand), 732 (W) x 70 (D) x 434 (H) (without Stand)"],["Weight","Approx. 3.8 kg (with Stand), Approx. 3.7 kg (without Stand)"]]]],g:["m",1,2,3],a:"w"},{id:65,name:'24" Android HD TV',desc:"23.6-inch / 1366x768 / HDMI / CI+ / DVB-T2, C, S2 / Android",cat:"android",size:24,n:4,secs:[["Display",[["Display","60 cm / 24-Inch (23.6\u201D) TFT panel with LED backlight"],["Resolution","1366 x 768 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","3W x 2 @ 4\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (5W/4\u03A9)"]]],["Smart tv",[["Processor","6681, A53*4-core"],["RAM","1 GB"],["NAND Flash","8 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 2, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","557 (W) x 165 (D) x 369 (H) (with Stand), 557 (W) x 80 (D) x 333 (H) (without Stand)"],["Weight","Approx. 2.4 kg (with Stand), Approx. 2.3 kg (without Stand)"]]]],g:["m",1,2,3],a:"r"},{id:66,name:'24" Android FHD TV',desc:"23.8-inch / 1920x1080 / HDMI / CI+ / DVB-T2, C, S2 / Android",cat:"android",size:24,n:4,secs:[["Display",[["Display","61cm / 24-Inch (23.8\u201D) TFT panel with LED backlight"],["Resolution","1920 x 1080 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","3W x 2 @ 4\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (5W/4\u03A9)"]]],["Smart tv",[["Processor","6681, A53*4-core"],["RAM","1 GB"],["NAND Flash","8 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 2, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","557 (W) x 165 (D) x 367(H) (with Stand), 557 (W) x 79 (D) x 334 (H) (without Stand)"],["Weight","Approx. 2.4 kg (with Stand), Approx. 2.3 kg (without Stand)"]]]],g:["m",1,2,3],a:"k"},{id:136,name:'82" 4K UHD LED TV',desc:"81.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2",cat:"led",size:82,n:1,secs:[["Display",[["Display","207 cm / 82-Inch (81.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p, 2160p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, SCART, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1833 (W) x 379 (D) x 1124 (H) (with Stand), 1833 (W) x 77 (D) x 1064 (H) (without Stand)"],["Weight","Approx. 41.1 kg (with Stand), Approx. 39.9 kg (without Stand)"]]]],g:["m"],a:"w",r:1},{id:135,name:'75" 4K UHD LED TV',desc:"74.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2",cat:"led",size:75,n:2,secs:[["Display",[["Display","189 cm / 75-Inch (74.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p, 2160p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, SCART, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1684 (W) x 289 (D) x 1028 (H) (with Stand), 1684 (W) x 85 (D) x 965 (H) (without Stand)"],["Weight","Approx. 31.4 kg (with Stand), Approx. 30.8 kg (without Stand)"]]]],g:["m",1],a:"r"},{id:134,name:'70" 4K UHD LED TV',desc:"69.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2",cat:"led",size:70,n:2,secs:[["Display",[["Display","178 cm / 70-Inch (69.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p, 2160p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, SCART, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1581 (W) x 254 (D) x 944 (H) (with Stand), 1581 (W) x 82 (D) x 882 (H) (without Stand)"],["Weight","Approx. 21.2 kg (with Stand), Approx. 21.0 kg (without Stand)"]]]],g:["m",1],a:"k"},{id:137,name:'65" 4K UHD LED TV',desc:"64.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2",cat:"led",size:65,n:2,secs:[["Display",[["Display","164 cm / 65-Inch (64.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p, 2160p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, SCART, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1461 (W) x 254 (D) x 905 (H) (with Stand), 1461 (W) x 81 (D) x 843 (H) (without Stand)"],["Weight","Approx. 17.3 kg (with Stand), Approx. 17.1 kg (without Stand)"]]]],g:["m",1],a:"w"},{id:113,name:'55" 4K UHD LED TV',desc:"54.6-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2",cat:"led",size:55,n:2,secs:[["Display",[["Display","139 cm / 55-Inch (54.6\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p, 2160p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, SCART, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1244 (W) x 243 (D) x 782 (H) (with Stand), 1244 (W) x 79 (D) x 722 (H) (without Stand)"],["Weight","Approx. 11.1 kg (with Stand), Approx. 11.0 kg (without Stand)"]]]],g:["m",1],a:"r"},{id:114,name:'50" 4K UHD LED TV',desc:"49.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2",cat:"led",size:50,n:4,secs:[["Display",[["Display","126 cm / 50-Inch (49.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p, 2160p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, SCART, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1130 (W) x 243 (D) x 718 (H) (with Stand), 1130 (W) x 79 (D) x 659 (H) (without Stand)"],["Weight","Approx. 9.50 kg (with Stand), Approx. 9.40 kg (without Stand)"]]]],g:["m",1,2,3],a:"k"},{id:116,name:'43" FHD LED TV',desc:"42.5-inch / 1920x1080 / HDMI / CI+ / DVB-T2, C, S2",cat:"led",size:43,n:1,secs:[["Display",[["Display","108 cm / 43-Inch (42.5\u201D) TFT panel with LED backlight"],["Resolution","1920 x 1080 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, SCART, YPbPr, RF (TV), RF (Satellite TV), CI+, PC-RGB (VGA), PC Audio, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","973 (W) x 207 (D) x 616 (H) (with Stand), 973 (W) x 83 (D) x 566 (H) (without Stand)"],["Weight","Approx. 6.80 kg (with Stand), Approx. 6.75 kg (without Stand)"]]]],g:["m"],a:"w",r:1},{id:117,name:'40" FHD LED TV + DVD',desc:"39.5-inch / 1920x1080 / HDMI / CI+ / DVB-T2, C, S2 / DVD",cat:"led",size:40,n:5,secs:[["Display",[["Display","100 cm / 40-Inch (39.5\u201D) TFT panel with LED backlight"],["Resolution","1920 x 1080 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Supported discs",[["(12 cm)","DVD / CD / CD-R / CD-RW / DVD-R / DVD+R / DVD-RW / DVD+RW / VCD, / SVCD"]]],["Others",[["Connector","HD-Input x 2, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, PC-RGB (VGA), PC Audio, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","911 (W) x 205 (D) x 567 (H) (with Stand), 911 (W) x 95 (D) x 522 (H) (without Stand)"],["Weight","Approx. 6.90 kg (with Stand), Approx. 6.80 kg (without Stand)"]]]],g:["m",0,1,2,3,4],a:"r"},{id:118,name:'40" FHD LED TV',desc:"39.5-inch / 1920x1080 / HDMI / CI+ / DVB-T2, C, S2",cat:"led",size:40,n:4,secs:[["Display",[["Display","100 cm / 40-Inch (39.5\u201D) TFT panel with LED backlight"],["Resolution","1920 x 1080 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Others",[["Connector","HD-Input x 2, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, PC-RGB (VGA), PC Audio, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","907 (W) x 207 (D) x 568 (H) (with Stand), 907 (W) x 81 (D) x 519 (H) (without Stand)"],["Weight","Approx. 5.80 kg (with Stand), Approx. 5.70 kg (without Stand)"]]]],g:["m",1,2,3],a:"k"},{id:119,name:'32" HD LED TV + DVD',desc:"31.5-inch / 1366x768 / HDMI / CI+ / DVB-T2, C, S2 / DVD",cat:"led",size:32,n:5,secs:[["Display",[["Display","80 cm / 32-Inch (31.5\u201D) TFT panel with LED backlight"],["Resolution","1366 x 768 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Supported discs",[["(12 cm)","DVD / CD / CD-R / CD-RW / DVD-R / DVD+R / DVD-RW / DVD+RW / VCD, / SVCD"]]],["Others",["HD-Input x 3, USB x 2, SCART, YPbPr, RF (TV),",["Connector","RF (Satellite TV), CI+, PC-RGB (VGA), PC Audio, A/V, Coaxial, Earphone, German, English, French, Italian, Spanish,"],["OSD Languages","Portuguese, Dutch, AC 100-240V, 50/60Hz"],["Power Source","< 0.5 W (in standby)"],["Power Saving","732 (W) x 191 (D) x 481 (H) (with Stand)"],["Dimension (mm)","732 (W) x 70 (D) x 434 (H) (without Stand), Approx. 4.20 kg (with Stand)"],["Weight","Approx. 4.10 kg (without Stand)"]]]],g:["m",0,1,2,3,4],a:"w"},{id:120,name:'32" HD LED TV',desc:"31.5-inch / 1366x768 / HDMI / CI+ / DVB-T2, C, S2",cat:"led",size:32,n:4,secs:[["Display",[["Display","80 cm / 32-Inch (31.5\u201D) TFT panel with LED backlight"],["Resolution","1366 x 768 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Others",[["Connector","HD-Input x 2, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, PC-RGB (VGA), PC Audio, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","732 (W) x 191 (D) x 481 (H) (with Stand), 732 (W) x 70 (D) x 434 (H) (without Stand)"],["Weight","Approx. 3.80 kg (with Stand), Approx. 3.70 kg (without Stand)"]]]],g:["m",1,2,3],a:"r"},{id:121,name:'25" FHD LED TV + DVD',desc:"24.5-inch / 1920x1080 / HDMI / CI+ / DVB-T2, C, S2 / DVD",cat:"led",size:25,n:5,secs:[["Display",[["Display","62 cm / 25-Inch (24.5\u201D) TFT panel with LED backlight"],["Resolution","1920 x 1080 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","3W x 2 @ 4\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (5W/4\u03A9)"]]],["Supported discs",[["(12 cm)","DVD / CD / CD-R / CD-RW / DVD-R / DVD+R / DVD-RW / DVD+RW / VCD, / SVCD"]]],["Others",["HD-Input, USB x 2, SCART, YPbPr, RF (TV),",["Connector","RF (Satellite TV), CI+, PC-RGB (VGA), PC Audio, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","567 (W) x 165 (D) x 369 (H) (with Stand), 567 (W) x 85 (D) x 334 (H) (without Stand)"],["Weight","Approx. 2.80 kg (with Stand), Approx. 2.75 kg (without Stand)"]]]],g:["m",0,1,2,3,4],a:"k"},{id:122,name:'25" FHD LED TV + DVD + 12V',desc:"24.5-inch / 1920x1080 / HDMI / CI+ / DVB-T2, C, S2 / DVD / DC 12V",cat:"led",size:25,n:5,secs:[["Display",[["Display","62 cm / 25-Inch (24.5\u201D) TFT panel with LED backlight"],["Resolution","1920 x 1080 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","3W x 2 @ 4\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (5W/4\u03A9)"]]],["Supported discs",[["(12 cm)","DVD / CD / CD-R / CD-RW / DVD-R / DVD+R / DVD-RW / DVD+RW / VCD, / SVCD"]]],["Others",[["Connector","HD-Input, USB x 2, SCART, YPbPr, RF (TV), RF (Satellite TV), CI+, PC-RGB (VGA), PC Audio, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz, DC 12V"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","567 (W) x 165 (D) x 369 (H) (with Stand), 567 (W) x 85 (D) x 334 (H) (without Stand)"],["Weight","Approx. 2.80 kg (with Stand), Approx. 2.75 kg (without Stand)"]]]],g:["m",0,1,2,3,4],a:"w"},{id:123,name:'25" FHD LED TV',desc:"24.5-inch / 1920x1080 / HDMI / CI+ / DVB-T2, C, S2",cat:"led",size:25,n:4,secs:[["Display",[["Display","62 cm / 25-Inch (24.5\u201D) TFT panel with LED backlight"],["Resolution","1920 x 1080 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","3W x 2 @ 4\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (5W/4\u03A9)"]]],["Others",[["Connector","HD-Input, USB x 2, SCART, YPbPr, RF (TV), RF (Satellite TV), CI+, PC-RGB (VGA), PC Audio, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","567 (W) x 165 (D) x 369 (H) (with Stand), 567 (W) x 85 (D) x 334 (H) (without Stand)"],["Weight","Approx. 2.40 kg (with Stand), Approx. 2.30 kg (without Stand)"]]]],g:["m",1,2,3],a:"r"},{id:124,name:'24" HD LED TV + DVD',desc:"23.6-inch / 1366x768 / HDMI / CI+ / DVB-T2, C, S2 / DVD",cat:"led",size:24,n:5,secs:[["Display",[["Display","60 cm / 24-Inch (23.6\u201D) TFT panel with LED backlight"],["Resolution","1366 x 768 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","3W x 2 @ 4\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (5W/4\u03A9)"]]],["Supported discs",[["(12 cm)","DVD / CD / CD-R / CD-RW / DVD-R / DVD+R / DVD-RW / DVD+RW / VCD, / SVCD"]]],["Others",[["Connector","HD-Input, USB x 2, SCART, YPbPr, RF (TV), RF (Satellite TV), CI+, PC-RGB (VGA), PC Audio, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","557 (W) x 165 (D) x 369 (H) (with Stand), 557 (W) x 86 (D) x 333 (H) (without Stand)"],["Weight","Approx. 2.60 kg (with Stand), Approx. 2.55 kg (without Stand)"]]]],g:["m",0,1,2,3,4],a:"k"},{id:125,name:'24" HD LED TV',desc:"23.6-inch / 1366x768 / HDMI / CI+ / DVB-T2, C, S2",cat:"led",size:24,n:4,secs:[["Display",[["Display","60 cm / 24-Inch (23.6\u201D) TFT panel with LED backlight"],["Resolution","1366 x 768 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","3W x 2 @ 4\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (5W/4\u03A9)"]]],["Others",[["Connector","HD-Input, USB x 2, SCART, YPbPr, RF (TV), RF (Satellite TV), CI+, PC-RGB (VGA), PC Audio, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","557 (W) x 165 (D) x 369 (H) (with Stand), 557 (W) x 78 (D) x 333 (H) (without Stand)"],["Weight","Approx. 2.30 kg (with Stand), Approx. 2.20 kg (without Stand)"]]]],g:["m",1,2,3],a:"w"},{id:126,name:'21.5" FHD LED TV',desc:"21.5-inch / 1920x1080 / HDMI / CI+ / DVB-T2, C, S2",cat:"led",size:21.5,n:4,secs:[["Display",[["Display","55 cm / 21.5-Inch (21.5\u201D) TFT panel with LED backlight"],["Resolution","1920 x 1080 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","3W x 2 @ 4\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (5W/4\u03A9)"]]],["Others",[["Connector","HD-Input, USB x 2, SCART, YPbPr, RF (TV), RF (Satellite TV), CI+, PC-RGB (VGA), PC Audio, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","509 (W) x 175 (D) x 335 (H) (with Stand), 509 (W) x 78 (D) x 307 (H) (without Stand)"],["Weight","Approx. 2.65 kg (with Stand), Approx. 2.10 kg (without Stand)"]]]],g:["m",1,2,3],a:"r"},{id:127,name:'18.5" HD LED TV',desc:"18.5-inch / 1366x768 / HDMI / CI+ / DVB-T2, C, S2",cat:"led",size:18.5,n:1,secs:[["Display",[["Display","47 cm / 18.5-Inch (18.5\u201D) TFT panel with LED backlight"],["Resolution","1366 x 768 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","3W x 2 @ 4\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (5W/4\u03A9)"]]],["Others",[["Connector","HD-Input, USB x 2, SCART, YPbPr, RF (TV), RF (Satellite TV), CI+, PC-RGB (VGA), PC Audio, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","443 (W) x 48.7 (D) x 276 (H) (with Stand), 443 (W) x 48.7 (D) x 276 (H) (without Stand)"],["Weight","Approx. 2.40 kg (with Stand), Approx. 2.40 kg (without Stand)"]]]],g:["m"],a:"k",r:1},{id:109,name:"TP-Y01-M701M",desc:'7" TFT / Android 6.0 / 4-Core / 1G+8G / 3G/GSM SIM',cat:"tablet",size:null,n:5,secs:[["Features",["Android 6.0","Cortex-A7 Quad-Core, 1.3 GHz CPU","17.8 cm (7 Inch) Capacitive TFT LCD 1024 x 600, 16:9","Dual 3G/2G SIM Card Slots","0.3 MP Front Camera","2.0 MP Rear Camera","Micro-USB Connection","1 GB DDR II RAM","8 GB Internal Memory","Internet via WLAN: 802.11 b/g/n","Built-in GPS (with A-GPS)","Built-in Microphone","Built-in Speaker","microSD Card Slot","3 Axis G-Sensor"]],["Specifications",[["Processor","ARM Cortex-A7 Quad-Core, 1.3 GHz"],["Operating System","Android 6.0"],["Display Size","17.8 cm (7 inch)"],["Display Type","Capacitive TFT"],["Display Resolution","1024 x 600"],["RAM","1 GB DDR II"],["Internal Memory","8 GB*"],["External Expansion","microSD Card, USB-Disk"],["Camera","Front 0.3 MP / Rear 2.0 MP"],["Connectivity","WLAN IEEE 802.11 b/g/n"],["2G / GSM / GPRS / EDGE","850/900/1800/1900 MHz"],["3G / UMTS / W-CDMA","2100 MHz"],["G-Sensor","Yes (3 axis)"],["GPS","Yes (with A-GPS)"],["Power Source","3.7 V 2500 mAh Li-Polymer Battery"],["Adaptor","100-240 V input, 5.0 V / 1.5 A output"],["Built-in Microphone","Yes"],["Built-in Speaker","Yes"],["Connector","Micro-USB, 3.5 mm stereo earphone jack"],["Dimension","Approx. 188.7 x 109.0 x 11.4 mm"],["Weight","Approx. 275 g"],"* Available storage is less due to system software."]],["Accessories",["USB Cable \u2022 OTG Cable","Power Adaptor \u2022 User\u2019s Manual"]]],g:["m",0,1,2,3,4],a:"w"},{id:110,name:"TP-Y01-M701R (W)",desc:'7" TFT / Android 6.0.1 / 4-Core / 1G+8G / White',cat:"tablet",size:null,n:5,secs:[["Features",["Android 6.0.1","Quad-Core Cortex A7, 1.2 GHz","17.8 cm (7.0 inch) TFT LCD","Capacitive 1024 x 600, 16:9","8 GB Internal Memory","1 GB DDR III RAM","0.3 MP Front Camera","Internet via WLAN: 802.11 b/g/n","Micro USB Port","microSD Card Slot"]],["Specifications",[["Processor","Quad-Core Cortex A7, 1,2 GHz"],["Operating System","Android 6.0.1"],["Display Size","17.8 cm (7.0 inch)"],["Display Type","Capacitive LCD"],["Display Resolution","1024 x 600"],["RAM","1 GB DDR III"],["Internal Memory","8 GB*"],["External Expansion","microSD Card, USB-Disk"],["Camera","Front 0.3 Megapixel"],["Connectivity","WLAN IEEE 802.11 b/g/n"],["G-Sensor","Yes (3 axis)"],["Power Source","3.7 V 2500 mAh Li-Polymer Battery"],["Adaptor","100 - 240 V input, 5.0 V / 1.5 A output"],["Built-in microphone","Yes"],["Built-in speaker","Yes"],["Connector","Micro-USB, 3.5 mm stereo earphone jack, DC-In"],["Dimension","Approx. 192.0 x 117.1 x 11.2 mm"],["Weight","Approx. 305 g"],"* Available storage is less due to system software."]],["Accessories",["USB Cable \u2022 OTG Cable","Power Adaptor \u2022 User\u2019s Manual"]]],g:["m",0,1,2,3,4],a:"r"},{id:111,name:"TP-Y01-M1001R (S)",desc:'10.1" IPS / Android 6.0.1 / 4-Core / 1G+8G / Silver',cat:"tablet",size:null,n:5,secs:[["Features",["Android 6.0.1 Operating System","A7 Quad-Core Processor, 1.2 GHz","25.6 cm (10.1-inch) LCD IPS 1280 x 800 Touch Screen","1 GB DDR III RAM","8 GB Internal Memory","0.3 MP Front Camera","microSD Card Slot","Micro USB Port","Internet via Wi-Fi: 802.11 b/g/n","Earphone Jack","Built-in Microphone","Built-in Speaker","3-Axis G-sensor"]],["Specifications",[["Processor","A7 Quad-Core, 1.2 GHz"],["Operating System","Android 6.0.1"],["Display Size","25.6 cm (10.1 inch), 16:9"],["Display Type","Capacitive IPS"],["Display Resolution","1280 x 800"],["RAM","1 GB DDR III"],["Internal Memory","8 GB*"],["External Expansion","microSD Card, USB-Disk"],["Camera","Front 0.3 Megapixel"],["Connectivity","WLAN IEEE 802.11 b/g/n"],["G-Sensor","Yes (3 axis)"],["Power Source","3.7 V 4000 mAh Li-Polymer Battery"],["Adaptor","100-240 V input, 5.0 V / 2.0 A output"],["Built-in microphone","Yes"],["Built-in speaker","Yes"],["Connector","Micro-USB, 3.5 mm stereo earphone jack"],["Dimension","Approx. 241.5 x 170.0 x 10.0 mm"],["Weight","Approx. 485 g"],"* Available storage is less due to system software."]],["Accessories",["USB Cable \u2022 OTG Cable","Power Adaptor \u2022 User\u2019s Manual"]]],g:["m",0,1,2,3,4],a:"k"},{id:112,name:"TP-Y01-MID1001-S",desc:'10.1" IPS / Android 11 / 8-Core / 3G+16G / 4G LTE SIM',cat:"tablet",size:null,n:5,secs:[["Features",["Android 11","Cortex A55 8-Core Processor, 1.6 GHz 64-bit","25.6 cm (10.1-inch) LCD 800 x 1280 IPS Touch Screen","3 GB RAM","16 GB Internal Memory","0.3 MP Front Camera","2.0 MP Rear Camera","microSD Card Slot","USB Type-C\u2122 Port","Internet via Wi-Fi: 802.11 b/g/n","Earphone Jack","Built-in Microphone","Built-in Speaker","3-Axis G-sensor"]],["Specifications",[["Processor","Cortex A55 8-Core Processor, 1.6 GHz 64-bit"],["Operating System","Android 11"],["Display Size","25.6 cm (10.1 inch), 16:9"],["Display Type","Capacitive IPS"],["Display Resolution","800 x 1280"],["RAM","3 GB"],["Internal Memory","16 GB*"],["External Expansion","microSD Card, USB-Disk"],["Camera","Front 0.3 MP / Rear 2.0 MP"],["Connectivity","WLAN IEEE 802.11 b/g/n"],["2G / GSM / GPRS / EDGE","850/900/1800/1900 MHz"],["3G / UMTS / W-CDMA","900/2100 MHz"],["4G / LTE","B1 (2100) / B3 (1800) / B7 (2600) / B8 (900) / B20 (800)"],["G-Sensor","Yes (3 axis)"],["GPS","Yes (with A-GPS)"],["Power Source","3.7 V 5000 mAh Li-Polymer Battery"],["Adaptor","100-240 V input, 5.0 V / 2.0 A output"],["Built-in microphone","Yes"],["Built-in speaker","Yes"],["Connector","USB Type-C, 3.5 mm stereo earphone jack, MicroSIM"],["Dimension","Approx. 245.7 x 152.7 x 9.15 mm"],["Weight","Approx. 520 g"],"* Available storage is less due to system software."]],["Accessories",["USB Type-C Cable","Power Adaptor","User\u2019s Manual"]]],g:["m",0,1,2,3,4],a:"w"},{id:128,name:"TP-Y01-M701R (K)",desc:'7" TFT / Android 6.0.1 / 4-Core / 1G+8G / Black',cat:"tablet",size:null,n:5,secs:[["Features",["Android 6.0.1","Quad-Core Cortex A7, 1.2 GHz","17.8 cm (7.0 inch) TFT LCD","Capacitive 1024 x 600, 16:9","8 GB Internal Memory","1 GB DDR III RAM","0.3 MP Front Camera","Internet via WLAN: 802.11 b/g/n","Micro USB Port","microSD Card Slot"]],["Specifications",[["Processor","Quad-Core Cortex A7, 1,2 GHz"],["Operating System","Android 6.0.1"],["Display Size","17.8 cm (7.0 inch)"],["Display Type","Capacitive LCD"],["Display Resolution","1024 x 600"],["RAM","1 GB DDR III"],["Internal Memory","8 GB*"],["External Expansion","microSD Card, USB-Disk"],["Camera","Front 0.3 Megapixel"],["Connectivity","WLAN IEEE 802.11 b/g/n"],["G-Sensor","Yes (3 axis)"],["Power Source","3.7 V 2500 mAh Li-Polymer Battery"],["Adaptor","100 - 240 V input, 5.0 V / 1.5 A output"],["Built-in microphone","Yes"],["Built-in speaker","Yes"],["Connector","Micro-USB, 3.5 mm stereo earphone jack, DC-In"],["Dimension","Approx. 192.0 x 117.1 x 11.2 mm"],["Weight","Approx. 305 g"],"* Available storage is less due to system software."]],["Accessories",["USB Cable \u2022 OTG Cable","Power Adaptor \u2022 User\u2019s Manual"]]],g:["m",0,1,2,3,4],a:"r"},{id:129,name:"TP-Y01-M1001M",desc:'10.1" IPS / Android 6.0 / 4-Core / 1G+8G / Dual 3G/GSM SIM',cat:"tablet",size:null,n:5,secs:[["Features",["Android 6.0","Cortex-A7 Quad-Core, 1.3 GHz CPU","25.6 cm (10.1 Inch) Capacitive LCD IPS 1280 x 800, 16:9","Dual 3G/2G SIM Card Slots","2.0 MP Front Camera","5.0 MP Rear Camera","Micro-USB Connection","1 GB DDR II RAM","8 GB Internal Memory","Internet via WLAN: 802.11 b/g/n","Built-in GPS (with A-GPS)","Built-in Microphone","Built-in Speaker","microSD Card Slot","3 Axis G-Sensor"]],["Specifications",[["Processor","ARM Cortex-A7 Quad-Core, 1.3 GHz"],["Operating System","Android 6.0"],["Display Size","25.6 cm (10.1 inch)"],["Display Type","Capacitive IPS"],["Display Resolution","1280 x 800"],["RAM","1 GB DDR II"],["Internal Memory","8 GB*"],["External Expansion","microSD Card, USB-Disk"],["Camera","Front 2.0 MP / Rear 5.0 MP"],["Connectivity","WLAN IEEE 802.11 b/g/n"],["2G / GSM / GPRS / EDGE","850/900/1800/1900 MHz"],["3G / UMTS / W-CDMA","2100 MHz"],["G-Sensor","Yes (3 axis)"],["GPS","Yes (with A-GPS)"],["Power Source","3.8 V 5000 mAh Li-Polymer Battery"],["Adaptor","100-240 V input, 5.0 V / 2.0 A output"],["Built-in Microphone","Yes"],["Built-in Speaker","Yes"],["Connector","Micro-USB, 3.5 mm stereo earphone jack"],["Dimension","Approx. 244.5 x 166.0 x 11.0 mm"],["Weight","Approx. 487 g"],"* Available storage is less due to system software."]],["Accessories",["USB Cable \u2022 OTG Cable","Power Adaptor \u2022 User\u2019s Manual"]]],g:["m",0,1,2,3,4],a:"k"},{id:130,name:"TP-Y01-M1001R (W)",desc:'10.1" IPS / Android 6.0.1 / 4-Core / 1G+8G / White',cat:"tablet",size:null,n:5,secs:[["Features",["Android 6.0.1 Operating System","A7 Quad-Core Processor, 1.2 GHz","25.6 cm (10.1-inch) LCD IPS 1280 x 800 Touch Screen","1 GB DDR III RAM","8 GB Internal Memory","0.3 MP Front Camera","microSD Card Slot","Micro USB Port","Internet via Wi-Fi: 802.11 b/g/n","Earphone Jack","Built-in Microphone","Built-in Speaker","3-Axis G-sensor"]],["Specifications",[["Processor","A7 Quad-Core, 1.2 GHz"],["Operating System","Android 6.0.1"],["Display Size","25.6 cm (10.1 inch), 16:9"],["Display Type","Capacitive IPS"],["Display Resolution","1280 x 800"],["RAM","1 GB DDR III"],["Internal Memory","8 GB*"],["External Expansion","microSD Card, USB-Disk"],["Camera","Front 0.3 Megapixel"],["Connectivity","WLAN IEEE 802.11 b/g/n"],["G-Sensor","Yes (3 axis)"],["Power Source","3.7 V 4000 mAh Li-Polymer Battery"],["Adaptor","100-240 V input, 5.0 V / 2.0 A output"],["Built-in microphone","Yes"],["Built-in speaker","Yes"],["Connector","Micro-USB, 3.5 mm stereo earphone jack"],["Dimension","Approx. 241.5 x 170.0 x 10.0 mm"],["Weight","Approx. 485 g"],"* Available storage is less due to system software."]],["Accessories",["USB Cable \u2022 OTG Cable","Power Adaptor \u2022 User\u2019s Manual"]]],g:["m",0,1,2,3,4],a:"w"},{id:133,name:"TP-Y01-M1001R (K)",desc:'10.1" IPS / Android 6.0.1 / 4-Core / 1G+8G / Black',cat:"tablet",size:null,n:5,secs:[["Features",["Android 6.0.1 Operating System","A7 Quad-Core Processor, 1.2 GHz","25.6 cm (10.1-inch) LCD IPS 1280 x 800 Touch Screen","1 GB DDR III RAM","8 GB Internal Memory","0.3 MP Front Camera","microSD Card Slot","Micro USB Port","Internet via Wi-Fi: 802.11 b/g/n","Earphone Jack","Built-in Microphone","Built-in Speaker","3-Axis G-sensor"]],["Specifications",[["Processor","A7 Quad-Core, 1.2 GHz"],["Operating System","Android 6.0.1"],["Display Size","25.6 cm (10.1 inch), 16:9"],["Display Type","Capacitive IPS"],["Display Resolution","1280 x 800"],["RAM","1 GB DDR III"],["Internal Memory","8 GB*"],["External Expansion","microSD Card, USB-Disk"],["Camera","Front 0.3 Megapixel"],["Connectivity","WLAN IEEE 802.11 b/g/n"],["G-Sensor","Yes (3 axis)"],["Power Source","3.7 V 4000 mAh Li-Polymer Battery"],["Adaptor","100-240 V input, 5.0 V / 2.0 A output"],["Built-in microphone","Yes"],["Built-in speaker","Yes"],["Connector","Micro-USB, 3.5 mm stereo earphone jack"],["Dimension","Approx. 241.5 x 170.0 x 10.0 mm"],["Weight","Approx. 485 g"],"* Available storage is less due to system software."]],["Accessories",["USB Cable \u2022 OTG Cable","Power Adaptor \u2022 User\u2019s Manual"]]],g:["m",0,1,2,3,4],a:"r"},{id:89,name:"SW-G02-GR1",desc:'1.28" IPS Smart Watch',cat:"watch",size:null,n:6,secs:[["Features",["COLOR IPS","Pedometer","Heart rate monitoring","Blood pressure monitoring","Calorie consumption","Sleep monitoring","Call notification","Message notification"]],["Specifications",[["Display","1.28\u201C (3.25cm) TFT (240 x 240)"],["CPU","Hs6621"],["Heart rate chip","SC7R30"],["Waterproof","IP67"],["G-Sensor","3-Axis"],["Battery","3.7V / 200 mAh Li-Polymer Battery"],["Charging","Magnetic charging"],["Free APP","Wearfit Pro"],["Material","Zinc alloy body + PC bottom shell case, 316Stainless steel Strap"],["Dimension","Case: approx. 51.5 x 48.7 x 10.8 mm, Strap: approx. 260 x 20 x 3.7 mm"],["Weight","Approx. 107 g"]]],["Accessories",["USB Magnetic charging, Bracelet disassembler"]]]},{id:91,name:"SW-M01-S8T",desc:'1.05" IPS Smart Watch',cat:"watch",size:null,n:6,secs:[["Features",["Body temperature","COLOR Display","Pedometer","Heart rate monitoring","Blood pressure monitoring","Blood oxygen monitoring","Calorie consumption","Sleep monitoring","Call notification","Message notification","Weather"]],["Specifications",[["Display","1.05\u201C (2.67cm) IPS (240 x 240)"],["CPU","RTL8762C"],["Heart rate chip","V31"],["Waterproof","IP67"],["G-Sensor","3-Axis"],["Battery","3.7V / 180 mAh Li-Polymer Battery"],["Charging","Magnetic charging"],["Free APP","GloryFit"],["Material","Aluminum alloy Front case, ABS+PC Back case, Liquid silicone Strap"],["Dimension","Case: approx. \xF846.2 mm x 11.58 mm, Strap: approx. 265.6 x 22 x 2.64 mm"],["Weight","Approx. 50 g"]]],["Accessories",["USB Magnetic charging"]]]},{id:92,name:"SW-M01-S11",desc:'1.28" IPS Smart Watch',cat:"watch",size:null,n:6,secs:[["Features",["COLOR IPS","Pedometer","Heart rate monitoring","Blood pressure monitoring","Calorie consumption","Sleep monitoring","Call notification","Message notification"]],["Specifications",[["Display","1.28\u201C (3.25cm) IPS (240 x 240)"],["CPU","RTL8762C"],["Heart rate chip","VC31"],["Waterproof","IP67"],["G-Sensor","STK8321"],["Battery","3.7V / 200 mAh Li-Polymer Battery"],["Charging","Magnetic charging"],["Free APP","GloryFit"],["Material","Zinc-alloy Front case, ABS+PC Back case, Liquid silicone Strap"],["Dimension","Case: approx. \xF846 mm x 12.9 mm, Strap: approx. 265 x 22 x 3.3 mm"],["Weight","Approx. 55 g"]]],["Accessories",["USB Magnetic charging"]]]},{id:93,name:"SW-M01-S22T",desc:'1.09" IPS Smart Watch',cat:"watch",size:null,n:6,secs:[["Features",["Body temperature","COLOR Display","Pedometer","Heart rate monitoring","Blood pressure monitoring","Blood oxygen monitoring","Calorie consumption","Sleep monitoring","Call notification","Message notification","Weather"]],["Specifications",[["Display","1.09\u201C (2.8cm) IPS (240 x 240)"],["CPU","RTL8762C"],["Heart rate chip","HRS3300 + Thermometer"],["Waterproof","IP67"],["G-Sensor","3-Axis"],["Battery","3.7V / 160 mAh Li-Polymer Battery"],["Charging","Magnetic charging"],["Free APP","Da Fit"],["Material","Zinc-alloy Front case, ABS+PC Back case, Liquid silicone Strap"],["Dimension","Case: approx. \xF841.6 mm x 11.7 mm, Strap: approx. 228.8 x 20 x 3.38 mm"],["Weight","Approx. 32 g"]]],["Accessories",["USB Magnetic charging"]]]},{id:95,name:"SW-M01-Y27",desc:'1.54" IPS Smart Watch',cat:"watch",size:null,n:5,secs:[["Features",["SOS","COLOR IPS","Pedometer","Heart rate monitoring","Blood pressure monitoring","Calorie consumption","Sleep monitoring","Call notification","GPS","Message notification","Body temperature"]],["Specifications",[["Display","1.54\u201C (3.95cm) IPS (240 x 240)"],["CPU","ASR3603S"],["Network","FDD (4G) / WCDMA (3G) / GSM (2G)"],["GPS","GPS: 5-50 M / Wi-Fi: 50-200 M / LBS: 200-1000 M"],["G-Sensor","3-Axis"],["Battery","3.7V / 800 mAh Li-Polymer Battery"],["Charging","Magnetic charging"],["Free APP","SeTracker"],["Material","ABS case, Silicone Strap"],["Dimension","Case: approx. 43 x 47 x 18.8 mm, Strap: approx. 249 x 20 x 3.0 mm"],["Weight","Approx. 58 g"]]],["Accessories",["USB Magnetic charging"]]]},{id:96,name:"SW-Y03-Y58",desc:'1.69" IPS Smart Watch',cat:"watch",size:null,n:3,secs:[["Features",["SOS","COLOR Display","Pedometer","Heart rate monitoring","Blood pressure monitoring","Blood oxygen monitoring","Calorie consumption","Sleep monitoring","Call notification","GPS","Message notification","Weather synchronization"]],["Specifications",[["Display","1.69\u201C (4.29cm) IPS (240 x 280)"],["CPU","IS2806"],["G-Sensor","3-Axis"],["Battery","3.7V / 200 mAh Li-Polymer Battery"],["Charging","Magnetic charging"],["Free APP","V Band"],["Material","Zinc alloy case, TPU Strap"],["Dimension","Case: approx. 44 x 38 x 10.4 mm, Strap: approx. 254 x 22 x 2.5 mm"],["Weight","Approx. 35 g"]]],["Accessories",["USB Magnetic charging"]]]},{id:87,name:"FT-G02-D18S",desc:'1.44" TFT Smart Watch',cat:"band",size:null,n:4,secs:[["Features",["Pedometer","Heart rate monitoring","Blood pressure monitoring","Blood oxygen monitoring","Calorie consumption","Sleep monitoring","Call notification","Message notification"]],["Specifications",[["Display","1.44\u201C (3.66cm) (128 x 128)"],["CPU","TLSR8232"],["G-Sensor","3-Axis"],["Battery","3.7V / 90 mAh Li-Polymer Battery"],["Charging","USB Port"],["Free APP","FitPro"],["Material","ABS Case, TPU Strap"],["Dimension","Case: approx. \xF847 mm x 12.75 mm, Strap: approx. 252.5 x 22 x 2 mm"],["Weight","Approx. 29 g"]]]]},{id:88,name:"FT-G02-GM9",desc:'0.96" TFT Fitness Tracker',cat:"band",size:null,n:4,secs:[["Features",["Body temperature","Pedometer","Heart rate monitoring","Blood pressure monitoring","Blood oxygen monitoring","Calorie consumption","Sleep monitoring","Call notification","Message notification"]],["Specifications",[["Single Touch Display","0.96\u201C (2.4cm) TFT (80 x 160)"],["CPU","DIALOG 14585"],["Heart rate chip","HRS3300"],["Waterproof","IP67"],["G-Sensor","3-Axis"],["Battery","3.7V / 90 mAh Li-Polymer Battery"],["Charging","USB port charging directly"],["Free APP","JyouPro"],["Material","ABS case, TPU Strap"],["Dimension","Case: approx. 41 x 20 x 12 mm, Strap: approx. 280 x 20 x 2 mm"],["Weight","Approx. 22 g"]]]]},{id:90,name:"FT-G02-GTS",desc:'1.14" TFT Fitness Tracker',cat:"band",size:null,n:4,secs:[["Features",["Body temperature","Pedometer","Heart rate monitoring","Blood pressure monitoring","Blood oxygen monitoring","Calorie consumption","Sleep monitoring","Call notification","Message notification","Weather"]],["Specifications",[["Single Touch Display","1.14\u201C (2.9cm) TFT (135 x 240)"],["CPU","Hs6620D"],["Heart rate chip","SC7R30"],["G-Sensor","3-Axis"],["Battery","3.7V / 105 mAh Li-Polymer Battery"],["Charging","USB port charging directly"],["Free APP","Wearfit 2.0"],["Material","Plastic + Stainless steel case, silicone Strap"],["Dimension","Case: approx. 41.7 x 22.7 x 12 mm, Strap: approx. 257 x 20 x 2.5 mm"],["Weight","Approx. 27 g"]]]]},{id:94,name:"FT-Y03-Y6",desc:'0.96" TFT Fitness Tracker',cat:"band",size:null,n:3,secs:[["Features",["Pedometer","Heart rate monitoring","Blood pressure monitoring","Blood oxygen monitoring","Calorie consumption","Sleep monitoring","Call notification","Message notification","Weather synchronization"]],["Specifications",[["Single touch Display","0.96\u201C (2.4cm) (80 x 160)"],["CPU","HS6620D"],["G-Sensor","3-Axis"],["Battery","3.7V / 90 mAh Li-ion Battery"],["Charging","Clip charging"],["Free APP","Fitpro"],["Material","Plastic case, TPU Strap"],["Dimension","Case: approx. 46.5x 18 x 11.5 mm, Strap: approx. 255 x 15 x 2 mm"],["Weight","Approx. 15 g"]]],["Accessories",["USB charging station"]]]},{id:131,name:"FT-G02-M4",desc:'0.96" TFT Fitness Tracker',cat:"band",size:null,n:3,secs:[["Features",["Pedometer","Heart rate monitoring","Blood pressure monitoring","Blood oxygen monitoring","Calorie consumption","Sleep monitoring","Call notification","Message notification","Weather synchronization"]],["Specifications",[["Single touch Display","0.96\u201C (2.4cm) (80 x 160)"],["CPU","Hs6620D"],["Waterproof","IP67"],["G-Sensor","3-Axis"],["Battery","3.7V / 90 mAh Li-ion Battery"],["Charging","Clip charging"],["Free APP","Wearfit"],["Material","ABS+ PC, TPU Strap"],["Dimension","Case: approx. 46.8 x 18 x 12 mm, Strap: approx. 245 x 15 x 2.5 mm"],["Weight","Approx. 20 g"]]],["Accessories",["USB charging station"]]]},{id:84,name:"SP-E01-BT-DF6",desc:"LED Light Bluetooth Speaker",cat:"speaker",size:null,n:3,secs:[["Features",["Loudspeaker: 5 Watts","Stereo sound (TWS)","Bluetooth V5.0","Bluetooth distance up to 10 meters","LED light with flame effect","IP65 waterproof","Integrated: 3.7V / 1500 mAh battery","Charging time: approx. 4-5 hours","Music playback time: about 4-5 hours","Up to 13-15 hours of LED light without music"]],["Specifications",[["Output","5 W"],["Frequency Range","20-20 K"],["Signal to Noise Ratio","> 75 dB"],["Power Supply","Built-in 1,500 mAh Li-ion battery"],["Bluetooth","5.0 (Supports Stereo Bluetooth Function with 2 x BT-DF6)"],["Connection","Micro-USB"],["Dimension","\u03C6 100 x 165 mm"],["Weight","Approx. 300 g"]]],["Accessories",["USB Cable, User\u2019s Manual"]]]},{id:102,name:"SB-E02-1830",desc:"Bluetooth Soundbar + HDMI (ARC)",cat:"speaker",size:null,n:6,secs:[["Features",["2.0 Channel soundbar","Output power: Max. 40 Watt PMPO (Full range speaker + bass extension)","Audio Input: HD-Input (ARC) / AUX-in / USB / BT / Optical input","LED indicator light","Remote control"]],["Specification",[["Power supply","DC 19V / 1.5A"],["Frequency response","60 Hz - 16 kHz"],["Signal-to-noise ratio","\u2265 80 dB"],["Dimensions","80.0 x 6.0 x 6.0 cm"],["Weight","Approx. 1.1 kg"],["Material","PVC"],["Color","Black"]]],["Accessories",["AUX-in Cable","AC Adaptor","Remote Control"]]]},{id:103,name:"SB-G01-SB201L",desc:"40W Bluetooth Soundbar + HDMI (ARC)",cat:"speaker",size:null,n:6,secs:[["Features",["Audio Input: AUX IN / USB / HDMI ARC","Output: 4 x 10 Watt (40W)","Speaker Units: 4 X 2.0\u201D Full Range","2.0-Channel speaker with metal grill","LED Digital Display","Remote Control"]],["Specifications",[["Output Power","4 x 10 Watt (40W)"],["Signal to Noise Ratio","\u2265 78dB"],["THD","\u2264 10%"],["Frequency Response","90 Hz - 15 kHz"],["USB Port","Yes (Up to 128 GB)"],["Power Supply","DC 18 V / 1.3 A"],["Dimension","75.0 x 5.8 x 6.0 cm"],["Weight","Approx. 1.35 kg"]]],["Accessories",["3.5 mm AUX Cable","3.5 mm Stereo to RCA Audio Cable","AC Adaptor","Remote Control","User\u2019s Manual"]]]},{id:104,name:"SB-G01-SB202C",desc:"Bluetooth Soundbar w/ Wireless Subwoofer",cat:"speaker",size:null,n:6,secs:[["Features",["2.1-channel soundbar + wireless subwoofer","Output power: 4 x 10 watts (40W)","Audio input: AUX / USB / Optical input",'Loudspeakers: 4 X 2" full range + 5" Subwoofer',"Connection to the subwoofer: Wireless","LED display: Red 4-digit display","Remote control"]],["Specifications",[["Output Power","40 W"],["Signal to Noise Ratio","\u2265 78 dB"],["THD","< 13%"],["Frequency Response","70 Hz - 15 kHz"],["USB Port","Yes (Up to 128 GB)"],["Power Supply","DC 12 V / 1 A"],["Soundbar Dimension","75.0 x 6.1 x 6.0 cm"],["Soundbar Weight","Approx. 1.34 kg"],["Subwoofer Dimension","20.0 x 20.0 x 25.0 cm"],["Subwoofer Weight","Approx. 2.04 kg"]]],["Accessories",["RCA Cable","Line-in Cable","2 x AC Adaptor","Remote Control + Battery","User\u2019s Manual"]]]},{id:132,name:"SP-G03-A20",desc:"Bluetooth Speaker",cat:"speaker",size:null,n:3,secs:[["Specifications",[["Housing","Aluminum"],["Memory Card Slot","For microSD card up to 32 GB"],["Output","Max. 3 Watt (4 \u03A9)"],["Frequency Range","150 - 18,000 Hz"],["Signal to Noise Ratio","\u2265 78 dB"],["Power Supply","Built-in 300 mAh Li-ion battery"],["Bluetooth","5.0 (Supports Stereo Bluetooth Function with 2 x Speaker)"],["Connection","Micro-USB, AUX-IN (3.5 mm)"],["Dimension","68 x 68 x 54.2 mm (L x W x H)"],["Weight","Approx. 200 g"]]],["Accessories",["USB Cable, AUX-IN Cable, Wrist Strap, User\u2019s Manual"]]]},{id:83,name:"HA-K03-FP119",desc:"Stand Mixer, Double Blade",cat:"home",size:null,n:5,secs:[["Features",["All-in-one","Chop, mix, puree","Make breadcrumbs, ice crush, smoothie yourself","One-touch operation","Double blades"]],["Features",["300 watts of power","One-Touch operation for precise control","Stainless steel double blades","Splash guard","Non-slip base","Easy cleaning","Dimensions: 11.7 x 11.7 x 25.3 cm","Weight: Approx. 1.06 kg"]],["Accessories",["700 ml plastic container, stainless steel blade set"]]]},{id:85,name:"HA-F01-R210",desc:"Robot Vacuum Cleaner",cat:"home",size:null,n:6,secs:[["Specifications",["Obstacle detection through anti-collision sensors","Safety technology through anti-fall sensors","Independent charging function","Operating time up to 120 minutes","2000 Pa output","Sweeping function with a main brush + 2 three-armed side brushes","Random cleaning mode with an irregular path","Large 600 ml dust container","Infrared sensors: Anti-collision / Anti-fall","Automatic climbing up to 15 mm","2500 mAh lithium battery with floor charging station - Automatic return","Suitable for smooth floors and carpets","Very quiet: Noise less than 65dB","Flat and slim with the dimensions \xF8 33 cm x 7.6 cm (including wheels)"]],["Accessories",["Charging Station + AC Adaptor","Remote Control","1 Set x Side Brushes","1 x HEPA Filter","Cleaning Brush"]]]},{id:86,name:"HA-F01-R330",desc:"Smart Robot Vacuum Cleaner + Mopping",cat:"home",size:null,n:6,secs:[["Specifications",["In just a few steps, the vacuum robot turns into a mopping robot that independently wipes and mops the floor throughout the room with water and a microfiber cloth.","Level safety technology","Obstacle detection","Gyro navigation measures the rotary movements from the charging station","Operating time up to 120 minutes","2000 Pa output","Sweeping function with a main brush + 2 three-armed side brushes","4 cleaning modes: Zigzag (driving in straight paths), Spot (spots), Corners, One-room mode","WLAN mode + Smart Control app with free Tuya Smart app","Intelligent navigation in space thanks to modern gyroscope technology","Large 600 ml dust container / 350 ml water tank","Sensors: Anti-fall / Gyroscope / Anti-collision (2 mechanical + 9 infrared) / Distance sensor / Dirt container sensor / Sensor for virtual wall / 4 sets of infrared sensors","HEPA filter technology","Automatic climbing up to 15 mm","2500 mAh lithium battery with floor charging station - Automatic return","Suitable for smooth floors and carpets","Very quiet: Noise less than 65 dB","Flat and slim with the dimensions \xF8 33 cm x 7.6 cm (including wheels)"]],["Accessories",["350ml Water Tank","2 x Mopping Pad","Charging Station + AC Adaptor","Remote Control","2 Set x Side Brushes","2 x HEPA Filter","Cleaning Brush"]]]},{id:97,name:"HA-B01-BKJ-5",desc:"Air Purifiers (CADR 40 m3/h, 17W)",cat:"home",size:null,n:4,secs:[["Features & specification",["Filter types: Prefilter, HEPA filter, activated carbon filter","HEPA filter type: H14 (99.9% filtration of viruses, pollen & all microorganisms)","Ionization function","Aroma therapy function","Touch control panel","3 fan speeds","Filter change display","CADR: 40 m3/h","Power: 17 Watt","Noise level: \u2264 55 dB","Electric voltage: 220 V - 240 V","Dimensions: Approx. \xF8 170 mm x 230 mm"]],["The air is cleaned in four steps:",["A pre-filter binds and removes large particles and dirt. The active charcoal filter absorbs odors and volatile organic compounds.","The ionization system electrically charges harmful particles. As a result, they combine, become heavier and can be absorbed more quickly.","Viruses, bacteria, pollen, dust particles, mold spores, smoke particles and animal hair, all of these air pollutants can cause breathing difficulties and other upsets, especially in children and the elderly."]]]},{id:98,name:"HA-B01-BKJ-15A",desc:"Air Purifiers (CADR 140 m3/h, 25W)",cat:"home",size:null,n:5,secs:[["Features & specification",["Filter types: Prefilter, HEPA filter, activated carbon filter","HEPA filter type: H14 (99.9% filtration of viruses, pollen & all microorganisms)","Ionization function","Touch control panel","3 fan speeds","Filter change display","CADR: 140 m3/h","Power: 25 Watt","Noise level: \u2264 60 dB","Electric voltage: 220 V - 240 V","Dimensions: Approx. \xF8 213 mm x 282 mm"]],["The air is cleaned in four steps:",["A pre-filter binds and removes large particles and dirt. The active charcoal filter absorbs odors and volatile organic compounds.","The ionization system electrically charges harmful particles. As a result, they combine, become heavier and can be absorbed more quickly.","Viruses, bacteria, pollen, dust particles, mold spores, smoke particles and animal hair, all of these air pollutants can cause breathing difficulties and other upsets, especially in children and the elderly."]]]},{id:99,name:"HA-H01-JAH6310",desc:"7L Stainless Automatic Sensor Trash Bin",cat:"home",size:null,n:3,secs:[["Features & specification",["Sensor-controlled lid opening without contact","Kick-to-open function","Plastic inner bucket with a capacity of 7 liters","Stainless steel case","Practical and hygienic waste disposal","Automatic closing after 5 seconds","Power switch on the back of the lid","Induction zone and screen","Battery compartment","Non-slip design in the base","Dimensions: Approx. 250 (L) x 250 (W) x 328 (H) mm","Weight: Approx. 2.15 Kg"]]]},{id:100,name:"HA-H01-JAH6311",desc:"20L Stainless Automatic Sensor Trash Bin",cat:"home",size:null,n:6,secs:[["Features & specification",["Sensor-controlled lid opening without contact","Kick-to-open function","Plastic trash bag holder","Capacity of 20 liters","Stainless steel case","Practical and hygienic waste disposal","Automatic closing after 5 seconds","Power switch on the back of the lid","Induction zone and screen","Battery compartment","Non-slip design in the base","Dimensions: Approx. 250 (L) x 250 (W) x 428 (H) mm","Weight: Approx. 2.54 Kg"]]]},{id:101,name:"HA-H01-JAH6313",desc:"25L Stainless Automatic Sensor Trash Bin",cat:"home",size:null,n:6,secs:[["Features & specification",["Sensor-controlled lid opening without contact","Kick-to-open function","Plastic trash bag holder","Capacity of 25 liters","Stainless steel case","Practical and hygienic waste disposal","Automatic closing after 5 seconds","Power switch on the back of the lid","Induction zone and screen","Battery compartment","Non-slip design in the base","Dimensions: Approx. 250 (L) x 250 (W) x 498 (H) mm","Weight: Approx. 2.6 Kg"]]]}];function Ps(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Ot;l.morphTargetsRelative=o;let c=0;for(let u=0;u<i.length;++u){let h=i[u],d=0,f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in h.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(h.attributes[m]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in h.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(h.morphAttributes[m]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=h.index.count;else if(h.attributes.position!==void 0)m=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,u),c+=m}}if(t){let u=0,h=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let m=0;m<f.count;++m)h.push(f.getX(m)+u);u+=i[d].attributes.position.count}l.setIndex(h)}for(let u in r){let h=Pp(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in a){let h=a[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<h;++d){let f=[];for(let y=0;y<a[u].length;++y)f.push(a[u][y][d]);let m=Pp(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}}return l}function Pp(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let h=u.isInterleavedBufferAttribute?Rn:u.gpuType;if(s===-1&&(s=h),s!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),o=new Ln(a,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let d=0,f=u.count;d<f;d++)for(let m=0;m<t;m++){let y=u.getComponent(d,m);o.setComponent(d+h,m,y)}}else a.set(u.array,l);l+=u.count*t}return s!==void 0&&(o.gpuType=s),o}var s_=new Float64Array(1),d2=new Int32Array(s_.buffer);function Dp(i,e=Math.PI/3,t=1e-4){t=Math.max(t,Number.EPSILON);let n=i.index?i.toNonIndexed():i,s=n.attributes.position,r=s.count,a;if(s.isBufferAttribute===!0&&s.itemSize===3&&s.normalized===!1)a=s.array;else{a=new Float64Array(r*3);for(let A=0;A<r;A++)a[3*A+0]=s.getX(A),a[3*A+1]=s.getY(A),a[3*A+2]=s.getZ(A)}let o=Math.cos(e),l=(1+1e-10)/t,c=r/3,u=new Float64Array(c*3);for(let A=0;A<c;A++){let _=9*A,p=a[_+0],M=a[_+1],D=a[_+2],w=a[_+3],R=a[_+4],I=a[_+5],L=a[_+6],N=a[_+7],O=a[_+8],W=L-w,k=N-R,q=O-I,V=p-w,Q=M-R,j=D-I,he=k*j-q*Q,Le=q*V-W*j,Y=W*Q-k*V,_e=1/(Math.sqrt(he*he+Le*Le+Y*Y)||1);u[3*A+0]=he*_e,u[3*A+1]=Le*_e,u[3*A+2]=Y*_e}let h=new Int32Array(r),d=new Float64Array(r*3),f=1;for(;f<r*2;)f<<=1;let m=f-1,y=new Int32Array(f),g=0;for(let A=0;A<r;A++){let _=3*A,p=Math.trunc(a[_+0]*l),M=Math.trunc(a[_+1]*l),D=Math.trunc(a[_+2]*l),w=(Math.imul(p,73856093)^Math.imul(M,19349663)^Math.imul(D,83492791))&m;for(;;){let R=y[w];if(R===0){let L=3*g;d[L+0]=p,d[L+1]=M,d[L+2]=D,y[w]=g+1,h[A]=g++;break}let I=3*(R-1);if(d[I+0]===p&&d[I+1]===M&&d[I+2]===D){h[A]=R-1;break}w=w+1&m}}let x=new Int32Array(g+1);for(let A=0;A<r;A++)x[h[A]+1]++;for(let A=0;A<g;A++)x[A+1]+=x[A];let v=new Int32Array(r),b=x.slice(0,g);for(let A=0;A<c;A++){let _=3*A;v[b[h[_+0]]++]=A,v[b[h[_+1]]++]=A,v[b[h[_+2]]++]=A}let S=new Float32Array(r*3);for(let A=0;A<c;A++){let _=3*A,p=u[_+0],M=u[_+1],D=u[_+2];for(let w=0;w<3;w++){let R=_+w,I=h[R],L=0,N=0,O=0;for(let k=x[I],q=x[I+1];k<q;k++){let V=3*v[k],Q=u[V+0],j=u[V+1],he=u[V+2];p*Q+M*j+D*he>o&&(L+=Q,N+=j,O+=he)}let W=1/(Math.sqrt(L*L+N*N+O*O)||1);S[3*R+0]=L*W,S[3*R+1]=N*W,S[3*R+2]=O*W}}return n.setAttribute("normal",new Ln(S,3,!1)),n}var{PI:We,sin:mn,cos:In,abs:as,hypot:fo,atan2:Ip,acos:r_,sqrt:Vc,max:ls,min:Ut,round:os}=Math,oi=(...i)=>new B(...i),st=(i,e={},t="")=>{let n=new Xn({color:i,roughness:.5,metalness:0,...e});return n.name=t,n},tn=(i,e={},t="")=>{let n=new mi({color:i,roughness:.3,metalness:0,...e});return n.name=t,n},Pt=(i=13225170,e=.24)=>st(i,{metalness:1,roughness:e},"steel"),Hi=(i=526346)=>tn(i,{roughness:.12,clearcoat:1,clearcoatRoughness:.04},"gloss"),kh=(i=1579035)=>st(i,{roughness:.62,normalMap:go(),normalScale:new Se(.25,.25)},"rubber"),a_=new Ha,sr={},Op=i=>sr[i]??=(()=>{let e=a_.load(globalThis.__IMG?.["3d/"+i]||`img/3d/${i}.webp`);return e.colorSpace=gn,e.anisotropy=8,e})(),zc=(i,e=1)=>tn(0,{emissive:16777215,emissiveMap:i,emissiveIntensity:e,roughness:.08,clearcoat:1,clearcoatRoughness:.03},"screen"),Vi=(i,e=1)=>st(0,{emissive:i,emissiveIntensity:e,roughness:.4},"glow"),zh=new Set,mo="";function Hp(i){i!==mo&&(mo=i,zh.forEach(e=>e.redraw()))}var o_=(i,e)=>sr["mark"+i+e]??=(()=>{let t=Wt(1024,320,(n,s,r)=>ai(n,mo,s/2,r/2,s*.96,190,{dark:i,weight:700,...e?{red:e}:{}}));return zh.add(t),t})(),Vp=(i,[e,t,n,s],r)=>sr["art"+i]??=(()=>{let a=new Image;a.src=globalThis.__IMG?.["3d/"+i]||`img/3d/${i}.webp`;let o=i[1]==="a",l=o?1100:1440,c=o?688:810,u=Wt(l,c,h=>{if(!a.naturalWidth){h.fillStyle=i.endsWith("w")?"#fdf6f6":i.endsWith("r")?"#c4000f":"#0d0608",h.fillRect(0,0,l,c);return}if(h.drawImage(a,0,0,l,c),!mo)return;let d=e*l|0,f=t*c|0,m=n*l|0,y=s*c|0,g=h.getImageData(d,f,m,1).data,x=h.getImageData(d,f+y,m,1).data,v=h.createImageData(m,y);for(let b=0;b<y;b++)for(let S=0;S<m;S++)for(let A=0;A<4;A++)v.data[(b*m+S)*4+A]=g[S*4+A]+(x[S*4+A]-g[S*4+A])*b/y;h.putImageData(v,d,f),ai(h,mo,d+m/2,f+y/2,m*.94,r*c,{dark:i.endsWith("w")?"#0b0b0c":"#fff",weight:700})});return zh.add(u),a.onload=()=>u.redraw(),u})(),Hn=(i,e,t)=>{let n=new Xn({map:o_(e,t),transparent:!0,roughness:.5,polygonOffset:!0,polygonOffsetFactor:-2});return n.name="decal",me(new zt(i,i*.3125),n)};function Gc(i,e,t,n,s=3){if(sr[i])return sr[i];let r=document.createElement("canvas");r.width=e,r.height=t;let a=r.getContext("2d",{willReadFrequently:!0});a.fillStyle="#808080",a.fillRect(0,0,e,t),n(a,e,t);let o=a.getImageData(0,0,e,t),l=a.createImageData(e,t),c=(h,d)=>o.data[((d+t)%t*e+(h+e)%e)*4]/255;for(let h=0;h<t;h++)for(let d=0;d<e;d++){let f=(c(d-1,h)-c(d+1,h))*s,m=(c(d,h+1)-c(d,h-1))*s,y=1/fo(f,m,1),g=(h*e+d)*4;l.data[g]=(f*y*.5+.5)*255,l.data[g+1]=(m*y*.5+.5)*255,l.data[g+2]=(y*.5+.5)*255,l.data[g+3]=255}a.putImageData(l,0,0);let u=new zs(r);return u.wrapS=u.wrapT=ji,u.anisotropy=8,sr[i]=u}var Lp=7,po=()=>(Lp=Lp*16807%2147483647)/2147483647,go=()=>Gc("grain",128,128,(i,e,t)=>{for(let n=0;n<5e3;n++){let s=96+po()*64|0;i.fillStyle=`rgb(${s},${s},${s})`,i.fillRect(po()*e,po()*t,1.4,1.4)}},1.2),l_=()=>Gc("brush",256,256,(i,e,t)=>{for(let n=0;n<1800;n++){let s=100+po()*56|0;i.fillStyle=`rgba(${s},${s},${s},.5)`,i.fillRect(po()*e,0,1,t)}},.8),Oi=(i,e,t)=>{let n=i.clone();return n.repeat.set(e,t),n.needsUpdate=!0,n},kp=()=>Gc("holes",64,64,i=>{i.fillStyle="#202020";for(let[e,t]of[[16,16],[48,48]])i.beginPath(),i.arc(e,t,11,0,7),i.fill()},3),zp=(i,e,t)=>sr[t]??=(()=>{let n=Wt(64,64,s=>{s.fillStyle=i,s.fillRect(0,0,64,64),s.fillStyle=e;for(let[r,a]of[[16,16],[48,48]])s.beginPath(),s.arc(r,a,10,0,7),s.fill()});return n.wrapS=n.wrapT=ji,n})(),c_=(i,e,t)=>Gc(i,128,128,(n,s,r)=>{n.lineWidth=s/e*.5,n.strokeStyle="#303030";for(let a=-e;a<e*2;a++)n.beginPath(),n.moveTo(a*s/e,0),n.lineTo(a*s/e+t*s,r),n.stroke()},2),me=(i,e,t=0,n=0,s=0)=>{let r=new It(i,e);return r.position.set(t,n,s),r},Nt=(i,e,t,n,s,r,a,o,l=5)=>me(new yi(i,e,t,l,Ut(n,i/2-.001,e/2-.001,t/2-.001)),s,r,a,o),Zt=(i,e,t,n,s,r,a,o=64)=>me(new dn(i,e,t,o),n,s,r,a),kc=(i,e,t,n=14,s=Nn)=>{let r=new s,a=i/2,o=e/2;return t=Ut(t,a,o),r.moveTo(a,-o+t),r.lineTo(a,o-t),r.absarc(a-t,o-t,t,0,We/2),r.lineTo(-a+t,o),r.absarc(-a+t,o-t,t,We/2,We),r.lineTo(-a,-o+t),r.absarc(-a+t,-o+t,t,We,We*1.5),r.lineTo(a-t,-o),r.absarc(a-t,-o+t,t,We*1.5,We*2),r},rr=(i,e=.6)=>Dp(i,e),wt=(i,e,t,n,s=.1,r=5,a=16)=>{s=Ut(s,n/2-.001);let o=new wn(kc(i-2*s,e-2*s,ls(t-s,.01)),{depth:n-2*s,bevelEnabled:!0,bevelSize:s,bevelThickness:s,bevelSegments:r,curveSegments:a});return o.translate(0,0,-n/2+s),rr(o)},Wc=(i,e,t,n,s,r=.04)=>{let a=kc(i-2*r,e-2*r,ls(t-r,.01));a.holes.push(kc(i-2*n+2*r,e-2*n+2*r,ls(t-n,.02),14,Li));let o=new wn(a,{depth:s-2*r,bevelEnabled:!0,bevelSize:r,bevelThickness:r,bevelSegments:3,curveSegments:16});return o.translate(0,0,r),rr(o)},Gh=(i,e,t)=>{let n=new qs(kc(i,e,t),20),s=n.attributes.position,r=n.attributes.uv;for(let a=0;a<s.count;a++)r.setXY(a,s.getX(a)/i+.5,s.getY(a)/e+.5);return n},Yt=(i,e=128,t=.5)=>rr(new is(i.map(n=>new Se(...n)),e),t),xo=i=>i.rotateX(We/2);function u_(i,e,t=96,n=10){let s=[];for(let l=0;l<=n;l++){let c=1-l/n;s.push(new Se(i*c,e*(1-c*c)))}let r=new is(s,t);xo(r);let a=r.attributes.position,o=r.attributes.uv;for(let l=0;l<a.count;l++)o.setXY(l,a.getX(l)/(2*i)+.5,a.getY(l)/(2*i)+.5);return r.computeVertexNormals(),r}var Wh=(i,e,t,n,s=.03)=>{let r=[];for(let o=0;o<e*6;o++){let l=o/(e*6)*We*2;r.push(new Se(In(l),mn(l)).multiplyScalar(i-t*(.5-.5*In(l*e))))}let a=new wn(new Nn(r),{depth:n-2*s,bevelEnabled:!0,bevelSize:s,bevelThickness:s,bevelSegments:2});return a.translate(0,0,s-n/2),rr(a,.7)};function yo(i,e=.02){let t=[],n=[],s=[],r=0,a=(c,u)=>{let h=Ut(u*.42,.12),d=[],f=c/2;for(let y=0;y<=10;y++){let g=y/10*2-1,x=g*(f-h);d.push([x,e*c*(1-g*g)])}let m=(y,g,x)=>{for(let v=1;v<6;v++){let b=x-v/6*We/2;d.push([y+h*In(b),g+h*mn(b)])}};return m(f-h,-h,We/2),d.push([f,-h],[f,-u+h]),m(f-h,-u+h,0),d.push([f-h,-u]),d.push([-f+h,-u]),m(-f+h,-u+h,-We/2),d.push([-f,-u+h],[-f,-h]),m(-f+h,-h,We),d},o=0;i.forEach((c,u)=>{u&&(r+=fo(c.y-i[u-1].y,c.z-i[u-1].z));let h=a(c.w,c.t);o=h.length,h.forEach(([d,f],m)=>{t.push(d,c.y+c.ny*f,c.z+c.nz*f),n.push(m<=10?d:d+9,r)})});for(let c=0;c<i.length-1;c++)for(let u=0;u<o;u++){let h=c*o+u,d=c*o+(u+1)%o,f=h+o,m=d+o;s.push(h,d,f,d,m,f)}for(let[c,u]of[[0,1],[(i.length-1)*o,0]])for(let h=1;h<o-1;h++)u?s.push(c,c+h+1,c+h):s.push(c,c+h,c+h+1);let l=new Ot;return l.setAttribute("position",new xt(t,3)),l.setAttribute("uv",new xt(n,2)),l.setIndex(s),l.computeVertexNormals(),l}function Gp(i,e,t,n,s=150){let r=Math.asin(Ut(.98,(i+.25)/t)),a=-(e-.12)+n*In(r),o=[oi(0,i-.3,e+.02),oi(0,i,e)];for(let u=0;u<=26;u++){let h=r+(2*We-2*r)*u/26;o.push(oi(0,t*mn(h),-a+n*In(h)))}o.push(oi(0,-i,e),oi(0,-i+.3,e+.02));let l=new Gs(o,!1,"centripetal"),c=[];for(let u=0;u<=s;u++){let h=l.getPointAt(u/s),d=l.getTangentAt(u/s),f=-d.z,m=d.y;f*h.y+m*(h.z+a)<0&&(f=-f,m=-m),c.push({y:h.y,z:h.z,ny:f,nz:m,ty:d.y,tz:d.z,f:u/s})}return c.len=l.getLength(),c.back=-a-n,c}var cs=(i,e,t=0)=>(i.position.set(i.position.x,e.y+e.ny*t,e.z+e.nz*t),i.quaternion.setFromRotationMatrix(new Mt().makeBasis(oi(1,0,0),oi(0,e.ty,e.tz),oi(0,e.ny,e.nz))),i);function Wp(i,e,{w0:t,w1:n,t0:s=.32,t1:r=.22,mat:a,metal:o,hole:l=328966,keepers:c=2,buckle:u=!0,crown:h=.03,shape:d}){let f=_=>{let p=Ut(_,1-_)*2,M=Ut(1,p/.55);return(t+(n-t)*M*M*(3-2*M))*(d?d(_):1)},m=_=>s+(r-s)*Ut(1,Ut(_,1-_)*2/.4);i.add(me(yo(e.map(_=>({..._,w:f(_.f),t:m(_.f)})),h),a));let y=e.length-1,g=_=>e[os(_*y)];if(!u)return;let x=e.filter(_=>_.f>.27&&_.f<.5).map(_=>({..._,y:_.y+_.ny*(r+.02),z:_.z+_.nz*(r+.02),w:f(_.f)*.97*Ut(1,.55+.45*Vc(Ut(1,(_.f-.27)/.025))),t:r}));i.add(me(yo(x,h),a));for(let _ of[.335,.372].slice(0,c)){let p=me(wt(n+.22,.5,.08,r*2+.3,.07),a);i.add(cs(p,g(_),0))}let v=g(.475),b=new Qe;b.add(me(Wc(n+.44,.92,.2,.15,.2,.05),o));let S=Nt(.15,.84,.12,.05,o,0,0,.16);b.add(S),cs(b,v,.12),i.add(b);let A=st(l,{roughness:.9},"hole");for(let _=0;_<7;_++){let p=me(wt(.42,.17,.08,.03,.01,1,6),A);i.add(cs(p,g(.53+_*.032),.008+h*n))}}function h_(i,e,t,n,s){let r=[],a=[],o=os(e.len/.62),l=e.length-1,c=(f,m,y,g,x)=>{let v=new sn;v.position.x=m,cs(v,y,x),v.updateMatrix(),f.applyMatrix4(v.matrix),g.push(f)};for(let f=0;f<o;f++){let m=(f+.5)/o,y=e[os(m*l)],g=e[os(Ut(1,(f+1)/o)*l)],x=Ut(m,1-m)*2,v=t*(1-.16*Ut(1,x/.6));if(!(m>.43&&m<.57)){c(new yi(v*.4,.5,.3,4,.09),0,y,r,-.14);for(let S of[-1,1])c(new yi(v*.285,.58,.3,4,.07),S*v*.35,g,a,-.15)}}i.add(me(Ps(r),n),me(Ps(a),s));let u=e[os(.5*l)],h=me(wt(t*.86,2.7,.12,.36,.1),s);i.add(cs(h,u,-.12));let d=Hn(1.1,"#5a5c62","#8a1a22");d.rotation.set(0,0,0),cs(d,u,.075),d.rotateZ(We),i.add(d)}function d_(i,e,t,n,s,r,a=.07){let o=[e+t,n],l=fo(...o),c=Ip(o[1],o[0])-r_(Ut(1,i/l)),u=[],h=(b,S,A,_,p)=>{for(let M=1;M<=p;M++)u.push([b+(A-b)*M/p,S+(_-S)*M/p])};for(let b=0;b<=20;b++){let S=c*b/20;u.push([i*In(S),i*mn(S)])}let d=u.at(-1),f=Vc(i*i-e*e)-.06;h(...d,o[0],o[1]-.1,14),u.push([o[0]-.05,o[1]-.02],[o[0]-.12,o[1]],[e+.1,n],[e+.02,n-.05]),h(e,n-.1,e,f,10);let m=Ip(f,e);for(let b=1;b<=12;b++){let S=m+(We/2-m)*b/12;u.push([fo(e,f)*In(S),fo(e,f)*mn(S)])}let y=u,g=[...y,...y.slice(0,-1).reverse().map(([b,S])=>[-b,S]),...y.slice(1).map(([b,S])=>[-b,-S]),...y.slice(1,-1).reverse().map(([b,S])=>[b,-S])],x=new wn(new Nn(g.map(b=>new Se(...b))),{depth:s-2*a,bevelEnabled:!0,bevelSize:a,bevelThickness:a,bevelSegments:4});x.translate(0,0,-s/2+a);let v=x.attributes.position;for(let b=0;b<v.count;b++){let S=ls(0,as(v.getY(b))-i*.55);v.setZ(b,v.getZ(b)-r*S*S)}return rr(x,.55)}var qp=(i,e,t)=>{let n=new Qe;n.position.z=t,n.rotation.y=We,n.add(me(xo(Yt([[0,.16],[e*.72,.15],[e*.8,.1],[e,.06],[e,-.1]])),Hi(789518))),n.add(me(xo(Yt([[e*.62,.165],[e*.66,.17],[e*.68,.155]])),Pt(9080212)));for(let[s,r,a]of[[-.2,0,1495136],[.2,0,1495136],[0,0,2763312]]){let o=me(new hn(.09,24),a===2763312?Hi(a):Vi(a,.9),s,r,.166);n.add(o)}for(let s of[-.18,.18])n.add(Zt(.07,.07,.05,Pt(14201956),s,-e*.5,.15).rotateX(We/2));i.add(n)},f_=(i,e,t,n,s,r)=>{let a=me(Wh(t,26,t*.1,n,.03),s);if(a.rotation.y=We/2,a.position.x=e+n/2,i.add(a),i.add(Zt(t*.55,t*.7,.14,s,e-.04,0,0).rotateZ(We/2)),r){let o=Zt(t*.62,t*.62,.03,r,e+n,0,0);o.rotation.z=We/2,i.add(o)}};function uo(i,e){let t=new Qe,n=new Qe;t.add(n);let s=e.T,r=s/2,a=e.metal||Pt(4079168,.26),o=e.bracelet?Pt(13883099,.3):kh(e.colors?.[0].c??1513242);if(e.lug&&n.add(me(d_(e.R*(e.lug.k||.97),e.lug.lx,e.lug.lw,e.lug.Ly,s*.56,e.lug.bend,.08),a)),n.add(me(xo(Yt([[0,-r+.02],[e.R*.8,-r+.02],[e.R*.9,-r+.14],[e.R*.985,-s*.24],[e.R,-s*.1],[e.R,s*.16],[e.R*.985,s*.28],...e.rim||[[e.gr+.1,r-.02],[e.gr+.04,r],[e.gr,r-.03],[e.gr-.02,r-.1]]])),e.lug&&!e.rimM?a:e.rimM||a)),e.coin&&n.add(me(Wh(e.R*1.02,60,.07,.22,.04).translate(0,0,r-.13),e.coin)),n.add(me(u_(e.gr,e.rise??.05),zc(Op(String(i.id)),e.lum??1),0,0,r-.035)),e.crown&&f_(n,e.R*.97,e.crown[0],e.crown[1],e.crownM||a,e.cap),e.guard)for(let u of[-1,1])n.add(Nt(.34,.5,.4,.12,a,e.R*1,u*.55,-.02).rotateZ(-u*.5));if(e.ticks)for(let u=0;u<12;u++){let h=u/12*We*2,d=me(new Sn(.035,.16,.012),st(657931,{roughness:.7}),(e.R+e.gr)/2*mn(h),(e.R+e.gr)/2*In(h),r-.022);d.rotation.z=-h,n.add(d)}qp(n,e.R*.62,-r+.02);let l=Gp(e.lug?e.lug.Ly-.12:e.R*.94,e.sz??-.12,e.a||3.15,e.b||2.7);e.bracelet?h_(n,l,e.bracelet,Pt(14869736,.12),o):Wp(n,l,{w0:e.w0,w1:e.w1,mat:o,metal:e.buckle||Pt(12172483,.2),...e.strap||{}}),e.dress&&e.dress(n,l,o,a);let c=e.colors?.length>1?e.colors.map(u=>({c:u.c,set(){o.color.set(u.c),u.m!==void 0&&a.color.set(u.m)}})):null;return{g:t,body:n,colors:c,wear:!0,back:l.back,spots:[{k:"Display|Single Touch Display|Single touch Display",at:[e.R*.68,-e.R*.68,r-.1],n:[0,0,1]},{k:"Heart rate chip|G-Sensor",at:[0,0,-r-.1],n:[0,0,-1]},{k:"Battery",at:[e.R,0,0],n:[1,0,.15]},{k:"Material",at:[e.w0*.3,l[34].y,l[34].z],n:[.2,l[34].ny,l[34].nz]}]}}function ho(i,e){let t=new Qe,n=new Qe;t.add(n);let s=e.T,r=s/2,a=e.metal,o=kh(e.colors?.[0].c??1513242);e.tail&&n.add(me(wt(e.tail.w,e.tail.h,e.tail.r,s*.62,.14),e.tail.m||o,0,0,-s*.1)),n.add(me(wt(e.W,e.H,e.r,s,e.bev??.22,7,24),a));let l=e.gw,c=e.gh;n.add(me(wt(l,c,e.gr,.14,.06,5,24),Hi(328966),e.gx||0,e.gy||0,r-.035)),n.add(me(Gh(l-.1,c-.1,e.gr-.05),zc(Op(String(i.id))),e.gx||0,e.gy||0,r+.037)),e.dress&&e.dress(n,a,o,r),qp(n,Ut(e.W,e.H)*.38,-r+.02);let u=Gp(e.sy??e.H/2-.02,e.sz??-.14,e.a||3.1,e.b||2.65);return Wp(n,u,{w0:e.w0,w1:e.w1,mat:o,metal:e.buckle||Pt(10132900,.2),...e.strap||{}}),e.after&&e.after(n,u,o),{g:t,body:n,wear:!0,back:u.back,spots:[{k:"Display|Single Touch Display|Single touch Display",at:[e.W*.4,-e.H*.36,r],n:[0,0,1]},{k:"Heart rate chip|G-Sensor",at:[0,0,-r-.1],n:[0,0,-1]},{k:"Battery|GPS",at:[e.W/2,-.2,0],n:[1,0,.15]},{k:"Material",at:[e.w0*.3,u[36].y,u[36].z],n:[.2,u[36].ny,u[36].nz]}]}}var Fp=i=>st(i,{roughness:.6,normalMap:Oi(c_("twill",8,1),.8,.8)},"rubber"),p_={89:i=>uo(i,{R:2.18,T:1.08,gr:2.12,rise:.07,metal:Pt(14080478,.16),rimM:Pt(14080478,.16),coin:Pt(14277857,.16),lug:{k:1,lx:1.02,lw:.36,Ly:2.5,bend:.16},crown:[.3,.3],guard:1,bracelet:2,a:3.15,b:2.75}),91:i=>{let e=Pt(5789786,.34);return uo(i,{R:2.31,T:1.16,gr:1.84,rise:.04,metal:e,rim:[[2.22,.56],[1.96,.585],[1.88,.58],[1.84,.54],[1.82,.46]],ticks:1,lug:{lx:1.13,lw:.34,Ly:2.55,bend:.13},crown:[.24,.26],w0:2.2,w1:2,colors:[{c:1579035,m:5789786},{c:14277597,m:12172482}]})},92:i=>{let e=Pt(3289652,.28);return uo(i,{R:2.3,T:1.29,gr:2.2,rise:.06,metal:e,lug:{lx:1.14,lw:.36,Ly:2.68,bend:.15},crown:[.3,.28],cap:st(789518,{roughness:.4}),w0:2.24,w1:2,colors:[{c:1447449,m:3289652},{c:10989755,m:13027791}],dress(t,n,s){for(let r of[.055,.945])for(let a of[0,1]){let o=n[os((r+(r<.5?1:-1)*a*.03)*150)],l=me(wt(a?2.1:.8,a?.06:.9,.03,.1,.03,2,6),s);cs(l,o,a?0:.055),t.add(l)}}})},93:i=>{let e=Pt(4079168,.2);return uo(i,{R:2.08,T:1.17,gr:2,rise:.11,rim:[[2.06,.42],[2.03,.47],[2,.46]],metal:e,lug:{k:.93,lx:1.02,lw:.17,Ly:2.16,bend:.1},crown:[.17,.1],w0:2,w1:1.9,a:3,b:2.6,colors:[{c:2303017,m:4079168},{c:14995382,m:14201996},{c:15382980,m:14395302}]})},87:i=>{let e=uo(i,{R:2.35,T:1.27,gr:2.27,rise:.1,rim:[[2.33,.46],[2.29,.52],[2.27,.5]],metal:tn(789518,{roughness:.22,clearcoat:.6}),w0:2.15,w1:2,sz:-.2,a:3.1,b:2.6,colors:[{c:1381655}]});return e.g.traverse(t=>{t.material?.name==="rubber"&&(t.material=Fp(1381655))}),e},95:i=>ho(i,{W:4.3,H:4.72,r:1,T:1.7,bev:.34,gw:3.72,gh:4.2,gr:.72,metal:st(2894894,{roughness:.42,metalness:.35}),tail:{w:2.9,h:5.7,r:.7,m:st(2368550,{roughness:.5,metalness:.3})},sy:2.75,sz:-.32,w0:2.3,w1:2,a:3.45,b:2.8,strap:{t0:.36,t1:.27},dress(e,t,n,s){e.add(Nt(.2,.8,.42,.09,tn(13637142,{roughness:.25,clearcoat:.6}),2.17,.85,0),Nt(.2,.8,.42,.09,Pt(5921632),2.17,-.75,0)),e.add(me(Wc(4.02,4.5,.86,.13,.1,.03).translate(0,0,s-.07),Pt(4868944,.3)))},after(e,t){let n=kh(6121068);e.add(me(yo(t.filter(s=>s.f>.03&&s.f<.25||0).map(s=>({...s,w:.34,t:.1,y:s.y+s.ny*.1,z:s.z+s.nz*.1})),.02),n),me(yo(t.filter(s=>s.f>.76&&s.f<.97).map(s=>({...s,w:.34,t:.1,y:s.y+s.ny*.1,z:s.z+s.nz*.1})),.02),n))}}),96:i=>ho(i,{W:3.8,H:4.4,r:1.08,T:1.04,bev:.42,gw:3.42,gh:4.02,gr:.9,metal:st(4868684,{metalness:.9,roughness:.34}),sy:2.12,sz:-.1,w0:2.75,w1:2.2,a:3,b:2.6,strap:{keepers:1,t0:.3,t1:.24},dress(e,t){let n=me(Wh(.32,40,.03,.22,.03),t,1.98,.82,0);n.rotation.y=We/2,e.add(n);let s=me(new Mn(.22,.035,10,40),Vi(12587040,.5),2.1,.82,0);s.rotation.y=We/2,e.add(s),e.add(Nt(.06,1.1,.3,.03,t,1.89,-.65,0))}}),88:i=>ho(i,{W:2.06,H:4.2,r:.46,T:1.1,bev:.3,gw:1.8,gh:3.62,gr:.22,gy:.02,metal:Pt(14080220,.22),sz:-.12,w0:2.02,w1:1.8,a:2.75,b:2.5,sy:2,strap:{keepers:1}}),90:i=>{let e=ho(i,{W:2.27,H:4.17,r:.34,T:1.1,bev:.28,gw:2.12,gh:3.22,gr:.12,gy:.38,metal:tn(1052690,{roughness:.2,clearcoat:.5}),sz:-.12,w0:2,w1:1.85,a:2.75,b:2.5,sy:2,strap:{keepers:1},dress(t,n,s,r){t.add(me(wt(2.29,.82,.3,1.12,.28),st(15129803,{metalness:.85,roughness:.26}),0,-1.68,.02));let a=Wt(512,160,l=>{l.strokeStyle="#3a3630",l.lineWidth=6,l.lineJoin="round",l.beginPath(),[[20,80],[130,80],[150,60],[170,100],[190,40],[214,80],[238,80],[262,16],[290,146],[310,70],[330,80],[356,58],[376,96],[392,80],[492,80]].forEach(([c,u],h)=>h?l.lineTo(c,u):l.moveTo(c,u)),l.stroke()}),o=new Xn({map:a,transparent:!0,polygonOffset:!0,polygonOffsetFactor:-2});o.name="decal",t.add(me(new zt(1.5,.47),o,0,-1.68,.5820000000000001))}});return e.g.traverse(t=>{t.material?.name==="rubber"&&(t.material=Fp(1710621))}),e},94:i=>Np(i,1.98,4.75,1.72,4.5),131:i=>Np(i,1.92,4.75,1.62,4.36)};function Np(i,e,t,n,s){return ho(i,{W:n+.1,H:s+.1,r:(n+.1)/2,T:1.15,bev:.3,gw:n,gh:s,gr:n/2,metal:tn(855311,{roughness:.2,clearcoat:.7}),tail:{w:e,h:t+.34,r:e/2},sz:-.16,sy:t/2-.12,w0:1.62,w1:1.5,a:2.95,b:2.45,strap:{buckle:!1,t0:.3,t1:.22},after(r,a,o){for(let u=0;u<9;u++)r.add(cs(Zt(.09,.09,.03,st(263173,{roughness:1}),0,0,0,20),a[os((.56+u*.028)*150)],.035)),r.children.at(-1).rotateX(We/2);let c=a.filter(u=>u.f>.28&&u.f<.52).map(u=>({...u,y:u.y+u.ny*.24,z:u.z+u.nz*.24,w:1.5,t:.22}));r.add(me(yo(c,.03),o)),r.add(cs(me(wt(2,.6,.12,.8,.16),o),a[os(.31*150)],.02))}})}var Xp=(i,...e)=>{for(let[,t]of i.secs)for(let n of t)if(Array.isArray(n)&&e.some(s=>n[0].startsWith(s)))return n[1]};function m_(i){let e=i.size,t=[...(Xp(i,"Dimension")||"").matchAll(/(\d+)\s*\(W\)\s*x\s*(\d+)\s*\(D\)\s*x\s*(\d+)\s*\(H\)\s*\((with|without)/g)].map(j=>[j[4],+j[1]/10,+j[2]/10,+j[3]/10]),n=t.find(j=>j[0]==="without"),s=t.find(j=>j[0]==="with"),r=n?.[1]||e*2.24,a=n?.[3]||e*1.29,o=Ut(n?.[2]||7.6,9),l=s?ls(s[3]-a,3):e*.15,c=s?.[2]||e*.45,u=new Qe,h=new Qe;u.add(h),h.position.y=l+a/2;let d=st(1381914,{metalness:.55,roughness:.38},"frame"),f=st(2237222,{roughness:.6,metalness:.15,normalMap:Oi(go(),.05,.05)},"back"),m=st(328966,{roughness:.8}),y=e>60?.9:e>35?.8:.95,g=y+(e>35?.7:1.1),x=o/2;h.add(me(wt(r,a,.5,1.5,.18),d,0,0,x-.75));let v=zc(Vp("tv-"+i.a,[.24,.25,.52,.3],.2));v.userData.k=1,h.add(me(wt(r-.5,a-.5,.35,.1,.03,2),Hi(394759),0,0,x)),h.add(me(Gh(r-2*y,a-y-g,.15),v,0,(g-y)/2,x+.1));let b=Hn(r*.062,"#d6d8dc","#ff2433");b.position.set(0,-a/2+g*.52,x+.11),b.scale.setScalar(Ut(1,g*.75/(r*.062*.3125))),h.add(b);let S=me(new hn(.12,20),Vi(15073298,1.4),r*.46,-a/2+g*.5,x+.11);h.add(S);let A=r*(e>60?.62:.74),_=a*(e>60?.46:.62),p=-a*(e>60?.22:.13),M=o-1.5;h.add(me(wt(A,_,2.2,M+.5,Ut(1.2,M*.45),5),f,0,p,x-1.15-M/2)),h.add(me(wt(r-.7,a-.7,.5,.2,.05,2),f,0,0,x-1.52));let D=x-1.4-M,w=[],R=os(A/1.6);for(let j=0;j<3;j++)for(let he=0;he<R;he++){if(as(he-R/2)<2)continue;let Le=new yi(1,.22,.06,2,.03);Le.translate((he-(R-1)/2)*1.6*.9,p+_*.36-j*.75,D),w.push(Le)}h.add(me(Ps(w),m));let I=e>60?20:e>39||e>30?10:5;h.add(me(wt(I*2+5,I*1.6+4,1,.5,.2),f,0,p-_*.06,D));for(let j of[-1,1])for(let he of[-1,1]){let Le=Zt(.55,.55,.3,Pt(7040371,.4),j*I,p-_*.06+he*I*.66,D-.26,28);Le.rotation.x=We/2,h.add(Le);let Y=Zt(.28,.28,.32,m,j*I,p-_*.06+he*I*.66,D-.27,20);Y.rotation.x=We/2,h.add(Y)}let L=-A*.36,N=new Qe;N.position.set(L,p-_*.1,D),N.rotation.y=We,h.add(N);let O=Ut(_*.62,20);N.add(me(wt(4.2,O,.5,.3,.1),st(723725,{roughness:.5}),0,0,.02));let W=Pt(12106690,.3),k=O/8;["h","h","h","u","u","l","a","o"].forEach((j,he)=>{let Le=O/2-k*(he+.5),Y=Ut(1,k/1.7);if(j==="a"){let _e=Zt(.45*Y,.45*Y,1,W,0,Le,.5,24);_e.rotation.x=We/2,N.add(_e)}else N.add(Nt((j==="h"?1.7:j==="u"?1.4:1.6)*Y,(j==="l"?1.3:.62)*Y,.3,.08,W,0,Le,.16)),N.add(Nt((j==="h"?1.4:j==="u"?1.15:1.2)*Y,(j==="l"?1:.36)*Y,.31,.06,m,0,Le,.17))});let q=Hn(Ut(r*.12,12),"#8d9096","#d0202c");q.rotation.y=We,q.position.set(0,a*.36,x-1.63),h.add(q),/DVD/i.test(i.name+i.desc)&&h.add(Nt(.3,13,.5,.1,st(394759),r/2-.02,-a*.05,x-1),Nt(.32,13.6,1.1,.2,f,r/2-.12,-a*.05,x-1));let V=e>80?Pt(5592925,.35):st(1710878,{metalness:.5,roughness:.4},"frame"),Q=(j,he,Le,Y,_e,be,ie,ne)=>{let Ae=oi(j,he,Le),je=oi(Y,_e,be),Fe=Ae.distanceTo(je),qe=me(wt(ie,Fe+ne,ne*.45,ne,ne*.3),V);qe.position.copy(Ae).lerp(je,.5),qe.quaternion.setFromUnitVectors(oi(0,1,0),Ae.clone().sub(je).normalize()),u.add(qe)};for(let j of[-1,1]){let he=j*r*(e>80?.44:.37);if(e>80)u.add(Nt(7,l+1.5,3.2,.8,V,he,l/2+.4,0),Nt(13,1.4,3,.5,V,he,.75,c*.3),Nt(13,1.4,3,.5,V,he,.75,-c*.3),Nt(3,1.3,c*.8,.5,V,he,.8,0));else{let Le=e>45?2.2:2,Y=e>35?1.1:1.5,_e=l*(e>60?1.1:.62);for(let be of[-1,1])Q(he,l+1.6,0,he+j*_e,Y*.5,be*(c/2-1.2),Le,Y),u.add(Nt(Le*.8,.3,2,.12,m,he+j*_e,.16,be*(c/2-1.2)));u.add(Nt(Le*1.5,2.4,3,.5,V,he,l+.9,0))}}return{g:u,body:h,act:{k:"power",on:!0,set(j){this.on=j,this.to=j?1:0}},tick(j){let he=this.act;he.to!==void 0&&(v.emissiveIntensity+=(he.to*v.userData.k-v.emissiveIntensity)*(1-Math.exp(-j*8)))},scr:v,W:r,H:a,spots:[{k:"Resolution",at:[r*.4,l+a*.82,x],n:[0,0,1]},{k:"Connector",at:[L,l+a/2+p,D-.4],n:[0,0,-1]},{k:"Output Power",at:[r*.3,l+1,x-1],n:[0,-.2,1]},{k:"Dimension",at:[r/2,l+a*.55,0],n:[1,0,0]}]}}function g_(i){let[e,t,n]=(Xp(i,"Dimension").match(/\d+(\.\d+)?/g)||[241,170,10]).slice(0,3).map(v=>v/10),s=[110,130].includes(i.id),r=i.id===111,a=e<21,o=new Qe,l=new Qe;o.add(l),l.position.y=t/2;let c=r?st(12830153,{metalness:.85,roughness:.38}):st(s?15330028:1842207,{roughness:.46,metalness:s?0:.2,normalMap:Oi(go(),.3,.3)}),u=n/2,h=a?.95:1.05;l.add(me(wt(e,t,h,n,Ut(n*.42,.34),7,20),c)),l.add(me(wt(e-.74,t-.74,h-.35,.08,.03,3,20),Hi(s?15921907:394759),0,0,u));let d=Ut(e-1.7,(t-1.9)*1.6),f=zc(Vp("tab-"+i.a,[.57,.1,.4,.22],.13));l.add(me(Gh(d,d/1.6,.06),f,0,0,u+.042));let m=(v,b,S,A)=>{let _=new Qe;_.position.set(v,b,S*(u+(S>0?.042:0))),S<0&&(_.rotation.y=We),_.add(Zt(A*1.35,A*1.35,.08,Pt(7303543,.3),0,0,0,40).rotateX(We/2),Zt(A,A,.1,Hi(329228),0,0,0,40).rotateX(We/2)),l.add(_)};{let v=me(new hn(.13,24),Hi(1052696),0,t/2-.5,u+.043);l.add(v)}let y=/rear/i.test(JSON.stringify(i.secs));y&&m(e/2-1.5,t/2-1.3,-1,.33);let g=Hn(e*.2,s||r?"#1b1b1e":"#d9dade",s||r?void 0:"#ff2433");g.rotation.y=We,g.position.z=-u-.005,l.add(g);let x=st(328966,{roughness:.9});for(let v=0;v<7;v++)for(let b of[-1,1])l.add(Nt(.11,.75,.04,.05,x,b*(e*.36)+(v-3)*.24,-t*.4,-u,2));return l.add(Nt(.12,1.7,n*.3,.05,c,e/2,t*.22,0),Nt(.12,.7,n*.3,.05,c,e/2,t*.34,0)),l.add(Nt(.1,.85,.3,.08,x,e/2,-t*.1,0),Zt(.18,.18,.1,x,e/2,-t*.22,0,24).rotateZ(We/2)),{g:o,body:l,scr:f,lean:-.22,colors:null,spots:[{k:"Display Size|Display",at:[e*.41,t*.52,u],n:[0,0,1]},y?{k:"Camera",at:[e/2-1.5,t-1.3,-u],n:[0,0,-1]}:{k:"Camera",at:[.75,t-.5,u],n:[0,0,1]},{k:"Operating System",at:[-e*.25,t*.3,u],n:[0,0,1]},{k:"Connector|Connectivity|Connection|External Expansion",at:[e/2,t*.4,0],n:[1,0,0]}]}}function Oh(i,e,t,{caps:n=!0,light:s=!1}={}){let r=new Qe,a=tn(1052691,{roughness:.3,clearcoat:.5},"shell"),o=wt(t,e,1.3,i,.3,4,14);o.rotateY(We/2),r.add(me(o,a,0,e/2+.3,0));let l=st(1776415,{roughness:.55,metalness:.5,map:Oi(zp("#8a8a92","#0a0a0c","mh"),1,1),normalMap:Oi(kp(),1,1)},"grill"),c=wt(i-2.4,e-1.5,.7,.5,.2,3,10),u=c.attributes.uv,h=c.attributes.position;for(let v=0;v<h.count;v++)u.setXY(v,h.getX(v)*2.2,h.getY(v)*2.2);r.add(me(c,l,0,e/2+.3,t/2-.14));let d=wt(i-2.4,t*.72,.8,.1,.04,2,10),f=d.attributes.uv,m=d.attributes.position;for(let v=0;v<m.count;v++)f.setXY(v,m.getX(v)*2.2,m.getY(v)*2.2);let y=Hn(4.4,"#e6e7ea","#ff2433");y.position.set(i*.4,e/2+.3,t/2+.115),r.add(y);let g=me(new hn(.14,20),Vi(15073298,2),-i*.43,e/2+.3,t/2+.115);if(r.add(g),s){let v=Wt(256,96,S=>{S.fillStyle="#ff3b30",S.font="700 80px ui-monospace,monospace",S.textAlign="center",S.textBaseline="middle",S.fillText("bt",128,52)}),b=new Xn({color:0,emissive:16777215,emissiveMap:v,emissiveIntensity:1.6,transparent:!0,alphaMap:v});b.name="glow",r.add(me(new zt(3.2,1.2),b,0,e/2+.3,t/2+.115))}if(n)for(let v=0;v<4;v++){let b=Zt(.42,.42,.16,st(2829361,{roughness:.35,metalness:.4}),i/2+.02,e/2+.3+(1.5-v)*1.12,0,32);b.rotation.z=We/2,r.add(b)}for(let v of[-.36,.36])r.add(Nt(6,.4,t*.6,.15,st(460552,{roughness:.9}),v*i,.2,0));let x=me(wt(12,e*.5,.4,.2,.08),st(394759,{roughness:.5}),0,e/2+.3,-t/2);return r.add(x),[-4,-2,0,2,4].forEach((v,b)=>r.add(b%2?Zt(.35,.35,.2,Pt(12106690),v,e/2+.3,-t/2-.1,24).rotateX(We/2):Nt(1.3,.6,.2,.08,Pt(12106690),v,e/2+.3,-t/2-.1))),r}var x_={102:()=>({g:Oh(80,6,6),spots:Hh(80,6,6)}),103:()=>({g:Oh(75,5.8,6,{light:!0}),spots:Hh(75,6,6)}),104:()=>{let i=new Qe,e=Oh(75,6.1,6,{light:!0});e.position.z=13,i.add(e);let t=new Qe;t.position.set(-24,0,-8),i.add(t);let n=st(1513242,{roughness:.68,normalMap:Oi(go(),.4,.4)},"wood");t.add(Nt(20,25,20,.6,n,0,14.6,0));for(let l of[-7.4,7.4])for(let c of[-7.4,7.4])t.add(Zt(1.1,.9,2.2,Pt(13817306,.18),l,1.1,c,40));let s=me(xo(Yt([[2.6,-1.6],[2.7,0],[3.1,.32],[3.5,.3],[3.6,0]])),Hi(1052691),0,19.4,-10);s.rotation.y=We,t.add(s);let r=me(new hn(2.65,40),st(0,{roughness:1}),0,19.4,-10.01);r.rotation.y=We,t.add(r);let a=Hn(6,"#c9cbd0","#ff2433");a.position.set(0,5.4,10.02),t.add(a);let o=me(wt(9,8,.4,.2,.06),st(657932,{roughness:.45}),0,8,-10);return t.add(o),{g:i,spots:[...Hh(75,6,6,13).slice(0,2),{k:"Dimension|Dimensions",at:[-24,21,2],n:[0,.2,1]},{k:"Bluetooth|Weight",at:[20,6.4,13],n:[0,1,.3]}]}},132:()=>{let i=new Qe,e=st(1513242,{metalness:.8,roughness:.36,normalMap:Oi(go(),.6,.6)},"alu"),t=wt(6.8,6.8,1.25,5.3,.16,4,16);t.rotateX(-We/2),i.add(me(t,e,0,2.85,0));let n=wt(6.3,6.3,1.05,.3,.08,3,14),s=n.attributes.uv,r=n.attributes.position;for(let u=0;u<r.count;u++)s.setXY(u,r.getX(u)*1.25,r.getY(u)*1.25);n.rotateX(-We/2),i.add(me(n,st(1776415,{roughness:.6,metalness:.5,map:Oi(zp("#77777e","#070708","mh2"),1,1),normalMap:Oi(kp(),1,1)}),0,5.46,0));let a=Wc(6.62,6.62,1.18,.14,.12,.03);a.rotateX(-We/2),i.add(me(a,Pt(14869736,.15),0,5.44,0));let o=Hn(3.6,"#eceef1","#ff2433");o.position.set(0,2.6,3.41),i.add(o);let l=Hn(3.6,"#121214");l.position.set(0,2.6,3.411),l.visible=!1,i.add(l);let c=Hn(3.6,"#fdfdfe","#fdfdfe");return c.position.copy(o.position),c.visible=!1,i.add(c),i.add(Nt(6,.3,6,.1,st(460552,{roughness:.9}),0,.15,0)),i.add(Nt(1,.42,.1,.1,st(328966),-1.4,1.2,-3.4),Zt(.2,.2,.1,st(328966),0,1.2,-3.4,20).rotateX(We/2),Nt(.9,.22,.1,.06,st(328966),1.4,1.2,-3.4)),{g:i,colors:[[1513242,0],[13619670,1],[1615068,2],[14160246,2]].map(([u,h])=>({c:u,set(){e.color.set(u),o.visible=!h,l.visible=h===1,c.visible=h===2}})),spots:[{k:"Output",at:[0,5.7,0],n:[0,1,.2]},{k:"Bluetooth",at:[1.8,3.6,3.4],n:[0,0,1]},{k:"Connection",at:[0,1.2,-3.45],n:[0,0,-1]},{k:"Housing",at:[3.4,3,0],n:[1,0,0]}]}},84:()=>y_()},Hh=(i,e,t,n=0)=>[{k:"Output Power|Output|Frequency response|Frequency Response",at:[-i*.2,e*.7,n+t/2],n:[0,0,1]},{k:"USB Port|Power supply|Power Supply",at:[0,e/2,n-t/2],n:[0,0,-1]},{k:"Dimension|Dimensions",at:[i/2,e*.7,n],n:[1,.1,0]},{k:"Weight",at:[i*.2,e+.2,n],n:[0,1,.2]}];function y_(){let i=new Qe,e=tn(855823,{roughness:.28,clearcoat:.7},"shell"),t=st(987409,{roughness:.42},"lattice"),n=Pt(15001322,.12),s=[[3.35,.7],[3.75,2],[4.35,4.2],[4.8,6.6],[5,8.8],[4.98,10.1]],r=new Gs(s.map(([y,g])=>oi(y,g,0))),a=y=>{let g=r.getPoint(y);return[g.x,g.y]};i.add(me(Yt([[0,0],[3.3,0],[3.5,.12],[3.52,.7],[3.3,.95],[3,.95]]),e)),i.add(me(Yt([[4.7,9.75],[5.02,9.8],[5.06,10],[5.06,10.35],[5,10.5],[4.8,10.5]]),n)),i.add(me(Yt([[4.9,10.45],[4.96,10.5],[4.9,11.6],[4.62,12.7],[4.25,13.5],[4.1,13.62],[3.7,13.5],[3.2,13.1],[1.9,12.95],[0,12.95]]),e)),i.add(me(Yt([[2.9,13.12],[2.8,13.32],[2.5,13.3],[2,13.02],[.9,13.1],[0,13.5]]),st(1974306,{roughness:.3,metalness:.5}))),i.add(me(Yt([[.25,14.6],[1.1,14.75],[1.6,15],[1.6,15.2],[0,15.2]]),n));for(let y=0;y<4;y++){let g=y*We/2+We/4,x=Nt(.55,1.6,.5,.15,e,3.75*In(g),14.1,3.75*mn(g));x.rotation.y=-g,i.add(x)}i.add(me(Yt([[2.6,14.62],[3.9,14.6],[4.02,14.72],[3.9,15.05],[3.2,15.9],[2.3,16.38],[1.8,16.45],[1.7,16.35],[0,16.32]]),e)),i.add(me(Yt([[1.72,16.4],[1.85,16.47],[1.95,16.42]]),n));{let y=Hn(2.2,"#cfd1d5","#ff2433");y.rotation.x=-We/2,y.position.set(0,16.335,0),i.add(y)}let o=34,l=(y,g,x)=>{let v=[];for(let b=0;b<y;b++){let S=[],A=[];for(let p=0;p<=o;p++){let M=p/o,[D,w]=a(M),R=b/y*We*2+g*M,I=.36/D*(1.05+.25*M);[[D+x,-I],[D+x+.05,0],[D+x,I],[D+x-.34,I],[D+x-.34,-I]].forEach(([N,O])=>S.push(N*mn(R+O),w,N*In(R+O)))}for(let p=0;p<o;p++)for(let M=0;M<5;M++){let D=p*5+M,w=p*5+(M+1)%5;A.push(D,w,D+5,w,w+5,D+5)}let _=new Ot;_.setAttribute("position",new xt(S,3)),_.setAttribute("uv",new xt(new Float32Array(S.length/3*2),2)),_.setIndex(A),_.computeVertexNormals(),v.push(_)}return Ps(v)};t.side=Gt,i.add(me(l(9,1.25,0),t),me(l(9,-1.25,-.12),t));let c=Wt(512,512,(y,g,x,v=0)=>{let b=y.createLinearGradient(0,x,0,0);b.addColorStop(0,"#ff6a00"),b.addColorStop(.35,"#ffb020"),b.addColorStop(.7,"#ff7a08"),b.addColorStop(1,"#5a1400"),y.fillStyle=b,y.fillRect(0,0,g,x);for(let S=0;S<26;S++){let A=S*97%g,_=x*(.35+.5*as(mn(S*3.1+v*1.7))),p=40+40*as(mn(S*1.9+v*2.3)),M=y.createRadialGradient(A,_,0,A,_,p*1.3);M.addColorStop(0,"rgba(255,238,140,.85)"),M.addColorStop(1,"rgba(255,150,20,0)"),y.fillStyle=M,y.save(),y.translate(0,_*0),y.fillRect(A-p*1.3,_-p*2,p*2.6,p*4),y.restore()}}),u=st(0,{emissive:16777215,emissiveMap:c,emissiveIntensity:1.5},"flame");i.add(me(new dn(3.6,2.7,8.8,48,1,!0),u,0,5.3,0));let h=new Ys(16747038,60,40,1.8);h.position.set(0,5.5,0),i.add(h);let d=0,f=1,m=1;return{g:i,act:{k:"flame",on:!0,set(y){f=y?1:0,this.on=y}},tick(y){d+=y,m+=(f-m)*(1-Math.exp(-y*5)),c.redraw(d);let g=m*(1.35+.22*mn(d*9)*mn(d*5.3)+.12*mn(d*17));u.emissiveIntensity=g,h.intensity=45*g},spots:[{k:"Output",at:[0,13.9,3.4],n:[0,.3,1]},{k:"Power Supply",at:[3.4,.6,0],n:[1,0,0]},{k:"Bluetooth",at:[0,16.4,0],n:[0,1,.2]},{k:"Dimension",at:[-4.8,7.5,1.5],n:[-1,0,.4]}]}}function Vh(i){let e=new Qe,t=st(11843258,{metalness:1,roughness:.33,normalMap:Oi(l_(),.12,.02)},"brushed"),n=st(1776414,{roughness:.42},"shell"),s=st(723725,{roughness:.8,side:Gt}),r=24.4,a=v=>v.rotateX(-We/2),o=i-5.6,l=wt(r,r,4.6,o,.12,2,20);a(l);let c=l.attributes.position;for(let v=0;v<c.count;v++){let b=.95+.05*(c.getY(v)/o+.5);c.setX(v,c.getX(v)*b),c.setZ(v,c.getZ(v)*b)}e.add(me(l,t,0,o/2+1.4,0)),e.add(me(a(wt(r*.955,r*.955,4.4,1.6,.3)),n,0,.8,0)),e.add(me(a(Wc(r+.5,r+.5,4.8,3.4,3,.25)),n,0,i-4.3,0)),e.add(me(new Sn(r*.72,.1,r*.72),st(131587,{roughness:1}),0,i-4.2,0));let u=new Qe;u.position.set(0,i-1.3,-r*.34),e.add(u);let h=st(2895153,{roughness:.4,metalness:.35});u.add(me(a(wt(r-2.6,r*.86,3.6,.9,.3)),h,0,.45,r*.36));let d=me(a(wt(r+.2,6.2,2.6,1.5,.35)),n,0,i-.95,-r*.5+3);e.add(d);let f=me(a(wt(7.6,2.6,1.2,.22,.08)),Hi(526346),0,1,r*.7);u.add(f);let m=me(new hn(.28,24),Vi(15073298,1.5),0,1.13,r*.7);m.rotation.x=-We/2,u.add(m);let y=Hn(8,"#141416");y.position.set(0,i*.68,r*.493),e.add(y);let g=0,x=0;return{g:e,act:{k:"lid",on:!1,set(v){this.on=v,x=v?1:0}},tick(v){g+=(x-g)*(1-Math.exp(-v*5)),u.rotation.x=-1.45*g},open(v){g=x=v,u.rotation.x=-1.45*v},spots:[{t:0,at:[0,i+.2,r*.36],n:[0,1,.3]},{t:4,at:[r*.47,i*.5,0],n:[1,0,0]},{t:3,at:[0,i-3,r*.5],n:[0,.3,1]}]}}function Up(i,e,t){let n=new Qe,s=i/2,r=tn(986898,{roughness:.24,clearcoat:.6},"shell"),a=tn(15790579,{roughness:.3,clearcoat:.35},"white");n.add(Zt(s*.945,s*.945,e-.9,r,0,e/2,0,96)),n.add(me(Yt([[0,0],[s*.93,0],[s*.97,.2],[s*.97,.9],[s*.9,1]]),r)),n.add(me(Yt([[s*.95,e-1.9],[s,e-1.6],[s*1,e-.5],[s*.97,e-.1],[s*.9,e],[s*.84,e-.25],[s*.82,e-.7],[0,e-.7]]),r));let o=[];for(let S=0;S<64;S++){let A=new yi(s*.3,.5,.1,2,.04);A.rotateY(.5),A.translate(s*.69,e-.42,0),A.rotateY(S/64*We*2),o.push(A)}n.add(me(Ps(o),st(1513242,{roughness:.4}))),n.add(me(Yt([[0,e-.02],[s*.5,e-.04],[s*.54,e-.14],[s*.54,e-.6]]),r));let l=me(new Mn(s*.2,.05,8,60),Vi(5879807,1.6),0,e+0,0);l.rotation.x=We/2,n.add(l);let c=Hn(s*.7,"#dfe1e5","#ff2433");c.rotation.x=-We/2,c.position.set(0,e-.015,s*.36),n.add(c);let u=We*.8,h=e-2.6,d=s*u,f=1.3,m=S=>{let A=S.attributes.position,_=S.attributes.uv;for(let p=0;p<A.count;p++){let M=A.getX(p),D=A.getY(p),w=A.getZ(p);_&&_.setXY(p,M,D);let R=M/s,I=s+w;A.setXYZ(p,I*mn(R),D+h/2+f,I*In(R))}return S},y=(S,A,_,p,M=72,D=60)=>{let w=new zt(S,A,M,D),R=w.attributes.position;for(let I=0;I<R.count;I++){let L=R.getX(I),N=R.getY(I),O=S/2-_,W=A/2-_;if(as(N)>W){let q=as(N)-W,V=O+Vc(ls(0,_*_-q*q));L*=V/(S/2)}let k=Ut(1,Ut(S/2-as(R.getX(I)),A/2-as(N))/.35);R.setXYZ(I,L,N,p-.3*(1-Vc(ls(0,1-(1-ls(0,k))**2))))}return w.computeVertexNormals(),w};for(let S of[0,1]){let A=new Qe;A.rotation.y=S*We+We/2;let _=m(y(d,h,s*.42,.22));_.computeVertexNormals(),A.add(me(_,a)),n.add(A);let p=[],M=t?13:10,D=.52;for(let w=0;w<M;w++)for(let R=0;R<26;R++){let I=-d/2+1+R*D+w%2*D/2;if(!(as(I)>d/2-1.1))for(let L of[1]){let N=-h/2+1.2+w*D,O=I/s,W=new hn(.13,10);W.translate(0,0,s+.232),W.rotateY(O),W.translate(0,N+h/2+f,0),p.push(W)}}A.add(me(Ps(p),st(2500395,{roughness:.9},"hole")))}let g=me(new Mn(.42,.06,8,40),Vi(16777215,1),0,2.6,s*.952);n.add(g);for(let S=0;S<4;S++)n.add(me(new hn(.12,16),Vi(3837439,1.4),0,e*.42+S*1.1,s*.952));let x=1,v=1,b=0;return{g:n,act:{k:"air",on:!0,set(S){this.on=S,x=S?1:0}},tick(S){b+=S,v+=(x-v)*(1-Math.exp(-S*5)),l.material.emissiveIntensity=v*(1.5+.5*mn(b*2))},spots:[{t:0,at:[0,e,0],n:[0,1,.3]},{t:1,at:[s*.9,e*.2,s*.4],n:[.9,0,.4]},{t:2,at:[-s*.9,e*.6,s*.4],n:[-.9,0,.4]}]}}function Bp(i){let e=new Qe,t=16.5,n=7.6,s=tn(1052691,{roughness:.3,clearcoat:.5},"shell"),r=i?tn(16053750,{roughness:.22,clearcoat:.8},"white"):tn(657932,{roughness:.1,clearcoat:1},"gloss");e.add(me(Yt([[0,.9],[t*.93,.9],[t*.985,1.5],[t,2.4],[t,5.6],[t*.985,6.4],[t*.95,6.9],[t*.9,6.95]]),i?v_():s)),e.add(me(Yt([[t*.965,6.55],[t*.955,6.95],[t*.93,7.25],[t*.9,7.36],[0,n-.15]]),r)),e.add(me(Yt([[t*.975,6.5],[t*.985,6.62],[t*.965,6.78]]),Pt(12830412,.2)));let a=new Qe;e.add(a);{let f=We*1.02,m=new dn(t+.28,t+.28,3.7,90,1,!0,-f/2,f);a.add(me(m,i?tn(15330028,{roughness:.35,side:Gt}):tn(1315863,{roughness:.35,side:Gt}),0,4.1,0));let y=new dn(t+.31,t+.31,1.7,40,1,!0,-.38,.76);a.add(me(y,Hi(590339),0,4.2,0))}let o=[];for(let f of[-1,1])for(let m=0;m<4;m++)for(let y=0;y<9;y++){let g=new yi(1.1,.34,.1,1,.04);g.translate(0,3+m*.7,t+.02),g.rotateY(We+f*(.42+y*.085)),o.push(g)}if(e.add(me(Ps(o),st(526346,{roughness:.9}))),i){let f=wt(8.6,13,1.1,.16,.06,3,12);f.rotateX(-We/2),e.add(me(f,st(11118758,{roughness:.4,metalness:.35}),0,7.43,6.6));for(let m of[-1.3,1.3]){let y=me(new Mn(.7,.07,8,40),Pt(15527664,.2),m,7.52,9.6);y.rotation.x=We/2,e.add(y)}}else{let f=wt(5.4,9.5,2.6,.12,.05,3,14);f.rotateX(-We/2),e.add(me(f,st(1776415,{roughness:.3,metalness:.3}),0,7.42,8.2));let m=Zt(1.8,1.8,.4,Pt(10132900,.25),0,7.55,5.6,60);e.add(m);let y=me(new Mn(1.25,.07,8,50),Vi(16777215,1.1),0,7.77,5.6);y.rotation.x=We/2,e.add(y);for(let g of[9.1,11]){let x=me(new Mn(.42,.05,8,30),Vi(16777215,.8),0,7.5,g);x.rotation.x=We/2,e.add(x)}}let l=Hn(9,i?"#141416":"#e8e9ec",i?void 0:"#ff2433");l.rotation.x=-We/2,l.position.set(0,7.5,-5.4),e.add(l);let c=st(1315862,{roughness:.8});for(let f of[-1,1]){let m=Zt(3.3,3.3,1.8,c,f*11,3.3,0,40);m.rotation.z=We/2,e.add(m)}e.add(Zt(1.2,1.2,1.5,c,0,1.2,11,30).rotateZ(We/2));let u=[-1,1].map(f=>{let m=new Qe;m.position.set(f*11.2,.75,10.6);let y=st(2895153,{roughness:.8}),g=st(15311386,{roughness:.5});m.add(Zt(1.3,1.3,.6,g,0,.1,0,30));for(let x=0;x<3;x++)for(let v=0;v<7;v++){let b=new Qe;b.rotation.y=x*We*2/3+(v-3)*.045;let S=me(new dn(.045,.03,7,6),y,4.4,-.25,0);S.rotation.z=We/2-.05,b.add(S),m.add(b)}return e.add(m),m}),h=0,d=0;return{g:e,brushes:u,act:{k:"clean",on:!1,set(f){this.on=f,d=f?1:0}},tick(f){h+=(d*9-h)*(1-Math.exp(-f*3)),u[0].rotation.y+=h*f,u[1].rotation.y-=h*f},spots:[{t:0,at:[0,7.7,5.6],n:[0,1,.2]},{t:1,at:[0,4.2,16.8],n:[0,0,1]},{t:2,at:[-11.2,1,12],n:[-.4,.2,.9]}]}}var v_=()=>tn(15330028,{roughness:.35,clearcoat:.3},"white");function __(){let i=new Qe,e=tn(11012628,{metalness:.85,roughness:.26,clearcoat:.6},"red"),t=tn(16777215,{roughness:.04,transparent:!0,opacity:.22,clearcoat:1,side:Gt},"glass"),n=Pt(13619928,.2),s=tn(986898,{roughness:.3},"shell");i.add(me(Yt([[0,.9],[4.4,.9],[4.75,1.2],[5.25,10.2],[5.35,10.8],[5.2,10.8],[5.1,10.2],[4.6,1.4],[0,1.1]]),t));for(let d=0;d<4;d++){let f=d*We/2+We/4;i.add(Zt(.75,.85,1,st(9277590,{roughness:.6}),4*In(f),.5,4*mn(f),24))}i.add(me(Yt([[5.1,10.5],[5.65,10.6],[5.7,11.8],[5.4,12.4],[5,12.5],[0,12.5]]),tn(10462122,{roughness:.15,transparent:!0,opacity:.55,clearcoat:1},"glass"))),i.add(me(Yt([[5,12.4],[5.25,12.5],[5.3,14.6],[5.1,14.8]]),n));let r=[];for(let d=0;d<360;d++){let f=d/360*We*2,m=5.12-.09*(.5-.5*In(f*60));r.push(new Se(m*In(f),m*mn(f)))}let a=new wn(new Nn(r),{depth:8,bevelEnabled:!0,bevelSize:.12,bevelThickness:.15,bevelSegments:3});a.rotateX(-We/2),i.add(me(rr(a,.5),e,0,14.8,0)),i.add(me(Yt([[5.2,22.9],[5.25,23.05],[5.2,23.5],[4.8,23.9],[4.1,24]]),s)),i.add(me(Yt([[4.3,23.9],[4.2,24.35],[3.6,24.9],[2,25.2],[0,25.3]]),e));let o=new Qe;i.add(o),o.add(Zt(.55,.6,10.5,st(1710621,{roughness:.4}),0,6.6,0,32),Zt(1.1,1.3,1,st(1710621,{roughness:.4}),0,1.8,0,32));let l=Pt(14738150,.15);for(let[d,f,m]of[[2.6,0,.18],[6.6,We/2,-.18]])for(let y of[0,We]){let g=new Nn;g.moveTo(0,-.5),g.quadraticCurveTo(2.6,-.9,3.9,.5),g.quadraticCurveTo(2.2,.55,0,.55);let x=new wn(g,{depth:.08,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:1});x.rotateX(-We/2+m);let v=me(rr(x,.4),l,0,d,0);v.rotation.y=f+y,o.add(v)}let c=Hn(5.2,"#ffffff","#ffffff");{let d=c.geometry=new zt(5.2,1.625,24,1),f=d.attributes.position;for(let m=0;m<f.count;m++){let y=f.getX(m)/5.16;f.setXYZ(m,5.28*mn(y),f.getY(m),5.28*In(y))}d.computeVertexNormals()}c.position.y=19,i.add(c);let u=0,h=0;return{g:i,act:{k:"blend",on:!1,set(d){this.on=d,h=d?1:0}},tick(d){u+=(h*26-u)*(1-Math.exp(-d*3)),o.rotation.y+=u*d},spots:[{t:5,at:[3.1,23.5,4.2],n:[.35,0,.94]},{t:7,at:[2,6.6,4.4],n:[.4,0,1]},{t:6,at:[0,25.3,0],n:[0,1,.2]},{t:9,at:[3.4,.6,3.4],n:[.7,0,.7]}]}}var S_={83:__,85:()=>Bp(!0),86:()=>Bp(!1),97:()=>Up(17,23),98:()=>Up(21.3,28.2,!0),99:()=>Vh(32.8),100:()=>Vh(42.8),101:()=>Vh(49.8)};function Yp(i){let e=(["vidaa","android","led"].includes(i.cat)?m_:i.cat==="tablet"?g_:p_[i.id]||x_[i.id]||S_[i.id])(i);if(e.wear){let n=new Fn().setFromObject(e.g);e.g.children[0].position.y=-n.min.y,e.spots.forEach(s=>{s.at[1]-=n.min.y}),e.g.children[0].position.z=0}let t=new Set;return e.g.traverse(({material:n})=>{if(!n||t.has(n)||/screen|glow|flame|decal/.test(n.name))return;t.add(n);let s=n.color,r=.01;n.metalness<.5&&ls(s.r,s.g,s.b)<.05&&s.setRGB(s.r+r,s.g+r,s.b+r)}),e}var{PI:_o,sin:qh,cos:Xh,tan:M_,abs:qc,hypot:vo,atan2:b_,asin:A_,max:us,min:Xc,exp:ar,round:E_,floor:T_}=Math,$n=(i,e=0,t=1)=>Xc(t,us(e,i)),jr=(i,e,t)=>i+(e-i)*t,w_=i=>i*i*(3-2*i);function C_(i){let e=new Ii;e.background=new rt(6974064);let t=(r,a,o,l,c,u)=>{let h=new It(new zt(r,a),new Ft({color:new rt(16777215).multiplyScalar(u),side:Gt}));h.position.set(o,l,c),h.lookAt(0,0,0),e.add(h)};t(10,5,0,8,1,6),t(2.4,9,-8,2,3,7),t(2.4,9,8.5,2,1,6),t(14,3,0,3,-9,4),t(5,2,2,2.4,10,1.5),t(30,30,0,-9,0,.9);let n=new Rs(i),s=n.fromScene(e,.03).texture;return n.dispose(),e.traverse(r=>{r.geometry?.dispose(),r.material?.dispose()}),s}function R_(i,e){let n={minFilter:cn,magFilter:cn},s=new un(384,384,n),r=new un(384,384,n),a=new Zs(-1,1,1,-1,0,1),o=new en({side:Gt,vertexShader:"varying float d; void main(){ gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); d=gl_Position.z*.5+.5; }",fragmentShader:"varying float d; void main(){ gl_FragColor=vec4(0.,0.,0.,pow(clamp(1.-d,0.,1.),1.6)); }"}),l=new en({depthTest:!1,depthWrite:!1,uniforms:{t:{value:null},s:{value:new Se}},vertexShader:"varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:"varying vec2 u; uniform sampler2D t; uniform vec2 s; void main(){ float a=0.,w=0.; for(int i=-9;i<=9;i++){ float k=exp(-float(i*i)/32.); a+=texture2D(t,u+s*float(i)).a*k; w+=k; } gl_FragColor=vec4(0.,0.,0.,a/w); }"}),c=new It(new zt(2,2),l),u=new Ii;c.frustumCulled=!1,u.add(c);let h=new Ft({map:s.texture,transparent:!0,opacity:.62,depthWrite:!1,toneMapped:!1,color:0}),d=new It(new zt(1,1),h);return d.rotation.x=-_o/2,d.renderOrder=-1,d.position.y=-.02,e.add(d),(f,m)=>{let y=f.getCenter(new B),g=f.getSize(new B),x=us(g.x,g.z)*.5+us(g.x,g.z)*.32,v=us(g.y*.34,.8);a.left=a.bottom=-x,a.right=a.top=x,a.near=0,a.far=v,a.position.set(y.x,-.02,y.z),a.up.set(0,0,1),a.lookAt(y.x,1,y.z),a.updateProjectionMatrix(),d.visible=!1;let b=e.environment;e.environment=null,e.overrideMaterial=o;let S=[];m.traverse(p=>{(p.isLight||/decal|glow|glass/.test(p.material?.name||""))&&p.visible&&(S.push(p),p.visible=!1)});let A=i.getClearColor(new rt),_=i.getClearAlpha();i.setClearColor(0,0),i.setRenderTarget(s),i.clear(),i.render(e,a),e.overrideMaterial=null,S.forEach(p=>{p.visible=!0});for(let p of[2.4,1])l.uniforms.t.value=s.texture,l.uniforms.s.value.set(p/384,0),i.setRenderTarget(r),i.clear(),i.render(u,a),l.uniforms.t.value=r.texture,l.uniforms.s.value.set(0,p/384),i.setRenderTarget(s),i.clear(),i.render(u,a);i.setRenderTarget(null),i.setClearColor(A,_),e.environment=b,d.visible=!0,d.scale.set(x*2,x*2,1),d.position.x=y.x,d.position.z=y.z,d.scale.x*=-1}}function Zp(i,{reduced:e=!1}={}){let t=new Yr({canvas:i,antialias:!0,alpha:!0,powerPreference:"high-performance"});t.toneMapping=qa,t.setClearColor(16777215,0);let n=new Ii,s=new ln(26,1,.1,1e3),r=new Es(16777215,1.6);n.environment=C_(t),r.position.set(-3,7,6),n.add(r);let a=R_(t,n),o=!1,l=null,c=new Fn,u=new B,h=new B,d=[],f=1,m=1,y={x:0,y:0,w:1,h:1},g=null,x=1,v=0,b=0,S=new B,A=new B,_={yaw:0,pitch:.2,zoom:1,t:new B},p={yaw:0,pitch:0,zoom:1,vy:0,vp:0,on:!1,idle:9,at:0,used:!1},M=0,D=0,w=!1,R=1,I=1,L=ie=>ie-E_(ie/(2*_o))*2*_o;function N(){if(!l)return;n.remove(l.g);let ie=new Set;l.g.traverse(ne=>{if(ne.geometry?.dispose(),ne.material&&!ie.has(ne.material)){ie.add(ne.material);for(let Ae of["map","emissiveMap","normalMap","alphaMap"])ne.material[Ae]?.dispose();ne.material.dispose()}}),l=null}function O(ie,ne=()=>!0){N(),l=Yp(ie),l.spots=l.spots.filter(ne),n.add(l.g),l.tick?.(.016),l.g.traverse(qe=>{qe.material?.name==="screen"&&(qe.material.polygonOffset=!0,qe.material.polygonOffsetFactor=qe.material.polygonOffsetUnits=-2)}),c.setFromObject(l.g),c.getCenter(u),c.getSize(h),a(c,l.g);let Ae=h.y<us(h.x,h.z)*.4&&h.z>h.x*.5,je=!l.W&&h.x>h.y*2.6&&!Ae;d=[{yaw:l.wear?-.5:-.42,pitch:Ae?.52:.17,zoom:l.wear?1.12:1.04,t:u.clone()}];let Fe=d[0].yaw;for(let qe of l.spots){let[Ne,ae,ge]=qe.n,ve=vo(Ne,ge)<.3?Fe:b_(Ne,ge),Be=ve+(vo(Ne,ge)<.3?.3:ve>.1?-.34:.34),we=Fe+L(Be-Fe);Fe=we;let Ze=new B(...qe.at);qe.p=Ze,qe.v=new B(...qe.n).normalize(),d.push({yaw:we,pitch:$n(A_($n(qe.v.y,-1,1))*.72+.14,-.05,.95),zoom:l.W?1.34:l.W===void 0&&l.scr?1.24:je?1.16:1.42,t:u.clone().lerp(Ze,je?.22:.52)})}return Object.assign(p,{yaw:0,pitch:0,zoom:1,vy:0,vp:0,on:!1,idle:9,used:!1}),I=1,M=D=0,R=e?0:1,w=!1,l}function W(){let ie=M_(s.fov*_o/360),ne=ie*y.h/m,Ae=ie*y.w/m,je=vo(h.x,h.z)/2,Fe=h.x/2,qe=l.W?Fe*.98:je;return us((h.y*.54+je*.16)/ne,qe*1.04/Ae)+je*.45}function k(ie,ne,Ae){g=Ae,y.set||Object.assign(y,Ae,{set:1}),!(ie===f&&ne===m)&&(f=ie,m=ne,Object.assign(y,Ae),t.setPixelRatio(x=Xc(devicePixelRatio||1,2)*(v?.75:1)),t.setSize(ie,ne,!1),s.aspect=ie/ne,o=ne>ie)}function q(ie){let ne=$n(T_(ie),0,d.length-1),Ae=Xc(ne+1,d.length-1),je=w_($n((ie-ne-.22)/.56)),Fe=d[ne],qe=d[Ae];return{yaw:jr(Fe.yaw,qe.yaw,je),pitch:jr(Fe.pitch,qe.pitch,je),zoom:jr(Fe.zoom,qe.zoom,je)-.1*qh(je*_o),t:A.copy(Fe.t).lerp(qe.t,je)}}function V(ie,ne){if(!l)return;if(w||(M=ne),qc(M-p.at)>.16&&!p.on&&!w){let ge=ar(-ie*5);p.yaw=L(p.yaw)*ge,p.pitch*=ge,I=jr(I,1,1-ge),p.vy=0,qc(p.yaw)<.01&&(p.at=M)}D+=(M-D)*(e?1:1-ar(-ie*6));let Ae=q(w?0:D);if(p.idle+=ie,p.on||(p.yaw+=p.vy*ie,p.vy*=ar(-ie*3.2),p.pitch+=p.vp*ie,p.vp*=ar(-ie*5),!e&&M<.12&&p.idle>(p.used?5:.4)&&(p.yaw+=ie*.32*$n((p.idle-(p.used?5:.4))/1.2),p.at=M)),p.zoom+=(I-p.zoom)*(1-ar(-ie*9)),R*=ar(-ie*3.4),g)for(let ge of["x","y","w","h"])y[ge]+=(g[ge]-y[ge])*(e?1:1-ar(-ie*7));let je=$n(Ae.pitch+p.pitch,-.32,1.45),Fe=Ae.yaw+p.yaw-R*1.5,qe=(o?1+(Ae.zoom-1)*.28:Ae.zoom)*p.zoom*(1-R*.22),Ne=W()/qe;_.t.copy(Ae.t).lerp(u,$n(1-1/p.zoom)*0),s.position.set(_.t.x+Ne*qh(Fe)*Xh(je),_.t.y+Ne*qh(je),_.t.z+Ne*Xh(Fe)*Xh(je)),s.lookAt(_.t);let ae=h.length()/2;s.near=us(Ne-ae*1.7,Ne*.04),s.far=Ne+ae*4,s.setViewOffset(f,m,f/2-(y.x+y.w/2),m/2-(y.y+y.h/2),f,m),l.tick?.(ie),t.render(n,s)}let Q=()=>l?l.spots.map(ie=>{S.copy(ie.p).project(s);let ne=(S.x+1)/2*f,Ae=(1-S.y)/2*m,je=s.position.clone().sub(ie.p).normalize().dot(ie.v);return{x:ne,y:Ae,on:je>.12}}):[],j=new Map,he=i.parentElement,Le=0,Y=0;he.addEventListener("pointerdown",ie=>{let ne=ie.target===i;if(!(!l||!(ne||ie.target.closest("#dots"))||ie.pointerType==="mouse"&&ie.button)){if(j.set(ie.pointerId,[ie.clientX,ie.clientY,ne?99:0]),ne)try{i.setPointerCapture(ie.pointerId)}catch{}if(p.on=p.used=!0,p.vy=p.vp=0,p.at=M,Y=performance.now(),i.classList.add("held"),j.size===2){let[Ae,je]=[...j.values()];Le=vo(Ae[0]-je[0],Ae[1]-je[1])}be.touched?.()}}),he.addEventListener("pointermove",ie=>{let ne=j.get(ie.pointerId);if(!ne)return;let Ae=ie.clientX-ne[0],je=ie.clientY-ne[1];if(ne[2]<99&&(ne[2]+=qc(Ae)+qc(je))>7){ne[2]=99;try{i.setPointerCapture(ie.pointerId)}catch{}}if(ne[0]=ie.clientX,ne[1]=ie.clientY,j.size===2){let[ae,ge]=[...j.values()],ve=vo(ae[0]-ge[0],ae[1]-ge[1]);I=$n(I*ve/(Le||ve),.7,3.2),Le=ve;return}let Fe=5.2/Xc(us(y.w,260),900),qe=performance.now(),Ne=us((qe-Y)/1e3,.008);Y=qe,p.yaw-=Ae*Fe,p.pitch=$n(p.pitch+je*Fe*.8,-1.4,1.4),p.vy=jr(p.vy,$n(-Ae*Fe/Ne,-9,9),.4),p.vp=jr(p.vp,$n(je*Fe*.8/Ne,-4,4),.3)});let _e=ie=>{j.delete(ie.pointerId)&&(j.size||(p.on=!1,p.idle=0,performance.now()-Y>90&&(p.vy=p.vp=0),e&&(p.vy=p.vp=0),i.classList.remove("held")))};for(let ie of["pointerup","pointercancel"])he.addEventListener(ie,_e);i.addEventListener("lostpointercapture",_e);let be={load:O,size:k,frame:V,spots:Q,drop:N,setBrand:Hp,zoom(ie){I=$n(I*ie,.7,3.2),p.idle=0,p.used=!0,p.at=M},turn(ie,ne=0){p.yaw+=ie,p.pitch=$n(p.pitch+ne,-1.4,1.4),p.idle=0,p.used=!0,p.at=M},reset(){p.yaw=L(p.yaw),p.vy=0,p.at=-9,I=1},set free(ie){w=ie,ie||(p.at=-9,I=1),p.idle=0},get free(){return w},get model(){return l},get zoomed(){return I},get state(){return{yaw:_.yaw,hand:{...p},step:M,stepNow:D}},recast(){a(c,l.g)},pace(ie){v||ie>.25||(b++,!(b<20)&&(this.sum=(this.sum||0)+ie,!(b<60)&&(this.sum/40>.03&&(v=1,f=0),b=-400,this.sum=0)))}};return be}var P_="attribute vec2 p; varying vec2 v; void main(){ v=p*.5+.5; gl_Position=vec4(p,0.,1.); }",D_=`precision highp float; varying vec2 v; uniform sampler2D A,Az,B,Bz; uniform vec2 ca,cb,o; uniform float m,za,zb,ratio;
vec2 at(sampler2D Z, vec2 c, float push){ vec2 u=(v-.5)*c*.955+.5, q=u; for(int i=0;i<5;i++){ float d=texture2D(Z,q).r-.5; q=u-o*d-(u-.5)*push*(d+.5); } return clamp(q,.001,.999); }
void main(){ vec2 qa=at(Az,ca,za); vec3 a=texture2D(A,qa).rgb; if(m<=.001){ gl_FragColor=vec4(a,1.); return; }
 float d=texture2D(Az,qa).r; vec3 b=texture2D(B,at(Bz,cb,zb)).rgb; float e=d*.62+.10*(abs(v.x-.5)+abs(v.y-.5)); float k=smoothstep(e,e+.30,m*1.06); gl_FragColor=vec4(mix(a,b,k),1.); }`,I_=`attribute vec4 s; uniform float t,kind,dpr,amt; uniform vec2 o,box; varying float a; varying float h; void main(){ float d=.35+s.z*1.3; vec2 q; float life=fract(s.w+t*(.03+.05*s.z)*(kind<.5?1.6:1.));
 if(kind<.5){ q=vec2(s.x+sin(t*.7+s.w*40.)*.035*d+sin(t*2.1+s.w*90.)*.008, life*1.25-.12); a=smoothstep(0.,.12,life)*(1.-smoothstep(.55,1.,life))*(.55+.45*sin(t*9.+s.w*300.)); }
 else if(kind<1.5){ q=vec2(fract(s.x+t*.012*d+sin(t*.5+s.w*20.)*.02), 1.1-fract(s.y+t*.045*d)*1.2); a=.9; }
 else if(kind<2.5){ q=vec2(fract(s.x+t*.02*d), s.y*.8+sin(t*.4+s.w*30.)*.03); a=.32*(.5+.5*sin(t*.8+s.w*50.)); }
 else { q=vec2(s.x+sin(t*.21+s.w*30.)*.09, s.y+cos(t*.17+s.w*50.)*.08); a=pow(.5+.5*sin(t*1.3+s.w*70.),3.); }
 h=s.w; a*=amt; q+=o*(d-.6)*2.2; gl_Position=vec4(q*2.-1.,0.,1.); gl_PointSize=(kind<.5?4.2:kind<1.5?6.5:kind<2.5?4.:7.)*d*dpr*(s.w>.93?2.6:1.); }`,L_="precision highp float; varying float a; varying float h; uniform float kind; void main(){ float r=length(gl_PointCoord-.5)*2.; float g=smoothstep(1.,h>.93?.0:.25,r)*a*(h>.93?.45:1.); vec3 c=kind<.5?mix(vec3(1.,.30,.05),vec3(1.,.72,.30),h):kind<1.5?vec3(1.):kind<2.5?vec3(1.,.86,.70):vec3(.93,1.,.55); gl_FragColor=vec4(c*g,kind>.5&&kind<1.5?g:g*.15); }",Jp={ember:0,snow:1,dust:2,glow:3};function Yc(i,{url:e,reduced:t=!1}){let n=i.getContext("webgl",{alpha:!1,antialias:!1,depth:!1,powerPreference:"high-performance"});if(!n)throw new Error("no webgl");let s=(p,M)=>{let D=n.createProgram();for(let[R,I]of[[n.VERTEX_SHADER,p],[n.FRAGMENT_SHADER,M]]){let L=n.createShader(R);if(n.shaderSource(L,I),n.compileShader(L),!n.getShaderParameter(L,n.COMPILE_STATUS)&&!n.isContextLost())throw new Error(n.getShaderInfoLog(L));n.attachShader(D,L)}n.linkProgram(D);let w={};for(let R=0;R<n.getProgramParameter(D,n.ACTIVE_UNIFORMS);R++){let I=n.getActiveUniform(D,R).name;w[I]=n.getUniformLocation(D,I)}return{p:D,u:w}},r,a,o,l,c=innerWidth<800?46:90,u=new Map;function h(){r=s(P_,D_),a=s(I_,L_),o=n.createBuffer(),n.bindBuffer(n.ARRAY_BUFFER,o),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),n.STATIC_DRAW),l=n.createBuffer();let p=11,M=()=>(p=p*16807%2147483647)/2147483647,D=[];for(let w=0;w<c*4;w++)D.push(M());n.bindBuffer(n.ARRAY_BUFFER,l),n.bufferData(n.ARRAY_BUFFER,new Float32Array(D),n.STATIC_DRAW)}h();let d=!1;i.addEventListener("webglcontextlost",p=>{p.preventDefault(),d=!0}),i.addEventListener("webglcontextrestored",()=>{u.clear(),h(),d=!1});let f=p=>{let M=n.createTexture();n.bindTexture(n.TEXTURE_2D,M),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGB,n.RGB,n.UNSIGNED_BYTE,p);for(let[D,w]of[[n.TEXTURE_MIN_FILTER,n.LINEAR],[n.TEXTURE_MAG_FILTER,n.LINEAR],[n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE],[n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE]])n.texParameteri(n.TEXTURE_2D,D,w);return M},m=async p=>{let M=new Image;return M.src=e(p),await M.decode(),M};function y(p){let M=u.get(p);if(M)return M.used=performance.now(),M;if(M={used:performance.now()},u.set(p,M),Promise.all([m(p),m(p+"z")]).then(([D,w])=>{d||u.get(p)!==M||(M.a=f(D),M.z=f(w),M.r=D.naturalWidth/D.naturalHeight,_.ready?.(p))}).catch(()=>{setTimeout(()=>{u.get(p)===M&&u.delete(p)},1500)}),u.size>5){let[D,w]=[...u].filter(([,R])=>R.a&&R!==M).sort((R,I)=>R[1].used-I[1].used)[0]||[];w&&(n.deleteTexture(w.a),n.deleteTexture(w.z),u.delete(D))}return M}let g=0,x=0,v=0,b={x:0,y:0},S=p=>{let M=i.width/i.height;return M>p.r?[1,p.r/M]:[M/p.r,1]};function A(p,{a:M,b:D,m:w=0,push:R=0,kind:I,amt:L=1}){if(d)return!1;let N=y(M),O=D?y(D):null;if(!N.a)return!1;let W=O?.a?w:0;g+=p;let k=1-Math.exp(-p*3.2);x+=(b.x-x)*k,v+=(b.y-v)*k;let q=Math.round(i.clientWidth*Math.min(devicePixelRatio||1,1.75)),V=Math.round(i.clientHeight*Math.min(devicePixelRatio||1,1.75));if(!q||!V)return!1;(i.width!==q||i.height!==V)&&(i.width=q,i.height=V),n.viewport(0,0,q,V);let Q=t?0:1,j=(x*.035+Math.sin(g*.31)*.008)*Q,he=(v*.022+Math.cos(g*.23)*.005)*Q;n.disable(n.BLEND),n.useProgram(r.p),n.bindBuffer(n.ARRAY_BUFFER,o);let Le=n.getAttribLocation(r.p,"p");if(n.enableVertexAttribArray(Le),n.vertexAttribPointer(Le,2,n.FLOAT,!1,0,0),[[N.a,"A"],[N.z,"Az"],[O?.a&&O.a||N.a,"B"],[O?.a&&O.z||N.z,"Bz"]].forEach(([Y,_e],be)=>{n.activeTexture(n.TEXTURE0+be),n.bindTexture(n.TEXTURE_2D,Y),n.uniform1i(r.u[_e],be)}),n.uniform2f(r.u.ca,...S(N)),n.uniform2f(r.u.cb,...S(O?.a?O:N)),n.uniform2f(r.u.o,j,he),n.uniform1f(r.u.m,W),n.uniform1f(r.u.za,R*.1+W*.34),n.uniform1f(r.u.zb,-.16*(1-W)),n.drawArrays(n.TRIANGLES,0,3),I in Jp&&!t&&L>.01){n.enable(n.BLEND),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA),n.useProgram(a.p),n.bindBuffer(n.ARRAY_BUFFER,l);let Y=n.getAttribLocation(a.p,"s");n.enableVertexAttribArray(Y),n.vertexAttribPointer(Y,4,n.FLOAT,!1,0,0),n.uniform1f(a.u.t,g+20),n.uniform1f(a.u.kind,Jp[I]),n.uniform1f(a.u.dpr,Math.min(devicePixelRatio||1,1.75)),n.uniform1f(a.u.amt,L),n.uniform2f(a.u.o,j,he),n.drawArrays(n.POINTS,0,c)}return!0}let _={frame:A,need:y,look(p,M){b.x=p,b.y=M},has:p=>!!u.get(p)?.a};return _}function $p(i){let{$:e,el:t,t:n,spec:s,DATA:r,src:a,large:o,shots:l,label:c,sub:u,addBtn:h,SCENE:d,sceneUrl:f,reduced:m,lively:y,store:g,toast:x}=i,v=e("#sheet"),b=e("#pp"),S=e("#turn"),A=e("#tcopy"),_=e("#view"),p=e("#flat"),M=e("#dots"),D=A.children[0],w=e(".tools"),R=null,I=null,L=!1,N=[],O=-1,W=0,k=0,q=!1,V="",Q=null,j=0,he=g.list("seen"),Le=(ce,fe=0,Oe=1)=>Math.min(Oe,Math.max(fe,ce));function Y(ce){if(ce.t!==void 0){let Oe=R.secs.flatMap(([,et])=>et.filter(Ie=>!Array.isArray(Ie)))[ce.t];if(!Oe)return null;let le=Oe.match(/^([^:]{3,32}):\s*(.+)$/);return le?[s(le[1],i.lang()),le[2]]:["",Oe]}for(let fe of ce.k.split("|"))for(let[,Oe]of R.secs)for(let le of Oe)if(Array.isArray(le)&&le[0].toLowerCase().startsWith(fe.toLowerCase()))return[s(le[0],i.lang()),le[1].replace(/\s*\n\s*/g," ").replace(/Li-(?=ion|Poly)/g,"Li-\u2060")];return null}let _e=()=>I?.model?.act,be=()=>{let ce=_e(),fe=e("#ppAct");if(fe.hidden=!ce,ce){let[Oe,le]=n("act."+ce.k).split("|");fe.textContent=ce.on?le:Oe,fe.setAttribute("aria-pressed",!!ce.on)}};e("#ppAct").onclick=()=>{let ce=_e();ce&&(ce.set(!ce.on),be())};function ie(){let ce=_.clientWidth,fe=_.clientHeight,Oe=S.classList.contains("free"),le=ce<1100&&fe>ce,et=66;if(Oe)return{x:0,y:et*.6,w:ce,h:fe-et};if(le){let Ue=A.offsetTop,P=et+26;return{x:ce*.02,y:P,w:ce*.96,h:Math.max(140,Ue-P-10)}}let Ie=Math.min(A.offsetLeft+A.offsetWidth+10,ce*.56);return{x:Ie,y:et,w:ce-Ie-24,h:fe-et-Math.min(70,fe*.09)}}let ne=()=>Math.max(1,S.offsetHeight-b.clientHeight),Ae=()=>Le(b.scrollTop/ne()*1.04)*(N.length-1),je=ce=>b.scrollTo({top:ne()/1.04*ce/Math.max(1,N.length-1),behavior:m?"auto":"smooth"});function Fe(){let ce=I?.model,fe=ce?ce.spots.map((Oe,le)=>[le,Y(Oe)]):[];A.replaceChildren(D,...fe.map(([,[Oe,le]])=>t("div",{},Oe?t("p",{className:"k",textContent:Oe}):"",t("p",{className:"v"+(le.length>90?" long":le.length>34?" mid":""),textContent:le})))),N=[...A.children],M.replaceChildren(...fe.map(([Oe,[le,et]],Ie)=>{let Ue=t("button",{type:"button","aria-label":le||et},t("i"));return Ue.dataset.s=Oe,Ue.onclick=()=>je(Ie+1),Ue})),S.style.setProperty("--n",N.length-1),O=-1,e("#ppCols").replaceChildren(...(ce?.colors||[]).map((Oe,le)=>{let et=t("button",{type:"button","aria-label":`${n("pp.colour")} ${le+1}`,"aria-pressed":le===j});return et.style.setProperty("--c","#"+Oe.c.toString(16).padStart(6,"0")),et.onclick=()=>{j=le,Oe.set(),[...e("#ppCols").children].forEach((Ie,Ue)=>Ie.setAttribute("aria-pressed",Ue===le))},et})),e("#ppCols").hidden=!ce?.colors,e("#ppCols").setAttribute("aria-label",n("pp.colour")),_.setAttribute("aria-label",n("pp.view",{x:c(R)})),A.querySelector("label.brand").hidden=!ce,be()}function qe(){let ce=R.cat==="tablet"&&R.desc.split(" / "),fe=ce?`${ce[0].split(" ")[0]} ${n("one.tablet")}`:c(R);e("#shName").textContent=e("#ppName").textContent=fe,e("#shDesc").textContent=ce?`${ce.join(", ")}. ${R.name}`:u(R),document.title=`${c(R)} | Jaynics`;let Oe=h(R,"btn small");Oe.id="shAdd",e("#shAdd").replaceWith(Oe),Oe.addEventListener("click",()=>i.refresh()),i.mark(e("#ppFav"),"fav",R.id),i.mark(e("#ppCmp"),"cmp",R.id);let le=l(R),et=ee=>{let Me=e("#shImg");Me.src=o(R.id,le[ee]),Me.alt=c(R),e("#sheet .shot").classList.toggle("sign",le[ee]!=="m"),[...e("#shThumbs").children].forEach((Te,se)=>Te.setAttribute("aria-pressed",ee===se))};e("#shThumbs").replaceChildren(...le.length>1?le.map((ee,Me)=>{let Te=t("button",{type:"button","aria-label":`${Me+1} / ${le.length}`},t("img",{src:a(R.id,ee),alt:""}));return Te.onclick=()=>et(Me),Te}):[]),et(0),e("#shSpecs").replaceChildren(...i.table(R));let Ie=e("#ppScene"),Ue=d[R.id];Ie.hidden=!Ue,Ue&&(Ie.className="scenic ink-"+Ue.ink,Ie.querySelector("h3").textContent=n("place."+R.id),Ie.querySelector("img").src=f(R.id,innerHeight>innerWidth?"t":"l"),Ie.querySelector("canvas").classList.remove("on"));let P=r.filter(ee=>ee.id!==R.id&&ee.cat===R.cat).sort((ee,Me)=>R.size?Math.abs(ee.size-R.size)-Math.abs(Me.size-R.size):0),E=P.length<5?P.concat(r.filter(ee=>ee.id!==R.id&&ee.cat!==R.cat&&i.group(ee)===i.group(R)),P.length<4?r.filter(ee=>d[ee.id]&&ee.id!==R.id&&i.group(ee)!==i.group(R)):[]):P,X=(ee,Me)=>{let Te=t("ul",{className:"strip"},...Me.map(Ee=>{let He=t("span",{className:"lit"},t("img",{...i.photo(Ee.id,l(Ee)[0],"260px")})),F=t("button",{type:"button",className:"tile"},He,t("strong",{textContent:c(Ee)}));return y(F,He,Ee),F.onclick=()=>Ne(Ee),t("li",{},F)})),se=Ee=>Te.scrollBy({left:Ee*Te.clientWidth*.8,behavior:m?"auto":"smooth"}),re=(Ee,He)=>{let F=t("button",{type:"button",className:"ico","aria-label":n(Ee)});return F.innerHTML=`<svg class="i"><use href="#i-${He<0?"prev":"next"}"/></svg>`,F.onclick=()=>se(He),F};return[t("div",{className:"striphead"},t("h3",{textContent:ee}),re("pp.prev",-1),re("pp.next",1)),Te]},de=he.get().filter(ee=>ee!==R.id).map(ee=>r.find(Me=>Me.id===ee)).filter(Boolean).slice(0,8);e("#ppAlso").replaceChildren(...X(n("pp.also"),E.slice(0,10)),...de.length?X(n("pp.seen"),de):[])}function Ne(ce,fe="push"){let Oe=!v.open;R=ce,j=0,S.classList.remove("free"),w.classList.remove("hide"),N=[D],O=-1,A.replaceChildren(D),M.replaceChildren(),S.style.setProperty("--n",0),p.src=o(R.id,l(R)[0]),p.classList.remove("off"),_.classList.remove("on"),qe(),Oe&&(v.showModal(),i.dock(v)),b.scrollTop=0,be(),e("#ppAct").hidden=e("#ppCols").hidden=!0;try{fe==="push"&&(history[Oe?"pushState":"replaceState"]({p:R.id},"","#p-"+R.id),Oe&&(q=!0))}catch{}if(e("#shName").focus({preventScroll:!0}),setTimeout(()=>{he.add(R.id),i.seen()},0),!I&&!L)try{if(location.search.includes("no3d"))throw 0;I=Zp(_,{reduced:m}),I.touched=()=>e("#thint").classList.add("off")}catch{L=!0,v.classList.add("flatonly")}let le=R;I?requestAnimationFrame(()=>setTimeout(()=>{le!==R||!v.open||(I.setBrand(V),I.load(R,et=>!!Y(et)),Fe(),I.size(_.clientWidth,_.clientHeight,ie()),I.frame(.016,0),setTimeout(()=>{le===R&&(_.classList.add("on"),p.classList.add("off"))},180))},30)):Fe(),e("#thint").classList.remove("off"),W||(k=0,W=requestAnimationFrame(H))}function ae(){v.open&&v.close()}function ge(){if(S.classList.contains("free"))return Be(!1);if(q){q=!1;try{return history.back(),setTimeout(ae,120)}catch{}}try{history.replaceState(null,"",location.pathname+location.search)}catch{}ae()}v.addEventListener("close",()=>{cancelAnimationFrame(W),W=0,q=!1,I?.drop(),document.title=n("title"),i.dock(document.body),i.refresh()}),v.addEventListener("cancel",ce=>{ce.preventDefault(),ge()}),e("#shX").onclick=ge;let ve=()=>{let ce=location.hash.match(/^#p-(\d+)$/),fe=ce&&r.find(Oe=>Oe.id===+ce[1]);fe?(!v.open||R!==fe)&&Ne(fe,"none"):v.open&&(q=!1,ae())};addEventListener("popstate",ve),addEventListener("hashchange",ve),v.addEventListener("click",ce=>{let fe=ce.target.closest('a[href^="#"]');if(fe){ce.preventDefault(),q=!1,ae();try{history.replaceState(null,"",fe.getAttribute("href"))}catch{}document.querySelector(fe.getAttribute("href"))?.scrollIntoView()}});function Be(ce){S.classList.toggle("free",ce),I&&(I.free=ce);let fe=e("#zFull");fe.setAttribute("aria-pressed",ce),fe.setAttribute("aria-label",n(ce?"pp.exit":"pp.full")),fe.title=fe.getAttribute("aria-label"),ce&&je(0)}e("#zFull").onclick=()=>Be(!S.classList.contains("free")),e("#zIn").onclick=()=>I?.zoom(1.3),e("#zOut").onclick=()=>I?.zoom(1/1.3),_.addEventListener("wheel",ce=>{(ce.ctrlKey||S.classList.contains("free"))&&(ce.preventDefault(),I?.zoom(Math.exp(-ce.deltaY*.0022)))},{passive:!1}),_.addEventListener("dblclick",()=>I?.zoom(I.zoomed>1.2?1/I.zoomed:1.8)),_.addEventListener("keydown",ce=>{let fe={ArrowLeft:[-.35,0],ArrowRight:[.35,0],ArrowUp:[0,.2],ArrowDown:[0,-.2]}[ce.key];fe?(ce.preventDefault(),I?.turn(...fe)):ce.key==="+"||ce.key==="="?I?.zoom(1.25):ce.key==="-"&&I?.zoom(.8)});let we=ce=>{V=ce,I?.setBrand(ce)};e("#ppBrand").oninput=ce=>{we(ce.target.value.trim()),i.brand(V)},e("#ppBrand").onkeydown=ce=>{ce.key==="Enter"&&ce.target.blur()};let Ze=e("#zoom");Ze.addEventListener("pointermove",ce=>{if(ce.pointerType!=="mouse")return;let fe=Ze.getBoundingClientRect();Ze.style.setProperty("--x",((ce.clientX-fe.left)/fe.width*100).toFixed(1)+"%"),Ze.style.setProperty("--y",((ce.clientY-fe.top)/fe.height*100).toFixed(1)+"%"),Ze.classList.add("in")}),Ze.addEventListener("pointerleave",()=>Ze.classList.remove("in")),Ze.addEventListener("click",ce=>{if(ce.pointerType&&ce.pointerType!=="mouse"){let fe=Ze.getBoundingClientRect();Ze.style.setProperty("--x",(ce.clientX-fe.left)/fe.width*100+"%"),Ze.style.setProperty("--y",(ce.clientY-fe.top)/fe.height*100+"%"),Ze.classList.toggle("in")}}),e("#ppCopy").onclick=async()=>{let ce=location.href.replace(/#.*$/,"")+"#p-"+R.id;try{await navigator.clipboard.writeText(ce),x(n("pp.copied"))}catch{let fe=t("textarea",{value:ce});v.append(fe),fe.select();let Oe=document.execCommand("copy");fe.remove(),x(Oe?n("pp.copied"):ce)}},e("#ppPrint").onclick=()=>{let ce=e(".logo svg").cloneNode(!0);e("#paper").replaceChildren(t("header",{},ce,t("span",{textContent:"sales@jaynics.com   +886 (2) 8698 2088"})),t("div",{className:"ph"},t("div",{},t("h1",{textContent:c(R)}),t("p",{textContent:u(R)})),t("img",{src:o(R.id,l(R)[0]),alt:""})),t("div",{className:"ps"},...i.table(R)));try{print()}catch{}};let Xe=e("#ppScene"),dt=Xe.querySelector("canvas"),pt=!1;Xe.addEventListener("pointermove",ce=>{let fe=Xe.getBoundingClientRect();Q?.look((ce.clientX-fe.left)/fe.width*2-1,-((ce.clientY-fe.top)/fe.height*2-1))});function bt(ce){let fe=d[R.id];if(!fe||pt)return;let Oe=Xe.getBoundingClientRect(),le=b.clientHeight;if(Oe.top>le*1.6||Oe.bottom<-60)return;if(!Q)try{Q=Yc(dt,{url:Ie=>f(...Ie.split("|")),reduced:m})}catch{pt=!0;return}let et=Oe.width/Oe.height<.95?"t":"l";Xe.style.setProperty("--in",Le((le-Oe.top)/le).toFixed(3)),Oe.top<le&&Q.frame(ce,{a:`${R.id}|${et}`,push:Le((le*.5-Oe.top)/le,-.4,1.4),kind:fe.air})?dt.classList.add("on"):Q.need(`${R.id}|${et}`)}function H(ce){W=requestAnimationFrame(H);let fe=k?(ce-k)/1e3:.016,Oe=Math.min(fe,.05);k=ce;let le=b.scrollTop,et=le<S.offsetHeight;if(b.classList.toggle("past",le>b.clientHeight*.4),et){let Ie=Ae(),Ue=Math.round(Ie);if(Ue!==O&&(O=Ue,N.forEach((P,E)=>P.classList.toggle("on",E===Ue)),A.classList.toggle("deep",Ue>0)),I?.model){I.size(_.clientWidth,_.clientHeight,ie()),I.frame(Oe,Ie),I.pace(fe);let P=I.spots(),E=S.classList.contains("free");[...M.children].forEach((X,de)=>{let ee=P[de];ee&&(X.style.transform=`translate(${ee.x.toFixed(1)}px,${ee.y.toFixed(1)}px)`,X.classList.toggle("on",ee.on&&!E&&(Ue===0?_.classList.contains("on"):de===Ue-1)),X.classList.toggle("sel",de===Ue-1))})}}bt(Oe)}return{open:Ne,route:ve,build(){R&&v.open&&(qe(),I?.model&&Fe()),Be(!1)},brand(ce){V=ce,e("#ppBrand").value=ce},get isOpen(){return v.open},get viewer(){return I},get p(){return R}}}function Kp({$:i,el:e,t,DATA:n,SCENE:s,ORDER:r,sceneUrl:a,label:o,reduced:l,open:c}){let u=i("#places"),h=i("#plBox"),d=i("#plImg"),f=i("#plView"),m=i("#plCopy"),y=i("#rail"),g=r.length,x=(L,N=0,O=1)=>Math.min(O,Math.max(N,L)),v=!1,b=null,S=l,A=-1,_=0,p="",M=!1,D=u.firstElementChild;y.append(...r.map((L,N)=>{let O=e("button",{type:"button"},e("img",{src:a(L,"q"),alt:"",loading:"lazy"}));return O.onclick=()=>{let[W,k]=w();scrollTo({top:W+k*(N+.02)/g+(N===g-1?k/g*.4:0),behavior:Math.abs(N-A)>2||l?"auto":"smooth"}),Math.abs(N-A)>2&&(_=N)},O}));let w=()=>[u.getBoundingClientRect().top+scrollY,Math.max(1,u.offsetHeight-D.offsetHeight)];i("#plGo").onclick=()=>c(n.find(L=>L.id===r[A])),new IntersectionObserver(([L])=>{v=L.isIntersecting,v&&(f.style.display="")},{rootMargin:"120% 0px"}).observe(u),D.addEventListener("pointermove",L=>b?.look(L.clientX/innerWidth*2-1,-(L.clientY/innerHeight*2-1)));function R(){if(A<0)return;let L=n.find(N=>N.id===r[A]);i("#plH").textContent=t("place."+L.id),i("#plP").textContent=o(L)+(L.size?"":`, ${L.name}`),[...y.children].forEach((N,O)=>{N.setAttribute("aria-label",o(n.find(W=>W.id===r[O]))),N.toggleAttribute("aria-current",O===A)})}function I(L){if(!v)return;let N=u.getBoundingClientRect(),O=innerHeight,W=Math.max(1,u.offsetHeight-D.offsetHeight),k=x(-N.top/W),q=x(k*g,0,g-.001);_+=(q-_)*(l||Math.abs(q-_)>2.5?1:1-Math.exp(-L*7));let V=Math.min(Math.floor(_),g-1),Q=_-V,j=V<g-1?x((Q-.56)/.44):0,he=j*j*(3-2*j),Le=j>.5?V+1:V,Y=x((O-N.top)/O),_e=x((N.bottom-O*.1)/(O*.9));h.style.setProperty("--g",(l?0:1-Math.min(Y,_e)).toFixed(3));let be=innerWidth/innerHeight<.95?"t":"l";if(Le!==A||be!==p){A=Le,p=be;let ne=s[r[A]];D.dataset.ink=ne.ink,d.src=a(r[A],be),R();let Ae=y.children[A];y.scrollTo({left:Ae.offsetLeft-(y.clientWidth-Ae.offsetWidth)/2,behavior:l?"auto":"smooth"})}if(m.style.setProperty("--o",l?1:x(Math.abs(j-.5)*2.6-.3).toFixed(3)),S||N.top>O*1.9||N.bottom<-O*.5)return;if(!b)try{b=Yc(f,{url:ne=>a(...ne.split("|")),reduced:l})}catch{S=!0;return}let ie=ne=>`${r[x(ne,0,g-1)]}|${be}`;if(N.top<O&&N.bottom>0){let ne=s[r[j>.5?V+1:V]],Ae=b.frame(L,{a:ie(V),b:j>0?ie(V+1):null,m:he,push:Q*.8,kind:ne.air,amt:x(Math.abs(j-.5)*2)});Ae!==M&&(M=Ae,f.classList.toggle("on",Ae)),Q>.15&&b.need(ie(V+1)),Q<.3&&V&&b.need(ie(V-1))}else b.need(ie(V))}return{step:I,text:R,get at(){return A},get sc(){return b},goto(L){let[N,O]=w();scrollTo({top:N+O*(L+.2)/g,behavior:"instant"}),_=L+.2}}}var ke=i=>document.querySelector(i),Kn=i=>[...document.querySelectorAll(i)],_i=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Ce=(i,e={},...t)=>{let n=document.createElement(i);for(let[s,r]of Object.entries(e))s in n&&s!=="list"?n[s]=r:n.setAttribute(s,r);return n.append(...t),n},lm=!!window.__IMG,ds=(i,e)=>window.__IMG?.[`${i}-${e}`]||`img/${i}-${e}.webp`,cm=(i,e)=>lm?ds(i,e):`img/hd/${i}-${e}.webp`,Is=i=>i.g||[...Array(i.n).keys()],Eo=(i,e,t)=>({...lm?{}:{srcset:`${ds(i,e)} 620w, ${cm(i,e)} 1240w`,sizes:t},src:ds(i,e),alt:"",loading:"lazy",width:620,height:620}),fs=matchMedia("(prefers-reduced-motion: reduce)").matches,$h={tv:["vidaa","android","led"],wear:["watch","band"]},um=(i,e)=>e==="all"||i.cat===e||$h[e]?.includes(i.cat),or=i=>On.filter(e=>um(e,i)).length,jp={"hero.browse":or("all"),"sizes.p":or("tv"),"sizes.a":or("tv"),"range.0.a":or("tablet"),"range.1.a":or("wear"),"range.2.a":or("speaker"),"range.3.a":or("home")},ed={92:{ink:"l",air:"ember"},108:{ink:"d"},94:{ink:"l",air:"glow"},132:{ink:"l"},93:{ink:"d",air:"dust"},84:{ink:"l",air:"ember"},98:{ink:"d",air:"snow"},133:{ink:"l",air:"dust"},89:{ink:"d"},83:{ink:"l"},104:{ink:"d"},85:{ink:"l",air:"dust"}},F_=[92,108,94,132,93,84,98,133,89,83,104,85],td=(i,e)=>window.__IMG?.[`scene/${i}-${e}`]||`img/scene/${i}-${e}.webp`,Kc={get(i){try{return JSON.parse(localStorage["jaynics."+i]||"null")}catch{return null}},set(i,e){try{localStorage["jaynics."+i]=JSON.stringify(e)}catch{}},list(i){let e=(this.get(i)||[]).filter(n=>On.some(s=>s.id===n)),t=()=>this.set(i,e);return{get:()=>e,has:n=>e.includes(n),add(n){e=[n,...e.filter(s=>s!==n)].slice(0,12),t()},flip(n){return e=e.includes(n)?e.filter(s=>s!==n):[...e,n],t(),e.includes(n)},clear(){e=[],t()}}}},ta=Kc.list("fav"),hs=Kc.list("cmp"),Qp={fav:ta,cmp:hs},Si="en",_t=(i,e={})=>{let t=$r[Si][i]??$r.en[i]??i;i in jp&&(t=t.replace("{n}",jp[i]));for(let[n,s]of Object.entries(e))t=t.replace(`{${n}}`,s);return t};Kn("[data-steps]").forEach(i=>{let e=i.dataset.steps;for(let t=0;t<+i.dataset.n;t++)i.append(Ce("li",{},Ce("button",{type:"button"},Ce("i",{"aria-hidden":"true"}),Ce("span",{"data-t":`${e}.${t}.h`})),Ce("div",{},Ce("p",{"data-t":`${e}.${t}.p`}))))});["tablet","wear","speaker","home"].forEach((i,e)=>ke("#rangeStack").append(Ce("div",{},Ce("h2",{"data-t":`range.${e}.h`}),Ce("p",{"data-t":`range.${e}.p`}),Ce("a",{className:"link",href:"#catalogue","data-cat":i,"data-t":`range.${e}.a`}))));function hm(i){Si=i,document.documentElement.lang=i==="zh"?"zh-Hant":i,document.title=_t("title"),ke("meta[name=description]").content=_t("desc"),Kn("[data-t]").forEach(e=>{e.textContent=_t(e.dataset.t)}),Kn("[data-ph]").forEach(e=>{e.placeholder=_t(e.dataset.ph)}),Kn("[data-lang]").forEach(e=>e.setAttribute("aria-pressed",e.dataset.lang===i)),ke("#shX").setAttribute("aria-label",_t("close")),ke("#status").textContent="",Kn("[data-a]").forEach(e=>{e.setAttribute("aria-label",_t(e.dataset.a)),e.title=_t(e.dataset.a)}),Kn("[data-al]").forEach(e=>e.setAttribute("aria-label",_t(e.dataset.al))),B_(),G_(),ia(),ui(),ad(),To(),Qh=0,_m(),zi?.build(),tu?.text(),nu()}Kn("[data-lang]").forEach(i=>i.onclick=()=>{try{localStorage.jaynicsLang=i.dataset.lang}catch{}hm(i.dataset.lang)});var N_=["all","tv","vidaa","android","led","tablet","watch","band","speaker","home"],lr=new Set,Mi="all",jc="",na=!1,Qr="",Mo=0,ci=i=>i.cat==="led"||i.size?i.name:`${i.desc}`,dm=i=>i.size?i.desc:i.name;function ia(){ke("#chips").replaceChildren(...[...N_,...Mi==="wear"?["wear"]:[],"saved"].map(e=>{let t=Ce("button",{type:"button",textContent:_t("cat."+e),"aria-pressed":e===Mi});return e==="saved"&&(t.classList.add("sv"),t.prepend(Qc("heart")),ta.get().length&&t.append(Ce("b",{textContent:ta.get().length}))),t.onclick=()=>{Mi=e,na=!1,Qr="",ia(),ui()},t}));let i=["tv","vidaa","android","led"].includes(Mi);ke("#res").hidden=!i,i&&ke("#res").replaceChildren(...["","HD","FHD","UHD"].map(e=>{let t=Ce("button",{type:"button",textContent:e?wm[e]:_t("cat.all"),"aria-pressed":e===Qr});return t.onclick=()=>{Qr=e,na=!1,ia(),ui()},t}))}var Qc=i=>{let e=document.createElementNS("http://www.w3.org/2000/svg","svg"),t=document.createElementNS("http://www.w3.org/2000/svg","use");return e.setAttribute("class","i"),e.setAttribute("aria-hidden","true"),t.setAttribute("href","#i-"+i),e.append(t),e},U_=i=>i.size?i.name.match(/(UHD|FHD|HD)/)?.[1]:"";function B_(){ke("#sort").replaceChildren(...[0,1,2,3].map(i=>Ce("option",{value:i,textContent:_t("sort."+i),selected:i===Mo})))}ke("#sort").onchange=i=>{Mo=+i.target.value,ui()};function O_(){let i=jc.toLowerCase().replace(/["”″]|inch|zoll|吋/g,"").trim().split(/\s+/).filter(Boolean),e=On.filter(n=>{if((Mi==="saved"?!ta.has(n.id):!um(n,Mi))||Qr&&U_(n)!==Qr)return!1;let s=`${n.name} ${n.desc} ${_t("cat."+n.cat)} ${$r.en["cat."+n.cat]}`.toLowerCase();return i.every(r=>/^\d+([.,]\d+)?$/.test(r)&&n.size?String(n.size).startsWith(r.replace(",","."))||r.length>2&&s.includes(r):s.includes(r))}),t=n=>n.size||(n.cat==="tablet"?parseFloat(n.desc)||10:0);return Mo===3?e.sort((n,s)=>ci(n).localeCompare(ci(s),"en",{numeric:!0})):Mo?e.sort((n,s)=>(t(n)-t(s))*(Mo===1?1:-1)||0):e}function nd(i,e="add"){let t=Ce("button",{type:"button",className:e}),n=()=>{let s=lr.has(i.id);t.textContent=_t(s?"cat.added":"cat.add"),t.setAttribute("aria-pressed",s)};return n(),t.setAttribute("aria-describedby","p"+i.id),t.onclick=()=>{lr.has(i.id)?lr.delete(i.id):lr.add(i.id),n(),ad()},t}function id(i,e,t){let n=()=>{let s=Qp[e].has(t);i.setAttribute("aria-pressed",s);let r=_t(e==="fav"?s?"pp.saved":"pp.save":s?"pp.cmpd":"pp.cmp");i.setAttribute("aria-label",r),i.title=r};return n(),i.onclick=()=>{e==="cmp"&&!hs.has(t)&&hs.get().length>=4&&hs.flip(hs.get()[0]),Qp[e].flip(t),n(),i.classList.remove("pop"),i.offsetWidth,i.classList.add("pop"),e==="fav"?(ia(),Mi==="saved"&&ui()):To()},i}var em=(i,e,t)=>{let n=Ce("button",{type:"button",className:"ico "+t},Qc(e==="fav"?"heart":"cmp"));return n.setAttribute("aria-describedby","p"+i.id),id(n,e,i.id)},H_=i=>[...ed[i.id]?[{get s(){return td(i.id,"q")},full:1}]:[],...Is(i).slice(1,6).map(e=>({get s(){return ds(i.id,e)}})),...i.r?[{get s(){return ds(i.id,"r")}}]:[]];function eu(i,e,t){let n=H_(t);if(!n.length)return;let s=-1,r=null,a=n.length>1?Ce("span",{className:"bars","aria-hidden":"true"},...n.map(()=>Ce("i"))):null,o=l=>{if(r||(r=n.map(h=>Ce("img",{alt:"",className:"alt"+(h.full?" full":"")})),e.append(...r,...a?[a]:[])),l===s)return;s=l;let c=r[l];c&&!c.src&&(c.src=n[l].s),e.classList.toggle("live",l>=0);let u=()=>r.forEach((h,d)=>h.classList.toggle("on",d===s));c&&!c.complete?c.decode().then(u,u):u(),a&&[...a.children].forEach((h,d)=>h.classList.toggle("on",d===l))};i.addEventListener("pointerenter",l=>{l.pointerType==="mouse"&&o(0)}),i.addEventListener("pointerleave",l=>{l.pointerType==="mouse"&&o(-1)}),i.addEventListener("pointermove",l=>{if(l.pointerType!=="mouse"||s<0)return;let c=e.getBoundingClientRect();l.clientY<c.bottom&&o(_i(Math.floor((l.clientX-c.left)/c.width*n.length),0,n.length-1))}),i.addEventListener("focusin",()=>{i.matches(":focus-visible")&&o(0)}),i.addEventListener("focusout",()=>o(-1)),e._show=o,fm?.observe(e)}var fm=matchMedia("(hover:none)").matches&&!fs?new IntersectionObserver(i=>i.forEach(e=>{clearTimeout(e.target._t),e.isIntersecting?e.target._t=setTimeout(()=>e.target._show(0),260):e.target._show(-1)}),{rootMargin:"-46% 0px -46% 0px"}):null;function ui(){fm?.disconnect();let i=O_(),e=na||i.length<=24?i:i.slice(0,20);ke("#grid").replaceChildren(...e.map(t=>{let n=Ce("span",{className:t.g?"lit":"lit sign"},Ce("img",Eo(t.id,Is(t)[0],"(max-width:560px) 46vw, (max-width:1080px) 31vw, 340px"))),s=Ce("button",{type:"button",className:"tile"},n,Ce("strong",{textContent:ci(t),id:"p"+t.id}));return s.onclick=()=>sa(t),eu(s,n,t),Ce("li",{},s,em(t,"fav","heart"),Ce("p",{textContent:dm(t)}),Ce("div",{className:"acts"},nd(t),em(t,"cmp","cm")))})),ke("#count").textContent=i.length===1?_t("cat.count1"):_t("cat.count",{n:i.length}),ke("#none").hidden=i.length>0,ke("#none span").textContent=Mi==="saved"&&!ta.get().length?_t("cat.nosaved"):_t("cat.none",{q:jc||_t("cat."+Mi)}),ke("#none a").hidden=Mi==="saved"&&!ta.get().length,ke("#more").hidden=e.length===i.length,ke("#more").textContent=_t("cat.more",{n:i.length}),pm()}function pm(){let i=Kc.list("seen").get().map(t=>On.find(n=>n.id===t)).slice(0,8),e=ke("#seen");e.hidden=i.length<2,e.hidden||e.replaceChildren(Ce("h3",{textContent:_t("pp.seen")}),Ce("ul",{className:"strip small"},...i.map(t=>{let n=Ce("span",{className:"lit"},Ce("img",Eo(t.id,Is(t)[0],"180px"))),s=Ce("button",{type:"button",className:"tile"},n,Ce("strong",{textContent:ci(t)}));return eu(s,n,t),s.onclick=()=>sa(t),Ce("li",{},s)})))}ke("#q").oninput=i=>{jc=i.target.value,na=!1,ui()};ke("#more").onclick=()=>{na=!0,ui()};document.addEventListener("click",i=>{let e=i.target.closest("[data-cat]");e&&(Mi=e.dataset.cat,Qr="",jc=ke("#q").value="",na=!1,ia(),ui())});var V_=i=>i.secs.flatMap(([e,t])=>{let n=t.filter(Array.isArray),s=t.filter(a=>!Array.isArray(a)),r=[Ce("h4",{textContent:Kr(e,Si)})];return s.length&&r.push(Ce("ul",{},...s.map(a=>Ce("li",{textContent:a})))),n.length&&r.push(Ce("table",{},Ce("tbody",{},...n.map(([a,o])=>Ce("tr",{},Ce("th",{scope:"row",textContent:Kr(a,Si)}),Ce("td",{textContent:o})))))),r}),Kh=i=>Object.keys($h).find(e=>$h[e].includes(i.cat))||i.cat,tm=0;function k_(i){let e=ke("#toast");e?.remove(),e=Ce("div",{id:"toast",role:"status",textContent:i}),(ke("dialog[open]")||document.body).append(e),clearTimeout(tm),tm=setTimeout(()=>e.remove(),2600)}var zi=null,tu=null,sa=i=>zi.open(i);function To(i){let e=ke("#dock");i&&i.append(e);let t=hs.get();if(e.hidden=!t.length,document.documentElement.classList.toggle("docked",!!t.length),!t.length)return;let n=Ce("button",{type:"button",className:"btn small",textContent:_t(t.length>1?"cmp.go":"cmp.one",{n:t.length}),disabled:t.length<2}),s=Ce("button",{type:"button",className:"ico","aria-label":_t("cmp.clear"),title:_t("cmp.clear")},Qc("x"));n.onclick=z_,s.onclick=()=>{hs.clear(),To(),mm()},e.replaceChildren(Ce("div",{className:"mini"},...t.map(r=>{let a=On.find(o=>o.id===r);return Ce("img",{src:ds(r,Is(a)[0]),alt:ci(a),title:ci(a)})})),n,s)}function mm(){ui(),zi?.isOpen&&id(ke("#ppCmp"),"cmp",zi.p.id)}var Ds=ke("#cmp");function z_(){sd(),Ds.open||Ds.showModal()}function sd(){let i=hs.get().map(o=>On.find(l=>l.id===o));if(!i.length)return Ds.close();let e=ke("#cmpDiff").checked,t=[],n=new Map,s=(o,l,c)=>{n.has(o)||(n.set(o,{}),t.push(o));let u=n.get(o);u[l.id]=u[l.id]?u[l.id]+", "+c:c},r=i.every(o=>Kh(o)===Kh(i[0]));for(let o of i)for(let[l,c]of o.secs)if(l!=="Accessories")for(let u of c)Array.isArray(u)&&s(Kr(l==="Atv system"||l==="Dtv system"?l:u[0],Si)+(l==="Atv system"||l==="Dtv system"?`, ${Kr(u[0],Si)}`:""),o,u[1]);if(r){for(let o of i)for(let[l,c]of o.secs)if(/^Feature/.test(l))for(let u of c)!Array.isArray(u)&&u.length<60&&s(u,o,"\u2713")}let a=t.filter(o=>{let l=n.get(o);return i.filter(u=>l[u.id]).length<(i.length>2?2:1)&&!Object.values(l).includes("\u2713")?!1:!e||new Set(i.map(u=>l[u.id]||"")).size>1});ke("#cmpT").style.setProperty("--k",i.length),ke("#cmpT").replaceChildren(Ce("table",{},Ce("thead",{},Ce("tr",{},Ce("td"),...i.map(o=>{let l=Ce("button",{type:"button",className:"ico","aria-label":_t("q.remove",{x:ci(o)})},Qc("x")),c=Ce("button",{type:"button",className:"tile"},Ce("span",{className:"lit"},Ce("img",{src:ds(o.id,Is(o)[0]),alt:""})),Ce("strong",{textContent:ci(o)}));l.onclick=()=>{hs.flip(o.id),sd(),To(),mm()},c.onclick=()=>{Ds.close(),sa(o)};let u=nd(o);return u.addEventListener("click",ui),Ce("th",{scope:"col"},l,c,u)}))),Ce("tbody",{},...a.map(o=>{let l=n.get(o),c=new Set(i.map(u=>l[u.id]||"")).size>1;return Ce("tr",{className:c?"diff":""},Ce("th",{scope:"row",textContent:o}),...i.map(u=>{let h=l[u.id];return Ce("td",{textContent:h||"\u2013",...h==="\u2713"?{"aria-label":_t("cmp.yes"),className:"yes"}:h?{}:{className:"nil"}})}))}))))}ke("#cmpDiff").onchange=sd;ke("#cmpX").onclick=()=>Ds.close();Ds.onclick=i=>{i.target===Ds&&Ds.close()};var Yh=new Set([0]);function G_(){ke("#faqs").replaceChildren(...[0,1,2,3,4,5].map(i=>{let e=Ce("details",{open:Yh.has(i)},Ce("summary",{textContent:_t(`faq.${i}.q`)}),Ce("p",{textContent:_t(`faq.${i}.a`)}));return e.ontoggle=()=>{e.open?Yh.add(i):Yh.delete(i)},e}))}var gm=ke("#helpB"),rd=ke("#helpCard"),xm=i=>{rd.hidden=!i,gm.setAttribute("aria-expanded",i)};gm.onclick=()=>xm(rd.hidden);document.addEventListener("click",i=>{!rd.hidden&&(!i.target.closest("#help")||i.target.closest("#helpCard a"))&&xm(!1)});ke("#toTop").onclick=()=>scrollTo({top:0,behavior:"instant"});{let i=new IntersectionObserver(e=>{e.forEach(t=>{t.target._in=t.isIntersecting}),ke("#help").classList.toggle("on",["#show","#company","#catalogue","#faq","#quote"].some(t=>ke(t)._in))},{rootMargin:"-40% 0px 0px 0px"});for(let e of["#show","#company","#catalogue","#faq","#quote"])i.observe(ke(e))}var wo=ke("#form");function ad(){let i=On.filter(e=>lr.has(e.id));ke("#noitems").hidden=i.length>0,ke("#qcount").hidden=!i.length,ke("#qcount").textContent=i.length,ke("#items").replaceChildren(...i.map(e=>{let t=Ce("button",{type:"button","aria-label":_t("q.remove",{x:ci(e)})},ci(e),Ce("span",{"aria-hidden":"true",textContent:"\xD7"}));return t.onclick=()=>{lr.delete(e.id),ad(),ui()},Ce("li",{},t)}))}function ym(){let i=new FormData(wo),e=s=>(i.get(s)||"").trim(),t=On.filter(s=>lr.has(s.id)),n=[];return n.push("Hello Jaynics team,","","I would like a quote.","",`Name: ${e("name")}`),e("company")&&n.push(`Brand or company: ${e("company")}`),n.push(`Email: ${e("email")}`),e("country")&&n.push(`Country: ${e("country")}`),e("qty")&&n.push(`Quantity: ${e("qty")}`),t.length&&n.push("","Products:",...t.map(s=>`- ${s.name}${s.size?"":` (${s.desc})`}`)),i.getAll("c").length&&n.push("",`With our brand on: ${i.getAll("c").join(", ")}`),e("msg")&&n.push("",e("msg")),{subject:`Quote request${e("company")?" from "+e("company"):""}`,body:n.join(`
`)}}function vm(){let i=null;for(let e of["name","email"]){let t=wo.elements[e],n=!t.value.trim()||!t.checkValidity();t.setAttribute("aria-invalid",n),n&&!i&&(i=t)}return i&&(ke("#status").textContent=_t("q.err"),i.focus()),!i}wo.onsubmit=i=>{if(i.preventDefault(),!vm())return;let e=ym();location.href=`mailto:sales@jaynics.com?subject=${encodeURIComponent(e.subject)}&body=${encodeURIComponent(e.body)}`,ke("#status").textContent=_t("q.sent")};ke("#copy").onclick=async()=>{if(!vm())return;let i=ym(),e=`${i.subject}

${i.body}`;try{await navigator.clipboard.writeText(e),ke("#status").textContent=_t("q.copied")}catch{let t=Ce("textarea",{value:e});document.body.append(t),t.select();let n=document.execCommand("copy");t.remove(),ke("#status").textContent=_t(n?"q.copied":"q.nocopy")}};wo.addEventListener("input",i=>{i.target.getAttribute("aria-invalid")==="true"&&i.target.checkValidity()&&(i.target.removeAttribute("aria-invalid"),ke("#status").textContent="")});{let i=["cat.led","cat.android","cat.vidaa","cat.tablet","logo","cat.watch","cat.band","cat.speaker","proc.1.h","logo"],e=()=>Ce("div",{},...[...i,...i].map(t=>t==="logo"?ke(".logo svg").cloneNode(!0):Ce("span",{"data-t":t})));ke("#tick").append(e(),e())}var Jc=[["tv",108],["tablet",133],["wear",93],["speaker",104],["home",98]],ki=ke("#slides"),So=ke("#tabs"),jh=ke("#hold"),bo=Jc.length,W_=([i,e],t)=>{let n=On.find(a=>a.id===e),s=Ce("button",{type:"button",className:"btn","data-t":"cat.open"}),r=t===bo;return s.onclick=()=>sa(n),Ce("li",{className:"s-"+i,...r?{"aria-hidden":"true",inert:!0}:{}},Ce("div",{className:"say"},Ce("h2",{"data-t":"show."+t%bo}),Ce("div",{className:"row"},s,Ce("a",{className:"btn ghost",href:"#catalogue","data-cat":i,"data-t":i==="tv"?"sizes.a":`range.${t%bo-1}.a`}))),Ce("div",{className:"pic"},Ce("img",Eo(e,Is(n)[0],"(max-width:900px) 80vw, 52vw"))))};ki.append(...[...Jc,Jc[0]].map(W_));So.append(...Jc.map(([i],e)=>{let t=Ce("button",{type:"button"},Ce("span",{"data-t":"cat."+i}),Ce("i"));return t.onclick=()=>{ps.k=0,ps.go(e)},t}));var nm=()=>ki.children[1].offsetLeft-ki.children[0].offsetLeft||1,ps={k:0,at:0,paused:fs,over:!1,seen:!1,quiet:0,go(i){ki.scrollTo({left:i*nm(),behavior:fs?"auto":"smooth"})},step(i){if(!this.seen)return;let e=ki.scrollLeft/nm();this.quiet=Math.abs(e-this.last)<.001?this.quiet+i:0,this.last=e,this.quiet>.12&&e>bo-.02&&(ki.style.scrollSnapType="none",ki.scrollLeft=0,ki.style.scrollSnapType="",this.last=0);let t=Math.round(e)%bo;if(t!==this.at){this.at=t,this.k=0;let n=So.children[t];So.scrollTo({left:n.offsetLeft-(So.clientWidth-n.offsetWidth)/2,behavior:"smooth"})}[...So.children].forEach((n,s)=>{n.toggleAttribute("aria-current",s===t),n.lastChild.style.transform=`scaleX(${s===t?this.paused?1:this.k:0})`}),[...ki.children].forEach((n,s)=>n.style.setProperty("--p",_i(s-e,-1,1).toFixed(3))),!this.paused&&!this.over&&this.quiet>.1&&(this.k+=i/5.2)>=1&&(this.k=0,this.go(this.at+1))}},_m=()=>{jh.setAttribute("aria-label",_t(ps.paused?"show.play":"show.pause")),jh.classList.toggle("off",ps.paused),ke("#show").setAttribute("aria-label",_t("show.label"))};jh.onclick=()=>{ps.paused=!ps.paused,_m()};for(let[i,e]of[["pointerenter",!0],["pointerleave",!1],["focusin",!0],["focusout",!1]])ki.addEventListener(i,t=>{t.pointerType!=="touch"&&(ps.over=e)});new IntersectionObserver(([i])=>{ps.seen=i.isIntersecting},{rootMargin:"80px"}).observe(ke("#show"));var cr=ke("#drift"),Sm=3,Mm=[...cr.children].map((i,e)=>{let t=[[108,92,100,110,103,88,86,73,83],[90,104,97,111,84,81,94,85,101]][e];for(let n=0;n<Sm;n++)i.append(...t.map(s=>{let r=On.find(o=>o.id===s),a=Ce("button",{type:"button","aria-label":r.name,tabIndex:n?-1:0},Ce("img",Eo(s,Is(r)[0],"(max-width:800px) 160px, 300px")));return a.onclick=()=>sa(r),eu(a,a,r),Ce("li",n?{"aria-hidden":"true"}:{},a)}));return{ul:i,x:0}});fs&&(cr.style.overflowX="auto");var Co=!1,im=scrollY,Zh=0;cr.addEventListener("pointerover",i=>{i.pointerType==="mouse"&&(Co=!!i.target.closest("button"))});cr.addEventListener("pointerleave",()=>{Co=!1});cr.addEventListener("focusin",i=>{if(!i.target.matches(":focus-visible"))return;Co=!0;let e=Mm.find(t=>t.ul.contains(i.target));e&&(e.x=i.target.parentNode.offsetLeft-innerWidth*.2)});cr.addEventListener("focusout",()=>{Co=!1});function q_(i){let e=scrollY-im;if(im=scrollY,fs)return;let t=cr.getBoundingClientRect();t.bottom<-100||t.top>innerHeight+100||(Zh+=(_i(e,-60,60)*14-Zh)*(1-Math.exp(-i*6)),Mm.forEach((n,s)=>{let r=n.ul.scrollWidth/Sm;n.x+=(s?-1:1)*((Co?0:42)+Math.abs(Zh))*i,n.x=(n.x%r+r)%r,n.ul.style.transform=`translate3d(${(-n.x).toFixed(1)}px,0,0)`}))}var sm=0;(function i(e){requestAnimationFrame(i);let t=Math.min(((e||0)-sm)/1e3,.05);sm=e||0,t>0&&!zi?.isOpen&&(q_(t),ps.step(t),tu?.step(t))})();var bm=()=>{let i={hour:"2-digit",minute:"2-digit",hour12:!1},e=new Date;ke("#tYou").textContent=e.toLocaleTimeString("en-GB",i),ke("#tWe").textContent=e.toLocaleTimeString("en-GB",{...i,timeZone:"Asia/Taipei"})};bm();setInterval(bm,1e4);ke("#yr").textContent=new Date().getFullYear();var $c=ke(".menu"),od=i=>{ke("#top").classList.toggle("open",i),$c.setAttribute("aria-expanded",i),$c.textContent=_t(i?"close":"menu")};$c.onclick=()=>od($c.getAttribute("aria-expanded")!=="true");ke("#nav").onclick=i=>{i.target.closest("a")&&od(!1)};addEventListener("keydown",i=>{i.key==="Escape"&&od(!1)});var X_=["hero","parts","sizes","range","process"].map(i=>ke("#"+i)),Ao=[],Am=1;function Y_(i){let e=i.querySelector(".copy"),t=e.querySelector(".steps"),n=e.offsetTop;if(t){let r=[...t.children],a=r.reduce((o,l)=>o+l.querySelector("button").offsetHeight,0)+Math.max(...r.map(o=>o.querySelector("p").scrollHeight));n-=Math.max(0,Math.max(a,parseFloat(getComputedStyle(t).minHeight)||0)-t.offsetHeight)}let s=e.offsetLeft+e.offsetWidth;return i.style.setProperty("--ct",n+"px"),i.style.setProperty("--cr",s+"px"),[n,s]}function nu(){Am=innerHeight;let i=Kn(".scene .pin").map(Y_);jn?.fit(i),Ao=X_.map(e=>{let t=e.offsetTop;return[t,Math.max(t+1,t+e.offsetHeight-ke(".pin").offsetHeight)]})}function Em(i){for(let e=0;e<Ao.length;e++){let[t,n]=Ao[e],s=Ao[e+1]?.[0]??n+Am;if(i<t)return 0;if(i<=n)return 2*e+(i-t)/(n-t);if(i<s)return 2*e+1+(i-n)/(s-n)}return 10}var Tm=(i,e)=>{let[t,n]=Ao[i];scrollTo({top:t+(n-t)*e})};Kn("#parts .steps button").forEach((i,e)=>i.onclick=()=>Tm(1,.13+(e+.55)*.125));Kn("#process .steps button").forEach((i,e)=>i.onclick=()=>Tm(4,(e+.5)/6));var Z_=Kn("#parts .steps li"),J_=Kn("#process .steps li"),$_=[...ke("#rangeStack").children],rm={},Qh=0,Jh=(i,e,t)=>{rm[i]!==t&&(rm[i]=t,e.forEach((n,s)=>{n.classList.toggle("on",s===t);let r=n.querySelector("button");r&&(s===t?r.setAttribute("aria-current","step"):r.removeAttribute("aria-current"))}))},wm={HD:"HD",FHD:"Full HD",UHD:"4K UHD"},K_=Kn(".scene .pin");function j_(i,e){if(K_.forEach((t,n)=>t.style.setProperty("--out",_i(1-(i-2*n-1)/.13).toFixed(3))),Jh("parts",Z_,i<2.13?-1:_i(Math.floor(e.seg),0,5)),Jh("range",$_,i<5.7?-1:_i(Math.floor(_i(i-6)*4+.02),0,3)),Jh("proc",J_,i<7.9?-1:_i(Math.floor(_i(i-8)*6+.02),0,5)),ke(".hint").classList.toggle("off",i>.3),i>3&&i<6){let t=ir.reduce((s,r)=>Math.abs(r-e.sz)<Math.abs(s-e.sz)?r:s),n=ke("#inch");if(n.style.setProperty("--k",_i((e.sz-18.5)/63.5).toFixed(3)),t!==Qh){Qh=t,n.textContent=(Si==="de"?String(t).replace(".",","):t)+'"';let s=On.filter(o=>o.size===t),r=[...new Set(s.map(o=>wm[o.name.match(/(UHD|FHD|HD)/)[1]]))].sort(),a=["led","android","vidaa"].filter(o=>s.some(l=>l.cat===o)).map(o=>Q_(o));ke("#as").textContent=`${r.join(Si==="zh"?"\u3001":", ")}. ${_t("sizes.as")} ${a.join(Si==="zh"?"\u3001":", ")}${Si==="zh"?"\u3002":"."}`.replace(/\. (?=可選)/,"\uFF0C")}}}var Q_=i=>_t("cat."+i),jn=null,Cm=ke("#stage");try{if(location.search.includes("no3d"))throw 0;jn=Cp(Cm,{reduced:fs})}catch{document.documentElement.classList.add("no3d");for(let[e,t]of[["hero","82-m"],["range","133-m"],["process","104-0"]])ke(`#${e} .pin`).append(Ce("span",{className:"lit still"},Ce("img",{src:ds(...t.split("-")),alt:""})))}var Rm=i=>{jn?.setBrand(i),wo.elements.company.value=i};ke("#brand").oninput=i=>{let e=i.target.value.trim();Rm(e),zi.brand(e)};ke("#brand").onkeydown=i=>{i.key==="Enter"&&i.target.blur()};var Vn=null,am=0,Zc=0,li={n:0,sum:0,before:0,settled:!1};function eS(i,e){if(li.settled||!e||i>.25||(++li.n>6&&(li.sum+=i),li.n<46))return;let t=li.sum/40;li.n=li.sum=0,li.before&&t>li.before*.88?(jn.level--,li.settled=!0):t>.024&&jn.level<2?(li.before=t,jn.level++):li.settled=jn.level>0}function Pm(i){requestAnimationFrame(Pm);let e=(i-am)/1e3;if(am=i,zi?.isOpen)return;let t=Math.min(e,.05),n=Em(scrollY);if(n>=9.98&&Vn>9.95){Vn=n;return}Vn=Vn===null||fs||Math.abs(n-Vn)>1.6?n:Vn+(n-Vn)*(1-Math.exp(-t*7)),Math.abs(n-Vn)<1e-4&&(Vn=n),Zc=Math.abs(n-Vn)>2e-4?0:Zc+e,jn.motion(Zc<.15),eS(e,Zc===0),j_(Vn,jn.frame(Vn,t)),Cm.style.opacity=1-_i((Vn-9.1)/.7)}addEventListener("resize",nu);zi=$p({$:ke,el:Ce,t:_t,spec:Kr,DATA:On,src:ds,large:cm,shots:Is,photo:Eo,label:ci,sub:dm,addBtn:nd,SCENE:ed,sceneUrl:td,reduced:fs,lively:eu,store:Kc,toast:k_,table:V_,mark:id,lang:()=>Si,group:Kh,dock:To,seen:pm,refresh:()=>{ui(),ia()},brand:i=>{ke("#brand").value=i,Rm(i)}});tu=Kp({$:ke,el:Ce,t:_t,DATA:On,SCENE:ed,ORDER:F_,sceneUrl:td,label:ci,reduced:fs,open:sa});var ea="en";try{ea=localStorage.jaynicsLang||ea}catch{}var om=new URLSearchParams(location.search).get("lang");$r[om]?ea=om:$r[ea]||(ea="en");hm(ea);zi.route();if(jn){let i=document.fonts,e=()=>jn.setBrand(ke("#brand").value.trim(),!1);Promise.race([Promise.all([i.load('700 40px "Hanken Grotesk"')]),new Promise(t=>setTimeout(t,1500))]).then(()=>{e(),nu(),setTimeout(()=>jn.powerOn(),250),requestAnimationFrame(Pm)}),window.__jaynics={scene:jn,timeline:Em,set:t=>{Vn=t}}}(window.__jaynics??={}).page=zi;window.__jaynics.world=tu;addEventListener("load",nu);})();
