(()=>{var rf=0,ju=1,af=2;var qa=1,of=2,Yr=3,Ps=0,Pn=1,Yt=2,tr=0,Zr=1,nr=2,Qu=3,eh=4,lf=5;var ir=100,cf=101,uf=102,hf=103,df=104,ff=200,pf=201,mf=202,gf=203,th=204,nh=205,xf=206,yf=207,vf=208,Sf=209,_f=210,Mf=211,bf=212,Af=213,Ef=214,xl=0,yl=1,vl=2,Ir=3,Sl=4,_l=5,Ml=6,bl=7,ih=0,wf=1,Tf=2,Vi=0,sh=1,rh=2,ah=3,Xa=4,oh=5,lh=6,Ya=7;var ch=300,us=301,Ds=302,Za=303,Ja=304,ss=1e3,Ni=1001,Al=1002,qt=1003,$l=1004;var uh=1005;var hn=1006,Cf=1007;var sr=1008;var On=1009,hh=1010,dh=1011,Jr=1012,Kl=1013,Mi=1014,Dn=1015,jn=1016,jl=1017,Ql=1018,rr=1020,fh=35902,ph=35899,mh=1021,gh=1022,bi=1023,Bi=1026,zi=1027,ec=1028,tc=1029,Is=1030,nc=1031;var ic=1033,$a=33776,Ka=33777,ja=33778,Qa=33779,sc=35840,rc=35841,ac=35842,oc=35843,lc=36196,cc=37492,uc=37496,hc=37488,dc=37489,eo=37490,fc=37491,pc=37808,mc=37809,gc=37810,xc=37811,yc=37812,vc=37813,Sc=37814,_c=37815,Mc=37816,bc=37817,Ac=37818,Ec=37819,wc=37820,Tc=37821,Cc=36492,Rc=36494,Pc=36495,Dc=36283,Ic=36284,to=36285,Lc=36286;var _a=2300,El=2301,pl=2302,ku=2303,Hu=2400,Vu=2401,zu=2402;var Rf=3200;var Fc=0,Pf=1,hs="",yn="srgb",Ma="srgb-linear",ba="linear",Pt="srgb";var ml=7680;var Df=519,If=512,Lf=513,Ff=514,xh=515,Nf=516,Uf=517,yh=518,vh=519,Bf=35044;var Sh="300 es",oi=2e3,Lr=2001;function Zm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Jm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Jm.Float16Array=Float16Array);function $m(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Fr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Of(){let i=Fr("canvas");return i.style.display="block",i}var Sd={},Nr=null;function _h(...i){let e="THREE."+i.shift();Nr?Nr("log",e,...i):console.log(e,...i)}function kf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function lt(...i){i=kf(i);let e="THREE."+i.shift();if(Nr)Nr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ot(...i){i=kf(i);let e="THREE."+i.shift();if(Nr)Nr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function li(...i){let e=i.join(" ");e in Sd||(Sd[e]=!0,lt(...i))}function Hf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Vf={[xl]:xl,[vl]:Ml,[Sl]:Sl,[Ir]:_l,[yl]:yl,[Ml]:vl,[bl]:bl,[_l]:Ir},Oi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_d=1234567,xa=Math.PI/180,Ur=180/Math.PI;function ar(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]+"-"+Mn[e&255]+Mn[e>>8&255]+"-"+Mn[e>>16&15|64]+Mn[e>>24&255]+"-"+Mn[t&63|128]+Mn[t>>8&255]+"-"+Mn[t>>16&255]+Mn[t>>24&255]+Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]).toLowerCase()}function gt(i,e,t){return Math.max(e,Math.min(t,i))}function Mh(i,e){return(i%e+e)%e}function Km(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function jm(i,e,t){return i!==e?(t-i)/(e-i):0}function ya(i,e,t){return(1-t)*i+t*e}function Qm(i,e,t,n){return ya(i,e,1-Math.exp(-t*n))}function e0(i,e=1){return e-Math.abs(Mh(i,e*2)-e)}function t0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function n0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function i0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function s0(i,e){return i+Math.random()*(e-i)}function r0(i){return i*(.5-Math.random())}function a0(i){i!==void 0&&(_d=i);let e=_d+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function o0(i){return i*xa}function l0(i){return i*Ur}function c0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function u0(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function no(i){return Math.pow(2,Math.floor(Math.log2(i)))}function h0(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),d=r((e-n)/2),h=a((e-n)/2),f=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*u,l*d,l*h,o*c);break;case"YZY":i.set(l*h,o*u,l*d,o*c);break;case"ZXZ":i.set(l*d,l*h,o*u,o*c);break;case"XZX":i.set(o*u,l*p,l*f,o*c);break;case"YXY":i.set(l*f,o*u,l*p,o*c);break;case"ZYZ":i.set(l*p,l*f,o*u,o*c);break;default:lt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function bh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function zf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=bh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Gf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=bh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var io={DEG2RAD:xa,RAD2DEG:Ur,generateUUID:ar,clamp:gt,euclideanModulo:Mh,mapLinear:Km,inverseLerp:jm,lerp:ya,damp:Qm,pingpong:e0,smoothstep:t0,smootherstep:n0,randInt:i0,randFloat:s0,randFloatSpread:r0,seededRandom:a0,degToRad:o0,radToDeg:l0,isPowerOfTwo:c0,ceilPowerOfTwo:u0,floorPowerOfTwo:no,setQuaternionFromProperEuler:h0,normalize:Gf,denormalize:zf},Rh=class Rh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Rh.prototype.isVector2=!0;var Ae=Rh,ci=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],h=r[a+0],f=r[a+1],p=r[a+2],y=r[a+3];if(d!==y||l!==h||c!==f||u!==p){let m=l*h+c*f+u*p+d*y;m<0&&(h=-h,f=-f,p=-p,y=-y,m=-m);let g=1-o;if(m<.9995){let v=Math.acos(m),A=Math.sin(v);g=Math.sin(g*v)/A,o=Math.sin(o*v)/A,l=l*g+h*o,c=c*g+f*o,u=u*g+p*o,d=d*g+y*o}else{l=l*g+h*o,c=c*g+f*o,u=u*g+p*o,d=d*g+y*o;let v=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=v,c*=v,u*=v,d*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[a],h=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+u*d+l*f-c*h,e[t+1]=l*p+u*h+c*d-o*f,e[t+2]=c*p+u*f+o*h-l*d,e[t+3]=u*p-o*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),d=o(r/2),h=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"YXZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"ZXY":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"ZYX":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"YZX":this._x=h*u*d+c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d-h*f*p;break;case"XZY":this._x=h*u*d-c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d+h*f*p;break;default:lt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ph=class Ph{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Md.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Md.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*u,this.y=n+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return pu.copy(this).projectOnVector(e),this.sub(pu)}reflect(e){return this.sub(pu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ph.prototype.isVector3=!0;var k=Ph,pu=new k,Md=new ci,Dh=class Dh{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],p=n[8],y=s[0],m=s[3],g=s[6],v=s[1],A=s[4],M=s[7],E=s[2],_=s[5],x=s[8];return r[0]=a*y+o*v+l*E,r[3]=a*m+o*A+l*_,r[6]=a*g+o*M+l*x,r[1]=c*y+u*v+d*E,r[4]=c*m+u*A+d*_,r[7]=c*g+u*M+d*x,r[2]=h*y+f*v+p*E,r[5]=h*m+f*A+p*_,r[8]=h*g+f*M+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*r,f=c*r-a*l,p=t*d+n*h+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return e[0]=d*y,e[1]=(s*c-u*n)*y,e[2]=(o*n-s*a)*y,e[3]=h*y,e[4]=(u*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=f*y,e[7]=(n*l-c*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return li("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(mu.makeScale(e,t)),this}rotate(e){return li("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(mu.makeRotation(-e)),this}translate(e,t){return li("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(mu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Dh.prototype.isMatrix3=!0;var dt=Dh,mu=new dt,bd=new dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ad=new dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function d0(){let i={enabled:!0,workingColorSpace:Ma,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Pt&&(s.r=is(s.r),s.g=is(s.g),s.b=is(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Pt&&(s.r=Dr(s.r),s.g=Dr(s.g),s.b=Dr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===hs?ba:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ma]:{primaries:e,whitePoint:n,transfer:ba,toXYZ:bd,fromXYZ:Ad,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:yn},outputColorSpaceConfig:{drawingBufferColorSpace:yn}},[yn]:{primaries:e,whitePoint:n,transfer:Pt,toXYZ:bd,fromXYZ:Ad,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:yn}}}),i}var bt=d0();function is(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Dr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var gr,wl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{gr===void 0&&(gr=Fr("canvas")),gr.width=e.width,gr.height=e.height;let s=gr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=gr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Fr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=is(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(is(t[n]/255)*255):t[n]=is(t[n]);return{data:t,width:e.width,height:e.height}}else return lt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},f0=0,Br=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=ar(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(gu(s[a].image)):r.push(gu(s[a]))}else r=gu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function gu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?wl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(lt("Texture: Unable to serialize Texture."),{})}var p0=0,xu=new k,An=class i extends Oi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ni,s=Ni,r=hn,a=sr,o=bi,l=On,c=i.DEFAULT_ANISOTROPY,u=hs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:p0++}),this.uuid=ar(),this.name="",this.source=new Br(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new dt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xu).x}get height(){return this.source.getSize(xu).y}get depth(){return this.source.getSize(xu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){lt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){lt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ch)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ss:e.x=e.x-Math.floor(e.x);break;case Ni:e.x=e.x<0?0:1;break;case Al:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ss:e.y=e.y-Math.floor(e.y);break;case Ni:e.y=e.y<0?0:1;break;case Al:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=ch;An.DEFAULT_ANISOTROPY=1;var Ih=class Ih{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=gt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],p=l[9],y=l[2],m=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-y)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+y)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,M=(f+1)/2,E=(g+1)/2,_=(u+h)/4,x=(d+y)/4,S=(p+m)/4;return A>M&&A>E?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=_/n,r=x/n):M>E?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=_/s,r=S/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=x/r,s=S/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-p)*(m-p)+(d-y)*(d-y)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(d-y)/v,this.z=(h-u)/v,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this.w=gt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this.w=gt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ih.prototype.isVector4=!0;var Dt=Ih,Tl=class extends Oi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Dt(0,0,e,t),this.scissorTest=!1,this.viewport=new Dt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new An({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:hn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Br(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},dn=class extends Tl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Aa=class extends An{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=qt,this.minFilter=qt,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Cl=class extends An{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=qt,this.minFilter=qt,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Jl=class Jl{constructor(e,t,n,s,r,a,o,l,c,u,d,h,f,p,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,d,h,f,p,y,m)}set(e,t,n,s,r,a,o,l,c,u,d,h,f,p,y,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=d,g[14]=h,g[3]=f,g[7]=p,g[11]=y,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Jl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/xr.setFromMatrixColumn(e,0).length(),r=1/xr.setFromMatrixColumn(e,1).length(),a=1/xr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=a*u,f=a*d,p=o*u,y=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+p*c,t[5]=h-y*c,t[9]=-o*l,t[2]=y-h*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,f=l*d,p=c*u,y=c*d;t[0]=h+y*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=f*o-p,t[6]=y+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,f=l*d,p=c*u,y=c*d;t[0]=h-y*o,t[4]=-a*d,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*u,t[9]=y-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,f=a*d,p=o*u,y=o*d;t[0]=l*u,t[4]=p*c-f,t[8]=h*c+y,t[1]=l*d,t[5]=y*c+h,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,f=a*c,p=o*l,y=o*c;t[0]=l*u,t[4]=y-h*d,t[8]=p*d+f,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*d+p,t[10]=h-y*d}else if(e.order==="XZY"){let h=a*l,f=a*c,p=o*l,y=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+y,t[5]=a*u,t[9]=f*d-p,t[2]=p*d-f,t[6]=o*u,t[10]=y*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(m0,e,g0)}lookAt(e,t,n){let s=this.elements;return Xn.subVectors(e,t),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),_s.crossVectors(n,Xn),_s.lengthSq()===0&&(Math.abs(n.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),_s.crossVectors(n,Xn)),_s.normalize(),Oo.crossVectors(Xn,_s),s[0]=_s.x,s[4]=Oo.x,s[8]=Xn.x,s[1]=_s.y,s[5]=Oo.y,s[9]=Xn.y,s[2]=_s.z,s[6]=Oo.z,s[10]=Xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],p=n[2],y=n[6],m=n[10],g=n[14],v=n[3],A=n[7],M=n[11],E=n[15],_=s[0],x=s[4],S=s[8],D=s[12],T=s[1],R=s[5],I=s[9],L=s[13],N=s[2],O=s[6],Y=s[10],W=s[14],Z=s[3],V=s[7],Q=s[11],j=s[15];return r[0]=a*_+o*T+l*N+c*Z,r[4]=a*x+o*R+l*O+c*V,r[8]=a*S+o*I+l*Y+c*Q,r[12]=a*D+o*L+l*W+c*j,r[1]=u*_+d*T+h*N+f*Z,r[5]=u*x+d*R+h*O+f*V,r[9]=u*S+d*I+h*Y+f*Q,r[13]=u*D+d*L+h*W+f*j,r[2]=p*_+y*T+m*N+g*Z,r[6]=p*x+y*R+m*O+g*V,r[10]=p*S+y*I+m*Y+g*Q,r[14]=p*D+y*L+m*W+g*j,r[3]=v*_+A*T+M*N+E*Z,r[7]=v*x+A*R+M*O+E*V,r[11]=v*S+A*I+M*Y+E*Q,r[15]=v*D+A*L+M*W+E*j,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],p=e[3],y=e[7],m=e[11],g=e[15],v=l*f-c*h,A=o*f-c*d,M=o*h-l*d,E=a*f-c*u,_=a*h-l*u,x=a*d-o*u;return t*(y*v-m*A+g*M)-n*(p*v-m*E+g*_)+s*(p*A-y*E+g*x)-r*(p*M-y*_+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],p=e[12],y=e[13],m=e[14],g=e[15],v=t*o-n*a,A=t*l-s*a,M=t*c-r*a,E=n*l-s*o,_=n*c-r*o,x=s*c-r*l,S=u*y-d*p,D=u*m-h*p,T=u*g-f*p,R=d*m-h*y,I=d*g-f*y,L=h*g-f*m,N=v*L-A*I+M*R+E*T-_*D+x*S;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/N;return e[0]=(o*L-l*I+c*R)*O,e[1]=(s*I-n*L-r*R)*O,e[2]=(y*x-m*_+g*E)*O,e[3]=(h*_-d*x-f*E)*O,e[4]=(l*T-a*L-c*D)*O,e[5]=(t*L-s*T+r*D)*O,e[6]=(m*M-p*x-g*A)*O,e[7]=(u*x-h*M+f*A)*O,e[8]=(a*I-o*T+c*S)*O,e[9]=(n*T-t*I-r*S)*O,e[10]=(p*_-y*M+g*v)*O,e[11]=(d*M-u*_-f*v)*O,e[12]=(o*D-a*R-l*S)*O,e[13]=(t*R-n*D+s*S)*O,e[14]=(y*A-p*E-m*v)*O,e[15]=(u*E-d*A+h*v)*O,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,d=o+o,h=r*c,f=r*u,p=r*d,y=a*u,m=a*d,g=o*d,v=l*c,A=l*u,M=l*d,E=n.x,_=n.y,x=n.z;return s[0]=(1-(y+g))*E,s[1]=(f+M)*E,s[2]=(p-A)*E,s[3]=0,s[4]=(f-M)*_,s[5]=(1-(h+g))*_,s[6]=(m+v)*_,s[7]=0,s[8]=(p+A)*x,s[9]=(m-v)*x,s[10]=(1-(h+y))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=xr.set(s[0],s[1],s[2]).length(),o=xr.set(s[4],s[5],s[6]).length(),l=xr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),xi.copy(this);let c=1/a,u=1/o,d=1/l;return xi.elements[0]*=c,xi.elements[1]*=c,xi.elements[2]*=c,xi.elements[4]*=u,xi.elements[5]*=u,xi.elements[6]*=u,xi.elements[8]*=d,xi.elements[9]*=d,xi.elements[10]*=d,t.setFromRotationMatrix(xi),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=oi,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(n-s),h=(t+e)/(t-e),f=(n+s)/(n-s),p,y;if(l)p=r/(a-r),y=a*r/(a-r);else if(o===oi)p=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Lr)p=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=oi,l=!1){let c=this.elements,u=2/(t-e),d=2/(n-s),h=-(t+e)/(t-e),f=-(n+s)/(n-s),p,y;if(l)p=1/(a-r),y=a/(a-r);else if(o===oi)p=-2/(a-r),y=-(a+r)/(a-r);else if(o===Lr)p=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Jl.prototype.isMatrix4=!0;var Mt=Jl,xr=new k,xi=new Mt,m0=new k(0,0,0),g0=new k(1,1,1),_s=new k,Oo=new k,Xn=new k,Ed=new Mt,wd=new ci,rs=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-gt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(gt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-gt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(gt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:lt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ed.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ed,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wd.setFromEuler(this),this.setFromQuaternion(wd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};rs.DEFAULT_ORDER="XYZ";var Ea=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},x0=0,Td=new k,yr=new ci,ji=new Mt,ko=new k,ua=new k,y0=new k,v0=new ci,Cd=new k(1,0,0),Rd=new k(0,1,0),Pd=new k(0,0,1),Dd={type:"added"},S0={type:"removed"},vr={type:"childadded",child:null},yu={type:"childremoved",child:null},vu=!0,Su=!0,an=class i extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=ar(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new k,t=new rs,n=new ci,s=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Mt},normalMatrix:{value:new dt}}),this.matrix=new Mt,this.matrixWorld=new Mt,this.matrixAutoUpdate=vu,this.matrixWorldAutoUpdate=Su,this.matrixWorldNeedsUpdate=!1,this.layers=new Ea,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return yr.setFromAxisAngle(e,t),this.quaternion.multiply(yr),this}rotateOnWorldAxis(e,t){return yr.setFromAxisAngle(e,t),this.quaternion.premultiply(yr),this}rotateX(e){return this.rotateOnAxis(Cd,e)}rotateY(e){return this.rotateOnAxis(Rd,e)}rotateZ(e){return this.rotateOnAxis(Pd,e)}translateOnAxis(e,t){return Td.copy(e).applyQuaternion(this.quaternion),this.position.add(Td.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cd,e)}translateY(e){return this.translateOnAxis(Rd,e)}translateZ(e){return this.translateOnAxis(Pd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ji.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ko.copy(e):ko.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ua.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ji.lookAt(ua,ko,this.up):ji.lookAt(ko,ua,this.up),this.quaternion.setFromRotationMatrix(ji),s&&(ji.extractRotation(s.matrixWorld),yr.setFromRotationMatrix(ji),this.quaternion.premultiply(yr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ot("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Dd),vr.child=e,this.dispatchEvent(vr),vr.child=null):ot("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(S0),yu.child=e,this.dispatchEvent(yu),yu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Dd),vr.child=e,this.dispatchEvent(vr),vr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,e,y0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,v0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),vu}static set DEFAULT_MATRIX_AUTO_UPDATE(e){li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),vu=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Su}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Su=e}};an.DEFAULT_UP=new k(0,1,0);var et=class extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}},_0={type:"move"},Or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),g=this._getHandJoint(c,y);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&h>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new et;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Wf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yi={h:0,s:0,l:0},Vs={h:0,s:0,l:0};function _u(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var rt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=bt.workingColorSpace){return this.r=e,this.g=t,this.b=n,bt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=bt.workingColorSpace){if(e=Mh(e,1),t=gt(t,0,1),n=gt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=_u(a,r,e+1/3),this.g=_u(a,r,e),this.b=_u(a,r,e-1/3)}return bt.colorSpaceToWorking(this,s),this}setStyle(e,t=yn){function n(r){r!==void 0&&parseFloat(r)<1&&lt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:lt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);lt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yn){let n=Wf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):lt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=is(e.r),this.g=is(e.g),this.b=is(e.b),this}copyLinearToSRGB(e){return this.r=Dr(e.r),this.g=Dr(e.g),this.b=Dr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yn){return bt.workingToColorSpace(bn.copy(this),e),Math.round(gt(bn.r*255,0,255))*65536+Math.round(gt(bn.g*255,0,255))*256+Math.round(gt(bn.b*255,0,255))}getHexString(e=yn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bt.workingColorSpace){bt.workingToColorSpace(bn.copy(this),t);let n=bn.r,s=bn.g,r=bn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=bt.workingColorSpace){return bt.workingToColorSpace(bn.copy(this),t),e.r=bn.r,e.g=bn.g,e.b=bn.b,e}getStyle(e=yn){bt.workingToColorSpace(bn.copy(this),e);let t=bn.r,n=bn.g,s=bn.b;return e!==yn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(yi),this.setHSL(yi.h+e,yi.s+t,yi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(yi),e.getHSL(Vs),yi.s===0&&(yi.h=Vs.h),Vs.s===0&&(Vs.h=yi.h);let n=ya(yi.h,Vs.h,t),s=ya(yi.s,Vs.s,t),r=ya(yi.l,Vs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new rt;rt.NAMES=Wf;var wa=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new rt(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ki=class extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rs,this.environmentIntensity=1,this.environmentRotation=new rs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},vi=new k,Qi=new k,Mu=new k,es=new k,Sr=new k,_r=new k,Id=new k,bu=new k,Au=new k,Eu=new k,wu=new Dt,Tu=new Dt,Cu=new Dt,Ta=class i{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),vi.subVectors(e,t),s.cross(vi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){vi.subVectors(s,t),Qi.subVectors(n,t),Mu.subVectors(e,t);let a=vi.dot(vi),o=vi.dot(Qi),l=vi.dot(Mu),c=Qi.dot(Qi),u=Qi.dot(Mu),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-o*u)*h,p=(a*u-o*l)*h;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,es)===null?!1:es.x>=0&&es.y>=0&&es.x+es.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,es)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,es.x),l.addScaledVector(a,es.y),l.addScaledVector(o,es.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return wu.setScalar(0),Tu.setScalar(0),Cu.setScalar(0),wu.fromBufferAttribute(e,t),Tu.fromBufferAttribute(e,n),Cu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(wu,r.x),a.addScaledVector(Tu,r.y),a.addScaledVector(Cu,r.z),a}static isFrontFacing(e,t,n,s){return vi.subVectors(n,t),Qi.subVectors(e,t),vi.cross(Qi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vi.subVectors(this.c,this.b),Qi.subVectors(this.a,this.b),vi.cross(Qi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Sr.subVectors(s,n),_r.subVectors(r,n),bu.subVectors(e,n);let l=Sr.dot(bu),c=_r.dot(bu);if(l<=0&&c<=0)return t.copy(n);Au.subVectors(e,s);let u=Sr.dot(Au),d=_r.dot(Au);if(u>=0&&d<=u)return t.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(Sr,a);Eu.subVectors(e,r);let f=Sr.dot(Eu),p=_r.dot(Eu);if(p>=0&&f<=p)return t.copy(r);let y=f*c-l*p;if(y<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(_r,o);let m=u*p-f*d;if(m<=0&&d-u>=0&&f-p>=0)return Id.subVectors(r,s),o=(d-u)/(d-u+(f-p)),t.copy(s).addScaledVector(Id,o);let g=1/(m+y+h);return a=y*g,o=h*g,t.copy(n).addScaledVector(Sr,a).addScaledVector(_r,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Un=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Si):Si.fromBufferAttribute(r,a),Si.applyMatrix4(e.matrixWorld),this.expandByPoint(Si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ho.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ho.copy(n.boundingBox)),Ho.applyMatrix4(e.matrixWorld),this.union(Ho)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Si),Si.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ha),Vo.subVectors(this.max,ha),Mr.subVectors(e.a,ha),br.subVectors(e.b,ha),Ar.subVectors(e.c,ha),!Ru(M0,Mr,br,Ar,Vo)))return!1;Ms.subVectors(br,Mr),bs.subVectors(Ar,br),zs.subVectors(Mr,Ar);let t=[0,-Ms.z,Ms.y,0,-bs.z,bs.y,0,-zs.z,zs.y,Ms.z,0,-Ms.x,bs.z,0,-bs.x,zs.z,0,-zs.x,-Ms.y,Ms.x,0,-bs.y,bs.x,0,-zs.y,zs.x,0];return Ru(t,Mr,br,Ar,Vo)?(zo.crossVectors(Ms,bs),t=[zo.x,zo.y,zo.z],Ru(t,Mr,br,Ar,Vo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ts[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ts[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ts[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ts[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ts[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ts[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ts[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ts[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ts),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ts=[new k,new k,new k,new k,new k,new k,new k,new k],Si=new k,Ho=new Un,Mr=new k,br=new k,Ar=new k,Ms=new k,bs=new k,zs=new k,ha=new k,Vo=new k,zo=new k,Gs=new k,M0=[1,0,0,0,1,0,0,0,1];function Ru(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Gs.fromArray(i,r);let o=s.x*Math.abs(Gs.x)+s.y*Math.abs(Gs.y)+s.z*Math.abs(Gs.z),l=e.dot(Gs),c=t.dot(Gs),u=n.dot(Gs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var tn=new k,Go=new Ae,b0=0,Nn=class extends Oi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:b0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Bf,this.updateRanges=[],this.gpuType=Dn,this.version=0,this._normalizationScale=e!==void 0?bh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Go.fromBufferAttribute(this,t),Go.applyMatrix3(e),this.setXY(t,Go.x,Go.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix3(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):zf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Gf(e,this.array)}};var kr=class extends Nn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Hr=class extends Nn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var mt=class extends Nn{constructor(e,t,n){super(new Float32Array(e),t,n)}},A0=new Un,da=new k,Pu=new k,as=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):A0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;da.subVectors(e,this.center);let t=da.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(da,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Pu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(da.copy(e.center).add(Pu)),this.expandByPoint(da.copy(e.center).sub(Pu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},E0=0,ai=new Mt,Du=new an,Er=new k,Yn=new Un,fa=new Un,Li=new k,Wo=new k,qo=new k,Vt=class i extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:E0++}),this.uuid=ar(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Zm(e)?Hr:kr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new dt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ai.makeRotationFromQuaternion(e),this.applyMatrix4(ai),this}rotateX(e){return ai.makeRotationX(e),this.applyMatrix4(ai),this}rotateY(e){return ai.makeRotationY(e),this.applyMatrix4(ai),this}rotateZ(e){return ai.makeRotationZ(e),this.applyMatrix4(ai),this}translate(e,t,n){return ai.makeTranslation(e,t,n),this.applyMatrix4(ai),this}scale(e,t,n){return ai.makeScale(e,t,n),this.applyMatrix4(ai),this}lookAt(e){return Du.lookAt(e),Du.updateMatrix(),this.applyMatrix4(Du.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Er).negate(),this.translate(Er.x,Er.y,Er.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new mt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&lt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Yn.setFromBufferAttribute(r),this.morphTargetsRelative?(Wo.addVectors(this.boundingBox.min,Yn.min),qo.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(Wo),this.boundingBox.expandByPoint(qo)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new as);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(Yn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];fa.setFromBufferAttribute(o),this.morphTargetsRelative?(Wo.addVectors(Yn.min,fa.min),qo.addVectors(Yn.max,fa.max),Yn.expandByPoint(Wo),Yn.expandByPoint(qo)):(Yn.expandByPoint(fa.min),Yn.expandByPoint(fa.max))}Yn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Li.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Li));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Li.fromBufferAttribute(o,c),l&&(Er.fromBufferAttribute(e,c),Li.add(Er)),s=Math.max(s,n.distanceToSquared(Li))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Nn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new k,l[D]=new k;let u=new k,d=new k,h=new k,f=new Ae,p=new Ae,y=new Ae,m=new k,g=new k;function v(D,T,R){c[D]=c[T]=c[R]=1,u.fromBufferAttribute(n,D),d.fromBufferAttribute(n,T),h.fromBufferAttribute(n,R),f.fromBufferAttribute(r,D),p.fromBufferAttribute(r,T),y.fromBufferAttribute(r,R),d.sub(u),h.sub(u),p.sub(f),y.sub(f);let I=1/(p.x*y.y-y.x*p.y);isFinite(I)&&(m.copy(d).multiplyScalar(y.y).addScaledVector(h,-p.y).multiplyScalar(I),g.copy(h).multiplyScalar(p.x).addScaledVector(d,-y.x).multiplyScalar(I),o[D].add(m),o[T].add(m),o[R].add(m),l[D].add(g),l[T].add(g),l[R].add(g))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let D=0,T=A.length;D<T;++D){let R=A[D],I=R.start,L=R.count;for(let N=I,O=Math.min(e.count,I+L);N<O;N+=3)v(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let M=new k,E=new k,_=new k,x=new k;function S(D){_.fromBufferAttribute(s,D),x.copy(_);let T=o[D];M.copy(T),M.sub(_.multiplyScalar(_.dot(T))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),E.crossVectors(x,T);let I=E.dot(l[D])<0?-1:1;a.setXYZW(D,M.x,M.y,M.z,I)}for(let D=0,T=n.count;D<T;++D)c[D]&&S(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Nn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let s=new k,r=new k,a=new k,o=new k,l=new k,c=new k,u=new k,d=new k;if(e)for(let h=0,f=e.count;h<f;h+=3){let p=e.getX(h+0),y=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,m),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Li.fromBufferAttribute(e,t),Li.normalize(),e.setXYZ(t,Li.x,Li.y,Li.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),f=0,p=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*u;for(let g=0;g<u;g++)h[p++]=c[f++]}return new Nn(h,u,d)}if(this.index===null)return lt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=e(h,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Iu=new k,w0=new k,T0=new dt,Zn=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Iu.subVectors(n,t).cross(w0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Iu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||T0.getNormalMatrix(e),s=this.coplanarPoint(Iu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},C0=0,os=class extends Oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=ar(),this.name="",this.type="Material",this.blending=Zr,this.side=Ps,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=th,this.blendDst=nh,this.blendEquation=ir,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new rt(0,0,0),this.blendAlpha=0,this.depthFunc=Ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Df,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ml,this.stencilZFail=ml,this.stencilZPass=ml,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){lt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){lt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new rt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Zn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ae().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ae().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ns=new k,Lu=new k,Xo=new k,Yo=new k,Ca=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ns)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ns.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ns.copy(this.origin).addScaledVector(this.direction,t),ns.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Lu.copy(e).add(t).multiplyScalar(.5),Xo.copy(t).sub(e).normalize(),Yo.copy(this.origin).sub(Lu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Xo),o=Yo.dot(this.direction),l=-Yo.dot(Xo),c=Yo.lengthSq(),u=Math.abs(1-a*a),d,h,f,p;if(u>0)if(d=a*l-o,h=a*o-l,p=r*u,d>=0)if(h>=-p)if(h<=p){let y=1/u;d*=y,h*=y,f=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h<=-p?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=p?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Lu).addScaledVector(Xo,h),f}intersectSphere(e,t){if(e.radius<0)return null;ns.subVectors(e.center,this.origin);let n=ns.dot(this.direction),s=ns.dot(ns)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ns)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=e.x-a.x,h=e.y-a.y,f=e.z-a.z,p=t.x-a.x,y=t.y-a.y,m=t.z-a.z,g=n.x-a.x,v=n.y-a.y,A=n.z-a.z,M=Math.abs(l),E=Math.abs(c),_=Math.abs(u),x,S,D,T,R,I,L,N,O,Y,W,Z;if(M>=E&&M>=_?(D=l,I=d,O=p,Z=g,l>=0?(x=c,S=u,T=h,R=f,L=y,N=m,Y=v,W=A):(x=u,S=c,T=f,R=h,L=m,N=y,Y=A,W=v)):E>=_?(D=c,I=h,O=y,Z=v,c>=0?(x=u,S=l,T=f,R=d,L=m,N=p,Y=A,W=g):(x=l,S=u,T=d,R=f,L=p,N=m,Y=g,W=A)):(D=u,I=f,O=m,Z=A,u>=0?(x=l,S=c,T=d,R=h,L=p,N=y,Y=g,W=v):(x=c,S=l,T=h,R=d,L=y,N=p,Y=v,W=g)),D===0)return null;let V=x/D,Q=S/D,j=1/D,he=T-V*I,Fe=R-Q*I,X=L-V*O,xe=N-Q*O,pe=Y-V*Z,Ge=W-Q*Z,$=pe*xe-Ge*X,me=he*Ge-Fe*pe,$e=X*Fe-xe*he;if(s){if($<0||me<0||$e<0)return null}else if(($<0||me<0||$e<0)&&($>0||me>0||$e>0))return null;let Ee=$+me+$e;if(Ee===0)return null;let Ze=j*($*I+me*O+$e*Z);return(Ee>0?Ze<0:Ze>0)?null:this.at(Ze/Ee,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ut=class extends os{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rs,this.combine=ih,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ld=new Mt,Ws=new Ca,Zo=new as,Fd=new k,Jo=new k,$o=new k,Ko=new k,Nd=new k,Ud=new k,Bd=new k,jo=new Ae,Qo=new Ae,el=new Ae,Fu=new Dt,tl=new Dt,Od=new k,nl=new k,Ft=class extends an{constructor(e=new Vt,t=new Ut){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){tl.setScalar(0);for(let c=0,u=a.length;c<u;c++){let d=l[c];d!==0&&(Fu.fromBufferAttribute(a[c],t),o?tl.addScaledVector(Fu,d):tl.addScaledVector(Fu.sub(n),d))}n.add(tl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zo.copy(n.boundingSphere),Zo.applyMatrix4(r),Ws.copy(e.ray).recast(e.near),!(Zo.containsPoint(Ws.origin)===!1&&(Ws.intersectSphere(Zo,Fd)===null||Ws.origin.distanceToSquared(Fd)>(e.far-e.near)**2))&&(Ld.copy(r).invert(),Ws.copy(e.ray).applyMatrix4(Ld),!(n.boundingBox!==null&&Ws.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ws)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,y=h.length;p<y;p++){let m=h[p],g=a[m.materialIndex],v=Math.max(m.start,f.start),A=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let M=v,E=A;M<E;M+=3){let _=o.getX(M),x=o.getX(M+1),S=o.getX(M+2);s=il(this,g,e,n,c,u,d,_,x,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let m=p,g=y;m<g;m+=3){let v=o.getX(m),A=o.getX(m+1),M=o.getX(m+2);s=il(this,a,e,n,c,u,d,v,A,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,y=h.length;p<y;p++){let m=h[p],g=a[m.materialIndex],v=Math.max(m.start,f.start),A=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=v,E=A;M<E;M+=3){let _=M,x=M+1,S=M+2;s=il(this,g,e,n,c,u,d,_,x,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let m=p,g=y;m<g;m+=3){let v=m,A=m+1,M=m+2;s=il(this,a,e,n,c,u,d,v,A,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function R0(i,e,t,n,s,r,a,o){let l;if(e.side===Pn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Ps,o),l===null)return null;nl.copy(o),nl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(nl);return c<t.near||c>t.far?null:{distance:c,point:nl.clone(),object:i}}function il(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Jo),i.getVertexAttribute("position",l,$o),i.getVertexAttribute("position",c,Ko);let u=R0(i,e,t,n,Jo,$o,Ko,Od);if(u){let d=new k;Ta.getBarycoord(Od,Jo,$o,Ko,d),s&&(i.getVertexAttribute("uv",o,jo),i.getVertexAttribute("uv",l,Qo),i.getVertexAttribute("uv",c,el),u.uv=new Ae().addScaledVector(jo,d.x).addScaledVector(Qo,d.y).addScaledVector(el,d.z)),r&&(i.getVertexAttribute("uv1",o,jo),i.getVertexAttribute("uv1",l,Qo),i.getVertexAttribute("uv1",c,el),u.uv1=new Ae().addScaledVector(jo,d.x).addScaledVector(Qo,d.y).addScaledVector(el,d.z)),a&&(i.getVertexAttribute("normal",o,Nd),i.getVertexAttribute("normal",l,Ud),i.getVertexAttribute("normal",c,Bd),u.normal=new k().addScaledVector(Nd,d.x).addScaledVector(Ud,d.y).addScaledVector(Bd,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new k,materialIndex:0};Ta.getNormal(Jo,$o,Ko,h.normal),u.face=h,u.barycoord=d}return u}var Ra=class extends An{constructor(e=null,t=1,n=1,s,r,a,o,l,c=qt,u=qt,d,h){super(null,a,o,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vr=class extends Nn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},wr=new Mt,kd=new Mt,sl=[],Hd=new Un,P0=new Mt,pa=new Ft,ma=new as,Xs=class extends Ft{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Vr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,P0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Un),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,wr),Hd.copy(e.boundingBox).applyMatrix4(wr),this.boundingBox.union(Hd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new as),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,wr),ma.copy(e.boundingSphere).applyMatrix4(wr),this.boundingSphere.union(ma)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(pa.geometry=this.geometry,pa.material=this.material,pa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ma.copy(this.boundingSphere),ma.applyMatrix4(n),e.ray.intersectsSphere(ma)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,wr),kd.multiplyMatrices(n,wr),pa.matrixWorld=kd,pa.raycast(e,sl);for(let a=0,o=sl.length;a<o;a++){let l=sl[a];l.instanceId=r,l.object=this,t.push(l)}sl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Vr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ra(new Float32Array(s*this.count),s,this.count,ec,Dn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},qs=new as,D0=new Ae(.5,.5),rl=new k,Es=class{constructor(e=new Zn,t=new Zn,n=new Zn,s=new Zn,r=new Zn,a=new Zn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=oi,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],p=r[8],y=r[9],m=r[10],g=r[11],v=r[12],A=r[13],M=r[14],E=r[15];if(s[0].setComponents(c-a,f-u,g-p,E-v).normalize(),s[1].setComponents(c+a,f+u,g+p,E+v).normalize(),s[2].setComponents(c+o,f+d,g+y,E+A).normalize(),s[3].setComponents(c-o,f-d,g-y,E-A).normalize(),n)s[4].setComponents(l,h,m,M).normalize(),s[5].setComponents(c-l,f-h,g-m,E-M).normalize();else if(s[4].setComponents(c-l,f-h,g-m,E-M).normalize(),t===oi)s[5].setComponents(c+l,f+h,g+m,E+M).normalize();else if(t===Lr)s[5].setComponents(l,h,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qs)}intersectsSprite(e){qs.center.set(0,0,0);let t=D0.distanceTo(e.center);return qs.radius=.7071067811865476+t,qs.applyMatrix4(e.matrixWorld),this.intersectsSphere(qs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(rl.x=s.normal.x>0?e.max.x:e.min.x,rl.y=s.normal.y>0?e.max.y:e.min.y,rl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(rl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Vd=new Mt,Rl=class i{constructor(){this.coordinateSystem=oi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Vd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Es),n[s].setFromProjectionMatrix(Vd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Es),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var zr=class extends os{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new rt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},zd=new Mt,Gu=new Ca,al=new as,ol=new k,Ys=class extends an{constructor(e=new Vt,t=new zr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),al.copy(n.boundingSphere),al.applyMatrix4(s),al.radius+=r,e.ray.intersectsSphere(al)===!1)return;zd.copy(s).invert(),Gu.copy(e.ray).applyMatrix4(zd);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=h,y=f;p<y;p++){let m=c.getX(p);ol.fromBufferAttribute(d,m),Gd(ol,m,l,s,e,t,this)}}else{let h=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let p=h,y=f;p<y;p++)ol.fromBufferAttribute(d,p),Gd(ol,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Gd(i,e,t,n,s,r,a){let o=Gu.distanceSqToPoint(i);if(o<t){let l=new k;Gu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Pa=class extends An{constructor(e=[],t=us,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Zs=class extends An{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ls=class extends An{constructor(e,t,n=Mi,s,r,a,o=qt,l=qt,c,u=Bi,d=1){if(u!==Bi&&u!==zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Br(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Da=class extends ls{constructor(e,t=Mi,n=us,s,r,a=qt,o=qt,l,c=Bi){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ia=class extends An{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},En=class i extends Vt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new mt(c,3)),this.setAttribute("normal",new mt(u,3)),this.setAttribute("uv",new mt(d,2));function p(y,m,g,v,A,M,E,_,x,S,D){let T=M/x,R=E/S,I=M/2,L=E/2,N=_/2,O=x+1,Y=S+1,W=0,Z=0,V=new k;for(let Q=0;Q<Y;Q++){let j=Q*R-L;for(let he=0;he<O;he++){let Fe=he*T-I;V[y]=Fe*v,V[m]=j*A,V[g]=N,c.push(V.x,V.y,V.z),V[y]=0,V[m]=0,V[g]=_>0?1:-1,u.push(V.x,V.y,V.z),d.push(he/x),d.push(1-Q/S),W+=1}}for(let Q=0;Q<S;Q++)for(let j=0;j<x;j++){let he=h+j+O*Q,Fe=h+j+O*(Q+1),X=h+(j+1)+O*(Q+1),xe=h+(j+1)+O*Q;l.push(he,Fe,xe),l.push(Fe,X,xe),Z+=6}o.addGroup(f,Z,D),f+=Z,h+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var fn=class i extends Vt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new k,u=new Ae;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){let f=n+d/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new mt(a,3)),this.setAttribute("normal",new mt(o,3)),this.setAttribute("uv",new mt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},pn=class i extends Vt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],f=[],p=0,y=[],m=n/2,g=0;v(),a===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(u),this.setAttribute("position",new mt(d,3)),this.setAttribute("normal",new mt(h,3)),this.setAttribute("uv",new mt(f,2));function v(){let M=new k,E=new k,_=0,x=(t-e)/n;for(let S=0;S<=r;S++){let D=[],T=S/r,R=T*(t-e)+e;for(let I=0;I<=s;I++){let L=I/s,N=L*l+o,O=Math.sin(N),Y=Math.cos(N);E.x=R*O,E.y=-T*n+m,E.z=R*Y,d.push(E.x,E.y,E.z),M.set(O,x,Y).normalize(),h.push(M.x,M.y,M.z),f.push(L,1-T),D.push(p++)}y.push(D)}for(let S=0;S<s;S++)for(let D=0;D<r;D++){let T=y[D][S],R=y[D+1][S],I=y[D+1][S+1],L=y[D][S+1];(e>0||D!==0)&&(u.push(T,R,L),_+=3),(t>0||D!==r-1)&&(u.push(R,I,L),_+=3)}c.addGroup(g,_,0),g+=_}function A(M){let E=p,_=new Ae,x=new k,S=0,D=M===!0?e:t,T=M===!0?1:-1;for(let I=1;I<=s;I++)d.push(0,m*T,0),h.push(0,T,0),f.push(.5,.5),p++;let R=p;for(let I=0;I<=s;I++){let N=I/s*l+o,O=Math.cos(N),Y=Math.sin(N);x.x=D*Y,x.y=m*T,x.z=D*O,d.push(x.x,x.y,x.z),h.push(0,T,0),_.x=O*.5+.5,_.y=Y*.5*T+.5,f.push(_.x,_.y),p++}for(let I=0;I<s;I++){let L=E+I,N=R+I;M===!0?u.push(N,N+1,L):u.push(N+1,N,L),S+=3}c.addGroup(g,S,M===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){lt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],h=n[s+1]-u,f=(a-u)/h;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Ae:new k);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new k,s=[],r=[],a=[],o=new k,l=new Mt;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new k)}r[0]=new k,a[0]=new k;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(gt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(gt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Gr=class extends Jn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Ae){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*d+this.aX,c=h*d+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Pl=class extends Gr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ah(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,d){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+d)+(l-o)/d;h*=u,f*=u,s(a,o,h,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Wd=new k,qd=new k,Nu=new Ah,Uu=new Ah,Bu=new Ah,Js=class extends Jn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new k){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(qd.subVectors(s[0],s[1]).add(s[0]),c=qd);let d=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Wd.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Wd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(u),f);y<1e-4&&(y=1),p<1e-4&&(p=y),m<1e-4&&(m=y),Nu.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,p,y,m),Uu.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,p,y,m),Bu.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,p,y,m)}else this.curveType==="catmullrom"&&(Nu.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),Uu.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),Bu.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return n.set(Nu.calc(l),Uu.calc(l),Bu.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new k().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Xd(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function I0(i,e){let t=1-i;return t*t*e}function L0(i,e){return 2*(1-i)*i*e}function F0(i,e){return i*i*e}function va(i,e,t,n){return I0(i,e)+L0(i,t)+F0(i,n)}function N0(i,e){let t=1-i;return t*t*t*e}function U0(i,e){let t=1-i;return 3*t*t*i*e}function B0(i,e){return 3*(1-i)*i*i*e}function O0(i,e){return i*i*i*e}function Sa(i,e,t,n,s){return N0(i,e)+U0(i,t)+B0(i,n)+O0(i,s)}var La=class extends Jn{constructor(e=new Ae,t=new Ae,n=new Ae,s=new Ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ae){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Sa(e,s.x,r.x,a.x,o.x),Sa(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Dl=class extends Jn{constructor(e=new k,t=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new k){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Sa(e,s.x,r.x,a.x,o.x),Sa(e,s.y,r.y,a.y,o.y),Sa(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Fa=class extends Jn{constructor(e=new Ae,t=new Ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ae){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Il=class extends Jn{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Na=class extends Jn{constructor(e=new Ae,t=new Ae,n=new Ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ae){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(va(e,s.x,r.x,a.x),va(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ll=class extends Jn{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(va(e,s.x,r.x,a.x),va(e,s.y,r.y,a.y),va(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ua=class extends Jn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ae){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Xd(o,l.x,c.x,u.x,d.x),Xd(o,l.y,c.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ae().fromArray(s))}return this}},Wu=Object.freeze({__proto__:null,ArcCurve:Pl,CatmullRomCurve3:Js,CubicBezierCurve:La,CubicBezierCurve3:Dl,EllipseCurve:Gr,LineCurve:Fa,LineCurve3:Il,QuadraticBezierCurve:Na,QuadraticBezierCurve3:Ll,SplineCurve:Ua}),Fl=class extends Jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Wu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Wu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Hi=class extends Fl{constructor(e){super(),this.type="Path",this.currentPoint=new Ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Fa(this.currentPoint.clone(),new Ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Na(this.currentPoint.clone(),new Ae(e,t),new Ae(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new La(this.currentPoint.clone(),new Ae(e,t),new Ae(n,s),new Ae(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ua(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Gr(e,t,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Bn=class extends Hi{constructor(e){super(e),this.uuid=ar(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Hi().fromJSON(s))}return this}};function k0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=qf(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=W0(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let u=o,d=l;for(let h=t;h<s;h+=t){let f=i[h],p=i[h+1];f<o&&(o=f),p<l&&(l=p),f>u&&(u=f),p>d&&(d=p)}c=Math.max(u-o,d-l),c=c!==0?32767/c:0}return Ba(r,a,t,o,l,c,0),a}function qf(i,e,t,n,s){let r;if(s===tg(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Yd(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Yd(a/n|0,i[a],i[a+1],r);return r&&Wr(r,r.next)&&(ka(r),r=r.next),r}function $s(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Wr(t,t.next)||Wt(t.prev,t,t.next)===0)){if(ka(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ba(i,e,t,n,s,r,a){if(!i)return;!a&&r&&J0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?V0(i,n,s,r):H0(i)){e.push(l.i,i.i,c.i),ka(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=z0($s(i),e),Ba(i,e,t,n,s,r,2)):a===2&&G0(i,e,t,n,s,r):Ba($s(i),e,t,n,s,r,1);break}}}function H0(i){let e=i.prev,t=i,n=i.next;if(Wt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(s,r,a),d=Math.min(o,l,c),h=Math.max(s,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=h&&p.y>=d&&p.y<=f&&ga(s,o,r,l,a,c,p.x,p.y)&&Wt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function V0(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Wt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,d=r.y,h=a.y,f=Math.min(o,l,c),p=Math.min(u,d,h),y=Math.max(o,l,c),m=Math.max(u,d,h),g=qu(f,p,e,t,n),v=qu(y,m,e,t,n),A=i.prevZ,M=i.nextZ;for(;A&&A.z>=g&&M&&M.z<=v;){if(A.x>=f&&A.x<=y&&A.y>=p&&A.y<=m&&A!==s&&A!==a&&ga(o,u,l,d,c,h,A.x,A.y)&&Wt(A.prev,A,A.next)>=0||(A=A.prevZ,M.x>=f&&M.x<=y&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&ga(o,u,l,d,c,h,M.x,M.y)&&Wt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;A&&A.z>=g;){if(A.x>=f&&A.x<=y&&A.y>=p&&A.y<=m&&A!==s&&A!==a&&ga(o,u,l,d,c,h,A.x,A.y)&&Wt(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;M&&M.z<=v;){if(M.x>=f&&M.x<=y&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&ga(o,u,l,d,c,h,M.x,M.y)&&Wt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function z0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Wr(n,s)&&Yf(n,t,t.next,s)&&Oa(n,s)&&Oa(s,n)&&(e.push(n.i,t.i,s.i),ka(t),ka(t.next),t=i=s),t=t.next}while(t!==i);return $s(t)}function G0(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&j0(a,o)){let l=Zf(a,o);a=$s(a,a.next),l=$s(l,l.next),Ba(a,e,t,n,s,r,0),Ba(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function W0(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=qf(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(K0(c))}s.sort(q0);for(let r=0;r<s.length;r++)t=X0(s[r],t);return t}function q0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function X0(i,e){let t=Y0(i,e);if(!t)return e;let n=Zf(t,i);return $s(n,n.next),$s(t,t.next)}function Y0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Wr(i,t))return t;do{if(Wr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Xf(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);Oa(t,i)&&(d<u||d===u&&(t.x>a.x||t.x===a.x&&Z0(a,t)))&&(a=t,u=d)}t=t.next}while(t!==o);return a}function Z0(i,e){return Wt(i.prev,i,e.prev)<0&&Wt(e.next,i,i.next)<0}function J0(i,e,t,n){let s=i;do s.z===0&&(s.z=qu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,$0(s)}function $0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function qu(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function K0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Xf(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function ga(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Xf(i,e,t,n,s,r,a,o)}function j0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Q0(i,e)&&(Oa(i,e)&&Oa(e,i)&&eg(i,e)&&(Wt(i.prev,i,e.prev)||Wt(i,e.prev,e))||Wr(i,e)&&Wt(i.prev,i,i.next)>0&&Wt(e.prev,e,e.next)>0)}function Wt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Wr(i,e){return i.x===e.x&&i.y===e.y}function Yf(i,e,t,n){let s=cl(Wt(i,e,t)),r=cl(Wt(i,e,n)),a=cl(Wt(t,n,i)),o=cl(Wt(t,n,e));return!!(s!==r&&a!==o||s===0&&ll(i,t,e)||r===0&&ll(i,n,e)||a===0&&ll(t,i,n)||o===0&&ll(t,e,n))}function ll(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function cl(i){return i>0?1:i<0?-1:0}function Q0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Yf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Oa(i,e){return Wt(i.prev,i,i.next)<0?Wt(i,e,i.next)>=0&&Wt(i,i.prev,e)>=0:Wt(i,e,i.prev)<0||Wt(i,i.next,e)<0}function eg(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Zf(i,e){let t=Xu(i.i,i.x,i.y),n=Xu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Yd(i,e,t,n){let s=Xu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ka(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Xu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function tg(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Yu=class{static triangulate(e,t,n=2){return k0(e,t,n)}},Ui=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Zd(e),Jd(n,e);let a=e.length;t.forEach(Zd);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Jd(n,t[l]);let o=Yu.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Zd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Jd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Rn=class i extends Vt{constructor(e=new Bn([new Ae(.5,.5),new Ae(-.5,.5),new Ae(-.5,-.5),new Ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new mt(s,3)),this.setAttribute("uv",new mt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:ng,A,M=!1,E,_,x,S;if(g){A=g.getSpacedPoints(u),M=!0,h=!1;let ne=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(u,ne),_=new k,x=new k,S=new k}h||(m=0,f=0,p=0,y=0);let D=o.extractPoints(c),T=D.shape,R=D.holes;!Ui.isClockWise(T)&&(T=T.reverse());for(let ne=0,we=R.length;ne<we;ne++){let fe=R[ne];Ui.isClockWise(fe)&&(R[ne]=fe.reverse())}function L(ne){let fe=10000000000000001e-36,Be=ne[0];for(let Ne=1;Ne<=ne.length;Ne++){let Je=Ne%ne.length,ze=ne[Je],ut=ze.x-Be.x,at=ze.y-Be.y,ft=ut*ut+at*at,H=Math.max(Math.abs(ze.x),Math.abs(ze.y),Math.abs(Be.x),Math.abs(Be.y)),ue=fe*H*H;if(ft<=ue){ne.splice(Je,1),Ne--;continue}Be=ze}}L(T),R.forEach(L);let N=R.length,O=T;for(let ne=0;ne<N;ne++){let we=R[ne];T=T.concat(we)}function Y(ne,we,fe){return we||ot("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(we,fe)}let W=T.length;function Z(ne,we,fe){let Be,Ne,Je,ze=ne.x-we.x,ut=ne.y-we.y,at=fe.x-ne.x,ft=fe.y-ne.y,H=ze*ze+ut*ut,ue=ze*ft-ut*at;if(Math.abs(ue)>Number.EPSILON){let ge=Math.sqrt(H),G=Math.sqrt(at*at+ft*ft),B=we.x-ut/ge,Me=we.y+ze/ge,be=fe.x-ft/G,De=fe.y+at/G,C=((be-B)*ft-(De-Me)*at)/(ze*ft-ut*at);Be=B+ze*C-ne.x,Ne=Me+ut*C-ne.y;let b=Be*Be+Ne*Ne;if(b<=2)return new Ae(Be,Ne);Je=Math.sqrt(b/2)}else{let ge=!1;ze>Number.EPSILON?at>Number.EPSILON&&(ge=!0):ze<-Number.EPSILON?at<-Number.EPSILON&&(ge=!0):Math.sign(ut)===Math.sign(ft)&&(ge=!0),ge?(Be=-ut,Ne=ze,Je=Math.sqrt(H)):(Be=ze,Ne=ut,Je=Math.sqrt(H/2))}return new Ae(Be/Je,Ne/Je)}let V=[];for(let ne=0,we=O.length,fe=we-1,Be=ne+1;ne<we;ne++,fe++,Be++)fe===we&&(fe=0),Be===we&&(Be=0),V[ne]=Z(O[ne],O[fe],O[Be]);let Q=[],j,he=V.concat();for(let ne=0,we=N;ne<we;ne++){let fe=R[ne];j=[];for(let Be=0,Ne=fe.length,Je=Ne-1,ze=Be+1;Be<Ne;Be++,Je++,ze++)Je===Ne&&(Je=0),ze===Ne&&(ze=0),j[Be]=Z(fe[Be],fe[Je],fe[ze]);Q.push(j),he=he.concat(j)}let Fe;if(m===0)Fe=Ui.triangulateShape(O,R);else{let ne=[],we=[];for(let fe=0;fe<m;fe++){let Be=fe/m,Ne=f*Math.cos(Be*Math.PI/2),Je=p*Math.sin(Be*Math.PI/2)+y;for(let ze=0,ut=O.length;ze<ut;ze++){let at=Y(O[ze],V[ze],Je);me(at.x,at.y,-Ne),Be===0&&ne.push(at)}for(let ze=0,ut=N;ze<ut;ze++){let at=R[ze];j=Q[ze];let ft=[];for(let H=0,ue=at.length;H<ue;H++){let ge=Y(at[H],j[H],Je);me(ge.x,ge.y,-Ne),Be===0&&ft.push(ge)}Be===0&&we.push(ft)}}Fe=Ui.triangulateShape(ne,we)}let X=Fe.length,xe=p+y;for(let ne=0;ne<W;ne++){let we=h?Y(T[ne],he[ne],xe):T[ne];M?(x.copy(E.normals[0]).multiplyScalar(we.x),_.copy(E.binormals[0]).multiplyScalar(we.y),S.copy(A[0]).add(x).add(_),me(S.x,S.y,S.z)):me(we.x,we.y,0)}for(let ne=1;ne<=u;ne++)for(let we=0;we<W;we++){let fe=h?Y(T[we],he[we],xe):T[we];M?(x.copy(E.normals[ne]).multiplyScalar(fe.x),_.copy(E.binormals[ne]).multiplyScalar(fe.y),S.copy(A[ne]).add(x).add(_),me(S.x,S.y,S.z)):me(fe.x,fe.y,d/u*ne)}for(let ne=m-1;ne>=0;ne--){let we=ne/m,fe=f*Math.cos(we*Math.PI/2),Be=p*Math.sin(we*Math.PI/2)+y;for(let Ne=0,Je=O.length;Ne<Je;Ne++){let ze=Y(O[Ne],V[Ne],Be);me(ze.x,ze.y,d+fe)}for(let Ne=0,Je=R.length;Ne<Je;Ne++){let ze=R[Ne];j=Q[Ne];for(let ut=0,at=ze.length;ut<at;ut++){let ft=Y(ze[ut],j[ut],Be);M?me(ft.x,ft.y+A[u-1].y,A[u-1].x+fe):me(ft.x,ft.y,d+fe)}}}pe(),Ge();function pe(){let ne=s.length/3;if(h){let we=0,fe=W*we;for(let Be=0;Be<X;Be++){let Ne=Fe[Be];$e(Ne[2]+fe,Ne[1]+fe,Ne[0]+fe)}we=u+m*2,fe=W*we;for(let Be=0;Be<X;Be++){let Ne=Fe[Be];$e(Ne[0]+fe,Ne[1]+fe,Ne[2]+fe)}}else{for(let we=0;we<X;we++){let fe=Fe[we];$e(fe[2],fe[1],fe[0])}for(let we=0;we<X;we++){let fe=Fe[we];$e(fe[0]+W*u,fe[1]+W*u,fe[2]+W*u)}}n.addGroup(ne,s.length/3-ne,0)}function Ge(){let ne=s.length/3,we=0;$(O,we),we+=O.length;for(let fe=0,Be=R.length;fe<Be;fe++){let Ne=R[fe];$(Ne,we),we+=Ne.length}n.addGroup(ne,s.length/3-ne,1)}function $(ne,we){let fe=ne.length;for(;--fe>=0;){let Be=fe,Ne=fe-1;Ne<0&&(Ne=ne.length-1);for(let Je=0,ze=u+m*2;Je<ze;Je++){let ut=W*Je,at=W*(Je+1),ft=we+Be+ut,H=we+Ne+ut,ue=we+Ne+at,ge=we+Be+at;Ee(ft,H,ue,ge)}}}function me(ne,we,fe){l.push(ne),l.push(we),l.push(fe)}function $e(ne,we,fe){Ze(ne),Ze(we),Ze(fe);let Be=s.length/3,Ne=v.generateTopUV(n,s,Be-3,Be-2,Be-1);Re(Ne[0]),Re(Ne[1]),Re(Ne[2])}function Ee(ne,we,fe,Be){Ze(ne),Ze(we),Ze(Be),Ze(we),Ze(fe),Ze(Be);let Ne=s.length/3,Je=v.generateSideWallUV(n,s,Ne-6,Ne-3,Ne-2,Ne-1);Re(Je[0]),Re(Je[1]),Re(Je[3]),Re(Je[1]),Re(Je[2]),Re(Je[3])}function Ze(ne){s.push(l[ne*3+0]),s.push(l[ne*3+1]),s.push(l[ne*3+2])}function Re(ne){r.push(ne.x),r.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return ig(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Wu[s.type]().fromJSON(s)),new i(n,e.options)}},ng={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new Ae(r,a),new Ae(o,l),new Ae(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],d=e[n*3+2],h=e[s*3],f=e[s*3+1],p=e[s*3+2],y=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new Ae(a,1-l),new Ae(c,1-d),new Ae(h,1-p),new Ae(y,1-g)]:[new Ae(o,1-l),new Ae(u,1-d),new Ae(f,1-p),new Ae(m,1-g)]}};function ig(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var cs=class i extends Vt{constructor(e=[new Ae(0,-.5),new Ae(.5,0),new Ae(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=gt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/t,d=new k,h=new Ae,f=new k,p=new k,y=new k,m=0,g=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,f.x=g*1,f.y=-m,f.z=g*0,y.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:m=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),l.push(f.x,f.y,f.z),y.copy(p)}for(let v=0;v<=t;v++){let A=n+v*u*s,M=Math.sin(A),E=Math.cos(A);for(let _=0;_<=e.length-1;_++){d.x=e[_].x*M,d.y=e[_].y,d.z=e[_].x*E,a.push(d.x,d.y,d.z),h.x=v/t,h.y=_/(e.length-1),o.push(h.x,h.y);let x=l[3*_+0]*M,S=l[3*_+1],D=l[3*_+0]*E;c.push(x,S,D)}}for(let v=0;v<t;v++)for(let A=0;A<e.length-1;A++){let M=A+v*e.length,E=M,_=M+e.length,x=M+e.length+1,S=M+1;r.push(E,_,S),r.push(x,S,_)}this.setIndex(r),this.setAttribute("position",new mt(a,3)),this.setAttribute("uv",new mt(o,2)),this.setAttribute("normal",new mt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Xt=class i extends Vt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,d=e/o,h=t/l,f=[],p=[],y=[],m=[];for(let g=0;g<u;g++){let v=g*h-a;for(let A=0;A<c;A++){let M=A*d-r;p.push(M,-v,0),y.push(0,0,1),m.push(A/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let A=v+c*g,M=v+c*(g+1),E=v+1+c*(g+1),_=v+1+c*g;f.push(A,M,_),f.push(M,E,_)}this.setIndex(f),this.setAttribute("position",new mt(p,3)),this.setAttribute("normal",new mt(y,3)),this.setAttribute("uv",new mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ks=class i extends Vt{constructor(e=new Bn([new Ae(0,.5),new Ae(-.5,-.5),new Ae(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new mt(s,3)),this.setAttribute("normal",new mt(r,3)),this.setAttribute("uv",new mt(a,2));function c(u){let d=s.length/3,h=u.extractPoints(t),f=h.shape,p=h.holes;Ui.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){let v=p[m];Ui.isClockWise(v)===!0&&(p[m]=v.reverse())}let y=Ui.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){let v=p[m];f=f.concat(v)}for(let m=0,g=f.length;m<g;m++){let v=f[m];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let m=0,g=y.length;m<g;m++){let v=y[m],A=v[0]+d,M=v[1]+d,E=v[2]+d;n.push(A,M,E),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return sg(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function sg(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var js=class i extends Vt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],d=new k,h=new k,f=[],p=[],y=[],m=[];for(let g=0;g<=n;g++){let v=[],A=g/n,M=a+A*o,E=e*Math.cos(M),_=Math.sqrt(e*e-E*E),x=0;g===0&&a===0?x=.5/t:g===n&&l===Math.PI&&(x=-.5/t);for(let S=0;S<=t;S++){let D=S/t,T=s+D*r;d.x=-_*Math.cos(T),d.y=E,d.z=_*Math.sin(T),p.push(d.x,d.y,d.z),h.copy(d).normalize(),y.push(h.x,h.y,h.z),m.push(D+x,1-A),v.push(c++)}u.push(v)}for(let g=0;g<n;g++)for(let v=0;v<t;v++){let A=u[g][v+1],M=u[g][v],E=u[g+1][v],_=u[g+1][v+1];(g!==0||a>0)&&f.push(A,M,_),(g!==n-1||l<Math.PI)&&f.push(M,E,_)}this.setIndex(f),this.setAttribute("position",new mt(p,3)),this.setAttribute("normal",new mt(y,3)),this.setAttribute("uv",new mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var wn=class i extends Vt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],d=[],h=new k,f=new k,p=new k;for(let y=0;y<=n;y++){let m=a+y/n*o;for(let g=0;g<=s;g++){let v=g/s*r;f.x=(e+t*Math.cos(m))*Math.cos(v),f.y=(e+t*Math.cos(m))*Math.sin(v),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),p.subVectors(f,h).normalize(),u.push(p.x,p.y,p.z),d.push(g/s),d.push(y/n)}}for(let y=1;y<=n;y++)for(let m=1;m<=s;m++){let g=(s+1)*y+m-1,v=(s+1)*(y-1)+m-1,A=(s+1)*(y-1)+m,M=(s+1)*y+m;l.push(g,v,M),l.push(v,A,M)}this.setIndex(l),this.setAttribute("position",new mt(c,3)),this.setAttribute("normal",new mt(u,3)),this.setAttribute("uv",new mt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function or(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if($d(s))s.isRenderTargetTexture?(lt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if($d(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Tn(i){let e={};for(let t=0;t<i.length;t++){let n=or(i[t]);for(let s in n)e[s]=n[s]}return e}function $d(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function rg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Eh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:bt.workingColorSpace}var Nc={clone:or,merge:Tn},ag=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,og=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,nn=class extends os{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ag,this.fragmentShader=og,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=or(e.uniforms),this.uniformsGroups=rg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new rt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ae().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Dt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new dt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Mt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Nl=class extends nn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},$n=class extends os{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fc,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_i=class extends $n{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ae(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new rt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new rt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new rt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return gt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return li('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){li('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ul=class extends os{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Bl=class extends os{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Tr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ul(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ws=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ol=class extends ws{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hu,endingEnd:Hu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Vu:r=e,o=2*t-n;break;case zu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Vu:a=e,l=2*n-t;break;case zu:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),y=p*p,m=y*p,g=-h*m+2*h*y-h*p,v=(1+h)*m+(-1.5-2*h)*y+(-.5+h)*p+1,A=(-1-f)*m+(1.5+f)*y+.5*p,M=f*m-f*y;for(let E=0;E!==o;++E)r[E]=g*a[u+E]+v*a[c+E]+A*a[l+E]+M*a[d+E];return r}},kl=class extends ws{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}},Hl=class extends ws{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Vl=class extends ws{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let p=(n-t)/(s-t),y=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*y+a[l+m]*p;return r}let h=o*2,f=e-1;for(let p=0;p!==o;++p){let y=a[c+p],m=a[l+p],g=f*h+p*2,v=d[g],A=d[g+1],M=e*h+p*2,E=u[M],_=u[M+1],x=cg(n,t,v,E,s);r[p]=Jf(x,y,A,_,m)}return r}};function Jf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function lg(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function cg(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Jf(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=lg(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Kn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Tr(t,this.TimeBufferType),this.values=Tr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Tr(e.times,Array),values:Tr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ul(e.settings)&&(n.settings={inTangents:Tr(e.settings.inTangents,Array),outTangents:Tr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Hl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new kl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Vl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case _a:t=this.InterpolantFactoryMethodDiscrete;break;case El:t=this.InterpolantFactoryMethodLinear;break;case pl:t=this.InterpolantFactoryMethodSmooth;break;case ku:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return lt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _a;case this.InterpolantFactoryMethodLinear:return El;case this.InterpolantFactoryMethodSmooth:return pl;case this.InterpolantFactoryMethodBezier:return ku}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ul(this.settings)&&(Kd(this.settings.inTangents,e),Kd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ul(this.settings)&&(jd(this.settings.inTangents,e),jd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ot("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ot("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ot("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){ot("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&$m(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ot("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===pl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,h=d-n,f=d+n;for(let p=0;p!==n;++p){let y=t[d+p];if(y!==t[h+p]||y!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,h=a*n;for(let f=0;f!==n;++f)t[h+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ul(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Kd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function jd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Kn.prototype.ValueTypeName="";Kn.prototype.TimeBufferType=Float32Array;Kn.prototype.ValueBufferType=Float32Array;Kn.prototype.DefaultInterpolation=El;var Ts=class extends Kn{constructor(e,t,n){super(e,t,n)}};Ts.prototype.ValueTypeName="bool";Ts.prototype.ValueBufferType=Array;Ts.prototype.DefaultInterpolation=_a;Ts.prototype.InterpolantFactoryMethodLinear=void 0;Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var zl=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}};zl.prototype.ValueTypeName="color";var Gl=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}};Gl.prototype.ValueTypeName="number";var Wl=class extends ws{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)ci.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ha=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Wl(this.times,this.values,this.getValueSize(),e)}};Ha.prototype.ValueTypeName="quaternion";Ha.prototype.InterpolantFactoryMethodSmooth=void 0;var Cs=class extends Kn{constructor(e,t,n){super(e,t,n)}};Cs.prototype.ValueTypeName="string";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=_a;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var ql=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}};ql.prototype.ValueTypeName="vector";var gl={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Qd(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Qd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Qd(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Xl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},$f=new Xl,qr=class{constructor(e){this.manager=e!==void 0?e:$f,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};qr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Cr=new WeakMap,Yl=class extends qr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=gl.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=Cr.get(a);d===void 0&&(d=[],Cr.set(a,d)),d.push({onLoad:t,onError:s})}return a}let o=Fr("img");function l(){u(),t&&t(this);let d=Cr.get(this)||[];for(let h=0;h<d.length;h++){let f=d[h];f.onLoad&&f.onLoad(this)}Cr.delete(this),r.manager.itemEnd(e)}function c(d){u(),s&&s(d),gl.remove(`image:${e}`);let h=Cr.get(this)||[];for(let f=0;f<h.length;f++){let p=h[f];p.onError&&p.onError(d)}Cr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),gl.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Va=class extends qr{constructor(e){super(e)}load(e,t,n,s){let r=new An,a=new Yl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},za=class extends an{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new rt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Ou=new Mt,ef=new k,tf=new k,Ga=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ae(512,512),this.mapType=On,this.map=null,this.mapPass=null,this.matrix=new Mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Es,this._frameExtents=new Ae(1,1),this._viewportCount=1,this._viewports=[new Dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ef.setFromMatrixPosition(e.matrixWorld),t.position.copy(ef),tf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(tf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Ou.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ou,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Lr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ou)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},hl=new k,dl=new ci,Fi=new k,Wa=class extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Mt,this.projectionMatrix=new Mt,this.projectionMatrixInverse=new Mt,this.coordinateSystem=oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(hl,dl,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hl,dl,Fi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(hl,dl,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hl,dl,Fi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},As=new k,nf=new Ae,sf=new Ae,un=class extends Wa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ur*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(xa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ur*2*Math.atan(Math.tan(xa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){As.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(As.x,As.y).multiplyScalar(-e/As.z),As.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(As.x,As.y).multiplyScalar(-e/As.z)}getViewSize(e,t){return this.getViewBounds(e,nf,sf),t.subVectors(sf,nf)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(xa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Zu=class extends Ga{constructor(){super(new un(90,1,.5,500)),this.isPointLightShadow=!0}},Qs=class extends za{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Zu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},er=class extends Wa{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ju=class extends Ga{constructor(){super(new er(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Rs=class extends za{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.shadow=new Ju}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Rr=-90,Pr=1,Xr=class extends an{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new un(Rr,Pr,e,t);s.layers=this.layers,this.add(s);let r=new un(Rr,Pr,e,t);r.layers=this.layers,this.add(r);let a=new un(Rr,Pr,e,t);a.layers=this.layers,this.add(a);let o=new un(Rr,Pr,e,t);o.layers=this.layers,this.add(o);let l=new un(Rr,Pr,e,t);l.layers=this.layers,this.add(l);let c=new un(Rr,Pr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===oi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Lr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Zl=class extends un{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var wh="\\[\\]\\.:\\/",ug=new RegExp("["+wh+"]","g"),Th="[^"+wh+"]",hg="[^"+wh.replace("\\.","")+"]",dg=/((?:WC+[\/:])*)/.source.replace("WC",Th),fg=/(WCOD+)?/.source.replace("WCOD",hg),pg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Th),mg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Th),gg=new RegExp("^"+dg+fg+pg+mg+"$"),xg=["material","materials","bones","map"],fl=["__proto__","constructor","prototype"],$u=class{constructor(e,t,n){let s=n||Ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ht=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ug,"")}static parseTrackName(e){let t=gg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);xg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){lt("PropertyBinding: No target node found for track: "+this.path+".");return}if(fl.includes(n)||fl.includes(t.objectIndex)||fl.includes(s)||fl.includes(r)){ot("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ot("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ot("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ot("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ot("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ot("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;ot("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){ot("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ht.Composite=$u;Ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ht.prototype.GetterByBindingType=[Ht.prototype._getValue_direct,Ht.prototype._getValue_array,Ht.prototype._getValue_arrayElement,Ht.prototype._getValue_toArray];Ht.prototype.SetterByBindingTypeAndVersioning=[[Ht.prototype._setValue_direct,Ht.prototype._setValue_direct_setNeedsUpdate,Ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_array,Ht.prototype._setValue_array_setNeedsUpdate,Ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_arrayElement,Ht.prototype._setValue_arrayElement_setNeedsUpdate,Ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_fromArray,Ht.prototype._setValue_fromArray_setNeedsUpdate,Ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var f_=new Float32Array(1);var Lh=class Lh{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Lh.prototype.isMatrix2=!0;var Ku=Lh;function Ch(i,e,t,n){let s=yg(n);switch(t){case mh:return i*e;case ec:return i*e/s.components*s.byteLength;case tc:return i*e/s.components*s.byteLength;case Is:return i*e*2/s.components*s.byteLength;case nc:return i*e*2/s.components*s.byteLength;case gh:return i*e*3/s.components*s.byteLength;case bi:return i*e*4/s.components*s.byteLength;case ic:return i*e*4/s.components*s.byteLength;case $a:case Ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ja:case Qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case rc:case oc:return Math.max(i,16)*Math.max(e,8)/4;case sc:case ac:return Math.max(i,8)*Math.max(e,8)/2;case lc:case cc:case hc:case dc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case uc:case eo:case fc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case pc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case mc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case gc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case xc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case yc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case vc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Sc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case _c:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Mc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case bc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ac:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ec:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case wc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Tc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Cc:case Rc:case Pc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Dc:case Ic:return Math.ceil(i/4)*Math.ceil(e/4)*8;case to:case Lc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function yg(i){switch(i){case On:case hh:return{byteLength:1,components:1};case Jr:case dh:case jn:return{byteLength:2,components:1};case jl:case Ql:return{byteLength:2,components:4};case Mi:case Kl:case Dn:return{byteLength:4,components:1};case fh:case ph:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?lt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function yp(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Eg(i){let e=new WeakMap;function t(l,c){let u=l.array,d=l.usage,h=u.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,u,d),l.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let d=c.array,h=c.updateRanges;if(i.bindBuffer(u,l),h.length===0)i.bufferSubData(u,0,d);else{h.sort(s);let f=0;for(let p=1;p<h.length;p++){let y=h[f],m=h[p];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++f,h[f]=m)}h.length=f+1;for(let p=0,y=h.length;p<y;p++){let m=h[p];i.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var wg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tg=`#ifdef USE_ALPHAHASH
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
#endif`,Cg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Dg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ig=`#ifdef USE_AOMAP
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
#endif`,Lg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fg=`#ifdef USE_BATCHING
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
#endif`,Ng=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ug=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Og=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kg=`#ifdef USE_IRIDESCENCE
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
#endif`,Hg=`#ifdef USE_BUMPMAP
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
#endif`,Vg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Xg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Yg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Zg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Jg=`#define PI 3.141592653589793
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
} // validated`,$g=`vec3 transformedNormal = objectNormal;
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
#endif`,Kg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ex=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tx="gl_FragColor = linearToOutputTexel( gl_FragColor );",nx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ix=`#ifdef USE_ENVMAP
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
#endif`,sx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,rx=`#ifdef USE_ENVMAP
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
#endif`,ax=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ox=`#ifdef USE_ENVMAP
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
#endif`,lx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ux=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dx=`#ifdef USE_GRADIENTMAP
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
}`,fx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,px=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,xx=`#ifdef USE_ANISOTROPY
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
#endif`,yx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_x=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mx=`PhysicalMaterial material;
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
#endif`,bx=`uniform sampler2D dfgLUT;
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
}`,Ax=`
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
#endif`,Ex=`#if defined( RE_IndirectDiffuse )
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
#endif`,wx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Cx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Px=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ix=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Nx=`#if defined( USE_POINTS_UV )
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
#endif`,Ux=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ox=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Hx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vx=`#ifdef USE_MORPHTARGETS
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
#endif`,zx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Zx=`#ifdef USE_NORMALMAP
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
#endif`,Jx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$x=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,e1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,t1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,n1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,i1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,s1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,r1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,a1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,o1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,l1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,c1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,u1=`float getShadowMask() {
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
}`,h1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,d1=`#ifdef USE_SKINNING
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
#endif`,f1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,p1=`#ifdef USE_SKINNING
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
#endif`,m1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,g1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,x1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,y1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,v1=`#ifdef USE_TRANSMISSION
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
#endif`,S1=`#ifdef USE_TRANSMISSION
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
#endif`,_1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,E1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,w1=`uniform sampler2D t2D;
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
}`,T1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C1=`uniform float backgroundBlurriness;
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
}`,R1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D1=`#include <common>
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
}`,I1=`#if DEPTH_PACKING == 3200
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
}`,L1=`#define DISTANCE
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
}`,F1=`#define DISTANCE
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
}`,N1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,U1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B1=`uniform float scale;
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
}`,O1=`uniform vec3 diffuse;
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
}`,k1=`#include <common>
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
}`,H1=`uniform vec3 diffuse;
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
}`,V1=`#define LAMBERT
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
}`,z1=`#define LAMBERT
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
}`,G1=`#define MATCAP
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
}`,W1=`#define MATCAP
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
}`,q1=`#define NORMAL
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
}`,X1=`#define NORMAL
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
}`,Y1=`#define PHONG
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
}`,Z1=`#define PHONG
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
}`,J1=`#define STANDARD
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
}`,$1=`#define STANDARD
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
}`,K1=`#define TOON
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
}`,j1=`#define TOON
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
}`,Q1=`uniform float size;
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
}`,ey=`uniform vec3 diffuse;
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
}`,ty=`#include <common>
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
}`,ny=`uniform vec3 color;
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
}`,iy=`uniform float rotation;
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
}`,sy=`uniform vec3 diffuse;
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
}`,vt={alphahash_fragment:wg,alphahash_pars_fragment:Tg,alphamap_fragment:Cg,alphamap_pars_fragment:Rg,alphatest_fragment:Pg,alphatest_pars_fragment:Dg,aomap_fragment:Ig,aomap_pars_fragment:Lg,batching_pars_vertex:Fg,batching_vertex:Ng,begin_vertex:Ug,beginnormal_vertex:Bg,bsdfs:Og,iridescence_fragment:kg,bumpmap_pars_fragment:Hg,clipping_planes_fragment:Vg,clipping_planes_pars_fragment:zg,clipping_planes_pars_vertex:Gg,clipping_planes_vertex:Wg,color_fragment:qg,color_pars_fragment:Xg,color_pars_vertex:Yg,color_vertex:Zg,common:Jg,defaultnormal_vertex:$g,displacementmap_pars_vertex:Kg,displacementmap_vertex:jg,emissivemap_fragment:Qg,emissivemap_pars_fragment:ex,colorspace_fragment:tx,colorspace_pars_fragment:nx,envmap_fragment:ix,envmap_common_pars_fragment:sx,envmap_pars_fragment:rx,envmap_pars_vertex:ax,envmap_physical_pars_fragment:xx,envmap_vertex:ox,fog_vertex:lx,fog_pars_vertex:cx,fog_fragment:ux,fog_pars_fragment:hx,gradientmap_pars_fragment:dx,lightmap_pars_fragment:fx,lights_lambert_fragment:px,lights_lambert_pars_fragment:mx,lights_pars_begin:gx,lights_toon_fragment:yx,lights_toon_pars_fragment:vx,lights_phong_fragment:Sx,lights_phong_pars_fragment:_x,lights_physical_fragment:Mx,lights_physical_pars_fragment:bx,lights_fragment_begin:Ax,lights_fragment_maps:Ex,lights_fragment_end:wx,lightprobes_pars_fragment:Tx,logdepthbuf_fragment:Cx,logdepthbuf_pars_fragment:Rx,logdepthbuf_pars_vertex:Px,logdepthbuf_vertex:Dx,map_fragment:Ix,map_pars_fragment:Lx,map_particle_fragment:Fx,map_particle_pars_fragment:Nx,metalnessmap_fragment:Ux,metalnessmap_pars_fragment:Bx,morphinstance_vertex:Ox,morphcolor_vertex:kx,morphnormal_vertex:Hx,morphtarget_pars_vertex:Vx,morphtarget_vertex:zx,normal_fragment_begin:Gx,normal_fragment_maps:Wx,normal_pars_fragment:qx,normal_pars_vertex:Xx,normal_vertex:Yx,normalmap_pars_fragment:Zx,clearcoat_normal_fragment_begin:Jx,clearcoat_normal_fragment_maps:$x,clearcoat_pars_fragment:Kx,iridescence_pars_fragment:jx,opaque_fragment:Qx,packing:e1,premultiplied_alpha_fragment:t1,project_vertex:n1,dithering_fragment:i1,dithering_pars_fragment:s1,roughnessmap_fragment:r1,roughnessmap_pars_fragment:a1,shadowmap_pars_fragment:o1,shadowmap_pars_vertex:l1,shadowmap_vertex:c1,shadowmask_pars_fragment:u1,skinbase_vertex:h1,skinning_pars_vertex:d1,skinning_vertex:f1,skinnormal_vertex:p1,specularmap_fragment:m1,specularmap_pars_fragment:g1,tonemapping_fragment:x1,tonemapping_pars_fragment:y1,transmission_fragment:v1,transmission_pars_fragment:S1,uv_pars_fragment:_1,uv_pars_vertex:M1,uv_vertex:b1,worldpos_vertex:A1,background_vert:E1,background_frag:w1,backgroundCube_vert:T1,backgroundCube_frag:C1,cube_vert:R1,cube_frag:P1,depth_vert:D1,depth_frag:I1,distance_vert:L1,distance_frag:F1,equirect_vert:N1,equirect_frag:U1,linedashed_vert:B1,linedashed_frag:O1,meshbasic_vert:k1,meshbasic_frag:H1,meshlambert_vert:V1,meshlambert_frag:z1,meshmatcap_vert:G1,meshmatcap_frag:W1,meshnormal_vert:q1,meshnormal_frag:X1,meshphong_vert:Y1,meshphong_frag:Z1,meshphysical_vert:J1,meshphysical_frag:$1,meshtoon_vert:K1,meshtoon_frag:j1,points_vert:Q1,points_frag:ey,shadow_vert:ty,shadow_frag:ny,sprite_vert:iy,sprite_frag:sy},ao=class extends dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Pa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new En(5,5,5),r=new nn({name:"CubemapFromEquirect",uniforms:or(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Pn,blending:tr});r.uniforms.tEquirect.value=t;let a=new Ft(s,r),o=t.minFilter;return t.minFilter===sr&&(t.minFilter=hn),new Xr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Oc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Xr(1,10,null),this._boxMesh=new Ft(new En(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===us||e.mapping===Ds?(this._cubemapMaterial===null&&(this._cubemapMaterial=jf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Kf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function kc(i,e,t){return new ao(i,{minFilter:sr,generateMipmaps:e,type:jn,colorSpace:Ma,depthBuffer:t})}function jr(i,e,t){return new nn({name:i,uniforms:e,vertexShader:vt.cube_vert,fragmentShader:t,side:Pn,blending:tr,depthTest:!1,depthWrite:!1})}function Kf(i){return jr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function jf(i){return jr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ry=256,Qf=256,ay=512,Uh=class{constructor(e){this._cubeMapGenerator=new Oc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(no(6/r),16),ry),o=Math.min(2*a,Qf),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=kc(a,!1,!1),n.texture.minFilter=hn);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=oy());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===us||e.mapping===Ds?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(no(s),Qf),ay);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=kc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function oy(){return jr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var qe={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new dt}},envmap:{envMap:{value:null},envMapRotation:{value:new dt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new dt},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0},uvTransform:{value:new dt}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}}},Wi={basic:{uniforms:Tn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.fog]),vertexShader:vt.meshbasic_vert,fragmentShader:vt.meshbasic_frag},lambert:{uniforms:Tn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new rt(0)},envMapIntensity:{value:1}}]),vertexShader:vt.meshlambert_vert,fragmentShader:vt.meshlambert_frag},phong:{uniforms:Tn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:vt.meshphong_vert,fragmentShader:vt.meshphong_frag},standard:{uniforms:Tn([qe.common,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.roughnessmap,qe.metalnessmap,qe.fog,qe.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag},toon:{uniforms:Tn([qe.common,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.gradientmap,qe.fog,qe.lights,{emissive:{value:new rt(0)}}]),vertexShader:vt.meshtoon_vert,fragmentShader:vt.meshtoon_frag},matcap:{uniforms:Tn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,{matcap:{value:null}}]),vertexShader:vt.meshmatcap_vert,fragmentShader:vt.meshmatcap_frag},points:{uniforms:Tn([qe.points,qe.fog]),vertexShader:vt.points_vert,fragmentShader:vt.points_frag},dashed:{uniforms:Tn([qe.common,qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:vt.linedashed_vert,fragmentShader:vt.linedashed_frag},depth:{uniforms:Tn([qe.common,qe.displacementmap]),vertexShader:vt.depth_vert,fragmentShader:vt.depth_frag},normal:{uniforms:Tn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,{opacity:{value:1}}]),vertexShader:vt.meshnormal_vert,fragmentShader:vt.meshnormal_frag},sprite:{uniforms:Tn([qe.sprite,qe.fog]),vertexShader:vt.sprite_vert,fragmentShader:vt.sprite_frag},background:{uniforms:{uvTransform:{value:new dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:vt.background_vert,fragmentShader:vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new dt}},vertexShader:vt.backgroundCube_vert,fragmentShader:vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:vt.cube_vert,fragmentShader:vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:vt.equirect_vert,fragmentShader:vt.equirect_frag},distance:{uniforms:Tn([qe.common,qe.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:vt.distance_vert,fragmentShader:vt.distance_frag},shadow:{uniforms:Tn([qe.lights,qe.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:vt.shadow_vert,fragmentShader:vt.shadow_frag}};Wi.physical={uniforms:Tn([Wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new dt},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new dt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new dt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new dt},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new dt},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new dt},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new dt},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new dt}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag};var Uc={r:0,b:0,g:0},ly=new Mt,vp=new dt;vp.set(-1,0,0,0,1,0,0,0,1);function cy(i,e,t,n,s,r){let a=new rt(0),o=s===!0?0:1,l,c,u=null,d=0,h=null,f=new WeakMap,p=null;function y(E){let _=E.isScene===!0?E.background:null;if(_&&_.isTexture){let x=_.mapping;(x===us||x===Ds||x===Za||x===Ja)&&E.backgroundBlurriness>0&&_.isPMREMTexture===!1?_=m(E):_=e.get(_)}return _}function m(E){let _=E.background,x=f.get(E);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(E,x));let S=E.backgroundBlurriness;if(x.texture!==_||x.version!==_.pmremVersion||x.blurriness!==S){let D=_.image;if(!(D&&(_.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;p===null&&(p=new Uh(i)),x.renderTarget=p.fromTexture(_,S,x.renderTarget),x.texture!==_&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),_.addEventListener("dispose",x.onTextureDispose),x.texture=_),x.version=_.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function g(E){let _=!1,x=y(E);x===null?A(a,o):x&&x.isColor&&(A(x,1),_=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(E,_){let x=y(_);x&&x.isCubeTexture?(c===void 0&&(c=new Ft(new En(1,1,1),new nn({name:"BackgroundCubeMaterial",uniforms:or(Wi.backgroundCube.uniforms),vertexShader:Wi.backgroundCube.vertexShader,fragmentShader:Wi.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,D,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ly.makeRotationFromEuler(_.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(vp),c.material.toneMapped=bt.getTransfer(x.colorSpace)!==Pt,(u!==x||d!==x.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,h=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Ft(new Xt(2,2),new nn({name:"BackgroundMaterial",uniforms:or(Wi.background.uniforms),vertexShader:Wi.background.vertexShader,fragmentShader:Wi.background.fragmentShader,side:Ps,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=bt.getTransfer(x.colorSpace)!==Pt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,d=x.version,h=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function A(E,_){E.getRGB(Uc,Eh(i)),t.buffers.color.setClear(Uc.r,Uc.g,Uc.b,_,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(E,_=1){a.set(E),o=_,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,A(a,o)},render:g,addToRenderList:v,dispose:M}}function uy(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(R,I,L,N,O){let Y=!1,W=d(R,N,L,I);r!==W&&(r=W,c(r.object)),Y=f(R,N,L,O),Y&&p(R,N,L,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,M(R,I,L,N),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function u(R){return i.deleteVertexArray(R)}function d(R,I,L,N){let O=N.wireframe===!0,Y=n[I.id];Y===void 0&&(Y={},n[I.id]=Y);let W=R.isInstancedMesh===!0?R.id:0,Z=Y[W];Z===void 0&&(Z={},Y[W]=Z);let V=Z[L.id];V===void 0&&(V={},Z[L.id]=V);let Q=V[O];return Q===void 0&&(Q=h(l()),V[O]=Q),Q}function h(R){let I=[],L=[],N=[];for(let O=0;O<t;O++)I[O]=0,L[O]=0,N[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:L,attributeDivisors:N,object:R,attributes:{},index:null}}function f(R,I,L,N){let O=r.attributes,Y=I.attributes,W=0,Z=L.getAttributes();for(let V in Z)if(Z[V].location>=0){let j=O[V],he=Y[V];if(he===void 0&&(V==="instanceMatrix"&&R.instanceMatrix&&(he=R.instanceMatrix),V==="instanceColor"&&R.instanceColor&&(he=R.instanceColor)),j===void 0||j.attribute!==he||he&&j.data!==he.data)return!0;W++}return r.attributesNum!==W||r.index!==N}function p(R,I,L,N){let O={},Y=I.attributes,W=0,Z=L.getAttributes();for(let V in Z)if(Z[V].location>=0){let j=Y[V];j===void 0&&(V==="instanceMatrix"&&R.instanceMatrix&&(j=R.instanceMatrix),V==="instanceColor"&&R.instanceColor&&(j=R.instanceColor));let he={};he.attribute=j,j&&j.data&&(he.data=j.data),O[V]=he,W++}r.attributes=O,r.attributesNum=W,r.index=N}function y(){let R=r.newAttributes;for(let I=0,L=R.length;I<L;I++)R[I]=0}function m(R){g(R,0)}function g(R,I){let L=r.newAttributes,N=r.enabledAttributes,O=r.attributeDivisors;L[R]=1,N[R]===0&&(i.enableVertexAttribArray(R),N[R]=1),O[R]!==I&&(i.vertexAttribDivisor(R,I),O[R]=I)}function v(){let R=r.newAttributes,I=r.enabledAttributes;for(let L=0,N=I.length;L<N;L++)I[L]!==R[L]&&(i.disableVertexAttribArray(L),I[L]=0)}function A(R,I,L,N,O,Y,W){W===!0?i.vertexAttribIPointer(R,I,L,O,Y):i.vertexAttribPointer(R,I,L,N,O,Y)}function M(R,I,L,N){y();let O=N.attributes,Y=L.getAttributes(),W=I.defaultAttributeValues;for(let Z in Y){let V=Y[Z];if(V.location>=0){let Q=O[Z];if(Q===void 0&&(Z==="instanceMatrix"&&R.instanceMatrix&&(Q=R.instanceMatrix),Z==="instanceColor"&&R.instanceColor&&(Q=R.instanceColor)),Q!==void 0){let j=Q.normalized,he=Q.itemSize,Fe=e.get(Q);if(Fe===void 0)continue;let X=Fe.buffer,xe=Fe.type,pe=Fe.bytesPerElement,Ge=xe===i.INT||xe===i.UNSIGNED_INT||Q.gpuType===Kl;if(Q.isInterleavedBufferAttribute){let $=Q.data,me=$.isInterleavedBuffer===!0?$.stride:$.itemSize,$e=Q.offset;if($.isInstancedInterleavedBuffer||$.isInstancedBufferAttribute){for(let Ee=0;Ee<V.locationSize;Ee++)g(V.location+Ee,$.meshPerAttribute);R.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Ee=0;Ee<V.locationSize;Ee++)m(V.location+Ee);i.bindBuffer(i.ARRAY_BUFFER,X);for(let Ee=0;Ee<V.locationSize;Ee++)A(V.location+Ee,he/V.locationSize,xe,j,me*pe,($e+he/V.locationSize*Ee)*pe,Ge)}else{if(Q.isInstancedBufferAttribute){for(let $=0;$<V.locationSize;$++)g(V.location+$,Q.meshPerAttribute);R.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let $=0;$<V.locationSize;$++)m(V.location+$);i.bindBuffer(i.ARRAY_BUFFER,X);for(let $=0;$<V.locationSize;$++)A(V.location+$,he/V.locationSize,xe,j,he*pe,he/V.locationSize*$*pe,Ge)}}else if(W!==void 0){let j=W[Z];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(V.location,j);break;case 3:i.vertexAttrib3fv(V.location,j);break;case 4:i.vertexAttrib4fv(V.location,j);break;default:i.vertexAttrib1fv(V.location,j)}}}}v()}function E(){D();for(let R in n){let I=n[R];for(let L in I){let N=I[L];for(let O in N){let Y=N[O];for(let W in Y)u(Y[W].object),delete Y[W];delete N[O]}}delete n[R]}}function _(R){if(n[R.id]===void 0)return;let I=n[R.id];for(let L in I){let N=I[L];for(let O in N){let Y=N[O];for(let W in Y)u(Y[W].object),delete Y[W];delete N[O]}}delete n[R.id]}function x(R){for(let I in n){let L=n[I];for(let N in L){let O=L[N];if(O[R.id]===void 0)continue;let Y=O[R.id];for(let W in Y)u(Y[W].object),delete Y[W];delete O[R.id]}}}function S(R){for(let I in n){let L=n[I],N=R.isInstancedMesh===!0?R.id:0,O=L[N];if(O!==void 0){for(let Y in O){let W=O[Y];for(let Z in W)u(W[Z].object),delete W[Z];delete O[Y]}delete L[N],Object.keys(L).length===0&&delete n[I]}}}function D(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:T,dispose:E,releaseStatesOfGeometry:_,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:m,disableUnusedAttributes:v}}function hy(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function dy(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==bi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let S=x===jn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==On&&x!==Dn&&!S&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(lt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&lt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&lt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),_=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:A,maxFragmentUniforms:M,maxSamples:E,samples:_}}function fy(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Zn,o=new dt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||s;return s=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let p=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,g=i.get(d);if(!s||p===null||p.length===0||r&&!m)r?u(null):c();else{let v=r?0:n,A=v*4,M=g.clippingState||null;l.value=M,M=u(p,h,A,f);for(let E=0;E!==A;++E)M[E]=t[E];g.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,p){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=l.value,p!==!0||m===null){let g=f+y*4,v=h.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let A=0,M=f;A!==y;++A,M+=4)a.copy(d[A]).applyMatrix4(v,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}var ep=256,py=3,my=20,Sp=256,_p=16,gy=3,xy=new k,yy=new rt,Ls=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Oc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=xy}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(yy));let m=new Xr(n,s,u);return m.position.copy(o),m.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=p,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ep,no(e))}_fromTexture(e,t){e.mapping===us||e.mapping===Ds?this._setSize(e.image.length===0?ep:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=kc(e,!1,!1),n=Math.log2(e)-py;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=kc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=vy(),this._integrationMaterial=Sy());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/_p);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-gy)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Sp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=_y());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function vy(){return jr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Sp}u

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
	`)}function Sy(){return jr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_p}},`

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
	`)}function _y(){return jr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${my}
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
	`)}function My(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===Za||f===Ja)if(e.has(h)){let p=e.get(h).texture;return o(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let y=new ao(p.height);return y.fromEquirectangularTexture(i,h),e.set(h,y),h.addEventListener("dispose",c),o(y.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,p=f===Za||f===Ja,y=f===us||f===Ds;if(p||y){let m=t.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new Ls(i)),m=p?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let v=h.image;return p&&v&&v.height>0||y&&v&&l(v)?(n===null&&(n=new Ls(i)),m=p?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,f){return f===Za?h.mapping=us:f===Ja&&(h.mapping=Ds),h}function l(h){let f=0,p=6;for(let y=0;y<p;y++)h[y]!==void 0&&f++;return f===p}function c(h){let f=h.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function by(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&li("WebGLRenderer: "+n+" extension not supported."),s}}}function Ay(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let y=r.get(p);y&&(e.remove(y),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function u(p){let y=p.attributes;for(let m in y)e.update(y[m],i.ARRAY_BUFFER)}function d(p){let y=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=y!==null?y.count:m.count-1,A=m.count>=65535?Hr:kr,M=new A(Math.ceil(v/3)*6,1),E=M.array;if(y!==null){let x=y.array;g=y.version;for(let S=0,D=0;S<v;S+=3){let T=x[S+0],R=x[S+1],I=x[S+2];E[D++]=T,E[D++]=R,E[D++]=R,E[D++]=I,E[D++]=I,E[D++]=T}}else{g=m.version;for(let x=0,S=0;x<v;x+=3){let D=x+0,T=x+1,R=x+2;E[S++]=D,E[S++]=T,E[S++]=T,E[S++]=R,E[S++]=R,E[S++]=D}}M.version=g;let _=r.get(p);_&&e.remove(_),r.set(p,M)}function h(p){let y=r.get(p);if(y){let m=p.index;m!==null&&y.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let y=s[p].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function Ey(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){i.drawElements(n,h,r,d*a),t.update(h,n,1)}function c(d,h,f){f!==0&&(i.drawElementsInstanced(n,h,r,d*a,f),t.update(h,n,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,f);let y=0;for(let m=0;m<f;m++)y+=h[m];t.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function wy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:ot("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Ty(i,e,t){let n=new WeakMap,s=new Dt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==d){let D=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",D)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],A=0;f===!0&&(A=1),p===!0&&(A=2),y===!0&&(A=3);let M=o.attributes.position.count*A,E=1;M>e.maxTextureSize&&(E=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let _=new Float32Array(M*E*4*d),x=new Aa(_,M,E,d);x.type=Dn,x.needsUpdate=!0;let S=A*4;for(let T=0;T<d;T++){let R=m[T],I=g[T],L=v[T],N=M*E*4*T;for(let O=0;O<R.count;O++){let Y=O*S;f===!0&&(s.fromBufferAttribute(R,O),_[N+Y+0]=s.x,_[N+Y+1]=s.y,_[N+Y+2]=s.z,_[N+Y+3]=0),p===!0&&(s.fromBufferAttribute(I,O),_[N+Y+4]=s.x,_[N+Y+5]=s.y,_[N+Y+6]=s.z,_[N+Y+7]=0),y===!0&&(s.fromBufferAttribute(L,O),_[N+Y+8]=s.x,_[N+Y+9]=s.y,_[N+Y+10]=s.z,_[N+Y+11]=L.itemSize===4?s.w:1)}}h={count:d,texture:x,size:new Ae(M,E)},n.set(o,h),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Cy(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var Ry={[sh]:"LINEAR_TONE_MAPPING",[rh]:"REINHARD_TONE_MAPPING",[ah]:"CINEON_TONE_MAPPING",[Xa]:"ACES_FILMIC_TONE_MAPPING",[lh]:"AGX_TONE_MAPPING",[Ya]:"NEUTRAL_TONE_MAPPING",[oh]:"CUSTOM_TONE_MAPPING"};function Py(i,e,t,n,s,r){let a=new dn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Vt;u.setAttribute("position",new mt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new mt([0,2,0,0,2,0],2));let d=new Nl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Ft(u,d),f=new er(-1,1,1,-1,0,1),p=null,y=null,m=!1,g,v=null,A=[],M=!1,E=performance.now();this.setSize=function(_,x){a.setSize(_,x),o!==null&&o.setSize(_,x),l!==null&&l.setSize(_,x);for(let S=0;S<A.length;S++){let D=A[S];D.setSize&&D.setSize(_,x)}},this.setEffects=function(_){A=_,M=A.length>0&&A[0].isRenderPass===!0;let x=a.width,S=a.height;A.length>0&&o===null&&(o=new dn(x,S,{type:jn,depthBuffer:!1,stencilBuffer:!1}),l=new dn(x,S,{type:jn,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&A.some(T=>T.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&c===null&&(c=new ls(x,S),r===!0&&(c.format=zi,c.type=rr)),a.dispose(),a.depthTexture=D?c:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let T=0;T<A.length;T++){let R=A[T];R.setSize&&R.setSize(x,S),D&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(_,x){if(m||_.toneMapping===Vi&&A.length===0)return!1;if(v=x,x!==null){let S=x.width,D=x.height;(a.width!==S||a.height!==D)&&this.setSize(S,D)}return M===!1&&_.setRenderTarget(a),g=_.toneMapping,_.toneMapping=Vi,!0},this.hasRenderPass=function(){return M},this.end=function(_){_.toneMapping=g,m=!0;let x=performance.now(),S=(x-E)/1e3;E=x;let D=a,T=o;for(let R=0;R<A.length;R++){let I=A[R];I.enabled!==!1&&(I.render(_,T,D,S),I.needsSwap!==!1&&(D=T,T=T===o?l:o))}if(p!==_.outputColorSpace||y!==_.toneMapping){p=_.outputColorSpace,y=_.toneMapping,d.defines={},bt.getTransfer(p)===Pt&&(d.defines.SRGB_TRANSFER="");let R=Ry[y];R&&(d.defines[R]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=D.texture,_.setRenderTarget(v),_.render(h,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Mp=new An,bp=new ls(1,1),Ap=new Da(1),Ep=new Aa,wp=new Cl,Tp=new Pa,tp=[],np=[],ip=new Float32Array(16),sp=new Float32Array(9),rp=new Float32Array(4);function Qr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=tp[s];if(r===void 0&&(r=new Float32Array(s),tp[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function on(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function ln(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Hc(i,e){let t=np[e];t===void 0&&(t=new Int32Array(e),np[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Dy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Iy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2fv(this.addr,e),ln(t,e)}}function Ly(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(on(t,e))return;i.uniform3fv(this.addr,e),ln(t,e)}}function Fy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4fv(this.addr,e),ln(t,e)}}function Ny(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),ln(t,e)}else{if(on(t,n))return;rp.set(n),i.uniformMatrix2fv(this.addr,!1,rp),ln(t,n)}}function Uy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),ln(t,e)}else{if(on(t,n))return;sp.set(n),i.uniformMatrix3fv(this.addr,!1,sp),ln(t,n)}}function By(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),ln(t,e)}else{if(on(t,n))return;ip.set(n),i.uniformMatrix4fv(this.addr,!1,ip),ln(t,n)}}function Oy(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function ky(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2iv(this.addr,e),ln(t,e)}}function Hy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;i.uniform3iv(this.addr,e),ln(t,e)}}function Vy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4iv(this.addr,e),ln(t,e)}}function zy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Gy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2uiv(this.addr,e),ln(t,e)}}function Wy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;i.uniform3uiv(this.addr,e),ln(t,e)}}function qy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4uiv(this.addr,e),ln(t,e)}}function Vc(i){return i.version===0&&(i.compareFunction=vh,i.needsUpdate=!0),i}function Xy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Vc(bp):r=Mp,t.setTexture2D(e||r,s)}function Yy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||wp,s)}function Zy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Vc(Ap):r=Tp,t.setTextureCube(e||r,s)}function Jy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Ep,s)}function $y(i){switch(i){case 5126:return Dy;case 35664:return Iy;case 35665:return Ly;case 35666:return Fy;case 35674:return Ny;case 35675:return Uy;case 35676:return By;case 5124:case 35670:return Oy;case 35667:case 35671:return ky;case 35668:case 35672:return Hy;case 35669:case 35673:return Vy;case 5125:return zy;case 36294:return Gy;case 36295:return Wy;case 36296:return qy;case 35678:case 36198:case 36298:case 36306:case 35682:return Xy;case 35679:case 36299:case 36307:return Yy;case 35680:case 36300:case 36308:case 36293:return Zy;case 36289:case 36303:case 36311:case 36292:return Jy}}function Ky(i,e){i.uniform1fv(this.addr,e)}function jy(i,e){let t=Qr(e,this.size,2);i.uniform2fv(this.addr,t)}function Qy(i,e){let t=Qr(e,this.size,3);i.uniform3fv(this.addr,t)}function ev(i,e){let t=Qr(e,this.size,4);i.uniform4fv(this.addr,t)}function tv(i,e){let t=Qr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function nv(i,e){let t=Qr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function iv(i,e){let t=Qr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function sv(i,e){i.uniform1iv(this.addr,e)}function rv(i,e){i.uniform2iv(this.addr,e)}function av(i,e){i.uniform3iv(this.addr,e)}function ov(i,e){i.uniform4iv(this.addr,e)}function lv(i,e){i.uniform1uiv(this.addr,e)}function cv(i,e){i.uniform2uiv(this.addr,e)}function uv(i,e){i.uniform3uiv(this.addr,e)}function hv(i,e){i.uniform4uiv(this.addr,e)}function dv(i,e,t){let n=this.cache,s=e.length,r=Hc(t,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Vc(bp):a=Mp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function fv(i,e,t){let n=this.cache,s=e.length,r=Hc(t,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||wp,r[a])}function pv(i,e,t){let n=this.cache,s=e.length,r=Hc(t,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Vc(Ap):a=Tp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function mv(i,e,t){let n=this.cache,s=e.length,r=Hc(t,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Ep,r[a])}function gv(i){switch(i){case 5126:return Ky;case 35664:return jy;case 35665:return Qy;case 35666:return ev;case 35674:return tv;case 35675:return nv;case 35676:return iv;case 5124:case 35670:return sv;case 35667:case 35671:return rv;case 35668:case 35672:return av;case 35669:case 35673:return ov;case 5125:return lv;case 36294:return cv;case 36295:return uv;case 36296:return hv;case 35678:case 36198:case 36298:case 36306:case 35682:return dv;case 35679:case 36299:case 36307:return fv;case 35680:case 36300:case 36308:case 36293:return pv;case 36289:case 36303:case 36311:case 36292:return mv}}var Bh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=$y(t.type)}},Oh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=gv(t.type)}},kh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Fh=/(\w+)(\])?(\[|\.)?/g;function ap(i,e){i.seq.push(e),i.map[e.id]=e}function xv(i,e,t){let n=i.name,s=n.length;for(Fh.lastIndex=0;;){let r=Fh.exec(n),a=Fh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){ap(t,c===void 0?new Bh(o,i,e):new Oh(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new kh(o),ap(t,d)),t=d}}}var $r=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);xv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function op(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var yv=37297,vv=0;function Sv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var lp=new dt;function _v(i){bt._getMatrix(lp,bt.workingColorSpace,i);let e=`mat3( ${lp.elements.map(t=>t.toFixed(4))} )`;switch(bt.getTransfer(i)){case ba:return[e,"LinearTransferOETF"];case Pt:return[e,"sRGBTransferOETF"];default:return lt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function cp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Sv(i.getShaderSource(e),o)}else return r}function Mv(i,e){let t=_v(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var bv={[sh]:"Linear",[rh]:"Reinhard",[ah]:"Cineon",[Xa]:"ACESFilmic",[lh]:"AgX",[Ya]:"Neutral",[oh]:"Custom"};function Av(i,e){let t=bv[e];return t===void 0?(lt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Bc=new k;function Ev(){bt.getLuminanceCoefficients(Bc);let i=Bc.x.toFixed(4),e=Bc.y.toFixed(4),t=Bc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ro).join(`
`)}function Tv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Cv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ro(i){return i!==""}function up(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function hp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Rv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hh(i){return i.replace(Rv,Pv)}function Pv(i,e){let t=vt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Hh(t)}var Dv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dp(i){return i.replace(Dv,Iv)}function Iv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function fp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Lv={[qa]:"SHADOWMAP_TYPE_PCF",[Yr]:"SHADOWMAP_TYPE_VSM"};function Fv(i){return Lv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Nv={[Ds]:"ENVMAP_MODE_REFRACTION"};function Uv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Nv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Bv={[ih]:"ENVMAP_BLENDING_MULTIPLY",[wf]:"ENVMAP_BLENDING_MIX",[Tf]:"ENVMAP_BLENDING_ADD"};function Ov(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Bv[i.combine]||"ENVMAP_BLENDING_NONE"}function kv(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Fv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Uv(t),d=Ov(t),h=wv(t),f=Tv(r),p=s.createProgram(),y,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ro).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ro).join(`
`),m.length>0&&(m+=`
`)):(y=[fp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ro).join(`
`),m=[fp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vi?"#define TONE_MAPPING":"",t.toneMapping!==Vi?vt.tonemapping_pars_fragment:"",t.toneMapping!==Vi?Av("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",vt.colorspace_pars_fragment,Mv("linearToOutputTexel",t.outputColorSpace),Ev(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ro).join(`
`)),a=Hh(a),a=up(a,t),a=hp(a,t),o=Hh(o),o=up(o,t),o=hp(o,t),a=dp(a),o=dp(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",t.glslVersion===Sh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Sh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+y+a,A=g+m+o,M=op(s,s.VERTEX_SHADER,v),E=op(s,s.FRAGMENT_SHADER,A);s.attachShader(p,M),s.attachShader(p,E),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function _(T){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(p)||"",I=s.getShaderInfoLog(M)||"",L=s.getShaderInfoLog(E)||"",N=R.trim(),O=I.trim(),Y=L.trim(),W=!0,Z=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,E);else{let V=cp(s,M,"vertex"),Q=cp(s,E,"fragment");ot("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+N+`
`+V+`
`+Q)}else N!==""?lt("WebGLProgram: Program Info Log:",N):(O===""||Y==="")&&(Z=!1);Z&&(T.diagnostics={runnable:W,programLog:N,vertexShader:{log:O,prefix:y},fragmentShader:{log:Y,prefix:m}})}s.deleteShader(M),s.deleteShader(E),x=new $r(s,p),S=Cv(s,p)}let x;this.getUniforms=function(){return x===void 0&&_(this),x};let S;this.getAttributes=function(){return S===void 0&&_(this),S};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(p,yv)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=vv++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=E,this}var Hv=0,Vh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new zh(e),t.set(e,n)),n}},zh=class{constructor(e){this.id=Hv++,this.code=e,this.usedTimes=0}};function Vv(i){return i===Is||i===eo||i===to}function zv(i,e,t,n,s,r){let a=new Ea,o=new Vh,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,S,D,T,R,I){let L=T.fog,N=R.geometry,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?T.environment:null,Y=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,W=e.get(x.envMap||O,Y),Z=h[x.type],V=n.precision;x.precision!==null&&(V=n.getMaxPrecision(x.precision),V!==x.precision&&lt("WebGLProgram.getParameters:",x.precision,"not supported, using",V,"instead."));let Q=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,j=Q!==void 0?Q.length:0,he=0;N.morphAttributes.position!==void 0&&(he=1),N.morphAttributes.normal!==void 0&&(he=2),N.morphAttributes.color!==void 0&&(he=3);let Fe,X,xe,pe;if(Z){let se=Wi[Z];Fe=se.vertexShader,X=se.fragmentShader}else{Fe=x.vertexShader,X=x.fragmentShader;let se=o.getVertexShaderStage(x),Oe=o.getFragmentShaderStage(x);o.update(x,se,Oe),xe=se.id,pe=Oe.id}let Ge=i.getRenderTarget(),$=i.state.buffers.depth.getReversed(),me=R.isInstancedMesh===!0,$e=R.isBatchedMesh===!0,Ee=!!x.map,Ze=!!x.matcap,Re=!!W,ne=Re&&W.isPMREMTexture===!0,we=!!x.aoMap,fe=!!x.lightMap,Be=!!x.bumpMap&&x.wireframe===!1,Ne=!!x.normalMap,Je=!!x.displacementMap,ze=!!x.emissiveMap,ut=!!x.metalnessMap,at=!!x.roughnessMap,ft=x.anisotropy>0,H=x.clearcoat>0,ue=x.diffuseRoughness>0,ge=x.dispersion>0,G=x.retroreflectivity>0,B=x.iridescence>0,Me=x.sheen>0,be=x.transmission>0,De=ft&&!!x.anisotropyMap,C=H&&!!x.clearcoatMap,b=H&&!!x.clearcoatNormalMap,q=H&&!!x.clearcoatRoughnessMap,de=ue&&!!x.diffuseRoughnessMap,ce=B&&!!x.iridescenceMap,ye=B&&!!x.iridescenceThicknessMap,Ce=Me&&!!x.sheenColorMap,ae=Me&&!!x.sheenRoughnessMap,le=!!x.specularMap,Le=!!x.specularColorMap,Ve=!!x.specularIntensityMap,F=be&&!!x.transmissionMap,ie=be&&!!x.thicknessMap,ve=!!x.gradientMap,Ie=!!x.alphaMap,He=x.alphaTest>0,P=!!x.alphaHash,oe=!!x.extensions,z=Vi;x.toneMapped&&(Ge===null||Ge.isXRRenderTarget===!0)&&(z=i.toneMapping);let te=ne?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,re={shaderID:Z,shaderType:x.type,shaderName:x.name,vertexShader:Fe,fragmentShader:X,defines:x.defines,customVertexShaderID:xe,customFragmentShaderID:pe,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:V,batching:$e,batchingColor:$e&&R._colorsTexture!==null,instancing:me,instancingColor:me&&R.instanceColor!==null,instancingMorph:me&&R.morphTexture!==null,outputColorSpace:Ge===null?i.outputColorSpace:Ge.isXRRenderTarget===!0?Ge.texture.colorSpace:bt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ee,matcap:Ze,envMap:Re,envMapMode:Re&&W.mapping,envMapPMREM:ne,envMapMaxLod:ne?te.length-1:null,envMapSize:ne?te[0].width:null,aoMap:we,lightMap:fe,bumpMap:Be,normalMap:Ne,displacementMap:Je,emissiveMap:ze,normalMapObjectSpace:Ne&&x.normalMapType===Pf,normalMapTangentSpace:Ne&&x.normalMapType===Fc,packedNormalMap:Ne&&x.normalMapType===Fc&&Vv(x.normalMap.format),metalnessMap:ut,roughnessMap:at,anisotropy:ft,anisotropyMap:De,clearcoat:H,clearcoatMap:C,clearcoatNormalMap:b,clearcoatRoughnessMap:q,diffuseRoughness:ue,diffuseRoughnessMap:de,dispersion:ge,retroreflection:G,iridescence:B,iridescenceMap:ce,iridescenceThicknessMap:ye,sheen:Me,sheenColorMap:Ce,sheenRoughnessMap:ae,specularMap:le,specularColorMap:Le,specularIntensityMap:Ve,transmission:be,transmissionMap:F,thicknessMap:ie,gradientMap:ve,opaque:x.transparent===!1&&x.blending===Zr&&x.alphaToCoverage===!1,alphaMap:Ie,alphaTest:He,alphaHash:P,combine:x.combine,mapUv:Ee&&f(x.map.channel),aoMapUv:we&&f(x.aoMap.channel),lightMapUv:fe&&f(x.lightMap.channel),bumpMapUv:Be&&f(x.bumpMap.channel),normalMapUv:Ne&&f(x.normalMap.channel),displacementMapUv:Je&&f(x.displacementMap.channel),emissiveMapUv:ze&&f(x.emissiveMap.channel),metalnessMapUv:ut&&f(x.metalnessMap.channel),roughnessMapUv:at&&f(x.roughnessMap.channel),anisotropyMapUv:De&&f(x.anisotropyMap.channel),clearcoatMapUv:C&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:de&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:ce&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:ae&&f(x.sheenRoughnessMap.channel),specularMapUv:le&&f(x.specularMap.channel),specularColorMapUv:Le&&f(x.specularColorMap.channel),specularIntensityMapUv:Ve&&f(x.specularIntensityMap.channel),transmissionMapUv:F&&f(x.transmissionMap.channel),thicknessMapUv:ie&&f(x.thicknessMap.channel),alphaMapUv:Ie&&f(x.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Ne||ft),vertexNormals:!!N.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!N.attributes.uv&&(Ee||Ie),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||N.attributes.normal===void 0&&Ne===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:$,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:he,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(se=>se.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:z,decodeVideoTexture:Ee&&x.map.isVideoTexture===!0&&bt.getTransfer(x.map.colorSpace)===Pt,decodeVideoTextureEmissive:ze&&x.emissiveMap.isVideoTexture===!0&&bt.getTransfer(x.emissiveMap.colorSpace)===Pt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Yt,flipSided:x.side===Pn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:oe&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(oe&&x.extensions.multiDraw===!0||$e)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return re.vertexUv1s=l.has(1),re.vertexUv2s=l.has(2),re.vertexUv3s=l.has(3),l.clear(),re}function y(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let D in x.defines)S.push(D),S.push(x.defines[D]);return x.isRawShaderMaterial===!1&&(m(S,x),g(S,x)),S.push(x.customProgramCacheKey),S.join()}function m(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function g(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let S=h[x.type],D;if(S){let T=Wi[S];D=Nc.clone(T.uniforms)}else D=x.uniforms;return D}function A(x,S){let D=u.get(S);return D!==void 0?++D.usedTimes:(D=new kv(i,S,x,s),c.push(D),u.set(S,D)),D}function M(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function E(x){o.remove(x)}function _(){o.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:v,acquireProgram:A,releaseProgram:M,releaseShaderCache:E,programs:c,dispose:_}}function Gv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Wv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function pp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function mp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,p,y,m,g){let v=i[e];return v===void 0?(v={id:h.id,object:h,geometry:f,material:p,materialVariant:a(h),groupOrder:y,renderOrder:h.renderOrder,z:m,group:g},i[e]=v):(v.id=h.id,v.object=h,v.geometry=f,v.material=p,v.materialVariant=a(h),v.groupOrder=y,v.renderOrder=h.renderOrder,v.z=m,v.group=g),e++,v}function l(h,f,p,y,m,g,v){v.reversedDepth===!0&&(m=-m);let A=o(h,f,p,y,m,g);p.transmission>0?n.push(A):p.transparent===!0?s.push(A):t.push(A)}function c(h,f,p,y,m,g){let v=o(h,f,p,y,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):t.unshift(v)}function u(h,f){t.length>1&&t.sort(h||Wv),n.length>1&&n.sort(f||pp),s.length>1&&s.sort(f||pp)}function d(){for(let h=e,f=i.length;h<f;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function qv(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new mp,i.set(n,[a])):s>=r.length?(a=new mp,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Xv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new k,color:new rt};break;case"SpotLight":t={position:new k,direction:new k,color:new rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new rt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new rt,groundColor:new rt};break;case"RectAreaLight":t={color:new rt,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function Yv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Zv=0;function Jv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function $v(i){let e=new Xv,t=Yv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new k,r=new Mt,a=new Mt;function o(c){let u=0,d=0,h=0,f=0,p=0,y=0,m=0,g=0,v=0,A=0,M=0,E=0,_=0,x=0,S=0,D=0;c.sort(Jv);for(let R=0,I=c.length;R<I;R++){let L=c[R],N=L.color,O=L.intensity,Y=L.distance,W=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Is?W=L.shadow.map.texture:W=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=N.r*O,d+=N.g*O,h+=N.b*O;else if(L.isSunLight){let Z=e.get(L);if(Z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let V=L.shadow,Q=t.get(L);Q.shadowIntensity=V.intensity,Q.shadowBias=V.bias,Q.shadowNormalBias=V.normalBias,Q.shadowRadius=V.radius,Q.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[p]=Q,n.sunShadowMap[p]=W;let j=V.getViewportCount();for(let he=0;he<j;he++)n.sunShadowMatrix[y+he]=V.getMatrix(he),n.sunShadowCascade[y+he]=V._cascadeData[he];y+=j,p++}n.sun[f]=Z,f++}else if(L.isDirectionalLight){let Z=e.get(L);if(Z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let V=L.shadow,Q=t.get(L);Q.shadowIntensity=V.intensity,Q.shadowBias=V.bias,Q.shadowNormalBias=V.normalBias,Q.shadowRadius=V.radius,Q.shadowMapSize=V.mapSize,n.directionalShadow[m]=Q,n.directionalShadowMap[m]=W,n.directionalShadowMatrix[m]=L.shadow.matrix,E++}n.directional[m]=Z,m++}else if(L.isSpotLight){let Z=e.get(L);Z.position.setFromMatrixPosition(L.matrixWorld),Z.color.copy(N).multiplyScalar(O),Z.distance=Y,Z.coneCos=Math.cos(L.angle),Z.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Z.decay=L.decay,n.spot[v]=Z;let V=L.shadow;if(L.map&&(n.spotLightMap[S]=L.map,S++,V.updateMatrices(L),L.castShadow&&D++),n.spotLightMatrix[v]=V.matrix,L.castShadow){let Q=t.get(L);Q.shadowIntensity=V.intensity,Q.shadowBias=V.bias,Q.shadowNormalBias=V.normalBias,Q.shadowRadius=V.radius,Q.shadowMapSize=V.mapSize,n.spotShadow[v]=Q,n.spotShadowMap[v]=W,x++}v++}else if(L.isRectAreaLight){let Z=e.get(L);Z.color.copy(N).multiplyScalar(O),Z.halfWidth.set(L.width*.5,0,0),Z.halfHeight.set(0,L.height*.5,0),n.rectArea[A]=Z,A++}else if(L.isPointLight){let Z=e.get(L);if(Z.color.copy(L.color).multiplyScalar(L.intensity),Z.distance=L.distance,Z.decay=L.decay,L.castShadow){let V=L.shadow,Q=t.get(L);Q.shadowIntensity=V.intensity,Q.shadowBias=V.bias,Q.shadowNormalBias=V.normalBias,Q.shadowRadius=V.radius,Q.shadowMapSize=V.mapSize,Q.shadowCameraNear=V.camera.near,Q.shadowCameraFar=V.camera.far,n.pointShadow[g]=Q,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=L.shadow.matrix,_++}n.point[g]=Z,g++}else if(L.isHemisphereLight){let Z=e.get(L);Z.skyColor.copy(L.color).multiplyScalar(O),Z.groundColor.copy(L.groundColor).multiplyScalar(O),n.hemi[M]=Z,M++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=qe.LTC_FLOAT_1,n.rectAreaLTC2=qe.LTC_FLOAT_2):(n.rectAreaLTC1=qe.LTC_HALF_1,n.rectAreaLTC2=qe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let T=n.hash;(T.sunLength!==f||T.directionalLength!==m||T.pointLength!==g||T.spotLength!==v||T.rectAreaLength!==A||T.hemiLength!==M||T.numSunShadows!==p||T.numDirectionalShadows!==E||T.numPointShadows!==_||T.numSpotShadows!==x||T.numSpotMaps!==S)&&(n.sun.length=f,n.directional.length=m,n.spot.length=v,n.rectArea.length=A,n.point.length=g,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=_,n.pointShadowMap.length=_,n.pointShadowMatrix.length=_,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-D,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=D,T.sunLength=f,T.directionalLength=m,T.pointLength=g,T.spotLength=v,T.rectAreaLength=A,T.hemiLength=M,T.numSunShadows=p,T.numDirectionalShadows=E,T.numPointShadows=_,T.numSpotShadows=x,T.numSpotMaps=S,n.version=Zv++)}function l(c,u){let d=0,h=0,f=0,p=0,y=0,m=0,g=u.matrixWorldInverse;for(let v=0,A=c.length;v<A;v++){let M=c[v];if(M.isSunLight){let E=n.sun[d];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(g),d++}else if(M.isDirectionalLight){let E=n.directional[h];E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),h++}else if(M.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let E=n.rectArea[y];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),y++}else if(M.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function gp(i){let e=new $v(i),t=[],n=[],s=[];function r(d){u.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Kv(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new gp(i),e.set(s,[o])):r>=a.length?(o=new gp(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var jv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qv=`uniform sampler2D shadow_pass;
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
}`,eS=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],tS=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],xp=new Mt,so=new k,Nh=new k;function nS(i,e,t){let n=new Es,s=new Ae,r=new Ae,a=new Dt,o=new Ul,l=new Bl,c={},u=t.maxTextureSize,d={[Ps]:Pn,[Pn]:Ps,[Yt]:Yt},h=new nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:jv,fragmentShader:Qv}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let p=new Vt;p.setAttribute("position",new Nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ft(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qa;let g=this.type;this.render=function(_,x,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||_.length===0)return;this.type===of&&(lt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=qa);let D=i.getRenderTarget(),T=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),I=i.state;I.setBlending(tr),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let L=g!==this.type;L&&x.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(O=>O.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,O=_.length;N<O;N++){let Y=_[N],W=Y.shadow;if(W===void 0){lt("WebGLShadowMap:",Y,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let Z=W.getFrameExtents();s.multiply(Z),r.copy(W.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Z.x),s.x=r.x*Z.x,W.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Z.y),s.y=r.y*Z.y,W.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=V,W.map===null||L===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Yr){if(Y.isPointLight){lt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new dn(s.x,s.y,{format:Is,type:jn,minFilter:hn,magFilter:hn,generateMipmaps:!1}),W.map.texture.name=Y.name+".shadowMap",W.map.depthTexture=new ls(s.x,s.y,Dn),W.map.depthTexture.name=Y.name+".shadowMapDepth",W.map.depthTexture.format=Bi,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=qt,W.map.depthTexture.magFilter=qt}else Y.isPointLight?(W.map=new ao(s.x),W.map.depthTexture=new Da(s.x,Mi)):(W.map=new dn(s.x,s.y),W.map.depthTexture=new ls(s.x,s.y,Mi)),W.map.depthTexture.name=Y.name+".shadowMap",W.map.depthTexture.format=Bi,this.type===qa?(W.map.depthTexture.compareFunction=V?yh:xh,W.map.depthTexture.minFilter=hn,W.map.depthTexture.magFilter=hn):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=qt,W.map.depthTexture.magFilter=qt);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let Q=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();Y.isPointLight!==!0&&W.updateMatrices(Y,S);let j=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:S.layers;for(let he=0;he<Q;he++){let Fe=W.getCamera(he);if(Y.isPointLight){let X=W.camera,xe=W.matrix,pe=Y.distance||X.far;pe!==X.far&&(X.far=pe,X.updateProjectionMatrix()),so.setFromMatrixPosition(Y.matrixWorld),X.position.copy(so),Nh.copy(X.position),Nh.add(eS[he]),X.up.copy(tS[he]),X.lookAt(Nh),X.updateMatrixWorld(),xe.makeTranslation(-so.x,-so.y,-so.z),xp.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),W._frustum.setFromProjectionMatrix(xp,X.coordinateSystem,X.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,he),i.clear();else{he===0&&(i.setRenderTarget(W.map),i.clear());let X=W.getViewport(he);a.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),I.viewport(a)}n=W.getFrustum(he),M(x,S,Fe,Y,j,this.type)}W.isPointLightShadow!==!0&&this.type===Yr&&v(W,S),W.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(D,T,R)};function v(_,x){let S=e.update(y);h.defines.VSM_SAMPLES!==_.blurSamples&&(h.defines.VSM_SAMPLES=_.blurSamples,f.defines.VSM_SAMPLES=_.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),_.mapPass===null?_.mapPass=new dn(s.x,s.y,{format:Is,type:jn}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),h.uniforms.shadow_pass.value=_.map.depthTexture,h.uniforms.resolution.value.set(_.map.width,_.map.height),h.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(x,null,S,h,y,null),f.uniforms.shadow_pass.value=_.mapPass.texture,f.uniforms.resolution.value.set(_.map.width,_.map.height),f.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(x,null,S,f,y,null)}function A(_,x,S,D){let T=null,R=S.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(R!==void 0)T=R;else if(T=S.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let I=T.uuid,L=x.uuid,N=c[I];N===void 0&&(N={},c[I]=N);let O=N[L];O===void 0&&(O=T.clone(),N[L]=O,x.addEventListener("dispose",E)),T=O}if(T.visible=x.visible,T.wireframe=x.wireframe,D===Yr?T.side=x.shadowSide!==null?x.shadowSide:x.side:T.side=x.shadowSide!==null?x.shadowSide:d[x.side],T.alphaMap=x.alphaMap,T.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,T.map=x.map,T.clipShadows=x.clipShadows,T.clippingPlanes=x.clippingPlanes,T.clipIntersection=x.clipIntersection,T.displacementMap=x.displacementMap,T.displacementScale=x.displacementScale,T.displacementBias=x.displacementBias,T.wireframeLinewidth=x.wireframeLinewidth,T.linewidth=x.linewidth,S.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let I=i.properties.get(T);I.light=S}return T}function M(_,x,S,D,T,R){if(_.visible===!1)return;if(_.layers.test(T)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&R===Yr)&&(!_.frustumCulled||_.intersectsFrustum(n))){_.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,_.matrixWorld);let N=e.update(_),O=_.material;if(Array.isArray(O)){let Y=N.groups;for(let W=0,Z=Y.length;W<Z;W++){let V=Y[W],Q=O[V.materialIndex];if(Q&&Q.visible){let j=A(_,Q,D,R);_.onBeforeShadow(i,_,x,S,N,j,V),i.renderBufferDirect(S,null,N,j,_,V),_.onAfterShadow(i,_,x,S,N,j,V)}}}else if(O.visible){let Y=A(_,O,D,R);_.onBeforeShadow(i,_,x,S,N,Y,null),i.renderBufferDirect(S,null,N,Y,_,null),_.onAfterShadow(i,_,x,S,N,Y,null)}}let L=_.children;for(let N=0,O=L.length;N<O;N++)M(L[N],x,S,D,T,R)}function E(_){_.target.removeEventListener("dispose",E);for(let S in c){let D=c[S],T=_.target.uuid;T in D&&(D[T].dispose(),delete D[T])}}}function iS(i,e){function t(){let F=!1,ie=new Dt,ve=null,Ie=new Dt(0,0,0,0);return{setMask:function(He){ve!==He&&!F&&(i.colorMask(He,He,He,He),ve=He)},setLocked:function(He){F=He},setClear:function(He,P,oe,z,te){te===!0&&(He*=z,P*=z,oe*=z),ie.set(He,P,oe,z),Ie.equals(ie)===!1&&(i.clearColor(He,P,oe,z),Ie.copy(ie))},reset:function(){F=!1,ve=null,Ie.set(-1,0,0,0)}}}function n(){let F=!1,ie=!1,ve=null,Ie=null,He=null;return{setReversed:function(P){if(ie!==P){let oe=e.get("EXT_clip_control");P?oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.ZERO_TO_ONE_EXT):oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.NEGATIVE_ONE_TO_ONE_EXT),ie=P;let z=He;He=null,this.setClear(z)}},getReversed:function(){return ie},setTest:function(P){P?$(i.DEPTH_TEST):me(i.DEPTH_TEST)},setMask:function(P){ve!==P&&!F&&(i.depthMask(P),ve=P)},setFunc:function(P){if(ie&&(P=Vf[P]),Ie!==P){switch(P){case xl:i.depthFunc(i.NEVER);break;case yl:i.depthFunc(i.ALWAYS);break;case vl:i.depthFunc(i.LESS);break;case Ir:i.depthFunc(i.LEQUAL);break;case Sl:i.depthFunc(i.EQUAL);break;case _l:i.depthFunc(i.GEQUAL);break;case Ml:i.depthFunc(i.GREATER);break;case bl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ie=P}},setLocked:function(P){F=P},setClear:function(P){He!==P&&(He=P,ie&&(P=1-P),i.clearDepth(P))},reset:function(){F=!1,ve=null,Ie=null,He=null,ie=!1}}}function s(){let F=!1,ie=null,ve=null,Ie=null,He=null,P=null,oe=null,z=null,te=null;return{setTest:function(re){F||(re?$(i.STENCIL_TEST):me(i.STENCIL_TEST))},setMask:function(re){ie!==re&&!F&&(i.stencilMask(re),ie=re)},setFunc:function(re,se,Oe){(ve!==re||Ie!==se||He!==Oe)&&(i.stencilFunc(re,se,Oe),ve=re,Ie=se,He=Oe)},setOp:function(re,se,Oe){(P!==re||oe!==se||z!==Oe)&&(i.stencilOp(re,se,Oe),P=re,oe=se,z=Oe)},setLocked:function(re){F=re},setClear:function(re){te!==re&&(i.clearStencil(re),te=re)},reset:function(){F=!1,ie=null,ve=null,Ie=null,He=null,P=null,oe=null,z=null,te=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,u={},d={},h={},f=new WeakMap,p=[],y=null,m=!1,g=null,v=null,A=null,M=null,E=null,_=null,x=null,S=new rt(0,0,0),D=0,T=!1,R=null,I=null,L=null,N=null,O=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,Z=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(V)[1]),W=Z>=1):V.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),W=Z>=2);let Q=null,j={},he=i.getParameter(i.SCISSOR_BOX),Fe=i.getParameter(i.VIEWPORT),X=new Dt().fromArray(he),xe=new Dt().fromArray(Fe);function pe(F,ie,ve,Ie){let He=new Uint8Array(4),P=i.createTexture();i.bindTexture(F,P),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let oe=0;oe<ve;oe++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(ie,0,i.RGBA,1,1,Ie,0,i.RGBA,i.UNSIGNED_BYTE,He):i.texImage2D(ie+oe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,He);return P}let Ge={};Ge[i.TEXTURE_2D]=pe(i.TEXTURE_2D,i.TEXTURE_2D,1),Ge[i.TEXTURE_CUBE_MAP]=pe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ge[i.TEXTURE_2D_ARRAY]=pe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ge[i.TEXTURE_3D]=pe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),$(i.DEPTH_TEST),a.setFunc(Ir),Ne(!1),Je(ju),$(i.CULL_FACE),fe(tr);function $(F){u[F]!==!0&&(i.enable(F),u[F]=!0)}function me(F){u[F]!==!1&&(i.disable(F),u[F]=!1)}function $e(F,ie){return F===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===ie&&h[i.READ_FRAMEBUFFER]===ie?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ie),h[i.DRAW_FRAMEBUFFER]=ie,h[i.READ_FRAMEBUFFER]=ie,!0):h[F]===ie?!1:(i.bindFramebuffer(F,ie),h[F]=ie,!0)}function Ee(F){return F===i.FRAMEBUFFER&&(F=i.DRAW_FRAMEBUFFER),h[F]||null}function Ze(F,ie){let ve=p,Ie=!1;if(F){ve=f.get(ie),ve===void 0&&(ve=[],f.set(ie,ve));let He=F.textures;if(ve.length!==He.length||ve[0]!==i.COLOR_ATTACHMENT0){for(let P=0,oe=He.length;P<oe;P++)ve[P]=i.COLOR_ATTACHMENT0+P;ve.length=He.length,Ie=!0}}else ve[0]!==i.BACK&&(ve[0]=i.BACK,Ie=!0);Ie&&i.drawBuffers(ve)}function Re(F){return y!==F?(i.useProgram(F),y=F,!0):!1}let ne={[ir]:i.FUNC_ADD,[cf]:i.FUNC_SUBTRACT,[uf]:i.FUNC_REVERSE_SUBTRACT};ne[hf]=i.MIN,ne[df]=i.MAX;let we={[ff]:i.ZERO,[pf]:i.ONE,[mf]:i.SRC_COLOR,[th]:i.SRC_ALPHA,[_f]:i.SRC_ALPHA_SATURATE,[vf]:i.DST_COLOR,[xf]:i.DST_ALPHA,[gf]:i.ONE_MINUS_SRC_COLOR,[nh]:i.ONE_MINUS_SRC_ALPHA,[Sf]:i.ONE_MINUS_DST_COLOR,[yf]:i.ONE_MINUS_DST_ALPHA,[Mf]:i.CONSTANT_COLOR,[bf]:i.ONE_MINUS_CONSTANT_COLOR,[Af]:i.CONSTANT_ALPHA,[Ef]:i.ONE_MINUS_CONSTANT_ALPHA};function fe(F,ie,ve,Ie,He,P,oe,z,te,re){if(F===tr){m===!0&&(me(i.BLEND),m=!1);return}if(m===!1&&($(i.BLEND),m=!0),F!==lf){if(F!==g||re!==T){if((v!==ir||E!==ir)&&(i.blendEquation(i.FUNC_ADD),v=ir,E=ir),re)switch(F){case Zr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nr:i.blendFunc(i.ONE,i.ONE);break;case Qu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case eh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ot("WebGLState: Invalid blending: ",F);break}else switch(F){case Zr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Qu:ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case eh:ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ot("WebGLState: Invalid blending: ",F);break}A=null,M=null,_=null,x=null,S.set(0,0,0),D=0,g=F,T=re}return}He=He||ie,P=P||ve,oe=oe||Ie,(ie!==v||He!==E)&&(i.blendEquationSeparate(ne[ie],ne[He]),v=ie,E=He),(ve!==A||Ie!==M||P!==_||oe!==x)&&(i.blendFuncSeparate(we[ve],we[Ie],we[P],we[oe]),A=ve,M=Ie,_=P,x=oe),(z.equals(S)===!1||te!==D)&&(i.blendColor(z.r,z.g,z.b,te),S.copy(z),D=te),g=F,T=!1}function Be(F,ie){F.side===Yt?me(i.CULL_FACE):$(i.CULL_FACE);let ve=F.side===Pn;ie&&(ve=!ve),Ne(ve),F.blending===Zr&&F.transparent===!1?fe(tr):fe(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let Ie=F.stencilWrite;o.setTest(Ie),Ie&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ut(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?$(i.SAMPLE_ALPHA_TO_COVERAGE):me(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ne(F){R!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),R=F)}function Je(F){F!==rf?($(i.CULL_FACE),F!==I&&(F===ju?i.cullFace(i.BACK):F===af?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):me(i.CULL_FACE),I=F}function ze(F){F!==L&&(W&&i.lineWidth(F),L=F)}function ut(F,ie,ve){F?($(i.POLYGON_OFFSET_FILL),(N!==ie||O!==ve)&&(N=ie,O=ve,a.getReversed()&&(ie=-ie,ve=-ve),i.polygonOffset(ie,ve))):me(i.POLYGON_OFFSET_FILL)}function at(F){F?$(i.SCISSOR_TEST):me(i.SCISSOR_TEST)}function ft(F){F===void 0&&(F=i.TEXTURE0+Y-1),Q!==F&&(i.activeTexture(F),Q=F)}function H(F,ie,ve){ve===void 0&&(Q===null?ve=i.TEXTURE0+Y-1:ve=Q);let Ie=j[ve];Ie===void 0&&(Ie={type:void 0,texture:void 0},j[ve]=Ie),(Ie.type!==F||Ie.texture!==ie)&&(Q!==ve&&(i.activeTexture(ve),Q=ve),i.bindTexture(F,ie||Ge[F]),Ie.type=F,Ie.texture=ie)}function ue(){let F=j[Q];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function ge(){try{i.compressedTexImage2D(...arguments)}catch(F){ot("WebGLState:",F)}}function G(){try{i.compressedTexImage3D(...arguments)}catch(F){ot("WebGLState:",F)}}function B(){try{i.texSubImage2D(...arguments)}catch(F){ot("WebGLState:",F)}}function Me(){try{i.texSubImage3D(...arguments)}catch(F){ot("WebGLState:",F)}}function be(){try{i.compressedTexSubImage2D(...arguments)}catch(F){ot("WebGLState:",F)}}function De(){try{i.compressedTexSubImage3D(...arguments)}catch(F){ot("WebGLState:",F)}}function C(){try{i.texStorage2D(...arguments)}catch(F){ot("WebGLState:",F)}}function b(){try{i.texStorage3D(...arguments)}catch(F){ot("WebGLState:",F)}}function q(){try{i.texImage2D(...arguments)}catch(F){ot("WebGLState:",F)}}function de(){try{i.texImage3D(...arguments)}catch(F){ot("WebGLState:",F)}}function ce(F){return d[F]!==void 0?d[F]:i.getParameter(F)}function ye(F,ie){d[F]!==ie&&(i.pixelStorei(F,ie),d[F]=ie)}function Ce(F){X.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),X.copy(F))}function ae(F){xe.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),xe.copy(F))}function le(F,ie){let ve=c.get(ie);ve===void 0&&(ve=new WeakMap,c.set(ie,ve));let Ie=ve.get(F);Ie===void 0&&(Ie=i.getUniformBlockIndex(ie,F.name),i.uniformBlockBinding(ie,Ie,Ie),ve.set(F,Ie))}function Le(F,ie,ve){let He=c.get(ie).get(F);l[He]!==ve&&(i.bindBufferBase(i.UNIFORM_BUFFER,He,ve),l[He]=ve)}function Ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},Q=null,j={},h={},l={},f=new WeakMap,p=[],y=null,m=!1,g=null,v=null,A=null,M=null,E=null,_=null,x=null,S=new rt(0,0,0),D=0,T=!1,R=null,I=null,L=null,N=null,O=null,X.set(0,0,i.canvas.width,i.canvas.height),xe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:$,disable:me,bindFramebuffer:$e,getBoundFramebuffer:Ee,drawBuffers:Ze,useProgram:Re,setBlending:fe,setMaterial:Be,setFlipSided:Ne,setCullFace:Je,setLineWidth:ze,setPolygonOffset:ut,setScissorTest:at,activeTexture:ft,bindTexture:H,unbindTexture:ue,compressedTexImage2D:ge,compressedTexImage3D:G,texImage2D:q,texImage3D:de,pixelStorei:ye,getParameter:ce,updateUBOMapping:le,uniformBlockBinding:Le,texStorage2D:C,texStorage3D:b,texSubImage2D:B,texSubImage3D:Me,compressedTexSubImage2D:be,compressedTexSubImage3D:De,scissor:Ce,viewport:ae,reset:Ve}}function sS(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ae,u=new WeakMap,d=new Set,h,f=new WeakMap,p=new Set,y=new FinalizationRegistry(C=>p.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,b){return m?new OffscreenCanvas(C,b):Fr("canvas")}function v(C,b,q){let de=1,ce=De(C);if((ce.width>q||ce.height>q)&&(de=q/Math.max(ce.width,ce.height)),de<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ye=Math.floor(de*ce.width),Ce=Math.floor(de*ce.height);h===void 0&&(h=g(ye,Ce));let ae=b?g(ye,Ce):h;return ae.width=ye,ae.height=Ce,ae.getContext("2d").drawImage(C,0,0,ye,Ce),lt("WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+ye+"x"+Ce+")."),ae}else return"data"in C&&lt("WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),C;return C}function A(C){return C.type===Dn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function M(C){i.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(C,b,q,de,ce,ye=!1){if(C!==null){if(i[C]!==void 0)return i[C];lt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Ce;de&&(Ce=e.get("EXT_texture_norm16"),Ce||lt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ae=b;if(b===i.RED&&(q===i.FLOAT&&(ae=i.R32F),q===i.HALF_FLOAT&&(ae=i.R16F),q===i.UNSIGNED_BYTE&&(ae=i.R8),q===i.UNSIGNED_SHORT&&Ce&&(ae=Ce.R16_EXT),q===i.SHORT&&Ce&&(ae=Ce.R16_SNORM_EXT)),b===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(ae=i.R8UI),q===i.UNSIGNED_SHORT&&(ae=i.R16UI),q===i.UNSIGNED_INT&&(ae=i.R32UI),q===i.BYTE&&(ae=i.R8I),q===i.SHORT&&(ae=i.R16I),q===i.INT&&(ae=i.R32I)),b===i.RG&&(q===i.FLOAT&&(ae=i.RG32F),q===i.HALF_FLOAT&&(ae=i.RG16F),q===i.UNSIGNED_BYTE&&(ae=i.RG8),q===i.UNSIGNED_SHORT&&Ce&&(ae=Ce.RG16_EXT),q===i.SHORT&&Ce&&(ae=Ce.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(ae=i.RG8UI),q===i.UNSIGNED_SHORT&&(ae=i.RG16UI),q===i.UNSIGNED_INT&&(ae=i.RG32UI),q===i.BYTE&&(ae=i.RG8I),q===i.SHORT&&(ae=i.RG16I),q===i.INT&&(ae=i.RG32I)),b===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(ae=i.RGB8UI),q===i.UNSIGNED_SHORT&&(ae=i.RGB16UI),q===i.UNSIGNED_INT&&(ae=i.RGB32UI),q===i.BYTE&&(ae=i.RGB8I),q===i.SHORT&&(ae=i.RGB16I),q===i.INT&&(ae=i.RGB32I)),b===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(ae=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(ae=i.RGBA16UI),q===i.UNSIGNED_INT&&(ae=i.RGBA32UI),q===i.BYTE&&(ae=i.RGBA8I),q===i.SHORT&&(ae=i.RGBA16I),q===i.INT&&(ae=i.RGBA32I)),b===i.RGB&&(q===i.UNSIGNED_SHORT&&Ce&&(ae=Ce.RGB16_EXT),q===i.SHORT&&Ce&&(ae=Ce.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(ae=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(ae=i.R11F_G11F_B10F)),b===i.RGBA){let le=ye?ba:bt.getTransfer(ce);q===i.FLOAT&&(ae=i.RGBA32F),q===i.HALF_FLOAT&&(ae=i.RGBA16F),q===i.UNSIGNED_BYTE&&(ae=le===Pt?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&Ce&&(ae=Ce.RGBA16_EXT),q===i.SHORT&&Ce&&(ae=Ce.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(ae=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(ae=i.RGB5_A1)}return(ae===i.R16F||ae===i.R32F||ae===i.RG16F||ae===i.RG32F||ae===i.RGBA16F||ae===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function x(C,b){let q;return C?b===null||b===Mi||b===rr?q=i.DEPTH24_STENCIL8:b===Dn?q=i.DEPTH32F_STENCIL8:b===Jr&&(q=i.DEPTH24_STENCIL8,lt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Mi||b===rr?q=i.DEPTH_COMPONENT24:b===Dn?q=i.DEPTH_COMPONENT32F:b===Jr&&(q=i.DEPTH_COMPONENT16),q}function S(C,b){return A(C)===!0||C.isFramebufferTexture&&C.minFilter!==qt&&C.minFilter!==hn?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function D(C){let b=new WeakRef(C);n.get(C).__ref=b,p.add(b),y.register(C,b,b)}function T(C){let b=n.get(C).__ref;b!==void 0&&(p.delete(b),y.unregister(b))}function R(C){L(C.target)}function I(C){N(C.target)}function L(C){C.removeEventListener("dispose",R),T(C),Y(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&d.delete(C)}function N(C){C.removeEventListener("dispose",I),T(C),Z(C)}function O(){for(let C of p){let b=C.deref();b!==void 0&&(b.isRenderTarget===!0?N(b):L(b))}p.clear(),d.clear()}function Y(C){let b=n.get(C);if(b.__webglInit===void 0)return;let q=C.source,de=f.get(q);if(de){let ce=de[b.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&W(C),Object.keys(de).length===0&&f.delete(q)}n.remove(C)}function W(C){let b=n.get(C);i.deleteTexture(b.__webglTexture);let q=C.source,de=f.get(q);delete de[b.__cacheKey],a.memory.textures--}function Z(C){let b=n.get(C);b.__depthDisposeCallback&&b.__depthDisposeCallback();let q=C.depthTexture;if(q&&q.renderTarget===C&&L(q),C.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(b.__webglFramebuffer[ce]))for(let ye=0;ye<b.__webglFramebuffer[ce].length;ye++)i.deleteFramebuffer(b.__webglFramebuffer[ce][ye]);else i.deleteFramebuffer(b.__webglFramebuffer[ce]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[ce])}else{if(Array.isArray(b.__webglFramebuffer))for(let ce=0;ce<b.__webglFramebuffer.length;ce++)i.deleteFramebuffer(b.__webglFramebuffer[ce]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ce=0;ce<b.__webglColorRenderbuffer.length;ce++)b.__webglColorRenderbuffer[ce]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[ce]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let de=C.textures;for(let ce=0,ye=de.length;ce<ye;ce++){let Ce=n.get(de[ce]);Ce.__webglTexture&&(i.deleteTexture(Ce.__webglTexture),a.memory.textures--),n.remove(de[ce])}n.remove(C)}let V=0;function Q(){V=0}function j(){return V}function he(C){V=C}function Fe(){let C=V;return C>=s.maxTextures&&lt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,C}function X(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.mipmapsAutoUpdate),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function xe(C,b){let q=n.get(C);if(C.isVideoTexture&&Me(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&q.__version!==C.version){let de=C.image;if(de===null)lt("WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)lt("WebGLRenderer: Texture marked for update but image is incomplete");else{fe(q,C,b);return}}else C.isExternalTexture&&(q.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+b)}function pe(C,b){let q=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){fe(q,C,b);return}else C.isExternalTexture&&(q.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+b)}function Ge(C,b){let q=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){fe(q,C,b);return}t.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+b)}function $(C,b){let q=n.get(C);if(C.version>0&&q.__version!==C.version){Be(q,C,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+b)}let me={[ss]:i.REPEAT,[Ni]:i.CLAMP_TO_EDGE,[Al]:i.MIRRORED_REPEAT},$e={[qt]:i.NEAREST,[$l]:i.NEAREST_MIPMAP_NEAREST,[uh]:i.NEAREST_MIPMAP_LINEAR,[hn]:i.LINEAR,[Cf]:i.LINEAR_MIPMAP_NEAREST,[sr]:i.LINEAR_MIPMAP_LINEAR},Ee={[If]:i.NEVER,[vh]:i.ALWAYS,[Lf]:i.LESS,[xh]:i.LEQUAL,[Ff]:i.EQUAL,[yh]:i.GEQUAL,[Nf]:i.GREATER,[Uf]:i.NOTEQUAL};function Ze(C,b){let q=b.magFilter,de=b.minFilter;if(b.type===Dn&&b.format!==Bi&&b.format!==zi&&e.has("OES_texture_float_linear")===!1&&((q!==qt||de!==qt&&de!==$l)&&li("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=qt,de=de!==qt&&de!==hn&&b.mipmaps.length>0?$l:qt),i.texParameteri(C,i.TEXTURE_WRAP_S,me[b.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,me[b.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,me[b.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,$e[q]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,$e[de]),b.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Ee[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===qt||b.minFilter!==uh&&b.minFilter!==sr||b.type===Dn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let ce=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,ce.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Re(C,b){let q=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",R),D(b));let de=b.source,ce=f.get(de);ce===void 0&&(ce={},f.set(de,ce));let ye=X(b);if(ye!==C.__cacheKey){ce[ye]===void 0&&(ce[ye]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,q=!0),ce[ye].usedTimes++;let Ce=ce[C.__cacheKey];Ce!==void 0&&(ce[C.__cacheKey].usedTimes--,Ce.usedTimes===0&&W(b)),C.__cacheKey=ye,C.__webglTexture=ce[ye].texture}return q}function ne(C,b,q){return Math.floor(Math.floor(C/q)/b)}function we(C,b,q,de){let ye=C.updateRanges;if(ye.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,q,de,b.data);else{ye.sort((Ve,F)=>Ve.start-F.start);let Ce=0;for(let Ve=1;Ve<ye.length;Ve++){let F=ye[Ce],ie=ye[Ve],ve=F.start+F.count,Ie=ne(ie.start,b.width,4),He=ne(F.start,b.width,4);ie.start<=ve+1&&Ie===He&&ne(ie.start+ie.count-1,b.width,4)===Ie?F.count=Math.max(F.count,ie.start+ie.count-F.start):(++Ce,ye[Ce]=ie)}ye.length=Ce+1;let ae=t.getParameter(i.UNPACK_ROW_LENGTH),le=t.getParameter(i.UNPACK_SKIP_PIXELS),Le=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let Ve=0,F=ye.length;Ve<F;Ve++){let ie=ye[Ve],ve=Math.floor(ie.start/4),Ie=Math.ceil(ie.count/4),He=ve%b.width,P=Math.floor(ve/b.width),oe=Ie,z=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,He),t.pixelStorei(i.UNPACK_SKIP_ROWS,P),t.texSubImage2D(i.TEXTURE_2D,0,He,P,oe,z,q,de,b.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ae),t.pixelStorei(i.UNPACK_SKIP_PIXELS,le),t.pixelStorei(i.UNPACK_SKIP_ROWS,Le)}}function fe(C,b,q){let de=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(de=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(de=i.TEXTURE_3D);let ce=Re(C,b),ye=b.source;t.bindTexture(de,C.__webglTexture,i.TEXTURE0+q);let Ce=n.get(ye);if(ye.version!==Ce.__version||ce===!0){if(t.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let z=bt.getPrimaries(bt.workingColorSpace),te=b.colorSpace===hs?null:bt.getPrimaries(b.colorSpace),re=b.colorSpace===hs||z===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let le=v(b.image,!1,s.maxTextureSize);le=be(b,le);let Le=r.convert(b.format,b.colorSpace),Ve=r.convert(b.type),F=_(b.internalFormat,Le,Ve,b.normalized,b.colorSpace,b.isVideoTexture);Ze(de,b);let ie,ve=b.mipmaps,Ie=b.isVideoTexture!==!0,He=Ce.__version===void 0||ce===!0,P=ye.dataReady,oe=S(b,le);if(b.isDepthTexture)F=x(b.format===zi,b.type),He&&(Ie?t.texStorage2D(i.TEXTURE_2D,1,F,le.width,le.height):t.texImage2D(i.TEXTURE_2D,0,F,le.width,le.height,0,Le,Ve,null));else if(b.isDataTexture)if(ve.length>0){Ie&&He&&t.texStorage2D(i.TEXTURE_2D,oe,F,ve[0].width,ve[0].height);for(let z=0,te=ve.length;z<te;z++)ie=ve[z],Ie?P&&t.texSubImage2D(i.TEXTURE_2D,z,0,0,ie.width,ie.height,Le,Ve,ie.data):t.texImage2D(i.TEXTURE_2D,z,F,ie.width,ie.height,0,Le,Ve,ie.data);b.generateMipmaps=!1}else Ie?(He&&t.texStorage2D(i.TEXTURE_2D,oe,F,le.width,le.height),P&&we(b,le,Le,Ve)):t.texImage2D(i.TEXTURE_2D,0,F,le.width,le.height,0,Le,Ve,le.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Ie&&He&&t.texStorage3D(i.TEXTURE_2D_ARRAY,oe,F,ve[0].width,ve[0].height,le.depth);for(let z=0,te=ve.length;z<te;z++)if(ie=ve[z],b.format!==bi)if(Le!==null)if(Ie){if(P)if(b.layerUpdates.size>0){let re=Ch(ie.width,ie.height,b.format,b.type);for(let se of b.layerUpdates){let Oe=ie.data.subarray(se*re/ie.data.BYTES_PER_ELEMENT,(se+1)*re/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,z,0,0,se,ie.width,ie.height,1,Le,Oe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,z,0,0,0,ie.width,ie.height,le.depth,Le,ie.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,z,F,ie.width,ie.height,le.depth,0,ie.data,0,0);else lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ie?P&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,z,0,0,0,ie.width,ie.height,le.depth,Le,Ve,ie.data):t.texImage3D(i.TEXTURE_2D_ARRAY,z,F,ie.width,ie.height,le.depth,0,Le,Ve,ie.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{Ie&&He&&t.texStorage2D(i.TEXTURE_2D,oe,F,ve[0].width,ve[0].height);for(let z=0,te=ve.length;z<te;z++)ie=ve[z],b.format!==bi?Le!==null?Ie?P&&t.compressedTexSubImage2D(i.TEXTURE_2D,z,0,0,ie.width,ie.height,Le,ie.data):t.compressedTexImage2D(i.TEXTURE_2D,z,F,ie.width,ie.height,0,ie.data):lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ie?P&&t.texSubImage2D(i.TEXTURE_2D,z,0,0,ie.width,ie.height,Le,Ve,ie.data):t.texImage2D(i.TEXTURE_2D,z,F,ie.width,ie.height,0,Le,Ve,ie.data)}else if(b.isDataArrayTexture)if(Ie){if(He&&t.texStorage3D(i.TEXTURE_2D_ARRAY,oe,F,le.width,le.height,le.depth),P)if(b.layerUpdates.size>0){let z=Ch(le.width,le.height,b.format,b.type);for(let te of b.layerUpdates){let re=le.data.subarray(te*z/le.data.BYTES_PER_ELEMENT,(te+1)*z/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,te,le.width,le.height,1,Le,Ve,re)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,Le,Ve,le.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,F,le.width,le.height,le.depth,0,Le,Ve,le.data);else if(b.isData3DTexture)Ie?(He&&t.texStorage3D(i.TEXTURE_3D,oe,F,le.width,le.height,le.depth),P&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,Le,Ve,le.data)):t.texImage3D(i.TEXTURE_3D,0,F,le.width,le.height,le.depth,0,Le,Ve,le.data);else if(b.isFramebufferTexture){if(He)if(Ie)t.texStorage2D(i.TEXTURE_2D,oe,F,le.width,le.height);else{let z=le.width,te=le.height;for(let re=0;re<oe;re++)t.texImage2D(i.TEXTURE_2D,re,F,z,te,0,Le,Ve,null),z>>=1,te>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let z=i.canvas;if(z.getAttribute("content")!=="drawable"&&z.setAttribute("content","drawable"),le.hasAttribute("drawable")||le.setAttribute("drawable",""),le.parentNode!==z){z.appendChild(le),d.add(b),z.onpaint=Oe=>{let Qe=Oe.changedElements;for(let St of d)Qe.includes(St.image)&&(St.needsUpdate=!0)},z.requestPaint();return}let te;try{te=z.getElementImageDefaultSize(le)}catch(Oe){if(Oe.name!=="InvalidStateError")throw Oe;z.requestPaint();return}let re=Math.ceil(te.width),se=Math.ceil(te.height);if(re===0||se===0)return;(He||C.__width!==re||C.__height!==se)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,re,se,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=re,C.__height=se),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,le,{width:re,height:se}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ve.length>0){if(Ie&&He){let z=De(ve[0]);t.texStorage2D(i.TEXTURE_2D,oe,F,z.width,z.height)}for(let z=0,te=ve.length;z<te;z++)ie=ve[z],Ie?P&&t.texSubImage2D(i.TEXTURE_2D,z,0,0,Le,Ve,ie):t.texImage2D(i.TEXTURE_2D,z,F,Le,Ve,ie);b.generateMipmaps=!1}else if(Ie){if(He){let z=De(le);t.texStorage2D(i.TEXTURE_2D,oe,F,z.width,z.height)}P&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Le,Ve,le)}else t.texImage2D(i.TEXTURE_2D,0,F,Le,Ve,le);A(b)&&b.mipmapsAutoUpdate===!0&&M(de),Ce.__version=ye.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function Be(C,b,q){if(b.image.length!==6)return;let de=Re(C,b),ce=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+q);let ye=n.get(ce);if(ce.version!==ye.__version||de===!0){t.activeTexture(i.TEXTURE0+q);let Ce=bt.getPrimaries(bt.workingColorSpace),ae=b.colorSpace===hs?null:bt.getPrimaries(b.colorSpace),le=b.colorSpace===hs||Ce===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let Le=b.isCompressedTexture||b.image[0].isCompressedTexture,Ve=b.image[0]&&b.image[0].isDataTexture,F=[];for(let se=0;se<6;se++)!Le&&!Ve?F[se]=v(b.image[se],!0,s.maxCubemapSize):F[se]=Ve?b.image[se].image:b.image[se],F[se]=be(b,F[se]);let ie=F[0],ve=r.convert(b.format,b.colorSpace),Ie=r.convert(b.type),He=_(b.internalFormat,ve,Ie,b.normalized,b.colorSpace),P=b.isVideoTexture!==!0,oe=ye.__version===void 0||de===!0,z=ce.dataReady,te=S(b,ie);Ze(i.TEXTURE_CUBE_MAP,b);let re;if(b.isDepthTexture){if(He=x(b.format===zi,b.type),oe)if(P)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,He,ie.width,ie.height);else for(let se=0;se<6;se++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,He,ie.width,ie.height,0,ve,Ie,null)}else if(Le){P&&oe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,te,He,ie.width,ie.height);for(let se=0;se<6;se++){re=F[se].mipmaps;for(let Oe=0;Oe<re.length;Oe++){let Qe=re[Oe];b.format!==bi?ve!==null?P?z&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Oe,0,0,Qe.width,Qe.height,ve,Qe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Oe,He,Qe.width,Qe.height,0,Qe.data):lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):P?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Oe,0,0,Qe.width,Qe.height,ve,Ie,Qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Oe,He,Qe.width,Qe.height,0,ve,Ie,Qe.data)}}}else{if(re=b.mipmaps,P&&oe){re.length>0&&te++;let se=De(F[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,te,He,se.width,se.height)}for(let se=0;se<6;se++)if(Ve){P?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,F[se].width,F[se].height,ve,Ie,F[se].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,He,F[se].width,F[se].height,0,ve,Ie,F[se].data);for(let Oe=0;Oe<re.length;Oe++){let St=re[Oe].image[se].image;P?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Oe+1,0,0,St.width,St.height,ve,Ie,St.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Oe+1,He,St.width,St.height,0,ve,Ie,St.data)}}else{P?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,ve,Ie,F[se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,He,ve,Ie,F[se]);for(let Oe=0;Oe<re.length;Oe++){let Qe=re[Oe];P?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Oe+1,0,0,ve,Ie,Qe.image[se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Oe+1,He,ve,Ie,Qe.image[se])}}}A(b)&&b.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),ye.__version=ce.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function Ne(C,b,q,de,ce,ye){let Ce=r.convert(q.format,q.colorSpace),ae=r.convert(q.type),le=_(q.internalFormat,Ce,ae,q.normalized,q.colorSpace),Le=n.get(b),Ve=n.get(q);if(Ve.__renderTarget=b,!Le.__hasExternalTextures){let F=Math.max(1,b.width>>ye),ie=Math.max(1,b.height>>ye);ce===i.TEXTURE_3D||ce===i.TEXTURE_2D_ARRAY?t.texImage3D(ce,ye,le,F,ie,b.depth,0,Ce,ae,null):t.texImage2D(ce,ye,le,F,ie,0,Ce,ae,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),B(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,ce,Ve.__webglTexture,0,G(b)):(ce===i.TEXTURE_2D||ce>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,de,ce,Ve.__webglTexture,ye),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Je(C,b,q){if(i.bindRenderbuffer(i.RENDERBUFFER,C),b.depthBuffer){let de=b.depthTexture,ce=de&&de.isDepthTexture?de.type:null,ye=x(b.stencilBuffer,ce),Ce=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;B(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,G(b),ye,b.width,b.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,G(b),ye,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ye,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ce,i.RENDERBUFFER,C)}else{let de=b.textures;for(let ce=0;ce<de.length;ce++){let ye=de[ce],Ce=r.convert(ye.format,ye.colorSpace),ae=r.convert(ye.type),le=_(ye.internalFormat,Ce,ae,ye.normalized,ye.colorSpace);B(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,G(b),le,b.width,b.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,G(b),le,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,le,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ze(C,b,q){let de=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ce=n.get(b.depthTexture);ce.__renderTarget=b;let ye=de?b.depthTexture.image[0]:b.depthTexture.image;(!ce.__webglTexture||ye.width!==b.width||ye.height!==b.height)&&(ye.width=b.width,ye.height=b.height,b.depthTexture.needsUpdate=!0),de?$(b.depthTexture,0):xe(b.depthTexture,0);let Ce=ce.__webglTexture,ae=G(b),le=de?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,Le=b.depthTexture.format===zi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Bi)B(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Le,le,Ce,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,Le,le,Ce,0);else if(b.depthTexture.format===zi)B(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Le,le,Ce,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,Le,le,Ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ut(C){let b=n.get(C),q=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let de=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),de){let ce=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,de.removeEventListener("dispose",ce)};de.addEventListener("dispose",ce),b.__depthDisposeCallback=ce}b.__boundDepthTexture=de}if(C.depthTexture&&!b.__autoAllocateDepthBuffer)if(q)for(let de=0;de<6;de++)ze(b.__webglFramebuffer[de],C,de);else C.texture.mipmaps.length>0?ze(b.__webglFramebuffer[0],C,0):ze(b.__webglFramebuffer,C,0);else if(q){b.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[de]),b.__webglDepthbuffer[de]===void 0)b.__webglDepthbuffer[de]=i.createRenderbuffer(),Je(b.__webglDepthbuffer[de],C,!1);else{let ce=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=b.__webglDepthbuffer[de];i.bindRenderbuffer(i.RENDERBUFFER,ye),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,ye)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Je(b.__webglDepthbuffer,C,!1);else{let ce=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ye),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,ye)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function at(C,b,q){let de=n.get(C);b!==void 0&&Ne(de.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&ut(C)}function ft(C){let b=C.texture,q=n.get(C),de=n.get(b);C.addEventListener("dispose",I),D(C);let ce=C.textures,ye=C.isWebGLCubeRenderTarget===!0,Ce=ce.length>1;if(Ce||(de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture()),de.__version=b.version,a.memory.textures++),ye){q.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(b.mipmaps.length>0){q.__webglFramebuffer[ae]=[];for(let le=0;le<b.mipmaps.length;le++)q.__webglFramebuffer[ae][le]=i.createFramebuffer()}else q.__webglFramebuffer[ae]=i.createFramebuffer()}else{if(b.mipmaps.length>0){q.__webglFramebuffer=[];for(let ae=0;ae<b.mipmaps.length;ae++)q.__webglFramebuffer[ae]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(Ce)for(let ae=0,le=ce.length;ae<le;ae++){let Le=n.get(ce[ae]);Le.__webglTexture===void 0&&(Le.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&B(C)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ae=0;ae<ce.length;ae++){let le=ce[ae];q.__webglColorRenderbuffer[ae]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[ae]);let Le=r.convert(le.format,le.colorSpace),Ve=r.convert(le.type),F=_(le.internalFormat,Le,Ve,le.normalized,le.colorSpace,C.isXRRenderTarget===!0),ie=G(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,F,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,q.__webglColorRenderbuffer[ae])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),Je(q.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ye){t.bindTexture(i.TEXTURE_CUBE_MAP,de.__webglTexture),Ze(i.TEXTURE_CUBE_MAP,b);for(let ae=0;ae<6;ae++)if(b.mipmaps.length>0)for(let le=0;le<b.mipmaps.length;le++)Ne(q.__webglFramebuffer[ae][le],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,le);else Ne(q.__webglFramebuffer[ae],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);A(b)?M(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(Ce){for(let ae=0,le=ce.length;ae<le;ae++){let Le=ce[ae],Ve=n.get(Le),F=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(F=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(F,Ve.__webglTexture),Ze(F,Le),Ne(q.__webglFramebuffer,C,Le,i.COLOR_ATTACHMENT0+ae,F,0),A(Le)&&M(F)}t.unbindTexture()}else{let ae=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ae=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,de.__webglTexture),Ze(ae,b),b.mipmaps.length>0)for(let le=0;le<b.mipmaps.length;le++)Ne(q.__webglFramebuffer[le],C,b,i.COLOR_ATTACHMENT0,ae,le);else Ne(q.__webglFramebuffer,C,b,i.COLOR_ATTACHMENT0,ae,0);A(b)?M(ae):b.mipmaps.length>0&&i.texParameteri(ae,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&ut(C)}function H(C){let b=C.textures;for(let q=0,de=b.length;q<de;q++){let ce=b[q];if(A(ce)&&ce.mipmapsAutoUpdate===!0){let ye=E(C),Ce=n.get(ce).__webglTexture;t.bindTexture(ye,Ce),M(ye),t.unbindTexture()}}}let ue=[];function ge(C){if(C.samples>0){if(B(C)===!1){let b=C.textures,q=C.width,de=C.height,ce=i.COLOR_BUFFER_BIT,ye=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=n.get(C),ae=b.length>1;if(ae)for(let Le=0;Le<b.length;Le++)t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Le=0;Le<b.length;Le++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ce|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ce|=i.STENCIL_BUFFER_BIT)),ae){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Le]);let Ve=n.get(b[Le]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ve,0)}i.blitFramebuffer(0,0,q,de,0,0,q,de,ce,i.NEAREST),l===!0&&(ue.length=0,ue.push(i.COLOR_ATTACHMENT0+Le),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&ue.push(ye),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ue))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ae)for(let Le=0;Le<b.length;Le++){t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Le]);let Ve=n.get(b[Le]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,Ve,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let b=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function G(C){return Math.min(s.maxSamples,C.samples)}function B(C){let b=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Me(C){let b=a.render.frame;u.get(C)!==b&&(u.set(C,b),C.update())}function be(C,b){let q=C.colorSpace,de=C.format,ce=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||q!==Ma&&q!==hs&&(bt.getTransfer(q)===Pt?(de!==bi||ce!==On)&&lt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ot("WebGLTextures: Unsupported texture color space:",q)),b}function De(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Fe,this.resetTextureUnits=Q,this.getTextureUnits=j,this.setTextureUnits=he,this.setTexture2D=xe,this.setTexture2DArray=pe,this.setTexture3D=Ge,this.setTextureCube=$,this.rebindTextures=at,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=ut,this.setupFrameBufferTexture=Ne,this.useMultisampledRTT=B,this.dispose=O}function rS(i,e){function t(n,s=hs){let r,a=bt.getTransfer(s);if(n===On)return i.UNSIGNED_BYTE;if(n===jl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ql)return i.UNSIGNED_SHORT_5_5_5_1;if(n===fh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ph)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===hh)return i.BYTE;if(n===dh)return i.SHORT;if(n===Jr)return i.UNSIGNED_SHORT;if(n===Kl)return i.INT;if(n===Mi)return i.UNSIGNED_INT;if(n===Dn)return i.FLOAT;if(n===jn)return i.HALF_FLOAT;if(n===mh)return i.ALPHA;if(n===gh)return i.RGB;if(n===bi)return i.RGBA;if(n===Bi)return i.DEPTH_COMPONENT;if(n===zi)return i.DEPTH_STENCIL;if(n===ec)return i.RED;if(n===tc)return i.RED_INTEGER;if(n===Is)return i.RG;if(n===nc)return i.RG_INTEGER;if(n===ic)return i.RGBA_INTEGER;if(n===$a||n===Ka||n===ja||n===Qa)if(a===Pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===$a)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===$a)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ka)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ja)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Qa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===sc||n===rc||n===ac||n===oc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===sc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===rc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ac)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===oc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===lc||n===cc||n===uc||n===hc||n===dc||n===eo||n===fc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===lc||n===cc)return a===Pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===uc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===hc)return r.COMPRESSED_R11_EAC;if(n===dc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===eo)return r.COMPRESSED_RG11_EAC;if(n===fc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===pc||n===mc||n===gc||n===xc||n===yc||n===vc||n===Sc||n===_c||n===Mc||n===bc||n===Ac||n===Ec||n===wc||n===Tc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===pc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===mc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===gc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Sc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_c)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Mc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===bc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ac)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ec)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Tc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Cc||n===Rc||n===Pc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Cc)return a===Pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Rc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Pc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Dc||n===Ic||n===to||n===Lc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Dc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ic)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===to)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Lc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===rr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var aS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,oS=`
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

}`,Gh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ia(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new nn({vertexShader:aS,fragmentShader:oS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ft(new Xt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wh=class extends Oi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,p=null,y=typeof XRWebGLBinding<"u",m=new Gh,g={},v=t.getContextAttributes(),A=null,M=null,E=[],_=[],x=new Ae,S=null,D=null,T=new un;T.viewport=new Dt;let R=new un;R.viewport=new Dt;let I=[T,R],L=new Zl,N=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let xe=E[X];return xe===void 0&&(xe=new Or,E[X]=xe),xe.getTargetRaySpace()},this.getControllerGrip=function(X){let xe=E[X];return xe===void 0&&(xe=new Or,E[X]=xe),xe.getGripSpace()},this.getHand=function(X){let xe=E[X];return xe===void 0&&(xe=new Or,E[X]=xe),xe.getHandSpace()};function Y(X){let xe=_.indexOf(X.inputSource);if(xe===-1)return;let pe=E[xe];pe!==void 0&&(pe.update(X.inputSource,X.frame,c||a),pe.dispatchEvent({type:X.type,data:X.inputSource}))}function W(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",Z);for(let X=0;X<E.length;X++){let xe=_[X];xe!==null&&(_[X]=null,E[X].disconnect(xe))}N=null,O=null,m.reset();for(let X in g)delete g[X];if(e.setRenderTarget(A),f=null,h=null,d=null,s=null,M=null,Fe.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(x.width,x.height,!1),D!==null){let X=D.camera;X.fov=D.fov,X.zoom=D.zoom,X.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&lt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&lt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",W),s.addEventListener("inputsourceschange",Z),v.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,Ge=null,$=null;v.depth&&($=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=v.stencil?zi:Bi,Ge=v.stencil?rr:Mi);let me={colorFormat:t.RGBA8,depthFormat:$,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(me),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),M=new dn(h.textureWidth,h.textureHeight,{format:bi,type:On,depthTexture:new ls(h.textureWidth,h.textureHeight,Ge,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let pe={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,pe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new dn(f.framebufferWidth,f.framebufferHeight,{format:bi,type:On,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Fe.setContext(s),Fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z(X){for(let xe=0;xe<X.removed.length;xe++){let pe=X.removed[xe],Ge=_.indexOf(pe);Ge>=0&&(_[Ge]=null,E[Ge].disconnect(pe))}for(let xe=0;xe<X.added.length;xe++){let pe=X.added[xe],Ge=_.indexOf(pe);if(Ge===-1){for(let me=0;me<E.length;me++)if(me>=_.length){_.push(pe),Ge=me;break}else if(_[me]===null){_[me]=pe,Ge=me;break}if(Ge===-1)break}let $=E[Ge];$&&$.connect(pe)}}function V(X,xe){xe===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(xe.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let xe=X.near,pe=X.far;m.texture!==null&&(m.depthNear>0&&(xe=m.depthNear),m.depthFar>0&&(pe=m.depthFar)),L.near=R.near=T.near=xe,L.far=R.far=T.far=pe,(N!==L.near||O!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),N=L.near,O=L.far),L.layers.mask=X.layers.mask|6,T.layers.mask=L.layers.mask&-5,R.layers.mask=L.layers.mask&-3;let Ge=X.parent,$=L.cameras;V(L,Ge);for(let me=0;me<$.length;me++)V($[me],Ge);L.projectionMatrix.copy(T.projectionMatrix),L.projectionMatrixInverse.copy(T.projectionMatrixInverse),D===null&&X.isPerspectiveCamera&&(D={camera:X,fov:X.fov,zoom:X.zoom}),Q(X,L,Ge)};function Q(X,xe,pe){pe===null?X.matrix.copy(xe.matrixWorld):(X.matrix.copy(pe.matrixWorld),X.matrix.invert(),X.matrix.multiply(xe.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(xe.projectionMatrix),X.projectionMatrixInverse.copy(xe.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Ur*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(X){l=X,h!==null&&(h.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(X){return g[X]};let j=null;function he(X,xe){if(u=xe.getViewerPose(c||a),p=xe,u!==null){let pe=u.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let Ge=!1;pe.length!==L.cameras.length&&(L.cameras.length=0,Ge=!0);for(let Ee=0;Ee<pe.length;Ee++){let Ze=pe[Ee],Re=null;if(f!==null)Re=f.getViewport(Ze);else{let we=d.getViewSubImage(h,Ze);Re=we.viewport,Ee===0&&(e.setRenderTargetTextures(M,we.colorTexture,we.depthStencilTexture),e.setRenderTarget(M))}let ne=I[Ee];ne===void 0&&(ne=new un,ne.layers.enable(Ee),ne.viewport=new Dt,I[Ee]=ne),ne.matrix.fromArray(Ze.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(Ze.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(Re.x,Re.y,Re.width,Re.height),Ee===0&&(L.matrix.copy(ne.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Ge===!0&&L.cameras.push(ne)}let $=s.enabledFeatures;if($&&$.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let Ee=d.getDepthInformation(pe[0]);Ee&&Ee.isValid&&Ee.texture&&m.init(Ee,s.renderState)}if($&&$.includes("camera-access")&&y){e.state.unbindTexture(),d=n.getBinding();for(let Ee=0;Ee<pe.length;Ee++){let Ze=pe[Ee].camera;if(Ze){let Re=g[Ze];Re||(Re=new Ia,g[Ze]=Re);let ne=d.getCameraImage(Ze);Re.sourceTexture=ne}}}}for(let pe=0;pe<E.length;pe++){let Ge=_[pe],$=E[pe];Ge!==null&&$!==void 0&&$.update(Ge,xe,c||a)}j&&j(X,xe),xe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xe}),p=null}let Fe=new yp;Fe.setAnimationLoop(he),this.setAnimationLoop=function(X){j=X},this.dispose=function(){}}},lS=new Mt,Cp=new dt;Cp.set(-1,0,0,0,1,0,0,0,1);function cS(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Eh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,A,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),h(m,g),g.isMeshPhysicalMaterial&&f(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),y(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,v,A):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Pn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Pn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=e.get(g),A=v.envMap,M=v.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(lS.makeRotationFromEuler(M)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Cp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,A){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=A*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Pn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function y(m,g){let v=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function uS(i,e,t,n){let s={},r={};function a(v,A){let M=A.program;n.uniformBlockBinding(v,M,s[v.id])}function o(v,A){let M=s[v.id];M===void 0&&(p(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",m));let E=A.program;n.updateUBOMapping(v,E);let _=e.render.frame;r[v.id]!==_&&(c(v),r[v.id]=_)}function l(v){let A=i.createBuffer(),M=v.__size,E=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,M,E),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(v){let A=s[v.id],M=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let _=0,x=M.length;_<x;_++){let S=M[_];if(Array.isArray(S))for(let D=0,T=S.length;D<T;D++)u(S[D],_,D,E);else u(S,_,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,A,M,E){if(h(v,A,M,E)===!0){let _=v.__offset,x=v.value;if(Array.isArray(x)){let S=0;for(let D=0;D<x.length;D++){let T=x[D],R=y(T,!0);d(T,v.__data,S),S+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,v.__data)}}function d(v,A,M){typeof v=="number"||typeof v=="boolean"?A[M]=v:v.isMatrix3?(A[M]=v.elements[0],A[M+1]=v.elements[1],A[M+2]=v.elements[2],A[M+3]=0,A[M+4]=v.elements[3],A[M+5]=v.elements[4],A[M+6]=v.elements[5],A[M+7]=0,A[M+8]=v.elements[6],A[M+9]=v.elements[7],A[M+10]=v.elements[8],A[M+11]=0):ArrayBuffer.isView(v)?A.set(v.subarray(0,A.length-M),M):v.toArray(A,M)}function h(v,A,M,E){let _=v.value,x=A+"_"+M;if(Array.isArray(_)){E[x]===void 0&&(E[x]=[]);let S=E[x],D=!1;for(let T=0;T<_.length;T++)f(_[T],S,T)===!0&&(D=!0);return D}return f(_,E,x)}function f(v,A,M){if(A[M]===void 0)return typeof v=="number"||typeof v=="boolean"?A[M]=v:ArrayBuffer.isView(v)?A[M]=v.slice():A[M]=v.clone(),!0;{let E=A[M];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return A[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function p(v){let A=v.uniforms,M=0,E=16;for(let x=0,S=A.length;x<S;x++){let D=Array.isArray(A[x])?A[x]:[A[x]];for(let T=0,R=D.length;T<R;T++){let I=D[T],L=Array.isArray(I.value)?I.value:[I.value],N=Array.isArray(A[x])||Array.isArray(I.value),O=M;for(let W=0,Z=L.length;W<Z;W++){let V=L[W],Q=y(V,N),j=M%E,he=j%Q.boundary,Fe=j+he;M+=he,Fe!==0&&E-Fe<Q.storage&&(M+=E-Fe),W===0&&(O=M),M+=Q.storage}let Y=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new Y((M-O)/Float32Array.BYTES_PER_ELEMENT),I.__offset=O}}let _=M%E;return _>0&&(M+=E-_),v.__size=M,v.__cache={},this}function y(v,A){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?lt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):lt("WebGLRenderer: Unsupported uniform value type.",v),A===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(v){let A=v.target;A.removeEventListener("dispose",m),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:g}}var hS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Gi=null;function dS(){return Gi===null&&(Gi=new Ra(hS,16,16,Is,jn),Gi.name="DFG_LUT",Gi.minFilter=hn,Gi.magFilter=hn,Gi.wrapS=Ni,Gi.wrapT=Ni,Gi.generateMipmaps=!1,Gi.needsUpdate=!0),Gi}var Kr=class{constructor(e={}){let{canvas:t=Of(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=On}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let y=f,m=new Set([ic,nc,tc]),g=new Set([On,Mi,Jr,rr,jl,Ql]),v=new Uint32Array(4),A=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,_=null,x=[],S=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,R=!1,I=null,L=null,N=null,O=null;this._outputColorSpace=yn;let Y=0,W=0,Z=null,V=-1,Q=null,j=new Dt,he=new Dt,Fe=null,X=new rt(0),xe=0,pe=t.width,Ge=t.height,$=1,me=null,$e=null,Ee=new Dt(0,0,pe,Ge),Ze=new Dt(0,0,pe,Ge),Re=!1,ne=new Es,we=new Rl,fe=!1,Be=!1,Ne=new Mt,Je=new k,ze=new Dt,ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function ft(){return Z===null?$:1}let H=n;function ue(w,U){return t.getContext(w,U)}let ge,G,B,Me,be,De,C,b,q,de,ce,ye,Ce,ae,le,Le,Ve,F,ie,ve,Ie,He,P;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",te,!1),t.addEventListener("webglcontextrestored",re,!1),t.addEventListener("webglcontextcreationerror",se,!1),H===null){let U="webgl2";if(H=ue(U,w),H===null)throw ue(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}oe()}catch(w){throw t.removeEventListener("webglcontextlost",te,!1),t.removeEventListener("webglcontextrestored",re,!1),t.removeEventListener("webglcontextcreationerror",se,!1),ot("WebGLRenderer: "+w.message),w}function oe(){ge=new by(H),ge.init(),Ie=new rS(H,ge),G=new dy(H,ge,e,Ie),B=new iS(H,ge),G.reversedDepthBuffer&&h&&B.buffers.depth.setReversed(!0),L=H.createFramebuffer(),N=H.createFramebuffer(),O=H.createFramebuffer(),Me=new wy(H),be=new Gv,De=new sS(H,ge,B,be,G,Ie,Me),C=new My(T),b=new Eg(H),He=new uy(H,b),q=new Ay(H,b,Me,He),de=new Cy(H,q,b,He,Me),F=new Ty(H,G,De),le=new fy(be),ce=new zv(T,C,ge,G,He,le),ye=new cS(T,be),Ce=new qv,ae=new Kv(ge),Ve=new cy(T,C,B,de,p,l),Le=new nS(T,de,G),P=new uS(H,Me,G,B),ie=new hy(H,ge,Me),ve=new Ey(H,ge,Me),Me.programs=ce.programs,T.capabilities=G,T.extensions=ge,T.properties=be,T.renderLists=Ce,T.shadowMap=Le,T.state=B,T.info=Me}y!==On&&(D=new Py(y,t.width,t.height,o,s,r));let z=new Wh(T,H);this.xr=z,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let w=ge.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=ge.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(w){w===void 0||w===$||($=w,this.setSize(pe,Ge,!1))},this.getSize=function(w){return w.set(pe,Ge)},this.setSize=function(w,U,ee=!0){if(z.isPresenting){lt("WebGLRenderer: Can't change size while VR device is presenting.");return}pe=w,Ge=U,t.width=Math.floor(w*$),t.height=Math.floor(U*$),ee===!0&&(t.style.width=w+"px",t.style.height=U+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,w,U)},this.getDrawingBufferSize=function(w){return w.set(pe*$,Ge*$).floor()},this.setDrawingBufferSize=function(w,U,ee){pe=w,Ge=U,$=ee,t.width=Math.floor(w*ee),t.height=Math.floor(U*ee),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,w,U)},this.setEffects=function(w){if(y===On){ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let U=0;U<w.length;U++)if(w[U].isOutputPass===!0){lt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(j)},this.getViewport=function(w){return w.copy(Ee)},this.setViewport=function(w,U,ee,J){w.isVector4?Ee.set(w.x,w.y,w.z,w.w):Ee.set(w,U,ee,J),B.viewport(j.copy(Ee).multiplyScalar(ft()).round())},this.getScissor=function(w){return w.copy(Ze)},this.setScissor=function(w,U,ee,J){w.isVector4?Ze.set(w.x,w.y,w.z,w.w):Ze.set(w,U,ee,J),B.scissor(he.copy(Ze).multiplyScalar(ft()).round())},this.getScissorTest=function(){return Re},this.setScissorTest=function(w){B.setScissorTest(Re=w)},this.setOpaqueSort=function(w){me=w},this.setTransparentSort=function(w){$e=w},this.getClearColor=function(w){return w.copy(Ve.getClearColor())},this.setClearColor=function(){Ve.setClearColor(...arguments)},this.getClearAlpha=function(){return Ve.getClearAlpha()},this.setClearAlpha=function(){Ve.setClearAlpha(...arguments)},this.clear=function(w=!0,U=!0,ee=!0){let J=0;if(w){let K=!1;if(Z!==null){let ke=Z.texture.format;K=m.has(ke)}if(K){let ke=Z.texture.type,Ke=g.has(ke),Pe=Ve.getClearColor(),We=Ve.getClearAlpha(),tt=Pe.r,nt=Pe.g,_t=Pe.b;Ke?(v[0]=tt,v[1]=nt,v[2]=_t,v[3]=We,H.clearBufferuiv(H.COLOR,0,v)):(A[0]=tt,A[1]=nt,A[2]=_t,A[3]=We,H.clearBufferiv(H.COLOR,0,A))}else J|=H.COLOR_BUFFER_BIT}U&&(J|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&(J|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&H.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),I=w},this.dispose=function(){t.removeEventListener("webglcontextlost",te,!1),t.removeEventListener("webglcontextrestored",re,!1),t.removeEventListener("webglcontextcreationerror",se,!1),D!==null&&D.dispose(),Ve.dispose(),Ce.dispose(),ae.dispose(),De.dispose(),be.dispose(),C.dispose(),de.dispose(),q.dispose(),He.dispose(),P.dispose(),ce.dispose(),z.dispose(),z.removeEventListener("sessionstart",Os),z.removeEventListener("sessionend",ca),ii.stop()};function te(w){w.preventDefault(),_h("WebGLRenderer: Context Lost."),R=!0}function re(){_h("WebGLRenderer: Context Restored."),R=!1;let w=Me.autoReset,U=Le.enabled,ee=Le.autoUpdate,J=Le.needsUpdate,K=Le.type;oe(),Me.autoReset=w,Le.enabled=U,Le.autoUpdate=ee,Le.needsUpdate=J,Le.type=K}function se(w){ot("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Oe(w){let U=w.target;U.removeEventListener("dispose",Oe),Qe(U)}function Qe(w){St(w),be.remove(w)}function St(w){let U=be.get(w).programs;U!==void 0&&(U.forEach(function(ee){ce.releaseProgram(ee)}),(w.isShaderMaterial||w.isNodeMaterial)&&ce.releaseShaderCache(w))}this.renderBufferDirect=function(w,U,ee,J,K,ke){U===null&&(U=ut);let Ke=K.isMesh&&K.matrixWorld.determinantAffine()<0,Pe=du(w,U,ee,J,K);B.setMaterial(J,Ke);let We=ee.index,tt=1;if(J.wireframe===!0){if(We=q.getWireframeAttribute(ee),We===void 0)return;tt=2}let nt=ee.drawRange,_t=ee.attributes.position,je=nt.start*tt,yt=(nt.start+nt.count)*tt;ke!==null&&(je=Math.max(je,ke.start*tt),yt=Math.min(yt,(ke.start+ke.count)*tt)),We!==null?(je=Math.max(je,0),yt=Math.min(yt,We.count)):_t!=null&&(je=Math.max(je,0),yt=Math.min(yt,_t.count));let kt=yt-je;if(kt<0||kt===1/0)return;He.setup(K,J,Pe,ee,We);let Lt,wt=ie;if(We!==null&&(Lt=b.get(We),wt=ve,wt.setIndex(Lt)),K.isMesh)J.wireframe===!0?(B.setLineWidth(J.wireframeLinewidth*ft()),wt.setMode(H.LINES)):wt.setMode(H.TRIANGLES);else if(K.isLine){let Ye=J.linewidth;Ye===void 0&&(Ye=1),B.setLineWidth(Ye*ft()),K.isLineSegments?wt.setMode(H.LINES):K.isLineLoop?wt.setMode(H.LINE_LOOP):wt.setMode(H.LINE_STRIP)}else K.isPoints?wt.setMode(H.POINTS):K.isSprite&&wt.setMode(H.TRIANGLES);if(K.isBatchedMesh)if(ge.get("WEBGL_multi_draw"))wt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let Ye=K._multiDrawStarts,_e=K._multiDrawCounts,pt=K._multiDrawCount,ct=We?b.get(We).bytesPerElement:1,Ct=be.get(J).currentProgram.getUniforms();for(let Gt=0;Gt<pt;Gt++)Ct.setValue(H,"_gl_DrawID",Gt),wt.render(Ye[Gt]/ct,_e[Gt])}else if(K.isInstancedMesh)wt.renderInstances(je,kt,K.count);else if(ee.isInstancedBufferGeometry){let Ye=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,_e=Math.min(ee.instanceCount,Ye);wt.renderInstances(je,kt,_e)}else wt.render(je,kt)};function xn(w,U,ee,J){I!==null&&w.isNodeMaterial&&I.setObject(J,w),fe===!0&&le.setState(w,ee,!1),w.transparent===!0&&w.side===Yt&&w.forceSinglePass===!1?(w.side=Pn,w.needsUpdate=!0,Ss(w,U,J),w.side=Ps,w.needsUpdate=!0,Ss(w,U,J),w.side=Yt):Ss(w,U,J)}this.compile=function(w,U,ee=null){ee===null&&(ee=w),I!==null&&I.renderStart(w,U,ee),_=ae.get(ee),_.init(U),S.push(_),ee.traverseVisible(function(K){K.isLight&&K.layers.test(U.layers)&&(_.pushLight(K),K.castShadow&&_.pushShadow(K))}),w!==ee&&w.traverseVisible(function(K){K.isLight&&K.layers.test(U.layers)&&(_.pushLight(K),K.castShadow&&_.pushShadow(K))}),_.setupLights(),I!==null&&I.updateLights(_.state.lightsArray),Be=this.localClippingEnabled,fe=le.init(this.clippingPlanes,Be),fe===!0&&le.setGlobalState(this.clippingPlanes,U),I!==null&&Le.render(_.state.shadowsArray,ee,U);let J=new Set;return w.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let ke=K.material;if(ke)if(Array.isArray(ke))for(let Ke=0;Ke<ke.length;Ke++){let Pe=ke[Ke];xn(Pe,ee,U,K),J.add(Pe)}else xn(ke,ee,U,K),J.add(ke)}),_=S.pop(),I!==null&&I.renderEnd(),J},this.compileAsync=function(w,U,ee=null){let J=this.compile(w,U,ee);return new Promise(K=>{function ke(){if(J.forEach(function(Ke){let We=be.get(Ke).currentProgram;(We===void 0||We.isReady())&&J.delete(Ke)}),J.size===0){K(w);return}setTimeout(ke,10)}ge.get("KHR_parallel_shader_compile")!==null?ke():setTimeout(ke,10)})};let At=null;function Qt(w){At&&At(w)}function Os(){ii.stop()}function ca(){ii.start()}let ii=new yp;ii.setAnimationLoop(Qt),typeof self<"u"&&ii.setContext(self),this.setAnimationLoop=function(w){At=w,z.setAnimationLoop(w),w===null?ii.stop():ii.start()},z.addEventListener("sessionstart",Os),z.addEventListener("sessionend",ca),this.render=function(w,U){if(U!==void 0&&U.isCamera!==!0){ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;I!==null&&I.renderStart(w,U);let ee=z.enabled===!0&&z.isPresenting===!0,J=D!==null&&(Z===null||ee)&&D.begin(T,Z);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),z.enabled===!0&&z.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(z.cameraAutoUpdate===!0&&z.updateCamera(U),U=z.getCamera()),w.isScene===!0&&w.onBeforeRender(T,w,U,Z),_=ae.get(w,S.length),_.init(U),_.state.textureUnits=De.getTextureUnits(),S.push(_),Ne.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?we.setFromArrayCamera(U):ne.setFromProjectionMatrix(Ne,oi,U.reversedDepth),Be=this.localClippingEnabled,fe=le.init(this.clippingPlanes,Be),E=Ce.get(w,x.length),E.init(),x.push(E),this.info.render.frame++,z.enabled===!0&&z.isPresenting===!0){let Ke=T.xr.getDepthSensingMesh();Ke!==null&&ks(Ke,U,-1/0,T.sortObjects)}ks(w,U,0,T.sortObjects),E.finish(),I!==null&&I.updateLights(_.state.lightsArray),T.sortObjects===!0&&E.sort(me,$e),at=z.enabled===!1||z.isPresenting===!1||z.hasDepthSensing()===!1,at&&Ve.addToRenderList(E,w),this.info.autoReset===!0&&this.info.reset(),fe===!0&&le.beginShadows();let K=_.state.shadowsArray;if(Le.render(K,w,U),fe===!0&&le.endShadows(),(J&&D.hasRenderPass())===!1){let Ke=E.opaque,Pe=E.transmissive;if(_.setupLights(),U.isArrayCamera){let We=U.cameras;if(Pe.length>0)for(let tt=0,nt=We.length;tt<nt;tt++){let _t=We[tt];Fo(Ke,Pe,w,_t)}at&&Ve.render(w);for(let tt=0,nt=We.length;tt<nt;tt++){let _t=We[tt];Lo(E,w,_t,_t.viewport)}}else Pe.length>0&&Fo(Ke,Pe,w,U),at&&Ve.render(w),Lo(E,w,U)}Z!==null&&W===0&&(De.updateMultisampleRenderTarget(Z),De.updateRenderTargetMipmap(Z)),J&&D.end(T),w.isScene===!0&&w.onAfterRender(T,w,U),He.resetDefaultState(),V=-1,Q=null,S.pop(),S.length>0?(_=S[S.length-1],De.setTextureUnits(_.state.textureUnits),fe===!0&&le.setGlobalState(T.clippingPlanes,_.state.camera)):_=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,I!==null&&I.renderEnd()};function ks(w,U,ee,J){if(w.visible===!1)return;if(w.layers.test(U.layers)){if(w.isGroup)ee=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(U);else if(w.isLight)_.pushLight(w),w.castShadow&&_.pushShadow(w);else if(w.isSprite){let Ke=U.isArrayCamera?we:ne;if(!w.frustumCulled||w.intersectsFrustum(Ke)){J&&ze.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Ne);let Pe=de.update(w),We=w.material;We.visible&&E.push(w,Pe,We,ee,ze.z,null,U)}}else if(w.isMesh||w.isLine||w.isPoints){let Ke=U.isArrayCamera?we:ne;if(!w.frustumCulled||w.intersectsFrustum(Ke)){let Pe=de.update(w),We=w.material;if(J&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),ze.copy(w.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),ze.copy(Pe.boundingSphere.center)),ze.applyMatrix4(w.matrixWorld).applyMatrix4(Ne)),Array.isArray(We)){let tt=Pe.groups;for(let nt=0,_t=tt.length;nt<_t;nt++){let je=tt[nt],yt=We[je.materialIndex];yt&&yt.visible&&E.push(w,Pe,yt,ee,ze.z,je,U)}}else We.visible&&E.push(w,Pe,We,ee,ze.z,null,U)}}}let ke=w.children;for(let Ke=0,Pe=ke.length;Ke<Pe;Ke++)ks(ke[Ke],U,ee,J)}function Lo(w,U,ee,J){let{opaque:K,transmissive:ke,transparent:Ke}=w;_.setupLightsView(ee),fe===!0&&le.setGlobalState(T.clippingPlanes,ee),J&&B.viewport(j.copy(J)),K.length>0&&si(K,U,ee),ke.length>0&&si(ke,U,ee),Ke.length>0&&si(Ke,U,ee),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function Fo(w,U,ee,J){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[J.id]===void 0){let je=ge.has("EXT_color_buffer_half_float")||ge.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[J.id]=new dn(1,1,{generateMipmaps:!0,type:je?jn:On,minFilter:sr,samples:Math.max(4,G.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:bt.workingColorSpace})}let ke=_.state.transmissionRenderTarget[J.id],Ke=J.viewport||j;ke.setSize(Ke.z*T.transmissionResolutionScale,Ke.w*T.transmissionResolutionScale);let Pe=T.getRenderTarget(),We=T.getActiveCubeFace(),tt=T.getActiveMipmapLevel();T.setRenderTarget(ke),T.getClearColor(X),xe=T.getClearAlpha(),xe<1&&T.setClearColor(16777215,.5),T.clear(),at&&Ve.render(ee);let nt=T.toneMapping;T.toneMapping=Vi;let _t=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),_.setupLightsView(J),fe===!0&&le.setGlobalState(T.clippingPlanes,J),si(w,ee,J),De.updateMultisampleRenderTarget(ke),De.updateRenderTargetMipmap(ke),ge.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let yt=0,kt=U.length;yt<kt;yt++){let Lt=U[yt],{object:wt,geometry:Ye,material:_e,group:pt}=Lt;if(_e.side===Yt&&wt.layers.test(J.layers)){let ct=_e.side;_e.side=Pn,_e.needsUpdate=!0,$i(wt,ee,J,Ye,_e,pt),_e.side=ct,_e.needsUpdate=!0,je=!0}}je===!0&&(De.updateMultisampleRenderTarget(ke),De.updateRenderTargetMipmap(ke))}T.setRenderTarget(Pe,We,tt),T.setClearColor(X,xe),_t!==void 0&&(J.viewport=_t),T.toneMapping=nt}function si(w,U,ee){let J=U.isScene===!0?U.overrideMaterial:null;for(let K=0,ke=w.length;K<ke;K++){let Ke=w[K],{object:Pe,geometry:We,group:tt}=Ke,nt=Ke.material;nt.allowOverride===!0&&J!==null&&(nt=J),Pe.layers.test(ee.layers)&&$i(Pe,U,ee,We,nt,tt)}}function $i(w,U,ee,J,K,ke){I!==null&&K.isNodeMaterial&&I.setObject(w,K),w.onBeforeRender(T,U,ee,J,K,ke),w.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),K.onBeforeRender(T,U,ee,J,w,ke),K.transparent===!0&&K.side===Yt&&K.forceSinglePass===!1?(K.side=Pn,K.needsUpdate=!0,T.renderBufferDirect(ee,U,J,K,w,ke),K.side=Ps,K.needsUpdate=!0,T.renderBufferDirect(ee,U,J,K,w,ke),K.side=Yt):T.renderBufferDirect(ee,U,J,K,w,ke),w.onAfterRender(T,U,ee,J,K,ke)}function Di(w){let U=0;for(let ee of w)ee.texture!==null&&U++;return U}function Ss(w,U,ee){U.isScene!==!0&&(U=ut);let J=be.get(w),K=_.state.lights,ke=_.state.shadowsArray,Ke=K.state.version,Pe=ce.getParameters(w,K.state,ke,U,ee,_.state.lightProbeGridArray),We=ce.getProgramCacheKey(Pe),tt=J.programs;J.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?U.environment:null,J.fog=U.fog;let nt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;J.envMap=C.get(w.envMap||J.environment,nt),J.envMapRotation=J.environment!==null&&w.envMap===null?U.environmentRotation:w.envMapRotation,tt===void 0&&(w.addEventListener("dispose",Oe),tt=new Map,J.programs=tt,J.programVariants=new Map);let _t=tt.get(We);if(_t!==void 0){if(J.currentProgram===_t&&J.lightsStateVersion===Ke)return mr(w,Pe),_t}else Pe.uniforms=ce.getUniforms(w),I!==null&&w.isNodeMaterial&&I.build(w,ee,Pe),w.onBeforeCompile(Pe,T),_t=ce.acquireProgram(Pe,We),tt.set(We,_t),J.uniforms=Pe.uniforms;let je=J.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(je.clippingPlanes=le.uniform),mr(w,Pe),J.needsLights=Uo(w),J.lightsStateVersion=Ke,J.needsLights&&(je.ambientLightColor.value=K.state.ambient,je.sunLights.value=K.state.sun,je.sunLightShadows.value=K.state.sunShadow,je.directionalLights.value=K.state.directional,je.directionalLightShadows.value=K.state.directionalShadow,je.spotLights.value=K.state.spot,je.spotLightShadows.value=K.state.spotShadow,je.rectAreaLights.value=K.state.rectArea,je.ltc_1.value=K.state.rectAreaLTC1,je.ltc_2.value=K.state.rectAreaLTC2,je.pointLights.value=K.state.point,je.pointLightShadows.value=K.state.pointShadow,je.hemisphereLights.value=K.state.hemi,je.sunShadowMatrix.value=K.state.sunShadowMatrix,je.sunShadowCascade.value=K.state.sunShadowCascade,je.directionalShadowMatrix.value=K.state.directionalShadowMatrix,je.spotLightMatrix.value=K.state.spotLightMatrix,je.spotLightMap.value=K.state.spotLightMap,je.pointShadowMatrix.value=K.state.pointShadowMatrix),J.numLightProbeGrids=Di(_.state.lightProbeGridArray),J.currentProgram=_t,J.uniformsList=null,_t}function Hs(w,U,ee,J,K){let ke=be.get(w),Ke=ke.currentProgram.id+","+J+","+K,Pe=ke.programVariants.get(Ke);return Pe===void 0?(Pe=Ss(w,U,ee),ke.programVariants.set(Ke,Pe)):(ke.currentProgram=Pe,ke.uniformsList=null,ke.outputColorSpace=J,ke.toneMapping=K),Pe}function No(w){if(w.uniformsList===null){let U=w.currentProgram.getUniforms();w.uniformsList=$r.seqWithValue(U.seq,w.uniforms)}return w.uniformsList}function mr(w,U){let ee=be.get(w);ee.outputColorSpace=U.outputColorSpace,ee.batching=U.batching,ee.batchingColor=U.batchingColor,ee.instancing=U.instancing,ee.instancingColor=U.instancingColor,ee.instancingMorph=U.instancingMorph,ee.skinning=U.skinning,ee.morphTargets=U.morphTargets,ee.morphNormals=U.morphNormals,ee.morphColors=U.morphColors,ee.morphTargetsCount=U.morphTargetsCount,ee.numClippingPlanes=U.numClippingPlanes,ee.numIntersection=U.numClipIntersection,ee.vertexAlphas=U.vertexAlphas,ee.vertexTangents=U.vertexTangents,ee.toneMapping=U.toneMapping}function du(w,U,ee,J,K){U.isScene!==!0&&(U=ut),De.resetTextureUnits();let ke=U.fog,Ke=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?U.environment:null,Pe=Z===null?T.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:bt.workingColorSpace,We=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,tt=C.get(J.envMap||Ke,We),nt=J.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,_t=!!ee.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),je=!!ee.morphAttributes.position,yt=!!ee.morphAttributes.normal,kt=!!ee.morphAttributes.color,Lt=Vi;J.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Lt=T.toneMapping);let wt=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,Ye=wt!==void 0?wt.length:0,_e=be.get(J),pt=_.state.lights;if(fe===!0&&(Be===!0||w!==Q)){let Nt=w===Q&&J.id===V;le.setState(J,w,Nt)}let ct=!1,Ct=!1;J.version===_e.__version?_e.needsLights&&_e.lightsStateVersion!==pt.state.version||K.isBatchedMesh&&_e.batching===!1||!K.isBatchedMesh&&_e.batching===!0||K.isBatchedMesh&&_e.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&_e.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&_e.instancing===!1||!K.isInstancedMesh&&_e.instancing===!0||K.isSkinnedMesh&&_e.skinning===!1||!K.isSkinnedMesh&&_e.skinning===!0||K.isInstancedMesh&&_e.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&_e.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&_e.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&_e.instancingMorph===!1&&K.morphTexture!==null||_e.envMap!==tt||J.fog===!0&&_e.fog!==ke||_e.numClippingPlanes!==void 0&&(_e.numClippingPlanes!==le.numPlanes||_e.numIntersection!==le.numIntersection)||_e.vertexAlphas!==nt||_e.vertexTangents!==_t||_e.morphTargets!==je||_e.morphNormals!==yt||_e.morphColors!==kt||_e.morphTargetsCount!==Ye||_e.numLightProbeGrids!==Di(_.state.lightProbeGridArray)?ct=!0:(_e.outputColorSpace!==Pe||_e.toneMapping!==Lt)&&(Ct=!0):(ct=!0,_e.__version=J.version);let Gt=_e.currentProgram;(ct===!0||Ct===!0)&&(Gt=Ct===!0?Hs(J,U,K,Pe,Lt):Ss(J,U,K),I&&J.isNodeMaterial&&I.onUpdateProgram(J,Gt,_e));let Sn=!1,_n=!1,Ki=!1,Et=Gt.getUniforms(),en=_e.uniforms;if(B.useProgram(Gt.program)&&(Sn=!0,_n=!0,Ki=!0),J.id!==V&&(V=J.id,_n=!0),Sn||Q!==w){B.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Et.setValue(H,"projectionMatrix",w.projectionMatrix),Et.setValue(H,"viewMatrix",w.matrixWorldInverse);let jt=Et.map.cameraPosition;jt!==void 0&&jt.setValue(H,Je.setFromMatrixPosition(w.matrixWorld)),G.logarithmicDepthBuffer&&Et.setValue(H,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Et.setValue(H,"isOrthographic",w.isOrthographicCamera===!0),Q!==w&&(Q=w,_n=!0,Ki=!0)}if(_e.needsLights&&(pt.state.sunShadowMap.length>0&&Et.setValue(H,"sunShadowMap",pt.state.sunShadowMap,De),pt.state.directionalShadowMap.length>0&&Et.setValue(H,"directionalShadowMap",pt.state.directionalShadowMap,De),pt.state.spotShadowMap.length>0&&Et.setValue(H,"spotShadowMap",pt.state.spotShadowMap,De),pt.state.pointShadowMap.length>0&&Et.setValue(H,"pointShadowMap",pt.state.pointShadowMap,De)),K.isSkinnedMesh){Et.setOptional(H,K,"bindMatrix"),Et.setOptional(H,K,"bindMatrixInverse");let Nt=K.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),Et.setValue(H,"boneTexture",Nt.boneTexture,De))}K.isBatchedMesh&&(Et.setOptional(H,K,"batchingTexture"),Et.setValue(H,"batchingTexture",K._matricesTexture,De),Et.setOptional(H,K,"batchingIdTexture"),Et.setValue(H,"batchingIdTexture",K._indirectTexture,De),Et.setOptional(H,K,"batchingColorTexture"),K._colorsTexture!==null&&Et.setValue(H,"batchingColorTexture",K._colorsTexture,De));let qn=ee.morphAttributes;if((qn.position!==void 0||qn.normal!==void 0||qn.color!==void 0)&&F.update(K,ee,Gt),(_n||_e.receiveShadow!==K.receiveShadow)&&(_e.receiveShadow=K.receiveShadow,Et.setValue(H,"receiveShadow",K.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&U.environment!==null&&(en.envMapIntensity.value=U.environmentIntensity),en.dfgLUT!==void 0&&(en.dfgLUT.value=dS()),_n){if(Et.setValue(H,"toneMappingExposure",T.toneMappingExposure),_e.needsLights&&fu(en,Ki),ke&&J.fog===!0&&ye.refreshFogUniforms(en,ke),ye.refreshMaterialUniforms(en,J,$,Ge,_.state.transmissionRenderTarget[w.id]),_e.needsLights&&_e.numLightProbeGrids>0){let Nt=M,jt=0;for(let ri of _.state.lightProbeGridArray)ri.texture!==null&&(Nt.textures[jt]=ri.texture,Nt.min[jt]=ri.boundingBox.min,Nt.max[jt]=ri.boundingBox.max,Nt.resolution[jt]=ri.resolution,Nt.intensity[jt]=ri.intensity,jt++);for(let ri in Nt)Nt[ri].length=jt;en.probesSH.value=Nt.textures,en.probesMin.value=Nt.min,en.probesMax.value=Nt.max,en.probesResolution.value=Nt.resolution,en.probesIntensity.value=Nt.intensity}$r.upload(H,No(_e),en,De)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&($r.upload(H,No(_e),en,De),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Et.setValue(H,"center",K.center),Et.setValue(H,"modelViewMatrix",K.modelViewMatrix),Et.setValue(H,"normalMatrix",K.normalMatrix),Et.setValue(H,"modelMatrix",K.matrixWorld),J.uniformsGroups!==void 0){let Nt=J.uniformsGroups;for(let jt=0,ri=Nt.length;jt<ri;jt++){let Bo=Nt[jt];P.update(Bo,Gt),P.bind(Bo,Gt)}}return Gt}function fu(w,U){w.ambientLightColor.needsUpdate=U,w.sunLights.needsUpdate=U,w.sunLightShadows.needsUpdate=U,w.directionalLights.needsUpdate=U,w.directionalLightShadows.needsUpdate=U,w.pointLights.needsUpdate=U,w.pointLightShadows.needsUpdate=U,w.spotLights.needsUpdate=U,w.spotLightShadows.needsUpdate=U,w.rectAreaLights.needsUpdate=U,w.hemisphereLights.needsUpdate=U}function Uo(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(w,U,ee){let J=be.get(w);J.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),be.get(w.texture).__webglTexture=U,be.get(w.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:ee,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,U){let ee=be.get(w);ee.__webglFramebuffer=U,ee.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(w,U=0,ee=0){Z=w,Y=U,W=ee;let J=null,K=!1,ke=!1;if(w){let Pe=be.get(w);if(Pe.__useDefaultFramebuffer!==void 0){B.bindFramebuffer(H.FRAMEBUFFER,Pe.__webglFramebuffer),j.copy(w.viewport),he.copy(w.scissor),Fe=w.scissorTest,B.viewport(j),B.scissor(he),B.setScissorTest(Fe),V=-1;return}else if(Pe.__webglFramebuffer===void 0)De.setupRenderTarget(w);else if(Pe.__hasExternalTextures)De.rebindTextures(w,be.get(w.texture).__webglTexture,be.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let nt=w.depthTexture;if(Pe.__boundDepthTexture!==nt){if(nt!==null&&be.has(nt)&&(w.width!==nt.image.width||w.height!==nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");De.setupDepthRenderbuffer(w)}}let We=w.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(ke=!0);let tt=be.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(tt[U])?J=tt[U][ee]:J=tt[U],K=!0):w.samples>0&&De.useMultisampledRTT(w)===!1?J=be.get(w).__webglMultisampledFramebuffer:Array.isArray(tt)?J=tt[ee]:J=tt,j.copy(w.viewport),he.copy(w.scissor),Fe=w.scissorTest}else j.copy(Ee).multiplyScalar($).round(),he.copy(Ze).multiplyScalar($).round(),Fe=Re;if(ee!==0&&(J=L),B.bindFramebuffer(H.FRAMEBUFFER,J)&&B.drawBuffers(w,J),B.viewport(j),B.scissor(he),B.setScissorTest(Fe),K){let Pe=be.get(w.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+U,Pe.__webglTexture,ee)}else if(ke){let Pe=U;for(let We=0;We<w.textures.length;We++){let tt=be.get(w.textures[We]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+We,tt.__webglTexture,ee,Pe)}}else if(w!==null&&ee!==0){let Pe=be.get(w.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Pe.__webglTexture,ee)}V=-1};function Ii(w){let U=be.get(w);return(U.__readFormat!==w.format||U.__readType!==w.type)&&(U.__readFormat=w.format,U.__readType=w.type,U.__formatReadable=G.textureFormatReadable(w.format),U.__typeReadable=G.textureTypeReadable(w.type)),U}this.readRenderTargetPixels=function(w,U,ee,J,K,ke,Ke,Pe=0){if(!(w&&w.isWebGLRenderTarget)){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=be.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ke!==void 0&&(We=We[Ke]),Array.isArray(We)&&(We=We[0]),We){let tt=B.getBoundFramebuffer(H.READ_FRAMEBUFFER);B.bindFramebuffer(H.READ_FRAMEBUFFER,We);try{let nt=w.textures[Pe],_t=nt.format,je=nt.type;w.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Pe);let yt=Ii(nt);if(yt.__formatReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(yt.__typeReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=w.width-J&&ee>=0&&ee<=w.height-K&&H.readPixels(U,ee,J,K,Ie.convert(_t),Ie.convert(je),ke)}finally{B.bindFramebuffer(H.READ_FRAMEBUFFER,tt)}}},this.readRenderTargetPixelsAsync=async function(w,U,ee,J,K,ke,Ke,Pe=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=be.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ke!==void 0&&(We=We[Ke]),Array.isArray(We)&&(We=We[0]),We)if(U>=0&&U<=w.width-J&&ee>=0&&ee<=w.height-K){let tt=B.getBoundFramebuffer(H.READ_FRAMEBUFFER);B.bindFramebuffer(H.READ_FRAMEBUFFER,We);let nt=w.textures[Pe],_t=nt.format,je=nt.type;w.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Pe);let yt=Ii(nt);if(yt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(yt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let kt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,kt),H.bufferData(H.PIXEL_PACK_BUFFER,ke.byteLength,H.STREAM_READ),H.readPixels(U,ee,J,K,Ie.convert(_t),Ie.convert(je),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),B.bindFramebuffer(H.READ_FRAMEBUFFER,tt);let Lt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Hf(H,Lt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,kt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,ke),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(kt),H.deleteSync(Lt),ke}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,U=null,ee=0){let J=Math.pow(2,-ee),K=Math.floor(w.image.width*J),ke=Math.floor(w.image.height*J),Ke=U!==null?U.x:0,Pe=U!==null?U.y:0;De.setTexture2D(w,0),B.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,ee,0,0,Ke,Pe,K,ke),B.unbindTexture()},this.copyTextureToTexture=function(w,U,ee=null,J=null,K=0,ke=0){let Ke,Pe,We,tt,nt,_t,je,yt,kt,Lt=w.isCompressedTexture?w.mipmaps[ke]:w.image;if(ee!==null)Ke=ee.max.x-ee.min.x,Pe=ee.max.y-ee.min.y,We=ee.isBox3?ee.max.z-ee.min.z:1,tt=ee.min.x,nt=ee.min.y,_t=ee.isBox3?ee.min.z:0;else{let Et=Math.pow(2,-K);Ke=Math.floor(w.width*Et),Pe=Math.floor(w.height*Et),w.isDataArrayTexture?We=Lt.depth:w.isData3DTexture?We=Math.floor(Lt.depth*Et):We=1,tt=0,nt=0,_t=0}J!==null?(je=J.x,yt=J.y,kt=J.z):(je=0,yt=0,kt=0);let wt=Ie.convert(U.format),Ye=Ie.convert(U.type),_e;U.isData3DTexture?(De.setTexture3D(U,0),_e=H.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(De.setTexture2DArray(U,0),_e=H.TEXTURE_2D_ARRAY):(De.setTexture2D(U,0),_e=H.TEXTURE_2D),B.activeTexture(H.TEXTURE0),B.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,U.flipY),B.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),B.pixelStorei(H.UNPACK_ALIGNMENT,U.unpackAlignment);let pt=B.getParameter(H.UNPACK_ROW_LENGTH),ct=B.getParameter(H.UNPACK_IMAGE_HEIGHT),Ct=B.getParameter(H.UNPACK_SKIP_PIXELS),Gt=B.getParameter(H.UNPACK_SKIP_ROWS),Sn=B.getParameter(H.UNPACK_SKIP_IMAGES);B.pixelStorei(H.UNPACK_ROW_LENGTH,Lt.width),B.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Lt.height),B.pixelStorei(H.UNPACK_SKIP_PIXELS,tt),B.pixelStorei(H.UNPACK_SKIP_ROWS,nt),B.pixelStorei(H.UNPACK_SKIP_IMAGES,_t);let _n=w.isDataArrayTexture||w.isData3DTexture,Ki=U.isDataArrayTexture||U.isData3DTexture;if(w.isDepthTexture){let Et=be.get(w),en=be.get(U),qn=be.get(Et.__renderTarget),Nt=be.get(en.__renderTarget);B.bindFramebuffer(H.READ_FRAMEBUFFER,qn.__webglFramebuffer),B.bindFramebuffer(H.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let jt=0;jt<We;jt++)_n&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,be.get(w).__webglTexture,K,_t+jt),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,be.get(U).__webglTexture,ke,kt+jt)),H.blitFramebuffer(tt,nt,tt+Ke,nt+Pe,je,yt,je+Ke,yt+Pe,H.DEPTH_BUFFER_BIT,H.NEAREST);B.bindFramebuffer(H.READ_FRAMEBUFFER,null),B.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(K!==0||w.isRenderTargetTexture||be.has(w)){let Et=be.get(w),en=be.get(U);B.bindFramebuffer(H.READ_FRAMEBUFFER,N),B.bindFramebuffer(H.DRAW_FRAMEBUFFER,O);for(let qn=0;qn<We;qn++)_n?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Et.__webglTexture,K,_t+qn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Et.__webglTexture,K),Ki?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,en.__webglTexture,ke,kt+qn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,en.__webglTexture,ke),K!==0?H.blitFramebuffer(tt,nt,tt+Ke,nt+Pe,je,yt,je+Ke,yt+Pe,H.COLOR_BUFFER_BIT,H.NEAREST):Ki?H.copyTexSubImage3D(_e,ke,je,yt,kt+qn,tt,nt,Ke,Pe):H.copyTexSubImage2D(_e,ke,je,yt,tt,nt,Ke,Pe);B.bindFramebuffer(H.READ_FRAMEBUFFER,null),B.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Ki?w.isDataTexture||w.isData3DTexture?H.texSubImage3D(_e,ke,je,yt,kt,Ke,Pe,We,wt,Ye,Lt.data):U.isCompressedArrayTexture?H.compressedTexSubImage3D(_e,ke,je,yt,kt,Lt.width,Lt.height,We,wt,Lt.data):H.texSubImage3D(_e,ke,je,yt,kt,Ke,Pe,We,wt,Ye,Lt):w.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,ke,je,yt,Ke,Pe,wt,Ye,Lt.data):w.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,ke,je,yt,Lt.width,Lt.height,wt,Lt.data):H.texSubImage2D(H.TEXTURE_2D,ke,je,yt,Ke,Pe,wt,Ye,Lt);B.pixelStorei(H.UNPACK_ROW_LENGTH,pt),B.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ct),B.pixelStorei(H.UNPACK_SKIP_PIXELS,Ct),B.pixelStorei(H.UNPACK_SKIP_ROWS,Gt),B.pixelStorei(H.UNPACK_SKIP_IMAGES,Sn),ke===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&H.generateMipmap(_e),B.unbindTexture()},this.initRenderTarget=function(w){be.get(w).__webglFramebuffer===void 0&&De.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?De.setTextureCube(w,0):w.isData3DTexture?De.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?De.setTexture2DArray(w,0):De.setTexture2D(w,0),B.unbindTexture()},this.resetState=function(){Y=0,W=0,Z=null,B.reset(),He.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=bt._getUnpackColorSpace()}};var oo=class i extends Ft{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,s=t.color!==void 0?new rt(t.color):new rt(8355711),r=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,l=t.shader||i.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,u=new Zn,d=new k,h=new k,f=new k,p=new Mt,y=new k(0,0,-1),m=new Dt,g=new k,v=new k,A=new Dt,M=new Mt,E=new dn(r,a,{samples:c,type:jn}),_=new nn({name:l.name!==void 0?l.name:"unspecified",uniforms:Nc.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});_.uniforms.tDiffuse.value=E.texture,_.uniforms.color.value=s,_.uniforms.textureMatrix.value=M,this.material=_,this.onBeforeRender=function(x,S,D){let T=this.getReflectionCamera(D);if(h.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(D.matrixWorld),p.extractRotation(n.matrixWorld),d.set(0,0,1),d.applyMatrix4(p),g.subVectors(h,f),g.dot(d)>0===!0&&this.forceUpdate===!1)return;g.reflect(d).negate(),g.add(h),p.extractRotation(D.matrixWorld),y.set(0,0,-1),y.applyMatrix4(p),y.add(f),v.subVectors(h,y),v.reflect(d).negate(),v.add(h),T.position.copy(g),T.up.set(0,1,0),T.up.applyMatrix4(p),T.up.reflect(d),T.lookAt(v),T.far=D.far,T.updateMatrixWorld(),T.projectionMatrix.copy(D.projectionMatrix),T.projectionMatrix.elements[8]*=-1,T.projectionMatrix.elements[12]*=-1,M.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),M.multiply(T.projectionMatrix),M.multiply(T.matrixWorldInverse),M.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(d,h),u.applyMatrix4(T.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let I=T.projectionMatrix;T.isOrthographicCamera?(A.x=(Math.sign(m.x)+I.elements[8])/I.elements[0],A.y=(Math.sign(m.y)+I.elements[9])/I.elements[5],A.z=-D.far,A.w=1):(A.x=(Math.sign(m.x)+I.elements[8])/I.elements[0],A.y=(Math.sign(m.y)+I.elements[9])/I.elements[5],A.z=-1,A.w=(1+I.elements[10])/I.elements[14]),m.multiplyScalar(2/m.dot(A)),I.elements[2]=m.x,I.elements[6]=m.y,T.isOrthographicCamera?(I.elements[10]=m.z-o,I.elements[14]=m.w-1):(I.elements[10]=m.z+1-o,I.elements[14]=m.w),n.visible=!1;let L=x.getRenderTarget(),N=x.xr.enabled,O=x.shadowMap.autoUpdate;x.xr.enabled=!1,x.shadowMap.autoUpdate=!1,x.setRenderTarget(E),x.state.buffers.depth.setMask(!0),x.autoClear===!1&&x.clear(),x.render(S,T),x.xr.enabled=N,x.shadowMap.autoUpdate=O,x.setRenderTarget(L);let Y=D.viewport;Y!==void 0&&x.state.viewport(Y),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return E},this.dispose=()=>{super.dispose(),E.dispose(),n.material.dispose()},this.getReflectionCamera=function(x){let S=this._reflectionCameras.get(x);return S===void 0&&(S=x.clone(),this._reflectionCameras.set(x,S)),S}}};oo.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var lo=new k;function ui(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;lo.copy(e),lo[n]=0,lo.normalize();let c=.5*a/(a+o),u=1-lo.angleTo(i)/l;return Math.sign(lo[t])===1?u*c:o/(a+o)+c+c*(1-u)}var Ai=class i extends En{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new k,c=new k,u=new k(e,t,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,p=d.length/6,y=new k,m=.5/a;for(let g=0,v=0;g<d.length;g+=3,v+=2)switch(l.fromArray(d,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[g+0]=u.x*Math.sign(l.x)+c.x*r,d[g+1]=u.y*Math.sign(l.y)+c.y*r,d[g+2]=u.z*Math.sign(l.z)+c.z*r,h[g+0]=c.x,h[g+1]=c.y,h[g+2]=c.z,Math.floor(g/p)){case 0:y.set(1,0,0),f[v+0]=ui(y,c,"z","y",r,n),f[v+1]=1-ui(y,c,"y","z",r,t);break;case 1:y.set(-1,0,0),f[v+0]=1-ui(y,c,"z","y",r,n),f[v+1]=1-ui(y,c,"y","z",r,t);break;case 2:y.set(0,1,0),f[v+0]=1-ui(y,c,"x","z",r,e),f[v+1]=ui(y,c,"z","x",r,n);break;case 3:y.set(0,-1,0),f[v+0]=1-ui(y,c,"x","z",r,e),f[v+1]=1-ui(y,c,"z","x",r,n);break;case 4:y.set(0,0,1),f[v+0]=1-ui(y,c,"x","y",r,e),f[v+1]=1-ui(y,c,"y","x",r,t);break;case 5:y.set(0,0,-1),f[v+0]=ui(y,c,"x","y",r,e),f[v+1]=1-ui(y,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var In=3.2,mn=1.8,Rp=15073298,it=(i,e={})=>new $n({color:i,roughness:.5,metalness:.1,...e}),Tt=(i,e,t=0,n=0,s=0)=>{let r=new Ft(i,e);return r.position.set(t,n,s),r},zt=(i,e,t,n,s,r,a)=>Tt(new En(i,e,t),n,s,r,a),vn=(i,e,t,n,s,r,a,o,l=4)=>Tt(new Ai(i,e,t,l,n),s,r,a,o),kn=(i,e,t,n,s,r)=>Tt(new Xt(i,e),t,n,s,r);function co(i,e,t,n=Bn){let s=new n,r=-i/2,a=-e/2;return s.moveTo(r+t,a),s.lineTo(r+i-t,a),s.quadraticCurveTo(r+i,a,r+i,a+t),s.lineTo(r+i,a+e-t),s.quadraticCurveTo(r+i,a+e,r+i-t,a+e),s.lineTo(r+t,a+e),s.quadraticCurveTo(r,a+e,r,a+e-t),s.lineTo(r,a+t),s.quadraticCurveTo(r,a,r+t,a),s}function qh(i,e,t,n,s=.03,r=.008){let a=co(i,e,s);return a.holes.push(co(i-t*2,e-t*2,.008,Hi)),new Rn(a,{depth:n,bevelEnabled:r>0,bevelSize:r,bevelThickness:r,bevelSegments:2,curveSegments:6})}function Zt(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e;let s=n.getContext("2d"),r=new Zs(n);return r.colorSpace=yn,r.anisotropy=8,r.redraw=(...a)=>{s.clearRect(0,0,i,e),t(s,i,e,...a),r.needsUpdate=!0},r.redraw(),r}var fS='"Archivo","Noto Sans TC","PingFang TC","Microsoft JhengHei",system-ui,sans-serif';function uo(i,e,t,n,s,r,{weight:a=750,align:o="center",stretch:l="expanded"}={}){i.textAlign=o,i.textBaseline="middle","fontStretch"in i&&(i.fontStretch=l);let c=d=>{i.font=`${a} ${d}px ${fS}`,"letterSpacing"in i&&(i.letterSpacing=`${(-d*.035).toFixed(1)}px`)};c(r);let u=i.measureText(e).width;return u>s&&(r*=s/u,c(r)),i.fillText(e,t,n),r}var pS,mS=()=>pS??=(()=>{let i=document.querySelector(".logo svg"),e=[...i.querySelectorAll("path")],t=i.getBBox();return{red:new Path2D(e[0].getAttribute("d")),dark:new Path2D(e[1].getAttribute("d")),x:t.x,y:t.y,w:t.width,h:t.height}})();function di(i,e,t,n,s,r,{dark:a="#0b0b0c",red:o="#e60012",tall:l=1.55,...c}={}){if(e)return i.fillStyle=a,uo(i,e,t,n,s,r,c);let u=mS(),d=Math.min(s/u.w,r*l/u.h);i.save(),i.translate(t-u.w*d/2,n-u.h*d/2),i.scale(d,d),i.translate(-u.x,-u.y),i.fillStyle=o,i.fill(u.red,"evenodd"),i.fillStyle=a,i.fill(u.dark,"evenodd"),i.restore()}function Pp(i){return new nn({toneMapped:!1,uniforms:{uT:{value:0},uMask:{value:i},uOn:{value:1},uHome:{value:0},uDim:{value:1},uPulse:{value:9},uPix:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`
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
      }`})}function Dp(i,e,t){let n=new et,s={},r=Z=>{let V=new et;return V.userData.mats=[],n.add(V),s[Z]=V,V},a=(Z,V)=>(V.userData.c=V.color.clone(),V.userData.e=V.emissiveIntensity??0,V.userData.env=V.envMapIntensity??1,Z.userData.mats.push(V),V),o=r("frame"),l=a(o,it(1776415,{metalness:.9,roughness:.3}));o.add(Tt(qh(In+.036,mn+.036,.018,.036,.024,.005),l,0,0,0)),o.add(vn(.56,.05,.034,.012,l,0,-mn/2-.034,.02));let c=a(o,new Ut({map:e,transparent:!0,toneMapped:!1}));o.add(kn(.448,.042,c,0,-mn/2-.036,.0375));let u=a(o,new Ut({color:Rp,toneMapped:!1})),d=kn(.011,.011,u,.245,-mn/2-.036,.0375);d.rotation.z=Math.PI/4,o.add(d);let h=r("panel");h.add(kn(In,mn,i,0,0,.012)),h.add(zt(In+.01,mn+.01,.016,a(h,it(657933,{roughness:.3})),0,0,0));let f=a(h,new _i({color:0,transparent:!0,opacity:.022,roughness:.08,metalness:0,clearcoat:1,envMapIntensity:1.1}));h.add(kn(In,mn,f,0,0,.016));let p=r("diffuser"),y=a(p,new $n({color:13225172,transparent:!0,opacity:.46,roughness:.75,emissive:16777215,emissiveIntensity:.1,side:Yt,depthWrite:!1}));p.add(kn(In-.02,mn-.02,y,0,0,0)),p.add(Tt(qh(In,mn,.012,.008,.02,0),a(p,it(12106955,{roughness:.4,metalness:.3})),0,0,0));let m=r("light");m.add(zt(In,mn,.02,a(m,it(3816e3,{roughness:.8})),0,0,-.02)),m.add(Tt(qh(In+.02,mn+.02,.02,.06,.02,0),a(m,it(9475232,{metalness:.9,roughness:.35})),0,0,-.03));let g=12,v=6,A=g*v,M=a(m,new $n({color:16777215,emissive:16777215,emissiveIntensity:5})),E=new Xs(new js(.026,12,8,0,6.3,0,1.6),M,A),_=new Mt().makeRotationX(Math.PI/2),x=[];for(let Z=0;Z<A;Z++){let V=(Z%g-(g-1)/2)*.262,Q=(Math.floor(Z/g)-(v-1)/2)*.29;_.setPosition(V,Q,-.005),E.setMatrixAt(Z,_),x.push(V,Q,.02)}for(let Z=0;Z<v;Z++)m.add(zt(In-.1,.05,.006,a(m,it(11844044,{roughness:.6})),0,(Z-(v-1)/2)*.29,-.007));m.add(E);let S=new Vt;S.setAttribute("position",new mt(x,3));let D=a(m,new zr({size:.74,map:xS(),transparent:!0,blending:nr,depthWrite:!1,color:16777215,opacity:.85,toneMapped:!1}));m.add(new Ys(S,D)),s.glowMat=D;let T=r("board"),R=a(T,it(10132643,{metalness:.85,roughness:.45}));T.add(zt(In-.04,mn-.04,.02,R,0,0,0));for(let Z of[-.55,0,.55])T.add(zt(In-.3,.03,.022,R,0,Z,.004));gS(T,a);let I=r("sound"),L=a(I,it(921105,{roughness:.6})),N=a(I,it(3816006,{metalness:.5,roughness:.35}));s.cones=[];for(let Z of[-1,1]){I.add(vn(.62,.2,.1,.03,L,Z*1.12,-.76,0));for(let V of[-.15,.15]){let Q=Tt(new js(.085,24,12,0,6.3,0,1.1),N,Z*1.12+V,-.76,-0);Q.rotation.x=Math.PI/2,Q.scale.set(1,.7,1),I.add(Q),s.cones.push(Q);let j=Tt(new wn(.082,.008,8,32),N,Z*1.12+V,-.76,.052);I.add(j)}}let O=r("cover"),Y=a(O,it(1315864,{roughness:.55,metalness:.25}));O.add(vn(In+.03,mn+.03,.03,.014,Y,0,0,0)),O.add(vn(In-.7,.9,.11,.045,Y,0,-.34,-.05));let W=a(O,it(328966,{roughness:.9}));for(let Z=0;Z<26;Z++)O.add(zt(.05,.12,.01,W,-1.2+Z*.096,.55,-.026));s.feet=new et,O.add(s.feet);{let Z=a(O,it(2763568,{metalness:.95,roughness:.34})),V=new Rn(co(1.36,.5,.07),{depth:.012,bevelEnabled:!0,bevelSize:.004,bevelThickness:.004,bevelSegments:2,curveSegments:10}),Q=Tt(V,Z,0,-mn/2-.285,.02);Q.rotation.x=-Math.PI/2,s.feet.add(Q),s.feet.add(vn(.46,.42,.03,.012,Z,0,-mn/2-.075,-.045))}return{group:n,L:s}}function gS(i,e){let t=Zt(1024,640,(h,f,p)=>{h.fillStyle="#0c4634",h.fillRect(0,0,f,p),h.strokeStyle="rgba(120,205,160,.34)",h.lineWidth=2;let y=7,m=()=>(y=y*16807%2147483647)/2147483647;for(let g=0;g<150;g++){let v=m()*f,A=m()*p;h.beginPath(),h.moveTo(v,A);for(let M=0;M<4;M++){let E=20+m()*110,_=Math.floor(m()*8)*Math.PI/4;v+=Math.cos(_)*E,A+=Math.sin(_)*E,h.lineTo(v,A)}h.stroke(),h.fillStyle="rgba(222,190,110,.8)",h.beginPath(),h.arc(v,A,3.4,0,7),h.fill()}h.fillStyle="rgba(240,250,245,.75)",h.font="600 15px monospace",["HDMI1","HDMI2","HDMI3","USB1","USB2","CI+","LAN","TUNER","OPTICAL"].forEach((g,v)=>h.fillText(g,40+v*106,p-20));for(let g=0;g<130;g++)h.fillStyle=m()>.5?"#c9b48a":"#1d1d20",h.fillRect(m()*f,m()*p,9,5)}),n=new et;n.position.set(.52,-.12,.03),i.add(n),i.userData.main=n,n.add(zt(1.2,.75,.018,e(i,it(16777215,{map:t,roughness:.5})),0,0,0));let s=e(i,it(1118484,{roughness:.4})),r=e(i,it(13883620,{metalness:.55,roughness:.35})),a=e(i,it(13214810,{metalness:1,roughness:.3})),o=e(i,it(2371662,{roughness:.4,metalness:.3}));n.add(zt(.3,.3,.02,s,-.08,.08,.02));for(let h=0;h<9;h++)n.add(zt(.022,.27,.085,r,-.2+h*.03,.08,.07));n.add(zt(.13,.1,.02,s,.2,.16,.018)),n.add(zt(.13,.1,.02,s,.2,.02,.018)),n.add(zt(.2,.12,.03,r,-.42,.24,.02));let l=new et;n.add(l),i.userData.ports=l;let c=e(i,it(12830674,{metalness:1,roughness:.25,emissive:Rp,emissiveIntensity:0}));i.userData.portMat=c,[.09,.09,.09,.08,.08,.14,.1,.1,.06].reduce((h,f,p)=>(l.add(zt(f,.1,p===7?.12:.07,p===8?a:c,h+f/2,-.33,.045)),h+f+.035),-.565);let u=new et;u.position.set(-.75,-.1,.03),i.add(u),u.add(zt(.85,.7,.018,e(i,it(12162910,{roughness:.7})),0,0,0));for(let[h,f,p]of[[-.25,.15,.06],[-.1,.17,.06],[-.28,-.05,.045],[.28,-.2,.04],[.18,-.2,.04]]){let y=Tt(new pn(p,p,.16,20),o,h,f,.085);y.rotation.x=Math.PI/2,u.add(y)}u.add(zt(.2,.2,.14,e(i,it(14726466,{roughness:.6})),.1,.08,.07)),u.add(zt(.03,.3,.12,r,.32,.12,.06)),u.add(zt(.03,.3,.12,r,-.02,-.18,.06));let d=e(i,it(15263982,{roughness:.6}));i.add(zt(.34,.06,.006,d,-.2,-.02,.05)),i.add(zt(.16,.5,.006,d,.45,.5,.03)),i.add(zt(1.1,.12,.018,e(i,it(16777215,{map:t})),.45,.74,.03))}var Gc;function xS(){return Gc||(Gc=Zt(128,128,i=>{let e=i.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.25,"rgba(255,255,255,.38)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.fillRect(0,0,128,128)}),Gc)}var Xh=(i,e,t)=>{let n=new Ks(co(i,e,t),12),s=n.attributes.position,r=n.attributes.uv;for(let a=0;a<s.count;a++)r.setXY(a,s.getX(a)/i+.5,s.getY(a)/e+.5);return n};function Ip(i){let e=new et,t=it(11843518,{metalness:1,roughness:.3}),n=new Rn(co(2.5,1.61,.15),{depth:.056,bevelEnabled:!0,bevelSize:.008,bevelThickness:.008,bevelSegments:3,curveSegments:14});e.add(Tt(n,t,0,0,-.028)),e.add(Tt(Xh(2.5,1.61,.15),new _i({color:131587,roughness:.1,clearcoat:1}),0,0,.0365));let s=new Ut({map:i,toneMapped:!1});e.add(Tt(Xh(2.37,1.481,.09),s,0,0,.038)),e.add(Tt(Xh(2.37,1.481,.09),new _i({color:0,transparent:!0,opacity:.02,roughness:.05,clearcoat:1}),0,0,.04));let r=Tt(new pn(.07,.07,.02,32),it(328967,{roughness:.1,metalness:.9}),1.04,.6,-.045);return r.rotation.x=Math.PI/2,e.add(r),{group:e,scr:s}}function Lp(i){let e=new et,t=it(9277592,{metalness:1,roughness:.24}),n=it(1513243,{roughness:.72}),s=[[0,-.1],[.58,-.1],[.67,-.055],[.703,.01],[.7,.07],[.68,.103],[.662,.108],[.655,.1]].map(p=>new Ae(...p)),r=Tt(new cs(s,96),t);r.rotation.x=Math.PI/2,e.add(r),e.add(Tt(new fn(.66,96),new _i({color:131587,roughness:.08,clearcoat:1}),0,0,.103));let a=new Ut({map:i,transparent:!0,toneMapped:!1});e.add(Tt(new fn(.64,96),a,0,0,.106));let o=Tt(new pn(.06,.06,.07,32),t,.725,0,0);o.rotation.z=Math.PI/2,e.add(o);let l=new Bn,c=new Hi,u=90,d=(p,y)=>{let m=Math.sin(p);return[Math.cos(p)*(.8-y),m*(.86-y)]};for(let p=0;p<=u;p++){let y=p/u*Math.PI*2,m=d(y,0),g=d(y,.075);p?l.lineTo(...m):l.moveTo(...m),p?c.lineTo(...g):c.moveTo(...g)}l.holes.push(c);let h=new Rn(l,{depth:.62,bevelEnabled:!0,bevelSize:.015,bevelThickness:.02,bevelSegments:2});h.translate(0,0,-.31);let f=h.attributes.position;for(let p=0;p<f.count;p++){let y=f.getX(p),m=io.clamp((y+.8)/1.6,0,1),g=.7+.42*m;f.setZ(p,f.getZ(p)*g)}h.rotateY(-Math.PI/2),h.computeVertexNormals(),e.add(Tt(h,n,0,0,-.74));for(let p of[-.34,-.2,.2,.34])e.add(zt(.075,.045,.03,it(263173),0,p,-1.535));return e.add(Tt(new wn(0,0,3,3),t)),{group:e,scr:a}}function Fp(i,e,t){let n=new et,s=Zt(512,64,(d,h,f)=>{d.fillStyle="#1a1a1f",d.fillRect(0,0,h,f),d.fillStyle="#060608";for(let p=0;p<f;p+=6)for(let y=p/6%2*3;y<h;y+=6)d.beginPath(),d.arc(y,p,1.9,0,7),d.fill()});s.wrapS=s.wrapT=ss,s.repeat.set(4,1);let r=it(16777215,{map:s,roughness:.65,metalness:.4}),a=it(657932,{roughness:.15,metalness:.5});n.add(vn(3.5,.28,.3,.1,a,0,.16,0,8)),n.add(vn(3.4,.17,.03,.014,r,0,.165,.139)),n.add(kn(.36,.12,new Ut({map:i,transparent:!0,toneMapped:!1}),0,.175,.158)),n.add(kn(.4,.1,new Ut({map:e,transparent:!0,toneMapped:!1}),1.36,.175,.158));let o=new et;o.position.set(-1.25,0,-1.15),n.add(o),o.add(kn(.44,.11,new Ut({map:e,transparent:!0,toneMapped:!1}),0,.235,.478));let l=it(1184278,{roughness:.8});o.add(vn(.95,1.18,.95,.03,l,0,.71,0));for(let d of[-.36,.36])for(let h of[-.36,.36])o.add(Tt(new pn(.05,.04,.12,16),it(13159638,{metalness:1,roughness:.2}),d,.06,h));let c=Tt(new js(.3,40,16,0,6.3,0,1),it(2500141,{roughness:.35,metalness:.4}),0,.66,.36);c.rotation.x=Math.PI/2,c.scale.set(1.05,.55,1.05),o.add(c),o.add(Tt(new wn(.325,.026,12,60),it(3816002,{metalness:1,roughness:.3}),0,.66,.478));let u=[15073298,15329774,9211028,1776415].map((d,h)=>{let f=new et,p=it(d,{metalness:.75,roughness:.34});return f.add(vn(.5,.42,.5,.075,p,0,.22,0,6)),f.add(vn(.44,.03,.44,.014,it(526346,{roughness:.8}),0,.43,0)),f.add(kn(.34,.085,new Ut({map:h===1?t:e,transparent:!0,toneMapped:!1}),0,.2,.2515)),f.position.set([.35,1,1.62,.98][h],0,[-.95,-1.25,-.9,-.6][h]),f.rotation.y=[.35,-.15,-.5,.2][h],n.add(f),f});return{group:n,sub:o,cone:c,cubes:u}}function Np(i){let e=new et,t=it(855312,{roughness:.28,metalness:.35}),n=new _i({color:15856115,roughness:.3,clearcoat:.6}),s=it(9278110,{metalness:1,roughness:.25}),r=[[0,.02],[.74,.02],[.79,.06],[.8,.2],[.78,.27],[.74,.3],[0,.3]].map(h=>new Ae(...h));e.add(Tt(new cs(r,96),t));let a=Tt(new fn(.735,90),n,0,.3015,0);a.rotation.x=-Math.PI/2,e.add(a);let o=Tt(new wn(.742,.009,8,96),s,0,.3,0);o.rotation.x=Math.PI/2,e.add(o),e.add(vn(.27,.012,.46,.006,it(1908002,{roughness:.4}),0,.305,-.42));let l=Tt(new pn(.075,.075,.02,40),s,0,.31,-.18);e.add(l);let c=kn(.66,.165,new Ut({map:i,transparent:!0,toneMapped:!1}),0,.304,.29);c.rotation.set(-Math.PI/2,0,Math.PI/2),e.add(c);let u=Tt(new fn(.018,20),new Ut({color:15073298,toneMapped:!1}),0,.3225,-.18);u.rotation.x=-Math.PI/2,e.add(u);let d=[-1,1].map(h=>{let f=new et;f.position.set(h*.52,.03,-.58);for(let p=0;p<3;p++){let y=new et;y.rotation.y=p*Math.PI*2/3,y.add(zt(.34,.008,.03,it(3947588),.17,0,0)),f.add(y)}return e.add(f),f});return{group:e,brushes:d}}function Up(i){let e=new et,t=it(13027794,{metalness:.72,roughness:.36}),n=it(1118484,{roughness:.4});e.add(vn(.95,1.45,.95,.15,t,0,.8,0,8)),e.add(vn(.97,.12,.97,.05,n,0,.06,0)),e.add(vn(.99,.2,.99,.09,n,0,1.5,0,6)),e.add(kn(.62,.155,new Ut({map:i,transparent:!0,toneMapped:!1}),0,1.12,.4765));let s=zt(.7,.02,.7,it(0,{roughness:1}),0,1.602,0);e.add(s);let r=new et;r.position.set(0,1.61,-.4),r.add(vn(.8,.05,.8,.025,it(3882052,{roughness:.35,metalness:.5}),0,.02,.4)),r.add(vn(.3,.012,.12,.005,it(2763313,{roughness:.2}),0,.05,.66));let a=Tt(new fn(.02,16),new Ut({color:15073298,toneMapped:!1}),0,.058,.66);return a.rotation.x=-Math.PI/2,r.add(a),e.add(r),{group:e,lid:r}}function Bp(i){let e=new et,t=it(15132910,{roughness:.42}),n=it(1052692,{roughness:.2}),s=Zt(1024,256,(o,l,c)=>{o.fillStyle="#e6e8ee",o.fillRect(0,0,l,c),o.fillStyle="#55575f";for(let u=14;u<c-6;u+=13)for(let d=6;d<l;d+=13)o.beginPath(),o.arc(d,u,3.1,0,7),o.fill()});e.add(Tt(new pn(.56,.58,.82,64,1,!0),t,0,1.02,0)),e.add(Tt(new pn(.58,.57,.6,64,1,!0),it(16777215,{map:s,roughness:.5}),0,.33,0)),e.add(Tt(new pn(.53,.565,.07,64),n,0,1.46,0)),e.add(vn(.3,1.42,.12,.05,n,0,.74,.54));let r=Tt(new wn(.045,.008,8,30),new Ut({color:15073298,toneMapped:!1}),0,.3,.605);e.add(r);let a=kn(.5,.125,new Ut({map:i,transparent:!0,toneMapped:!1}),0,.86,.603);return a.rotation.z=Math.PI/2,e.add(a),{group:e}}var hi=3.6,Ln=2.3,Qn=.62;function Op(i,e,t){let n=it(12159577,{roughness:.92,metalness:0}),s=it(8149559,{roughness:1}),r=it(16777215,{map:i,roughness:.92,metalness:0}),a=it(16777215,{map:e,roughness:.92,metalness:0}),o=it(16777215,{map:t,roughness:.92,metalness:0}),l=new et,c=.012,u=(y,m,g,v,A,M,E)=>{let _=kn(y,m,g,v,A,M);_.rotation.y=E,l.add(_);let x=kn(y,m,s,v,A,M);x.rotation.y=E+Math.PI,x.position.x-=Math.sin(E)*c,x.position.z-=Math.cos(E)*c,l.add(x)};u(hi,Ln,r,0,Ln/2,Qn/2,0),u(hi,Ln,r,0,Ln/2,-Qn/2,Math.PI),u(Qn,Ln,a,hi/2,Ln/2,0,Math.PI/2),u(Qn,Ln,a,-hi/2,Ln/2,0,-Math.PI/2);let d=[],h=(y,m,g,v,A,M)=>{let E=new et,_=new et;E.position.set(g,Ln,v),E.rotation.y=A,E.add(_),_.add(zt(y,.012,m,n,0,0,-m/2)),l.add(E),d.push({k:_,long:M})};h(Qn,.4,hi/2,0,Math.PI/2,!1),h(Qn,.4,-hi/2,0,-Math.PI/2,!1),h(hi,Qn/2,0,Qn/2,0,!0),h(hi,Qn/2,0,-Qn/2,Math.PI,!0);let f=zt(hi+.01,.004,.14,it(14268810,{roughness:.35}),0,Ln+.012,0);return l.add(f),{group:l,flaps:d,tape:f,solid:[a,a,o,n,r,r],set(y){for(let m of d){let g=m.long?y:io.clamp(y*1.7-0,0,1);m.k.rotation.x=g*2.35,m.k.position.y=m.long?.008:0}f.visible=y<.01}}}var Hn=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),ht=(i,e,t)=>{let n=Hn((t-i)/(e-i));return n*n*(3-2*n)},Jt=(i,e,t)=>i+(e-i)*t,Ei=(i,e)=>{if(i<=e[0][0])return e[0][1];for(let t=1;t<e.length;t++)if(i<e[t][0]){let[n,s]=e[t-1],[r,a]=e[t],o=ht(n,r,i);return Array.isArray(s)?s.map((l,c)=>Jt(l,a[c],o)):Jt(s,a,o)}return e[e.length-1][1]},Ti=[18.5,21.5,24,25,32,40,43,50,55,58,65,70,75,82],vS=["panel","light","board","ports","sound","cover"],wi=0,Yh=8.5,Zh=15.5,ho=23,Wc=32,sn=46;function kp(i,{reduced:e=!1}={}){let t=Math.min(innerWidth,innerHeight)<600||matchMedia("(pointer:coarse)").matches,n=new Kr({canvas:i,antialias:!0,powerPreference:"high-performance"});n.toneMapping=Xa,n.toneMappingExposure=1.05;let s=new ki;s.background=new rt(16777215),s.fog=new wa(16777215,14,30);let r=new un(26,1,.1,260);{let P=new ki,oe=(te,re,se,Oe,Qe,St,xn)=>{let At=new Ft(new Xt(te,re),new Ut({color:new rt(St).multiplyScalar(xn),side:Yt}));At.position.set(se,Oe,Qe),At.lookAt(0,0,0),P.add(At)};P.background=new rt(5592410),oe(10,5,0,8,1,16777215,5),oe(2.4,9,-8,2,3,16777215,6),oe(2.4,9,8.5,2,1,16777215,5),oe(14,3,0,3,-9,16777215,3),oe(5,2,2,2.4,10,16777215,1.4),oe(30,30,0,-9,0,16777215,.9);let z=new Ls(n);s.environment=z.fromScene(P,.035).texture,s.environmentIntensity=1,z.dispose()}let a=new Rs(16777215,1.7);a.position.set(-3,7,6),s.add(a,a.target);let o=new Rs(16777215,1);o.position.set(5,4,-6),s.add(o,o.target);let l=new oo(new Xt(90,40),{textureWidth:t?384:900,textureHeight:t?512:560,clipBias:.002,multisample:t?0:4,shader:{name:"WetFloor",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},uF:{value:26},uK:{value:.26}},vertexShader:"uniform mat4 textureMatrix; varying vec4 vUv; varying vec3 vW; void main(){ vUv=textureMatrix*vec4(position,1.); vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`uniform sampler2D tDiffuse; uniform vec3 color; uniform float uK,uF; varying vec4 vUv; varying vec3 vW;
        void main(){ vec2 u=vUv.xy/vUv.w; vec3 c=vec3(0.); float s=0.;
          for(int i=-5;i<=5;i++){ float f=float(i), k=exp(-f*f*.09); c+=texture2D(tDiffuse,u+vec2(f*.0011,f*.0062)).rgb*k; c+=texture2D(tDiffuse,u+vec2(-f*.0024,f*.0030)).rgb*k; s+=2.*k; }
          c=min(c/s,1.); float d=length(vW-cameraPosition); c=mix(vec3(1.),c,uK*smoothstep(uF,uF*.42,d));
          gl_FragColor=vec4(c,1.);
          #include <colorspace_fragment>
        }`}});l.rotation.x=-Math.PI/2,l.position.set(22,0,0),s.add(l);let c="",u=Zt(t?1600:2560,t?900:1440,(P,oe,z,te="")=>{di(P,te,oe/2,z*.42,oe*(te?.78:.62),z*.24,{weight:700,stretch:"ultra-expanded"})}),d=Zt(1024,96,(P,oe,z,te="")=>{di(P,te,oe/2,z*.54,oe*.94,te?74:60,{dark:"#f1f1f4",red:"#ff2433",weight:700,stretch:"expanded"})}),h=Zt(1280,800,(P,oe,z,te="")=>{P.fillStyle="#fff",P.fillRect(0,0,oe,z);for(let re=0;re<26;re++){let se=re/25,Oe=Qe=>z*(.7+.07*Math.sin(Qe*.0026+re*.1)+(se-.5)*(-.1-.62*Math.pow(Qe/oe,2.6)));P.beginPath(),P.moveTo(0,z);for(let Qe=0;Qe<=oe;Qe+=16)P.lineTo(Qe,Oe(Qe));P.lineTo(oe,z),P.fillStyle=`rgba(${200+50*se},${20*se},${18+22*se},.085)`,P.fill(),P.beginPath();for(let Qe=0;Qe<=oe;Qe+=16)P.lineTo(Qe,Oe(Qe));P.lineWidth=2,P.strokeStyle=`rgba(${200+40*se},0,20,.4)`,P.stroke()}P.fillStyle="#0b0b0c",uo(P,"10:09",74,150,460,190,{weight:600,align:"left",stretch:"normal"}),di(P,te,oe-(te?350:300),152,te?560:440,te?110:120,{weight:700}),P.fillStyle="rgba(255,255,255,.7)",P.beginPath(),P.roundRect(oe/2-440,z-196,880,164,50),P.fill(),["#0b0b0c","#e60012","#ffffff","#0b0b0c","#e60012","#ffffff"].forEach((re,se)=>{let Oe=oe/2-402+se*139,Qe=z-168,St=re==="#ffffff"?"#e60012":"#fff";P.fillStyle=re,P.beginPath(),P.roundRect(Oe,Qe,108,108,30),P.fill(),P.fillStyle=St,P.beginPath(),se%3===0?P.arc(Oe+54,Qe+54,22,0,7):se%3===1?(P.moveTo(Oe+42,Qe+32),P.lineTo(Oe+76,Qe+54),P.lineTo(Oe+42,Qe+76)):P.roundRect(Oe+32,Qe+32,44,44,10),P.fill()})}),f=Zt(1024,1024,(P,oe,z,te="")=>{P.save(),P.scale(oe/640,z/640),P.fillStyle="#060607",P.beginPath(),P.arc(320,320,320,0,7),P.fill(),P.lineCap="round",P.lineWidth=22,[["#ff1a2c",.78,294],["#ffffff",.58,263],["#85858d",.86,232]].forEach(([se,Oe,Qe])=>{P.strokeStyle=se+"33",P.beginPath(),P.arc(320,320,Qe,0,7),P.stroke(),P.strokeStyle=se,P.beginPath(),P.arc(320,320,Qe,-Math.PI/2,-Math.PI/2+Oe*Math.PI*2),P.stroke()}),P.fillStyle="#fff",uo(P,"10:09",320,286,340,150,{weight:600,stretch:"normal"}),di(P,te,320,404,te?290:240,te?46:60,{dark:te?"#ff3b46":"#fff",red:"#ff2433",weight:650}),P.restore()}),p=Zt(192,64,(P,oe,z,te="bt")=>{P.fillStyle="#ff2a2a";let re=(Oe,Qe)=>{let St=[[4,0,22,5],[24,4,5,22],[24,30,5,22],[4,51,22,5],[0,30,5,22],[0,4,5,22],[4,25,22,5]];Qe.split("").forEach((xn,At)=>{xn==="1"&&P.fillRect(Oe+St[At][0],4+St[At][1],St[At][2],St[At][3])})},se={b:"0011111",t:"0001111",4:"0110011",0:"1111110"," ":"0000000"};(" "+te+" ").slice(0,4).split("").forEach((Oe,Qe)=>re(8+Qe*45,se[Oe]||se[" "]))}),y=Zt(768,192,(P,oe,z,te="")=>{di(P,te,oe/2,z/2,oe*.96,te?140:112,{dark:"#fff",red:"#fff",weight:700})}),m=Zt(1024,256,(P,oe,z,te="")=>{di(P,te,oe/2,z/2,oe*.96,te?190:150,{weight:700})}),g=(P,oe,z)=>{P.fillStyle="#b98a59",P.fillRect(0,0,oe,z);let te=11;for(let re=0;re<2600;re++){te=te*16807%2147483647;let se=te%oe,Oe=(te>>9)%z;P.fillStyle=re%2?"rgba(70,40,15,.10)":"rgba(255,230,190,.10)",P.fillRect(se,Oe,14,1.4)}},v="#1c130b",A=(P,oe,z,te)=>{P.strokeStyle=P.fillStyle=v,P.lineWidth=te*.05;let re=se=>oe+se*te*1.25;for(let se=0;se<3;se++)P.strokeRect(re(se),z,te,te);for(let se of[.3,.7])P.beginPath(),P.moveTo(re(0)+te*se,z+te*.14),P.lineTo(re(0)+te*(se+.16),z+te*.4),P.lineTo(re(0)+te*(se-.16),z+te*.4),P.fill(),P.fillRect(re(0)+te*(se-.05),z+te*.38,te*.1,te*.36);P.fillRect(re(0)+te*.12,z+te*.8,te*.76,te*.06),P.beginPath(),P.moveTo(re(1)+te*.28,z+te*.14),P.lineTo(re(1)+te*.72,z+te*.14),P.quadraticCurveTo(re(1)+te*.72,z+te*.56,re(1)+te*.54,z+te*.58),P.lineTo(re(1)+te*.54,z+te*.8),P.lineTo(re(1)+te*.7,z+te*.86),P.lineTo(re(1)+te*.3,z+te*.86),P.lineTo(re(1)+te*.46,z+te*.8),P.lineTo(re(1)+te*.46,z+te*.58),P.quadraticCurveTo(re(1)+te*.28,z+te*.56,re(1)+te*.28,z+te*.14),P.fill(),P.beginPath(),P.arc(re(2)+te*.5,z+te*.5,te*.36,Math.PI,0),P.fill(),P.fillRect(re(2)+te*.47,z+te*.45,te*.06,te*.36)},M=Zt(1440,920,(P,oe,z,te="")=>{g(P,oe,z),di(P,te,oe/2,z*.37,oe*(te?.82:.74),250,{dark:v,weight:800,stretch:"ultra-expanded"}),P.fillStyle=v,P.fillRect(90,z*.66,oe-180,5),uo(P,"55\u2033  4K UHD LED TV",90,z*.78,720,62,{weight:700,align:"left"}),P.font='500 28px "Hanken Grotesk",sans-serif',P.fillText("3840 x 2160   DVB-T2/C/S2   CI+",92,z*.865),A(P,oe-470,z*.72,108)}),E=Zt(256,920,(P,oe,z,te="")=>{g(P,oe,z),P.fillStyle=v,P.save(),P.translate(oe*.5,z*.36),P.rotate(-Math.PI/2),di(P,te,0,0,z*.56,110,{dark:v,weight:800,stretch:"expanded"}),P.restore(),P.fillStyle=v;let re=34,se=5;for(;re<oe-34;){se=se*16807%2147483647;let Oe=2+se%6;P.fillRect(re,z*.74,Oe,150),re+=Oe+2+(se>>5)%5}}),_=Zt(1440,256,(P,oe,z)=>{g(P,oe,z),P.fillStyle="rgba(224,192,146,.9)",P.fillRect(0,z/2-30,oe,60),P.fillStyle="rgba(60,35,12,.6)",P.fillRect(0,z/2-1.5,oe,3)}),x=[u,d,h,f,y,m,M,E],S=Pp(u),D=S.uniforms,T=Dp(S,d,t),R=T.L,I=mn/2+.36;s.add(T.group);let L=new et;T.group.children.slice().forEach(P=>L.add(P)),L.position.y=I,T.group.add(L);let N=new Ft(new Xt(9,5.6),new nn({transparent:!0,depthWrite:!1,blending:nr,toneMapped:!1,uniforms:{uK:{value:0}},vertexShader:"varying vec2 u; void main(){u=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u; uniform float uK; void main(){ float d=length(u*vec2(1.,1.05)); float a=pow(clamp(1.-d,0.,1.),2.2); vec3 c=mix(vec3(.10,.09,.50),vec3(.42,.05,.30),smoothstep(-.6,.7,u.x)); gl_FragColor=vec4(c*a*uK,1.);} "}));N.visible=!1;let O=Ti.map(P=>{let oe=P/55,z=(In+.07)*oe,te=(mn+.07)*oe,re=.011,se=new Ut({color:0,transparent:!0,toneMapped:!1}),Oe=new et,Qe=(St,xn,At,Qt)=>{let Os=new Ft(new Xt(St,xn),se);Os.position.set(At,Qt,0),Oe.add(Os)};return Qe(z,re,0,0),Qe(z,re,0,te),Qe(re,te,-z/2,te/2),Qe(re,te,z/2,te/2),Oe.position.set(0,.3*oe,-.12),Oe.userData.m=se,s.add(Oe),Oe}),Y=Ip(h),W=Lp(f),Z=Fp(p,y,m),V=Np(m),Q=Up(m),j=Bp(y);for(let P of[Y,W,Z,V,Q,j])s.add(P.group);let he=Zt(256,256,P=>{let oe=P.createRadialGradient(128,128,0,128,128,128);for(let z=0;z<=10;z++)oe.addColorStop(z/10,`rgba(0,0,0,${Math.pow(1-z/10,1.7)})`);P.fillStyle=oe,P.fillRect(0,0,256,256)}),Fe=()=>{let P=new Ft(new Xt(1,1),new Ut({map:he,transparent:!0,depthWrite:!1,toneMapped:!1,fog:!1}));return P.rotation.order="YXZ",P.rotation.x=-Math.PI/2,P.position.y=.004,P.renderOrder=1,s.add(P),P},X=Object.fromEntries(["tv","tab","wat","bar","sub","vac","bin","pur","box"].map(P=>[P,Fe()])),xe=[0,1,2,3].map(Fe),pe=(P,oe,z,te,re,se,Oe,Qe=0)=>{P.visible=oe&&Oe>.01,P.visible&&(P.position.x=z,P.position.z=te,P.scale.set(re,se,1),P.rotation.y=Qe,P.material.opacity=Oe)},Ge=19,$=36.4,me=-2.6,$e=2.08,Ee=t?.15:.115,Ze=[];for(let P=me;P<=$e;P+=Ee)for(let oe=Ge+(P/Ee&1?Ee/2:0);oe<=$;oe+=Ee)Ze.push(oe+(Math.random()-.5)*.03,.012,P+(Math.random()-.5)*.03);let Re={x0:29.6,x1:34.3,z0:1.5,dz:-1.22,n:3};Re.len=Re.x1-Re.x0;let ne={uT:{value:0},uAmp:{value:0},uS:{value:-1},uK:{value:1},uPx:{value:1}},we=new Vt;we.setAttribute("position",new mt(Ze,3));let fe=new Ys(we,new nn({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:ne,vertexShader:`uniform float uT,uAmp,uS,uPx; varying float vA; varying vec3 vC;
      void main(){ vec3 p=position; vec2 d=p.xz-vec2(${ho.toFixed(1)}+.0,.0); float r=length(d*vec2(.72,1.)); float w=sin(r*7.-uT*6.5)*exp(-r*.32);
        float near=smoothstep(7.5,3.5,abs(p.x-${ho.toFixed(1)}-.3)); p.y+=max(w,0.)*.30*uAmp*near;
        vA=.46+.54*max(w,0.)*uAmp*near; vC=mix(vec3(.42),vec3(.90,.0,.07),smoothstep(.02,.45,max(w,0.)*uAmp*near));
        float row=floor((p.z-${Re.z0.toFixed(2)})/(${Re.dz.toFixed(2)})+.5); float inside=step(-.5,row)*step(row,${(Re.n-1).toFixed(1)}+.5)*step(${(Re.x0-.8).toFixed(2)},p.x)*step(p.x,40.);
        float dir=mod(row,2.); float s=row*${Re.len.toFixed(2)}+(dir<.5? p.x-${Re.x0.toFixed(2)} : ${Re.x1.toFixed(2)}-p.x);
        if(row<.5) s=p.x-${Re.x0.toFixed(2)};
        vA*=1.-step(abs(p.x-23.),1.95)*step(-1.85,p.z)*step(p.z,.42); vA*=1.-inside*smoothstep(s-.05,s+.25,uS);
        vA*=smoothstep(${Ge.toFixed(1)},${(Ge+2).toFixed(1)},p.x)*smoothstep(${$.toFixed(1)},${($-1.6).toFixed(1)},p.x);
        vec4 m=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*m; gl_PointSize=uPx*(.038+.03*max(w,0.)*uAmp*near)/-m.z; }`,fragmentShader:"varying float vA; varying vec3 vC; uniform float uK; void main(){ vec2 q=abs(gl_PointCoord-.5); float d=q.x+q.y; if(d>.5) discard; gl_FragColor=vec4(vC,vA*uK); }"}));fe.frustumCulled=!1,s.add(fe);let Be=Op(M,E,_);s.add(Be.group);let Ne=t?44:74,Je=new Xs(new En(hi,Ln,Qn),Be.solid,Ne);Je.frustumCulled=!1,s.add(Je);let ze=new et;{let P=new Ut({color:15073298,toneMapped:!1,transparent:!0});ze.userData.m=P;let oe=(z,te,re,se)=>ze.add(new Ft(new En(z,te,.05),P).translateX(re).translateY(se));oe(.05,3.1,-1.05,1.55),oe(.05,3.1,1.05,1.55),oe(2.15,.05,0,3.1)}s.add(ze);let ut=new Qs(16719920,0,5,1.6);s.add(ut);let at=[[0,[wi,1.04,0,0,.1,9.15,2.7]],[.25,[wi,1.04,0,0,.1,9.15,2.7]],[1,[wi,1.2,0,0,.09,4,3]],[2,[wi,1.25,0,0,.15,4.6,3.3]],[3,[wi,1.25,0,0,.12,4.4,3.2]],[3.8,[wi,1.42,0,0,.035,5.5,3.5]],[5,[wi,1.42,0,0,.035,5.5,3.5]]],ft=[[-1,[0,0,0,0,.15,4.6,3.3]],[-.35,[0,.02,-.2,0,.2,5.3,3.5]],[.12,[0,.02,-.2,.02,.2,5.2,3.5]],[.55,[0,.05,.9,.06,.1,3.9,2.6]],[.9,[0,.05,.8,.06,.1,3.8,2.6]],[1.4,[0,.02,.1,.1,.12,3.8,2.6]],[1.9,[0,.02,.1,.06,.12,3.7,2.5]],[2.4,[.08,-.02,-.6,.06,.1,3,2.1]],[2.85,[.15,-.05,-.6,-.02,.08,2.6,1.9]],[3.3,[.55,-.42,-.5,-.34,.12,1.5,1]],[3.85,[.62,-.42,-.5,-.02,.14,1.45,.95]],[4.35,[0,-.42,-.6,.05,.03,3.4,1.9]],[4.85,[0,-.42,-.6,.16,.03,3.3,1.9]],[5.45,[.12,-.8,.05,.16,.05,1.35,.9]],[6.1,[.1,-.8,.05,-.02,.05,1.3,.86]],[7,[0,0,0,0,.12,4.4,3.2]]],H=[[0,[Yh,1.12,0,0,.09,3,2.3]],[.8,[Yh,1.12,0,-.08,.09,2.9,2.25]],[1.12,[Zh,1.18,-.3,0,.06,2.5,2.4]],[1.8,[Zh,1.18,-.3,.06,.06,2.4,2.3]],[2.12,[ho,.75,-.4,.14,.22,4.6,2.9]],[2.8,[ho,.75,-.4,-.12,.24,4.4,2.8]],[3.14,[Wc,.55,0,.1,.42,5.6,3.6]],[4,[Wc,.55,0,-.06,.4,5.6,3.6]]],ue=[[-.6,[sn+.1,1.05,0,0,.13,7,3.7]],[.55,[sn+.1,1.05,0,0,.13,6.6,3.6]],[1.05,[sn,1.2,0,0,.08,4.1,3]],[1.7,[sn,1.2,0,.05,.08,4,2.9]],[2.05,[sn,2,0,.3,.22,5,5]],[2.45,[sn,1.9,0,.32,.26,5,5]],[2.95,[sn,1.2,0,.22,.16,4.7,3.3]],[3.35,[sn+1.2,1.1,0,-.85,.3,8.2,5.2]],[4.05,[sn+.6,1.1,0,-.95,.28,7.4,4.8]],[4.8,[sn+.4,1.2,0,-.8,.22,6.4,4.3]],[5.25,[sn,4.2,0,-.34,.14,16,10.6]],[6,[sn,4.4,0,-.16,.1,21,11.6]]],ge=0,G=!1,B=0,Me=1,be=1,De=[0,0,1,1],C=null,b=!1,q=!1,de=P=>{b=Me<be&&Me<=1100,q=b||Me<=900;let oe=C?C.length:0,z=Math.min(Math.floor(Math.max(P,0)/2),oe-1),te=Math.min(z+1,oe-1),re=ht(2*z+1,2*z+2,P),se=Oe=>C[z][Oe]+(C[te][Oe]-C[z][Oe])*re;De=oe?[se(0)/Me,se(1)/be,Math.max(.2,se(2)/Me),Math.max(.15,se(3)/be)]:[0,.3,1,.6]},ce=()=>{Me=i.clientWidth||innerWidth,be=i.clientHeight||innerHeight;let P=devicePixelRatio||1,oe=Hn(P,1.5,2),z=P>1.4?1.35:1,te=G&&ge?Math.max(z,oe*[1,.82,.66][ge]):oe;n.setPixelRatio(te),n.setSize(Me,be,!1),de(0),r.aspect=Me/be,ne.uPx.value=be*te/(2*Math.tan(r.fov*Math.PI/360))};ce(),addEventListener("resize",ce);let ye=l.onBeforeRender;l.onBeforeRender=(...P)=>{(!ge||!G||B++%2===0)&&ye.apply(l,P)};let Ce=P=>{let[oe,z,te,re,se,Oe,Qe]=P,St=Math.tan(r.fov*Math.PI/360),xn=Math.max(Qe/(2*St*De[3]),Oe/(2*St*r.aspect*De[2]));r.position.set(oe+Math.sin(re)*Math.cos(se)*xn,z+Math.sin(se)*xn,te+Math.cos(re)*Math.cos(se)*xn),r.position.y<.12&&(r.position.y=.12),r.lookAt(oe,z,te);let At=De[0]+De[2]/2-.5,Qt=De[1]+De[3]/2-.5;r.setViewOffset(Me,be,-At*Me,-Qt*be,Me,be),r.updateMatrixWorld(),s.fog.near=xn+5,s.fog.far=xn+22,l.material.uniforms.uF.value=xn*1.9,a.position.set(oe-3,7,6),a.target.position.set(oe,.8,0),o.position.set(oe+5,4,-6),o.target.position.set(oe,.8,0)},ae=(P,oe,z=oe)=>{for(let te of P.userData.mats)te.color.copy(te.userData.c).multiplyScalar(oe),te.envMapIntensity=te.userData.env*oe,te.userData.e!==void 0&&te.emissive&&(te.emissiveIntensity=te.userData.e*z)},le=-9,Le=-1,Ve=0,F=new Mt,ie=new k,ve=new ci,Ie=new k(1,1,1),He={renderer:n,camera:r,scene:s,setBrand(P,oe=!0){c=P,x.forEach(z=>z.redraw(c)),oe&&(le=Ve)},powerOn(){Le=Ve},get level(){return ge},set level(P){ge=Hn(P,0,2),ce()},motion(P){P!==G&&(G=P,ge&&ce())},fit(P){C=P},frame(P,oe){de(P),Ve+=e?0:oe;let z=Ve;D.uT.value=z+4,D.uPulse.value=e?9:z-le,D.uOn.value=e?1:Le<0?0:Hn((z-Le)*.9,0,3);let te=P<5?-1:P<6?Jt(-.9,0,P-5):Hn(P-6)*4,re=P<7?-1:P<8?Jt(-.95,0,P-7):Hn(P-8)*6,se=P<=5?Ei(P,at):null;if(q&&P<1&&(se=se.slice(),se[5]*=Jt(.6,1,ht(.25,1,P))),P>5&&P<7){let Ye=at[at.length-1][1],_e=Ei(Math.max(te,0),H),pt=ht(5,5.95,P);se=P<6?Ye.map((ct,Ct)=>Jt(ct,_e[Ct],pt)):_e}if(P>=7){let Ye=Ei(re,ue).slice();b&&(Ye[5]*=Jt(1.2,1,ht(.6,1,re)));let _e=H[H.length-1][1],pt=ht(7,7.95,P);se=P<8?_e.map((ct,Ct)=>Jt(ct,Ye[Ct],pt)):Ye}let Oe=P>6.4,Qe=Hn(P-2),St=(Qe-.13)/.125,xn=Hn(St,0,6),At=ht(-.85,-.2,St)*(1-ht(4.85,5.4,St)),Qt=T.group;Qt.visible=P<6||Oe,Qt.position.x=Oe?sn:wi;let Os=P>3&&P<6.4?Ei(P,[[3,55],[3.75,18.5],[4.05,18.5],[4.9,82],[5,82]]):55,ca=Ti.length,ii=Os;if(P>4&&P<5){let Ye=Hn((P-4.04)/.84)*(ca-1),_e=Math.floor(Ye),pt=Ye-_e;ii=Jt(Ti[_e],Ti[Math.min(_e+1,ca-1)],ht(.35,.95,pt))}let ks=ii/55;Qt.scale.setScalar(ks);let Lo=re>0?Ei(re,[[1.6,0],[1.98,2.42],[2.08,2.42],[2.46,0]]):0,Fo=Oe?0:At*.12;Qt.position.y=Lo+Fo,Qt.rotation.y=Oe?Ei(re,[[.6,0],[1.05,-.42],[1.6,.34],[1.92,0]]):Ei(P,[[0,0],[.25,0],[1,-.42],[2,-.8],[2.14,-.86],[2.21,-.52],[2.32,-.42],[2.5,-.3],[2.62,-.34],[2.72,-.26],[2.82,-.4],[2.88,-.44],[3,-.55],[3.7,0]]),P>2&&P<3&&(se=Ei(St,ft),ie.set(se[0],se[1]+I,se[2]).applyAxisAngle(an.DEFAULT_UP,Qt.rotation.y),se=[ie.x+Qt.position.x,ie.y+Qt.position.y,ie.z,...se.slice(3)],se[3]+=Ei(St,[[-.35,0],[.55,-.12],[6.1,-.12],[7,0]])),Ce(se);let si=vS.map((Ye,_e)=>ht(_e-.08,_e+.3,St)*(1-ht(_e+.85,_e+1.15,St))),$i={panel:si[0],light:si[1],board:Math.max(si[2],si[3]),sound:si[4],cover:si[5]},Di=(Ye,_e,pt=0,ct=0)=>{R[Ye].position.set(ct,pt,_e)},Ss=1-ht(4.8,5.35,St),Hs=Ye=>ht(Ye,Ye+.42,St)*Ss,No=1-.45*ht(.2,.6,St)*Ss;Di("frame",At*1.5*No,Hs(.88)*4.2),Di("panel",-.012+At*1.05,Hs(.95)*4),Di("diffuser",-.03+At*.45,Hs(1.3)*3.6),Di("light",-.045+At*-.02,Hs(1.92)*3.6),Di("board",-.075+At*-.7,0),Di("sound",-.075+At*Jt(-1.12,-.62,Hs(3.95)),0),Di("cover",-.09+At*-1.62,0),R.board.scale.z=Jt(.1,1,At);for(let Ye of["diffuser","light","board","sound"])R[Ye].visible=At>.004;let mr=1-ht(.1,.5,St),du=1-.55*At*(1-mr*.75);for(let Ye of["frame","diffuser","light","board","sound","cover"]){let _e=Ye==="diffuser"?$i.light:Ye==="frame"?$i.cover:$i[Ye];ae(R[Ye],Jt(du,Ye==="sound"?5.5:1.1,_e),Jt(At<.01?0:.16+.5*mr,1,_e))}R.glowMat.color.setHex(16777215).multiplyScalar(At*(.1+.4*mr+.8*$i.light)),R.board.userData.portMat.emissiveIntensity=si[3]*(.24+.12*Math.sin(z*5)),D.uDim.value=1,D.uPix.value=ht(.28,.5,St)*(1-ht(.78,.95,St)),R.board.userData.main.position.z=.03+$i.board*.1,R.feet.position.y=-At*0;let fu=Math.pow(Math.max(0,Math.sin(z*7.2)),3);R.cones.forEach((Ye,_e)=>Ye.scale.setY(.7+$i.sound*fu*.5)),D.uHome.value=0,N.material.uniforms.uK.value=(1-At*.8)*Hn(D.uOn.value*1.4)*(Oe?Ei(re,[[1.6,1],[2.1,0]]):1);let Uo=ht(3.55,3.95,P)*(1-ht(4.98,5.25,P));O.forEach((Ye,_e)=>{Ye.visible=Uo>.01,Ye.userData.m.opacity=Uo*(Ti[_e]>ii+.2?.3:0)});let Ii=P<1.95,w=re>-.62||Ii,U=te,ee=Y.group;if(ee.visible=P>5&&(U<1.7||w),!w){let Ye=Hn((U+.55)/1.05);ee.position.set(Yh,1.12+Math.sin(z*.9)*.025,0),ee.scale.setScalar(1),ee.rotation.set(Jt(.55,-.06,ht(0,1,Ye)),Jt(-3,-.42,ht(0,1,Ye))+ht(.6,1.1,U)*.5,Jt(-.75,.06,ht(0,1,Ye))),Y.scr.color.setScalar(ht(.02,.3,U))}let J=W.group;if(J.visible=P>5.4&&(U>.3&&U<2.6||w),!w){let Ye=Hn((U-.55)/.85);J.position.set(Zh,1.18+Math.sin(z*.8+1)*.025,0),J.scale.setScalar(1.18),J.rotation.set(Jt(-.5,.1,ht(0,1,Ye)),Jt(2.35,-.5,ht(0,1,Ye))+ht(1.55,2.1,U)*.4,Jt(.4,-.1,ht(0,1,Ye))),W.scr.opacity=ht(.95,1.25,U)}let K=Z.group,ke=ht(1.85,2.2,U)*(1-ht(2.75,3.05,U));K.visible=P>5.4&&U>1.2&&!w||w,w||(K.position.set(ho,0,0),K.scale.setScalar(1));let Ke=ke*Math.pow(Math.max(0,Math.sin(z*6.5)),4);Z.cone.scale.y=.55+Ke*.35,Z.cubes.forEach((Ye,_e)=>{let pt=w?0:ke*Math.pow(Math.max(0,Math.sin(z*6.5-_e*.9)),2);Ye.position.y=pt*.16,Ye.scale.set(1-pt*.03,1+pt*.05,1-pt*.03)}),fe.visible=P>5.4&&P<7.7,ne.uT.value=z,ne.uAmp.value=ke,ne.uK.value=1-ht(7.2,7.6,P);let Pe=V.group,We=Re.len*Re.n,tt=Ei(U,[[2.95,-3.2],[3.12,0],[3.95,We-1.2],[4,We]])+(P>7?(P-7)*14:0);if(!w){let Ye=Hn(Math.floor(tt/Re.len),0,Re.n-1),_e=tt-Ye*Re.len,pt=Ye%2,ct=pt?Re.x1-_e:Re.x0+_e,Ct=Re.z0+Ye*Re.dz,Gt=pt?Math.PI/2:-Math.PI/2,Sn=.42;if(Ye<Re.n-1&&_e>Re.len-Sn){let _n=(_e-Re.len+Sn)/(2*Sn);Ct+=Re.dz*ht(0,1,_n),Gt+=(pt?-1:1)*Math.PI*ht(0,1,_n)}if(Ye>0&&_e<Sn){let _n=.5+_e/(2*Sn);Ct-=Re.dz*(1-ht(0,1,_n)),Gt-=(pt?1:-1)*Math.PI*(1-ht(0,1,_n))*-1}Pe.position.set(ct,0,Ct),Pe.rotation.y=Gt,Pe.scale.setScalar(.82)}if(Pe.visible=P>5.8&&(U>2.4||w),ne.uS.value=U>2.7?tt:-5,V.brushes.forEach((Ye,_e)=>{Ye.rotation.y=(_e?1:-1)*(tt*4+z*3)}),Q.group.visible=j.group.visible=U>2.2&&P<7.8,Q.group.position.set(Wc+1.9,0,-2.75),j.group.position.set(Wc-.3,0,-2.85),j.group.scale.setScalar(.92),Q.group.scale.setScalar(.92),Q.lid.rotation.x=-1.25*ht(3.45,3.62,U)*(1-ht(3.86,3.98,U)),w){let Ye=Ii?wi:sn,_e=Ii&&q?.62:Ii?1.12:1,pt=Ii?ht(.22,.95,P):ht(.62,1.05,re),ct=pt*pt,Ct=Ii?P<.97:re<1.1;for(let Gt of[Y,W,Z,V])Gt.group.visible=Ct;ee.position.set(Ye+2.55*_e+ct*7,.52,1),ee.scale.setScalar(.62),ee.rotation.set(-.2,-.35,0),Y.scr.color.setScalar(1),J.position.set(Ye+1.42*_e+ct*7,.5,1.75),J.scale.setScalar(.46),J.rotation.set(-.12,-.25,0),W.scr.opacity=1,K.position.set(Ye-2.15*_e-ct*7,0,.95),K.scale.setScalar(.62),Pe.position.set(Ye-.1-ct*8,0,2),Pe.scale.setScalar(.5),Pe.rotation.y=.6,Ii&&(Q.group.visible=j.group.visible=Ct&&!q,j.group.position.set(wi-4.15-ct*5,0,-.1),Q.group.position.set(wi+4.2+ct*5,0,-.1),Q.lid.rotation.x=0)}let nt=Be.group,_t=ht(1.55,1.98,re);if(nt.visible=re>1.5&&re<3.02,nt.position.set(sn+(1-_t)*9,0,0),Be.set(1-ht(2.52,2.86,re)),Oe&&re>2.5&&(Qt.visible=!1),Oe&&re>2.2?R.feet.visible=re<2.2:R.feet.visible=!0,Je.visible=re>2.98,Je.visible){let Ye=(re-3)*2.2,_e=Ct=>ht(0,1,Hn((re-4.75-Ct%9*.035)/.62)),pt=t?4:6,ct=4;for(let Ct=0;Ct<Ne;Ct++){let Gt=sn-Math.ceil(Ct/2)*(Ct%2?1:-1)*1.5*ht(3,3.45,re+(Ct<1?1:0)),Sn=_e(Ct),_n=ht(3,3.4,re),Ki=Ct%pt,Et=Math.floor(Ct/pt)%ct,en=Math.floor(Ct/(pt*ct)),qn=sn+(Ki-(pt-1)/2)*(hi+.05),Nt=Ln/2+Et*(Ln+.015),jt=-en*(Qn+.06)-.4,ri=Gt-Ye%1.5*1,Bo=Ct>0&&re<3.02?-50:0;ie.set(Jt(ri,qn,Sn),Jt(Ln/2,Nt,Sn)+Math.sin(Sn*Math.PI)*1.6,Jt(0,jt,Sn)+Bo),ve.setFromAxisAngle(an.DEFAULT_UP,Jt(_n*Math.PI/2*-1,0,Sn)),F.compose(ie,ve,Ie),Je.setMatrixAt(Ct,F)}Je.instanceMatrix.needsUpdate=!0}let je=ht(3.85,4.15,re)*(1-ht(4.72,4.95,re));ze.visible=je>.01,ze.position.set(sn+.2,0,0),ze.scale.set(2.1,1,1),ze.rotation.y=Math.PI/2,ze.userData.m.opacity=je,ut.position.set(sn+.2,1.6,1.4*Math.sin(z*2.4)),ut.intensity=je*26;let yt=Qt.position.x,kt=Qt.position.y,Lt=1/(1+kt*1.6),wt=K.scale.x;return pe(X.tv,Qt.visible,yt,Qt.position.z,4.3*ks*(1+kt*.25),(1.1+At*3.4)*ks,(.42-At*.12)*Lt,Qt.rotation.y),pe(X.tab,ee.visible,ee.position.x,ee.position.z,3*ee.scale.x,1.2*ee.scale.x,w?.34:.22,0),pe(X.wat,J.visible,J.position.x,J.position.z-.5*J.scale.x,2.1*J.scale.x,1.6*J.scale.x,w?.32:.22,0),pe(X.bar,K.visible,K.position.x,K.position.z+.02,4.3*wt,.85*wt,.5),pe(X.sub,K.visible,K.position.x-1.25*wt,K.position.z-1.15*wt,1.75*wt,1.75*wt,.5),pe(X.vac,Pe.visible,Pe.position.x,Pe.position.z,2.15*Pe.scale.x,2.15*Pe.scale.x,.55),pe(X.bin,Q.group.visible,Q.group.position.x,Q.group.position.z,1.65,1.65,.5),pe(X.pur,j.group.visible,j.group.position.x,j.group.position.z,1.8,1.8,.45),pe(X.box,nt.visible,nt.position.x,0,4.9,1.7,.5),xe.forEach((Ye,_e)=>{let pt=ht(5.1,5.7,re);_e===0?pe(Ye,Je.visible,sn,-.5,30,3.4,.42*pt):pe(Ye,!1)}),n.render(s,r),{sz:ii,seg:xn,ex:At,r:te,p:re}}};return x.forEach(P=>P.redraw(c)),He}var ea={en:{title:"Jaynics: electronics made under your brand",desc:"Jaynics sources and supplies TVs, tablets, wearables, audio and home appliances under your brand name. OEM and ODM from Taiwan since 2002.",skip:"Skip to the products",menu:"Menu",close:"Close","nav.products":"Products","nav.sizes":"TV sizes","range.h":"Beyond TVs","ft.order":"Ordering","nav.allcat":"All categories","nav.parts":"Inside a TV","nav.range":"Range","nav.process":"How it works","nav.company":"Company","nav.catalogue":"Catalogue","nav.quote":"Request a quote","hero.h":"Electronics made for your brand","hero.p":"TVs, tablets, wearables, audio and home appliances. We find the factory, check the quality and ship to your warehouse.","show.label":"Product highlights","show.pause":"Pause the moving banner","show.play":"Play the moving banner","show.0":"82-inch 4K TV with Netflix and YouTube built in","show.1":"10.1-inch Android tablet in black or white","show.2":"Smart watch with calls, sleep and heart rate","show.3":"Soundbar with a wireless subwoofer","show.4":"Air purifier for 140 m\xB3 an hour","hero.label":"Type your brand to see it on the products","hero.ph":"Your brand","hero.browse":"Browse {n} products","hero.hint":"Scroll to take the TV apart","parts.h":"What goes into a TV","parts.p":"You pick each part to fit your price and your market.","parts.0.h":"Panel","parts.0.p":"14 sizes from 18.5 to 82 inches, in HD, Full HD or 4K UHD.","parts.1.h":"Backlight","parts.1.p":"LED backlight on every model, rated for 30,000 hours.","parts.2.h":"System","parts.2.p":"Android TV, VIDAA with Netflix and YouTube built in, or a plain TV with no smart system.","parts.3.h":"Tuner and ports","parts.3.p":"DVB-T2, C and S2 with a CI+ slot, plus HDMI and USB. Some models add a DVD player or 12 V power.","parts.4.h":"Sound","parts.4.p":"Two full-range speakers, up to 8 W each.","parts.5.h":"Frame and logo","parts.5.p":"Your logo goes here. The on-screen menu comes in seven languages.","sizes.h":"14 TV sizes, 18.5 to 82 inches","sizes.p":"{n} TVs to start from. 4K UHD begins at 43 inches.","sizes.a":"See all {n} TVs","sizes.as":"Available as","range.0.h":"Tablets","range.0.p":"7 and 10.1 inch Android tablets with Wi-Fi, some with a 3G or 4G SIM slot.","range.0.a":"See {n} tablets","range.1.h":"Watches and trackers","range.1.p":"Heart rate, sleep and step tracking, with call and message alerts on the wrist.","range.1.a":"See {n} wearables","range.2.h":"Soundbars and speakers","range.2.p":"Soundbars with HDMI ARC or a wireless subwoofer, and small Bluetooth speakers that pair up for stereo.","range.2.a":"See {n} audio products","range.3.h":"Home appliances","range.3.p":"Robot vacuums, air purifiers with HEPA filters, bins that open on their own, and a double-blade mixer.","range.3.a":"See {n} appliances","proc.h":"How an order works","proc.0.h":"Sourcing","proc.0.p":"Tell us what you need and the price you have to hit. We have over 20 years of factory contacts to find it.","proc.1.h":"OEM and ODM","proc.1.p":"Put your brand on one of our models, or have a product made to your specification.","proc.2.h":"Your packaging","proc.2.p":"Our artwork team designs the gift box, carton, manual and warranty card, and gets the manual translated for your market.","proc.3.h":"Production tracking","proc.3.p":"We follow your order from the first material check to the finished goods, so problems show up before shipping.","proc.4.h":"Quality control","proc.4.p":"We can arrange inspections with accredited bodies such as VDE and SGS, whom we have worked with for decades.","proc.5.h":"Shipping","proc.5.p":"Our logistics team arranges delivery and deals with whatever comes up on the way.","co.h":"Trading electronics since 2002","co.p1":"Jaynics started as a purchasing office for a German customer. The job is still the same: find the right factory, agree the price, and stay with the order until it ships.","co.p2":"Buying from China gets hard when the time zone, the language and the way of working are all different. We sit in the same time zone as the factories, so your questions get asked while they are open.","co.you":"Your time","co.we":"Our time in New Taipei City","cat.h":"Catalogue","cat.search":"Search by size, name or model","cat.all":"All","cat.vidaa":"VIDAA TV","cat.android":"Android TV","cat.led":"LED TV","cat.tablet":"Tablets","cat.watch":"Smart watches","cat.band":"Fitness trackers","cat.speaker":"Audio","cat.home":"Home","cat.tv":"All TVs","cat.wear":"Wearables","cat.count":"{n} products","cat.count1":"1 product","cat.more":"Show all {n}","cat.add":"Add to quote","cat.added":"Added","cat.none":"Nothing matches \u201C{q}\u201D. Try a size such as 55, or ask us to source it.","cat.ask":"Ask us to source it","cat.open":"Specifications","q.h":"Request a quote","q.p":"This writes an email to our sales team. You can check it before you send it.","q.name":"Your name","q.company":"Brand or company","q.mail":"Email","q.country":"Country","q.qty":"Quantity","q.qtyph":"e.g. 500 units","q.items":"Products","q.noitems":"None yet. Add some from the catalogue, or describe what you need below.","q.remove":"Remove {x}","q.cust":"What should carry your brand?","q.c0":"Product logo","q.c1":"Packaging","q.c2":"Manual and translation","q.msg":"Anything else","q.msgph":"Target price, certificates, delivery date","q.send":"Open as email","q.copy":"Copy the text","q.sent":"Your email app should now be open. If it is not, copy the text and send it to sales@jaynics.com.","q.copied":"Copied. Paste it into an email to sales@jaynics.com.","q.nocopy":"Copying is blocked in this browser. Please write to sales@jaynics.com.","q.err":"Please add your name and an email address so we can reply.","ft.phone":"Phone","ft.mail":"Email","ft.addr":"Address","ft.terms":"Terms","ft.disc":"Disclaimer","spec.note":"","nav.places":"Scenes","place.label":"Products in dramatic places","place.see":"See it in 3D","place.92":"Zinc alloy case, IP67 rated","place.108":"82 inches in 4K UHD","place.94":"Weighs 15 grams","place.132":"Four colours, and two pair up for stereo","place.93":"Steps, sleep, heart rate, temperature","place.84":"Bluetooth speaker with an LED flame","place.98":"Cleans 140 m\xB3 of air an hour","place.133":"10.1 inches, 485 grams","place.89":"Steel bracelet and heart rate sensor","place.83":"Chops, mixes, purees","place.104":"Forty watts, and no cable to the bass","place.85":"Cleans for up to two hours, then drives itself home","one.tablet":"Android tablet","pp.back":"All products","pp.drag":"Drag to turn it","pp.view":"3D view of {x}. Use the arrow keys to turn it.","pp.brand":"Put your brand on it","pp.in":"Zoom in","pp.out":"Zoom out","pp.full":"Full view","pp.exit":"Leave full view","pp.save":"Save","pp.saved":"Saved","pp.cmp":"Compare","pp.cmpd":"In your comparison","pp.copy":"Copy link","pp.copied":"Link copied","pp.print":"Print spec sheet","pp.also":"More in this range","pp.seen":"You looked at","pp.prev":"Back","pp.next":"Forward","pp.colour":"Colour","act.power":"Turn it on|Turn it off","act.flame":"Light the flame|Put it out","act.lid":"Open the lid|Close the lid","act.air":"Start the fan|Stop the fan","act.clean":"Start cleaning|Stop cleaning","act.blend":"Blend|Stop","cmp.h":"Compare","cmp.go":"Compare {n}","cmp.one":"Pick one more to compare","cmp.clear":"Clear the comparison","cmp.diff":"Only what differs","cmp.yes":"Yes","cmp.no":"No","cat.saved":"Saved","cat.nosaved":"Nothing saved yet. Tap the heart on a product to keep it here.","sort.label":"Sort","sort.0":"Our order","sort.1":"Smallest first","sort.2":"Largest first","sort.3":"Name","faq.h":"Common questions","faq.0.q":"Can the products carry our own brand?","faq.0.a":"Yes, that is what we do. Put your brand on one of our models, or have a product made to your specification. Type your name on any product page to see it.","faq.1.q":"Who takes care of the box and the manual?","faq.1.a":"Our artwork team. They design the gift box, carton, manual and warranty card, and get the manual translated for your market.","faq.2.q":"How is quality checked?","faq.2.a":"We follow your order from the first material check to the finished goods, and can arrange inspections with accredited bodies such as VDE and SGS.","faq.3.q":"Which languages does the TV menu speak?","faq.3.a":"German, English, French, Italian, Spanish, Portuguese and Dutch.","faq.4.q":"The product I need is not in the catalogue.","faq.4.a":"Tell us what it is and the price you have to hit. Finding it is part of the job.","faq.5.q":"How do I get a price?","faq.5.a":"Add the products you like to your quote, fill in the short form below, and send it to our sales team.","help.h":"Contact us","help.p":"Write to us or call. We are in New Taipei City, Taiwan.","help.top":"Back to the top","cat.tvs":"TVs","pdf.a":"Download the catalogue (PDF)","plan.h":"Quantity and delivery time","plan.p":"Pick a product and a quantity to see how long the order takes, from artwork to your warehouse.","plan.kind":"Product","plan.units":"units","plan.min":"Minimum order: {n} units","plan.low":"Below the minimum of {n} units. Ask us anyway.","plan.art":"Artwork","plan.make":"Production","plan.check":"Inspection","plan.ship":"Sea freight","plan.w":"{n} weeks","plan.w1":"1 week","plan.when":"In your warehouse around {d}","plan.weeks":"{n} weeks from the day you approve the sample","plan.use":"Put this in my quote","plan.used":"Quantity added to your quote","plan.note":"Example figures. We confirm minimums and dates in every quote.","pp.moq":"From {n} units, about {w} weeks to your warehouse (example figures)","pa.h":"Certificates by market","pa.p":"Which marks and reports a product needs depends on where you sell it. Pick your market.","pa.mk":"Market","mk.eu":"European Union","mk.uk":"United Kingdom","mk.us":"United States","mk.tw":"Taiwan","pa.ce":"Electrical safety, interference and radio rules.","pa.rohs":"Limits on lead and other harmful substances.","pa.label":"EU energy label, needed for TVs.","pa.weee":"Take-back and recycling of old devices.","pa.ukca":"The British mark for safety and radio rules.","pa.ukrohs":"Limits on lead and other harmful substances.","pa.uklabel":"UK energy label, needed for TVs.","pa.fcc":"Limits on radio and electrical interference.","pa.ul":"Safety listing that most US shops ask for.","pa.guide":"Yellow energy label, needed for TVs.","pa.bsmi":"Safety and interference inspection for electrical goods.","pa.ncc":"Approval for anything with Wi-Fi or Bluetooth.","pa.ask":"Ask for these files","pa.used":"Added to your message","pa.line":"Please send the files for: {x}","re.h":"What customers say","re.tag":"Example","re.0":"A customer\u2019s own words about their first order go here.","re.1":"A customer\u2019s own words about their box and manual go here.","re.2":"A customer\u2019s own words about why they came back go here.","re.by":"Name, company, country","ch.h":"Ask us","ch.auto":"Automatic answers","ch.hi":"Hello! Pick a question or write your own.","ch.ph":"Write a question","ch.send":"Send","ch.wait":"Writing","ch.q.brand":"Can it carry our brand?","ch.q.time":"Minimum order and delivery?","ch.q.sample":"Can I get a sample?","ch.q.price":"How do I get a price?","ch.time":"That depends on the product and the quantity. The order planner shows both.","ch.sample":"Yes. Open a product and press \u201CAsk for a sample\u201D.","ch.cert":"That depends on where you sell. Pick your market to see what it asks for.","ch.none":"I don\u2019t have a ready answer for that. Please ask our sales team.","ch.go#plan":"Open the planner","ch.go#catalogue":"Open the catalogue","ch.go#papers":"See the papers","ch.go#quote":"Open the quote form","nw.h":"New products by email","nw.ph":"Your email address","nw.go":"Sign up","nw.ok":"Thank you. (Preview: nothing was sent.)","nw.err":"Please check the email address.","sa.a":"Ask for a sample","sa.h":"Request a sample","sa.p":"Tell us where to send one, and we will get back to you with the cost and the date.","sa.addr":"Where should it go?","sa.logo":"With our logo on it","sa.go":"Send the request","sa.err":"Please fill in your name, email and address.","sa.ok":"Thank you.","sa.okp":"This is a preview, so nothing was sent.","ro.a":"In your room","ro.hint":"Drag to move it. Pinch or scroll to resize.","ro.wait":"Your browser may ask to use the camera. The picture stays on your device.","ro.no":"No camera picture. Use a photo of your room instead.","ro.bad":"This file could not be opened. Try a JPG or PNG photo.","ro.photo":"Use a photo","ro.cam":"Try the camera","ro.shot":"Save a picture","ro.saved":"Picture saved","ro.l":"Turn left","ro.r":"Turn right"},zh:{title:"Jaynics\uFF1A\u639B\u4E0A\u60A8\u54C1\u724C\u7684\u6D88\u8CBB\u6027\u96FB\u5B50\u7522\u54C1",desc:"Jaynics \u4EE5\u60A8\u7684\u54C1\u724C\u4F9B\u61C9\u96FB\u8996\u3001\u5E73\u677F\u3001\u7A7F\u6234\u88DD\u7F6E\u3001\u97F3\u97FF\u8207\u5BB6\u96FB\u30022002 \u5E74\u8D77\u65BC\u53F0\u7063\u63D0\u4F9B OEM\uFF0FODM \u670D\u52D9\u3002",skip:"\u8DF3\u5230\u7522\u54C1",menu:"\u9078\u55AE",close:"\u95DC\u9589","nav.products":"\u7522\u54C1","nav.sizes":"\u96FB\u8996\u5C3A\u5BF8","range.h":"\u96FB\u8996\u4EE5\u5916\u7684\u7522\u54C1","ft.order":"\u8A02\u8CFC","nav.allcat":"\u6240\u6709\u5206\u985E","nav.parts":"\u96FB\u8996\u5167\u90E8","nav.range":"\u7522\u54C1\u7DDA","nav.process":"\u5408\u4F5C\u6D41\u7A0B","nav.company":"\u95DC\u65BC\u6211\u5011","nav.catalogue":"\u7522\u54C1\u578B\u9304","nav.quote":"\u7D22\u53D6\u5831\u50F9","hero.h":"\u639B\u4E0A\u60A8\u54C1\u724C\u7684\u200B\u96FB\u5B50\u7522\u54C1","hero.p":"\u96FB\u8996\u3001\u5E73\u677F\u3001\u7A7F\u6234\u88DD\u7F6E\u3001\u97F3\u97FF\u8207\u5BB6\u96FB\u3002\u6211\u5011\u627E\u5DE5\u5EE0\u3001\u628A\u95DC\u54C1\u8CEA\uFF0C\u518D\u9001\u5230\u60A8\u7684\u5009\u5EAB\u3002","show.label":"\u7522\u54C1\u7CBE\u9078","show.pause":"\u66AB\u505C\u8F2A\u64AD","show.play":"\u64AD\u653E\u8F2A\u64AD","show.0":"82 \u540B 4K \u96FB\u8996\uFF0C\u5167\u5EFA Netflix \u548C YouTube","show.1":"10.1 \u540B Android \u5E73\u677F\uFF0C\u9ED1\u767D\u5169\u8272","show.2":"\u667A\u6167\u624B\u9336\uFF1A\u4F86\u96FB\u3001\u7761\u7720\u3001\u5FC3\u7387","show.3":"\u8072\u9738\u642D\u914D\u7121\u7DDA\u91CD\u4F4E\u97F3","show.4":"\u7A7A\u6C23\u6E05\u6DE8\u6A5F\uFF0C\u6BCF\u5C0F\u6642 140 m\xB3","hero.label":"\u8F38\u5165\u54C1\u724C\u540D\u7A31\uFF0C\u76F4\u63A5\u770B\u5728\u7522\u54C1\u4E0A","hero.ph":"\u60A8\u7684\u54C1\u724C","hero.browse":"\u700F\u89BD {n} \u6B3E\u7522\u54C1","hero.hint":"\u5F80\u4E0B\u6372\u52D5\uFF0C\u62C6\u958B\u9019\u53F0\u96FB\u8996","parts.h":"\u4E00\u53F0\u96FB\u8996\u88E1\u6709\u4EC0\u9EBC","parts.p":"\u6BCF\u500B\u90E8\u5206\u90FD\u80FD\u4F9D\u60A8\u7684\u50F9\u683C\u8207\u5E02\u5834\u6311\u9078\u3002","parts.0.h":"\u9762\u677F","parts.0.p":"18.5 \u5230 82 \u540B\u5171 14 \u7A2E\u5C3A\u5BF8\uFF0CHD\u3001Full HD \u6216 4K UHD\u3002","parts.1.h":"\u80CC\u5149","parts.1.p":"\u5168\u7CFB\u5217\u63A1\u7528 LED \u80CC\u5149\uFF0C\u6A19\u793A\u58FD\u547D 30,000 \u5C0F\u6642\u3002","parts.2.h":"\u7CFB\u7D71","parts.2.p":"Android TV\u3001\u5167\u5EFA Netflix \u8207 YouTube \u7684 VIDAA\uFF0C\u6216\u4E0D\u542B\u667A\u6167\u7CFB\u7D71\u7684\u4E00\u822C\u96FB\u8996\u3002","parts.3.h":"\u8ABF\u8AE7\u5668\u8207\u9023\u63A5\u57E0","parts.3.p":"\u652F\u63F4 DVB-T2\u3001C\u3001S2 \u8207 CI+ \u63D2\u69FD\uFF0C\u53E6\u6709 HDMI \u8207 USB\u3002\u90E8\u5206\u6A5F\u578B\u9644 DVD \u64AD\u653E\u5668\u6216 12 V \u4F9B\u96FB\u3002","parts.4.h":"\u8072\u97F3","parts.4.p":"\u5169\u9846\u5168\u97F3\u57DF\u5587\u53ED\uFF0C\u6BCF\u9846\u6700\u9AD8 8 W\u3002","parts.5.h":"\u5916\u6846\u8207\u5546\u6A19","parts.5.p":"\u60A8\u7684\u5546\u6A19\u5C31\u5728\u9019\u88E1\u3002\u87A2\u5E55\u9078\u55AE\u63D0\u4F9B\u4E03\u7A2E\u8A9E\u8A00\u3002","sizes.h":"14 \u7A2E\u96FB\u8996\u5C3A\u5BF8\uFF0C18.5 \u5230 82 \u540B","sizes.p":"{n} \u6B3E\u96FB\u8996\u53EF\u4F5C\u70BA\u8D77\u9EDE\uFF0C43 \u540B\u8D77\u6709 4K UHD\u3002","sizes.a":"\u67E5\u770B\u5168\u90E8 {n} \u6B3E\u96FB\u8996","sizes.as":"\u53EF\u9078","range.0.h":"\u5E73\u677F\u96FB\u8166","range.0.p":"7 \u540B\u8207 10.1 \u540B Android \u5E73\u677F\uFF0C\u652F\u63F4 Wi-Fi\uFF0C\u90E8\u5206\u6A5F\u578B\u53EF\u63D2 3G \u6216 4G SIM \u5361\u3002","range.0.a":"\u67E5\u770B {n} \u6B3E\u5E73\u677F","range.1.h":"\u667A\u6167\u624B\u9336\u8207\u624B\u74B0","range.1.p":"\u5FC3\u7387\u3001\u7761\u7720\u8207\u6B65\u6578\u8FFD\u8E64\uFF0C\u4F86\u96FB\u548C\u8A0A\u606F\u76F4\u63A5\u5728\u624B\u8155\u4E0A\u63D0\u9192\u3002","range.1.a":"\u67E5\u770B {n} \u6B3E\u7A7F\u6234\u88DD\u7F6E","range.2.h":"\u8072\u9738\u8207\u5587\u53ED","range.2.p":"\u6709 HDMI ARC \u6216\u642D\u914D\u7121\u7DDA\u91CD\u4F4E\u97F3\u7684\u8072\u9738\uFF0C\u4E5F\u6709\u53EF\u5169\u9846\u914D\u5C0D\u6210\u7ACB\u9AD4\u8072\u7684\u5C0F\u578B\u85CD\u7259\u5587\u53ED\u3002","range.2.a":"\u67E5\u770B {n} \u6B3E\u97F3\u97FF","range.3.h":"\u5BB6\u7528\u96FB\u5668","range.3.p":"\u6383\u5730\u6A5F\u5668\u4EBA\u3001HEPA \u6FFE\u7DB2\u7A7A\u6C23\u6E05\u6DE8\u6A5F\u3001\u81EA\u52D5\u611F\u61C9\u5783\u573E\u6876\uFF0C\u4EE5\u53CA\u96D9\u5200\u8ABF\u7406\u6A5F\u3002","range.3.a":"\u67E5\u770B {n} \u6B3E\u5BB6\u96FB","proc.h":"\u8A02\u55AE\u600E\u9EBC\u9032\u884C","proc.0.h":"\u7522\u54C1\u63A1\u8CFC","proc.0.p":"\u544A\u8A34\u6211\u5011\u60A8\u8981\u4EC0\u9EBC\u3001\u76EE\u6A19\u50F9\u662F\u591A\u5C11\u3002\u6211\u5011\u6709\u4E8C\u5341\u591A\u5E74\u7684\u5DE5\u5EE0\u4EBA\u8108\uFF0C\u5E6B\u60A8\u627E\u5230\u3002","proc.1.h":"OEM \u8207 ODM","proc.1.p":"\u53EF\u5728\u73FE\u6709\u6A5F\u578B\u4E0A\u639B\u60A8\u7684\u54C1\u724C\uFF0C\u4E5F\u53EF\u4F9D\u60A8\u7684\u898F\u683C\u751F\u7522\u3002","proc.2.h":"\u5BA2\u88FD\u5305\u88DD","proc.2.p":"\u7F8E\u7DE8\u5718\u968A\u8CA0\u8CAC\u5F69\u76D2\u3001\u5916\u7BB1\u3001\u8AAA\u660E\u66F8\u8207\u4FDD\u56FA\u5361\u8A2D\u8A08\uFF0C\u4E26\u4F9D\u60A8\u7684\u5E02\u5834\u7FFB\u8B6F\u8AAA\u660E\u66F8\u3002","proc.3.h":"\u751F\u7522\u8FFD\u8E64","proc.3.p":"\u5F9E\u9032\u6599\u6AA2\u9A57\u4E00\u8DEF\u8DDF\u5230\u6210\u54C1\uFF0C\u554F\u984C\u5728\u51FA\u8CA8\u524D\u5C31\u6703\u88AB\u767C\u73FE\u3002","proc.4.h":"\u54C1\u8CEA\u7BA1\u63A7","proc.4.p":"\u53EF\u5B89\u6392 VDE\u3001SGS \u7B49\u8A8D\u8B49\u6A5F\u69CB\u9A57\u8CA8\uFF0C\u6211\u5011\u8207\u9019\u4E9B\u6A5F\u69CB\u5408\u4F5C\u5DF2\u6709\u6578\u5341\u5E74\u3002","proc.5.h":"\u7269\u6D41\u5B89\u6392","proc.5.p":"\u7269\u6D41\u5718\u968A\u5B89\u6392\u904B\u9001\uFF0C\u9014\u4E2D\u6709\u7A81\u767C\u72C0\u6CC1\u4E5F\u7531\u6211\u5011\u8655\u7406\u3002","co.h":"2002 \u5E74\u8D77\u505A\u96FB\u5B50\u8CBF\u6613","co.p1":"Jaynics \u6700\u65E9\u662F\u4E00\u5BB6\u5FB7\u570B\u5BA2\u6236\u7684\u63A1\u8CFC\u4E2D\u5FC3\u3002\u4E8C\u5341\u591A\u5E74\u4F86\u5DE5\u4F5C\u6C92\u6709\u8B8A\uFF1A\u627E\u5C0D\u5DE5\u5EE0\u3001\u8AC7\u597D\u50F9\u683C\uFF0C\u4E00\u8DEF\u8DDF\u5230\u51FA\u8CA8\u3002","co.p2":"\u6642\u5340\u3001\u8A9E\u8A00\u548C\u505A\u4E8B\u65B9\u5F0F\u90FD\u4E0D\u540C\u6642\uFF0C\u5411\u4E2D\u570B\u63A1\u8CFC\u4E26\u4E0D\u5BB9\u6613\u3002\u6211\u5011\u548C\u5DE5\u5EE0\u5728\u540C\u4E00\u500B\u6642\u5340\uFF0C\u60A8\u7684\u554F\u984C\u80FD\u5728\u5DE5\u5EE0\u4E0A\u73ED\u6642\u9593\u5C31\u554F\u6E05\u695A\u3002","co.you":"\u60A8\u7684\u6642\u9593","co.we":"\u6211\u5011\u7684\u6642\u9593\uFF08\u65B0\u5317\u5E02\uFF09","cat.h":"\u7522\u54C1\u76EE\u9304","cat.search":"\u641C\u5C0B\u5C3A\u5BF8\u3001\u540D\u7A31\u6216\u578B\u865F","cat.all":"\u5168\u90E8","cat.vidaa":"VIDAA \u96FB\u8996","cat.android":"Android \u96FB\u8996","cat.led":"LED \u96FB\u8996","cat.tablet":"\u5E73\u677F","cat.watch":"\u667A\u6167\u624B\u9336","cat.band":"\u904B\u52D5\u624B\u74B0","cat.speaker":"\u97F3\u97FF","cat.home":"\u5BB6\u96FB","cat.tv":"\u6240\u6709\u96FB\u8996","cat.wear":"\u7A7F\u6234\u88DD\u7F6E","cat.count":"{n} \u6B3E\u7522\u54C1","cat.count1":"1 \u6B3E\u7522\u54C1","cat.more":"\u986F\u793A\u5168\u90E8 {n} \u6B3E","cat.add":"\u52A0\u5165\u8A62\u50F9","cat.added":"\u5DF2\u52A0\u5165","cat.none":"\u627E\u4E0D\u5230\u300C{q}\u300D\u3002\u53EF\u4EE5\u8A66\u8A66\u5C3A\u5BF8\uFF0C\u4F8B\u5982 55\uFF0C\u6216\u76F4\u63A5\u8ACB\u6211\u5011\u5E6B\u60A8\u627E\u3002","cat.ask":"\u8ACB\u6211\u5011\u5E6B\u60A8\u627E","cat.open":"\u898F\u683C","q.h":"\u7D22\u53D6\u5831\u50F9","q.p":"\u7CFB\u7D71\u6703\u5E6B\u60A8\u5BEB\u597D\u4E00\u5C01\u7D66\u696D\u52D9\u5718\u968A\u7684\u4FE1\uFF0C\u5BC4\u51FA\u524D\u53EF\u4EE5\u518D\u78BA\u8A8D\u3002","q.name":"\u60A8\u7684\u59D3\u540D","q.company":"\u54C1\u724C\u6216\u516C\u53F8","q.mail":"\u96FB\u5B50\u90F5\u4EF6","q.country":"\u570B\u5BB6","q.qty":"\u6578\u91CF","q.qtyph":"\u4F8B\u5982 500 \u53F0","q.items":"\u7522\u54C1","q.noitems":"\u9084\u6C92\u6709\u9078\u64C7\u3002\u53EF\u5F9E\u578B\u9304\u52A0\u5165\uFF0C\u6216\u5728\u4E0B\u65B9\u63CF\u8FF0\u9700\u6C42\u3002","q.remove":"\u79FB\u9664 {x}","q.cust":"\u54EA\u4E9B\u5730\u65B9\u8981\u653E\u60A8\u7684\u54C1\u724C\uFF1F","q.c0":"\u7522\u54C1\u5546\u6A19","q.c1":"\u5305\u88DD","q.c2":"\u8AAA\u660E\u66F8\u8207\u7FFB\u8B6F","q.msg":"\u5176\u4ED6\u9700\u6C42","q.msgph":"\u76EE\u6A19\u50F9\u3001\u8A8D\u8B49\u3001\u4EA4\u671F","q.send":"\u7528\u96FB\u5B50\u90F5\u4EF6\u958B\u555F","q.copy":"\u8907\u88FD\u6587\u5B57","q.sent":"\u90F5\u4EF6\u7A0B\u5F0F\u61C9\u8A72\u5DF2\u7D93\u958B\u555F\u3002\u5982\u679C\u6C92\u6709\uFF0C\u8ACB\u8907\u88FD\u6587\u5B57\u4E26\u5BC4\u5230 sales@jaynics.com\u3002","q.copied":"\u5DF2\u8907\u88FD\uFF0C\u8ACB\u8CBC\u5230\u90F5\u4EF6\u4E26\u5BC4\u5230 sales@jaynics.com\u3002","q.nocopy":"\u6B64\u700F\u89BD\u5668\u7121\u6CD5\u8907\u88FD\uFF0C\u8ACB\u76F4\u63A5\u4F86\u4FE1 sales@jaynics.com\u3002","q.err":"\u8ACB\u586B\u5BEB\u59D3\u540D\u8207\u96FB\u5B50\u90F5\u4EF6\uFF0C\u6211\u5011\u624D\u80FD\u56DE\u8986\u60A8\u3002","ft.phone":"\u96FB\u8A71","ft.mail":"\u96FB\u5B50\u90F5\u4EF6","ft.addr":"\u5730\u5740","ft.terms":"\u4F7F\u7528\u689D\u6B3E","ft.disc":"\u514D\u8CAC\u8072\u660E","spec.note":"\u8A73\u7D30\u898F\u683C\u4EE5\u82F1\u6587\u63D0\u4F9B\u3002","nav.places":"\u60C5\u5883","place.label":"\u7522\u54C1\u60C5\u5883\u5716","place.see":"\u7528 3D \u770B\u770B","place.92":"\u92C5\u5408\u91D1\u9336\u6BBC\uFF0CIP67 \u9632\u8B77","place.108":"82 \u540B 4K UHD","place.94":"\u53EA\u6709 15 \u516C\u514B","place.132":"\u56DB\u7A2E\u984F\u8272\uFF0C\u5169\u9846\u5C31\u662F\u7ACB\u9AD4\u8072","place.93":"\u6B65\u6578\u3001\u7761\u7720\u3001\u5FC3\u7387\u3001\u9AD4\u6EAB","place.84":"LED \u706B\u7130\u85CD\u7259\u5587\u53ED","place.98":"\u6BCF\u5C0F\u6642\u6DE8\u5316 140 m\xB3 \u7A7A\u6C23","place.133":"10.1 \u540B\uFF0C485 \u516C\u514B","place.89":"\u4E0D\u93FD\u92FC\u9336\u5E36\uFF0C\u5FC3\u7387\u611F\u6E2C","place.83":"\u5207\u788E\u3001\u652A\u62CC\u3001\u6253\u6210\u6CE5","place.104":"40 \u74E6\uFF0C\u91CD\u4F4E\u97F3\u4E0D\u7528\u63A5\u7DDA","place.85":"\u6700\u9577\u6383\u5169\u5C0F\u6642\uFF0C\u6383\u5B8C\u81EA\u5DF1\u56DE\u5BB6","one.tablet":"Android \u5E73\u677F","pp.back":"\u6240\u6709\u7522\u54C1","pp.drag":"\u62D6\u66F3\u5373\u53EF\u65CB\u8F49","pp.view":"{x} \u7684 3D \u6A21\u578B\uFF0C\u53EF\u7528\u65B9\u5411\u9375\u65CB\u8F49\u3002","pp.brand":"\u653E\u4E0A\u60A8\u7684\u54C1\u724C","pp.in":"\u653E\u5927","pp.out":"\u7E2E\u5C0F","pp.full":"\u5168\u87A2\u5E55\u6AA2\u8996","pp.exit":"\u96E2\u958B\u5168\u87A2\u5E55","pp.save":"\u6536\u85CF","pp.saved":"\u5DF2\u6536\u85CF","pp.cmp":"\u6BD4\u8F03","pp.cmpd":"\u5DF2\u52A0\u5165\u6BD4\u8F03","pp.copy":"\u8907\u88FD\u9023\u7D50","pp.copied":"\u5DF2\u8907\u88FD\u9023\u7D50","pp.print":"\u5217\u5370\u898F\u683C\u8868","pp.also":"\u540C\u7CFB\u5217\u7522\u54C1","pp.seen":"\u6700\u8FD1\u770B\u904E","pp.prev":"\u4E0A\u4E00\u9801","pp.next":"\u4E0B\u4E00\u9801","pp.colour":"\u984F\u8272","act.power":"\u958B\u6A5F|\u95DC\u6A5F","act.flame":"\u9EDE\u4EAE\u706B\u7130|\u7184\u6EC5\u706B\u7130","act.lid":"\u6253\u958B\u84CB\u5B50|\u95DC\u4E0A\u84CB\u5B50","act.air":"\u555F\u52D5\u98A8\u6247|\u505C\u6B62\u98A8\u6247","act.clean":"\u958B\u59CB\u6E05\u6383|\u505C\u6B62\u6E05\u6383","act.blend":"\u958B\u59CB\u652A\u62CC|\u505C\u6B62","cmp.h":"\u7522\u54C1\u6BD4\u8F03","cmp.go":"\u6BD4\u8F03 {n} \u6B3E","cmp.one":"\u518D\u9078\u4E00\u6B3E\u5C31\u80FD\u6BD4\u8F03","cmp.clear":"\u6E05\u9664\u6BD4\u8F03","cmp.diff":"\u53EA\u770B\u4E0D\u540C\u4E4B\u8655","cmp.yes":"\u6709","cmp.no":"\u7121","cat.saved":"\u6536\u85CF","cat.nosaved":"\u9084\u6C92\u6709\u6536\u85CF\u3002\u9EDE\u7522\u54C1\u4E0A\u7684\u611B\u5FC3\uFF0C\u5C31\u6703\u7559\u5728\u9019\u88E1\u3002","sort.label":"\u6392\u5E8F","sort.0":"\u9810\u8A2D","sort.1":"\u5C3A\u5BF8\u7531\u5C0F\u5230\u5927","sort.2":"\u5C3A\u5BF8\u7531\u5927\u5230\u5C0F","sort.3":"\u540D\u7A31","faq.h":"\u5E38\u898B\u554F\u984C","faq.0.q":"\u7522\u54C1\u53EF\u4EE5\u639B\u6211\u5011\u81EA\u5DF1\u7684\u54C1\u724C\u55CE\uFF1F","faq.0.a":"\u53EF\u4EE5\uFF0C\u9019\u6B63\u662F\u6211\u5011\u7684\u5DE5\u4F5C\u3002\u60A8\u53EF\u4EE5\u5728\u73FE\u6709\u6A5F\u578B\u4E0A\u639B\u81EA\u5DF1\u7684\u54C1\u724C\uFF0C\u4E5F\u53EF\u4EE5\u7167\u60A8\u7684\u898F\u683C\u958B\u767C\u3002\u5728\u4EFB\u4F55\u7522\u54C1\u9801\u8F38\u5165\u540D\u7A31\uFF0C\u5C31\u80FD\u770B\u5230\u6A23\u5B50\u3002","faq.1.q":"\u5305\u88DD\u548C\u8AAA\u660E\u66F8\u7531\u8AB0\u8655\u7406\uFF1F","faq.1.a":"\u7531\u6211\u5011\u7684\u7F8E\u7DE8\u5718\u968A\u8CA0\u8CAC\uFF1A\u5F69\u76D2\u3001\u5916\u7BB1\u3001\u8AAA\u660E\u66F8\u8207\u4FDD\u56FA\u5361\u90FD\u80FD\u8A2D\u8A08\uFF0C\u8AAA\u660E\u66F8\u4E5F\u6703\u7FFB\u8B6F\u6210\u7576\u5730\u8A9E\u8A00\u3002","faq.2.q":"\u54C1\u8CEA\u600E\u9EBC\u628A\u95DC\uFF1F","faq.2.a":"\u5F9E\u7B2C\u4E00\u6B21\u7269\u6599\u6AA2\u67E5\u5230\u6210\u54C1\uFF0C\u6211\u5011\u5168\u7A0B\u8DDF\u55AE\uFF0C\u4E5F\u80FD\u5B89\u6392 VDE\u3001SGS \u7B49\u8A8D\u8B49\u6A5F\u69CB\u9A57\u8CA8\u3002","faq.3.q":"\u96FB\u8996\u9078\u55AE\u6709\u54EA\u4E9B\u8A9E\u8A00\uFF1F","faq.3.a":"\u5FB7\u6587\u3001\u82F1\u6587\u3001\u6CD5\u6587\u3001\u7FA9\u5927\u5229\u6587\u3001\u897F\u73ED\u7259\u6587\u3001\u8461\u8404\u7259\u6587\u8207\u8377\u862D\u6587\u3002","faq.4.q":"\u578B\u9304\u88E1\u6C92\u6709\u6211\u8981\u7684\u7522\u54C1\u600E\u9EBC\u8FA6\uFF1F","faq.4.a":"\u544A\u8A34\u6211\u5011\u60A8\u8981\u4EC0\u9EBC\u3001\u76EE\u6A19\u50F9\u591A\u5C11\uFF0C\u5E6B\u60A8\u627E\u5230\u5C31\u662F\u6211\u5011\u7684\u5DE5\u4F5C\u3002","faq.5.q":"\u600E\u9EBC\u53D6\u5F97\u5831\u50F9\uFF1F","faq.5.a":"\u628A\u559C\u6B61\u7684\u7522\u54C1\u52A0\u5165\u8A62\u50F9\u55AE\uFF0C\u586B\u597D\u4E0B\u65B9\u7C21\u77ED\u7684\u8868\u55AE\uFF0C\u5BC4\u7D66\u6211\u5011\u7684\u696D\u52D9\u5718\u968A\u5373\u53EF\u3002","help.h":"\u806F\u7D61\u6211\u5011","help.p":"\u6B61\u8FCE\u4F86\u4FE1\u6216\u4F86\u96FB\u3002\u6211\u5011\u5728\u53F0\u7063\u65B0\u5317\u5E02\u3002","help.top":"\u56DE\u5230\u6700\u4E0A\u9762","cat.tvs":"\u96FB\u8996","pdf.a":"\u4E0B\u8F09\u578B\u9304\uFF08PDF\uFF09","plan.h":"\u6578\u91CF\u8207\u4EA4\u671F","plan.p":"\u9078\u7522\u54C1\u3001\u62C9\u6578\u91CF\uFF0C\u5C31\u80FD\u770B\u5230\u5F9E\u8A2D\u8A08\u7A3F\u5230\u8CA8\u9032\u5009\u5EAB\u8981\u591A\u4E45\u3002","plan.kind":"\u7522\u54C1","plan.units":"\u53F0","plan.min":"\u6700\u4F4E\u8A02\u8CFC\u91CF\uFF1A{n} \u53F0","plan.low":"\u4F4E\u65BC\u6700\u4F4E\u8A02\u8CFC\u91CF {n} \u53F0\uFF0C\u4ECD\u6B61\u8FCE\u4F86\u4FE1\u8A0E\u8AD6\u3002","plan.art":"\u8A2D\u8A08\u7A3F","plan.make":"\u751F\u7522","plan.check":"\u6AA2\u9A57","plan.ship":"\u6D77\u904B","plan.w":"{n} \u9031","plan.w1":"1 \u9031","plan.when":"\u7D04 {d} \u9032\u60A8\u7684\u5009\u5EAB","plan.weeks":"\u81EA\u6A23\u54C1\u78BA\u8A8D\u8D77 {n} \u9031","plan.use":"\u653E\u9032\u6211\u7684\u8A62\u50F9","plan.used":"\u6578\u91CF\u5DF2\u653E\u9032\u8A62\u50F9","plan.note":"\u6578\u5B57\u70BA\u7BC4\u4F8B\uFF0C\u5BE6\u969B\u6700\u4F4E\u8A02\u8CFC\u91CF\u8207\u4EA4\u671F\u4EE5\u5831\u50F9\u55AE\u70BA\u6E96\u3002","pp.moq":"{n} \u53F0\u8D77\u8A02\uFF0C\u7D04 {w} \u9031\u5230\u8CA8\uFF08\u7BC4\u4F8B\u6578\u5B57\uFF09","pa.h":"\u5404\u5E02\u5834\u9700\u8981\u7684\u8A8D\u8B49","pa.p":"\u7522\u54C1\u9700\u8981\u54EA\u4E9B\u6A19\u7AE0\u548C\u5831\u544A\uFF0C\u8981\u770B\u5728\u54EA\u88E1\u92B7\u552E\u3002\u5148\u9078\u60A8\u7684\u5E02\u5834\u3002","pa.mk":"\u5E02\u5834","mk.eu":"\u6B50\u76DF","mk.uk":"\u82F1\u570B","mk.us":"\u7F8E\u570B","mk.tw":"\u53F0\u7063","pa.ce":"\u96FB\u6C23\u5B89\u5168\u3001\u96FB\u78C1\u5E72\u64FE\u8207\u7121\u7DDA\u96FB\u898F\u7BC4\u3002","pa.rohs":"\u9650\u5236\u925B\u7B49\u6709\u5BB3\u7269\u8CEA\u542B\u91CF\u3002","pa.label":"\u6B50\u76DF\u80FD\u6E90\u6A19\u7C64\uFF0C\u96FB\u8996\u5FC5\u5099\u3002","pa.weee":"\u5EE2\u68C4\u96FB\u5B50\u7522\u54C1\u7684\u56DE\u6536\u8207\u8655\u7406\u3002","pa.ukca":"\u82F1\u570B\u7684\u5B89\u5168\u8207\u7121\u7DDA\u96FB\u6A19\u7AE0\u3002","pa.ukrohs":"\u9650\u5236\u925B\u7B49\u6709\u5BB3\u7269\u8CEA\u542B\u91CF\u3002","pa.uklabel":"\u82F1\u570B\u80FD\u6E90\u6A19\u7C64\uFF0C\u96FB\u8996\u5FC5\u5099\u3002","pa.fcc":"\u7121\u7DDA\u96FB\u8207\u96FB\u78C1\u5E72\u64FE\u9650\u5236\u3002","pa.ul":"\u591A\u6578\u7F8E\u570B\u901A\u8DEF\u8981\u6C42\u7684\u5B89\u5168\u8A8D\u8B49\u3002","pa.guide":"\u9EC3\u8272\u80FD\u6E90\u6A19\u7C64\uFF0C\u96FB\u8996\u5FC5\u5099\u3002","pa.bsmi":"\u96FB\u5668\u5546\u54C1\u7684\u5B89\u898F\u8207\u96FB\u78C1\u76F8\u5BB9\u6AA2\u9A57\u3002","pa.ncc":"\u542B Wi-Fi \u6216\u85CD\u7259\u7684\u7522\u54C1\u5BE9\u9A57\u3002","pa.ask":"\u7D22\u53D6\u9019\u4E9B\u6587\u4EF6","pa.used":"\u5DF2\u52A0\u9032\u60A8\u7684\u7559\u8A00","pa.line":"\u8ACB\u63D0\u4F9B\u4EE5\u4E0B\u6587\u4EF6\uFF1A{x}","re.h":"\u5BA2\u6236\u600E\u9EBC\u8AAA","re.tag":"\u7BC4\u4F8B","re.0":"\u9019\u88E1\u653E\u5BA2\u6236\u5C0D\u7B2C\u4E00\u7B46\u8A02\u55AE\u7684\u771F\u5BE6\u611F\u60F3\u3002","re.1":"\u9019\u88E1\u653E\u5BA2\u6236\u5C0D\u5305\u88DD\u548C\u8AAA\u660E\u66F8\u7684\u771F\u5BE6\u611F\u60F3\u3002","re.2":"\u9019\u88E1\u653E\u5BA2\u6236\u70BA\u4EC0\u9EBC\u518D\u6B21\u4E0B\u55AE\u7684\u771F\u5BE6\u611F\u60F3\u3002","re.by":"\u59D3\u540D\u3001\u516C\u53F8\u3001\u570B\u5BB6","ch.h":"\u554F\u554F\u6211\u5011","ch.auto":"\u81EA\u52D5\u56DE\u8986","ch.hi":"\u60A8\u597D\uFF01\u8ACB\u9EDE\u9078\u554F\u984C\uFF0C\u6216\u76F4\u63A5\u8F38\u5165\u3002","ch.ph":"\u8F38\u5165\u554F\u984C","ch.send":"\u9001\u51FA","ch.wait":"\u8F38\u5165\u4E2D","ch.q.brand":"\u53EF\u4EE5\u639B\u6211\u5011\u7684\u54C1\u724C\u55CE\uFF1F","ch.q.time":"\u6700\u4F4E\u8A02\u8CFC\u91CF\u548C\u4EA4\u671F\uFF1F","ch.q.sample":"\u53EF\u4EE5\u5148\u770B\u6A23\u54C1\u55CE\uFF1F","ch.q.price":"\u600E\u9EBC\u53D6\u5F97\u5831\u50F9\uFF1F","ch.time":"\u4F9D\u7522\u54C1\u548C\u6578\u91CF\u800C\u5B9A\uFF0C\u7528\u4EA4\u671F\u8A66\u7B97\u5C31\u80FD\u770B\u5230\u3002","ch.sample":"\u53EF\u4EE5\u3002\u6253\u958B\u4EFB\u4E00\u7522\u54C1\uFF0C\u6309\u300C\u7D22\u53D6\u6A23\u54C1\u300D\u5373\u53EF\u3002","ch.cert":"\u8981\u770B\u92B7\u552E\u5730\u5340\u3002\u9078\u64C7\u5E02\u5834\u5C31\u80FD\u770B\u5230\u9700\u8981\u54EA\u4E9B\u6587\u4EF6\u3002","ch.none":"\u9019\u984C\u6211\u6C92\u6709\u73FE\u6210\u7B54\u6848\uFF0C\u8ACB\u76F4\u63A5\u8A62\u554F\u696D\u52D9\u5718\u968A\u3002","ch.go#plan":"\u958B\u555F\u4EA4\u671F\u8A66\u7B97","ch.go#catalogue":"\u958B\u555F\u578B\u9304","ch.go#papers":"\u67E5\u770B\u6587\u4EF6","ch.go#quote":"\u958B\u555F\u8A62\u50F9\u8868","nw.h":"\u65B0\u7522\u54C1\u96FB\u5B50\u5831","nw.ph":"\u60A8\u7684\u96FB\u5B50\u90F5\u4EF6","nw.go":"\u8A02\u95B1","nw.ok":"\u8B1D\u8B1D\u60A8\u3002\uFF08\u9810\u89BD\u7248\uFF0C\u672A\u5BE6\u969B\u9001\u51FA\u3002\uFF09","nw.err":"\u8ACB\u78BA\u8A8D\u96FB\u5B50\u90F5\u4EF6\u5730\u5740\u3002","sa.a":"\u7D22\u53D6\u6A23\u54C1","sa.h":"\u7D22\u53D6\u6A23\u54C1","sa.p":"\u544A\u8A34\u6211\u5011\u5BC4\u5230\u54EA\u88E1\uFF0C\u6211\u5011\u6703\u56DE\u8986\u8CBB\u7528\u8207\u6642\u9593\u3002","sa.addr":"\u5BC4\u9001\u5730\u5740","sa.logo":"\u5370\u4E0A\u6211\u5011\u7684\u5546\u6A19","sa.go":"\u9001\u51FA\u7533\u8ACB","sa.err":"\u8ACB\u586B\u5BEB\u59D3\u540D\u3001\u96FB\u5B50\u90F5\u4EF6\u8207\u5730\u5740\u3002","sa.ok":"\u8B1D\u8B1D\u60A8\u3002","sa.okp":"\u9019\u662F\u9810\u89BD\u7248\uFF0C\u672A\u5BE6\u969B\u9001\u51FA\u3002","ro.a":"\u653E\u9032\u60A8\u7684\u7A7A\u9593","ro.hint":"\u62D6\u66F3\u79FB\u52D5\uFF0C\u96D9\u6307\u6216\u6EFE\u8F2A\u7E2E\u653E\u3002","ro.wait":"\u700F\u89BD\u5668\u53EF\u80FD\u6703\u8A62\u554F\u76F8\u6A5F\u6B0A\u9650\uFF0C\u756B\u9762\u53EA\u7559\u5728\u60A8\u7684\u88DD\u7F6E\u4E0A\u3002","ro.no":"\u6C92\u6709\u76F8\u6A5F\u756B\u9762\uFF0C\u53EF\u4EE5\u6539\u7528\u4E00\u5F35\u623F\u9593\u7167\u7247\u3002","ro.bad":"\u7121\u6CD5\u958B\u555F\u9019\u500B\u6A94\u6848\uFF0C\u8ACB\u6539\u7528 JPG \u6216 PNG \u7167\u7247\u3002","ro.photo":"\u4F7F\u7528\u7167\u7247","ro.cam":"\u958B\u555F\u76F8\u6A5F","ro.shot":"\u5132\u5B58\u756B\u9762","ro.saved":"\u5DF2\u5132\u5B58\u756B\u9762","ro.l":"\u5411\u5DE6\u8F49","ro.r":"\u5411\u53F3\u8F49"},de:{title:"Jaynics: Elektronik unter Ihrer Marke",desc:"Jaynics liefert Fernseher, Tablets, Wearables, Audio und Haushaltsger\xE4te unter Ihrer Marke. OEM und ODM aus Taiwan seit 2002.",skip:"Zu den Produkten springen",menu:"Men\xFC",close:"Schlie\xDFen","nav.products":"Produkte","nav.sizes":"TV-Gr\xF6\xDFen","range.h":"Mehr als Fernseher","ft.order":"Bestellen","nav.allcat":"Alle Kategorien","nav.parts":"Im Inneren eines Fernsehers","nav.range":"Sortiment","nav.process":"Ablauf","nav.company":"Unternehmen","nav.catalogue":"Katalog","nav.quote":"Angebot anfragen","hero.h":"Elektronik f\xFCr Ihre Marke","hero.p":"Fernseher, Tablets, Wearables, Audio und Haushaltsger\xE4te. Wir finden die Fabrik, pr\xFCfen die Qualit\xE4t und liefern in Ihr Lager.","show.label":"Produkt-Highlights","show.pause":"Laufendes Banner anhalten","show.play":"Laufendes Banner starten","show.0":"82-Zoll-4K-Fernseher mit Netflix und YouTube","show.1":"10,1-Zoll-Android-Tablet in Schwarz oder Wei\xDF","show.2":"Smartwatch mit Anrufen, Schlaf und Puls","show.3":"Soundbar mit kabellosem Subwoofer","show.4":"Luftreiniger f\xFCr 140 m\xB3 pro Stunde","hero.label":"Marke eingeben und auf den Produkten sehen","hero.ph":"Ihre Marke","hero.browse":"{n} Produkte ansehen","hero.hint":"Scrollen, um den Fernseher zu zerlegen","parts.h":"Was in einem Fernseher steckt","parts.p":"Sie w\xE4hlen jedes Teil passend zu Preis und Markt.","parts.0.h":"Panel","parts.0.p":"14 Gr\xF6\xDFen von 18,5 bis 82 Zoll, in HD, Full HD oder 4K UHD.","parts.1.h":"Hintergrundbeleuchtung","parts.1.p":"LED bei allen Modellen, ausgelegt auf 30.000 Stunden.","parts.2.h":"System","parts.2.p":"Android TV, VIDAA mit Netflix und YouTube oder ein einfacher Fernseher ohne Smart-System.","parts.3.h":"Tuner und Anschl\xFCsse","parts.3.p":"DVB-T2, C und S2 mit CI+-Schacht, dazu HDMI und USB. Einige Modelle mit DVD-Player oder 12-V-Betrieb.","parts.4.h":"Ton","parts.4.p":"Zwei Breitbandlautsprecher mit bis zu je 8 W.","parts.5.h":"Rahmen und Logo","parts.5.p":"Hier sitzt Ihr Logo. Das Bildschirmmen\xFC gibt es in sieben Sprachen.","sizes.h":"14 TV-Gr\xF6\xDFen, 18,5 bis 82 Zoll","sizes.p":"{n} Fernseher als Ausgangspunkt. 4K UHD gibt es ab 43 Zoll.","sizes.a":"Alle {n} Fernseher ansehen","sizes.as":"Erh\xE4ltlich als","range.0.h":"Tablets","range.0.p":"Android-Tablets mit 7 und 10,1 Zoll und WLAN, teils mit 3G- oder 4G-SIM-Schacht.","range.0.a":"{n} Tablets ansehen","range.1.h":"Uhren und Tracker","range.1.p":"Puls, Schlaf und Schritte, dazu Anrufe und Nachrichten direkt am Handgelenk.","range.1.a":"{n} Wearables ansehen","range.2.h":"Soundbars und Lautsprecher","range.2.p":"Soundbars mit HDMI ARC oder kabellosem Subwoofer und kleine Bluetooth-Lautsprecher, die sich zum Stereopaar koppeln lassen.","range.2.a":"{n} Audioprodukte ansehen","range.3.h":"Haushaltsger\xE4te","range.3.p":"Saugroboter, Luftreiniger mit HEPA-Filter, Abfalleimer mit Sensor und ein Mixer mit Doppelklinge.","range.3.a":"{n} Ger\xE4te ansehen","proc.h":"So l\xE4uft ein Auftrag ab","proc.0.h":"Beschaffung","proc.0.p":"Sagen Sie uns, was Sie brauchen und welchen Preis Sie erreichen m\xFCssen. Wir finden es, mit \xFCber 20 Jahren Fabrikkontakten.","proc.1.h":"OEM und ODM","proc.1.p":"Ihre Marke auf einem unserer Modelle oder ein Produkt nach Ihrer Spezifikation.","proc.2.h":"Ihre Verpackung","proc.2.p":"Unser Grafikteam gestaltet Geschenkbox, Karton, Anleitung und Garantiekarte und l\xE4sst die Anleitung f\xFCr Ihren Markt \xFCbersetzen.","proc.3.h":"Produktionsverfolgung","proc.3.p":"Wir begleiten Ihren Auftrag von der Wareneingangspr\xFCfung bis zum fertigen Produkt. So fallen Probleme vor dem Versand auf.","proc.4.h":"Qualit\xE4tskontrolle","proc.4.p":"Auf Wunsch organisieren wir Pr\xFCfungen durch akkreditierte Stellen wie VDE und SGS, mit denen wir seit Jahrzehnten arbeiten.","proc.5.h":"Versand","proc.5.p":"Unser Logistikteam organisiert die Lieferung und k\xFCmmert sich, wenn unterwegs etwas dazwischenkommt.","co.h":"Elektronikhandel seit 2002","co.p1":"Jaynics begann als Einkaufsb\xFCro f\xFCr einen deutschen Kunden. Die Aufgabe ist geblieben: die richtige Fabrik finden, den Preis verhandeln und den Auftrag bis zum Versand begleiten.","co.p2":"Einkaufen in China wird schwierig, wenn Zeitzone, Sprache und Arbeitsweise anders sind. Wir arbeiten in derselben Zeitzone wie die Fabriken und kl\xE4ren Ihre Fragen, solange dort jemand da ist.","co.you":"Ihre Uhrzeit","co.we":"Unsere Uhrzeit in Neu-Taipeh","cat.h":"Katalog","cat.search":"Gr\xF6\xDFe, Name oder Modell suchen","cat.all":"Alle","cat.vidaa":"VIDAA-TV","cat.android":"Android-TV","cat.led":"LED-TV","cat.tablet":"Tablets","cat.watch":"Smartwatches","cat.band":"Fitnesstracker","cat.speaker":"Audio","cat.home":"Haushalt","cat.tv":"Alle Fernseher","cat.wear":"Wearables","cat.count":"{n} Produkte","cat.count1":"1 Produkt","cat.more":"Alle {n} anzeigen","cat.add":"Zur Anfrage","cat.added":"Hinzugef\xFCgt","cat.none":"Keine Treffer f\xFCr \u201E{q}\u201C. Versuchen Sie eine Gr\xF6\xDFe wie 55 oder lassen Sie uns danach suchen.","cat.ask":"Suche beauftragen","cat.open":"Technische Daten","q.h":"Angebot anfragen","q.p":"Hier entsteht eine E-Mail an unser Verkaufsteam. Sie k\xF6nnen sie vor dem Senden pr\xFCfen.","q.name":"Ihr Name","q.company":"Marke oder Firma","q.mail":"E-Mail","q.country":"Land","q.qty":"Menge","q.qtyph":"z. B. 500 St\xFCck","q.items":"Produkte","q.noitems":"Noch keine. F\xFCgen Sie welche aus dem Katalog hinzu oder beschreiben Sie unten Ihren Bedarf.","q.remove":"{x} entfernen","q.cust":"Was soll Ihre Marke tragen?","q.c0":"Logo am Produkt","q.c1":"Verpackung","q.c2":"Anleitung und \xDCbersetzung","q.msg":"Weitere Angaben","q.msgph":"Zielpreis, Zertifikate, Liefertermin","q.send":"Als E-Mail \xF6ffnen","q.copy":"Text kopieren","q.sent":"Ihr E-Mail-Programm sollte jetzt ge\xF6ffnet sein. Falls nicht, kopieren Sie den Text und senden Sie ihn an sales@jaynics.com.","q.copied":"Kopiert. F\xFCgen Sie den Text in eine E-Mail an sales@jaynics.com ein.","q.nocopy":"Kopieren ist in diesem Browser gesperrt. Bitte schreiben Sie an sales@jaynics.com.","q.err":"Bitte geben Sie Ihren Namen und eine E-Mail-Adresse an, damit wir antworten k\xF6nnen.","ft.phone":"Telefon","ft.mail":"E-Mail","ft.addr":"Adresse","ft.terms":"Nutzungsbedingungen","ft.disc":"Haftungsausschluss","spec.note":"Technische Daten auf Englisch.","nav.places":"Szenen","place.label":"Produkte in Szene gesetzt","place.see":"In 3D ansehen","place.92":"Geh\xE4use aus Zinklegierung, Schutzart IP67","place.108":"82 Zoll in 4K UHD","place.94":"Wiegt 15 Gramm","place.132":"Vier Farben, zwei davon ergeben Stereo","place.93":"Schritte, Schlaf, Puls, Temperatur","place.84":"Bluetooth-Lautsprecher mit LED-Flamme","place.98":"Reinigt 140 m\xB3 Luft pro Stunde","place.133":"10,1 Zoll, 485 Gramm","place.89":"Stahlarmband und Pulssensor","place.83":"Hackt, mixt, p\xFCriert","place.104":"40 Watt, und kein Kabel zum Bass","place.85":"Saugt bis zu zwei Stunden und f\xE4hrt dann selbst heim","one.tablet":"Android-Tablet","pp.back":"Alle Produkte","pp.drag":"Zum Drehen ziehen","pp.view":"3D-Ansicht von {x}. Mit den Pfeiltasten drehen.","pp.brand":"Mit Ihrer Marke ansehen","pp.in":"Vergr\xF6\xDFern","pp.out":"Verkleinern","pp.full":"Vollansicht","pp.exit":"Vollansicht verlassen","pp.save":"Merken","pp.saved":"Gemerkt","pp.cmp":"Vergleichen","pp.cmpd":"Im Vergleich","pp.copy":"Link kopieren","pp.copied":"Link kopiert","pp.print":"Datenblatt drucken","pp.also":"Mehr aus dieser Reihe","pp.seen":"Zuletzt angesehen","pp.prev":"Zur\xFCck","pp.next":"Weiter","pp.colour":"Farbe","act.power":"Einschalten|Ausschalten","act.flame":"Flamme an|Flamme aus","act.lid":"Deckel \xF6ffnen|Deckel schlie\xDFen","act.air":"L\xFCfter an|L\xFCfter aus","act.clean":"Reinigung starten|Anhalten","act.blend":"Mixen|Stopp","cmp.h":"Vergleich","cmp.go":"{n} vergleichen","cmp.one":"Noch ein Produkt ausw\xE4hlen","cmp.clear":"Vergleich leeren","cmp.diff":"Nur Unterschiede","cmp.yes":"Ja","cmp.no":"Nein","cat.saved":"Gemerkt","cat.nosaved":"Noch nichts gemerkt. Tippen Sie auf das Herz an einem Produkt.","sort.label":"Sortieren","sort.0":"Unsere Reihenfolge","sort.1":"Kleinste zuerst","sort.2":"Gr\xF6\xDFte zuerst","sort.3":"Name","faq.h":"H\xE4ufige Fragen","faq.0.q":"K\xF6nnen die Produkte unsere Marke tragen?","faq.0.a":"Ja, genau das machen wir. Ihre Marke kommt auf eines unserer Modelle, oder wir lassen ein Produkt nach Ihren Vorgaben fertigen. Geben Sie auf einer Produktseite Ihren Namen ein, dann sehen Sie es.","faq.1.q":"Wer k\xFCmmert sich um Karton und Anleitung?","faq.1.a":"Unser Grafikteam. Es gestaltet Geschenkkarton, Umkarton, Anleitung und Garantiekarte und l\xE4sst die Anleitung f\xFCr Ihren Markt \xFCbersetzen.","faq.2.q":"Wie wird die Qualit\xE4t gepr\xFCft?","faq.2.a":"Wir begleiten Ihren Auftrag von der ersten Materialpr\xFCfung bis zur fertigen Ware und k\xF6nnen Pr\xFCfungen durch akkreditierte Stellen wie VDE und SGS veranlassen.","faq.3.q":"Welche Sprachen hat das TV-Men\xFC?","faq.3.a":"Deutsch, Englisch, Franz\xF6sisch, Italienisch, Spanisch, Portugiesisch und Niederl\xE4ndisch.","faq.4.q":"Mein Produkt steht nicht im Katalog.","faq.4.a":"Sagen Sie uns, was Sie brauchen und welchen Preis Sie erreichen m\xFCssen. Das Finden geh\xF6rt zu unserer Arbeit.","faq.5.q":"Wie bekomme ich einen Preis?","faq.5.a":"F\xFCgen Sie passende Produkte zur Anfrage hinzu, f\xFCllen Sie das kurze Formular unten aus und schicken Sie es an unser Verkaufsteam.","help.h":"Kontakt","help.p":"Schreiben Sie uns oder rufen Sie an. Wir sitzen in New Taipei City, Taiwan.","help.top":"Nach oben","cat.tvs":"Fernseher","pdf.a":"Katalog herunterladen (PDF)","plan.h":"Menge und Lieferzeit","plan.p":"W\xE4hlen Sie Produkt und Menge und sehen Sie, wie lange der Auftrag dauert, von der Druckvorlage bis in Ihr Lager.","plan.kind":"Produkt","plan.units":"St\xFCck","plan.min":"Mindestmenge: {n} St\xFCck","plan.low":"Unter der Mindestmenge von {n} St\xFCck. Fragen Sie trotzdem.","plan.art":"Gestaltung","plan.make":"Produktion","plan.check":"Pr\xFCfung","plan.ship":"Seefracht","plan.w":"{n} Wochen","plan.w1":"1 Woche","plan.when":"Um den {d} in Ihrem Lager","plan.weeks":"{n} Wochen ab Ihrer Freigabe des Musters","plan.use":"In meine Anfrage \xFCbernehmen","plan.used":"Menge in die Anfrage \xFCbernommen","plan.note":"Beispielwerte. Mindestmengen und Termine best\xE4tigen wir in jedem Angebot.","pp.moq":"Ab {n} St\xFCck, rund {w} Wochen bis in Ihr Lager (Beispielwerte)","pa.h":"Zertifikate nach Markt","pa.p":"Welche Zeichen und Berichte ein Produkt braucht, h\xE4ngt vom Verkaufsland ab. W\xE4hlen Sie Ihren Markt.","pa.mk":"Markt","mk.eu":"Europ\xE4ische Union","mk.uk":"Gro\xDFbritannien","mk.us":"USA","mk.tw":"Taiwan","pa.ce":"Elektrische Sicherheit, St\xF6rungen und Funk.","pa.rohs":"Grenzwerte f\xFCr Blei und andere Schadstoffe.","pa.label":"EU-Energielabel, Pflicht f\xFCr Fernseher.","pa.weee":"R\xFCcknahme und Recycling alter Ger\xE4te.","pa.ukca":"Das britische Zeichen f\xFCr Sicherheit und Funk.","pa.ukrohs":"Grenzwerte f\xFCr Blei und andere Schadstoffe.","pa.uklabel":"Britisches Energielabel, Pflicht f\xFCr Fernseher.","pa.fcc":"Grenzwerte f\xFCr Funk und elektrische St\xF6rungen.","pa.ul":"Sicherheitspr\xFCfung, die die meisten US-H\xE4ndler verlangen.","pa.guide":"Gelbes Energielabel, Pflicht f\xFCr Fernseher.","pa.bsmi":"Pr\xFCfung von Sicherheit und St\xF6rungen bei Elektroger\xE4ten.","pa.ncc":"Zulassung f\xFCr alles mit WLAN oder Bluetooth.","pa.ask":"Diese Unterlagen anfragen","pa.used":"In Ihre Nachricht \xFCbernommen","pa.line":"Bitte senden Sie die Unterlagen f\xFCr: {x}","re.h":"Das sagen Kunden","re.tag":"Beispiel","re.0":"Hier steht, was ein Kunde \xFCber seinen ersten Auftrag sagt.","re.1":"Hier steht, was ein Kunde \xFCber Karton und Anleitung sagt.","re.2":"Hier steht, warum ein Kunde wieder bestellt hat.","re.by":"Name, Firma, Land","ch.h":"Fragen Sie uns","ch.auto":"Automatische Antworten","ch.hi":"Hallo! W\xE4hlen Sie eine Frage oder schreiben Sie selbst.","ch.ph":"Frage schreiben","ch.send":"Senden","ch.wait":"Schreibt","ch.q.brand":"Geht das mit unserer Marke?","ch.q.time":"Mindestmenge und Lieferzeit?","ch.q.sample":"Bekomme ich ein Muster?","ch.q.price":"Wie bekomme ich einen Preis?","ch.time":"Das h\xE4ngt von Produkt und Menge ab. Der Auftragsplaner zeigt beides.","ch.sample":"Ja. \xD6ffnen Sie ein Produkt und dr\xFCcken Sie \u201EMuster anfragen\u201C.","ch.cert":"Das h\xE4ngt vom Verkaufsland ab. W\xE4hlen Sie Ihren Markt, dann sehen Sie, was n\xF6tig ist.","ch.none":"Darauf habe ich keine fertige Antwort. Bitte fragen Sie unser Verkaufsteam.","ch.go#plan":"Planer \xF6ffnen","ch.go#catalogue":"Katalog \xF6ffnen","ch.go#papers":"Papiere ansehen","ch.go#quote":"Anfrage \xF6ffnen","nw.h":"Neue Produkte per E-Mail","nw.ph":"Ihre E-Mail-Adresse","nw.go":"Anmelden","nw.ok":"Vielen Dank. (Vorschau: Es wurde nichts gesendet.)","nw.err":"Bitte pr\xFCfen Sie die E-Mail-Adresse.","sa.a":"Muster anfragen","sa.h":"Muster anfordern","sa.p":"Sagen Sie uns, wohin es gehen soll. Wir melden uns mit Kosten und Termin.","sa.addr":"Wohin soll es gehen?","sa.logo":"Mit unserem Logo","sa.go":"Anfrage senden","sa.err":"Bitte Name, E-Mail und Adresse ausf\xFCllen.","sa.ok":"Vielen Dank.","sa.okp":"Dies ist eine Vorschau, es wurde nichts gesendet.","ro.a":"In Ihrem Raum","ro.hint":"Ziehen zum Bewegen. Zwei Finger oder Mausrad f\xFCr die Gr\xF6\xDFe.","ro.wait":"Ihr Browser fragt vielleicht nach der Kamera. Das Bild bleibt auf Ihrem Ger\xE4t.","ro.no":"Kein Kamerabild. Nehmen Sie stattdessen ein Foto Ihres Raums.","ro.bad":"Diese Datei lie\xDF sich nicht \xF6ffnen. Bitte JPG oder PNG nehmen.","ro.photo":"Foto nehmen","ro.cam":"Kamera versuchen","ro.shot":"Bild speichern","ro.saved":"Bild gespeichert","ro.l":"Nach links drehen","ro.r":"Nach rechts drehen"}},Hp={Features:["\u7522\u54C1\u7279\u8272","Merkmale"],Specifications:["\u898F\u683C","Technische Daten"],Specification:["\u898F\u683C","Technische Daten"],"Features & specification":["\u7279\u8272\u8207\u898F\u683C","Merkmale und Daten"],Accessories:["\u914D\u4EF6","Zubeh\xF6r"],Display:["\u986F\u793A","Display"],"Atv system":["\u985E\u6BD4\u96FB\u8996","Analog-TV"],"Dtv system":["\u6578\u4F4D\u96FB\u8996","Digital-TV"],"Video input":["\u5F71\u50CF\u8F38\u5165","Videoeingang"],"Audio output":["\u97F3\u8A0A\u8F38\u51FA","Audioausgang"],"Smart tv":["\u667A\u6167\u96FB\u8996","Smart-TV"],Others:["\u5176\u4ED6","Sonstiges"],"Supported discs":["\u652F\u63F4\u5149\u789F","Unterst\xFCtzte Discs"],"The air is cleaned in four steps:":["\u56DB\u6B65\u9A5F\u6DE8\u5316\u7A7A\u6C23","So wird die Luft gereinigt"],Resolution:["\u89E3\u6790\u5EA6","Aufl\xF6sung"],"Contrast Ratio":["\u5C0D\u6BD4\u5EA6","Kontrast"],Luminance:["\u4EAE\u5EA6","Helligkeit"],"View Angle":["\u53EF\u8996\u89D2\u5EA6","Blickwinkel"],"Response Time":["\u53CD\u61C9\u6642\u9593","Reaktionszeit"],"Life Time":["\u58FD\u547D","Lebensdauer"],"Video System":["\u5F71\u50CF\u7CFB\u7D71","Videosystem"],"Sound System":["\u97F3\u8A0A\u7CFB\u7D71","Tonsystem"],"Basic Function":["\u57FA\u672C\u529F\u80FD","Grundfunktionen"],"AV Color System":["AV \u5F69\u8272\u7CFB\u7D71","AV-Farbsystem"],"HD-Input Format":["HD \u8F38\u5165\u683C\u5F0F","HD-Eingangsformate"],"Output Power":["\u8F38\u51FA\u529F\u7387","Ausgangsleistung"],"Speaker Unit":["\u5587\u53ED\u55AE\u9AD4","Lautsprecher"],Processor:["\u8655\u7406\u5668","Prozessor"],CPU:["\u8655\u7406\u5668","Prozessor"],RAM:["\u8A18\u61B6\u9AD4","Arbeitsspeicher"],"NAND Flash":["\u5132\u5B58\u7A7A\u9593","Speicher"],"Internal Memory":["\u5132\u5B58\u7A7A\u9593","Speicher"],"Internet Connection":["\u7DB2\u8DEF\u9023\u7DDA","Internetverbindung"],Connector:["\u9023\u63A5\u57E0","Anschl\xFCsse"],"OSD Languages":["\u9078\u55AE\u8A9E\u8A00","Men\xFCsprachen"],"Power Source":["\u96FB\u6E90","Stromversorgung"],"Power Supply":["\u96FB\u6E90","Stromversorgung"],"Power Saving":["\u5F85\u6A5F\u8017\u96FB","Standby-Verbrauch"],Dimension:["\u5C3A\u5BF8","Abmessungen"],Dimensions:["\u5C3A\u5BF8","Abmessungen"],"Dimension (mm)":["\u5C3A\u5BF8 (mm)","Abmessungen (mm)"],Weight:["\u91CD\u91CF","Gewicht"],Material:["\u6750\u8CEA","Material"],Battery:["\u96FB\u6C60","Akku"],Charging:["\u5145\u96FB\u65B9\u5F0F","Laden"],Waterproof:["\u9632\u6C34\u7B49\u7D1A","Schutzart"],"Operating System":["\u4F5C\u696D\u7CFB\u7D71","Betriebssystem"],"Display Size":["\u87A2\u5E55\u5C3A\u5BF8","Displaygr\xF6\xDFe"],"Display Type":["\u87A2\u5E55\u985E\u578B","Displaytyp"],"Display Resolution":["\u87A2\u5E55\u89E3\u6790\u5EA6","Displayaufl\xF6sung"],Camera:["\u76F8\u6A5F","Kamera"],Connectivity:["\u9023\u7DDA","Konnektivit\xE4t"],Adaptor:["\u8B8A\u58D3\u5668","Netzteil"],Connection:["\u9023\u63A5\u65B9\u5F0F","Anschluss"],"Free APP":["\u642D\u914D App","Kostenlose App"],"Heart rate chip":["\u5FC3\u7387\u6676\u7247","Pulssensor"],"Frequency Range":["\u983B\u7387\u7BC4\u570D","Frequenzbereich"],"Frequency Response":["\u983B\u7387\u97FF\u61C9","Frequenzgang"],"Signal to Noise Ratio":["\u8A0A\u566A\u6BD4","Signal-Rausch-Abstand"],"External Expansion":["\u64F4\u5145","Erweiterung"],"Built-in microphone":["\u5167\u5EFA\u9EA5\u514B\u98A8","Mikrofon"],"Built-in speaker":["\u5167\u5EFA\u5587\u53ED","Lautsprecher"],Output:["\u8F38\u51FA","Ausgang"],Housing:["\u5916\u6BBC","Geh\xE4use"]},ta=(i,e)=>e==="en"||!Hp[i]?i.replace("Atv","ATV").replace("Dtv","DTV").replace("Smart tv","Smart TV"):Hp[i][e==="zh"?0:1];var Cn=[{id:108,name:'82" VIDAA 4K UHD TV',desc:"81.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / VIDAA, built-in Netflix, Disney+, YouTube, Prime Video, etc.",cat:"vidaa",size:82,n:1,secs:[["Display",[["Display","207 cm / 82-Inch (81.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL"]]],["Dtv system",[["Video System","MPEG-2, MPEG-4, H.265.Main@L5.1-4096*2160@75fps"],["Sound System","MPEG-1 layer 1/2,MPEG-2 layer 2/AC3/EAC3"],["Basic Function","EPG, Subtitle, LCN, TELETEXT"]]],["Video input",[["AV Color System","PAL, NTSC"],["HD-Input Format","480i, 480p, 720p, 1080i, 1080p, 2160P"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9602, ARM CA53*4-core"],["RAM","1.5 GB"],["NAND Flash","4 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n/ac, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Optical, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1833 (W) x 379 (D) x 1124 (H) (with Stand), 1833 (W) x 77 (D) x 1064 (H) (without Stand)"],["Weight","Approx. 41.1 kg (with Stand), Approx. 39.9 kg (without Stand)"]]]],g:["m",0],a:"w"},{id:107,name:'75" VIDAA 4K UHD TV',desc:"74.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / VIDAA, built-in Netflix, Disney+, YouTube, Prime Video, etc.",cat:"vidaa",size:75,n:3,secs:[["Display",[["Display","189 cm / 75-Inch (74.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL"]]],["Dtv system",[["Video System","MPEG-2, MPEG-4, H.265.Main@L5.1-4096*2160@75fps"],["Sound System","MPEG-1 layer 1/2,MPEG-2 layer 2/AC3/EAC3"],["Basic Function","EPG, Subtitle, LCN, TELETEXT"]]],["Video input",[["AV Color System","PAL, NTSC"],["HD-Input Format","480i, 480p, 720p, 1080i, 1080p, 2160P"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9602, ARM CA53*4-core"],["RAM","1.5 GB"],["NAND Flash","4 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n/ac, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Optical, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1684 (W) x 289 (D) x 1028 (H) (with Stand), 1684 (W) x 85 (D) x 965 (H) (without Stand)"],["Weight","Approx. 31.4 kg (with Stand), Approx. 30.8 kg (without Stand)"]]]],g:["m",1,2],a:"r"},{id:106,name:'70" VIDAA 4K UHD TV',desc:"69.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / VIDAA, built-in Netflix, Disney+, YouTube, Prime Video, etc.",cat:"vidaa",size:70,n:2,secs:[["Display",[["Display","178 cm / 70-Inch (69.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL"]]],["Dtv system",[["Video System","MPEG-2, MPEG-4, H.265.Main@L5.1-4096*2160@75fps"],["Sound System","MPEG-1 layer 1/2,MPEG-2 layer 2/AC3/EAC3"],["Basic Function","EPG, Subtitle, LCN, TELETEXT"]]],["Video input",[["AV Color System","PAL, NTSC"],["HD-Input Format","480i, 480p, 720p, 1080i, 1080p, 2160P"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9602, ARM CA53*4-core"],["RAM","1.5 GB"],["NAND Flash","4 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n/ac, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Optical, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1581 (W) x 254 (D) x 944 (H) (with Stand), 1581 (W) x 82 (D) x 882 (H) (without Stand)"],["Weight","Approx. 21.2 kg (with Stand), Approx. 21.0 kg (without Stand)"]]]],g:["m",0,1],a:"k"},{id:82,name:'65" VIDAA 4K UHD TV',desc:"64.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / VIDAA, built-in Netflix, Disney+, YouTube, Prime Video, etc.",cat:"vidaa",size:65,n:4,secs:[["Display",[["Display","164 cm / 65-Inch (64.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL"]]],["Dtv system",[["Video System","MPEG-2, MPEG-4, H.265.Main@L5.1-4096*2160@75fps"],["Sound System","MPEG-1 layer 1/2,MPEG-2 layer 2/AC3/EAC3"],["Basic Function","EPG, Subtitle, LCN, TELETEXT"]]],["Video input",[["AV Color System","PAL, NTSC"],["HD-Input Format","480i, 480p, 720p, 1080i, 1080p, 2160P"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9602, ARM CA53*4-core"],["RAM","1.5 GB"],["NAND Flash","4 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n/ac, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Optical, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1461 (W) x 254 (D) x 905 (H) (with Stand), 1461 (W) x 81 (D) x 843 (H) (without Stand)"],["Weight","Approx. 16.8 kg (with Stand), Approx. 16.6 kg (without Stand)"]]]],g:["m",0,1,2,3],a:"w"},{id:81,name:'55" VIDAA 4K UHD TV',desc:"54.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / VIDAA, built-in Netflix, Disney+, YouTube, Prime Video, etc.",cat:"vidaa",size:55,n:4,secs:[["Display",[["Display","139 cm / 55-Inch (54.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL"]]],["Dtv system",[["Video System","MPEG-2, MPEG-4, H.265.Main@L5.1-4096*2160@75fps"],["Sound System","MPEG-1 layer 1/2,MPEG-2 layer 2/AC3/EAC3"],["Basic Function","EPG, Subtitle, LCN, TELETEXT"]]],["Video input",[["AV Color System","PAL, NTSC"],["HD-Input Format","480i, 480p, 720p, 1080i, 1080p, 2160P"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9602, ARM CA53*4-core"],["RAM","1.5 GB"],["NAND Flash","4 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n/ac, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Optical, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1244 (W) x 243 (D) x 781 (H) (with Stand), 1244 (W) x 79 (D) x 723 (H) (without Stand)"],["Weight","Approx. 11.5 kg (with Stand), Approx. 11.4 kg (without Stand)"]]]],g:["m",0,1,2,3],a:"r"},{id:80,name:'50" VIDAA 4K UHD TV',desc:"49.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / VIDAA, built-in Netflix, Disney+, YouTube, Prime Video, etc.",cat:"vidaa",size:50,n:4,secs:[["Display",[["Display","126 cm / 50-Inch (49.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL"]]],["Dtv system",[["Video System","MPEG-2, MPEG-4, H.265.Main@L5.1-4096*2160@75fps"],["Sound System","MPEG-1 layer 1/2,MPEG-2 layer 2/AC3/EAC3"],["Basic Function","EPG, Subtitle, LCN, TELETEXT"]]],["Video input",[["AV Color System","PAL, NTSC"],["HD-Input Format","480i, 480p, 720p, 1080i, 1080p, 2160P"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9602, ARM CA53*4-core"],["RAM","1.5 GB"],["NAND Flash","4 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n/ac, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Optical, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1130 (W) x 243 (D) x 718 (H) (with Stand), 1130 (W) x 79 (D) x 659 (H) (without Stand)"],["Weight","Approx. 8.8 kg (with Stand), Approx. 8.7 kg (without Stand)"]]]],g:["m",0,1,2,3],a:"k"},{id:140,name:'43" VIDAA 4K UHD TV',desc:"42.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / VIDAA, built-in Netflix, Disney+, YouTube, Prime Video, etc.",cat:"vidaa",size:43,n:4,secs:[["Display",[["Display","108 cm / 43-Inch (42.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL"]]],["Dtv system",[["Video System","MPEG-2, MPEG-4, H.265.Main@L5.1-4096*2160@75fps"],["Sound System","MPEG-1 layer 1/2,MPEG-2 layer 2/AC3/EAC3"],["Basic Function","EPG, Subtitle, LCN, TELETEXT"]]],["Video input",[["AV Color System","PAL, NTSC"],["HD-Input Format","480i, 480p, 720p, 1080i, 1080p, 2160P"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9602, ARM CA53*4-core"],["RAM","1.5 GB"],["NAND Flash","4 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n/ac, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Optical, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","973 (W) x 207 (D) x 616 (H) (with Stand), 973 (W) x 83 (D) x 566 (H) (without Stand)"],["Weight","Approx. 6.80 kg (with Stand), Approx. 6.75 kg (without Stand)"]]]],g:["m",0,1,2,3],a:"w"},{id:78,name:'40" VIDAA FHD TV',desc:"39.5-inch / 1920x1080 / HDMI / CI+ / DVB-T2, C, S2 / VIDAA, built-in Netflix, Disney+, YouTube, Prime Video, etc.",cat:"vidaa",size:40,n:4,secs:[["Display",[["Display","100 cm / 40-Inch (39.5\u201D) TFT panel with LED backlight"],["Resolution","1920 x 1080 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30.000 Hours"]]],["Atv system",[["Video System","PAL"]]],["Dtv system",[["Video System","MPEG-2, MPEG-4, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2/AC3/EAC3"],["Basic Function","EPG, Subtitle, LCN, TELETEXT"]]],["Video input",[["AV Color System","PAL, NTSC"],["HD-Input Format","480i, 480p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9602, ARM CA53*4-Core"],["RAM","1 GB"],["NAND Flash","4 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Optical, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","907 (W) x 207 (D) x 568 (H) (with Stand), 907 (W) x 81 (D) x 519 (H) (without Stand)"],["Weight","Approx. 5.5 kg (with Stand), Approx. 5.4 kg (without Stand)"]]]],g:["m",0,1,2,3],a:"r"},{id:77,name:'32" VIDAA HD TV',desc:"31.5-inch / 1366x768 / HDMI / CI+ / DVB-T2, C, S2 / VIDAA, built-in Netflix, Disney+, YouTube, Prime Video, etc.",cat:"vidaa",size:32,n:4,secs:[["Display",[["Display","80 cm / 32-Inch (31.5\u201D) TFT panel with LED backlight"],["Resolution","1366 x 768 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30.000 Hours"]]],["Atv system",[["Video System","PAL"]]],["Dtv system",[["Video System","MPEG-2, MPEG-4, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2/AC3/EAC3"],["Basic Function","EPG, Subtitle, LCN, TELETEXT"]]],["Video input",[["AV Color System","PAL, NTSC"],["HD-Input Format","480i, 480p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9602, ARM CA53*4-Core"],["RAM","1 GB"],["NAND Flash","4 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Optical, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","732 (W) x 191 (D) x 481 (H) (with Stand), 732 (W) x 70 (D) x 434 (H) (without Stand)"],["Weight","Approx. 3.8 kg (with Stand), Approx. 3.7 kg (without Stand)"]]]],g:["m",0,1,2,3],a:"k"},{id:76,name:'82" Android 4K UHD TV',desc:"81.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / Android",cat:"android",size:82,n:3,secs:[["Display",[["Display","207 cm / 82-Inch (81.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p, 2160p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9632, A53*4-core"],["RAM","1.5 GB"],["NAND Flash","8 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1833 (W) x 379 (D) x 1124 (H) (with Stand), 1833 (W) x 77 (D) x 1064 (H) (without Stand)"],["Weight","Approx. 41.1 kg (with Stand), Approx. 39.9 kg (without Stand)"]]]],g:["m",1,2],a:"w"},{id:75,name:'75" Android 4K UHD TV',desc:"74.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / Android",cat:"android",size:75,n:4,secs:[["Display",[["Display","189 cm / 75-Inch (74.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p, 2160p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (12W/8\u03A9)"]]],["Smart tv",[["Processor","9632, A53*4-core"],["RAM","1.5 GB"],["NAND Flash","8 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1684 (W) x 289 (D) x 1028 (H) (with Stand), 1684 (W) x 85 (D) x 965 (H) (without Stand)"],["Weight","Approx. 31.4 kg (with Stand), Approx. 30.8 kg (without Stand)"]]]],g:["m",1,2,3],a:"r"},{id:74,name:'70" Android 4K UHD TV',desc:"69.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / Android",cat:"android",size:70,n:4,secs:[["Display",[["Display","178 cm / 70-Inch (69.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p, 2160p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9632, A53*4-core"],["RAM","1.5 GB"],["NAND Flash","8 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1581 (W) x 254 (D) x 944 (H) (with Stand), 1581 (W) x 82 (D) x 882 (H) (without Stand)"],["Weight","Approx. 21.2 kg (with Stand), Approx. 21.0 kg (without Stand)"]]]],g:["m",1,2,3],a:"k"},{id:73,name:'65" Android 4K UHD TV',desc:"64.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / Android",cat:"android",size:65,n:3,secs:[["Display",[["Display","164 cm / 65-Inch (64.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p, 2160p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9632, A53*4-core"],["RAM","1.5 GB"],["NAND Flash","8 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1461 (W) x 254 (D) x 905 (H) (with Stand), 1461 (W) x 81 (D) x 843 (H) (without Stand)"],["Weight","Approx. 17.3 kg (with Stand), Approx. 17.1 kg (without Stand)"]]]],g:["m",1,2],a:"w"},{id:72,name:'58" Android 4K UHD TV',desc:"57.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / Android",cat:"android",size:58,n:3,secs:[["Display",[["Display","147 cm / 58-Inch (57.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p, 2160p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9632, A53*4-core"],["RAM","1.5 GB"],["NAND Flash","8 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1299 (W) x 243 (D) x 822 (H) (with Stand), 1299 (W) x 79 (D) x 759 (H) (without Stand)"],["Weight","Approx. 13.6 kg (with Stand), Approx. 13.5 kg (without Stand)"]]]],g:["m",1,2],a:"r"},{id:71,name:'55" Android 4K UHD TV',desc:"54.6-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / Android",cat:"android",size:55,n:3,secs:[["Display",[["Display","139 cm / 55-Inch (54.6\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p, 2160p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9632, A53*4-core"],["RAM","1.5 GB"],["NAND Flash","8 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1244 (W) x 243 (D) x 782 (H) (with Stand), 1244 (W) x 79 (D) x 722 (H) (without Stand)"],["Weight","Approx. 11.1 kg (with Stand), Approx. 11.0 kg (without Stand)"]]]],g:["m",1,2],a:"k"},{id:70,name:'50" Android 4K UHD TV',desc:"49.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / Android",cat:"android",size:50,n:4,secs:[["Display",[["Display","126 cm / 50-Inch (49.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p, 2160p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9632, A53*4-core"],["RAM","1.5 GB"],["NAND Flash","8 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1130 (W) x 243 (D) x 718 (H) (with Stand), 1130 (W) x 79 (D) x 659 (H) (without Stand)"],["Weight","Approx. 9.5 kg (with Stand), Approx. 9.4 kg (without Stand)"]]]],g:["m",1,2,3],a:"w"},{id:69,name:'43" Android 4K UHD TV',desc:"42.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / Android",cat:"android",size:43,n:4,secs:[["Display",[["Display","108 cm / 43-Inch (42.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p, 2160p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9632, A53*4-core"],["RAM","1.5 GB"],["NAND Flash","8 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","973 (W) x 207 (D) x 616 (H) (with Stand), 973 (W) x 83 (D) x 566 (H) (without Stand)"],["Weight","Approx. 6.9 kg (with Stand), Approx. 6.8 kg (without Stand)"]]]],g:["m",1,2,3],a:"r"},{id:68,name:'40" Android FHD TV',desc:"39.5-inch / 1920x1080 / HDMI / CI+ / DVB-T2, C, S2 / Android",cat:"android",size:40,n:4,secs:[["Display",[["Display","100 cm / 40-Inch (39.5\u201D) TFT panel with LED backlight"],["Resolution","1920 x 1080 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","6681, A53*4-core"],["RAM","1 GB"],["NAND Flash","8 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, PC-RGB (VGA), A/V, LAN (RJ45), Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","907 (W) x 207 (D) x 568 (H) (with Stand), 907 (W) x 81 (D) x 519 (H) (without Stand)"],["Weight","Approx. 5.8 kg (with Stand), Approx. 5.7 kg (without Stand)"]]]],g:["m",1,2,3],a:"k"},{id:67,name:'32" Android HD TV',desc:"31.5-inch / 1366x768 / HDMI / CI+ / DVB-T2, C, S2 / Android",cat:"android",size:32,n:4,secs:[["Display",[["Display","80 cm / 32-Inch (31.5\u201D) TFT panel with LED backlight"],["Resolution","1366 x 768 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","6681, A53*4-core"],["RAM","1 GB"],["NAND Flash","8 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, PC-RGB (VGA), A/V, LAN (RJ45), Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","732 (W) x 191 (D) x 481 (H) (with Stand), 732 (W) x 70 (D) x 434 (H) (without Stand)"],["Weight","Approx. 3.8 kg (with Stand), Approx. 3.7 kg (without Stand)"]]]],g:["m",1,2,3],a:"w"},{id:65,name:'24" Android HD TV',desc:"23.6-inch / 1366x768 / HDMI / CI+ / DVB-T2, C, S2 / Android",cat:"android",size:24,n:4,secs:[["Display",[["Display","60 cm / 24-Inch (23.6\u201D) TFT panel with LED backlight"],["Resolution","1366 x 768 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","3W x 2 @ 4\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (5W/4\u03A9)"]]],["Smart tv",[["Processor","6681, A53*4-core"],["RAM","1 GB"],["NAND Flash","8 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 2, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","557 (W) x 165 (D) x 369 (H) (with Stand), 557 (W) x 80 (D) x 333 (H) (without Stand)"],["Weight","Approx. 2.4 kg (with Stand), Approx. 2.3 kg (without Stand)"]]]],g:["m",1,2,3],a:"r"},{id:66,name:'24" Android FHD TV',desc:"23.8-inch / 1920x1080 / HDMI / CI+ / DVB-T2, C, S2 / Android",cat:"android",size:24,n:4,secs:[["Display",[["Display","61cm / 24-Inch (23.8\u201D) TFT panel with LED backlight"],["Resolution","1920 x 1080 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","3W x 2 @ 4\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (5W/4\u03A9)"]]],["Smart tv",[["Processor","6681, A53*4-core"],["RAM","1 GB"],["NAND Flash","8 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 2, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","557 (W) x 165 (D) x 367(H) (with Stand), 557 (W) x 79 (D) x 334 (H) (without Stand)"],["Weight","Approx. 2.4 kg (with Stand), Approx. 2.3 kg (without Stand)"]]]],g:["m",1,2,3],a:"k"},{id:136,name:'82" 4K UHD LED TV',desc:"81.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2",cat:"led",size:82,n:1,secs:[["Display",[["Display","207 cm / 82-Inch (81.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p, 2160p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, SCART, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1833 (W) x 379 (D) x 1124 (H) (with Stand), 1833 (W) x 77 (D) x 1064 (H) (without Stand)"],["Weight","Approx. 41.1 kg (with Stand), Approx. 39.9 kg (without Stand)"]]]],g:["m"],a:"w",r:1},{id:135,name:'75" 4K UHD LED TV',desc:"74.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2",cat:"led",size:75,n:2,secs:[["Display",[["Display","189 cm / 75-Inch (74.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p, 2160p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, SCART, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1684 (W) x 289 (D) x 1028 (H) (with Stand), 1684 (W) x 85 (D) x 965 (H) (without Stand)"],["Weight","Approx. 31.4 kg (with Stand), Approx. 30.8 kg (without Stand)"]]]],g:["m",1],a:"r"},{id:134,name:'70" 4K UHD LED TV',desc:"69.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2",cat:"led",size:70,n:2,secs:[["Display",[["Display","178 cm / 70-Inch (69.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p, 2160p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, SCART, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1581 (W) x 254 (D) x 944 (H) (with Stand), 1581 (W) x 82 (D) x 882 (H) (without Stand)"],["Weight","Approx. 21.2 kg (with Stand), Approx. 21.0 kg (without Stand)"]]]],g:["m",1],a:"k"},{id:137,name:'65" 4K UHD LED TV',desc:"64.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2",cat:"led",size:65,n:2,secs:[["Display",[["Display","164 cm / 65-Inch (64.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p, 2160p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, SCART, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1461 (W) x 254 (D) x 905 (H) (with Stand), 1461 (W) x 81 (D) x 843 (H) (without Stand)"],["Weight","Approx. 17.3 kg (with Stand), Approx. 17.1 kg (without Stand)"]]]],g:["m",1],a:"w"},{id:113,name:'55" 4K UHD LED TV',desc:"54.6-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2",cat:"led",size:55,n:2,secs:[["Display",[["Display","139 cm / 55-Inch (54.6\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p, 2160p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, SCART, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1244 (W) x 243 (D) x 782 (H) (with Stand), 1244 (W) x 79 (D) x 722 (H) (without Stand)"],["Weight","Approx. 11.1 kg (with Stand), Approx. 11.0 kg (without Stand)"]]]],g:["m",1],a:"r"},{id:114,name:'50" 4K UHD LED TV',desc:"49.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2",cat:"led",size:50,n:4,secs:[["Display",[["Display","126 cm / 50-Inch (49.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p, 2160p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, SCART, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1130 (W) x 243 (D) x 718 (H) (with Stand), 1130 (W) x 79 (D) x 659 (H) (without Stand)"],["Weight","Approx. 9.50 kg (with Stand), Approx. 9.40 kg (without Stand)"]]]],g:["m",1,2,3],a:"k"},{id:116,name:'43" FHD LED TV',desc:"42.5-inch / 1920x1080 / HDMI / CI+ / DVB-T2, C, S2",cat:"led",size:43,n:1,secs:[["Display",[["Display","108 cm / 43-Inch (42.5\u201D) TFT panel with LED backlight"],["Resolution","1920 x 1080 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, SCART, YPbPr, RF (TV), RF (Satellite TV), CI+, PC-RGB (VGA), PC Audio, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","973 (W) x 207 (D) x 616 (H) (with Stand), 973 (W) x 83 (D) x 566 (H) (without Stand)"],["Weight","Approx. 6.80 kg (with Stand), Approx. 6.75 kg (without Stand)"]]]],g:["m"],a:"w",r:1},{id:117,name:'40" FHD LED TV + DVD',desc:"39.5-inch / 1920x1080 / HDMI / CI+ / DVB-T2, C, S2 / DVD",cat:"led",size:40,n:5,secs:[["Display",[["Display","100 cm / 40-Inch (39.5\u201D) TFT panel with LED backlight"],["Resolution","1920 x 1080 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Supported discs",[["(12 cm)","DVD / CD / CD-R / CD-RW / DVD-R / DVD+R / DVD-RW / DVD+RW / VCD, / SVCD"]]],["Others",[["Connector","HD-Input x 2, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, PC-RGB (VGA), PC Audio, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","911 (W) x 205 (D) x 567 (H) (with Stand), 911 (W) x 95 (D) x 522 (H) (without Stand)"],["Weight","Approx. 6.90 kg (with Stand), Approx. 6.80 kg (without Stand)"]]]],g:["m",0,1,2,3,4],a:"r"},{id:118,name:'40" FHD LED TV',desc:"39.5-inch / 1920x1080 / HDMI / CI+ / DVB-T2, C, S2",cat:"led",size:40,n:4,secs:[["Display",[["Display","100 cm / 40-Inch (39.5\u201D) TFT panel with LED backlight"],["Resolution","1920 x 1080 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Others",[["Connector","HD-Input x 2, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, PC-RGB (VGA), PC Audio, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","907 (W) x 207 (D) x 568 (H) (with Stand), 907 (W) x 81 (D) x 519 (H) (without Stand)"],["Weight","Approx. 5.80 kg (with Stand), Approx. 5.70 kg (without Stand)"]]]],g:["m",1,2,3],a:"k"},{id:119,name:'32" HD LED TV + DVD',desc:"31.5-inch / 1366x768 / HDMI / CI+ / DVB-T2, C, S2 / DVD",cat:"led",size:32,n:5,secs:[["Display",[["Display","80 cm / 32-Inch (31.5\u201D) TFT panel with LED backlight"],["Resolution","1366 x 768 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Supported discs",[["(12 cm)","DVD / CD / CD-R / CD-RW / DVD-R / DVD+R / DVD-RW / DVD+RW / VCD, / SVCD"]]],["Others",["HD-Input x 3, USB x 2, SCART, YPbPr, RF (TV),",["Connector","RF (Satellite TV), CI+, PC-RGB (VGA), PC Audio, A/V, Coaxial, Earphone, German, English, French, Italian, Spanish,"],["OSD Languages","Portuguese, Dutch, AC 100-240V, 50/60Hz"],["Power Source","< 0.5 W (in standby)"],["Power Saving","732 (W) x 191 (D) x 481 (H) (with Stand)"],["Dimension (mm)","732 (W) x 70 (D) x 434 (H) (without Stand), Approx. 4.20 kg (with Stand)"],["Weight","Approx. 4.10 kg (without Stand)"]]]],g:["m",0,1,2,3,4],a:"w"},{id:120,name:'32" HD LED TV',desc:"31.5-inch / 1366x768 / HDMI / CI+ / DVB-T2, C, S2",cat:"led",size:32,n:4,secs:[["Display",[["Display","80 cm / 32-Inch (31.5\u201D) TFT panel with LED backlight"],["Resolution","1366 x 768 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Others",[["Connector","HD-Input x 2, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, PC-RGB (VGA), PC Audio, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","732 (W) x 191 (D) x 481 (H) (with Stand), 732 (W) x 70 (D) x 434 (H) (without Stand)"],["Weight","Approx. 3.80 kg (with Stand), Approx. 3.70 kg (without Stand)"]]]],g:["m",1,2,3],a:"r"},{id:121,name:'25" FHD LED TV + DVD',desc:"24.5-inch / 1920x1080 / HDMI / CI+ / DVB-T2, C, S2 / DVD",cat:"led",size:25,n:5,secs:[["Display",[["Display","62 cm / 25-Inch (24.5\u201D) TFT panel with LED backlight"],["Resolution","1920 x 1080 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","3W x 2 @ 4\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (5W/4\u03A9)"]]],["Supported discs",[["(12 cm)","DVD / CD / CD-R / CD-RW / DVD-R / DVD+R / DVD-RW / DVD+RW / VCD, / SVCD"]]],["Others",["HD-Input, USB x 2, SCART, YPbPr, RF (TV),",["Connector","RF (Satellite TV), CI+, PC-RGB (VGA), PC Audio, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","567 (W) x 165 (D) x 369 (H) (with Stand), 567 (W) x 85 (D) x 334 (H) (without Stand)"],["Weight","Approx. 2.80 kg (with Stand), Approx. 2.75 kg (without Stand)"]]]],g:["m",0,1,2,3,4],a:"k"},{id:122,name:'25" FHD LED TV + DVD + 12V',desc:"24.5-inch / 1920x1080 / HDMI / CI+ / DVB-T2, C, S2 / DVD / DC 12V",cat:"led",size:25,n:5,secs:[["Display",[["Display","62 cm / 25-Inch (24.5\u201D) TFT panel with LED backlight"],["Resolution","1920 x 1080 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","3W x 2 @ 4\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (5W/4\u03A9)"]]],["Supported discs",[["(12 cm)","DVD / CD / CD-R / CD-RW / DVD-R / DVD+R / DVD-RW / DVD+RW / VCD, / SVCD"]]],["Others",[["Connector","HD-Input, USB x 2, SCART, YPbPr, RF (TV), RF (Satellite TV), CI+, PC-RGB (VGA), PC Audio, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz, DC 12V"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","567 (W) x 165 (D) x 369 (H) (with Stand), 567 (W) x 85 (D) x 334 (H) (without Stand)"],["Weight","Approx. 2.80 kg (with Stand), Approx. 2.75 kg (without Stand)"]]]],g:["m",0,1,2,3,4],a:"w"},{id:123,name:'25" FHD LED TV',desc:"24.5-inch / 1920x1080 / HDMI / CI+ / DVB-T2, C, S2",cat:"led",size:25,n:4,secs:[["Display",[["Display","62 cm / 25-Inch (24.5\u201D) TFT panel with LED backlight"],["Resolution","1920 x 1080 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","3W x 2 @ 4\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (5W/4\u03A9)"]]],["Others",[["Connector","HD-Input, USB x 2, SCART, YPbPr, RF (TV), RF (Satellite TV), CI+, PC-RGB (VGA), PC Audio, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","567 (W) x 165 (D) x 369 (H) (with Stand), 567 (W) x 85 (D) x 334 (H) (without Stand)"],["Weight","Approx. 2.40 kg (with Stand), Approx. 2.30 kg (without Stand)"]]]],g:["m",1,2,3],a:"r"},{id:124,name:'24" HD LED TV + DVD',desc:"23.6-inch / 1366x768 / HDMI / CI+ / DVB-T2, C, S2 / DVD",cat:"led",size:24,n:5,secs:[["Display",[["Display","60 cm / 24-Inch (23.6\u201D) TFT panel with LED backlight"],["Resolution","1366 x 768 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","3W x 2 @ 4\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (5W/4\u03A9)"]]],["Supported discs",[["(12 cm)","DVD / CD / CD-R / CD-RW / DVD-R / DVD+R / DVD-RW / DVD+RW / VCD, / SVCD"]]],["Others",[["Connector","HD-Input, USB x 2, SCART, YPbPr, RF (TV), RF (Satellite TV), CI+, PC-RGB (VGA), PC Audio, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","557 (W) x 165 (D) x 369 (H) (with Stand), 557 (W) x 86 (D) x 333 (H) (without Stand)"],["Weight","Approx. 2.60 kg (with Stand), Approx. 2.55 kg (without Stand)"]]]],g:["m",0,1,2,3,4],a:"k"},{id:125,name:'24" HD LED TV',desc:"23.6-inch / 1366x768 / HDMI / CI+ / DVB-T2, C, S2",cat:"led",size:24,n:4,secs:[["Display",[["Display","60 cm / 24-Inch (23.6\u201D) TFT panel with LED backlight"],["Resolution","1366 x 768 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","3W x 2 @ 4\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (5W/4\u03A9)"]]],["Others",[["Connector","HD-Input, USB x 2, SCART, YPbPr, RF (TV), RF (Satellite TV), CI+, PC-RGB (VGA), PC Audio, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","557 (W) x 165 (D) x 369 (H) (with Stand), 557 (W) x 78 (D) x 333 (H) (without Stand)"],["Weight","Approx. 2.30 kg (with Stand), Approx. 2.20 kg (without Stand)"]]]],g:["m",1,2,3],a:"w"},{id:126,name:'21.5" FHD LED TV',desc:"21.5-inch / 1920x1080 / HDMI / CI+ / DVB-T2, C, S2",cat:"led",size:21.5,n:4,secs:[["Display",[["Display","55 cm / 21.5-Inch (21.5\u201D) TFT panel with LED backlight"],["Resolution","1920 x 1080 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","3W x 2 @ 4\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (5W/4\u03A9)"]]],["Others",[["Connector","HD-Input, USB x 2, SCART, YPbPr, RF (TV), RF (Satellite TV), CI+, PC-RGB (VGA), PC Audio, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","509 (W) x 175 (D) x 335 (H) (with Stand), 509 (W) x 78 (D) x 307 (H) (without Stand)"],["Weight","Approx. 2.65 kg (with Stand), Approx. 2.10 kg (without Stand)"]]]],g:["m",1,2,3],a:"r"},{id:127,name:'18.5" HD LED TV',desc:"18.5-inch / 1366x768 / HDMI / CI+ / DVB-T2, C, S2",cat:"led",size:18.5,n:1,secs:[["Display",[["Display","47 cm / 18.5-Inch (18.5\u201D) TFT panel with LED backlight"],["Resolution","1366 x 768 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","3W x 2 @ 4\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (5W/4\u03A9)"]]],["Others",[["Connector","HD-Input, USB x 2, SCART, YPbPr, RF (TV), RF (Satellite TV), CI+, PC-RGB (VGA), PC Audio, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","443 (W) x 48.7 (D) x 276 (H) (with Stand), 443 (W) x 48.7 (D) x 276 (H) (without Stand)"],["Weight","Approx. 2.40 kg (with Stand), Approx. 2.40 kg (without Stand)"]]]],g:["m"],a:"k",r:1},{id:109,name:"TP-Y01-M701M",desc:'7" TFT / Android 6.0 / 4-Core / 1G+8G / 3G/GSM SIM',cat:"tablet",size:null,n:5,secs:[["Features",["Android 6.0","Cortex-A7 Quad-Core, 1.3 GHz CPU","17.8 cm (7 Inch) Capacitive TFT LCD 1024 x 600, 16:9","Dual 3G/2G SIM Card Slots","0.3 MP Front Camera","2.0 MP Rear Camera","Micro-USB Connection","1 GB DDR II RAM","8 GB Internal Memory","Internet via WLAN: 802.11 b/g/n","Built-in GPS (with A-GPS)","Built-in Microphone","Built-in Speaker","microSD Card Slot","3 Axis G-Sensor"]],["Specifications",[["Processor","ARM Cortex-A7 Quad-Core, 1.3 GHz"],["Operating System","Android 6.0"],["Display Size","17.8 cm (7 inch)"],["Display Type","Capacitive TFT"],["Display Resolution","1024 x 600"],["RAM","1 GB DDR II"],["Internal Memory","8 GB*"],["External Expansion","microSD Card, USB-Disk"],["Camera","Front 0.3 MP / Rear 2.0 MP"],["Connectivity","WLAN IEEE 802.11 b/g/n"],["2G / GSM / GPRS / EDGE","850/900/1800/1900 MHz"],["3G / UMTS / W-CDMA","2100 MHz"],["G-Sensor","Yes (3 axis)"],["GPS","Yes (with A-GPS)"],["Power Source","3.7 V 2500 mAh Li-Polymer Battery"],["Adaptor","100-240 V input, 5.0 V / 1.5 A output"],["Built-in Microphone","Yes"],["Built-in Speaker","Yes"],["Connector","Micro-USB, 3.5 mm stereo earphone jack"],["Dimension","Approx. 188.7 x 109.0 x 11.4 mm"],["Weight","Approx. 275 g"],"* Available storage is less due to system software."]],["Accessories",["USB Cable \u2022 OTG Cable","Power Adaptor \u2022 User\u2019s Manual"]]],g:["m",0,1,2,3,4],a:"w"},{id:110,name:"TP-Y01-M701R (W)",desc:'7" TFT / Android 6.0.1 / 4-Core / 1G+8G / White',cat:"tablet",size:null,n:5,secs:[["Features",["Android 6.0.1","Quad-Core Cortex A7, 1.2 GHz","17.8 cm (7.0 inch) TFT LCD","Capacitive 1024 x 600, 16:9","8 GB Internal Memory","1 GB DDR III RAM","0.3 MP Front Camera","Internet via WLAN: 802.11 b/g/n","Micro USB Port","microSD Card Slot"]],["Specifications",[["Processor","Quad-Core Cortex A7, 1,2 GHz"],["Operating System","Android 6.0.1"],["Display Size","17.8 cm (7.0 inch)"],["Display Type","Capacitive LCD"],["Display Resolution","1024 x 600"],["RAM","1 GB DDR III"],["Internal Memory","8 GB*"],["External Expansion","microSD Card, USB-Disk"],["Camera","Front 0.3 Megapixel"],["Connectivity","WLAN IEEE 802.11 b/g/n"],["G-Sensor","Yes (3 axis)"],["Power Source","3.7 V 2500 mAh Li-Polymer Battery"],["Adaptor","100 - 240 V input, 5.0 V / 1.5 A output"],["Built-in microphone","Yes"],["Built-in speaker","Yes"],["Connector","Micro-USB, 3.5 mm stereo earphone jack, DC-In"],["Dimension","Approx. 192.0 x 117.1 x 11.2 mm"],["Weight","Approx. 305 g"],"* Available storage is less due to system software."]],["Accessories",["USB Cable \u2022 OTG Cable","Power Adaptor \u2022 User\u2019s Manual"]]],g:["m",0,1,2,3,4],a:"r"},{id:111,name:"TP-Y01-M1001R (S)",desc:'10.1" IPS / Android 6.0.1 / 4-Core / 1G+8G / Silver',cat:"tablet",size:null,n:5,secs:[["Features",["Android 6.0.1 Operating System","A7 Quad-Core Processor, 1.2 GHz","25.6 cm (10.1-inch) LCD IPS 1280 x 800 Touch Screen","1 GB DDR III RAM","8 GB Internal Memory","0.3 MP Front Camera","microSD Card Slot","Micro USB Port","Internet via Wi-Fi: 802.11 b/g/n","Earphone Jack","Built-in Microphone","Built-in Speaker","3-Axis G-sensor"]],["Specifications",[["Processor","A7 Quad-Core, 1.2 GHz"],["Operating System","Android 6.0.1"],["Display Size","25.6 cm (10.1 inch), 16:9"],["Display Type","Capacitive IPS"],["Display Resolution","1280 x 800"],["RAM","1 GB DDR III"],["Internal Memory","8 GB*"],["External Expansion","microSD Card, USB-Disk"],["Camera","Front 0.3 Megapixel"],["Connectivity","WLAN IEEE 802.11 b/g/n"],["G-Sensor","Yes (3 axis)"],["Power Source","3.7 V 4000 mAh Li-Polymer Battery"],["Adaptor","100-240 V input, 5.0 V / 2.0 A output"],["Built-in microphone","Yes"],["Built-in speaker","Yes"],["Connector","Micro-USB, 3.5 mm stereo earphone jack"],["Dimension","Approx. 241.5 x 170.0 x 10.0 mm"],["Weight","Approx. 485 g"],"* Available storage is less due to system software."]],["Accessories",["USB Cable \u2022 OTG Cable","Power Adaptor \u2022 User\u2019s Manual"]]],g:["m",0,1,2,3,4],a:"k"},{id:112,name:"TP-Y01-MID1001-S",desc:'10.1" IPS / Android 11 / 8-Core / 3G+16G / 4G LTE SIM',cat:"tablet",size:null,n:5,secs:[["Features",["Android 11","Cortex A55 8-Core Processor, 1.6 GHz 64-bit","25.6 cm (10.1-inch) LCD 800 x 1280 IPS Touch Screen","3 GB RAM","16 GB Internal Memory","0.3 MP Front Camera","2.0 MP Rear Camera","microSD Card Slot","USB Type-C\u2122 Port","Internet via Wi-Fi: 802.11 b/g/n","Earphone Jack","Built-in Microphone","Built-in Speaker","3-Axis G-sensor"]],["Specifications",[["Processor","Cortex A55 8-Core Processor, 1.6 GHz 64-bit"],["Operating System","Android 11"],["Display Size","25.6 cm (10.1 inch), 16:9"],["Display Type","Capacitive IPS"],["Display Resolution","800 x 1280"],["RAM","3 GB"],["Internal Memory","16 GB*"],["External Expansion","microSD Card, USB-Disk"],["Camera","Front 0.3 MP / Rear 2.0 MP"],["Connectivity","WLAN IEEE 802.11 b/g/n"],["2G / GSM / GPRS / EDGE","850/900/1800/1900 MHz"],["3G / UMTS / W-CDMA","900/2100 MHz"],["4G / LTE","B1 (2100) / B3 (1800) / B7 (2600) / B8 (900) / B20 (800)"],["G-Sensor","Yes (3 axis)"],["GPS","Yes (with A-GPS)"],["Power Source","3.7 V 5000 mAh Li-Polymer Battery"],["Adaptor","100-240 V input, 5.0 V / 2.0 A output"],["Built-in microphone","Yes"],["Built-in speaker","Yes"],["Connector","USB Type-C, 3.5 mm stereo earphone jack, MicroSIM"],["Dimension","Approx. 245.7 x 152.7 x 9.15 mm"],["Weight","Approx. 520 g"],"* Available storage is less due to system software."]],["Accessories",["USB Type-C Cable","Power Adaptor","User\u2019s Manual"]]],g:["m",0,1,2,3,4],a:"w"},{id:128,name:"TP-Y01-M701R (K)",desc:'7" TFT / Android 6.0.1 / 4-Core / 1G+8G / Black',cat:"tablet",size:null,n:5,secs:[["Features",["Android 6.0.1","Quad-Core Cortex A7, 1.2 GHz","17.8 cm (7.0 inch) TFT LCD","Capacitive 1024 x 600, 16:9","8 GB Internal Memory","1 GB DDR III RAM","0.3 MP Front Camera","Internet via WLAN: 802.11 b/g/n","Micro USB Port","microSD Card Slot"]],["Specifications",[["Processor","Quad-Core Cortex A7, 1,2 GHz"],["Operating System","Android 6.0.1"],["Display Size","17.8 cm (7.0 inch)"],["Display Type","Capacitive LCD"],["Display Resolution","1024 x 600"],["RAM","1 GB DDR III"],["Internal Memory","8 GB*"],["External Expansion","microSD Card, USB-Disk"],["Camera","Front 0.3 Megapixel"],["Connectivity","WLAN IEEE 802.11 b/g/n"],["G-Sensor","Yes (3 axis)"],["Power Source","3.7 V 2500 mAh Li-Polymer Battery"],["Adaptor","100 - 240 V input, 5.0 V / 1.5 A output"],["Built-in microphone","Yes"],["Built-in speaker","Yes"],["Connector","Micro-USB, 3.5 mm stereo earphone jack, DC-In"],["Dimension","Approx. 192.0 x 117.1 x 11.2 mm"],["Weight","Approx. 305 g"],"* Available storage is less due to system software."]],["Accessories",["USB Cable \u2022 OTG Cable","Power Adaptor \u2022 User\u2019s Manual"]]],g:["m",0,1,2,3,4],a:"r"},{id:129,name:"TP-Y01-M1001M",desc:'10.1" IPS / Android 6.0 / 4-Core / 1G+8G / Dual 3G/GSM SIM',cat:"tablet",size:null,n:5,secs:[["Features",["Android 6.0","Cortex-A7 Quad-Core, 1.3 GHz CPU","25.6 cm (10.1 Inch) Capacitive LCD IPS 1280 x 800, 16:9","Dual 3G/2G SIM Card Slots","2.0 MP Front Camera","5.0 MP Rear Camera","Micro-USB Connection","1 GB DDR II RAM","8 GB Internal Memory","Internet via WLAN: 802.11 b/g/n","Built-in GPS (with A-GPS)","Built-in Microphone","Built-in Speaker","microSD Card Slot","3 Axis G-Sensor"]],["Specifications",[["Processor","ARM Cortex-A7 Quad-Core, 1.3 GHz"],["Operating System","Android 6.0"],["Display Size","25.6 cm (10.1 inch)"],["Display Type","Capacitive IPS"],["Display Resolution","1280 x 800"],["RAM","1 GB DDR II"],["Internal Memory","8 GB*"],["External Expansion","microSD Card, USB-Disk"],["Camera","Front 2.0 MP / Rear 5.0 MP"],["Connectivity","WLAN IEEE 802.11 b/g/n"],["2G / GSM / GPRS / EDGE","850/900/1800/1900 MHz"],["3G / UMTS / W-CDMA","2100 MHz"],["G-Sensor","Yes (3 axis)"],["GPS","Yes (with A-GPS)"],["Power Source","3.8 V 5000 mAh Li-Polymer Battery"],["Adaptor","100-240 V input, 5.0 V / 2.0 A output"],["Built-in Microphone","Yes"],["Built-in Speaker","Yes"],["Connector","Micro-USB, 3.5 mm stereo earphone jack"],["Dimension","Approx. 244.5 x 166.0 x 11.0 mm"],["Weight","Approx. 487 g"],"* Available storage is less due to system software."]],["Accessories",["USB Cable \u2022 OTG Cable","Power Adaptor \u2022 User\u2019s Manual"]]],g:["m",0,1,2,3,4],a:"k"},{id:130,name:"TP-Y01-M1001R (W)",desc:'10.1" IPS / Android 6.0.1 / 4-Core / 1G+8G / White',cat:"tablet",size:null,n:5,secs:[["Features",["Android 6.0.1 Operating System","A7 Quad-Core Processor, 1.2 GHz","25.6 cm (10.1-inch) LCD IPS 1280 x 800 Touch Screen","1 GB DDR III RAM","8 GB Internal Memory","0.3 MP Front Camera","microSD Card Slot","Micro USB Port","Internet via Wi-Fi: 802.11 b/g/n","Earphone Jack","Built-in Microphone","Built-in Speaker","3-Axis G-sensor"]],["Specifications",[["Processor","A7 Quad-Core, 1.2 GHz"],["Operating System","Android 6.0.1"],["Display Size","25.6 cm (10.1 inch), 16:9"],["Display Type","Capacitive IPS"],["Display Resolution","1280 x 800"],["RAM","1 GB DDR III"],["Internal Memory","8 GB*"],["External Expansion","microSD Card, USB-Disk"],["Camera","Front 0.3 Megapixel"],["Connectivity","WLAN IEEE 802.11 b/g/n"],["G-Sensor","Yes (3 axis)"],["Power Source","3.7 V 4000 mAh Li-Polymer Battery"],["Adaptor","100-240 V input, 5.0 V / 2.0 A output"],["Built-in microphone","Yes"],["Built-in speaker","Yes"],["Connector","Micro-USB, 3.5 mm stereo earphone jack"],["Dimension","Approx. 241.5 x 170.0 x 10.0 mm"],["Weight","Approx. 485 g"],"* Available storage is less due to system software."]],["Accessories",["USB Cable \u2022 OTG Cable","Power Adaptor \u2022 User\u2019s Manual"]]],g:["m",0,1,2,3,4],a:"w"},{id:133,name:"TP-Y01-M1001R (K)",desc:'10.1" IPS / Android 6.0.1 / 4-Core / 1G+8G / Black',cat:"tablet",size:null,n:5,secs:[["Features",["Android 6.0.1 Operating System","A7 Quad-Core Processor, 1.2 GHz","25.6 cm (10.1-inch) LCD IPS 1280 x 800 Touch Screen","1 GB DDR III RAM","8 GB Internal Memory","0.3 MP Front Camera","microSD Card Slot","Micro USB Port","Internet via Wi-Fi: 802.11 b/g/n","Earphone Jack","Built-in Microphone","Built-in Speaker","3-Axis G-sensor"]],["Specifications",[["Processor","A7 Quad-Core, 1.2 GHz"],["Operating System","Android 6.0.1"],["Display Size","25.6 cm (10.1 inch), 16:9"],["Display Type","Capacitive IPS"],["Display Resolution","1280 x 800"],["RAM","1 GB DDR III"],["Internal Memory","8 GB*"],["External Expansion","microSD Card, USB-Disk"],["Camera","Front 0.3 Megapixel"],["Connectivity","WLAN IEEE 802.11 b/g/n"],["G-Sensor","Yes (3 axis)"],["Power Source","3.7 V 4000 mAh Li-Polymer Battery"],["Adaptor","100-240 V input, 5.0 V / 2.0 A output"],["Built-in microphone","Yes"],["Built-in speaker","Yes"],["Connector","Micro-USB, 3.5 mm stereo earphone jack"],["Dimension","Approx. 241.5 x 170.0 x 10.0 mm"],["Weight","Approx. 485 g"],"* Available storage is less due to system software."]],["Accessories",["USB Cable \u2022 OTG Cable","Power Adaptor \u2022 User\u2019s Manual"]]],g:["m",0,1,2,3,4],a:"r"},{id:89,name:"SW-G02-GR1",desc:'1.28" IPS Smart Watch',cat:"watch",size:null,n:6,secs:[["Features",["COLOR IPS","Pedometer","Heart rate monitoring","Blood pressure monitoring","Calorie consumption","Sleep monitoring","Call notification","Message notification"]],["Specifications",[["Display","1.28\u201C (3.25cm) TFT (240 x 240)"],["CPU","Hs6621"],["Heart rate chip","SC7R30"],["Waterproof","IP67"],["G-Sensor","3-Axis"],["Battery","3.7V / 200 mAh Li-Polymer Battery"],["Charging","Magnetic charging"],["Free APP","Wearfit Pro"],["Material","Zinc alloy body + PC bottom shell case, 316Stainless steel Strap"],["Dimension","Case: approx. 51.5 x 48.7 x 10.8 mm, Strap: approx. 260 x 20 x 3.7 mm"],["Weight","Approx. 107 g"]]],["Accessories",["USB Magnetic charging, Bracelet disassembler"]]]},{id:91,name:"SW-M01-S8T",desc:'1.05" IPS Smart Watch',cat:"watch",size:null,n:6,secs:[["Features",["Body temperature","COLOR Display","Pedometer","Heart rate monitoring","Blood pressure monitoring","Blood oxygen monitoring","Calorie consumption","Sleep monitoring","Call notification","Message notification","Weather"]],["Specifications",[["Display","1.05\u201C (2.67cm) IPS (240 x 240)"],["CPU","RTL8762C"],["Heart rate chip","V31"],["Waterproof","IP67"],["G-Sensor","3-Axis"],["Battery","3.7V / 180 mAh Li-Polymer Battery"],["Charging","Magnetic charging"],["Free APP","GloryFit"],["Material","Aluminum alloy Front case, ABS+PC Back case, Liquid silicone Strap"],["Dimension","Case: approx. \xF846.2 mm x 11.58 mm, Strap: approx. 265.6 x 22 x 2.64 mm"],["Weight","Approx. 50 g"]]],["Accessories",["USB Magnetic charging"]]]},{id:92,name:"SW-M01-S11",desc:'1.28" IPS Smart Watch',cat:"watch",size:null,n:6,secs:[["Features",["COLOR IPS","Pedometer","Heart rate monitoring","Blood pressure monitoring","Calorie consumption","Sleep monitoring","Call notification","Message notification"]],["Specifications",[["Display","1.28\u201C (3.25cm) IPS (240 x 240)"],["CPU","RTL8762C"],["Heart rate chip","VC31"],["Waterproof","IP67"],["G-Sensor","STK8321"],["Battery","3.7V / 200 mAh Li-Polymer Battery"],["Charging","Magnetic charging"],["Free APP","GloryFit"],["Material","Zinc-alloy Front case, ABS+PC Back case, Liquid silicone Strap"],["Dimension","Case: approx. \xF846 mm x 12.9 mm, Strap: approx. 265 x 22 x 3.3 mm"],["Weight","Approx. 55 g"]]],["Accessories",["USB Magnetic charging"]]]},{id:93,name:"SW-M01-S22T",desc:'1.09" IPS Smart Watch',cat:"watch",size:null,n:6,secs:[["Features",["Body temperature","COLOR Display","Pedometer","Heart rate monitoring","Blood pressure monitoring","Blood oxygen monitoring","Calorie consumption","Sleep monitoring","Call notification","Message notification","Weather"]],["Specifications",[["Display","1.09\u201C (2.8cm) IPS (240 x 240)"],["CPU","RTL8762C"],["Heart rate chip","HRS3300 + Thermometer"],["Waterproof","IP67"],["G-Sensor","3-Axis"],["Battery","3.7V / 160 mAh Li-Polymer Battery"],["Charging","Magnetic charging"],["Free APP","Da Fit"],["Material","Zinc-alloy Front case, ABS+PC Back case, Liquid silicone Strap"],["Dimension","Case: approx. \xF841.6 mm x 11.7 mm, Strap: approx. 228.8 x 20 x 3.38 mm"],["Weight","Approx. 32 g"]]],["Accessories",["USB Magnetic charging"]]]},{id:95,name:"SW-M01-Y27",desc:'1.54" IPS Smart Watch',cat:"watch",size:null,n:5,secs:[["Features",["SOS","COLOR IPS","Pedometer","Heart rate monitoring","Blood pressure monitoring","Calorie consumption","Sleep monitoring","Call notification","GPS","Message notification","Body temperature"]],["Specifications",[["Display","1.54\u201C (3.95cm) IPS (240 x 240)"],["CPU","ASR3603S"],["Network","FDD (4G) / WCDMA (3G) / GSM (2G)"],["GPS","GPS: 5-50 M / Wi-Fi: 50-200 M / LBS: 200-1000 M"],["G-Sensor","3-Axis"],["Battery","3.7V / 800 mAh Li-Polymer Battery"],["Charging","Magnetic charging"],["Free APP","SeTracker"],["Material","ABS case, Silicone Strap"],["Dimension","Case: approx. 43 x 47 x 18.8 mm, Strap: approx. 249 x 20 x 3.0 mm"],["Weight","Approx. 58 g"]]],["Accessories",["USB Magnetic charging"]]]},{id:96,name:"SW-Y03-Y58",desc:'1.69" IPS Smart Watch',cat:"watch",size:null,n:3,secs:[["Features",["SOS","COLOR Display","Pedometer","Heart rate monitoring","Blood pressure monitoring","Blood oxygen monitoring","Calorie consumption","Sleep monitoring","Call notification","GPS","Message notification","Weather synchronization"]],["Specifications",[["Display","1.69\u201C (4.29cm) IPS (240 x 280)"],["CPU","IS2806"],["G-Sensor","3-Axis"],["Battery","3.7V / 200 mAh Li-Polymer Battery"],["Charging","Magnetic charging"],["Free APP","V Band"],["Material","Zinc alloy case, TPU Strap"],["Dimension","Case: approx. 44 x 38 x 10.4 mm, Strap: approx. 254 x 22 x 2.5 mm"],["Weight","Approx. 35 g"]]],["Accessories",["USB Magnetic charging"]]]},{id:87,name:"FT-G02-D18S",desc:'1.44" TFT Smart Watch',cat:"band",size:null,n:4,secs:[["Features",["Pedometer","Heart rate monitoring","Blood pressure monitoring","Blood oxygen monitoring","Calorie consumption","Sleep monitoring","Call notification","Message notification"]],["Specifications",[["Display","1.44\u201C (3.66cm) (128 x 128)"],["CPU","TLSR8232"],["G-Sensor","3-Axis"],["Battery","3.7V / 90 mAh Li-Polymer Battery"],["Charging","USB Port"],["Free APP","FitPro"],["Material","ABS Case, TPU Strap"],["Dimension","Case: approx. \xF847 mm x 12.75 mm, Strap: approx. 252.5 x 22 x 2 mm"],["Weight","Approx. 29 g"]]]]},{id:88,name:"FT-G02-GM9",desc:'0.96" TFT Fitness Tracker',cat:"band",size:null,n:4,secs:[["Features",["Body temperature","Pedometer","Heart rate monitoring","Blood pressure monitoring","Blood oxygen monitoring","Calorie consumption","Sleep monitoring","Call notification","Message notification"]],["Specifications",[["Single Touch Display","0.96\u201C (2.4cm) TFT (80 x 160)"],["CPU","DIALOG 14585"],["Heart rate chip","HRS3300"],["Waterproof","IP67"],["G-Sensor","3-Axis"],["Battery","3.7V / 90 mAh Li-Polymer Battery"],["Charging","USB port charging directly"],["Free APP","JyouPro"],["Material","ABS case, TPU Strap"],["Dimension","Case: approx. 41 x 20 x 12 mm, Strap: approx. 280 x 20 x 2 mm"],["Weight","Approx. 22 g"]]]]},{id:90,name:"FT-G02-GTS",desc:'1.14" TFT Fitness Tracker',cat:"band",size:null,n:4,secs:[["Features",["Body temperature","Pedometer","Heart rate monitoring","Blood pressure monitoring","Blood oxygen monitoring","Calorie consumption","Sleep monitoring","Call notification","Message notification","Weather"]],["Specifications",[["Single Touch Display","1.14\u201C (2.9cm) TFT (135 x 240)"],["CPU","Hs6620D"],["Heart rate chip","SC7R30"],["G-Sensor","3-Axis"],["Battery","3.7V / 105 mAh Li-Polymer Battery"],["Charging","USB port charging directly"],["Free APP","Wearfit 2.0"],["Material","Plastic + Stainless steel case, silicone Strap"],["Dimension","Case: approx. 41.7 x 22.7 x 12 mm, Strap: approx. 257 x 20 x 2.5 mm"],["Weight","Approx. 27 g"]]]]},{id:94,name:"FT-Y03-Y6",desc:'0.96" TFT Fitness Tracker',cat:"band",size:null,n:3,secs:[["Features",["Pedometer","Heart rate monitoring","Blood pressure monitoring","Blood oxygen monitoring","Calorie consumption","Sleep monitoring","Call notification","Message notification","Weather synchronization"]],["Specifications",[["Single touch Display","0.96\u201C (2.4cm) (80 x 160)"],["CPU","HS6620D"],["G-Sensor","3-Axis"],["Battery","3.7V / 90 mAh Li-ion Battery"],["Charging","Clip charging"],["Free APP","Fitpro"],["Material","Plastic case, TPU Strap"],["Dimension","Case: approx. 46.5x 18 x 11.5 mm, Strap: approx. 255 x 15 x 2 mm"],["Weight","Approx. 15 g"]]],["Accessories",["USB charging station"]]]},{id:131,name:"FT-G02-M4",desc:'0.96" TFT Fitness Tracker',cat:"band",size:null,n:3,secs:[["Features",["Pedometer","Heart rate monitoring","Blood pressure monitoring","Blood oxygen monitoring","Calorie consumption","Sleep monitoring","Call notification","Message notification","Weather synchronization"]],["Specifications",[["Single touch Display","0.96\u201C (2.4cm) (80 x 160)"],["CPU","Hs6620D"],["Waterproof","IP67"],["G-Sensor","3-Axis"],["Battery","3.7V / 90 mAh Li-ion Battery"],["Charging","Clip charging"],["Free APP","Wearfit"],["Material","ABS+ PC, TPU Strap"],["Dimension","Case: approx. 46.8 x 18 x 12 mm, Strap: approx. 245 x 15 x 2.5 mm"],["Weight","Approx. 20 g"]]],["Accessories",["USB charging station"]]]},{id:84,name:"SP-E01-BT-DF6",desc:"LED Light Bluetooth Speaker",cat:"speaker",size:null,n:3,secs:[["Features",["Loudspeaker: 5 Watts","Stereo sound (TWS)","Bluetooth V5.0","Bluetooth distance up to 10 meters","LED light with flame effect","IP65 waterproof","Integrated: 3.7V / 1500 mAh battery","Charging time: approx. 4-5 hours","Music playback time: about 4-5 hours","Up to 13-15 hours of LED light without music"]],["Specifications",[["Output","5 W"],["Frequency Range","20-20 K"],["Signal to Noise Ratio","> 75 dB"],["Power Supply","Built-in 1,500 mAh Li-ion battery"],["Bluetooth","5.0 (Supports Stereo Bluetooth Function with 2 x BT-DF6)"],["Connection","Micro-USB"],["Dimension","\u03C6 100 x 165 mm"],["Weight","Approx. 300 g"]]],["Accessories",["USB Cable, User\u2019s Manual"]]]},{id:102,name:"SB-E02-1830",desc:"Bluetooth Soundbar + HDMI (ARC)",cat:"speaker",size:null,n:6,secs:[["Features",["2.0 Channel soundbar","Output power: Max. 40 Watt PMPO (Full range speaker + bass extension)","Audio Input: HD-Input (ARC) / AUX-in / USB / BT / Optical input","LED indicator light","Remote control"]],["Specification",[["Power supply","DC 19V / 1.5A"],["Frequency response","60 Hz - 16 kHz"],["Signal-to-noise ratio","\u2265 80 dB"],["Dimensions","80.0 x 6.0 x 6.0 cm"],["Weight","Approx. 1.1 kg"],["Material","PVC"],["Color","Black"]]],["Accessories",["AUX-in Cable","AC Adaptor","Remote Control"]]]},{id:103,name:"SB-G01-SB201L",desc:"40W Bluetooth Soundbar + HDMI (ARC)",cat:"speaker",size:null,n:6,secs:[["Features",["Audio Input: AUX IN / USB / HDMI ARC","Output: 4 x 10 Watt (40W)","Speaker Units: 4 X 2.0\u201D Full Range","2.0-Channel speaker with metal grill","LED Digital Display","Remote Control"]],["Specifications",[["Output Power","4 x 10 Watt (40W)"],["Signal to Noise Ratio","\u2265 78dB"],["THD","\u2264 10%"],["Frequency Response","90 Hz - 15 kHz"],["USB Port","Yes (Up to 128 GB)"],["Power Supply","DC 18 V / 1.3 A"],["Dimension","75.0 x 5.8 x 6.0 cm"],["Weight","Approx. 1.35 kg"]]],["Accessories",["3.5 mm AUX Cable","3.5 mm Stereo to RCA Audio Cable","AC Adaptor","Remote Control","User\u2019s Manual"]]]},{id:104,name:"SB-G01-SB202C",desc:"Bluetooth Soundbar w/ Wireless Subwoofer",cat:"speaker",size:null,n:6,secs:[["Features",["2.1-channel soundbar + wireless subwoofer","Output power: 4 x 10 watts (40W)","Audio input: AUX / USB / Optical input",'Loudspeakers: 4 X 2" full range + 5" Subwoofer',"Connection to the subwoofer: Wireless","LED display: Red 4-digit display","Remote control"]],["Specifications",[["Output Power","40 W"],["Signal to Noise Ratio","\u2265 78 dB"],["THD","< 13%"],["Frequency Response","70 Hz - 15 kHz"],["USB Port","Yes (Up to 128 GB)"],["Power Supply","DC 12 V / 1 A"],["Soundbar Dimension","75.0 x 6.1 x 6.0 cm"],["Soundbar Weight","Approx. 1.34 kg"],["Subwoofer Dimension","20.0 x 20.0 x 25.0 cm"],["Subwoofer Weight","Approx. 2.04 kg"]]],["Accessories",["RCA Cable","Line-in Cable","2 x AC Adaptor","Remote Control + Battery","User\u2019s Manual"]]]},{id:132,name:"SP-G03-A20",desc:"Bluetooth Speaker",cat:"speaker",size:null,n:3,secs:[["Specifications",[["Housing","Aluminum"],["Memory Card Slot","For microSD card up to 32 GB"],["Output","Max. 3 Watt (4 \u03A9)"],["Frequency Range","150 - 18,000 Hz"],["Signal to Noise Ratio","\u2265 78 dB"],["Power Supply","Built-in 300 mAh Li-ion battery"],["Bluetooth","5.0 (Supports Stereo Bluetooth Function with 2 x Speaker)"],["Connection","Micro-USB, AUX-IN (3.5 mm)"],["Dimension","68 x 68 x 54.2 mm (L x W x H)"],["Weight","Approx. 200 g"]]],["Accessories",["USB Cable, AUX-IN Cable, Wrist Strap, User\u2019s Manual"]]]},{id:83,name:"HA-K03-FP119",desc:"Stand Mixer, Double Blade",cat:"home",size:null,n:5,secs:[["Features",["All-in-one","Chop, mix, puree","Make breadcrumbs, ice crush, smoothie yourself","One-touch operation","Double blades"]],["Features",["300 watts of power","One-Touch operation for precise control","Stainless steel double blades","Splash guard","Non-slip base","Easy cleaning","Dimensions: 11.7 x 11.7 x 25.3 cm","Weight: Approx. 1.06 kg"]],["Accessories",["700 ml plastic container, stainless steel blade set"]]]},{id:85,name:"HA-F01-R210",desc:"Robot Vacuum Cleaner",cat:"home",size:null,n:6,secs:[["Specifications",["Obstacle detection through anti-collision sensors","Safety technology through anti-fall sensors","Independent charging function","Operating time up to 120 minutes","2000 Pa output","Sweeping function with a main brush + 2 three-armed side brushes","Random cleaning mode with an irregular path","Large 600 ml dust container","Infrared sensors: Anti-collision / Anti-fall","Automatic climbing up to 15 mm","2500 mAh lithium battery with floor charging station - Automatic return","Suitable for smooth floors and carpets","Very quiet: Noise less than 65dB","Flat and slim with the dimensions \xF8 33 cm x 7.6 cm (including wheels)"]],["Accessories",["Charging Station + AC Adaptor","Remote Control","1 Set x Side Brushes","1 x HEPA Filter","Cleaning Brush"]]]},{id:86,name:"HA-F01-R330",desc:"Smart Robot Vacuum Cleaner + Mopping",cat:"home",size:null,n:6,secs:[["Specifications",["In just a few steps, the vacuum robot turns into a mopping robot that independently wipes and mops the floor throughout the room with water and a microfiber cloth.","Level safety technology","Obstacle detection","Gyro navigation measures the rotary movements from the charging station","Operating time up to 120 minutes","2000 Pa output","Sweeping function with a main brush + 2 three-armed side brushes","4 cleaning modes: Zigzag (driving in straight paths), Spot (spots), Corners, One-room mode","WLAN mode + Smart Control app with free Tuya Smart app","Intelligent navigation in space thanks to modern gyroscope technology","Large 600 ml dust container / 350 ml water tank","Sensors: Anti-fall / Gyroscope / Anti-collision (2 mechanical + 9 infrared) / Distance sensor / Dirt container sensor / Sensor for virtual wall / 4 sets of infrared sensors","HEPA filter technology","Automatic climbing up to 15 mm","2500 mAh lithium battery with floor charging station - Automatic return","Suitable for smooth floors and carpets","Very quiet: Noise less than 65 dB","Flat and slim with the dimensions \xF8 33 cm x 7.6 cm (including wheels)"]],["Accessories",["350ml Water Tank","2 x Mopping Pad","Charging Station + AC Adaptor","Remote Control","2 Set x Side Brushes","2 x HEPA Filter","Cleaning Brush"]]]},{id:97,name:"HA-B01-BKJ-5",desc:"Air Purifiers (CADR 40 m3/h, 17W)",cat:"home",size:null,n:4,secs:[["Features & specification",["Filter types: Prefilter, HEPA filter, activated carbon filter","HEPA filter type: H14 (99.9% filtration of viruses, pollen & all microorganisms)","Ionization function","Aroma therapy function","Touch control panel","3 fan speeds","Filter change display","CADR: 40 m3/h","Power: 17 Watt","Noise level: \u2264 55 dB","Electric voltage: 220 V - 240 V","Dimensions: Approx. \xF8 170 mm x 230 mm"]],["The air is cleaned in four steps:",["A pre-filter binds and removes large particles and dirt. The active charcoal filter absorbs odors and volatile organic compounds.","The ionization system electrically charges harmful particles. As a result, they combine, become heavier and can be absorbed more quickly.","Viruses, bacteria, pollen, dust particles, mold spores, smoke particles and animal hair, all of these air pollutants can cause breathing difficulties and other upsets, especially in children and the elderly."]]]},{id:98,name:"HA-B01-BKJ-15A",desc:"Air Purifiers (CADR 140 m3/h, 25W)",cat:"home",size:null,n:5,secs:[["Features & specification",["Filter types: Prefilter, HEPA filter, activated carbon filter","HEPA filter type: H14 (99.9% filtration of viruses, pollen & all microorganisms)","Ionization function","Touch control panel","3 fan speeds","Filter change display","CADR: 140 m3/h","Power: 25 Watt","Noise level: \u2264 60 dB","Electric voltage: 220 V - 240 V","Dimensions: Approx. \xF8 213 mm x 282 mm"]],["The air is cleaned in four steps:",["A pre-filter binds and removes large particles and dirt. The active charcoal filter absorbs odors and volatile organic compounds.","The ionization system electrically charges harmful particles. As a result, they combine, become heavier and can be absorbed more quickly.","Viruses, bacteria, pollen, dust particles, mold spores, smoke particles and animal hair, all of these air pollutants can cause breathing difficulties and other upsets, especially in children and the elderly."]]]},{id:99,name:"HA-H01-JAH6310",desc:"7L Stainless Automatic Sensor Trash Bin",cat:"home",size:null,n:3,secs:[["Features & specification",["Sensor-controlled lid opening without contact","Kick-to-open function","Plastic inner bucket with a capacity of 7 liters","Stainless steel case","Practical and hygienic waste disposal","Automatic closing after 5 seconds","Power switch on the back of the lid","Induction zone and screen","Battery compartment","Non-slip design in the base","Dimensions: Approx. 250 (L) x 250 (W) x 328 (H) mm","Weight: Approx. 2.15 Kg"]]]},{id:100,name:"HA-H01-JAH6311",desc:"20L Stainless Automatic Sensor Trash Bin",cat:"home",size:null,n:6,secs:[["Features & specification",["Sensor-controlled lid opening without contact","Kick-to-open function","Plastic trash bag holder","Capacity of 20 liters","Stainless steel case","Practical and hygienic waste disposal","Automatic closing after 5 seconds","Power switch on the back of the lid","Induction zone and screen","Battery compartment","Non-slip design in the base","Dimensions: Approx. 250 (L) x 250 (W) x 428 (H) mm","Weight: Approx. 2.54 Kg"]]]},{id:101,name:"HA-H01-JAH6313",desc:"25L Stainless Automatic Sensor Trash Bin",cat:"home",size:null,n:6,secs:[["Features & specification",["Sensor-controlled lid opening without contact","Kick-to-open function","Plastic trash bag holder","Capacity of 25 liters","Stainless steel case","Practical and hygienic waste disposal","Automatic closing after 5 seconds","Power switch on the back of the lid","Induction zone and screen","Battery compartment","Non-slip design in the base","Dimensions: Approx. 250 (L) x 250 (W) x 498 (H) mm","Weight: Approx. 2.6 Kg"]]]}];function Fs(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Vt;l.morphTargetsRelative=o;let c=0;for(let u=0;u<i.length;++u){let d=i[u],h=0,f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0,d=[];for(let h=0;h<i.length;++h){let f=i[h].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+u);u+=i[h].attributes.position.count}l.setIndex(d)}for(let u in r){let d=Vp(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(let u in a){let d=a[u][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<d;++h){let f=[];for(let y=0;y<a[u].length;++y)f.push(a[u][y][h]);let p=Vp(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function Vp(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=u.isInterleavedBufferAttribute?Dn:u.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),o=new Nn(a,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let d=l/t;for(let h=0,f=u.count;h<f;h++)for(let p=0;p<t;p++){let y=u.getComponent(h,p);o.setComponent(h+d,p,y)}}else a.set(u.array,l);l+=u.count*t}return s!==void 0&&(o.gpuType=s),o}var _S=new Float64Array(1),A2=new Int32Array(_S.buffer);function zp(i,e=Math.PI/3,t=1e-4){t=Math.max(t,Number.EPSILON);let n=i.index?i.toNonIndexed():i,s=n.attributes.position,r=s.count,a;if(s.isBufferAttribute===!0&&s.itemSize===3&&s.normalized===!1)a=s.array;else{a=new Float64Array(r*3);for(let E=0;E<r;E++)a[3*E+0]=s.getX(E),a[3*E+1]=s.getY(E),a[3*E+2]=s.getZ(E)}let o=Math.cos(e),l=(1+1e-10)/t,c=r/3,u=new Float64Array(c*3);for(let E=0;E<c;E++){let _=9*E,x=a[_+0],S=a[_+1],D=a[_+2],T=a[_+3],R=a[_+4],I=a[_+5],L=a[_+6],N=a[_+7],O=a[_+8],Y=L-T,W=N-R,Z=O-I,V=x-T,Q=S-R,j=D-I,he=W*j-Z*Q,Fe=Z*V-Y*j,X=Y*Q-W*V,xe=1/(Math.sqrt(he*he+Fe*Fe+X*X)||1);u[3*E+0]=he*xe,u[3*E+1]=Fe*xe,u[3*E+2]=X*xe}let d=new Int32Array(r),h=new Float64Array(r*3),f=1;for(;f<r*2;)f<<=1;let p=f-1,y=new Int32Array(f),m=0;for(let E=0;E<r;E++){let _=3*E,x=Math.trunc(a[_+0]*l),S=Math.trunc(a[_+1]*l),D=Math.trunc(a[_+2]*l),T=(Math.imul(x,73856093)^Math.imul(S,19349663)^Math.imul(D,83492791))&p;for(;;){let R=y[T];if(R===0){let L=3*m;h[L+0]=x,h[L+1]=S,h[L+2]=D,y[T]=m+1,d[E]=m++;break}let I=3*(R-1);if(h[I+0]===x&&h[I+1]===S&&h[I+2]===D){d[E]=R-1;break}T=T+1&p}}let g=new Int32Array(m+1);for(let E=0;E<r;E++)g[d[E]+1]++;for(let E=0;E<m;E++)g[E+1]+=g[E];let v=new Int32Array(r),A=g.slice(0,m);for(let E=0;E<c;E++){let _=3*E;v[A[d[_+0]]++]=E,v[A[d[_+1]]++]=E,v[A[d[_+2]]++]=E}let M=new Float32Array(r*3);for(let E=0;E<c;E++){let _=3*E,x=u[_+0],S=u[_+1],D=u[_+2];for(let T=0;T<3;T++){let R=_+T,I=d[R],L=0,N=0,O=0;for(let W=g[I],Z=g[I+1];W<Z;W++){let V=3*v[W],Q=u[V+0],j=u[V+1],he=u[V+2];x*Q+S*j+D*he>o&&(L+=Q,N+=j,O+=he)}let Y=1/(Math.sqrt(L*L+N*N+O*O)||1);M[3*R+0]=L*Y,M[3*R+1]=N*Y,M[3*R+2]=O*Y}}return n.setAttribute("normal",new Nn(M,3,!1)),n}var{PI:Xe,sin:gn,cos:Fn,abs:ds,hypot:mo,atan2:Gp,acos:MS,sqrt:qc,max:ps,min:Ot,round:fs}=Math,fi=(...i)=>new k(...i),st=(i,e={},t="")=>{let n=new $n({color:i,roughness:.5,metalness:0,...e});return n.name=t,n},rn=(i,e={},t="")=>{let n=new _i({color:i,roughness:.3,metalness:0,...e});return n.name=t,n},It=(i=13225170,e=.24)=>st(i,{metalness:1,roughness:e},"steel"),Xi=(i=526346)=>rn(i,{roughness:.12,clearcoat:1,clearcoatRoughness:.04},"gloss"),jh=(i=1579035)=>st(i,{roughness:.62,normalMap:yo(),normalScale:new Ae(.25,.25)},"rubber"),bS=new Va,lr={},Jp=i=>lr[i]??=(()=>{let e=bS.load(globalThis.__IMG?.["3d/"+i]||`img/3d/${i}.webp`);return e.colorSpace=yn,e.anisotropy=8,e})(),Yc=(i,e=1)=>rn(0,{emissive:16777215,emissiveMap:i,emissiveIntensity:e,roughness:.08,clearcoat:1,clearcoatRoughness:.03},"screen"),Yi=(i,e=1)=>st(0,{emissive:i,emissiveIntensity:e,roughness:.4},"glow"),Qh=new Set,xo="";function $p(i){i!==xo&&(xo=i,Qh.forEach(e=>e.redraw()))}var AS=(i,e)=>lr["mark"+i+e]??=(()=>{let t=Zt(1024,320,(n,s,r)=>di(n,xo,s/2,r/2,s*.96,190,{dark:i,weight:700,...e?{red:e}:{}}));return Qh.add(t),t})(),Kp=(i,[e,t,n,s],r)=>lr["art"+i]??=(()=>{let a=new Image;a.src=globalThis.__IMG?.["3d/"+i]||`img/3d/${i}.webp`;let o=i[1]==="a",l=o?1100:1440,c=o?688:810,u=Zt(l,c,d=>{if(!a.naturalWidth){d.fillStyle=i.endsWith("w")?"#fdf6f6":i.endsWith("r")?"#c4000f":"#0d0608",d.fillRect(0,0,l,c);return}if(d.drawImage(a,0,0,l,c),!xo)return;let h=e*l|0,f=t*c|0,p=n*l|0,y=s*c|0,m=d.getImageData(h,f,p,1).data,g=d.getImageData(h,f+y,p,1).data,v=d.createImageData(p,y);for(let A=0;A<y;A++)for(let M=0;M<p;M++)for(let E=0;E<4;E++)v.data[(A*p+M)*4+E]=m[M*4+E]+(g[M*4+E]-m[M*4+E])*A/y;d.putImageData(v,h,f),di(d,xo,h+p/2,f+y/2,p*.94,r*c,{dark:i.endsWith("w")?"#0b0b0c":"#fff",weight:700})});return Qh.add(u),a.onload=()=>u.redraw(),u})(),Vn=(i,e,t)=>{let n=new $n({map:AS(e,t),transparent:!0,roughness:.5,polygonOffset:!0,polygonOffsetFactor:-2});return n.name="decal",Se(new Xt(i,i*.3125),n)};function Zc(i,e,t,n,s=3){if(lr[i])return lr[i];let r=document.createElement("canvas");r.width=e,r.height=t;let a=r.getContext("2d",{willReadFrequently:!0});a.fillStyle="#808080",a.fillRect(0,0,e,t),n(a,e,t);let o=a.getImageData(0,0,e,t),l=a.createImageData(e,t),c=(d,h)=>o.data[((h+t)%t*e+(d+e)%e)*4]/255;for(let d=0;d<t;d++)for(let h=0;h<e;h++){let f=(c(h-1,d)-c(h+1,d))*s,p=(c(h,d+1)-c(h,d-1))*s,y=1/mo(f,p,1),m=(d*e+h)*4;l.data[m]=(f*y*.5+.5)*255,l.data[m+1]=(p*y*.5+.5)*255,l.data[m+2]=(y*.5+.5)*255,l.data[m+3]=255}a.putImageData(l,0,0);let u=new Zs(r);return u.wrapS=u.wrapT=ss,u.anisotropy=8,lr[i]=u}var Wp=7,go=()=>(Wp=Wp*16807%2147483647)/2147483647,yo=()=>Zc("grain",128,128,(i,e,t)=>{for(let n=0;n<5e3;n++){let s=96+go()*64|0;i.fillStyle=`rgb(${s},${s},${s})`,i.fillRect(go()*e,go()*t,1.4,1.4)}},1.2),ES=()=>Zc("brush",256,256,(i,e,t)=>{for(let n=0;n<1800;n++){let s=100+go()*56|0;i.fillStyle=`rgba(${s},${s},${s},.5)`,i.fillRect(go()*e,0,1,t)}},.8),qi=(i,e,t)=>{let n=i.clone();return n.repeat.set(e,t),n.needsUpdate=!0,n},jp=()=>Zc("holes",64,64,i=>{i.fillStyle="#202020";for(let[e,t]of[[16,16],[48,48]])i.beginPath(),i.arc(e,t,11,0,7),i.fill()},3),Qp=(i,e,t)=>lr[t]??=(()=>{let n=Zt(64,64,s=>{s.fillStyle=i,s.fillRect(0,0,64,64),s.fillStyle=e;for(let[r,a]of[[16,16],[48,48]])s.beginPath(),s.arc(r,a,10,0,7),s.fill()});return n.wrapS=n.wrapT=ss,n})(),wS=(i,e,t)=>Zc(i,128,128,(n,s,r)=>{n.lineWidth=s/e*.5,n.strokeStyle="#303030";for(let a=-e;a<e*2;a++)n.beginPath(),n.moveTo(a*s/e,0),n.lineTo(a*s/e+t*s,r),n.stroke()},2),Se=(i,e,t=0,n=0,s=0)=>{let r=new Ft(i,e);return r.position.set(t,n,s),r},Bt=(i,e,t,n,s,r,a,o,l=5)=>Se(new Ai(i,e,t,l,Ot(n,i/2-.001,e/2-.001,t/2-.001)),s,r,a,o),Kt=(i,e,t,n,s,r,a,o=64)=>Se(new pn(i,e,t,o),n,s,r,a),Xc=(i,e,t,n=14,s=Bn)=>{let r=new s,a=i/2,o=e/2;return t=Ot(t,a,o),r.moveTo(a,-o+t),r.lineTo(a,o-t),r.absarc(a-t,o-t,t,0,Xe/2),r.lineTo(-a+t,o),r.absarc(-a+t,o-t,t,Xe/2,Xe),r.lineTo(-a,-o+t),r.absarc(-a+t,-o+t,t,Xe,Xe*1.5),r.lineTo(a-t,-o),r.absarc(a-t,-o+t,t,Xe*1.5,Xe*2),r},cr=(i,e=.6)=>zp(i,e),Rt=(i,e,t,n,s=.1,r=5,a=16)=>{s=Ot(s,n/2-.001);let o=new Rn(Xc(i-2*s,e-2*s,ps(t-s,.01)),{depth:n-2*s,bevelEnabled:!0,bevelSize:s,bevelThickness:s,bevelSegments:r,curveSegments:a});return o.translate(0,0,-n/2+s),cr(o)},Jc=(i,e,t,n,s,r=.04)=>{let a=Xc(i-2*r,e-2*r,ps(t-r,.01));a.holes.push(Xc(i-2*n+2*r,e-2*n+2*r,ps(t-n,.02),14,Hi));let o=new Rn(a,{depth:s-2*r,bevelEnabled:!0,bevelSize:r,bevelThickness:r,bevelSegments:3,curveSegments:16});return o.translate(0,0,r),cr(o)},ed=(i,e,t)=>{let n=new Ks(Xc(i,e,t),20),s=n.attributes.position,r=n.attributes.uv;for(let a=0;a<s.count;a++)r.setXY(a,s.getX(a)/i+.5,s.getY(a)/e+.5);return n},$t=(i,e=128,t=.5)=>cr(new cs(i.map(n=>new Ae(...n)),e),t),vo=i=>i.rotateX(Xe/2);function TS(i,e,t=96,n=10){let s=[];for(let l=0;l<=n;l++){let c=1-l/n;s.push(new Ae(i*c,e*(1-c*c)))}let r=new cs(s,t);vo(r);let a=r.attributes.position,o=r.attributes.uv;for(let l=0;l<a.count;l++)o.setXY(l,a.getX(l)/(2*i)+.5,a.getY(l)/(2*i)+.5);return r.computeVertexNormals(),r}var td=(i,e,t,n,s=.03)=>{let r=[];for(let o=0;o<e*6;o++){let l=o/(e*6)*Xe*2;r.push(new Ae(Fn(l),gn(l)).multiplyScalar(i-t*(.5-.5*Fn(l*e))))}let a=new Rn(new Bn(r),{depth:n-2*s,bevelEnabled:!0,bevelSize:s,bevelThickness:s,bevelSegments:2});return a.translate(0,0,s-n/2),cr(a,.7)};function So(i,e=.02){let t=[],n=[],s=[],r=0,a=(c,u)=>{let d=Ot(u*.42,.12),h=[],f=c/2;for(let y=0;y<=10;y++){let m=y/10*2-1,g=m*(f-d);h.push([g,e*c*(1-m*m)])}let p=(y,m,g)=>{for(let v=1;v<6;v++){let A=g-v/6*Xe/2;h.push([y+d*Fn(A),m+d*gn(A)])}};return p(f-d,-d,Xe/2),h.push([f,-d],[f,-u+d]),p(f-d,-u+d,0),h.push([f-d,-u]),h.push([-f+d,-u]),p(-f+d,-u+d,-Xe/2),h.push([-f,-u+d],[-f,-d]),p(-f+d,-d,Xe),h},o=0;i.forEach((c,u)=>{u&&(r+=mo(c.y-i[u-1].y,c.z-i[u-1].z));let d=a(c.w,c.t);o=d.length,d.forEach(([h,f],p)=>{t.push(h,c.y+c.ny*f,c.z+c.nz*f),n.push(p<=10?h:h+9,r)})});for(let c=0;c<i.length-1;c++)for(let u=0;u<o;u++){let d=c*o+u,h=c*o+(u+1)%o,f=d+o,p=h+o;s.push(d,h,f,h,p,f)}for(let[c,u]of[[0,1],[(i.length-1)*o,0]])for(let d=1;d<o-1;d++)u?s.push(c,c+d+1,c+d):s.push(c,c+d,c+d+1);let l=new Vt;return l.setAttribute("position",new mt(t,3)),l.setAttribute("uv",new mt(n,2)),l.setIndex(s),l.computeVertexNormals(),l}function em(i,e,t,n,s=150){let r=Math.asin(Ot(.98,(i+.25)/t)),a=-(e-.12)+n*Fn(r),o=[fi(0,i-.3,e+.02),fi(0,i,e)];for(let u=0;u<=26;u++){let d=r+(2*Xe-2*r)*u/26;o.push(fi(0,t*gn(d),-a+n*Fn(d)))}o.push(fi(0,-i,e),fi(0,-i+.3,e+.02));let l=new Js(o,!1,"centripetal"),c=[];for(let u=0;u<=s;u++){let d=l.getPointAt(u/s),h=l.getTangentAt(u/s),f=-h.z,p=h.y;f*d.y+p*(d.z+a)<0&&(f=-f,p=-p),c.push({y:d.y,z:d.z,ny:f,nz:p,ty:h.y,tz:h.z,f:u/s})}return c.len=l.getLength(),c.back=-a-n,c}var ms=(i,e,t=0)=>(i.position.set(i.position.x,e.y+e.ny*t,e.z+e.nz*t),i.quaternion.setFromRotationMatrix(new Mt().makeBasis(fi(1,0,0),fi(0,e.ty,e.tz),fi(0,e.ny,e.nz))),i);function tm(i,e,{w0:t,w1:n,t0:s=.32,t1:r=.22,mat:a,metal:o,hole:l=328966,keepers:c=2,buckle:u=!0,crown:d=.03,shape:h}){let f=_=>{let x=Ot(_,1-_)*2,S=Ot(1,x/.55);return(t+(n-t)*S*S*(3-2*S))*(h?h(_):1)},p=_=>s+(r-s)*Ot(1,Ot(_,1-_)*2/.4);i.add(Se(So(e.map(_=>({..._,w:f(_.f),t:p(_.f)})),d),a));let y=e.length-1,m=_=>e[fs(_*y)];if(!u)return;let g=e.filter(_=>_.f>.27&&_.f<.5).map(_=>({..._,y:_.y+_.ny*(r+.02),z:_.z+_.nz*(r+.02),w:f(_.f)*.97*Ot(1,.55+.45*qc(Ot(1,(_.f-.27)/.025))),t:r}));i.add(Se(So(g,d),a));for(let _ of[.335,.372].slice(0,c)){let x=Se(Rt(n+.22,.5,.08,r*2+.3,.07),a);i.add(ms(x,m(_),0))}let v=m(.475),A=new et;A.add(Se(Jc(n+.44,.92,.2,.15,.2,.05),o));let M=Bt(.15,.84,.12,.05,o,0,0,.16);A.add(M),ms(A,v,.12),i.add(A);let E=st(l,{roughness:.9},"hole");for(let _=0;_<7;_++){let x=Se(Rt(.42,.17,.08,.03,.01,1,6),E);i.add(ms(x,m(.53+_*.032),.008+d*n))}}function CS(i,e,t,n,s){let r=[],a=[],o=fs(e.len/.62),l=e.length-1,c=(f,p,y,m,g)=>{let v=new an;v.position.x=p,ms(v,y,g),v.updateMatrix(),f.applyMatrix4(v.matrix),m.push(f)};for(let f=0;f<o;f++){let p=(f+.5)/o,y=e[fs(p*l)],m=e[fs(Ot(1,(f+1)/o)*l)],g=Ot(p,1-p)*2,v=t*(1-.16*Ot(1,g/.6));if(!(p>.43&&p<.57)){c(new Ai(v*.4,.5,.3,4,.09),0,y,r,-.14);for(let M of[-1,1])c(new Ai(v*.285,.58,.3,4,.07),M*v*.35,m,a,-.15)}}i.add(Se(Fs(r),n),Se(Fs(a),s));let u=e[fs(.5*l)],d=Se(Rt(t*.86,2.7,.12,.36,.1),s);i.add(ms(d,u,-.12));let h=Vn(1.1,"#5a5c62","#8a1a22");h.rotation.set(0,0,0),ms(h,u,.075),h.rotateZ(Xe),i.add(h)}function RS(i,e,t,n,s,r,a=.07){let o=[e+t,n],l=mo(...o),c=Gp(o[1],o[0])-MS(Ot(1,i/l)),u=[],d=(A,M,E,_,x)=>{for(let S=1;S<=x;S++)u.push([A+(E-A)*S/x,M+(_-M)*S/x])};for(let A=0;A<=20;A++){let M=c*A/20;u.push([i*Fn(M),i*gn(M)])}let h=u.at(-1),f=qc(i*i-e*e)-.06;d(...h,o[0],o[1]-.1,14),u.push([o[0]-.05,o[1]-.02],[o[0]-.12,o[1]],[e+.1,n],[e+.02,n-.05]),d(e,n-.1,e,f,10);let p=Gp(f,e);for(let A=1;A<=12;A++){let M=p+(Xe/2-p)*A/12;u.push([mo(e,f)*Fn(M),mo(e,f)*gn(M)])}let y=u,m=[...y,...y.slice(0,-1).reverse().map(([A,M])=>[-A,M]),...y.slice(1).map(([A,M])=>[-A,-M]),...y.slice(1,-1).reverse().map(([A,M])=>[A,-M])],g=new Rn(new Bn(m.map(A=>new Ae(...A))),{depth:s-2*a,bevelEnabled:!0,bevelSize:a,bevelThickness:a,bevelSegments:4});g.translate(0,0,-s/2+a);let v=g.attributes.position;for(let A=0;A<v.count;A++){let M=ps(0,ds(v.getY(A))-i*.55);v.setZ(A,v.getZ(A)-r*M*M)}return cr(g,.55)}var nm=(i,e,t)=>{let n=new et;n.position.z=t,n.rotation.y=Xe,n.add(Se(vo($t([[0,.16],[e*.72,.15],[e*.8,.1],[e,.06],[e,-.1]])),Xi(789518))),n.add(Se(vo($t([[e*.62,.165],[e*.66,.17],[e*.68,.155]])),It(9080212)));for(let[s,r,a]of[[-.2,0,1495136],[.2,0,1495136],[0,0,2763312]]){let o=Se(new fn(.09,24),a===2763312?Xi(a):Yi(a,.9),s,r,.166);n.add(o)}for(let s of[-.18,.18])n.add(Kt(.07,.07,.05,It(14201956),s,-e*.5,.15).rotateX(Xe/2));i.add(n)},PS=(i,e,t,n,s,r)=>{let a=Se(td(t,26,t*.1,n,.03),s);if(a.rotation.y=Xe/2,a.position.x=e+n/2,i.add(a),i.add(Kt(t*.55,t*.7,.14,s,e-.04,0,0).rotateZ(Xe/2)),r){let o=Kt(t*.62,t*.62,.03,r,e+n,0,0);o.rotation.z=Xe/2,i.add(o)}};function fo(i,e){let t=new et,n=new et;t.add(n);let s=e.T,r=s/2,a=e.metal||It(4079168,.26),o=e.bracelet?It(13883099,.3):jh(e.colors?.[0].c??1513242);if(e.lug&&n.add(Se(RS(e.R*(e.lug.k||.97),e.lug.lx,e.lug.lw,e.lug.Ly,s*.56,e.lug.bend,.08),a)),n.add(Se(vo($t([[0,-r+.02],[e.R*.8,-r+.02],[e.R*.9,-r+.14],[e.R*.985,-s*.24],[e.R,-s*.1],[e.R,s*.16],[e.R*.985,s*.28],...e.rim||[[e.gr+.1,r-.02],[e.gr+.04,r],[e.gr,r-.03],[e.gr-.02,r-.1]]])),e.lug&&!e.rimM?a:e.rimM||a)),e.coin&&n.add(Se(td(e.R*1.02,60,.07,.22,.04).translate(0,0,r-.13),e.coin)),n.add(Se(TS(e.gr,e.rise??.05),Yc(Jp(String(i.id)),e.lum??1),0,0,r-.035)),e.crown&&PS(n,e.R*.97,e.crown[0],e.crown[1],e.crownM||a,e.cap),e.guard)for(let u of[-1,1])n.add(Bt(.34,.5,.4,.12,a,e.R*1,u*.55,-.02).rotateZ(-u*.5));if(e.ticks)for(let u=0;u<12;u++){let d=u/12*Xe*2,h=Se(new En(.035,.16,.012),st(657931,{roughness:.7}),(e.R+e.gr)/2*gn(d),(e.R+e.gr)/2*Fn(d),r-.022);h.rotation.z=-d,n.add(h)}nm(n,e.R*.62,-r+.02);let l=em(e.lug?e.lug.Ly-.12:e.R*.94,e.sz??-.12,e.a||3.15,e.b||2.7);e.bracelet?CS(n,l,e.bracelet,It(14869736,.12),o):tm(n,l,{w0:e.w0,w1:e.w1,mat:o,metal:e.buckle||It(12172483,.2),...e.strap||{}}),e.dress&&e.dress(n,l,o,a);let c=e.colors?.length>1?e.colors.map(u=>({c:u.c,set(){o.color.set(u.c),u.m!==void 0&&a.color.set(u.m)}})):null;return{g:t,body:n,colors:c,wear:!0,back:l.back,spots:[{k:"Display|Single Touch Display|Single touch Display",at:[e.R*.68,-e.R*.68,r-.1],n:[0,0,1]},{k:"Heart rate chip|G-Sensor",at:[0,0,-r-.1],n:[0,0,-1]},{k:"Battery",at:[e.R,0,0],n:[1,0,.15]},{k:"Material",at:[e.w0*.3,l[34].y,l[34].z],n:[.2,l[34].ny,l[34].nz]}]}}function po(i,e){let t=new et,n=new et;t.add(n);let s=e.T,r=s/2,a=e.metal,o=jh(e.colors?.[0].c??1513242);e.tail&&n.add(Se(Rt(e.tail.w,e.tail.h,e.tail.r,s*.62,.14),e.tail.m||o,0,0,-s*.1)),n.add(Se(Rt(e.W,e.H,e.r,s,e.bev??.22,7,24),a));let l=e.gw,c=e.gh;n.add(Se(Rt(l,c,e.gr,.14,.06,5,24),Xi(328966),e.gx||0,e.gy||0,r-.035)),n.add(Se(ed(l-.1,c-.1,e.gr-.05),Yc(Jp(String(i.id))),e.gx||0,e.gy||0,r+.037)),e.dress&&e.dress(n,a,o,r),nm(n,Ot(e.W,e.H)*.38,-r+.02);let u=em(e.sy??e.H/2-.02,e.sz??-.14,e.a||3.1,e.b||2.65);return tm(n,u,{w0:e.w0,w1:e.w1,mat:o,metal:e.buckle||It(10132900,.2),...e.strap||{}}),e.after&&e.after(n,u,o),{g:t,body:n,wear:!0,back:u.back,spots:[{k:"Display|Single Touch Display|Single touch Display",at:[e.W*.4,-e.H*.36,r],n:[0,0,1]},{k:"Heart rate chip|G-Sensor",at:[0,0,-r-.1],n:[0,0,-1]},{k:"Battery|GPS",at:[e.W/2,-.2,0],n:[1,0,.15]},{k:"Material",at:[e.w0*.3,u[36].y,u[36].z],n:[.2,u[36].ny,u[36].nz]}]}}var qp=i=>st(i,{roughness:.6,normalMap:qi(wS("twill",8,1),.8,.8)},"rubber"),DS={89:i=>fo(i,{R:2.18,T:1.08,gr:2.12,rise:.07,metal:It(14080478,.16),rimM:It(14080478,.16),coin:It(14277857,.16),lug:{k:1,lx:1.02,lw:.36,Ly:2.5,bend:.16},crown:[.3,.3],guard:1,bracelet:2,a:3.15,b:2.75}),91:i=>{let e=It(5789786,.34);return fo(i,{R:2.31,T:1.16,gr:1.84,rise:.04,metal:e,rim:[[2.22,.56],[1.96,.585],[1.88,.58],[1.84,.54],[1.82,.46]],ticks:1,lug:{lx:1.13,lw:.34,Ly:2.55,bend:.13},crown:[.24,.26],w0:2.2,w1:2,colors:[{c:1579035,m:5789786},{c:14277597,m:12172482}]})},92:i=>{let e=It(3289652,.28);return fo(i,{R:2.3,T:1.29,gr:2.2,rise:.06,metal:e,lug:{lx:1.14,lw:.36,Ly:2.68,bend:.15},crown:[.3,.28],cap:st(789518,{roughness:.4}),w0:2.24,w1:2,colors:[{c:1447449,m:3289652},{c:10989755,m:13027791}],dress(t,n,s){for(let r of[.055,.945])for(let a of[0,1]){let o=n[fs((r+(r<.5?1:-1)*a*.03)*150)],l=Se(Rt(a?2.1:.8,a?.06:.9,.03,.1,.03,2,6),s);ms(l,o,a?0:.055),t.add(l)}}})},93:i=>{let e=It(4079168,.2);return fo(i,{R:2.08,T:1.17,gr:2,rise:.11,rim:[[2.06,.42],[2.03,.47],[2,.46]],metal:e,lug:{k:.93,lx:1.02,lw:.17,Ly:2.16,bend:.1},crown:[.17,.1],w0:2,w1:1.9,a:3,b:2.6,colors:[{c:2303017,m:4079168},{c:14995382,m:14201996},{c:15382980,m:14395302}]})},87:i=>{let e=fo(i,{R:2.35,T:1.27,gr:2.27,rise:.1,rim:[[2.33,.46],[2.29,.52],[2.27,.5]],metal:rn(789518,{roughness:.22,clearcoat:.6}),w0:2.15,w1:2,sz:-.2,a:3.1,b:2.6,colors:[{c:1381655}]});return e.g.traverse(t=>{t.material?.name==="rubber"&&(t.material=qp(1381655))}),e},95:i=>po(i,{W:4.3,H:4.72,r:1,T:1.7,bev:.34,gw:3.72,gh:4.2,gr:.72,metal:st(2894894,{roughness:.42,metalness:.35}),tail:{w:2.9,h:5.7,r:.7,m:st(2368550,{roughness:.5,metalness:.3})},sy:2.75,sz:-.32,w0:2.3,w1:2,a:3.45,b:2.8,strap:{t0:.36,t1:.27},dress(e,t,n,s){e.add(Bt(.2,.8,.42,.09,rn(13637142,{roughness:.25,clearcoat:.6}),2.17,.85,0),Bt(.2,.8,.42,.09,It(5921632),2.17,-.75,0)),e.add(Se(Jc(4.02,4.5,.86,.13,.1,.03).translate(0,0,s-.07),It(4868944,.3)))},after(e,t){let n=jh(6121068);e.add(Se(So(t.filter(s=>s.f>.03&&s.f<.25||0).map(s=>({...s,w:.34,t:.1,y:s.y+s.ny*.1,z:s.z+s.nz*.1})),.02),n),Se(So(t.filter(s=>s.f>.76&&s.f<.97).map(s=>({...s,w:.34,t:.1,y:s.y+s.ny*.1,z:s.z+s.nz*.1})),.02),n))}}),96:i=>po(i,{W:3.8,H:4.4,r:1.08,T:1.04,bev:.42,gw:3.42,gh:4.02,gr:.9,metal:st(4868684,{metalness:.9,roughness:.34}),sy:2.12,sz:-.1,w0:2.75,w1:2.2,a:3,b:2.6,strap:{keepers:1,t0:.3,t1:.24},dress(e,t){let n=Se(td(.32,40,.03,.22,.03),t,1.98,.82,0);n.rotation.y=Xe/2,e.add(n);let s=Se(new wn(.22,.035,10,40),Yi(12587040,.5),2.1,.82,0);s.rotation.y=Xe/2,e.add(s),e.add(Bt(.06,1.1,.3,.03,t,1.89,-.65,0))}}),88:i=>po(i,{W:2.06,H:4.2,r:.46,T:1.1,bev:.3,gw:1.8,gh:3.62,gr:.22,gy:.02,metal:It(14080220,.22),sz:-.12,w0:2.02,w1:1.8,a:2.75,b:2.5,sy:2,strap:{keepers:1}}),90:i=>{let e=po(i,{W:2.27,H:4.17,r:.34,T:1.1,bev:.28,gw:2.12,gh:3.22,gr:.12,gy:.38,metal:rn(1052690,{roughness:.2,clearcoat:.5}),sz:-.12,w0:2,w1:1.85,a:2.75,b:2.5,sy:2,strap:{keepers:1},dress(t,n,s,r){t.add(Se(Rt(2.29,.82,.3,1.12,.28),st(15129803,{metalness:.85,roughness:.26}),0,-1.68,.02));let a=Zt(512,160,l=>{l.strokeStyle="#3a3630",l.lineWidth=6,l.lineJoin="round",l.beginPath(),[[20,80],[130,80],[150,60],[170,100],[190,40],[214,80],[238,80],[262,16],[290,146],[310,70],[330,80],[356,58],[376,96],[392,80],[492,80]].forEach(([c,u],d)=>d?l.lineTo(c,u):l.moveTo(c,u)),l.stroke()}),o=new $n({map:a,transparent:!0,polygonOffset:!0,polygonOffsetFactor:-2});o.name="decal",t.add(Se(new Xt(1.5,.47),o,0,-1.68,.5820000000000001))}});return e.g.traverse(t=>{t.material?.name==="rubber"&&(t.material=qp(1710621))}),e},94:i=>Xp(i,1.98,4.75,1.72,4.5),131:i=>Xp(i,1.92,4.75,1.62,4.36)};function Xp(i,e,t,n,s){return po(i,{W:n+.1,H:s+.1,r:(n+.1)/2,T:1.15,bev:.3,gw:n,gh:s,gr:n/2,metal:rn(855311,{roughness:.2,clearcoat:.7}),tail:{w:e,h:t+.34,r:e/2},sz:-.16,sy:t/2-.12,w0:1.62,w1:1.5,a:2.95,b:2.45,strap:{buckle:!1,t0:.3,t1:.22},after(r,a,o){for(let u=0;u<9;u++)r.add(ms(Kt(.09,.09,.03,st(263173,{roughness:1}),0,0,0,20),a[fs((.56+u*.028)*150)],.035)),r.children.at(-1).rotateX(Xe/2);let c=a.filter(u=>u.f>.28&&u.f<.52).map(u=>({...u,y:u.y+u.ny*.24,z:u.z+u.nz*.24,w:1.5,t:.22}));r.add(Se(So(c,.03),o)),r.add(ms(Se(Rt(2,.6,.12,.8,.16),o),a[fs(.31*150)],.02))}})}var im=(i,...e)=>{for(let[,t]of i.secs)for(let n of t)if(Array.isArray(n)&&e.some(s=>n[0].startsWith(s)))return n[1]};function IS(i){let e=i.size,t=[...(im(i,"Dimension")||"").matchAll(/(\d+)\s*\(W\)\s*x\s*(\d+)\s*\(D\)\s*x\s*(\d+)\s*\(H\)\s*\((with|without)/g)].map(j=>[j[4],+j[1]/10,+j[2]/10,+j[3]/10]),n=t.find(j=>j[0]==="without"),s=t.find(j=>j[0]==="with"),r=n?.[1]||e*2.24,a=n?.[3]||e*1.29,o=Ot(n?.[2]||7.6,9),l=s?ps(s[3]-a,3):e*.15,c=s?.[2]||e*.45,u=new et,d=new et;u.add(d),d.position.y=l+a/2;let h=st(1381914,{metalness:.55,roughness:.38},"frame"),f=st(2237222,{roughness:.6,metalness:.15,normalMap:qi(yo(),.05,.05)},"back"),p=st(328966,{roughness:.8}),y=e>60?.9:e>35?.8:.95,m=y+(e>35?.7:1.1),g=o/2;d.add(Se(Rt(r,a,.5,1.5,.18),h,0,0,g-.75));let v=Yc(Kp("tv-"+i.a,[.24,.25,.52,.3],.2));v.userData.k=1,d.add(Se(Rt(r-.5,a-.5,.35,.1,.03,2),Xi(394759),0,0,g)),d.add(Se(ed(r-2*y,a-y-m,.15),v,0,(m-y)/2,g+.1));let A=Vn(r*.062,"#d6d8dc","#ff2433");A.position.set(0,-a/2+m*.52,g+.11),A.scale.setScalar(Ot(1,m*.75/(r*.062*.3125))),d.add(A);let M=Se(new fn(.12,20),Yi(15073298,1.4),r*.46,-a/2+m*.5,g+.11);d.add(M);let E=r*(e>60?.62:.74),_=a*(e>60?.46:.62),x=-a*(e>60?.22:.13),S=o-1.5;d.add(Se(Rt(E,_,2.2,S+.5,Ot(1.2,S*.45),5),f,0,x,g-1.15-S/2)),d.add(Se(Rt(r-.7,a-.7,.5,.2,.05,2),f,0,0,g-1.52));let D=g-1.4-S,T=[],R=fs(E/1.6);for(let j=0;j<3;j++)for(let he=0;he<R;he++){if(ds(he-R/2)<2)continue;let Fe=new Ai(1,.22,.06,2,.03);Fe.translate((he-(R-1)/2)*1.6*.9,x+_*.36-j*.75,D),T.push(Fe)}d.add(Se(Fs(T),p));let I=e>60?20:e>39||e>30?10:5;d.add(Se(Rt(I*2+5,I*1.6+4,1,.5,.2),f,0,x-_*.06,D));for(let j of[-1,1])for(let he of[-1,1]){let Fe=Kt(.55,.55,.3,It(7040371,.4),j*I,x-_*.06+he*I*.66,D-.26,28);Fe.rotation.x=Xe/2,d.add(Fe);let X=Kt(.28,.28,.32,p,j*I,x-_*.06+he*I*.66,D-.27,20);X.rotation.x=Xe/2,d.add(X)}let L=-E*.36,N=new et;N.position.set(L,x-_*.1,D),N.rotation.y=Xe,d.add(N);let O=Ot(_*.62,20);N.add(Se(Rt(4.2,O,.5,.3,.1),st(723725,{roughness:.5}),0,0,.02));let Y=It(12106690,.3),W=O/8;["h","h","h","u","u","l","a","o"].forEach((j,he)=>{let Fe=O/2-W*(he+.5),X=Ot(1,W/1.7);if(j==="a"){let xe=Kt(.45*X,.45*X,1,Y,0,Fe,.5,24);xe.rotation.x=Xe/2,N.add(xe)}else N.add(Bt((j==="h"?1.7:j==="u"?1.4:1.6)*X,(j==="l"?1.3:.62)*X,.3,.08,Y,0,Fe,.16)),N.add(Bt((j==="h"?1.4:j==="u"?1.15:1.2)*X,(j==="l"?1:.36)*X,.31,.06,p,0,Fe,.17))});let Z=Vn(Ot(r*.12,12),"#8d9096","#d0202c");Z.rotation.y=Xe,Z.position.set(0,a*.36,g-1.63),d.add(Z),/DVD/i.test(i.name+i.desc)&&d.add(Bt(.3,13,.5,.1,st(394759),r/2-.02,-a*.05,g-1),Bt(.32,13.6,1.1,.2,f,r/2-.12,-a*.05,g-1));let V=e>80?It(5592925,.35):st(1710878,{metalness:.5,roughness:.4},"frame"),Q=(j,he,Fe,X,xe,pe,Ge,$)=>{let me=fi(j,he,Fe),$e=fi(X,xe,pe),Ee=me.distanceTo($e),Ze=Se(Rt(Ge,Ee+$,$*.45,$,$*.3),V);Ze.position.copy(me).lerp($e,.5),Ze.quaternion.setFromUnitVectors(fi(0,1,0),me.clone().sub($e).normalize()),u.add(Ze)};for(let j of[-1,1]){let he=j*r*(e>80?.44:.37);if(e>80)u.add(Bt(7,l+1.5,3.2,.8,V,he,l/2+.4,0),Bt(13,1.4,3,.5,V,he,.75,c*.3),Bt(13,1.4,3,.5,V,he,.75,-c*.3),Bt(3,1.3,c*.8,.5,V,he,.8,0));else{let Fe=e>45?2.2:2,X=e>35?1.1:1.5,xe=l*(e>60?1.1:.62);for(let pe of[-1,1])Q(he,l+1.6,0,he+j*xe,X*.5,pe*(c/2-1.2),Fe,X),u.add(Bt(Fe*.8,.3,2,.12,p,he+j*xe,.16,pe*(c/2-1.2)));u.add(Bt(Fe*1.5,2.4,3,.5,V,he,l+.9,0))}}return{g:u,body:d,act:{k:"power",on:!0,set(j){this.on=j,this.to=j?1:0}},tick(j){let he=this.act;he.to!==void 0&&(v.emissiveIntensity+=(he.to*v.userData.k-v.emissiveIntensity)*(1-Math.exp(-j*8)))},scr:v,W:r,H:a,spots:[{k:"Resolution",at:[r*.4,l+a*.82,g],n:[0,0,1]},{k:"Connector",at:[L,l+a/2+x,D-.4],n:[0,0,-1]},{k:"Output Power",at:[r*.3,l+1,g-1],n:[0,-.2,1]},{k:"Dimension",at:[r/2,l+a*.55,0],n:[1,0,0]}]}}function LS(i){let[e,t,n]=(im(i,"Dimension").match(/\d+(\.\d+)?/g)||[241,170,10]).slice(0,3).map(v=>v/10),s=[110,130].includes(i.id),r=i.id===111,a=e<21,o=new et,l=new et;o.add(l),l.position.y=t/2;let c=r?st(12830153,{metalness:.85,roughness:.38}):st(s?15330028:1842207,{roughness:.46,metalness:s?0:.2,normalMap:qi(yo(),.3,.3)}),u=n/2,d=a?.95:1.05;l.add(Se(Rt(e,t,d,n,Ot(n*.42,.34),7,20),c)),l.add(Se(Rt(e-.74,t-.74,d-.35,.08,.03,3,20),Xi(s?15921907:394759),0,0,u));let h=Ot(e-1.7,(t-1.9)*1.6),f=Yc(Kp("tab-"+i.a,[.57,.1,.4,.22],.13));l.add(Se(ed(h,h/1.6,.06),f,0,0,u+.042));let p=(v,A,M,E)=>{let _=new et;_.position.set(v,A,M*(u+(M>0?.042:0))),M<0&&(_.rotation.y=Xe),_.add(Kt(E*1.35,E*1.35,.08,It(7303543,.3),0,0,0,40).rotateX(Xe/2),Kt(E,E,.1,Xi(329228),0,0,0,40).rotateX(Xe/2)),l.add(_)};{let v=Se(new fn(.13,24),Xi(1052696),0,t/2-.5,u+.043);l.add(v)}let y=/rear/i.test(JSON.stringify(i.secs));y&&p(e/2-1.5,t/2-1.3,-1,.33);let m=Vn(e*.2,s||r?"#1b1b1e":"#d9dade",s||r?void 0:"#ff2433");m.rotation.y=Xe,m.position.z=-u-.005,l.add(m);let g=st(328966,{roughness:.9});for(let v=0;v<7;v++)for(let A of[-1,1])l.add(Bt(.11,.75,.04,.05,g,A*(e*.36)+(v-3)*.24,-t*.4,-u,2));return l.add(Bt(.12,1.7,n*.3,.05,c,e/2,t*.22,0),Bt(.12,.7,n*.3,.05,c,e/2,t*.34,0)),l.add(Bt(.1,.85,.3,.08,g,e/2,-t*.1,0),Kt(.18,.18,.1,g,e/2,-t*.22,0,24).rotateZ(Xe/2)),{g:o,body:l,scr:f,lean:-.22,colors:null,spots:[{k:"Display Size|Display",at:[e*.41,t*.52,u],n:[0,0,1]},y?{k:"Camera",at:[e/2-1.5,t-1.3,-u],n:[0,0,-1]}:{k:"Camera",at:[.75,t-.5,u],n:[0,0,1]},{k:"Operating System",at:[-e*.25,t*.3,u],n:[0,0,1]},{k:"Connector|Connectivity|Connection|External Expansion",at:[e/2,t*.4,0],n:[1,0,0]}]}}function Jh(i,e,t,{caps:n=!0,light:s=!1}={}){let r=new et,a=rn(1052691,{roughness:.3,clearcoat:.5},"shell"),o=Rt(t,e,1.3,i,.3,4,14);o.rotateY(Xe/2),r.add(Se(o,a,0,e/2+.3,0));let l=st(1776415,{roughness:.55,metalness:.5,map:qi(Qp("#8a8a92","#0a0a0c","mh"),1,1),normalMap:qi(jp(),1,1)},"grill"),c=Rt(i-2.4,e-1.5,.7,.5,.2,3,10),u=c.attributes.uv,d=c.attributes.position;for(let v=0;v<d.count;v++)u.setXY(v,d.getX(v)*2.2,d.getY(v)*2.2);r.add(Se(c,l,0,e/2+.3,t/2-.14));let h=Rt(i-2.4,t*.72,.8,.1,.04,2,10),f=h.attributes.uv,p=h.attributes.position;for(let v=0;v<p.count;v++)f.setXY(v,p.getX(v)*2.2,p.getY(v)*2.2);let y=Vn(4.4,"#e6e7ea","#ff2433");y.position.set(i*.4,e/2+.3,t/2+.115),r.add(y);let m=Se(new fn(.14,20),Yi(15073298,2),-i*.43,e/2+.3,t/2+.115);if(r.add(m),s){let v=Zt(256,96,M=>{M.fillStyle="#ff3b30",M.font="700 80px ui-monospace,monospace",M.textAlign="center",M.textBaseline="middle",M.fillText("bt",128,52)}),A=new $n({color:0,emissive:16777215,emissiveMap:v,emissiveIntensity:1.6,transparent:!0,alphaMap:v});A.name="glow",r.add(Se(new Xt(3.2,1.2),A,0,e/2+.3,t/2+.115))}if(n)for(let v=0;v<4;v++){let A=Kt(.42,.42,.16,st(2829361,{roughness:.35,metalness:.4}),i/2+.02,e/2+.3+(1.5-v)*1.12,0,32);A.rotation.z=Xe/2,r.add(A)}for(let v of[-.36,.36])r.add(Bt(6,.4,t*.6,.15,st(460552,{roughness:.9}),v*i,.2,0));let g=Se(Rt(12,e*.5,.4,.2,.08),st(394759,{roughness:.5}),0,e/2+.3,-t/2);return r.add(g),[-4,-2,0,2,4].forEach((v,A)=>r.add(A%2?Kt(.35,.35,.2,It(12106690),v,e/2+.3,-t/2-.1,24).rotateX(Xe/2):Bt(1.3,.6,.2,.08,It(12106690),v,e/2+.3,-t/2-.1))),r}var FS={102:()=>({g:Jh(80,6,6),spots:$h(80,6,6)}),103:()=>({g:Jh(75,5.8,6,{light:!0}),spots:$h(75,6,6)}),104:()=>{let i=new et,e=Jh(75,6.1,6,{light:!0});e.position.z=13,i.add(e);let t=new et;t.position.set(-24,0,-8),i.add(t);let n=st(1513242,{roughness:.68,normalMap:qi(yo(),.4,.4)},"wood");t.add(Bt(20,25,20,.6,n,0,14.6,0));for(let l of[-7.4,7.4])for(let c of[-7.4,7.4])t.add(Kt(1.1,.9,2.2,It(13817306,.18),l,1.1,c,40));let s=Se(vo($t([[2.6,-1.6],[2.7,0],[3.1,.32],[3.5,.3],[3.6,0]])),Xi(1052691),0,19.4,-10);s.rotation.y=Xe,t.add(s);let r=Se(new fn(2.65,40),st(0,{roughness:1}),0,19.4,-10.01);r.rotation.y=Xe,t.add(r);let a=Vn(6,"#c9cbd0","#ff2433");a.position.set(0,5.4,10.02),t.add(a);let o=Se(Rt(9,8,.4,.2,.06),st(657932,{roughness:.45}),0,8,-10);return t.add(o),{g:i,spots:[...$h(75,6,6,13).slice(0,2),{k:"Dimension|Dimensions",at:[-24,21,2],n:[0,.2,1]},{k:"Bluetooth|Weight",at:[20,6.4,13],n:[0,1,.3]}]}},132:()=>{let i=new et,e=st(1513242,{metalness:.8,roughness:.36,normalMap:qi(yo(),.6,.6)},"alu"),t=Rt(6.8,6.8,1.25,5.3,.16,4,16);t.rotateX(-Xe/2),i.add(Se(t,e,0,2.85,0));let n=Rt(6.3,6.3,1.05,.3,.08,3,14),s=n.attributes.uv,r=n.attributes.position;for(let u=0;u<r.count;u++)s.setXY(u,r.getX(u)*1.25,r.getY(u)*1.25);n.rotateX(-Xe/2),i.add(Se(n,st(1776415,{roughness:.6,metalness:.5,map:qi(Qp("#77777e","#070708","mh2"),1,1),normalMap:qi(jp(),1,1)}),0,5.46,0));let a=Jc(6.62,6.62,1.18,.14,.12,.03);a.rotateX(-Xe/2),i.add(Se(a,It(14869736,.15),0,5.44,0));let o=Vn(3.6,"#eceef1","#ff2433");o.position.set(0,2.6,3.41),i.add(o);let l=Vn(3.6,"#121214");l.position.set(0,2.6,3.411),l.visible=!1,i.add(l);let c=Vn(3.6,"#fdfdfe","#fdfdfe");return c.position.copy(o.position),c.visible=!1,i.add(c),i.add(Bt(6,.3,6,.1,st(460552,{roughness:.9}),0,.15,0)),i.add(Bt(1,.42,.1,.1,st(328966),-1.4,1.2,-3.4),Kt(.2,.2,.1,st(328966),0,1.2,-3.4,20).rotateX(Xe/2),Bt(.9,.22,.1,.06,st(328966),1.4,1.2,-3.4)),{g:i,colors:[[1513242,0],[13619670,1],[1615068,2],[14160246,2]].map(([u,d])=>({c:u,set(){e.color.set(u),o.visible=!d,l.visible=d===1,c.visible=d===2}})),spots:[{k:"Output",at:[0,5.7,0],n:[0,1,.2]},{k:"Bluetooth",at:[1.8,3.6,3.4],n:[0,0,1]},{k:"Connection",at:[0,1.2,-3.45],n:[0,0,-1]},{k:"Housing",at:[3.4,3,0],n:[1,0,0]}]}},84:()=>NS()},$h=(i,e,t,n=0)=>[{k:"Output Power|Output|Frequency response|Frequency Response",at:[-i*.2,e*.7,n+t/2],n:[0,0,1]},{k:"USB Port|Power supply|Power Supply",at:[0,e/2,n-t/2],n:[0,0,-1]},{k:"Dimension|Dimensions",at:[i/2,e*.7,n],n:[1,.1,0]},{k:"Weight",at:[i*.2,e+.2,n],n:[0,1,.2]}];function NS(){let i=new et,e=rn(855823,{roughness:.28,clearcoat:.7},"shell"),t=st(987409,{roughness:.42},"lattice"),n=It(15001322,.12),s=[[3.35,.7],[3.75,2],[4.35,4.2],[4.8,6.6],[5,8.8],[4.98,10.1]],r=new Js(s.map(([y,m])=>fi(y,m,0))),a=y=>{let m=r.getPoint(y);return[m.x,m.y]};i.add(Se($t([[0,0],[3.3,0],[3.5,.12],[3.52,.7],[3.3,.95],[3,.95]]),e)),i.add(Se($t([[4.7,9.75],[5.02,9.8],[5.06,10],[5.06,10.35],[5,10.5],[4.8,10.5]]),n)),i.add(Se($t([[4.9,10.45],[4.96,10.5],[4.9,11.6],[4.62,12.7],[4.25,13.5],[4.1,13.62],[3.7,13.5],[3.2,13.1],[1.9,12.95],[0,12.95]]),e)),i.add(Se($t([[2.9,13.12],[2.8,13.32],[2.5,13.3],[2,13.02],[.9,13.1],[0,13.5]]),st(1974306,{roughness:.3,metalness:.5}))),i.add(Se($t([[.25,14.6],[1.1,14.75],[1.6,15],[1.6,15.2],[0,15.2]]),n));for(let y=0;y<4;y++){let m=y*Xe/2+Xe/4,g=Bt(.55,1.6,.5,.15,e,3.75*Fn(m),14.1,3.75*gn(m));g.rotation.y=-m,i.add(g)}i.add(Se($t([[2.6,14.62],[3.9,14.6],[4.02,14.72],[3.9,15.05],[3.2,15.9],[2.3,16.38],[1.8,16.45],[1.7,16.35],[0,16.32]]),e)),i.add(Se($t([[1.72,16.4],[1.85,16.47],[1.95,16.42]]),n));{let y=Vn(2.2,"#cfd1d5","#ff2433");y.rotation.x=-Xe/2,y.position.set(0,16.335,0),i.add(y)}let o=34,l=(y,m,g)=>{let v=[];for(let A=0;A<y;A++){let M=[],E=[];for(let x=0;x<=o;x++){let S=x/o,[D,T]=a(S),R=A/y*Xe*2+m*S,I=.36/D*(1.05+.25*S);[[D+g,-I],[D+g+.05,0],[D+g,I],[D+g-.34,I],[D+g-.34,-I]].forEach(([N,O])=>M.push(N*gn(R+O),T,N*Fn(R+O)))}for(let x=0;x<o;x++)for(let S=0;S<5;S++){let D=x*5+S,T=x*5+(S+1)%5;E.push(D,T,D+5,T,T+5,D+5)}let _=new Vt;_.setAttribute("position",new mt(M,3)),_.setAttribute("uv",new mt(new Float32Array(M.length/3*2),2)),_.setIndex(E),_.computeVertexNormals(),v.push(_)}return Fs(v)};t.side=Yt,i.add(Se(l(9,1.25,0),t),Se(l(9,-1.25,-.12),t));let c=Zt(512,512,(y,m,g,v=0)=>{let A=y.createLinearGradient(0,g,0,0);A.addColorStop(0,"#ff6a00"),A.addColorStop(.35,"#ffb020"),A.addColorStop(.7,"#ff7a08"),A.addColorStop(1,"#5a1400"),y.fillStyle=A,y.fillRect(0,0,m,g);for(let M=0;M<26;M++){let E=M*97%m,_=g*(.35+.5*ds(gn(M*3.1+v*1.7))),x=40+40*ds(gn(M*1.9+v*2.3)),S=y.createRadialGradient(E,_,0,E,_,x*1.3);S.addColorStop(0,"rgba(255,238,140,.85)"),S.addColorStop(1,"rgba(255,150,20,0)"),y.fillStyle=S,y.save(),y.translate(0,_*0),y.fillRect(E-x*1.3,_-x*2,x*2.6,x*4),y.restore()}}),u=st(0,{emissive:16777215,emissiveMap:c,emissiveIntensity:1.5},"flame");i.add(Se(new pn(3.6,2.7,8.8,48,1,!0),u,0,5.3,0));let d=new Qs(16747038,60,40,1.8);d.position.set(0,5.5,0),i.add(d);let h=0,f=1,p=1;return{g:i,act:{k:"flame",on:!0,set(y){f=y?1:0,this.on=y}},tick(y){h+=y,p+=(f-p)*(1-Math.exp(-y*5)),c.redraw(h);let m=p*(1.35+.22*gn(h*9)*gn(h*5.3)+.12*gn(h*17));u.emissiveIntensity=m,d.intensity=45*m},spots:[{k:"Output",at:[0,13.9,3.4],n:[0,.3,1]},{k:"Power Supply",at:[3.4,.6,0],n:[1,0,0]},{k:"Bluetooth",at:[0,16.4,0],n:[0,1,.2]},{k:"Dimension",at:[-4.8,7.5,1.5],n:[-1,0,.4]}]}}function Kh(i){let e=new et,t=st(11843258,{metalness:1,roughness:.33,normalMap:qi(ES(),.12,.02)},"brushed"),n=st(1776414,{roughness:.42},"shell"),s=st(723725,{roughness:.8,side:Yt}),r=24.4,a=v=>v.rotateX(-Xe/2),o=i-5.6,l=Rt(r,r,4.6,o,.12,2,20);a(l);let c=l.attributes.position;for(let v=0;v<c.count;v++){let A=.95+.05*(c.getY(v)/o+.5);c.setX(v,c.getX(v)*A),c.setZ(v,c.getZ(v)*A)}e.add(Se(l,t,0,o/2+1.4,0)),e.add(Se(a(Rt(r*.955,r*.955,4.4,1.6,.3)),n,0,.8,0)),e.add(Se(a(Jc(r+.5,r+.5,4.8,3.4,3,.25)),n,0,i-4.3,0)),e.add(Se(new En(r*.72,.1,r*.72),st(131587,{roughness:1}),0,i-4.2,0));let u=new et;u.position.set(0,i-1.3,-r*.34),e.add(u);let d=st(2895153,{roughness:.4,metalness:.35});u.add(Se(a(Rt(r-2.6,r*.86,3.6,.9,.3)),d,0,.45,r*.36));let h=Se(a(Rt(r+.2,6.2,2.6,1.5,.35)),n,0,i-.95,-r*.5+3);e.add(h);let f=Se(a(Rt(7.6,2.6,1.2,.22,.08)),Xi(526346),0,1,r*.7);u.add(f);let p=Se(new fn(.28,24),Yi(15073298,1.5),0,1.13,r*.7);p.rotation.x=-Xe/2,u.add(p);let y=Vn(8,"#141416");y.position.set(0,i*.68,r*.493),e.add(y);let m=0,g=0;return{g:e,act:{k:"lid",on:!1,set(v){this.on=v,g=v?1:0}},tick(v){m+=(g-m)*(1-Math.exp(-v*5)),u.rotation.x=-1.45*m},open(v){m=g=v,u.rotation.x=-1.45*v},spots:[{t:0,at:[0,i+.2,r*.36],n:[0,1,.3]},{t:4,at:[r*.47,i*.5,0],n:[1,0,0]},{t:3,at:[0,i-3,r*.5],n:[0,.3,1]}]}}function Yp(i,e,t){let n=new et,s=i/2,r=rn(986898,{roughness:.24,clearcoat:.6},"shell"),a=rn(15790579,{roughness:.3,clearcoat:.35},"white");n.add(Kt(s*.945,s*.945,e-.9,r,0,e/2,0,96)),n.add(Se($t([[0,0],[s*.93,0],[s*.97,.2],[s*.97,.9],[s*.9,1]]),r)),n.add(Se($t([[s*.95,e-1.9],[s,e-1.6],[s*1,e-.5],[s*.97,e-.1],[s*.9,e],[s*.84,e-.25],[s*.82,e-.7],[0,e-.7]]),r));let o=[];for(let M=0;M<64;M++){let E=new Ai(s*.3,.5,.1,2,.04);E.rotateY(.5),E.translate(s*.69,e-.42,0),E.rotateY(M/64*Xe*2),o.push(E)}n.add(Se(Fs(o),st(1513242,{roughness:.4}))),n.add(Se($t([[0,e-.02],[s*.5,e-.04],[s*.54,e-.14],[s*.54,e-.6]]),r));let l=Se(new wn(s*.2,.05,8,60),Yi(5879807,1.6),0,e+0,0);l.rotation.x=Xe/2,n.add(l);let c=Vn(s*.7,"#dfe1e5","#ff2433");c.rotation.x=-Xe/2,c.position.set(0,e-.015,s*.36),n.add(c);let u=Xe*.8,d=e-2.6,h=s*u,f=1.3,p=M=>{let E=M.attributes.position,_=M.attributes.uv;for(let x=0;x<E.count;x++){let S=E.getX(x),D=E.getY(x),T=E.getZ(x);_&&_.setXY(x,S,D);let R=S/s,I=s+T;E.setXYZ(x,I*gn(R),D+d/2+f,I*Fn(R))}return M},y=(M,E,_,x,S=72,D=60)=>{let T=new Xt(M,E,S,D),R=T.attributes.position;for(let I=0;I<R.count;I++){let L=R.getX(I),N=R.getY(I),O=M/2-_,Y=E/2-_;if(ds(N)>Y){let Z=ds(N)-Y,V=O+qc(ps(0,_*_-Z*Z));L*=V/(M/2)}let W=Ot(1,Ot(M/2-ds(R.getX(I)),E/2-ds(N))/.35);R.setXYZ(I,L,N,x-.3*(1-qc(ps(0,1-(1-ps(0,W))**2))))}return T.computeVertexNormals(),T};for(let M of[0,1]){let E=new et;E.rotation.y=M*Xe+Xe/2;let _=p(y(h,d,s*.42,.22));_.computeVertexNormals(),E.add(Se(_,a)),n.add(E);let x=[],S=t?13:10,D=.52;for(let T=0;T<S;T++)for(let R=0;R<26;R++){let I=-h/2+1+R*D+T%2*D/2;if(!(ds(I)>h/2-1.1))for(let L of[1]){let N=-d/2+1.2+T*D,O=I/s,Y=new fn(.13,10);Y.translate(0,0,s+.232),Y.rotateY(O),Y.translate(0,N+d/2+f,0),x.push(Y)}}E.add(Se(Fs(x),st(2500395,{roughness:.9},"hole")))}let m=Se(new wn(.42,.06,8,40),Yi(16777215,1),0,2.6,s*.952);n.add(m);for(let M=0;M<4;M++)n.add(Se(new fn(.12,16),Yi(3837439,1.4),0,e*.42+M*1.1,s*.952));let g=1,v=1,A=0;return{g:n,act:{k:"air",on:!0,set(M){this.on=M,g=M?1:0}},tick(M){A+=M,v+=(g-v)*(1-Math.exp(-M*5)),l.material.emissiveIntensity=v*(1.5+.5*gn(A*2))},spots:[{t:0,at:[0,e,0],n:[0,1,.3]},{t:1,at:[s*.9,e*.2,s*.4],n:[.9,0,.4]},{t:2,at:[-s*.9,e*.6,s*.4],n:[-.9,0,.4]}]}}function Zp(i){let e=new et,t=16.5,n=7.6,s=rn(1052691,{roughness:.3,clearcoat:.5},"shell"),r=i?rn(16053750,{roughness:.22,clearcoat:.8},"white"):rn(657932,{roughness:.1,clearcoat:1},"gloss");e.add(Se($t([[0,.9],[t*.93,.9],[t*.985,1.5],[t,2.4],[t,5.6],[t*.985,6.4],[t*.95,6.9],[t*.9,6.95]]),i?US():s)),e.add(Se($t([[t*.965,6.55],[t*.955,6.95],[t*.93,7.25],[t*.9,7.36],[0,n-.15]]),r)),e.add(Se($t([[t*.975,6.5],[t*.985,6.62],[t*.965,6.78]]),It(12830412,.2)));let a=new et;e.add(a);{let f=Xe*1.02,p=new pn(t+.28,t+.28,3.7,90,1,!0,-f/2,f);a.add(Se(p,i?rn(15330028,{roughness:.35,side:Yt}):rn(1315863,{roughness:.35,side:Yt}),0,4.1,0));let y=new pn(t+.31,t+.31,1.7,40,1,!0,-.38,.76);a.add(Se(y,Xi(590339),0,4.2,0))}let o=[];for(let f of[-1,1])for(let p=0;p<4;p++)for(let y=0;y<9;y++){let m=new Ai(1.1,.34,.1,1,.04);m.translate(0,3+p*.7,t+.02),m.rotateY(Xe+f*(.42+y*.085)),o.push(m)}if(e.add(Se(Fs(o),st(526346,{roughness:.9}))),i){let f=Rt(8.6,13,1.1,.16,.06,3,12);f.rotateX(-Xe/2),e.add(Se(f,st(11118758,{roughness:.4,metalness:.35}),0,7.43,6.6));for(let p of[-1.3,1.3]){let y=Se(new wn(.7,.07,8,40),It(15527664,.2),p,7.52,9.6);y.rotation.x=Xe/2,e.add(y)}}else{let f=Rt(5.4,9.5,2.6,.12,.05,3,14);f.rotateX(-Xe/2),e.add(Se(f,st(1776415,{roughness:.3,metalness:.3}),0,7.42,8.2));let p=Kt(1.8,1.8,.4,It(10132900,.25),0,7.55,5.6,60);e.add(p);let y=Se(new wn(1.25,.07,8,50),Yi(16777215,1.1),0,7.77,5.6);y.rotation.x=Xe/2,e.add(y);for(let m of[9.1,11]){let g=Se(new wn(.42,.05,8,30),Yi(16777215,.8),0,7.5,m);g.rotation.x=Xe/2,e.add(g)}}let l=Vn(9,i?"#141416":"#e8e9ec",i?void 0:"#ff2433");l.rotation.x=-Xe/2,l.position.set(0,7.5,-5.4),e.add(l);let c=st(1315862,{roughness:.8});for(let f of[-1,1]){let p=Kt(3.3,3.3,1.8,c,f*11,3.3,0,40);p.rotation.z=Xe/2,e.add(p)}e.add(Kt(1.2,1.2,1.5,c,0,1.2,11,30).rotateZ(Xe/2));let u=[-1,1].map(f=>{let p=new et;p.position.set(f*11.2,.75,10.6);let y=st(2895153,{roughness:.8}),m=st(15311386,{roughness:.5});p.add(Kt(1.3,1.3,.6,m,0,.1,0,30));for(let g=0;g<3;g++)for(let v=0;v<7;v++){let A=new et;A.rotation.y=g*Xe*2/3+(v-3)*.045;let M=Se(new pn(.045,.03,7,6),y,4.4,-.25,0);M.rotation.z=Xe/2-.05,A.add(M),p.add(A)}return e.add(p),p}),d=0,h=0;return{g:e,brushes:u,act:{k:"clean",on:!1,set(f){this.on=f,h=f?1:0}},tick(f){d+=(h*9-d)*(1-Math.exp(-f*3)),u[0].rotation.y+=d*f,u[1].rotation.y-=d*f},spots:[{t:0,at:[0,7.7,5.6],n:[0,1,.2]},{t:1,at:[0,4.2,16.8],n:[0,0,1]},{t:2,at:[-11.2,1,12],n:[-.4,.2,.9]}]}}var US=()=>rn(15330028,{roughness:.35,clearcoat:.3},"white");function BS(){let i=new et,e=rn(11012628,{metalness:.85,roughness:.26,clearcoat:.6},"red"),t=rn(16777215,{roughness:.04,transparent:!0,opacity:.22,clearcoat:1,side:Yt},"glass"),n=It(13619928,.2),s=rn(986898,{roughness:.3},"shell");i.add(Se($t([[0,.9],[4.4,.9],[4.75,1.2],[5.25,10.2],[5.35,10.8],[5.2,10.8],[5.1,10.2],[4.6,1.4],[0,1.1]]),t));for(let h=0;h<4;h++){let f=h*Xe/2+Xe/4;i.add(Kt(.75,.85,1,st(9277590,{roughness:.6}),4*Fn(f),.5,4*gn(f),24))}i.add(Se($t([[5.1,10.5],[5.65,10.6],[5.7,11.8],[5.4,12.4],[5,12.5],[0,12.5]]),rn(10462122,{roughness:.15,transparent:!0,opacity:.55,clearcoat:1},"glass"))),i.add(Se($t([[5,12.4],[5.25,12.5],[5.3,14.6],[5.1,14.8]]),n));let r=[];for(let h=0;h<360;h++){let f=h/360*Xe*2,p=5.12-.09*(.5-.5*Fn(f*60));r.push(new Ae(p*Fn(f),p*gn(f)))}let a=new Rn(new Bn(r),{depth:8,bevelEnabled:!0,bevelSize:.12,bevelThickness:.15,bevelSegments:3});a.rotateX(-Xe/2),i.add(Se(cr(a,.5),e,0,14.8,0)),i.add(Se($t([[5.2,22.9],[5.25,23.05],[5.2,23.5],[4.8,23.9],[4.1,24]]),s)),i.add(Se($t([[4.3,23.9],[4.2,24.35],[3.6,24.9],[2,25.2],[0,25.3]]),e));let o=new et;i.add(o),o.add(Kt(.55,.6,10.5,st(1710621,{roughness:.4}),0,6.6,0,32),Kt(1.1,1.3,1,st(1710621,{roughness:.4}),0,1.8,0,32));let l=It(14738150,.15);for(let[h,f,p]of[[2.6,0,.18],[6.6,Xe/2,-.18]])for(let y of[0,Xe]){let m=new Bn;m.moveTo(0,-.5),m.quadraticCurveTo(2.6,-.9,3.9,.5),m.quadraticCurveTo(2.2,.55,0,.55);let g=new Rn(m,{depth:.08,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:1});g.rotateX(-Xe/2+p);let v=Se(cr(g,.4),l,0,h,0);v.rotation.y=f+y,o.add(v)}let c=Vn(5.2,"#ffffff","#ffffff");{let h=c.geometry=new Xt(5.2,1.625,24,1),f=h.attributes.position;for(let p=0;p<f.count;p++){let y=f.getX(p)/5.16;f.setXYZ(p,5.28*gn(y),f.getY(p),5.28*Fn(y))}h.computeVertexNormals()}c.position.y=19,i.add(c);let u=0,d=0;return{g:i,act:{k:"blend",on:!1,set(h){this.on=h,d=h?1:0}},tick(h){u+=(d*26-u)*(1-Math.exp(-h*3)),o.rotation.y+=u*h},spots:[{t:5,at:[3.1,23.5,4.2],n:[.35,0,.94]},{t:7,at:[2,6.6,4.4],n:[.4,0,1]},{t:6,at:[0,25.3,0],n:[0,1,.2]},{t:9,at:[3.4,.6,3.4],n:[.7,0,.7]}]}}var OS={83:BS,85:()=>Zp(!0),86:()=>Zp(!1),97:()=>Yp(17,23),98:()=>Yp(21.3,28.2,!0),99:()=>Kh(32.8),100:()=>Kh(42.8),101:()=>Kh(49.8)};function sm(i){let e=(["vidaa","android","led"].includes(i.cat)?IS:i.cat==="tablet"?LS:DS[i.id]||FS[i.id]||OS[i.id])(i);if(e.wear){let n=new Un().setFromObject(e.g);e.g.children[0].position.y=-n.min.y,e.spots.forEach(s=>{s.at[1]-=n.min.y}),e.g.children[0].position.z=0}let t=new Set;return e.g.traverse(({material:n})=>{if(!n||t.has(n)||/screen|glow|flame|decal/.test(n.name))return;t.add(n);let s=n.color,r=.01;n.metalness<.5&&ps(s.r,s.g,s.b)<.05&&s.setRGB(s.r+r,s.g+r,s.b+r)}),e}var{PI:Mo,sin:nd,cos:id,tan:kS,abs:$c,hypot:_o,atan2:HS,asin:VS,max:gs,min:Kc,exp:ur,round:zS,floor:GS}=Math,ei=(i,e=0,t=1)=>Kc(t,gs(e,i)),na=(i,e,t)=>i+(e-i)*t,WS=i=>i*i*(3-2*i);function qS(i){let e=new ki;e.background=new rt(6974064);let t=(r,a,o,l,c,u)=>{let d=new Ft(new Xt(r,a),new Ut({color:new rt(16777215).multiplyScalar(u),side:Yt}));d.position.set(o,l,c),d.lookAt(0,0,0),e.add(d)};t(10,5,0,8,1,6),t(2.4,9,-8,2,3,7),t(2.4,9,8.5,2,1,6),t(14,3,0,3,-9,4),t(5,2,2,2.4,10,1.5),t(30,30,0,-9,0,.9);let n=new Ls(i),s=n.fromScene(e,.03).texture;return n.dispose(),e.traverse(r=>{r.geometry?.dispose(),r.material?.dispose()}),s}function XS(i,e){let n={minFilter:hn,magFilter:hn},s=new dn(384,384,n),r=new dn(384,384,n),a=new er(-1,1,1,-1,0,1),o=new nn({side:Yt,vertexShader:"varying float d; void main(){ gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); d=gl_Position.z*.5+.5; }",fragmentShader:"varying float d; void main(){ gl_FragColor=vec4(0.,0.,0.,pow(clamp(1.-d,0.,1.),1.6)); }"}),l=new nn({depthTest:!1,depthWrite:!1,uniforms:{t:{value:null},s:{value:new Ae}},vertexShader:"varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:"varying vec2 u; uniform sampler2D t; uniform vec2 s; void main(){ float a=0.,w=0.; for(int i=-9;i<=9;i++){ float k=exp(-float(i*i)/32.); a+=texture2D(t,u+s*float(i)).a*k; w+=k; } gl_FragColor=vec4(0.,0.,0.,a/w); }"}),c=new Ft(new Xt(2,2),l),u=new ki;c.frustumCulled=!1,u.add(c);let d=new Ut({map:s.texture,transparent:!0,opacity:.62,depthWrite:!1,toneMapped:!1,color:0}),h=new Ft(new Xt(1,1),d);return h.rotation.x=-Mo/2,h.renderOrder=-1,h.position.y=-.02,e.add(h),(f,p)=>{let y=f.getCenter(new k),m=f.getSize(new k),g=gs(m.x,m.z)*.5+gs(m.x,m.z)*.32,v=gs(m.y*.34,.8);a.left=a.bottom=-g,a.right=a.top=g,a.near=0,a.far=v,a.position.set(y.x,-.02,y.z),a.up.set(0,0,1),a.lookAt(y.x,1,y.z),a.updateProjectionMatrix(),h.visible=!1;let A=e.environment;e.environment=null,e.overrideMaterial=o;let M=[];p.traverse(x=>{(x.isLight||/decal|glow|glass/.test(x.material?.name||""))&&x.visible&&(M.push(x),x.visible=!1)});let E=i.getClearColor(new rt),_=i.getClearAlpha();i.setClearColor(0,0),i.setRenderTarget(s),i.clear(),i.render(e,a),e.overrideMaterial=null,M.forEach(x=>{x.visible=!0});for(let x of[2.4,1])l.uniforms.t.value=s.texture,l.uniforms.s.value.set(x/384,0),i.setRenderTarget(r),i.clear(),i.render(u,a),l.uniforms.t.value=r.texture,l.uniforms.s.value.set(0,x/384),i.setRenderTarget(s),i.clear(),i.render(u,a);i.setRenderTarget(null),i.setClearColor(E,_),e.environment=A,h.visible=!0,h.scale.set(g*2,g*2,1),h.position.x=y.x,h.position.z=y.z,h.scale.x*=-1}}function jc(i,{reduced:e=!1}={}){let t=new Kr({canvas:i,antialias:!0,alpha:!0,powerPreference:"high-performance"});t.toneMapping=Ya,t.setClearColor(16777215,0);let n=new ki,s=new un(26,1,.1,1e3),r=new Rs(16777215,1.6);n.environment=qS(t),r.position.set(-3,7,6),n.add(r);let a=XS(t,n),o=!1,l=!1,c=null,u=new Un,d=new k,h=new k,f=[],p=1,y=1,m={x:0,y:0,w:1,h:1},g=null,v=1,A=0,M=0,E=new k,_=new k,x={yaw:0,pitch:.2,zoom:1,t:new k},S={yaw:0,pitch:0,zoom:1,vy:0,vp:0,on:!1,idle:9,at:0,used:!1},D=0,T=0,R=!1,I=1,L=1,N=$=>$-zS($/(2*Mo))*2*Mo;function O(){if(!c)return;n.remove(c.g);let $=new Set;c.g.traverse(me=>{if(me.geometry?.dispose(),me.material&&!$.has(me.material)){$.add(me.material);for(let $e of["map","emissiveMap","normalMap","alphaMap"])me.material[$e]?.dispose();me.material.dispose()}}),c=null}function Y($,me=()=>!0){O(),c=sm($),c.spots=c.spots.filter(me),n.add(c.g),c.tick?.(.016),c.g.traverse(Re=>{Re.material?.name==="screen"&&(Re.material.polygonOffset=!0,Re.material.polygonOffsetFactor=Re.material.polygonOffsetUnits=-2)}),u.setFromObject(c.g),u.getCenter(d),u.getSize(h),a(u,c.g);let $e=h.y<gs(h.x,h.z)*.4&&h.z>h.x*.5,Ee=!c.W&&h.x>h.y*2.6&&!$e;f=[{yaw:c.wear?-.5:-.42,pitch:$e?.52:.17,zoom:c.wear?1.12:1.04,t:d.clone()}];let Ze=f[0].yaw;for(let Re of c.spots){let[ne,we,fe]=Re.n,Be=_o(ne,fe)<.3?Ze:HS(ne,fe),Ne=Be+(_o(ne,fe)<.3?.3:Be>.1?-.34:.34),Je=Ze+N(Ne-Ze);Ze=Je;let ze=new k(...Re.at);Re.p=ze,Re.v=new k(...Re.n).normalize(),f.push({yaw:Je,pitch:ei(VS(ei(Re.v.y,-1,1))*.72+.14,-.05,.95),zoom:c.W?1.34:c.W===void 0&&c.scr?1.24:Ee?1.16:1.42,t:d.clone().lerp(ze,Ee?.22:.52)})}return Object.assign(S,{yaw:0,pitch:0,zoom:1,vy:0,vp:0,on:!1,idle:9,used:!1}),L=1,D=T=0,I=e?0:1,R=!1,c}function W(){let $=kS(s.fov*Mo/360),me=$*m.h/y,$e=$*m.w/y,Ee=_o(h.x,h.z)/2,Ze=h.x/2,Re=c.W?Ze*.98:Ee;return gs((h.y*.54+Ee*.16)/me,Re*1.04/$e)+Ee*.45}function Z($,me,$e){g=$e,m.set||Object.assign(m,$e,{set:1}),!($===p&&me===y)&&(p=$,y=me,Object.assign(m,$e),t.setPixelRatio(v=Kc(devicePixelRatio||1,2)*(A?.75:1)),t.setSize($,me,!1),s.aspect=$/me,o=me>$)}function V($){let me=ei(GS($),0,f.length-1),$e=Kc(me+1,f.length-1),Ee=WS(ei(($-me-.22)/.56)),Ze=f[me],Re=f[$e];return{yaw:na(Ze.yaw,Re.yaw,Ee),pitch:na(Ze.pitch,Re.pitch,Ee),zoom:na(Ze.zoom,Re.zoom,Ee)-.1*nd(Ee*Mo),t:_.copy(Ze.t).lerp(Re.t,Ee)}}function Q($,me){if(!c)return;if(R||(D=me),$c(D-S.at)>.16&&!S.on&&!R){let fe=ur(-$*5);S.yaw=N(S.yaw)*fe,S.pitch*=fe,L=na(L,1,1-fe),S.vy=0,$c(S.yaw)<.01&&(S.at=D)}T+=(D-T)*(e?1:1-ur(-$*6));let $e=V(R?0:T);if(S.idle+=$,S.on||(S.yaw+=S.vy*$,S.vy*=ur(-$*3.2),S.pitch+=S.vp*$,S.vp*=ur(-$*5),!e&&!l&&D<.12&&S.idle>(S.used?5:.4)&&(S.yaw+=$*.32*ei((S.idle-(S.used?5:.4))/1.2),S.at=D)),S.zoom+=(L-S.zoom)*(1-ur(-$*9)),I*=ur(-$*3.4),g)for(let fe of["x","y","w","h"])m[fe]+=(g[fe]-m[fe])*(e?1:1-ur(-$*(l?26:7)));let Ee=ei($e.pitch+S.pitch,-.32,1.45),Ze=$e.yaw+S.yaw-I*1.5,Re=(o?1+($e.zoom-1)*.28:$e.zoom)*S.zoom*(1-I*.22),ne=W()/Re;x.t.copy($e.t).lerp(d,ei(1-1/S.zoom)*0),s.position.set(x.t.x+ne*nd(Ze)*id(Ee),x.t.y+ne*nd(Ee),x.t.z+ne*id(Ze)*id(Ee)),s.lookAt(x.t);let we=h.length()/2;s.near=gs(ne-we*1.7,ne*.04),s.far=ne+we*4,s.setViewOffset(p,y,p/2-(m.x+m.w/2),y/2-(m.y+m.h/2),p,y),c.tick?.($),t.render(n,s)}let j=()=>c?c.spots.map($=>{E.copy($.p).project(s);let me=(E.x+1)/2*p,$e=(1-E.y)/2*y,Ee=s.position.clone().sub($.p).normalize().dot($.v);return{x:me,y:$e,on:Ee>.12}}):[],he=new Map,Fe=i.parentElement,X=0,xe=0;Fe.addEventListener("pointerdown",$=>{let me=$.target===i;if(!(!c||!(me||$.target.closest("#dots"))||$.pointerType==="mouse"&&$.button)){if(he.set($.pointerId,[$.clientX,$.clientY,me?99:0]),me)try{i.setPointerCapture($.pointerId)}catch{}if(S.on=S.used=!0,S.vy=S.vp=0,S.at=D,xe=performance.now(),i.classList.add("held"),he.size===2){let[$e,Ee]=[...he.values()];X=_o($e[0]-Ee[0],$e[1]-Ee[1])}Ge.touched?.()}}),Fe.addEventListener("pointermove",$=>{let me=he.get($.pointerId);if(!me)return;let $e=$.clientX-me[0],Ee=$.clientY-me[1];if(me[2]<99&&(me[2]+=$c($e)+$c(Ee))>7){me[2]=99;try{i.setPointerCapture($.pointerId)}catch{}}if(me[0]=$.clientX,me[1]=$.clientY,he.size===2){let[we,fe]=[...he.values()],Be=_o(we[0]-fe[0],we[1]-fe[1]);L=ei(L*Be/(X||Be),.7,3.2),X=Be;return}let Ze=5.2/Kc(gs(m.w,260),900),Re=performance.now(),ne=gs((Re-xe)/1e3,.008);xe=Re,S.yaw-=$e*Ze,S.pitch=ei(S.pitch+Ee*Ze*.8,-1.4,1.4),S.vy=na(S.vy,ei(-$e*Ze/ne,-9,9),.4),S.vp=na(S.vp,ei(Ee*Ze*.8/ne,-4,4),.3)});let pe=$=>{he.delete($.pointerId)&&(he.size||(S.on=!1,S.idle=0,performance.now()-xe>90&&(S.vy=S.vp=0),e&&(S.vy=S.vp=0),i.classList.remove("held")))};for(let $ of["pointerup","pointercancel"])Fe.addEventListener($,pe);i.addEventListener("lostpointercapture",pe);let Ge={load:Y,size:Z,frame:Q,spots:j,drop:O,setBrand:$p,zoom($){L=ei(L*$,.7,3.2),S.idle=0,S.used=!0,S.at=D},turn($,me=0){S.yaw+=$,S.pitch=ei(S.pitch+me,-1.4,1.4),S.idle=0,S.used=!0,S.at=D},reset(){S.yaw=N(S.yaw),S.vy=0,S.at=-9,L=1},set still($){l=$},set free($){R=$,$||(S.at=-9,L=1),S.idle=0},get free(){return R},get model(){return c},get zoomed(){return L},get state(){return{yaw:x.yaw,hand:{...S},step:D,stepNow:T}},recast(){a(u,c.g)},pace($){A||$>.25||(M++,!(M<20)&&(this.sum=(this.sum||0)+$,!(M<60)&&(this.sum/40>.03&&(A=1,p=0),M=-400,this.sum=0)))}};return Ge}var YS="attribute vec2 p; varying vec2 v; void main(){ v=p*.5+.5; gl_Position=vec4(p,0.,1.); }",ZS=`precision highp float; varying vec2 v; uniform sampler2D A,Az,B,Bz; uniform vec2 ca,cb,o; uniform float m,za,zb,ratio;
vec2 at(sampler2D Z, vec2 c, float push){ vec2 u=(v-.5)*c*.955+.5, q=u; for(int i=0;i<5;i++){ float d=texture2D(Z,q).r-.5; q=u-o*d-(u-.5)*push*(d+.5); } return clamp(q,.001,.999); }
void main(){ vec2 qa=at(Az,ca,za); vec3 a=texture2D(A,qa).rgb; if(m<=.001){ gl_FragColor=vec4(a,1.); return; }
 float d=texture2D(Az,qa).r; vec3 b=texture2D(B,at(Bz,cb,zb)).rgb; float e=d*.62+.10*(abs(v.x-.5)+abs(v.y-.5)); float k=smoothstep(e,e+.30,m*1.06); gl_FragColor=vec4(mix(a,b,k),1.); }`,JS=`attribute vec4 s; uniform float t,kind,dpr,amt; uniform vec2 o,box; varying float a; varying float h; void main(){ float d=.35+s.z*1.3; vec2 q; float life=fract(s.w+t*(.03+.05*s.z)*(kind<.5?1.6:1.));
 if(kind<.5){ q=vec2(s.x+sin(t*.7+s.w*40.)*.035*d+sin(t*2.1+s.w*90.)*.008, life*1.25-.12); a=smoothstep(0.,.12,life)*(1.-smoothstep(.55,1.,life))*(.55+.45*sin(t*9.+s.w*300.)); }
 else if(kind<1.5){ q=vec2(fract(s.x+t*.012*d+sin(t*.5+s.w*20.)*.02), 1.1-fract(s.y+t*.045*d)*1.2); a=.9; }
 else if(kind<2.5){ q=vec2(fract(s.x+t*.02*d), s.y*.8+sin(t*.4+s.w*30.)*.03); a=.32*(.5+.5*sin(t*.8+s.w*50.)); }
 else { q=vec2(s.x+sin(t*.21+s.w*30.)*.09, s.y+cos(t*.17+s.w*50.)*.08); a=pow(.5+.5*sin(t*1.3+s.w*70.),3.); }
 h=s.w; a*=amt; q+=o*(d-.6)*2.2; gl_Position=vec4(q*2.-1.,0.,1.); gl_PointSize=(kind<.5?4.2:kind<1.5?6.5:kind<2.5?4.:7.)*d*dpr*(s.w>.93?2.6:1.); }`,$S="precision highp float; varying float a; varying float h; uniform float kind; void main(){ float r=length(gl_PointCoord-.5)*2.; float g=smoothstep(1.,h>.93?.0:.25,r)*a*(h>.93?.45:1.); vec3 c=kind<.5?mix(vec3(1.,.30,.05),vec3(1.,.72,.30),h):kind<1.5?vec3(1.):kind<2.5?vec3(1.,.86,.70):vec3(.93,1.,.55); gl_FragColor=vec4(c*g,kind>.5&&kind<1.5?g:g*.15); }",rm={ember:0,snow:1,dust:2,glow:3};function Qc(i,{url:e,reduced:t=!1}){let n=i.getContext("webgl",{alpha:!1,antialias:!1,depth:!1,powerPreference:"high-performance"});if(!n)throw new Error("no webgl");let s=(x,S)=>{let D=n.createProgram();for(let[R,I]of[[n.VERTEX_SHADER,x],[n.FRAGMENT_SHADER,S]]){let L=n.createShader(R);if(n.shaderSource(L,I),n.compileShader(L),!n.getShaderParameter(L,n.COMPILE_STATUS)&&!n.isContextLost())throw new Error(n.getShaderInfoLog(L));n.attachShader(D,L)}n.linkProgram(D);let T={};for(let R=0;R<n.getProgramParameter(D,n.ACTIVE_UNIFORMS);R++){let I=n.getActiveUniform(D,R).name;T[I]=n.getUniformLocation(D,I)}return{p:D,u:T}},r,a,o,l,c=innerWidth<800?46:90,u=new Map;function d(){r=s(YS,ZS),a=s(JS,$S),o=n.createBuffer(),n.bindBuffer(n.ARRAY_BUFFER,o),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),n.STATIC_DRAW),l=n.createBuffer();let x=11,S=()=>(x=x*16807%2147483647)/2147483647,D=[];for(let T=0;T<c*4;T++)D.push(S());n.bindBuffer(n.ARRAY_BUFFER,l),n.bufferData(n.ARRAY_BUFFER,new Float32Array(D),n.STATIC_DRAW)}d();let h=!1;i.addEventListener("webglcontextlost",x=>{x.preventDefault(),h=!0}),i.addEventListener("webglcontextrestored",()=>{u.clear(),d(),h=!1});let f=x=>{let S=n.createTexture();n.bindTexture(n.TEXTURE_2D,S),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGB,n.RGB,n.UNSIGNED_BYTE,x);for(let[D,T]of[[n.TEXTURE_MIN_FILTER,n.LINEAR],[n.TEXTURE_MAG_FILTER,n.LINEAR],[n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE],[n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE]])n.texParameteri(n.TEXTURE_2D,D,T);return S},p=async x=>{let S=new Image;return S.src=e(x),await S.decode(),S};function y(x){let S=u.get(x);if(S)return S.used=performance.now(),S;if(S={used:performance.now()},u.set(x,S),Promise.all([p(x),p(x+"z")]).then(([D,T])=>{h||u.get(x)!==S||(S.a=f(D),S.z=f(T),S.r=D.naturalWidth/D.naturalHeight,_.ready?.(x))}).catch(()=>{setTimeout(()=>{u.get(x)===S&&u.delete(x)},1500)}),u.size>5){let[D,T]=[...u].filter(([,R])=>R.a&&R!==S).sort((R,I)=>R[1].used-I[1].used)[0]||[];T&&(n.deleteTexture(T.a),n.deleteTexture(T.z),u.delete(D))}return S}let m=0,g=0,v=0,A={x:0,y:0},M=x=>{let S=i.width/i.height;return S>x.r?[1,x.r/S]:[S/x.r,1]};function E(x,{a:S,b:D,m:T=0,push:R=0,kind:I,amt:L=1}){if(h)return!1;let N=y(S),O=D?y(D):null;if(!N.a)return!1;let Y=O?.a?T:0;m+=x;let W=1-Math.exp(-x*3.2);g+=(A.x-g)*W,v+=(A.y-v)*W;let Z=Math.round(i.clientWidth*Math.min(devicePixelRatio||1,1.75)),V=Math.round(i.clientHeight*Math.min(devicePixelRatio||1,1.75));if(!Z||!V)return!1;(i.width!==Z||i.height!==V)&&(i.width=Z,i.height=V),n.viewport(0,0,Z,V);let Q=t?0:1,j=(g*.035+Math.sin(m*.31)*.008)*Q,he=(v*.022+Math.cos(m*.23)*.005)*Q;n.disable(n.BLEND),n.useProgram(r.p),n.bindBuffer(n.ARRAY_BUFFER,o);let Fe=n.getAttribLocation(r.p,"p");if(n.enableVertexAttribArray(Fe),n.vertexAttribPointer(Fe,2,n.FLOAT,!1,0,0),[[N.a,"A"],[N.z,"Az"],[O?.a&&O.a||N.a,"B"],[O?.a&&O.z||N.z,"Bz"]].forEach(([X,xe],pe)=>{n.activeTexture(n.TEXTURE0+pe),n.bindTexture(n.TEXTURE_2D,X),n.uniform1i(r.u[xe],pe)}),n.uniform2f(r.u.ca,...M(N)),n.uniform2f(r.u.cb,...M(O?.a?O:N)),n.uniform2f(r.u.o,j,he),n.uniform1f(r.u.m,Y),n.uniform1f(r.u.za,R*.1+Y*.34),n.uniform1f(r.u.zb,-.16*(1-Y)),n.drawArrays(n.TRIANGLES,0,3),I in rm&&!t&&L>.01){n.enable(n.BLEND),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA),n.useProgram(a.p),n.bindBuffer(n.ARRAY_BUFFER,l);let X=n.getAttribLocation(a.p,"s");n.enableVertexAttribArray(X),n.vertexAttribPointer(X,4,n.FLOAT,!1,0,0),n.uniform1f(a.u.t,m+20),n.uniform1f(a.u.kind,rm[I]),n.uniform1f(a.u.dpr,Math.min(devicePixelRatio||1,1.75)),n.uniform1f(a.u.amt,L),n.uniform2f(a.u.o,j,he),n.drawArrays(n.POINTS,0,c)}return!0}let _={frame:E,need:y,look(x,S){A.x=x,A.y=S},has:x=>!!u.get(x)?.a};return _}function am(i){let{$:e,el:t,t:n,spec:s,DATA:r,src:a,large:o,shots:l,label:c,sub:u,addBtn:d,SCENE:h,sceneUrl:f,reduced:p,lively:y,store:m,toast:g}=i,v=e("#sheet"),A=e("#pp"),M=e("#turn"),E=e("#tcopy"),_=e("#view"),x=e("#flat"),S=e("#dots"),D=E.children[0],T=e(".tools"),R=null,I=null,L=!1,N=[],O=-1,Y=0,W=0,Z=!1,V="",Q=null,j=0,he=m.list("seen"),Fe=(ue,ge=0,G=1)=>Math.min(G,Math.max(ge,ue));function X(ue){if(ue.t!==void 0){let G=R.secs.flatMap(([,Me])=>Me.filter(be=>!Array.isArray(be)))[ue.t];if(!G)return null;let B=G.match(/^([^:]{3,32}):\s*(.+)$/);return B?[s(B[1],i.lang()),B[2]]:["",G]}for(let ge of ue.k.split("|"))for(let[,G]of R.secs)for(let B of G)if(Array.isArray(B)&&B[0].toLowerCase().startsWith(ge.toLowerCase()))return[s(B[0],i.lang()),B[1].replace(/\s*\n\s*/g," ").replace(/Li-(?=ion|Poly)/g,"Li-\u2060")];return null}let xe=()=>I?.model?.act,pe=()=>{let ue=xe(),ge=e("#ppAct");if(ge.hidden=!ue,ue){let[G,B]=n("act."+ue.k).split("|");ge.textContent=ue.on?B:G,ge.setAttribute("aria-pressed",!!ue.on)}};e("#ppAct").onclick=()=>{let ue=xe();ue&&(ue.set(!ue.on),pe())};function Ge(){let ue=_.clientWidth,ge=_.clientHeight,G=M.classList.contains("free"),B=ue<1100&&ge>ue,Me=66;if(G)return{x:0,y:Me*.6,w:ue,h:ge-Me};if(B){let De=E.offsetTop,C=Me+26;return{x:ue*.02,y:C,w:ue*.96,h:Math.max(140,De-C-10)}}let be=Math.min(E.offsetLeft+E.offsetWidth+10,ue*.56);return{x:be,y:Me,w:ue-be-24,h:ge-Me-Math.min(70,ge*.09)}}let $=()=>Math.max(1,M.offsetHeight-A.clientHeight),me=()=>Fe(A.scrollTop/$()*1.04)*(N.length-1),$e=ue=>A.scrollTo({top:$()/1.04*ue/Math.max(1,N.length-1),behavior:p?"auto":"smooth"});function Ee(){let ue=I?.model,ge=ue?ue.spots.map((G,B)=>[B,X(G)]):[];E.replaceChildren(D,...ge.map(([,[G,B]])=>t("div",{},G?t("p",{className:"k",textContent:G}):"",t("p",{className:"v"+(B.length>90?" long":B.length>34?" mid":""),textContent:B})))),N=[...E.children],S.replaceChildren(...ge.map(([G,[B,Me]],be)=>{let De=t("button",{type:"button","aria-label":B||Me},t("i"));return De.dataset.s=G,De.onclick=()=>$e(be+1),De})),M.style.setProperty("--n",N.length-1),O=-1,e("#ppCols").replaceChildren(...(ue?.colors||[]).map((G,B)=>{let Me=t("button",{type:"button","aria-label":`${n("pp.colour")} ${B+1}`,"aria-pressed":B===j});return Me.style.setProperty("--c","#"+G.c.toString(16).padStart(6,"0")),Me.onclick=()=>{j=B,G.set(),[...e("#ppCols").children].forEach((be,De)=>be.setAttribute("aria-pressed",De===B))},Me})),e("#ppCols").hidden=!ue?.colors,e("#ppCols").setAttribute("aria-label",n("pp.colour")),_.setAttribute("aria-label",n("pp.view",{x:c(R)})),E.querySelector("label.brand").hidden=!ue,pe()}function Ze(){let ue=R.cat==="tablet"&&R.desc.split(" / "),ge=ue?`${ue[0].split(" ")[0]} ${n("one.tablet")}`:c(R);e("#shName").textContent=e("#ppName").textContent=ge,e("#shDesc").textContent=ue?`${ue.join(", ")}. ${R.name}`:u(R),document.title=`${c(R)} | Jaynics`;let G=d(R,"btn small");G.id="shAdd",e("#shAdd").replaceWith(G),G.addEventListener("click",()=>i.refresh()),i.mark(e("#ppFav"),"fav",R.id),i.mark(e("#ppCmp"),"cmp",R.id);let B=l(R),Me=ye=>{let Ce=e("#shImg");Ce.src=o(R.id,B[ye]),Ce.alt=c(R),e("#sheet .shot").classList.toggle("sign",B[ye]!=="m"),[...e("#shThumbs").children].forEach((ae,le)=>ae.setAttribute("aria-pressed",ye===le))};e("#shThumbs").replaceChildren(...B.length>1?B.map((ye,Ce)=>{let ae=t("button",{type:"button","aria-label":`${Ce+1} / ${B.length}`},t("img",{src:a(R.id,ye),alt:""}));return ae.onclick=()=>Me(Ce),ae}):[]),Me(0),e("#shSpecs").replaceChildren(...i.table(R));let be=i.more.plan(R);e("#ppMoq").textContent=be?n("pp.moq",be):"",e("#ppMoq").hidden=!be;let De=e("#ppScene"),C=h[R.id];De.hidden=!C,C&&(De.className="scenic ink-"+C.ink,De.querySelector("h3").textContent=n("place."+R.id),De.querySelector("img").src=f(R.id,innerHeight>innerWidth?"t":"l"),De.querySelector("canvas").classList.remove("on"));let b=r.filter(ye=>ye.id!==R.id&&ye.cat===R.cat).sort((ye,Ce)=>R.size?Math.abs(ye.size-R.size)-Math.abs(Ce.size-R.size):0),q=b.length<5?b.concat(r.filter(ye=>ye.id!==R.id&&ye.cat!==R.cat&&i.group(ye)===i.group(R)),b.length<4?r.filter(ye=>h[ye.id]&&ye.id!==R.id&&i.group(ye)!==i.group(R)):[]):b,de=(ye,Ce)=>{let ae=t("ul",{className:"strip"},...Ce.map(Ve=>{let F=t("span",{className:"lit"},t("img",{...i.photo(Ve.id,l(Ve)[0],"260px")})),ie=t("button",{type:"button",className:"tile"},F,t("strong",{textContent:c(Ve)}));return y(ie,F,Ve),ie.onclick=()=>Re(Ve),t("li",{},ie)})),le=Ve=>ae.scrollBy({left:Ve*ae.clientWidth*.8,behavior:p?"auto":"smooth"}),Le=(Ve,F)=>{let ie=t("button",{type:"button",className:"ico","aria-label":n(Ve)});return ie.innerHTML=`<svg class="i"><use href="#i-${F<0?"prev":"next"}"/></svg>`,ie.onclick=()=>le(F),ie};return[t("div",{className:"striphead"},t("h3",{textContent:ye}),Le("pp.prev",-1),Le("pp.next",1)),ae]},ce=he.get().filter(ye=>ye!==R.id).map(ye=>r.find(Ce=>Ce.id===ye)).filter(Boolean).slice(0,8);e("#ppAlso").replaceChildren(...de(n("pp.also"),q.slice(0,10)),...ce.length?de(n("pp.seen"),ce):[])}function Re(ue,ge="push"){let G=!v.open;R=ue,j=0,M.classList.remove("free"),T.classList.remove("hide"),N=[D],O=-1,E.replaceChildren(D),S.replaceChildren(),M.style.setProperty("--n",0),x.src=o(R.id,l(R)[0]),x.classList.remove("off"),_.classList.remove("on"),Ze(),G&&(v.showModal(),i.dock(v)),A.scrollTop=0,pe(),e("#ppAct").hidden=e("#ppCols").hidden=!0;try{ge==="push"&&(history[G?"pushState":"replaceState"]({p:R.id},"","#p-"+R.id),G&&(Z=!0))}catch{}if(e("#shName").focus({preventScroll:!0}),setTimeout(()=>{he.add(R.id),i.seen()},0),!I&&!L)try{if(location.search.includes("no3d"))throw 0;I=jc(_,{reduced:p}),I.touched=()=>e("#thint").classList.add("off")}catch{L=!0,v.classList.add("flatonly")}let B=R;I?requestAnimationFrame(()=>setTimeout(()=>{B!==R||!v.open||(I.setBrand(V),I.load(R,Me=>!!X(Me)),Ee(),I.size(_.clientWidth,_.clientHeight,Ge()),I.frame(.016,0),setTimeout(()=>{B===R&&(_.classList.add("on"),x.classList.add("off"))},180))},30)):Ee(),e("#thint").classList.remove("off"),Y||(W=0,Y=requestAnimationFrame(H))}function ne(){v.open&&v.close()}function we(){if(M.classList.contains("free"))return Be(!1);if(Z){Z=!1;try{return history.back(),setTimeout(ne,120)}catch{}}try{history.replaceState(null,"",location.pathname+location.search)}catch{}ne()}v.addEventListener("close",()=>{for(let ue of["#room","#sample"])e(ue).open&&e(ue).close();cancelAnimationFrame(Y),Y=0,Z=!1,I?.drop(),document.title=n("title"),i.dock(document.body),i.refresh()}),v.addEventListener("cancel",ue=>{ue.preventDefault(),we()}),e("#shX").onclick=we;let fe=()=>{let ue=location.hash.match(/^#p-(\d+)$/),ge=ue&&r.find(G=>G.id===+ue[1]);ge?(!v.open||R!==ge)&&Re(ge,"none"):v.open&&(Z=!1,ne())};addEventListener("popstate",fe),addEventListener("hashchange",fe),v.addEventListener("click",ue=>{let ge=ue.target.closest('a[href^="#"]');if(ge){ue.preventDefault(),Z=!1,ne();try{history.replaceState(null,"",ge.getAttribute("href"))}catch{}document.querySelector(ge.getAttribute("href"))?.scrollIntoView()}});function Be(ue){M.classList.toggle("free",ue),I&&(I.free=ue);let ge=e("#zFull");ge.setAttribute("aria-pressed",ue),ge.setAttribute("aria-label",n(ue?"pp.exit":"pp.full")),ge.title=ge.getAttribute("aria-label"),ue&&$e(0)}e("#ppRoom").onclick=()=>{i.more.room(R,V)},e("#ppSample").onclick=()=>i.more.sample(R),e("#zFull").onclick=()=>Be(!M.classList.contains("free")),e("#zIn").onclick=()=>I?.zoom(1.3),e("#zOut").onclick=()=>I?.zoom(1/1.3),_.addEventListener("wheel",ue=>{(ue.ctrlKey||M.classList.contains("free"))&&(ue.preventDefault(),I?.zoom(Math.exp(-ue.deltaY*.0022)))},{passive:!1}),_.addEventListener("dblclick",()=>I?.zoom(I.zoomed>1.2?1/I.zoomed:1.8)),_.addEventListener("keydown",ue=>{let ge={ArrowLeft:[-.35,0],ArrowRight:[.35,0],ArrowUp:[0,.2],ArrowDown:[0,-.2]}[ue.key];ge?(ue.preventDefault(),I?.turn(...ge)):ue.key==="+"||ue.key==="="?I?.zoom(1.25):ue.key==="-"&&I?.zoom(.8)});let Ne=ue=>{V=ue,I?.setBrand(ue)};e("#ppBrand").oninput=ue=>{Ne(ue.target.value.trim()),i.brand(V)},e("#ppBrand").onkeydown=ue=>{ue.key==="Enter"&&ue.target.blur()};let Je=e("#zoom");Je.addEventListener("pointermove",ue=>{if(ue.pointerType!=="mouse")return;let ge=Je.getBoundingClientRect();Je.style.setProperty("--x",((ue.clientX-ge.left)/ge.width*100).toFixed(1)+"%"),Je.style.setProperty("--y",((ue.clientY-ge.top)/ge.height*100).toFixed(1)+"%"),Je.classList.add("in")}),Je.addEventListener("pointerleave",()=>Je.classList.remove("in")),Je.addEventListener("click",ue=>{if(ue.pointerType&&ue.pointerType!=="mouse"){let ge=Je.getBoundingClientRect();Je.style.setProperty("--x",(ue.clientX-ge.left)/ge.width*100+"%"),Je.style.setProperty("--y",(ue.clientY-ge.top)/ge.height*100+"%"),Je.classList.toggle("in")}}),e("#ppCopy").onclick=async()=>{let ue=location.href.replace(/#.*$/,"")+"#p-"+R.id;try{await navigator.clipboard.writeText(ue),g(n("pp.copied"))}catch{let ge=t("textarea",{value:ue});v.append(ge),ge.select();let G=document.execCommand("copy");ge.remove(),g(G?n("pp.copied"):ue)}},e("#ppPrint").onclick=()=>{let ue=e(".logo svg").cloneNode(!0);e("#paper").replaceChildren(t("header",{},ue,t("span",{textContent:"sales@jaynics.com   +886 (2) 8698 2088"})),t("div",{className:"ph"},t("div",{},t("h1",{textContent:c(R)}),t("p",{textContent:u(R)})),t("img",{src:o(R.id,l(R)[0]),alt:""})),t("div",{className:"ps"},...i.table(R)));try{print()}catch{}};let ze=e("#ppScene"),ut=ze.querySelector("canvas"),at=!1;ze.addEventListener("pointermove",ue=>{let ge=ze.getBoundingClientRect();Q?.look((ue.clientX-ge.left)/ge.width*2-1,-((ue.clientY-ge.top)/ge.height*2-1))});function ft(ue){let ge=h[R.id];if(!ge||at)return;let G=ze.getBoundingClientRect(),B=A.clientHeight;if(G.top>B*1.6||G.bottom<-60)return;if(!Q)try{Q=Qc(ut,{url:be=>f(...be.split("|")),reduced:p})}catch{at=!0;return}let Me=G.width/G.height<.95?"t":"l";ze.style.setProperty("--in",Fe((B-G.top)/B).toFixed(3)),G.top<B&&Q.frame(ue,{a:`${R.id}|${Me}`,push:Fe((B*.5-G.top)/B,-.4,1.4),kind:ge.air})?ut.classList.add("on"):Q.need(`${R.id}|${Me}`)}function H(ue){if(Y=requestAnimationFrame(H),i.more.roomOpen){W=0;return}let ge=W?(ue-W)/1e3:.016,G=Math.min(ge,.05);W=ue;let B=A.scrollTop,Me=B<M.offsetHeight;if(A.classList.toggle("past",B>A.clientHeight*.4),Me){let be=me(),De=Math.round(be);if(De!==O&&(O=De,N.forEach((C,b)=>C.classList.toggle("on",b===De)),E.classList.toggle("deep",De>0)),I?.model){I.size(_.clientWidth,_.clientHeight,Ge()),I.frame(G,be),I.pace(ge);let C=I.spots(),b=M.classList.contains("free");[...S.children].forEach((q,de)=>{let ce=C[de];ce&&(q.style.transform=`translate(${ce.x.toFixed(1)}px,${ce.y.toFixed(1)}px)`,q.classList.toggle("on",ce.on&&!b&&(De===0?_.classList.contains("on"):de===De-1)),q.classList.toggle("sel",de===De-1))})}}ft(G)}return{open:Re,route:fe,build(){R&&v.open&&(Ze(),I?.model&&Ee()),Be(!1)},brand(ue){V=ue,e("#ppBrand").value=ue},get isOpen(){return v.open},get viewer(){return I},get p(){return R}}}function om({$:i,el:e,t,DATA:n,SCENE:s,ORDER:r,sceneUrl:a,label:o,reduced:l,open:c}){let u=i("#places"),d=i("#plBox"),h=i("#plImg"),f=i("#plView"),p=i("#plCopy"),y=i("#rail"),m=r.length,g=(L,N=0,O=1)=>Math.min(O,Math.max(N,L)),v=!1,A=null,M=l,E=-1,_=0,x="",S=!1,D=u.firstElementChild;y.append(...r.map((L,N)=>{let O=e("button",{type:"button"},e("img",{src:a(L,"q"),alt:"",loading:"lazy"}));return O.onclick=()=>{let[Y,W]=T();scrollTo({top:Y+W*(N+.02)/m+(N===m-1?W/m*.4:0),behavior:Math.abs(N-E)>2||l?"auto":"smooth"}),Math.abs(N-E)>2&&(_=N)},O}));let T=()=>[u.getBoundingClientRect().top+scrollY,Math.max(1,u.offsetHeight-D.offsetHeight)];i("#plGo").onclick=()=>c(n.find(L=>L.id===r[E])),new IntersectionObserver(([L])=>{v=L.isIntersecting,v&&(f.style.display="")},{rootMargin:"120% 0px"}).observe(u),D.addEventListener("pointermove",L=>A?.look(L.clientX/innerWidth*2-1,-(L.clientY/innerHeight*2-1)));function R(){if(E<0)return;let L=n.find(N=>N.id===r[E]);i("#plH").textContent=t("place."+L.id),i("#plP").textContent=o(L)+(L.size?"":`, ${L.name}`),[...y.children].forEach((N,O)=>{N.setAttribute("aria-label",o(n.find(Y=>Y.id===r[O]))),N.toggleAttribute("aria-current",O===E)})}function I(L){if(!v)return;let N=u.getBoundingClientRect(),O=innerHeight,Y=Math.max(1,u.offsetHeight-D.offsetHeight),W=g(-N.top/Y),Z=g(W*m,0,m-.001);_+=(Z-_)*(l||Math.abs(Z-_)>2.5?1:1-Math.exp(-L*7));let V=Math.min(Math.floor(_),m-1),Q=_-V,j=V<m-1?g((Q-.56)/.44):0,he=j*j*(3-2*j),Fe=j>.5?V+1:V,X=g((O-N.top)/O),xe=g((N.bottom-O*.1)/(O*.9));d.style.setProperty("--g",(l?0:1-Math.min(X,xe)).toFixed(3));let pe=innerWidth/innerHeight<.95?"t":"l";if(Fe!==E||pe!==x){E=Fe,x=pe;let $=s[r[E]];D.dataset.ink=$.ink,h.src=a(r[E],pe),R();let me=y.children[E];y.scrollTo({left:me.offsetLeft-(y.clientWidth-me.offsetWidth)/2,behavior:l?"auto":"smooth"})}if(D.style.setProperty("--o",l?1:g(Math.abs(j-.5)*2.6-.3).toFixed(3)),M||N.top>O*1.9||N.bottom<-O*.5)return;if(!A)try{A=Qc(f,{url:$=>a(...$.split("|")),reduced:l})}catch{M=!0;return}let Ge=$=>`${r[g($,0,m-1)]}|${pe}`;if(N.top<O&&N.bottom>0){let $=s[r[j>.5?V+1:V]],me=A.frame(L,{a:Ge(V),b:j>0?Ge(V+1):null,m:he,push:Q*.8,kind:$.air,amt:g(Math.abs(j-.5)*2)});me!==S&&(S=me,f.classList.toggle("on",me)),Q>.15&&A.need(Ge(V+1)),Q<.3&&V&&A.need(Ge(V-1))}else A.need(Ge(V))}return{step:I,text:R,get at(){return E},get sc(){return A},goto(L){let[N,O]=T();scrollTo({top:N+O*(L+.2)/m,behavior:"instant"}),_=L+.2}}}var Ns={tv:{min:200,base:5,per:1600},tablet:{min:500,base:4,per:3e3},wear:{min:500,base:4,per:4e3},speaker:{min:300,base:4,per:3e3},home:{min:300,base:5,per:2e3}},eu=[100,200,300,500,800,1e3,1500,2e3,3e3,5e3,8e3,1e4],sd={eu:["ce","rohs","label","weee"],uk:["ukca","ukrohs","uklabel"],us:["fcc","ul","guide"],tw:["bsmi","ncc"]},lm={ce:"CE",rohs:"RoHS",label:"A\u2013G",weee:"WEEE",ukca:"UKCA",ukrohs:"RoHS",uklabel:"A\u2013G",fcc:"FCC",ul:"UL / ETL",guide:`Energy
Guide`,bsmi:"BSMI",ncc:"NCC"};function cm(i){let{$:e,el:t,t:n,DATA:s,label:r,shots:a,src:o,icon:l,reduced:c,group:u}=i,d=G=>e(G).scrollIntoView({behavior:c?"auto":"smooth"}),h=()=>({en:"en-GB",zh:"zh-TW",de:"de-DE"})[i.lang()],f=G=>G.toLocaleString(h()),p="tv",y=5,m=["art","make","check","ship"],g=(G,B)=>[2,Math.round(Ns[G].base+B/Ns[G].per),1,5];e("#plBar").replaceChildren(...m.map(G=>t("li",{},t("i"),t("strong",{"data-t":"plan."+G}),t("span"))));function v(){e("#plKind").replaceChildren(...Object.keys(Ns).map(C=>{let b=t("button",{type:"button",textContent:n("cat."+(C==="tv"?"tvs":C)),"aria-pressed":C===p});return b.onclick=()=>{p=C,v()},b}));let G=eu[y],B=g(p,G),Me=B.reduce((C,b)=>C+b),be=G<Ns[p].min,De=new Date(Date.now()+Me*6048e5);e("#plQty").value=y,e("#plQty").setAttribute("aria-valuetext",f(G)),e("#plQty").style.setProperty("--f",y/(eu.length-1)),e("#plN").textContent=f(G),e("#plMin").textContent=n(be?"plan.low":"plan.min",{n:f(Ns[p].min)}),e("#plMin").classList.toggle("low",be),e("#plWhen").textContent=n("plan.when",{d:De.toLocaleDateString(h(),{day:"numeric",month:"long",year:"numeric"})}),e("#plAll").textContent=n("plan.weeks",{n:Me}),[...e("#plBar").children].forEach((C,b)=>{C.style.flexGrow=B[b],C.style.setProperty("--w",B[b]/Me),C.style.setProperty("--o",B.slice(0,b).reduce((q,de)=>q+de,0)/Me),C.lastChild.textContent=n(B[b]===1?"plan.w1":"plan.w",{n:B[b]})})}e("#plQty").max=eu.length-1,e("#plQty").oninput=G=>{y=+G.target.value,v()},e("#plUse").onclick=()=>{e("#f-qty").value=`${f(eu[y])} (${n("cat."+(p==="tv"?"tvs":p))})`,d("#quote"),i.toast(n("plan.used"))};let A="eu";function M(){e("#paChips").replaceChildren(...Object.keys(sd).map(G=>{let B=t("button",{type:"button",textContent:n("mk."+G),"aria-pressed":G===A});return B.onclick=()=>{A=G,M()},B})),e("#paList").replaceChildren(...sd[A].map((G,B)=>{let Me=t("li",{},t("b",{textContent:lm[G]}),t("p",{textContent:n("pa."+G)}));return Me.style.setProperty("--i",B),Me}))}e("#paAsk").onclick=()=>{let G=e("#f-msg"),B=n("pa.line",{x:`${sd[A].map(Me=>lm[Me].replace(`
`,"")).join(", ")} (${n("mk."+A)})`});G.value.includes(B)||(G.value=(G.value.trim()?G.value.trim()+`
`:"")+B),d("#quote"),i.toast(n("pa.used"))};let E=0,_=G=>{E=(E+G+3)%3,x()};function x(){[...e("#reList").children].forEach((G,B)=>{G.classList.toggle("on",B===E),G.inert=B!==E}),e("#reN").textContent=`${E+1} / 3`}e("#reList").replaceChildren(...[0,1,2].map(G=>t("li",{},t("blockquote",{"data-t":`re.${G}`}),t("p",{"data-t":"re.by"})))),e("#rePrev").onclick=()=>_(-1),e("#reNext").onclick=()=>_(1);let S=e("#helpCard"),D=e("#chLog"),T=[],R=0,I={brand:["faq.0.a"],box:["faq.1.a"],check:["faq.2.a","#papers"],menu:["faq.3.a"],price:["faq.5.a","#quote"],time:["ch.time","#plan"],sample:["ch.sample","#catalogue"],cert:["ch.cert","#papers"],none:["ch.none","#quote"]},L=[["sample",/sampl|muster|probe|樣品|打樣/],["cert",/certif|\bce\b|fcc|rohs|zertif|認證|證書|文件/],["time",/minimum|moq|how (long|many)|lead|deliver|ship|mindest|liefer|dauer|wie lange|最低|起訂|交期|多久|出貨/],["price",/pric|cost|quote|\$|preis|kost|angebot|價|报|報|多少錢/],["box",/box|manual|packag|karton|verpack|anleitung|包裝|說明書/],["menu",/langu|menu|sprach|menü|語言|選單/],["check",/quali|inspect|test|prüf|品質|檢驗|測試/],["brand",/brand|logo|oem|odm|marke|品牌|商標/]],N=["brand","time","sample","price"];function O(){D.replaceChildren(t("p",{className:"you",textContent:n("ch.hi")}),...T.map(G=>{if(G.me)return t("p",{className:"me",textContent:G.k?n("ch.q."+G.k):G.me});let[B,Me]=I[G.k],be=t("p",{className:"you",textContent:n(B)});if(Me){let De=t("button",{type:"button",className:"link",textContent:n("ch.go"+Me)});De.onclick=()=>{i.help(!1),d(Me)},be.append(De)}return be}),...R?[t("p",{className:"you dots","aria-label":n("ch.wait")},t("i"),t("i"),t("i"))]:[]),e("#chAsk").replaceChildren(...N.filter(G=>!T.some(B=>B.me&&B.k===G)).map(G=>{let B=t("button",{type:"button",textContent:n("ch.q."+G)});return B.onclick=()=>Y("x",G),B})),D.scrollTop=1e5}function Y(G,B){T.push({me:G,k:B});let Me=B||(L.find(([,be])=>be.test(G.toLowerCase()))||["none"])[0];R++,O(),setTimeout(()=>{R--,T.push({k:Me}),O()},c?0:750)}e("#chForm").onsubmit=G=>{G.preventDefault();let B=e("#chIn"),Me=B.value.trim();Me&&(B.value="",Y(Me))},e("#news").onsubmit=G=>{G.preventDefault();let B=e("#nwIn"),Me=B.value.trim()&&B.checkValidity();B.setAttribute("aria-invalid",!Me),e("#nwSt").textContent=n(Me?"nw.ok":"nw.err"),Me?B.value="":B.focus()};let W=e("#sample"),Z=e("#saForm"),V=null;function Q(G){V=G,e("#saImg").src=o(G.id,a(G)[0]),e("#saName").textContent=r(G),e("#saModel").textContent=G.name,W.classList.remove("done"),e("#saSt").textContent="";for(let[B,Me]of[["s-name","f-name"],["s-mail","f-email"]])e("#"+B).value||(e("#"+B).value=e("#"+Me).value);W.showModal()}Z.onsubmit=G=>{G.preventDefault();let B=null;for(let Me of["s-name","s-mail","s-addr"]){let be=e("#"+Me),De=!be.value.trim()||!be.checkValidity();be.setAttribute("aria-invalid",De),De&&(B??=be)}if(B)return e("#saSt").textContent=n("sa.err"),B.focus();W.classList.add("done"),e("#saOk").focus()},e("#saX").onclick=e("#saOk").onclick=()=>W.close(),W.onclick=G=>{G.target===W&&W.close()};let j=e("#room"),he=e("#roVid"),Fe=e("#roPic"),X=e("#roView"),xe=e("#roPad"),pe=null,Ge=0,$=0,me=null,$e=null,Ee={x:.5,y:.58,s:.5},Ze=!1,Re=0,ne=G=>{let B=e("#roMsg");B.hidden=!G,G&&(B.firstElementChild.textContent=n(G))};function we(){me?.getTracks().forEach(G=>G.stop()),me=null,he.srcObject=null}async function fe(){let G=++Re;ne("ro.wait");try{let B=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:"environment"},width:{ideal:1920},height:{ideal:1080}},audio:!1});if(!j.open||G!==Re)return B.getTracks().forEach(Me=>Me.stop());me=B,he.srcObject=B,j.dataset.on="cam",await he.play().catch(()=>{}),ne(""),Be()}catch{j.open&&G===Re&&(j.dataset.on="",ne("ro.no"))}}let Be=()=>{let G=e("#roHint");G.classList.add("on"),clearTimeout(Be.t),Be.t=setTimeout(()=>G.classList.remove("on"),5e3)};function Ne(G,B){if($e=G,Ee={x:.5,y:.58,s:G.size?.62:.46},j.dataset.on="",j.showModal(),e("#roName").textContent=r(G),!pe&&!Ze)try{pe=jc(X,{reduced:c}),pe.still=!0}catch{Ze=!0}pe?.setBrand(B),pe?.load(G,()=>!1),fe(),$=0,cancelAnimationFrame(Ge),Ge=requestAnimationFrame(ut)}let Je=()=>{let G=X.clientWidth,B=X.clientHeight,Me=Ee.s*Math.min(G,B)*1.5;return{x:Ee.x*G-Me/2,y:Ee.y*B-Me/2,w:Me,h:Me}};function ze(G){pe.size(X.clientWidth,X.clientHeight,Je()),pe.frame(G,0)}function ut(G){Ge=requestAnimationFrame(ut);let B=Math.min($?(G-$)/1e3:.016,.05);$=G,pe?.model&&ze(B)}let at=new Map,ft=null,H=()=>{let[G,B]=[...at.values()];return{d:Math.hypot(G[0]-B[0],G[1]-B[1]),r:Math.atan2(B[1]-G[1],B[0]-G[0])}};xe.addEventListener("pointerdown",G=>{at.set(G.pointerId,[G.clientX,G.clientY]);try{xe.setPointerCapture(G.pointerId)}catch{}ft=at.size===2?H():null,e("#roHint").classList.remove("on")}),xe.addEventListener("pointermove",G=>{let B=at.get(G.pointerId);if(!B)return;let Me=G.clientX-B[0],be=G.clientY-B[1];if(B[0]=G.clientX,B[1]=G.clientY,at.size===2&&ft){let De=H();ue(De.d/(ft.d||1));let C=De.r-ft.r;C-=Math.round(C/(2*Math.PI))*2*Math.PI,pe?.turn(-C),ft=De}else G.shiftKey?pe?.turn(-Me*.01):(Ee.x=Math.min(1,Math.max(0,Ee.x+Me/xe.clientWidth)),Ee.y=Math.min(1,Math.max(0,Ee.y+be/xe.clientHeight)))});for(let G of["pointerup","pointercancel"])xe.addEventListener(G,B=>{at.delete(B.pointerId),ft=null});let ue=G=>{Ee.s=Math.min(1.6,Math.max(.12,Ee.s*G))};xe.addEventListener("wheel",G=>{G.preventDefault(),ue(Math.exp(-G.deltaY*.0016))},{passive:!1}),e("#roL").onclick=()=>pe?.turn(-.4),e("#roR").onclick=()=>pe?.turn(.4),e("#roIn").onclick=()=>ue(1.18),e("#roOut").onclick=()=>ue(1/1.18),e("#roCam").onclick=()=>{we(),fe()};let ge=e("#roFile");for(let G of["#roUse","#roUse2"])e(G).onclick=()=>ge.click();return ge.onchange=()=>{let G=ge.files[0];if(ge.value="",!G)return;Re++;let B=URL.createObjectURL(G);Fe.onload=()=>{we(),j.dataset.on="pic",ne(""),Be(),URL.revokeObjectURL(Fe._u),Fe._u=B},Fe.onerror=()=>{URL.revokeObjectURL(B),ne("ro.bad")},Fe.src=B},e("#roShot").onclick=()=>{let G=j.dataset.on,B=G==="cam"?he:G==="pic"?Fe:null,Me=X.width,be=X.height,De=t("canvas",{width:Me,height:be}),C=De.getContext("2d");if(C.fillStyle="#fff",C.fillRect(0,0,Me,be),B){let b=B.videoWidth||B.naturalWidth,q=B.videoHeight||B.naturalHeight,de=Math.max(Me/b,be/q);C.drawImage(B,(Me-b*de)/2,(be-q*de)/2,b*de,q*de)}pe?.model&&(ze(0),C.drawImage(X,0,0)),De.toBlob(b=>{let q=t("a",{href:URL.createObjectURL(b),download:`jaynics-${$e.id}.jpg`});q.click(),setTimeout(()=>URL.revokeObjectURL(q.href),4e3),i.toast(n("ro.saved"))},"image/jpeg",.92)},e("#roX").onclick=()=>j.close(),j.addEventListener("close",()=>{Re++,we(),cancelAnimationFrame(Ge),pe?.drop(),at.clear()}),{sample:Q,room:Ne,chat:O,get roomOpen(){return j.open},get place(){return Ee},plan:G=>{let B=u(G);return Ns[B]&&{n:f(Ns[B].min),w:g(B,Ns[B].min).reduce((Me,be)=>Me+be)}},text(){v(),M(),x(),O()}}}var Ue=i=>document.querySelector(i),Gn=i=>[...document.querySelectorAll(i)],cn=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Te=(i,e={},...t)=>{let n=document.createElement(i);for(let[s,r]of Object.entries(e))s in n&&s!=="list"?n[s]=r:n.setAttribute(s,r);return n.append(...t),n},fd=!!window.__IMG,Ci=(i,e)=>window.__IMG?.[`${i}-${e}`]||`img/${i}-${e}.webp`,Am=(i,e)=>fd?Ci(i,e):`img/hd/${i}-${e}.webp`,Ri=i=>i.g||[...Array(i.n).keys()],oa=(i,e,t)=>({...fd?{}:{srcset:`${Ci(i,e)} 620w, ${Am(i,e)} 1240w`,sizes:t},src:Ci(i,e),alt:"",loading:"lazy",width:620,height:620}),Zi=matchMedia("(prefers-reduced-motion: reduce)").matches,ld={tv:["vidaa","android","led"],wear:["watch","band"]},cd=(i,e)=>e==="all"||i.cat===e||ld[e]?.includes(i.cat),xs=i=>Cn.filter(e=>cd(e,i)).length,um={"hero.browse":xs("all"),"sizes.p":xs("tv"),"sizes.a":xs("tv"),"range.0.a":xs("tablet"),"range.1.a":xs("wear"),"range.2.a":xs("speaker"),"range.3.a":xs("home")},ru={92:{ink:"l",air:"ember"},108:{ink:"d"},94:{ink:"l",air:"glow"},132:{ink:"l"},93:{ink:"d",air:"dust"},84:{ink:"l",air:"ember"},98:{ink:"d",air:"snow"},133:{ink:"l",air:"dust"},89:{ink:"d"},83:{ink:"l"},104:{ink:"d"},85:{ink:"l",air:"dust"}},KS=[92,108,94,132,93,84,98,133,89,83,104,85],au=(i,e)=>window.__IMG?.[`scene/${i}-${e}`]||`img/scene/${i}-${e}.webp`,ou={get(i){try{return JSON.parse(localStorage["jaynics."+i]||"null")}catch{return null}},set(i,e){try{localStorage["jaynics."+i]=JSON.stringify(e)}catch{}},list(i){let e=(this.get(i)||[]).filter(n=>Cn.some(s=>s.id===n)),t=()=>this.set(i,e);return{get:()=>e,has:n=>e.includes(n),add(n){e=[n,...e.filter(s=>s!==n)].slice(0,12),t()},flip(n){return e=e.includes(n)?e.filter(s=>s!==n):[...e,n],t(),e.includes(n)},clear(){e=[],t()}}}},sa=ou.list("fav"),vs=ou.list("cmp"),hm={fav:sa,cmp:vs},mi="en",xt=(i,e={})=>{let t=ea[mi][i]??ea.en[i]??i;i in um&&(t=t.replace("{n}",um[i]));for(let[n,s]of Object.entries(e))t=t.replace(`{${n}}`,s);return t};Gn("[data-steps]").forEach(i=>{let e=i.dataset.steps;for(let t=0;t<+i.dataset.n;t++)i.append(Te("li",{},Te("button",{type:"button"},Te("i",{"aria-hidden":"true"}),Te("span",{"data-t":`${e}.${t}.h`})),Te("div",{},Te("p",{"data-t":`${e}.${t}.p`}))))});["tablet","wear","speaker","home"].forEach((i,e)=>Ue("#rangeStack").children[e].lastChild.append(Te("a",{className:"link",href:"#catalogue","data-cat":i,"data-t":`range.${e}.a`})));Ue("#ruler").append(...Ti.map((i,e)=>{let t=Te("button",{type:"button"},Te("span"));return t.onclick=()=>Io(2,.045+(e+.5)/13*.84),Te("li",{},t)}));Ue("#megaL").append(...[["tv",108],["tablet",133],["wear",92],["speaker",104],["home",98]].map(([i,e])=>Te("li",{},Te("a",{href:"#catalogue","data-cat":i},Te("img",oa(e,Ri(Cn.find(t=>t.id===e))[0],"200px")),Te("span",{"data-t":"cat."+(i==="tv"?"tvs":i)}),Te("small",{textContent:xs(i)})))));function Em(i){mi=i,document.documentElement.lang=i==="zh"?"zh-Hant":i,document.title=xt("title"),Ue("meta[name=description]").content=xt("desc"),Gn("[data-t]").forEach(e=>{e.textContent=xt(e.dataset.t)}),Gn("[data-ph]").forEach(e=>{e.placeholder=xt(e.dataset.ph)}),Gn("[data-lang]").forEach(e=>e.setAttribute("aria-pressed",e.dataset.lang===i)),Ue("#shX").setAttribute("aria-label",xt("close")),Ue("#status").textContent="",Gn("[data-a]").forEach(e=>{e.setAttribute("aria-label",xt(e.dataset.a)),e.title=xt(e.dataset.a)}),Gn("[data-al]").forEach(e=>e.setAttribute("aria-label",xt(e.dataset.al))),[...Ue("#ruler").children].forEach((e,t)=>{let n=i==="de"?String(Ti[t]).replace(".",","):Ti[t];e.firstChild.firstChild.textContent=n,e.firstChild.setAttribute("aria-label",n+'"')}),e_(),s_(),aa(),gi(),yd(),Co(),dd=0,Um(),Pi.last=-1,To?.text(),Ji?.build(),cu?.text(),hu()}Gn("[data-lang]").forEach(i=>i.onclick=()=>{try{localStorage.jaynicsLang=i.dataset.lang}catch{}Em(i.dataset.lang)});var jS=["all","tv","vidaa","android","led","tablet","watch","band","speaker","home"],hr=new Set,Wn="all",Eo="",ra=!1,fr="",dr=0,ni=i=>i.cat==="led"||i.size?i.name:`${i.desc}`,wm=i=>i.size?i.desc:i.name;function aa(){Ue("#chips").replaceChildren(...[...jS,...Wn==="wear"?["wear"]:[],"saved"].map(e=>{let t=Te("button",{type:"button",textContent:xt("cat."+e),"aria-pressed":e===Wn});return e==="saved"?(t.classList.add("sv"),t.prepend(wo("heart")),sa.get().length&&t.append(Te("b",{textContent:sa.get().length}))):t.append(Te("small",{textContent:xs(e)})),["vidaa","android","led"].includes(e)&&t.classList.add("in"),t.onclick=()=>{Wn=e,ra=!1,fr="",aa(),gi()},t}));let i=["tv","vidaa","android","led"].includes(Wn);Ue("#res").hidden=!i,i&&Ue("#res").replaceChildren(...["","HD","FHD","UHD"].map(e=>{let t=Te("button",{type:"button",textContent:e?Gm[e]:xt("cat.all"),"aria-pressed":e===fr});return t.onclick=()=>{fr=e,ra=!1,aa(),gi()},t}))}var wo=i=>{let e=document.createElementNS("http://www.w3.org/2000/svg","svg"),t=document.createElementNS("http://www.w3.org/2000/svg","use");return e.setAttribute("class","i"),e.setAttribute("aria-hidden","true"),t.setAttribute("href","#i-"+i),e.append(t),e},QS=i=>i.size?i.name.match(/(UHD|FHD|HD)/)?.[1]:"";function e_(){Ue("#sort").replaceChildren(...[0,1,2,3].map(i=>Te("option",{value:i,textContent:xt("sort."+i),selected:i===dr})))}Ue("#sort").onchange=i=>{dr=+i.target.value,gi()};function t_(){let i=Eo.toLowerCase().replace(/["”″]|inch|zoll|吋/g,"").trim().split(/\s+/).filter(Boolean),e=Cn.filter(n=>{if((Wn==="saved"?!sa.has(n.id):!cd(n,Wn))||fr&&QS(n)!==fr)return!1;let s=`${n.name} ${n.desc} ${xt("cat."+n.cat)} ${ea.en["cat."+n.cat]}`.toLowerCase();return i.every(r=>/^\d+([.,]\d+)?$/.test(r)&&n.size?String(n.size).startsWith(r.replace(",","."))||r.length>2&&s.includes(r):s.includes(r))});if(Wn==="all"&&!dr&&!i.length){let n=["tv","wear","speaker","tablet","home"].map(r=>e.filter(a=>cd(a,r))),s=[];for(let r=0;s.length<e.length;r++)for(let a of n)a[r]&&s.push(a[r]);return s}let t=n=>n.size||(n.cat==="tablet"?parseFloat(n.desc)||10:0);return dr===3?e.sort((n,s)=>ni(n).localeCompare(ni(s),"en",{numeric:!0})):dr?e.sort((n,s)=>(t(n)-t(s))*(dr===1?1:-1)||0):e}function pd(i,e="add"){let t=Te("button",{type:"button",className:e}),n=()=>{let s=hr.has(i.id);t.textContent=xt(s?"cat.added":"cat.add"),t.setAttribute("aria-pressed",s)};return n(),t.setAttribute("aria-describedby","p"+i.id),t.onclick=()=>{hr.has(i.id)?hr.delete(i.id):hr.add(i.id),n(),yd()},t}function md(i,e,t){let n=()=>{let s=hm[e].has(t);i.setAttribute("aria-pressed",s);let r=xt(e==="fav"?s?"pp.saved":"pp.save":s?"pp.cmpd":"pp.cmp");i.setAttribute("aria-label",r),i.title=r};return n(),i.onclick=()=>{e==="cmp"&&!vs.has(t)&&vs.get().length>=4&&vs.flip(vs.get()[0]),hm[e].flip(t),n(),i.classList.remove("pop"),i.offsetWidth,i.classList.add("pop"),e==="fav"?(aa(),Wn==="saved"&&gi()):Co()},i}var dm=(i,e,t)=>{let n=Te("button",{type:"button",className:"ico "+t},wo(e==="fav"?"heart":"cmp"));return n.setAttribute("aria-describedby","p"+i.id),md(n,e,i.id)},Tm=i=>[...ru[i.id]?[{get s(){return au(i.id,"q")},full:1}]:[],...Ri(i).slice(1,6).map(e=>({get s(){return Ci(i.id,e)}})),...i.r?[{get s(){return Ci(i.id,"r")}}]:[]];function lu(i,e,t,n=Tm(t)){if(!n.length)return;let s=-1,r=null,a=n.length>1?Te("span",{className:"bars","aria-hidden":"true"},...n.map(()=>Te("i"))):null,o=l=>{if(r||(r=n.map(d=>Te("img",{alt:"",className:"alt"+(d.full?" full":"")})),e.append(...r,...a?[a]:[])),l===s)return;s=l;let c=r[l];c&&!c.src&&(c.src=n[l].s),e.classList.toggle("live",l>=0);let u=()=>r.forEach((d,h)=>d.classList.toggle("on",h===s));c&&!c.complete?c.decode().then(u,u):u(),a&&[...a.children].forEach((d,h)=>d.classList.toggle("on",h===l))};i.addEventListener("pointerenter",l=>{l.pointerType==="mouse"&&o(0)}),i.addEventListener("pointerleave",l=>{l.pointerType==="mouse"&&o(-1)}),i.addEventListener("pointermove",l=>{if(l.pointerType!=="mouse"||s<0)return;let c=e.getBoundingClientRect();l.clientY<c.bottom&&o(cn(Math.floor((l.clientX-c.left)/c.width*n.length),0,n.length-1))}),i.addEventListener("focusin",()=>{i.matches(":focus-visible")&&o(0)}),i.addEventListener("focusout",()=>o(-1)),e._show=o,e.dataset.still||Cm?.observe(e)}var Cm=matchMedia("(hover:none)").matches&&!Zi?new IntersectionObserver(i=>i.forEach(e=>{clearTimeout(e.target._t),e.isIntersecting?e.target._t=setTimeout(()=>e.target._show(0),260):e.target._show(-1)}),{rootMargin:"-46% 0px -46% 0px"}):null;function gi(){Cm?.disconnect();let i=t_(),e=ra||i.length<=24?i:i.slice(0,20),t=new Set(dr||Eo||Wn==="saved"||fr?[]:(Wn==="all"?["vidaa","watch","speaker","tablet","home"]:["vidaa","tablet","watch","band","speaker","home"]).map(n=>e.find(s=>s.cat===n&&ru[s.id])?.id));Ue("#grid").replaceChildren(...e.map(n=>{let s=t.has(n.id),r=s?Te("span",{className:"lit","data-still":1},Te("img",{src:au(n.id,"t"),alt:"",loading:"lazy"})):Te("span",{className:n.g?"lit":"lit sign"},Te("img",oa(n.id,Ri(n)[0],"(max-width:560px) 46vw, (max-width:1080px) 31vw, 340px"))),a=Te("button",{type:"button",className:"tile"},r,Te("strong",{textContent:ni(n),id:"p"+n.id}));return a.onclick=()=>la(n),lu(a,r,n,s?[{s:Ci(n.id,Ri(n)[0])},...Tm(n).slice(1)]:void 0),Te("li",{className:s?"xl":""},a,dm(n,"fav","heart"),Te("p",{textContent:wm(n)}),Te("div",{className:"acts"},pd(n),dm(n,"cmp","cm")))})),Ue("#count").textContent=i.length===1?xt("cat.count1"):xt("cat.count",{n:i.length}),Ue("#none").hidden=i.length>0,Ue("#none span").textContent=Wn==="saved"&&!sa.get().length?xt("cat.nosaved"):xt("cat.none",{q:Eo||xt("cat."+Wn)}),Ue("#none a").hidden=Wn==="saved"&&!sa.get().length,Ue("#more").hidden=e.length===i.length,Ue("#more").textContent=xt("cat.more",{n:i.length}),Rm()}function Rm(){let i=ou.list("seen").get().map(t=>Cn.find(n=>n.id===t)).slice(0,8),e=Ue("#seen");e.hidden=i.length<2,e.hidden||e.replaceChildren(Te("h3",{textContent:xt("pp.seen")}),Te("ul",{className:"strip small"},...i.map(t=>{let n=Te("span",{className:"lit"},Te("img",oa(t.id,Ri(t)[0],"180px"))),s=Te("button",{type:"button",className:"tile"},n,Te("strong",{textContent:ni(t)}));return lu(s,n,t),s.onclick=()=>la(t),Te("li",{},s)})))}Ue("#q").oninput=i=>{Eo=i.target.value,ra=!1,gi()};Ue("#more").onclick=()=>{ra=!0,gi()};document.addEventListener("click",i=>{let e=i.target.closest("[data-cat]");e&&(Wn=e.dataset.cat,fr="",Eo=Ue("#q").value="",ra=!1,aa(),gi())});var n_=i=>i.secs.flatMap(([e,t])=>{let n=t.filter(Array.isArray),s=t.filter(a=>!Array.isArray(a)),r=[Te("h4",{textContent:ta(e,mi)})];return s.length&&r.push(Te("ul",{},...s.map(a=>Te("li",{textContent:a})))),n.length&&r.push(Te("table",{},Te("tbody",{},...n.map(([a,o])=>Te("tr",{},Te("th",{scope:"row",textContent:ta(a,mi)}),Te("td",{textContent:o})))))),r}),nu=i=>Object.keys(ld).find(e=>ld[e].includes(i.cat))||i.cat,fm=0;function Pm(i){let e=Ue("#toast");e?.remove(),e=Te("div",{id:"toast",role:"status",textContent:i}),(Gn("dialog[open]").pop()||document.body).append(e),clearTimeout(fm),fm=setTimeout(()=>e.remove(),2600)}var Ji=null,cu=null,To=null,la=i=>Ji.open(i);function Co(i){let e=Ue("#dock");i&&i.append(e);let t=vs.get();if(e.hidden=!t.length,document.documentElement.classList.toggle("docked",!!t.length),!t.length)return;let n=Te("button",{type:"button",className:"btn small",textContent:xt(t.length>1?"cmp.go":"cmp.one",{n:t.length}),disabled:t.length<2}),s=Te("button",{type:"button",className:"ico","aria-label":xt("cmp.clear"),title:xt("cmp.clear")},wo("x"));n.onclick=i_,s.onclick=()=>{vs.clear(),Co(),Dm()},e.replaceChildren(Te("div",{className:"mini"},...t.map(r=>{let a=Cn.find(o=>o.id===r);return Te("img",{src:Ci(r,Ri(a)[0]),alt:ni(a),title:ni(a)})})),n,s)}function Dm(){gi(),Ji?.isOpen&&md(Ue("#ppCmp"),"cmp",Ji.p.id)}var Bs=Ue("#cmp");function i_(){gd(),Bs.open||Bs.showModal()}function gd(){let i=vs.get().map(o=>Cn.find(l=>l.id===o));if(!i.length)return Bs.close();let e=Ue("#cmpDiff").checked,t=[],n=new Map,s=(o,l,c)=>{n.has(o)||(n.set(o,{}),t.push(o));let u=n.get(o);u[l.id]=u[l.id]?u[l.id]+", "+c:c},r=i.every(o=>nu(o)===nu(i[0]));for(let o of i)for(let[l,c]of o.secs)if(l!=="Accessories")for(let u of c)Array.isArray(u)&&s(ta(l==="Atv system"||l==="Dtv system"?l:u[0],mi)+(l==="Atv system"||l==="Dtv system"?`, ${ta(u[0],mi)}`:""),o,u[1]);if(r){for(let o of i)for(let[l,c]of o.secs)if(/^Feature/.test(l))for(let u of c)!Array.isArray(u)&&u.length<60&&s(u,o,"\u2713")}let a=t.filter(o=>{let l=n.get(o);return i.filter(u=>l[u.id]).length<(i.length>2?2:1)&&!Object.values(l).includes("\u2713")?!1:!e||new Set(i.map(u=>l[u.id]||"")).size>1});Ue("#cmpT").style.setProperty("--k",i.length),Ue("#cmpT").replaceChildren(Te("table",{},Te("thead",{},Te("tr",{},Te("td"),...i.map(o=>{let l=Te("button",{type:"button",className:"ico","aria-label":xt("q.remove",{x:ni(o)})},wo("x")),c=Te("button",{type:"button",className:"tile"},Te("span",{className:"lit"},Te("img",{src:Ci(o.id,Ri(o)[0]),alt:""})),Te("strong",{textContent:ni(o)}));l.onclick=()=>{vs.flip(o.id),gd(),Co(),Dm()},c.onclick=()=>{Bs.close(),la(o)};let u=pd(o);return u.addEventListener("click",gi),Te("th",{scope:"col"},l,c,u)}))),Te("tbody",{},...a.map(o=>{let l=n.get(o),c=new Set(i.map(u=>l[u.id]||"")).size>1;return Te("tr",{className:c?"diff":""},Te("th",{scope:"row",textContent:o}),...i.map(u=>{let d=l[u.id];return Te("td",{textContent:d||"\u2013",...d==="\u2713"?{"aria-label":xt("cmp.yes"),className:"yes"}:d?{}:{className:"nil"}})}))}))))}Ue("#cmpDiff").onchange=gd;Ue("#cmpX").onclick=()=>Bs.close();Bs.onclick=i=>{i.target===Bs&&Bs.close()};var rd=new Set([0]);function s_(){Ue("#faqs").replaceChildren(...[0,1,2,3,4,5].map(i=>{let e=Te("details",{open:rd.has(i)},Te("summary",{textContent:xt(`faq.${i}.q`)}),Te("p",{textContent:xt(`faq.${i}.a`)}));return e.ontoggle=()=>{e.open?rd.add(i):rd.delete(i)},e}))}var Im=Ue("#helpB"),iu=Ue("#helpCard"),xd=i=>{iu.hidden=!i,Im.setAttribute("aria-expanded",i)};Im.onclick=()=>{xd(iu.hidden),iu.hidden||(To.chat(),matchMedia("(hover:hover)").matches&&Ue("#chIn").focus())};document.addEventListener("click",i=>{!iu.hidden&&i.target.isConnected&&(!i.target.closest("#help")||i.target.closest("#helpCard a"))&&xd(!1)});Ue("#toTop").onclick=()=>scrollTo({top:0,behavior:"instant"});var pm=["#show","#company","#catalogue","#plan","#papers","#reviews","#faq","#quote"];{let i=new IntersectionObserver(e=>{e.forEach(t=>{t.target._in=t.isIntersecting}),Ue("#help").classList.toggle("on",pm.some(t=>Ue(t)._in))},{rootMargin:"-40% 0px 0px 0px"});for(let e of pm)i.observe(Ue(e))}var Ro=Ue("#form");function yd(){let i=Cn.filter(e=>hr.has(e.id));Ue("#noitems").hidden=i.length>0,Ue("#qcount").hidden=!i.length,Ue("#qcount").textContent=i.length,Ue("#items").replaceChildren(...i.map(e=>{let t=Te("button",{type:"button","aria-label":xt("q.remove",{x:ni(e)})},ni(e),Te("span",{"aria-hidden":"true",textContent:"\xD7"}));return t.onclick=()=>{hr.delete(e.id),yd(),gi()},Te("li",{},t)}))}function Lm(){let i=new FormData(Ro),e=s=>(i.get(s)||"").trim(),t=Cn.filter(s=>hr.has(s.id)),n=[];return n.push("Hello Jaynics team,","","I would like a quote.","",`Name: ${e("name")}`),e("company")&&n.push(`Brand or company: ${e("company")}`),n.push(`Email: ${e("email")}`),e("country")&&n.push(`Country: ${e("country")}`),e("qty")&&n.push(`Quantity: ${e("qty")}`),t.length&&n.push("","Products:",...t.map(s=>`- ${s.name}${s.size?"":` (${s.desc})`}`)),i.getAll("c").length&&n.push("",`With our brand on: ${i.getAll("c").join(", ")}`),e("msg")&&n.push("",e("msg")),{subject:`Quote request${e("company")?" from "+e("company"):""}`,body:n.join(`
`)}}function Fm(){let i=null;for(let e of["name","email"]){let t=Ro.elements[e],n=!t.value.trim()||!t.checkValidity();t.setAttribute("aria-invalid",n),n&&!i&&(i=t)}return i&&(Ue("#status").textContent=xt("q.err"),i.focus()),!i}Ro.onsubmit=i=>{if(i.preventDefault(),!Fm())return;let e=Lm();location.href=`mailto:sales@jaynics.com?subject=${encodeURIComponent(e.subject)}&body=${encodeURIComponent(e.body)}`,Ue("#status").textContent=xt("q.sent")};Ue("#copy").onclick=async()=>{if(!Fm())return;let i=Lm(),e=`${i.subject}

${i.body}`;try{await navigator.clipboard.writeText(e),Ue("#status").textContent=xt("q.copied")}catch{let t=Te("textarea",{value:e});document.body.append(t),t.select();let n=document.execCommand("copy");t.remove(),Ue("#status").textContent=xt(n?"q.copied":"q.nocopy")}};Ro.addEventListener("input",i=>{i.target.getAttribute("aria-invalid")==="true"&&i.target.checkValidity()&&(i.target.removeAttribute("aria-invalid"),Ue("#status").textContent="")});{let i=["cat.led","cat.android","cat.vidaa","cat.tablet","logo","cat.watch","cat.band","cat.speaker","proc.1.h","logo"],e=()=>Te("div",{},...[...i,...i].map(t=>t==="logo"?Ue(".logo svg").cloneNode(!0):Te("span",{"data-t":t})));Ue("#tick").append(e(),e())}var mm=Ue("#tick"),gm=-1;function r_(){let i=cn(scrollY/(innerHeight*.2));if(i===gm)return;gm=i,mm.style.visibility=i<1?"":"hidden";let e=innerWidth;for(let t of mm.querySelectorAll("span,svg")){let n=cn(t.getBoundingClientRect().left/e),s=cn(i*2-n);t.style.transform=s?`translateY(${(s*s*74).toFixed(1)}px) rotate(${(s*9).toFixed(1)}deg)`:"",t.style.opacity=1-s}}var uu=[["tv",108],["tablet",133],["wear",93],["speaker",104],["home",98]],ys=Ue("#slides"),Nm=Ue("#deck"),bo=Ue("#tabs"),ud=Ue("#hold"),Us=uu.length;Nm.append(...uu.map(([i,e],t)=>{let n=Cn.find(r=>r.id===e),s=Te("button",{type:"button",className:"btn","data-t":"cat.open"});return s.onclick=()=>la(n),Te("li",{className:"s-"+i},Te("div",{className:"say"},Te("h2",{"data-t":"show."+t}),Te("div",{className:"row"},s,Te("a",{className:"btn ghost",href:"#catalogue","data-cat":i,"data-t":i==="tv"?"sizes.a":`range.${t-1}.a`}))),Te("div",{className:"pic"},Te("img",oa(e,Ri(n)[0],"(max-width:900px) 80vw, 52vw"))))}));Ue("#track").append(...[...uu,0].map(()=>Te("i")));ys.style.setProperty("--n",Us+1);bo.append(...uu.map(([i],e)=>{let t=Te("button",{type:"button"},Te("span",{"data-t":"cat."+i}),Te("i"));return t.onclick=()=>{Pi.k=0,Pi.go(e)},t}));var Pi={k:0,at:0,paused:Zi,over:!1,seen:!1,quiet:0,last:-1,go(i){ys.scrollTo({left:i*ys.clientWidth,behavior:Zi?"auto":"smooth"})},step(i){if(!this.seen)return;let e=ys.scrollLeft/(ys.clientWidth||1),t=Math.abs(e-this.last)<.001;if(this.quiet=t?this.quiet+i:0,this.quiet>.12&&e>Us-.02){ys.style.scrollSnapType="none",ys.scrollLeft=0,ys.style.scrollSnapType="",this.last=0;return}let n=Math.round(e)%Us;if(n!==this.at){this.at=n,this.k=0;let s=bo.children[n];bo.scrollTo({left:s.offsetLeft-(bo.clientWidth-s.offsetWidth)/2,behavior:"smooth"})}[...bo.children].forEach((s,r)=>{s.toggleAttribute("aria-current",r===n),s.lastChild.style.transform=`scaleX(${r===n?this.paused?1:this.k:0})`}),t||[...Nm.children].forEach((s,r)=>{let a=((r-e)%Us+Us)%Us;a>Us/2&&(a-=Us);let o=Math.abs(a);s.style.setProperty("--p",cn(a,-1,1).toFixed(3)),s.style.setProperty("--q",cn(1-o*2.1).toFixed(3)),s.style.setProperty("--r",cn(1.25-o*2).toFixed(3)),s.style.visibility=o<.8?"":"hidden",s.inert=r!==n}),this.last=e,!this.paused&&!this.over&&this.quiet>.1&&(this.k+=i/5.2)>=1&&(this.k=0,this.go(this.at+1))}},Um=()=>{ud.setAttribute("aria-label",xt(Pi.paused?"show.play":"show.pause")),ud.classList.toggle("off",Pi.paused),Ue("#show").setAttribute("aria-label",xt("show.label"))};ud.onclick=()=>{Pi.paused=!Pi.paused,Um()};for(let[i,e]of[["pointerenter",!0],["pointerleave",!1],["focusin",!0],["focusout",!1]])ys.addEventListener(i,t=>{t.pointerType!=="touch"&&(Pi.over=e)});new IntersectionObserver(([i])=>{Pi.seen=i.isIntersecting},{rootMargin:"80px"}).observe(Ue("#show"));var pr=Ue("#drift"),Bm=3,Om=[...pr.children].map((i,e)=>{let t=[108,92,104,110,98,90,85,133,84,88,83,111,97,103,86,94,101,132];for(let n=0;n<Bm;n++)i.append(...t.map(s=>{let r=Cn.find(o=>o.id===s),a=Te("button",{type:"button","aria-label":r.name,tabIndex:n?-1:0},Te("img",oa(s,Ri(r)[0],"(max-width:800px) 160px, 300px")));return a.onclick=()=>la(r),lu(a,a,r),Te("li",n?{"aria-hidden":"true"}:{},a)}));return{ul:i,x:0}});Zi&&(pr.style.overflowX="auto");var Po=!1,xm=scrollY,ad=0;pr.addEventListener("pointerover",i=>{i.pointerType==="mouse"&&(Po=!!i.target.closest("button"))});pr.addEventListener("pointerleave",()=>{Po=!1});pr.addEventListener("focusin",i=>{if(!i.target.matches(":focus-visible"))return;Po=!0;let e=Om.find(t=>t.ul.contains(i.target));e&&(e.x=i.target.parentNode.offsetLeft-innerWidth*.2)});pr.addEventListener("focusout",()=>{Po=!1});function a_(i){let e=scrollY-xm;if(xm=scrollY,Zi)return;let t=pr.getBoundingClientRect();t.bottom<-100||t.top>innerHeight+100||(ad+=(cn(e,-60,60)*14-ad)*(1-Math.exp(-i*6)),Om.forEach((n,s)=>{let r=n.ul.scrollWidth/Bm;n.x+=(s?-1:1)*((Po?0:46)+Math.abs(ad))*i,n.x=(n.x%r+r)%r,n.ul.style.transform=`translate3d(${(-n.x).toFixed(1)}px,0,0)`}))}var ym=0;(function i(e){requestAnimationFrame(i);let t=Math.min(((e||0)-ym)/1e3,.05);ym=e||0,t>0&&!Ji?.isOpen&&(r_(),a_(t),Pi.step(t),cu?.step(t))})();var km=()=>{let i={hour:"2-digit",minute:"2-digit",hour12:!1},e=new Date;Ue("#tYou").textContent=e.toLocaleTimeString("en-GB",i),Ue("#tWe").textContent=e.toLocaleTimeString("en-GB",{...i,timeZone:"Asia/Taipei"})};km();setInterval(km,1e4);Ue("#yr").textContent=new Date().getFullYear();var su=Ue(".menu"),vd=i=>{Ue("#top").classList.toggle("open",i),su.setAttribute("aria-expanded",i),su.textContent=xt(i?"close":"menu")};su.onclick=()=>vd(su.getAttribute("aria-expanded")!=="true");var hd=Ue("#prodB"),Do=i=>{Ue("#top").classList.toggle("prod",i),hd.setAttribute("aria-expanded",i)};hd.onclick=()=>Do(hd.getAttribute("aria-expanded")!=="true");Ue("#nav").onclick=i=>{i.target.closest("a")&&(vd(!1),Do(!1))};addEventListener("keydown",i=>{i.key==="Escape"&&(vd(!1),Do(!1))});document.addEventListener("click",i=>{i.target.closest("#nav")||Do(!1)});addEventListener("scroll",()=>{Ue("#top").classList.contains("prod")&&Do(!1)},{passive:!0});var o_=["hero","parts","sizes","range","process"].map(i=>Ue("#"+i)),Ao=[],Hm=1;function l_(i){let e=i.querySelector(".stagebox");return[e.offsetLeft,e.offsetTop,e.offsetWidth,e.offsetHeight]}function hu(){Hm=innerHeight;let i=Gn(".scene .pin").map(l_);ti?.fit(i),Ao=o_.map(e=>{let t=e.offsetTop;return[t,Math.max(t+1,t+e.offsetHeight-Ue(".pin").offsetHeight)]})}function Vm(i){for(let e=0;e<Ao.length;e++){let[t,n]=Ao[e],s=Ao[e+1]?.[0]??n+Hm;if(i<t)return 0;if(i<=n)return 2*e+(i-t)/(n-t);if(i<s)return 2*e+1+(i-n)/(s-n)}return 10}var Io=(i,e)=>{let[t,n]=Ao[i];scrollTo({top:t+(n-t)*e})};Gn("#parts .steps button").forEach((i,e)=>i.onclick=()=>Io(1,.13+(e+.55)*.125));Gn("#process .steps button").forEach((i,e)=>i.onclick=()=>Io(4,(e+.5)/6));var vm=Gn("#parts .steps li"),Sm=Gn("#process .steps li"),zm=[...Ue("#rangeStack").children],c_=[...Ue("#ruler").children];zm.forEach((i,e)=>{i.querySelector("button").onclick=()=>Io(3,(e+.5)/4)});var _m={},dd=0,od=(i,e,t)=>{_m[i]!==t&&(_m[i]=t,e.forEach((n,s)=>{n.classList.toggle("on",s===t);let r=n.querySelector("button");r&&(s===t?r.setAttribute("aria-current","step"):r.removeAttribute("aria-current"))}))},Gm={HD:"HD",FHD:"Full HD",UHD:"4K UHD"},Wm=Gn(".scene .pin");Wm.forEach((i,e)=>i.addEventListener("focusin",t=>{i.classList.contains("off")&&t.target.matches(":focus-visible")&&Io(e,e?.3:0)}));function u_(i,e){if(Wm.forEach((t,n)=>{let s=(n?cn((i-2*n+.3)/.25):1)*cn(1-(i-2*n-1.02)/.22);t.style.opacity=s.toFixed(3),t.classList.toggle("off",s<.5)}),od("parts",vm,i<2.13?-1:cn(Math.floor(e.seg),0,5)),od("range",zm,i<5.7?-1:cn(Math.floor(cn(i-6)*4+.02),0,3)),od("proc",Sm,i<7.9?-1:cn(Math.floor(cn(i-8)*6+.02),0,5)),i>7.9)for(let t=0;t<6;t++)Sm[t].style.setProperty("--f",cn((i-8)*6-t).toFixed(3));if(i>1.9&&i<3.3)for(let t=0;t<6;t++)vm[t].style.setProperty("--f",cn(e.seg-t).toFixed(3));if(i>3&&i<6){let t=Ti.reduce((s,r)=>Math.abs(r-e.sz)<Math.abs(s-e.sz)?r:s),n=Ue("#inch");if(n.style.setProperty("--k",cn((e.sz-18.5)/63.5).toFixed(3)),t!==dd){dd=t,c_.forEach((o,l)=>o.classList.toggle("on",Ti[l]===t)),n.textContent=(mi==="de"?String(t).replace(".",","):t)+'"';let s=Cn.filter(o=>o.size===t),r=[...new Set(s.map(o=>Gm[o.name.match(/(UHD|FHD|HD)/)[1]]))].sort(),a=["led","android","vidaa"].filter(o=>s.some(l=>l.cat===o)).map(o=>h_(o));Ue("#as").textContent=`${r.join(mi==="zh"?"\u3001":", ")}. ${xt("sizes.as")} ${a.join(mi==="zh"?"\u3001":", ")}${mi==="zh"?"\u3002":"."}`.replace(/\. (?=可選)/,"\uFF0C")}}}var h_=i=>xt("cat."+i),ti=null,qm=Ue("#stage");try{if(location.search.includes("no3d"))throw 0;ti=kp(qm,{reduced:Zi})}catch{document.documentElement.classList.add("no3d");for(let[e,t]of[["hero","82-m"],["range","133-m"],["process","104-0"]])Ue(`#${e} .pin`).append(Te("span",{className:"lit still"},Te("img",{src:Ci(...t.split("-")),alt:""})))}var Xm=i=>{ti?.setBrand(i),Ro.elements.company.value=i};Ue("#brand").oninput=i=>{let e=i.target.value.trim();Xm(e),Ji.brand(e)};Ue("#brand").onkeydown=i=>{i.key==="Enter"&&i.target.blur()};var zn=null,Mm=0,tu=0,pi={n:0,sum:0,before:0,settled:!1};function d_(i,e){if(pi.settled||!e||i>.25||(++pi.n>6&&(pi.sum+=i),pi.n<46))return;let t=pi.sum/40;pi.n=pi.sum=0,pi.before&&t>pi.before*.88?(ti.level--,pi.settled=!0):t>.024&&ti.level<2?(pi.before=t,ti.level++):pi.settled=ti.level>0}function Ym(i){requestAnimationFrame(Ym);let e=(i-Mm)/1e3;if(Mm=i,Ji?.isOpen)return;let t=Math.min(e,.05),n=Vm(scrollY);if(n>=9.98&&zn>9.95){zn=n;return}zn=zn===null||Zi||Math.abs(n-zn)>1.6?n:zn+(n-zn)*(1-Math.exp(-t*7)),Math.abs(n-zn)<1e-4&&(zn=n),tu=Math.abs(n-zn)>2e-4?0:tu+e,ti.motion(tu<.15),d_(e,tu===0),u_(zn,ti.frame(zn,t)),qm.style.opacity=1-cn((zn-9)/.24)}addEventListener("resize",hu);To=cm({$:Ue,el:Te,t:xt,DATA:Cn,label:ni,shots:Ri,src:Ci,icon:wo,reduced:Zi,toast:Pm,group:nu,lang:()=>mi,help:i=>xd(i)});fd&&(Ue("#pdf").href="https://btsai19.github.io/jaynics-site-test/site/jaynics-catalogue.pdf",Ue("#pdf").target="_blank");Ji=am({more:To,$:Ue,el:Te,t:xt,spec:ta,DATA:Cn,src:Ci,large:Am,shots:Ri,photo:oa,label:ni,sub:wm,addBtn:pd,SCENE:ru,sceneUrl:au,reduced:Zi,lively:lu,store:ou,toast:Pm,table:n_,mark:md,lang:()=>mi,group:nu,dock:Co,seen:Rm,refresh:()=>{gi(),aa()},brand:i=>{Ue("#brand").value=i,Xm(i)}});cu=om({$:Ue,el:Te,t:xt,DATA:Cn,SCENE:ru,ORDER:KS,sceneUrl:au,label:ni,reduced:Zi,open:la});var ia="en";try{ia=localStorage.jaynicsLang||ia}catch{}var bm=new URLSearchParams(location.search).get("lang");ea[bm]?ia=bm:ea[ia]||(ia="en");Em(ia);Ji.route();if(ti){let i=document.fonts,e=()=>ti.setBrand(Ue("#brand").value.trim(),!1);Promise.race([Promise.all([i.load('700 40px "Archivo"')]),new Promise(t=>setTimeout(t,1500))]).then(()=>{e(),hu(),setTimeout(()=>ti.powerOn(),250),requestAnimationFrame(Ym)}),window.__jaynics={scene:ti,timeline:Vm,set:t=>{zn=t}}}(window.__jaynics??={}).page=Ji;window.__jaynics.world=cu;window.__jaynics.more=To;window.__jaynics.show=Pi;addEventListener("load",hu);})();
