(()=>{var ef=0,Yu=1,tf=2;var qa=1,nf=2,qr=3,Ts=0,Rn=1,Gt=2,Ks=0,Xr=1,js=2,Zu=3,Ju=4,sf=5;var Qs=100,rf=101,af=102,of=103,lf=104,cf=200,uf=201,hf=202,df=203,$u=204,Ku=205,ff=206,pf=207,mf=208,gf=209,xf=210,yf=211,vf=212,Sf=213,_f=214,ml=0,gl=1,xl=2,Pr=3,yl=4,vl=5,Sl=6,_l=7,ju=0,Mf=1,bf=2,Ni=0,Qu=1,eh=2,th=3,Xa=4,nh=5,ih=6,Ya=7;var sh=300,as=301,Cs=302,Za=303,Ja=304,es=1e3,Ri=1001,Ml=1002,Vt=1003,Zl=1004;var rh=1005;var cn=1006,Af=1007;var er=1008;var On=1009,ah=1010,oh=1011,Yr=1012,Jl=1013,yi=1014,Pn=1015,$n=1016,$l=1017,Kl=1018,tr=1020,lh=35902,ch=35899,uh=1021,hh=1022,vi=1023,Di=1026,Ui=1027,jl=1028,Ql=1029,Rs=1030,ec=1031;var tc=1033,$a=33776,Ka=33777,ja=33778,Qa=33779,nc=35840,ic=35841,sc=35842,rc=35843,ac=36196,oc=37492,lc=37496,cc=37488,uc=37489,eo=37490,hc=37491,dc=37808,fc=37809,pc=37810,mc=37811,gc=37812,xc=37813,yc=37814,vc=37815,Sc=37816,_c=37817,Mc=37818,bc=37819,Ac=37820,Ec=37821,wc=36492,Tc=36494,Cc=36495,Rc=36283,Pc=36284,to=36285,Dc=36286;var _a=2300,bl=2301,dl=2302,Fu=2303,Nu=2400,Uu=2401,Bu=2402;var Ef=3200;var Ic=0,wf=1,os="",gn="srgb",Ma="srgb-linear",ba="linear",Ct="srgb";var fl=7680;var Tf=519,Cf=512,Rf=513,Pf=514,dh=515,Df=516,If=517,fh=518,ph=519,Lf=35044;var mh="300 es",ii=2e3,Dr=2001;function Vm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var zm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(zm.Float16Array=Float16Array);function Gm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ir(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ff(){let i=Ir("canvas");return i.style.display="block",i}var gd={},Lr=null;function gh(...i){let e="THREE."+i.shift();Lr?Lr("log",e,...i):console.log(e,...i)}function Nf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ut(...i){i=Nf(i);let e="THREE."+i.shift();if(Lr)Lr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ct(...i){i=Nf(i);let e="THREE."+i.shift();if(Lr)Lr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function si(...i){let e=i.join(" ");e in gd||(gd[e]=!0,ut(...i))}function Uf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Bf={[ml]:ml,[xl]:Sl,[yl]:yl,[Pr]:vl,[gl]:gl,[Sl]:xl,[_l]:_l,[vl]:Pr},Ii=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xd=1234567,xa=Math.PI/180,Fr=180/Math.PI;function nr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]+"-"+yn[e&255]+yn[e>>8&255]+"-"+yn[e>>16&15|64]+yn[e>>24&255]+"-"+yn[t&63|128]+yn[t>>8&255]+"-"+yn[t>>16&255]+yn[t>>24&255]+yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]).toLowerCase()}function vt(i,e,t){return Math.max(e,Math.min(t,i))}function xh(i,e){return(i%e+e)%e}function Wm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function qm(i,e,t){return i!==e?(t-i)/(e-i):0}function ya(i,e,t){return(1-t)*i+t*e}function Xm(i,e,t,n){return ya(i,e,1-Math.exp(-t*n))}function Ym(i,e=1){return e-Math.abs(xh(i,e*2)-e)}function Zm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Jm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function $m(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Km(i,e){return i+Math.random()*(e-i)}function jm(i){return i*(.5-Math.random())}function Qm(i){i!==void 0&&(xd=i);let e=xd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function e0(i){return i*xa}function t0(i){return i*Fr}function n0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function i0(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function no(i){return Math.pow(2,Math.floor(Math.log2(i)))}function s0(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),d=r((e-n)/2),h=a((e-n)/2),f=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*u,l*d,l*h,o*c);break;case"YZY":i.set(l*h,o*u,l*d,o*c);break;case"ZXZ":i.set(l*d,l*h,o*u,o*c);break;case"XZX":i.set(o*u,l*p,l*f,o*c);break;case"YXY":i.set(l*f,o*u,l*p,o*c);break;case"ZYZ":i.set(l*p,l*f,o*u,o*c);break;default:ut("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function yh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Of(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=yh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function kf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=yh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var io={DEG2RAD:xa,RAD2DEG:Fr,generateUUID:nr,clamp:vt,euclideanModulo:xh,mapLinear:Wm,inverseLerp:qm,lerp:ya,damp:Xm,pingpong:Ym,smoothstep:Zm,smootherstep:Jm,randInt:$m,randFloat:Km,randFloatSpread:jm,seededRandom:Qm,degToRad:e0,radToDeg:t0,isPowerOfTwo:n0,ceilPowerOfTwo:i0,floorPowerOfTwo:no,setQuaternionFromProperEuler:s0,normalize:kf,denormalize:Of},Ah=class Ah{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(vt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ah.prototype.isVector2=!0;var Ee=Ah,ri=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],h=r[a+0],f=r[a+1],p=r[a+2],y=r[a+3];if(d!==y||l!==h||c!==f||u!==p){let m=l*h+c*f+u*p+d*y;m<0&&(h=-h,f=-f,p=-p,y=-y,m=-m);let g=1-o;if(m<.9995){let v=Math.acos(m),A=Math.sin(v);g=Math.sin(g*v)/A,o=Math.sin(o*v)/A,l=l*g+h*o,c=c*g+f*o,u=u*g+p*o,d=d*g+y*o}else{l=l*g+h*o,c=c*g+f*o,u=u*g+p*o,d=d*g+y*o;let v=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=v,c*=v,u*=v,d*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[a],h=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+u*d+l*f-c*h,e[t+1]=l*p+u*h+c*d-o*f,e[t+2]=c*p+u*f+o*h-l*d,e[t+3]=u*p-o*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),d=o(r/2),h=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"YXZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"ZXY":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"ZYX":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"YZX":this._x=h*u*d+c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d-h*f*p;break;case"XZY":this._x=h*u*d-c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d+h*f*p;break;default:ut("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(vt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Eh=class Eh{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*u,this.y=n+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(vt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return cu.copy(this).projectOnVector(e),this.sub(cu)}reflect(e){return this.sub(cu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Eh.prototype.isVector3=!0;var k=Eh,cu=new k,yd=new ri,wh=class wh{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],p=n[8],y=s[0],m=s[3],g=s[6],v=s[1],A=s[4],M=s[7],E=s[2],_=s[5],x=s[8];return r[0]=a*y+o*v+l*E,r[3]=a*m+o*A+l*_,r[6]=a*g+o*M+l*x,r[1]=c*y+u*v+d*E,r[4]=c*m+u*A+d*_,r[7]=c*g+u*M+d*x,r[2]=h*y+f*v+p*E,r[5]=h*m+f*A+p*_,r[8]=h*g+f*M+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*r,f=c*r-a*l,p=t*d+n*h+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return e[0]=d*y,e[1]=(s*c-u*n)*y,e[2]=(o*n-s*a)*y,e[3]=h*y,e[4]=(u*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=f*y,e[7]=(n*l-c*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return si("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(uu.makeScale(e,t)),this}rotate(e){return si("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(uu.makeRotation(-e)),this}translate(e,t){return si("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(uu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};wh.prototype.isMatrix3=!0;var dt=wh,uu=new dt,vd=new dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sd=new dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function r0(){let i={enabled:!0,workingColorSpace:Ma,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ct&&(s.r=Qi(s.r),s.g=Qi(s.g),s.b=Qi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ct&&(s.r=Rr(s.r),s.g=Rr(s.g),s.b=Rr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===os?ba:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ma]:{primaries:e,whitePoint:n,transfer:ba,toXYZ:vd,fromXYZ:Sd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:gn},outputColorSpaceConfig:{drawingBufferColorSpace:gn}},[gn]:{primaries:e,whitePoint:n,transfer:Ct,toXYZ:vd,fromXYZ:Sd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:gn}}}),i}var At=r0();function Qi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Rr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var pr,Al=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{pr===void 0&&(pr=Ir("canvas")),pr.width=e.width,pr.height=e.height;let s=pr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=pr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ir("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Qi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Qi(t[n]/255)*255):t[n]=Qi(t[n]);return{data:t,width:e.width,height:e.height}}else return ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},a0=0,Nr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=nr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(hu(s[a].image)):r.push(hu(s[a]))}else r=hu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function hu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Al.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ut("Texture: Unable to serialize Texture."),{})}var o0=0,du=new k,Sn=class i extends Ii{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ri,s=Ri,r=cn,a=er,o=vi,l=On,c=i.DEFAULT_ANISOTROPY,u=os){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=nr(),this.name="",this.source=new Nr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new dt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(du).x}get height(){return this.source.getSize(du).y}get depth(){return this.source.getSize(du).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ut(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ut(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==sh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case es:e.x=e.x-Math.floor(e.x);break;case Ri:e.x=e.x<0?0:1;break;case Ml:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case es:e.y=e.y-Math.floor(e.y);break;case Ri:e.y=e.y<0?0:1;break;case Ml:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=sh;Sn.DEFAULT_ANISOTROPY=1;var Th=class Th{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=vt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],p=l[9],y=l[2],m=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-y)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+y)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,M=(f+1)/2,E=(g+1)/2,_=(u+h)/4,x=(d+y)/4,S=(p+m)/4;return A>M&&A>E?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=_/n,r=x/n):M>E?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=_/s,r=S/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=x/r,s=S/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-p)*(m-p)+(d-y)*(d-y)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(d-y)/v,this.z=(h-u)/v,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this.w=vt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this.w=vt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(vt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Th.prototype.isVector4=!0;var Rt=Th,El=class extends Ii{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Sn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Nr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},un=class extends El{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Aa=class extends Sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var wl=class extends Sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Yl=class Yl{constructor(e,t,n,s,r,a,o,l,c,u,d,h,f,p,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,d,h,f,p,y,m)}set(e,t,n,s,r,a,o,l,c,u,d,h,f,p,y,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=d,g[14]=h,g[3]=f,g[7]=p,g[11]=y,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Yl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/mr.setFromMatrixColumn(e,0).length(),r=1/mr.setFromMatrixColumn(e,1).length(),a=1/mr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=a*u,f=a*d,p=o*u,y=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+p*c,t[5]=h-y*c,t[9]=-o*l,t[2]=y-h*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,f=l*d,p=c*u,y=c*d;t[0]=h+y*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=f*o-p,t[6]=y+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,f=l*d,p=c*u,y=c*d;t[0]=h-y*o,t[4]=-a*d,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*u,t[9]=y-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,f=a*d,p=o*u,y=o*d;t[0]=l*u,t[4]=p*c-f,t[8]=h*c+y,t[1]=l*d,t[5]=y*c+h,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,f=a*c,p=o*l,y=o*c;t[0]=l*u,t[4]=y-h*d,t[8]=p*d+f,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*d+p,t[10]=h-y*d}else if(e.order==="XZY"){let h=a*l,f=a*c,p=o*l,y=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+y,t[5]=a*u,t[9]=f*d-p,t[2]=p*d-f,t[6]=o*u,t[10]=y*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(l0,e,c0)}lookAt(e,t,n){let s=this.elements;return Wn.subVectors(e,t),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),ys.crossVectors(n,Wn),ys.lengthSq()===0&&(Math.abs(n.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),ys.crossVectors(n,Wn)),ys.normalize(),Uo.crossVectors(Wn,ys),s[0]=ys.x,s[4]=Uo.x,s[8]=Wn.x,s[1]=ys.y,s[5]=Uo.y,s[9]=Wn.y,s[2]=ys.z,s[6]=Uo.z,s[10]=Wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],p=n[2],y=n[6],m=n[10],g=n[14],v=n[3],A=n[7],M=n[11],E=n[15],_=s[0],x=s[4],S=s[8],D=s[12],T=s[1],R=s[5],I=s[9],L=s[13],N=s[2],B=s[6],Y=s[10],G=s[14],Z=s[3],V=s[7],ne=s[11],te=s[15];return r[0]=a*_+o*T+l*N+c*Z,r[4]=a*x+o*R+l*B+c*V,r[8]=a*S+o*I+l*Y+c*ne,r[12]=a*D+o*L+l*G+c*te,r[1]=u*_+d*T+h*N+f*Z,r[5]=u*x+d*R+h*B+f*V,r[9]=u*S+d*I+h*Y+f*ne,r[13]=u*D+d*L+h*G+f*te,r[2]=p*_+y*T+m*N+g*Z,r[6]=p*x+y*R+m*B+g*V,r[10]=p*S+y*I+m*Y+g*ne,r[14]=p*D+y*L+m*G+g*te,r[3]=v*_+A*T+M*N+E*Z,r[7]=v*x+A*R+M*B+E*V,r[11]=v*S+A*I+M*Y+E*ne,r[15]=v*D+A*L+M*G+E*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],p=e[3],y=e[7],m=e[11],g=e[15],v=l*f-c*h,A=o*f-c*d,M=o*h-l*d,E=a*f-c*u,_=a*h-l*u,x=a*d-o*u;return t*(y*v-m*A+g*M)-n*(p*v-m*E+g*_)+s*(p*A-y*E+g*x)-r*(p*M-y*_+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],p=e[12],y=e[13],m=e[14],g=e[15],v=t*o-n*a,A=t*l-s*a,M=t*c-r*a,E=n*l-s*o,_=n*c-r*o,x=s*c-r*l,S=u*y-d*p,D=u*m-h*p,T=u*g-f*p,R=d*m-h*y,I=d*g-f*y,L=h*g-f*m,N=v*L-A*I+M*R+E*T-_*D+x*S;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/N;return e[0]=(o*L-l*I+c*R)*B,e[1]=(s*I-n*L-r*R)*B,e[2]=(y*x-m*_+g*E)*B,e[3]=(h*_-d*x-f*E)*B,e[4]=(l*T-a*L-c*D)*B,e[5]=(t*L-s*T+r*D)*B,e[6]=(m*M-p*x-g*A)*B,e[7]=(u*x-h*M+f*A)*B,e[8]=(a*I-o*T+c*S)*B,e[9]=(n*T-t*I-r*S)*B,e[10]=(p*_-y*M+g*v)*B,e[11]=(d*M-u*_-f*v)*B,e[12]=(o*D-a*R-l*S)*B,e[13]=(t*R-n*D+s*S)*B,e[14]=(y*A-p*E-m*v)*B,e[15]=(u*E-d*A+h*v)*B,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,d=o+o,h=r*c,f=r*u,p=r*d,y=a*u,m=a*d,g=o*d,v=l*c,A=l*u,M=l*d,E=n.x,_=n.y,x=n.z;return s[0]=(1-(y+g))*E,s[1]=(f+M)*E,s[2]=(p-A)*E,s[3]=0,s[4]=(f-M)*_,s[5]=(1-(h+g))*_,s[6]=(m+v)*_,s[7]=0,s[8]=(p+A)*x,s[9]=(m-v)*x,s[10]=(1-(h+y))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=mr.set(s[0],s[1],s[2]).length(),o=mr.set(s[4],s[5],s[6]).length(),l=mr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),fi.copy(this);let c=1/a,u=1/o,d=1/l;return fi.elements[0]*=c,fi.elements[1]*=c,fi.elements[2]*=c,fi.elements[4]*=u,fi.elements[5]*=u,fi.elements[6]*=u,fi.elements[8]*=d,fi.elements[9]*=d,fi.elements[10]*=d,t.setFromRotationMatrix(fi),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=ii,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(n-s),h=(t+e)/(t-e),f=(n+s)/(n-s),p,y;if(l)p=r/(a-r),y=a*r/(a-r);else if(o===ii)p=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Dr)p=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=ii,l=!1){let c=this.elements,u=2/(t-e),d=2/(n-s),h=-(t+e)/(t-e),f=-(n+s)/(n-s),p,y;if(l)p=1/(a-r),y=a/(a-r);else if(o===ii)p=-2/(a-r),y=-(a+r)/(a-r);else if(o===Dr)p=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Yl.prototype.isMatrix4=!0;var bt=Yl,mr=new k,fi=new bt,l0=new k(0,0,0),c0=new k(1,1,1),ys=new k,Uo=new k,Wn=new k,_d=new bt,Md=new ri,ts=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-vt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(vt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-vt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return _d.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_d,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Md.setFromEuler(this),this.setFromQuaternion(Md,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ts.DEFAULT_ORDER="XYZ";var Ea=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},u0=0,bd=new k,gr=new ri,Zi=new bt,Bo=new k,ua=new k,h0=new k,d0=new ri,Ad=new k(1,0,0),Ed=new k(0,1,0),wd=new k(0,0,1),Td={type:"added"},f0={type:"removed"},xr={type:"childadded",child:null},fu={type:"childremoved",child:null},pu=!0,mu=!0,sn=class i extends Ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=nr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new k,t=new ts,n=new ri,s=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new bt},normalMatrix:{value:new dt}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=pu,this.matrixWorldAutoUpdate=mu,this.matrixWorldNeedsUpdate=!1,this.layers=new Ea,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return gr.setFromAxisAngle(e,t),this.quaternion.multiply(gr),this}rotateOnWorldAxis(e,t){return gr.setFromAxisAngle(e,t),this.quaternion.premultiply(gr),this}rotateX(e){return this.rotateOnAxis(Ad,e)}rotateY(e){return this.rotateOnAxis(Ed,e)}rotateZ(e){return this.rotateOnAxis(wd,e)}translateOnAxis(e,t){return bd.copy(e).applyQuaternion(this.quaternion),this.position.add(bd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ad,e)}translateY(e){return this.translateOnAxis(Ed,e)}translateZ(e){return this.translateOnAxis(wd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Bo.copy(e):Bo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ua.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zi.lookAt(ua,Bo,this.up):Zi.lookAt(Bo,ua,this.up),this.quaternion.setFromRotationMatrix(Zi),s&&(Zi.extractRotation(s.matrixWorld),gr.setFromRotationMatrix(Zi),this.quaternion.premultiply(gr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ct("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Td),xr.child=e,this.dispatchEvent(xr),xr.child=null):ct("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(f0),fu.child=e,this.dispatchEvent(fu),fu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Zi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Td),xr.child=e,this.dispatchEvent(xr),xr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,e,h0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,d0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),pu}static set DEFAULT_MATRIX_AUTO_UPDATE(e){si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),pu=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),mu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),mu=e}};sn.DEFAULT_UP=new k(0,1,0);var et=class extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},p0={type:"move"},Ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),g=this._getHandJoint(c,y);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&h>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(p0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new et;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Hf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},Bs={h:0,s:0,l:0};function gu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var rt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=At.workingColorSpace){return this.r=e,this.g=t,this.b=n,At.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=At.workingColorSpace){if(e=xh(e,1),t=vt(t,0,1),n=vt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=gu(a,r,e+1/3),this.g=gu(a,r,e),this.b=gu(a,r,e-1/3)}return At.colorSpaceToWorking(this,s),this}setStyle(e,t=gn){function n(r){r!==void 0&&parseFloat(r)<1&&ut("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ut("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ut("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gn){let n=Hf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ut("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qi(e.r),this.g=Qi(e.g),this.b=Qi(e.b),this}copyLinearToSRGB(e){return this.r=Rr(e.r),this.g=Rr(e.g),this.b=Rr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gn){return At.workingToColorSpace(vn.copy(this),e),Math.round(vt(vn.r*255,0,255))*65536+Math.round(vt(vn.g*255,0,255))*256+Math.round(vt(vn.b*255,0,255))}getHexString(e=gn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=At.workingColorSpace){At.workingToColorSpace(vn.copy(this),t);let n=vn.r,s=vn.g,r=vn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=At.workingColorSpace){return At.workingToColorSpace(vn.copy(this),t),e.r=vn.r,e.g=vn.g,e.b=vn.b,e}getStyle(e=gn){At.workingToColorSpace(vn.copy(this),e);let t=vn.r,n=vn.g,s=vn.b;return e!==gn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(pi),this.setHSL(pi.h+e,pi.s+t,pi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(pi),e.getHSL(Bs),pi.s===0&&(pi.h=Bs.h),Bs.s===0&&(Bs.h=pi.h);let n=ya(pi.h,Bs.h,t),s=ya(pi.s,Bs.s,t),r=ya(pi.l,Bs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new rt;rt.NAMES=Hf;var wa=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new rt(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Li=class extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ts,this.environmentIntensity=1,this.environmentRotation=new ts,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},mi=new k,Ji=new k,xu=new k,$i=new k,yr=new k,vr=new k,Cd=new k,yu=new k,vu=new k,Su=new k,_u=new Rt,Mu=new Rt,bu=new Rt,Ta=class i{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),mi.subVectors(e,t),s.cross(mi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){mi.subVectors(s,t),Ji.subVectors(n,t),xu.subVectors(e,t);let a=mi.dot(mi),o=mi.dot(Ji),l=mi.dot(xu),c=Ji.dot(Ji),u=Ji.dot(xu),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-o*u)*h,p=(a*u-o*l)*h;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,$i)===null?!1:$i.x>=0&&$i.y>=0&&$i.x+$i.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,$i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,$i.x),l.addScaledVector(a,$i.y),l.addScaledVector(o,$i.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return _u.setScalar(0),Mu.setScalar(0),bu.setScalar(0),_u.fromBufferAttribute(e,t),Mu.fromBufferAttribute(e,n),bu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(_u,r.x),a.addScaledVector(Mu,r.y),a.addScaledVector(bu,r.z),a}static isFrontFacing(e,t,n,s){return mi.subVectors(n,t),Ji.subVectors(e,t),mi.cross(Ji).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mi.subVectors(this.c,this.b),Ji.subVectors(this.a,this.b),mi.cross(Ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;yr.subVectors(s,n),vr.subVectors(r,n),yu.subVectors(e,n);let l=yr.dot(yu),c=vr.dot(yu);if(l<=0&&c<=0)return t.copy(n);vu.subVectors(e,s);let u=yr.dot(vu),d=vr.dot(vu);if(u>=0&&d<=u)return t.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(yr,a);Su.subVectors(e,r);let f=yr.dot(Su),p=vr.dot(Su);if(p>=0&&f<=p)return t.copy(r);let y=f*c-l*p;if(y<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(vr,o);let m=u*p-f*d;if(m<=0&&d-u>=0&&f-p>=0)return Cd.subVectors(r,s),o=(d-u)/(d-u+(f-p)),t.copy(s).addScaledVector(Cd,o);let g=1/(m+y+h);return a=y*g,o=h*g,t.copy(n).addScaledVector(yr,a).addScaledVector(vr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Un=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,gi):gi.fromBufferAttribute(r,a),gi.applyMatrix4(e.matrixWorld),this.expandByPoint(gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Oo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Oo.copy(n.boundingBox)),Oo.applyMatrix4(e.matrixWorld),this.union(Oo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,gi),gi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ha),ko.subVectors(this.max,ha),Sr.subVectors(e.a,ha),_r.subVectors(e.b,ha),Mr.subVectors(e.c,ha),!Au(m0,Sr,_r,Mr,ko)))return!1;vs.subVectors(_r,Sr),Ss.subVectors(Mr,_r),Os.subVectors(Sr,Mr);let t=[0,-vs.z,vs.y,0,-Ss.z,Ss.y,0,-Os.z,Os.y,vs.z,0,-vs.x,Ss.z,0,-Ss.x,Os.z,0,-Os.x,-vs.y,vs.x,0,-Ss.y,Ss.x,0,-Os.y,Os.x,0];return Au(t,Sr,_r,Mr,ko)?(Ho.crossVectors(vs,Ss),t=[Ho.x,Ho.y,Ho.z],Au(t,Sr,_r,Mr,ko)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ki=[new k,new k,new k,new k,new k,new k,new k,new k],gi=new k,Oo=new Un,Sr=new k,_r=new k,Mr=new k,vs=new k,Ss=new k,Os=new k,ha=new k,ko=new k,Ho=new k,ks=new k,m0=[1,0,0,0,1,0,0,0,1];function Au(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ks.fromArray(i,r);let o=s.x*Math.abs(ks.x)+s.y*Math.abs(ks.y)+s.z*Math.abs(ks.z),l=e.dot(ks),c=t.dot(ks),u=n.dot(ks);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Qt=new k,Vo=new Ee,g0=0,Nn=class extends Ii{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:g0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Lf,this.updateRanges=[],this.gpuType=Pn,this.version=0,this._normalizationScale=e!==void 0?yh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Vo.fromBufferAttribute(this,t),Vo.applyMatrix3(e),this.setXY(t,Vo.x,Vo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Of(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):kf(e,this.array)}};var Br=class extends Nn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Or=class extends Nn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var yt=class extends Nn{constructor(e,t,n){super(new Float32Array(e),t,n)}},x0=new Un,da=new k,Eu=new k,ns=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):x0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;da.subVectors(e,this.center);let t=da.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(da,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Eu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(da.copy(e.center).add(Eu)),this.expandByPoint(da.copy(e.center).sub(Eu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},y0=0,ni=new bt,wu=new sn,br=new k,qn=new Un,fa=new Un,Ti=new k,zo=new k,Go=new k,Ot=class i extends Ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:y0++}),this.uuid=nr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Vm(e)?Or:Br)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new dt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ni.makeRotationFromQuaternion(e),this.applyMatrix4(ni),this}rotateX(e){return ni.makeRotationX(e),this.applyMatrix4(ni),this}rotateY(e){return ni.makeRotationY(e),this.applyMatrix4(ni),this}rotateZ(e){return ni.makeRotationZ(e),this.applyMatrix4(ni),this}translate(e,t,n){return ni.makeTranslation(e,t,n),this.applyMatrix4(ni),this}scale(e,t,n){return ni.makeScale(e,t,n),this.applyMatrix4(ni),this}lookAt(e){return wu.lookAt(e),wu.updateMatrix(),this.applyMatrix4(wu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(br).negate(),this.translate(br.x,br.y,br.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new yt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];qn.setFromBufferAttribute(r),this.morphTargetsRelative?(zo.addVectors(this.boundingBox.min,qn.min),Go.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(zo),this.boundingBox.expandByPoint(Go)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ct('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ns);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(qn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];fa.setFromBufferAttribute(o),this.morphTargetsRelative?(zo.addVectors(qn.min,fa.min),Go.addVectors(qn.max,fa.max),qn.expandByPoint(zo),qn.expandByPoint(Go)):(qn.expandByPoint(fa.min),qn.expandByPoint(fa.max))}qn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ti.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ti));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ti.fromBufferAttribute(o,c),l&&(br.fromBufferAttribute(e,c),Ti.add(br)),s=Math.max(s,n.distanceToSquared(Ti))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ct('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ct("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Nn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new k,l[D]=new k;let u=new k,d=new k,h=new k,f=new Ee,p=new Ee,y=new Ee,m=new k,g=new k;function v(D,T,R){c[D]=c[T]=c[R]=1,u.fromBufferAttribute(n,D),d.fromBufferAttribute(n,T),h.fromBufferAttribute(n,R),f.fromBufferAttribute(r,D),p.fromBufferAttribute(r,T),y.fromBufferAttribute(r,R),d.sub(u),h.sub(u),p.sub(f),y.sub(f);let I=1/(p.x*y.y-y.x*p.y);isFinite(I)&&(m.copy(d).multiplyScalar(y.y).addScaledVector(h,-p.y).multiplyScalar(I),g.copy(h).multiplyScalar(p.x).addScaledVector(d,-y.x).multiplyScalar(I),o[D].add(m),o[T].add(m),o[R].add(m),l[D].add(g),l[T].add(g),l[R].add(g))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let D=0,T=A.length;D<T;++D){let R=A[D],I=R.start,L=R.count;for(let N=I,B=Math.min(e.count,I+L);N<B;N+=3)v(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let M=new k,E=new k,_=new k,x=new k;function S(D){_.fromBufferAttribute(s,D),x.copy(_);let T=o[D];M.copy(T),M.sub(_.multiplyScalar(_.dot(T))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),E.crossVectors(x,T);let I=E.dot(l[D])<0?-1:1;a.setXYZW(D,M.x,M.y,M.z,I)}for(let D=0,T=n.count;D<T;++D)c[D]&&S(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Nn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let s=new k,r=new k,a=new k,o=new k,l=new k,c=new k,u=new k,d=new k;if(e)for(let h=0,f=e.count;h<f;h+=3){let p=e.getX(h+0),y=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,m),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ti.fromBufferAttribute(e,t),Ti.normalize(),e.setXYZ(t,Ti.x,Ti.y,Ti.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),f=0,p=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*u;for(let g=0;g<u;g++)h[p++]=c[f++]}return new Nn(h,u,d)}if(this.index===null)return ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=e(h,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Tu=new k,v0=new k,S0=new dt,Xn=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Tu.subVectors(n,t).cross(v0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Tu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||S0.getNormalMatrix(e),s=this.coplanarPoint(Tu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},_0=0,is=class extends Ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_0++}),this.uuid=nr(),this.name="",this.type="Material",this.blending=Xr,this.side=Ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$u,this.blendDst=Ku,this.blendEquation=Qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new rt(0,0,0),this.blendAlpha=0,this.depthFunc=Pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fl,this.stencilZFail=fl,this.stencilZPass=fl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ut(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ut(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new rt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Xn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ee().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ee().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ji=new k,Cu=new k,Wo=new k,qo=new k,Ca=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ji)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ji.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ji.copy(this.origin).addScaledVector(this.direction,t),ji.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Cu.copy(e).add(t).multiplyScalar(.5),Wo.copy(t).sub(e).normalize(),qo.copy(this.origin).sub(Cu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Wo),o=qo.dot(this.direction),l=-qo.dot(Wo),c=qo.lengthSq(),u=Math.abs(1-a*a),d,h,f,p;if(u>0)if(d=a*l-o,h=a*o-l,p=r*u,d>=0)if(h>=-p)if(h<=p){let y=1/u;d*=y,h*=y,f=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h<=-p?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=p?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Cu).addScaledVector(Wo,h),f}intersectSphere(e,t){if(e.radius<0)return null;ji.subVectors(e.center,this.origin);let n=ji.dot(this.direction),s=ji.dot(ji)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ji)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=e.x-a.x,h=e.y-a.y,f=e.z-a.z,p=t.x-a.x,y=t.y-a.y,m=t.z-a.z,g=n.x-a.x,v=n.y-a.y,A=n.z-a.z,M=Math.abs(l),E=Math.abs(c),_=Math.abs(u),x,S,D,T,R,I,L,N,B,Y,G,Z;if(M>=E&&M>=_?(D=l,I=d,B=p,Z=g,l>=0?(x=c,S=u,T=h,R=f,L=y,N=m,Y=v,G=A):(x=u,S=c,T=f,R=h,L=m,N=y,Y=A,G=v)):E>=_?(D=c,I=h,B=y,Z=v,c>=0?(x=u,S=l,T=f,R=d,L=m,N=p,Y=A,G=g):(x=l,S=u,T=d,R=f,L=p,N=m,Y=g,G=A)):(D=u,I=f,B=m,Z=A,u>=0?(x=l,S=c,T=d,R=h,L=p,N=y,Y=g,G=v):(x=c,S=l,T=h,R=d,L=y,N=p,Y=v,G=g)),D===0)return null;let V=x/D,ne=S/D,te=1/D,ue=T-V*I,De=R-ne*I,X=L-V*B,xe=N-ne*B,pe=Y-V*Z,Ge=G-ne*Z,$=pe*xe-Ge*X,me=ue*Ge-De*pe,je=X*De-xe*ue;if(s){if($<0||me<0||je<0)return null}else if(($<0||me<0||je<0)&&($>0||me>0||je>0))return null;let we=$+me+je;if(we===0)return null;let Ye=te*($*I+me*B+je*Z);return(we>0?Ye<0:Ye>0)?null:this.at(Ye/we,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ft=class extends is{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ts,this.combine=ju,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Rd=new bt,Hs=new Ca,Xo=new ns,Pd=new k,Yo=new k,Zo=new k,Jo=new k,Dd=new k,Id=new k,Ld=new k,$o=new Ee,Ko=new Ee,jo=new Ee,Ru=new Rt,Qo=new Rt,Fd=new k,el=new k,It=class extends sn{constructor(e=new Ot,t=new Ft){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Qo.setScalar(0);for(let c=0,u=a.length;c<u;c++){let d=l[c];d!==0&&(Ru.fromBufferAttribute(a[c],t),o?Qo.addScaledVector(Ru,d):Qo.addScaledVector(Ru.sub(n),d))}n.add(Qo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xo.copy(n.boundingSphere),Xo.applyMatrix4(r),Hs.copy(e.ray).recast(e.near),!(Xo.containsPoint(Hs.origin)===!1&&(Hs.intersectSphere(Xo,Pd)===null||Hs.origin.distanceToSquared(Pd)>(e.far-e.near)**2))&&(Rd.copy(r).invert(),Hs.copy(e.ray).applyMatrix4(Rd),!(n.boundingBox!==null&&Hs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Hs)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,y=h.length;p<y;p++){let m=h[p],g=a[m.materialIndex],v=Math.max(m.start,f.start),A=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let M=v,E=A;M<E;M+=3){let _=o.getX(M),x=o.getX(M+1),S=o.getX(M+2);s=tl(this,g,e,n,c,u,d,_,x,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let m=p,g=y;m<g;m+=3){let v=o.getX(m),A=o.getX(m+1),M=o.getX(m+2);s=tl(this,a,e,n,c,u,d,v,A,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,y=h.length;p<y;p++){let m=h[p],g=a[m.materialIndex],v=Math.max(m.start,f.start),A=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=v,E=A;M<E;M+=3){let _=M,x=M+1,S=M+2;s=tl(this,g,e,n,c,u,d,_,x,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let m=p,g=y;m<g;m+=3){let v=m,A=m+1,M=m+2;s=tl(this,a,e,n,c,u,d,v,A,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function M0(i,e,t,n,s,r,a,o){let l;if(e.side===Rn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Ts,o),l===null)return null;el.copy(o),el.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(el);return c<t.near||c>t.far?null:{distance:c,point:el.clone(),object:i}}function tl(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Yo),i.getVertexAttribute("position",l,Zo),i.getVertexAttribute("position",c,Jo);let u=M0(i,e,t,n,Yo,Zo,Jo,Fd);if(u){let d=new k;Ta.getBarycoord(Fd,Yo,Zo,Jo,d),s&&(i.getVertexAttribute("uv",o,$o),i.getVertexAttribute("uv",l,Ko),i.getVertexAttribute("uv",c,jo),u.uv=new Ee().addScaledVector($o,d.x).addScaledVector(Ko,d.y).addScaledVector(jo,d.z)),r&&(i.getVertexAttribute("uv1",o,$o),i.getVertexAttribute("uv1",l,Ko),i.getVertexAttribute("uv1",c,jo),u.uv1=new Ee().addScaledVector($o,d.x).addScaledVector(Ko,d.y).addScaledVector(jo,d.z)),a&&(i.getVertexAttribute("normal",o,Dd),i.getVertexAttribute("normal",l,Id),i.getVertexAttribute("normal",c,Ld),u.normal=new k().addScaledVector(Dd,d.x).addScaledVector(Id,d.y).addScaledVector(Ld,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new k,materialIndex:0};Ta.getNormal(Yo,Zo,Jo,h.normal),u.face=h,u.barycoord=d}return u}var Ra=class extends Sn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Vt,u=Vt,d,h){super(null,a,o,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var kr=class extends Nn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ar=new bt,Nd=new bt,nl=[],Ud=new Un,b0=new bt,pa=new It,ma=new ns,zs=class extends It{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new kr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,b0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Un),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ar),Ud.copy(e.boundingBox).applyMatrix4(Ar),this.boundingBox.union(Ud)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ns),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ar),ma.copy(e.boundingSphere).applyMatrix4(Ar),this.boundingSphere.union(ma)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(pa.geometry=this.geometry,pa.material=this.material,pa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ma.copy(this.boundingSphere),ma.applyMatrix4(n),e.ray.intersectsSphere(ma)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ar),Nd.multiplyMatrices(n,Ar),pa.matrixWorld=Nd,pa.raycast(e,nl);for(let a=0,o=nl.length;a<o;a++){let l=nl[a];l.instanceId=r,l.object=this,t.push(l)}nl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new kr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ra(new Float32Array(s*this.count),s,this.count,jl,Pn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Vs=new ns,A0=new Ee(.5,.5),il=new k,Ms=class{constructor(e=new Xn,t=new Xn,n=new Xn,s=new Xn,r=new Xn,a=new Xn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ii,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],p=r[8],y=r[9],m=r[10],g=r[11],v=r[12],A=r[13],M=r[14],E=r[15];if(s[0].setComponents(c-a,f-u,g-p,E-v).normalize(),s[1].setComponents(c+a,f+u,g+p,E+v).normalize(),s[2].setComponents(c+o,f+d,g+y,E+A).normalize(),s[3].setComponents(c-o,f-d,g-y,E-A).normalize(),n)s[4].setComponents(l,h,m,M).normalize(),s[5].setComponents(c-l,f-h,g-m,E-M).normalize();else if(s[4].setComponents(c-l,f-h,g-m,E-M).normalize(),t===ii)s[5].setComponents(c+l,f+h,g+m,E+M).normalize();else if(t===Dr)s[5].setComponents(l,h,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Vs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vs)}intersectsSprite(e){Vs.center.set(0,0,0);let t=A0.distanceTo(e.center);return Vs.radius=.7071067811865476+t,Vs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(il.x=s.normal.x>0?e.max.x:e.min.x,il.y=s.normal.y>0?e.max.y:e.min.y,il.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(il)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Bd=new bt,Tl=class i{constructor(){this.coordinateSystem=ii,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Bd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ms),n[s].setFromProjectionMatrix(Bd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ms),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Hr=class extends is{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new rt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Od=new bt,Ou=new Ca,sl=new ns,rl=new k,Gs=class extends sn{constructor(e=new Ot,t=new Hr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sl.copy(n.boundingSphere),sl.applyMatrix4(s),sl.radius+=r,e.ray.intersectsSphere(sl)===!1)return;Od.copy(s).invert(),Ou.copy(e.ray).applyMatrix4(Od);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=h,y=f;p<y;p++){let m=c.getX(p);rl.fromBufferAttribute(d,m),kd(rl,m,l,s,e,t,this)}}else{let h=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let p=h,y=f;p<y;p++)rl.fromBufferAttribute(d,p),kd(rl,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function kd(i,e,t,n,s,r,a){let o=Ou.distanceSqToPoint(i);if(o<t){let l=new k;Ou.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Pa=class extends Sn{constructor(e=[],t=as,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ws=class extends Sn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ss=class extends Sn{constructor(e,t,n=yi,s,r,a,o=Vt,l=Vt,c,u=Di,d=1){if(u!==Di&&u!==Ui)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Nr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Da=class extends ss{constructor(e,t=yi,n=as,s,r,a=Vt,o=Vt,l,c=Di){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ia=class extends Sn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},_n=class i extends Ot{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new yt(c,3)),this.setAttribute("normal",new yt(u,3)),this.setAttribute("uv",new yt(d,2));function p(y,m,g,v,A,M,E,_,x,S,D){let T=M/x,R=E/S,I=M/2,L=E/2,N=_/2,B=x+1,Y=S+1,G=0,Z=0,V=new k;for(let ne=0;ne<Y;ne++){let te=ne*R-L;for(let ue=0;ue<B;ue++){let De=ue*T-I;V[y]=De*v,V[m]=te*A,V[g]=N,c.push(V.x,V.y,V.z),V[y]=0,V[m]=0,V[g]=_>0?1:-1,u.push(V.x,V.y,V.z),d.push(ue/x),d.push(1-ne/S),G+=1}}for(let ne=0;ne<S;ne++)for(let te=0;te<x;te++){let ue=h+te+B*ne,De=h+te+B*(ne+1),X=h+(te+1)+B*(ne+1),xe=h+(te+1)+B*ne;l.push(ue,De,xe),l.push(De,X,xe),Z+=6}o.addGroup(f,Z,D),f+=Z,h+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var hn=class i extends Ot{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new k,u=new Ee;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){let f=n+d/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new yt(a,3)),this.setAttribute("normal",new yt(o,3)),this.setAttribute("uv",new yt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},dn=class i extends Ot{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],f=[],p=0,y=[],m=n/2,g=0;v(),a===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(u),this.setAttribute("position",new yt(d,3)),this.setAttribute("normal",new yt(h,3)),this.setAttribute("uv",new yt(f,2));function v(){let M=new k,E=new k,_=0,x=(t-e)/n;for(let S=0;S<=r;S++){let D=[],T=S/r,R=T*(t-e)+e;for(let I=0;I<=s;I++){let L=I/s,N=L*l+o,B=Math.sin(N),Y=Math.cos(N);E.x=R*B,E.y=-T*n+m,E.z=R*Y,d.push(E.x,E.y,E.z),M.set(B,x,Y).normalize(),h.push(M.x,M.y,M.z),f.push(L,1-T),D.push(p++)}y.push(D)}for(let S=0;S<s;S++)for(let D=0;D<r;D++){let T=y[D][S],R=y[D+1][S],I=y[D+1][S+1],L=y[D][S+1];(e>0||D!==0)&&(u.push(T,R,L),_+=3),(t>0||D!==r-1)&&(u.push(R,I,L),_+=3)}c.addGroup(g,_,0),g+=_}function A(M){let E=p,_=new Ee,x=new k,S=0,D=M===!0?e:t,T=M===!0?1:-1;for(let I=1;I<=s;I++)d.push(0,m*T,0),h.push(0,T,0),f.push(.5,.5),p++;let R=p;for(let I=0;I<=s;I++){let N=I/s*l+o,B=Math.cos(N),Y=Math.sin(N);x.x=D*Y,x.y=m*T,x.z=D*B,d.push(x.x,x.y,x.z),h.push(0,T,0),_.x=B*.5+.5,_.y=Y*.5*T+.5,f.push(_.x,_.y),p++}for(let I=0;I<s;I++){let L=E+I,N=R+I;M===!0?u.push(N,N+1,L):u.push(N+1,N,L),S+=3}c.addGroup(g,S,M===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ut("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],h=n[s+1]-u,f=(a-u)/h;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Ee:new k);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new k,s=[],r=[],a=[],o=new k,l=new bt;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new k)}r[0]=new k,a[0]=new k;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(vt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(vt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Vr=class extends Yn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Ee){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*d+this.aX,c=h*d+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Cl=class extends Vr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function vh(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,d){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+d)+(l-o)/d;h*=u,f*=u,s(a,o,h,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Hd=new k,Vd=new k,Pu=new vh,Du=new vh,Iu=new vh,qs=class extends Yn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new k){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Vd.subVectors(s[0],s[1]).add(s[0]),c=Vd);let d=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Hd.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Hd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(u),f);y<1e-4&&(y=1),p<1e-4&&(p=y),m<1e-4&&(m=y),Pu.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,p,y,m),Du.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,p,y,m),Iu.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,p,y,m)}else this.curveType==="catmullrom"&&(Pu.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),Du.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),Iu.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return n.set(Pu.calc(l),Du.calc(l),Iu.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new k().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function zd(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function E0(i,e){let t=1-i;return t*t*e}function w0(i,e){return 2*(1-i)*i*e}function T0(i,e){return i*i*e}function va(i,e,t,n){return E0(i,e)+w0(i,t)+T0(i,n)}function C0(i,e){let t=1-i;return t*t*t*e}function R0(i,e){let t=1-i;return 3*t*t*i*e}function P0(i,e){return 3*(1-i)*i*i*e}function D0(i,e){return i*i*i*e}function Sa(i,e,t,n,s){return C0(i,e)+R0(i,t)+P0(i,n)+D0(i,s)}var La=class extends Yn{constructor(e=new Ee,t=new Ee,n=new Ee,s=new Ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ee){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Sa(e,s.x,r.x,a.x,o.x),Sa(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Rl=class extends Yn{constructor(e=new k,t=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new k){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Sa(e,s.x,r.x,a.x,o.x),Sa(e,s.y,r.y,a.y,o.y),Sa(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Fa=class extends Yn{constructor(e=new Ee,t=new Ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ee){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pl=class extends Yn{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Na=class extends Yn{constructor(e=new Ee,t=new Ee,n=new Ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ee){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(va(e,s.x,r.x,a.x),va(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Dl=class extends Yn{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(va(e,s.x,r.x,a.x),va(e,s.y,r.y,a.y),va(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ua=class extends Yn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ee){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(zd(o,l.x,c.x,u.x,d.x),zd(o,l.y,c.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ee().fromArray(s))}return this}},ku=Object.freeze({__proto__:null,ArcCurve:Cl,CatmullRomCurve3:qs,CubicBezierCurve:La,CubicBezierCurve3:Rl,EllipseCurve:Vr,LineCurve:Fa,LineCurve3:Pl,QuadraticBezierCurve:Na,QuadraticBezierCurve3:Dl,SplineCurve:Ua}),Il=class extends Yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ku[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new ku[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Fi=class extends Il{constructor(e){super(),this.type="Path",this.currentPoint=new Ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Fa(this.currentPoint.clone(),new Ee(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Na(this.currentPoint.clone(),new Ee(e,t),new Ee(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new La(this.currentPoint.clone(),new Ee(e,t),new Ee(n,s),new Ee(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ua(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Vr(e,t,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Bn=class extends Fi{constructor(e){super(e),this.uuid=nr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Fi().fromJSON(s))}return this}};function I0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Vf(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=B0(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let u=o,d=l;for(let h=t;h<s;h+=t){let f=i[h],p=i[h+1];f<o&&(o=f),p<l&&(l=p),f>u&&(u=f),p>d&&(d=p)}c=Math.max(u-o,d-l),c=c!==0?32767/c:0}return Ba(r,a,t,o,l,c,0),a}function Vf(i,e,t,n,s){let r;if(s===Z0(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Gd(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Gd(a/n|0,i[a],i[a+1],r);return r&&zr(r,r.next)&&(ka(r),r=r.next),r}function Xs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(zr(t,t.next)||Ht(t.prev,t,t.next)===0)){if(ka(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ba(i,e,t,n,s,r,a){if(!i)return;!a&&r&&z0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?F0(i,n,s,r):L0(i)){e.push(l.i,i.i,c.i),ka(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=N0(Xs(i),e),Ba(i,e,t,n,s,r,2)):a===2&&U0(i,e,t,n,s,r):Ba(Xs(i),e,t,n,s,r,1);break}}}function L0(i){let e=i.prev,t=i,n=i.next;if(Ht(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(s,r,a),d=Math.min(o,l,c),h=Math.max(s,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=h&&p.y>=d&&p.y<=f&&ga(s,o,r,l,a,c,p.x,p.y)&&Ht(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function F0(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Ht(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,d=r.y,h=a.y,f=Math.min(o,l,c),p=Math.min(u,d,h),y=Math.max(o,l,c),m=Math.max(u,d,h),g=Hu(f,p,e,t,n),v=Hu(y,m,e,t,n),A=i.prevZ,M=i.nextZ;for(;A&&A.z>=g&&M&&M.z<=v;){if(A.x>=f&&A.x<=y&&A.y>=p&&A.y<=m&&A!==s&&A!==a&&ga(o,u,l,d,c,h,A.x,A.y)&&Ht(A.prev,A,A.next)>=0||(A=A.prevZ,M.x>=f&&M.x<=y&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&ga(o,u,l,d,c,h,M.x,M.y)&&Ht(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;A&&A.z>=g;){if(A.x>=f&&A.x<=y&&A.y>=p&&A.y<=m&&A!==s&&A!==a&&ga(o,u,l,d,c,h,A.x,A.y)&&Ht(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;M&&M.z<=v;){if(M.x>=f&&M.x<=y&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&ga(o,u,l,d,c,h,M.x,M.y)&&Ht(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function N0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!zr(n,s)&&Gf(n,t,t.next,s)&&Oa(n,s)&&Oa(s,n)&&(e.push(n.i,t.i,s.i),ka(t),ka(t.next),t=i=s),t=t.next}while(t!==i);return Xs(t)}function U0(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&q0(a,o)){let l=Wf(a,o);a=Xs(a,a.next),l=Xs(l,l.next),Ba(a,e,t,n,s,r,0),Ba(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function B0(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Vf(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(W0(c))}s.sort(O0);for(let r=0;r<s.length;r++)t=k0(s[r],t);return t}function O0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function k0(i,e){let t=H0(i,e);if(!t)return e;let n=Wf(t,i);return Xs(n,n.next),Xs(t,t.next)}function H0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(zr(i,t))return t;do{if(zr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&zf(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);Oa(t,i)&&(d<u||d===u&&(t.x>a.x||t.x===a.x&&V0(a,t)))&&(a=t,u=d)}t=t.next}while(t!==o);return a}function V0(i,e){return Ht(i.prev,i,e.prev)<0&&Ht(e.next,i,i.next)<0}function z0(i,e,t,n){let s=i;do s.z===0&&(s.z=Hu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,G0(s)}function G0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Hu(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function W0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function zf(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function ga(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&zf(i,e,t,n,s,r,a,o)}function q0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!X0(i,e)&&(Oa(i,e)&&Oa(e,i)&&Y0(i,e)&&(Ht(i.prev,i,e.prev)||Ht(i,e.prev,e))||zr(i,e)&&Ht(i.prev,i,i.next)>0&&Ht(e.prev,e,e.next)>0)}function Ht(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function zr(i,e){return i.x===e.x&&i.y===e.y}function Gf(i,e,t,n){let s=ol(Ht(i,e,t)),r=ol(Ht(i,e,n)),a=ol(Ht(t,n,i)),o=ol(Ht(t,n,e));return!!(s!==r&&a!==o||s===0&&al(i,t,e)||r===0&&al(i,n,e)||a===0&&al(t,i,n)||o===0&&al(t,e,n))}function al(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ol(i){return i>0?1:i<0?-1:0}function X0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Gf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Oa(i,e){return Ht(i.prev,i,i.next)<0?Ht(i,e,i.next)>=0&&Ht(i,i.prev,e)>=0:Ht(i,e,i.prev)<0||Ht(i,i.next,e)<0}function Y0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Wf(i,e){let t=Vu(i.i,i.x,i.y),n=Vu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Gd(i,e,t,n){let s=Vu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ka(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Vu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Z0(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var zu=class{static triangulate(e,t,n=2){return I0(e,t,n)}},Pi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Wd(e),qd(n,e);let a=e.length;t.forEach(Wd);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,qd(n,t[l]);let o=zu.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Wd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function qd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Cn=class i extends Ot{constructor(e=new Bn([new Ee(.5,.5),new Ee(-.5,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new yt(s,3)),this.setAttribute("uv",new yt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:J0,A,M=!1,E,_,x,S;if(g){A=g.getSpacedPoints(u),M=!0,h=!1;let se=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(u,se),_=new k,x=new k,S=new k}h||(m=0,f=0,p=0,y=0);let D=o.extractPoints(c),T=D.shape,R=D.holes;!Pi.isClockWise(T)&&(T=T.reverse());for(let se=0,Te=R.length;se<Te;se++){let fe=R[se];Pi.isClockWise(fe)&&(R[se]=fe.reverse())}function L(se){let fe=10000000000000001e-36,Ne=se[0];for(let Ie=1;Ie<=se.length;Ie++){let Je=Ie%se.length,Ve=se[Je],ht=Ve.x-Ne.x,at=Ve.y-Ne.y,mt=ht*ht+at*at,H=Math.max(Math.abs(Ve.x),Math.abs(Ve.y),Math.abs(Ne.x),Math.abs(Ne.y)),ce=fe*H*H;if(mt<=ce){se.splice(Je,1),Ie--;continue}Ne=Ve}}L(T),R.forEach(L);let N=R.length,B=T;for(let se=0;se<N;se++){let Te=R[se];T=T.concat(Te)}function Y(se,Te,fe){return Te||ct("ExtrudeGeometry: vec does not exist"),se.clone().addScaledVector(Te,fe)}let G=T.length;function Z(se,Te,fe){let Ne,Ie,Je,Ve=se.x-Te.x,ht=se.y-Te.y,at=fe.x-se.x,mt=fe.y-se.y,H=Ve*Ve+ht*ht,ce=Ve*mt-ht*at;if(Math.abs(ce)>Number.EPSILON){let ge=Math.sqrt(H),z=Math.sqrt(at*at+mt*mt),U=Te.x-ht/ge,Ae=Te.y+Ve/ge,Me=fe.x-mt/z,Re=fe.y+at/z,C=((Me-U)*mt-(Re-Ae)*at)/(Ve*mt-ht*at);Ne=U+Ve*C-se.x,Ie=Ae+ht*C-se.y;let b=Ne*Ne+Ie*Ie;if(b<=2)return new Ee(Ne,Ie);Je=Math.sqrt(b/2)}else{let ge=!1;Ve>Number.EPSILON?at>Number.EPSILON&&(ge=!0):Ve<-Number.EPSILON?at<-Number.EPSILON&&(ge=!0):Math.sign(ht)===Math.sign(mt)&&(ge=!0),ge?(Ne=-ht,Ie=Ve,Je=Math.sqrt(H)):(Ne=Ve,Ie=ht,Je=Math.sqrt(H/2))}return new Ee(Ne/Je,Ie/Je)}let V=[];for(let se=0,Te=B.length,fe=Te-1,Ne=se+1;se<Te;se++,fe++,Ne++)fe===Te&&(fe=0),Ne===Te&&(Ne=0),V[se]=Z(B[se],B[fe],B[Ne]);let ne=[],te,ue=V.concat();for(let se=0,Te=N;se<Te;se++){let fe=R[se];te=[];for(let Ne=0,Ie=fe.length,Je=Ie-1,Ve=Ne+1;Ne<Ie;Ne++,Je++,Ve++)Je===Ie&&(Je=0),Ve===Ie&&(Ve=0),te[Ne]=Z(fe[Ne],fe[Je],fe[Ve]);ne.push(te),ue=ue.concat(te)}let De;if(m===0)De=Pi.triangulateShape(B,R);else{let se=[],Te=[];for(let fe=0;fe<m;fe++){let Ne=fe/m,Ie=f*Math.cos(Ne*Math.PI/2),Je=p*Math.sin(Ne*Math.PI/2)+y;for(let Ve=0,ht=B.length;Ve<ht;Ve++){let at=Y(B[Ve],V[Ve],Je);me(at.x,at.y,-Ie),Ne===0&&se.push(at)}for(let Ve=0,ht=N;Ve<ht;Ve++){let at=R[Ve];te=ne[Ve];let mt=[];for(let H=0,ce=at.length;H<ce;H++){let ge=Y(at[H],te[H],Je);me(ge.x,ge.y,-Ie),Ne===0&&mt.push(ge)}Ne===0&&Te.push(mt)}}De=Pi.triangulateShape(se,Te)}let X=De.length,xe=p+y;for(let se=0;se<G;se++){let Te=h?Y(T[se],ue[se],xe):T[se];M?(x.copy(E.normals[0]).multiplyScalar(Te.x),_.copy(E.binormals[0]).multiplyScalar(Te.y),S.copy(A[0]).add(x).add(_),me(S.x,S.y,S.z)):me(Te.x,Te.y,0)}for(let se=1;se<=u;se++)for(let Te=0;Te<G;Te++){let fe=h?Y(T[Te],ue[Te],xe):T[Te];M?(x.copy(E.normals[se]).multiplyScalar(fe.x),_.copy(E.binormals[se]).multiplyScalar(fe.y),S.copy(A[se]).add(x).add(_),me(S.x,S.y,S.z)):me(fe.x,fe.y,d/u*se)}for(let se=m-1;se>=0;se--){let Te=se/m,fe=f*Math.cos(Te*Math.PI/2),Ne=p*Math.sin(Te*Math.PI/2)+y;for(let Ie=0,Je=B.length;Ie<Je;Ie++){let Ve=Y(B[Ie],V[Ie],Ne);me(Ve.x,Ve.y,d+fe)}for(let Ie=0,Je=R.length;Ie<Je;Ie++){let Ve=R[Ie];te=ne[Ie];for(let ht=0,at=Ve.length;ht<at;ht++){let mt=Y(Ve[ht],te[ht],Ne);M?me(mt.x,mt.y+A[u-1].y,A[u-1].x+fe):me(mt.x,mt.y,d+fe)}}}pe(),Ge();function pe(){let se=s.length/3;if(h){let Te=0,fe=G*Te;for(let Ne=0;Ne<X;Ne++){let Ie=De[Ne];je(Ie[2]+fe,Ie[1]+fe,Ie[0]+fe)}Te=u+m*2,fe=G*Te;for(let Ne=0;Ne<X;Ne++){let Ie=De[Ne];je(Ie[0]+fe,Ie[1]+fe,Ie[2]+fe)}}else{for(let Te=0;Te<X;Te++){let fe=De[Te];je(fe[2],fe[1],fe[0])}for(let Te=0;Te<X;Te++){let fe=De[Te];je(fe[0]+G*u,fe[1]+G*u,fe[2]+G*u)}}n.addGroup(se,s.length/3-se,0)}function Ge(){let se=s.length/3,Te=0;$(B,Te),Te+=B.length;for(let fe=0,Ne=R.length;fe<Ne;fe++){let Ie=R[fe];$(Ie,Te),Te+=Ie.length}n.addGroup(se,s.length/3-se,1)}function $(se,Te){let fe=se.length;for(;--fe>=0;){let Ne=fe,Ie=fe-1;Ie<0&&(Ie=se.length-1);for(let Je=0,Ve=u+m*2;Je<Ve;Je++){let ht=G*Je,at=G*(Je+1),mt=Te+Ne+ht,H=Te+Ie+ht,ce=Te+Ie+at,ge=Te+Ne+at;we(mt,H,ce,ge)}}}function me(se,Te,fe){l.push(se),l.push(Te),l.push(fe)}function je(se,Te,fe){Ye(se),Ye(Te),Ye(fe);let Ne=s.length/3,Ie=v.generateTopUV(n,s,Ne-3,Ne-2,Ne-1);Pe(Ie[0]),Pe(Ie[1]),Pe(Ie[2])}function we(se,Te,fe,Ne){Ye(se),Ye(Te),Ye(Ne),Ye(Te),Ye(fe),Ye(Ne);let Ie=s.length/3,Je=v.generateSideWallUV(n,s,Ie-6,Ie-3,Ie-2,Ie-1);Pe(Je[0]),Pe(Je[1]),Pe(Je[3]),Pe(Je[1]),Pe(Je[2]),Pe(Je[3])}function Ye(se){s.push(l[se*3+0]),s.push(l[se*3+1]),s.push(l[se*3+2])}function Pe(se){r.push(se.x),r.push(se.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return $0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ku[s.type]().fromJSON(s)),new i(n,e.options)}},J0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new Ee(r,a),new Ee(o,l),new Ee(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],d=e[n*3+2],h=e[s*3],f=e[s*3+1],p=e[s*3+2],y=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new Ee(a,1-l),new Ee(c,1-d),new Ee(h,1-p),new Ee(y,1-g)]:[new Ee(o,1-l),new Ee(u,1-d),new Ee(f,1-p),new Ee(m,1-g)]}};function $0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var rs=class i extends Ot{constructor(e=[new Ee(0,-.5),new Ee(.5,0),new Ee(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=vt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/t,d=new k,h=new Ee,f=new k,p=new k,y=new k,m=0,g=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,f.x=g*1,f.y=-m,f.z=g*0,y.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:m=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),l.push(f.x,f.y,f.z),y.copy(p)}for(let v=0;v<=t;v++){let A=n+v*u*s,M=Math.sin(A),E=Math.cos(A);for(let _=0;_<=e.length-1;_++){d.x=e[_].x*M,d.y=e[_].y,d.z=e[_].x*E,a.push(d.x,d.y,d.z),h.x=v/t,h.y=_/(e.length-1),o.push(h.x,h.y);let x=l[3*_+0]*M,S=l[3*_+1],D=l[3*_+0]*E;c.push(x,S,D)}}for(let v=0;v<t;v++)for(let A=0;A<e.length-1;A++){let M=A+v*e.length,E=M,_=M+e.length,x=M+e.length+1,S=M+1;r.push(E,_,S),r.push(x,S,_)}this.setIndex(r),this.setAttribute("position",new yt(a,3)),this.setAttribute("uv",new yt(o,2)),this.setAttribute("normal",new yt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var zt=class i extends Ot{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,d=e/o,h=t/l,f=[],p=[],y=[],m=[];for(let g=0;g<u;g++){let v=g*h-a;for(let A=0;A<c;A++){let M=A*d-r;p.push(M,-v,0),y.push(0,0,1),m.push(A/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let A=v+c*g,M=v+c*(g+1),E=v+1+c*(g+1),_=v+1+c*g;f.push(A,M,_),f.push(M,E,_)}this.setIndex(f),this.setAttribute("position",new yt(p,3)),this.setAttribute("normal",new yt(y,3)),this.setAttribute("uv",new yt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ys=class i extends Ot{constructor(e=new Bn([new Ee(0,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new yt(s,3)),this.setAttribute("normal",new yt(r,3)),this.setAttribute("uv",new yt(a,2));function c(u){let d=s.length/3,h=u.extractPoints(t),f=h.shape,p=h.holes;Pi.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){let v=p[m];Pi.isClockWise(v)===!0&&(p[m]=v.reverse())}let y=Pi.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){let v=p[m];f=f.concat(v)}for(let m=0,g=f.length;m<g;m++){let v=f[m];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let m=0,g=y.length;m<g;m++){let v=y[m],A=v[0]+d,M=v[1]+d,E=v[2]+d;n.push(A,M,E),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return K0(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function K0(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Zs=class i extends Ot{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],d=new k,h=new k,f=[],p=[],y=[],m=[];for(let g=0;g<=n;g++){let v=[],A=g/n,M=a+A*o,E=e*Math.cos(M),_=Math.sqrt(e*e-E*E),x=0;g===0&&a===0?x=.5/t:g===n&&l===Math.PI&&(x=-.5/t);for(let S=0;S<=t;S++){let D=S/t,T=s+D*r;d.x=-_*Math.cos(T),d.y=E,d.z=_*Math.sin(T),p.push(d.x,d.y,d.z),h.copy(d).normalize(),y.push(h.x,h.y,h.z),m.push(D+x,1-A),v.push(c++)}u.push(v)}for(let g=0;g<n;g++)for(let v=0;v<t;v++){let A=u[g][v+1],M=u[g][v],E=u[g+1][v],_=u[g+1][v+1];(g!==0||a>0)&&f.push(A,M,_),(g!==n-1||l<Math.PI)&&f.push(M,E,_)}this.setIndex(f),this.setAttribute("position",new yt(p,3)),this.setAttribute("normal",new yt(y,3)),this.setAttribute("uv",new yt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Mn=class i extends Ot{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],d=[],h=new k,f=new k,p=new k;for(let y=0;y<=n;y++){let m=a+y/n*o;for(let g=0;g<=s;g++){let v=g/s*r;f.x=(e+t*Math.cos(m))*Math.cos(v),f.y=(e+t*Math.cos(m))*Math.sin(v),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),p.subVectors(f,h).normalize(),u.push(p.x,p.y,p.z),d.push(g/s),d.push(y/n)}}for(let y=1;y<=n;y++)for(let m=1;m<=s;m++){let g=(s+1)*y+m-1,v=(s+1)*(y-1)+m-1,A=(s+1)*(y-1)+m,M=(s+1)*y+m;l.push(g,v,M),l.push(v,A,M)}this.setIndex(l),this.setAttribute("position",new yt(c,3)),this.setAttribute("normal",new yt(u,3)),this.setAttribute("uv",new yt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function ir(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Xd(s))s.isRenderTargetTexture?(ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Xd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function bn(i){let e={};for(let t=0;t<i.length;t++){let n=ir(i[t]);for(let s in n)e[s]=n[s]}return e}function Xd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function j0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Sh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:At.workingColorSpace}var Lc={clone:ir,merge:bn},Q0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,eg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,en=class extends is{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Q0,this.fragmentShader=eg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ir(e.uniforms),this.uniformsGroups=j0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new rt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ee().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Rt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new dt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new bt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ll=class extends en{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Zn=class extends is{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ic,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ts,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},xi=class extends Zn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ee(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new rt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new rt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new rt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return vt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return si('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){si('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Fl=class extends is{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ef,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Nl=class extends is{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Er(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ll(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var bs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ul=class extends bs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nu,endingEnd:Nu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Uu:r=e,o=2*t-n;break;case Bu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Uu:a=e,l=2*n-t;break;case Bu:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),y=p*p,m=y*p,g=-h*m+2*h*y-h*p,v=(1+h)*m+(-1.5-2*h)*y+(-.5+h)*p+1,A=(-1-f)*m+(1.5+f)*y+.5*p,M=f*m-f*y;for(let E=0;E!==o;++E)r[E]=g*a[u+E]+v*a[c+E]+A*a[l+E]+M*a[d+E];return r}},Bl=class extends bs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}},Ol=class extends bs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},kl=class extends bs{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let p=(n-t)/(s-t),y=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*y+a[l+m]*p;return r}let h=o*2,f=e-1;for(let p=0;p!==o;++p){let y=a[c+p],m=a[l+p],g=f*h+p*2,v=d[g],A=d[g+1],M=e*h+p*2,E=u[M],_=u[M+1],x=ng(n,t,v,E,s);r[p]=qf(x,y,A,_,m)}return r}};function qf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function tg(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function ng(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=qf(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=tg(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Jn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Er(t,this.TimeBufferType),this.values=Er(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Er(e.times,Array),values:Er(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ll(e.settings)&&(n.settings={inTangents:Er(e.settings.inTangents,Array),outTangents:Er(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Bl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ul(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new kl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case _a:t=this.InterpolantFactoryMethodDiscrete;break;case bl:t=this.InterpolantFactoryMethodLinear;break;case dl:t=this.InterpolantFactoryMethodSmooth;break;case Fu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ut("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _a;case this.InterpolantFactoryMethodLinear:return bl;case this.InterpolantFactoryMethodSmooth:return dl;case this.InterpolantFactoryMethodBezier:return Fu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ll(this.settings)&&(Yd(this.settings.inTangents,e),Yd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ll(this.settings)&&(Zd(this.settings.inTangents,e),Zd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ct("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ct("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ct("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){ct("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Gm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ct("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===dl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,h=d-n,f=d+n;for(let p=0;p!==n;++p){let y=t[d+p];if(y!==t[h+p]||y!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,h=a*n;for(let f=0;f!==n;++f)t[h+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ll(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Yd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Zd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Jn.prototype.ValueTypeName="";Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=bl;var As=class extends Jn{constructor(e,t,n){super(e,t,n)}};As.prototype.ValueTypeName="bool";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=_a;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;var Hl=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}};Hl.prototype.ValueTypeName="color";var Vl=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}};Vl.prototype.ValueTypeName="number";var zl=class extends bs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)ri.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ha=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new zl(this.times,this.values,this.getValueSize(),e)}};Ha.prototype.ValueTypeName="quaternion";Ha.prototype.InterpolantFactoryMethodSmooth=void 0;var Es=class extends Jn{constructor(e,t,n){super(e,t,n)}};Es.prototype.ValueTypeName="string";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=_a;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var Gl=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}};Gl.prototype.ValueTypeName="vector";var pl={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Jd(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Jd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Jd(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Wl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Xf=new Wl,Gr=class{constructor(e){this.manager=e!==void 0?e:Xf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Gr.DEFAULT_MATERIAL_NAME="__DEFAULT";var wr=new WeakMap,ql=class extends Gr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=pl.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=wr.get(a);d===void 0&&(d=[],wr.set(a,d)),d.push({onLoad:t,onError:s})}return a}let o=Ir("img");function l(){u(),t&&t(this);let d=wr.get(this)||[];for(let h=0;h<d.length;h++){let f=d[h];f.onLoad&&f.onLoad(this)}wr.delete(this),r.manager.itemEnd(e)}function c(d){u(),s&&s(d),pl.remove(`image:${e}`);let h=wr.get(this)||[];for(let f=0;f<h.length;f++){let p=h[f];p.onError&&p.onError(d)}wr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),pl.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Va=class extends Gr{constructor(e){super(e)}load(e,t,n,s){let r=new Sn,a=new ql(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},za=class extends sn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new rt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Lu=new bt,$d=new k,Kd=new k,Ga=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.mapType=On,this.map=null,this.mapPass=null,this.matrix=new bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ms,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new Rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;$d.setFromMatrixPosition(e.matrixWorld),t.position.copy($d),Kd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Kd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Lu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Lu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Dr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Lu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},cl=new k,ul=new ri,Ci=new k,Wa=class extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(cl,ul,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cl,ul,Ci.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(cl,ul,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cl,ul,Ci.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},_s=new k,jd=new Ee,Qd=new Ee,ln=class extends Wa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Fr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(xa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fr*2*Math.atan(Math.tan(xa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){_s.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_s.x,_s.y).multiplyScalar(-e/_s.z),_s.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_s.x,_s.y).multiplyScalar(-e/_s.z)}getViewSize(e,t){return this.getViewBounds(e,jd,Qd),t.subVectors(Qd,jd)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(xa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Gu=class extends Ga{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0}},Js=class extends za{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Gu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},$s=class extends Wa{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Wu=class extends Ga{constructor(){super(new $s(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ws=class extends za{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.shadow=new Wu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Tr=-90,Cr=1,Wr=class extends sn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ln(Tr,Cr,e,t);s.layers=this.layers,this.add(s);let r=new ln(Tr,Cr,e,t);r.layers=this.layers,this.add(r);let a=new ln(Tr,Cr,e,t);a.layers=this.layers,this.add(a);let o=new ln(Tr,Cr,e,t);o.layers=this.layers,this.add(o);let l=new ln(Tr,Cr,e,t);l.layers=this.layers,this.add(l);let c=new ln(Tr,Cr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ii)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Dr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Xl=class extends ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var _h="\\[\\]\\.:\\/",ig=new RegExp("["+_h+"]","g"),Mh="[^"+_h+"]",sg="[^"+_h.replace("\\.","")+"]",rg=/((?:WC+[\/:])*)/.source.replace("WC",Mh),ag=/(WCOD+)?/.source.replace("WCOD",sg),og=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mh),lg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mh),cg=new RegExp("^"+rg+ag+og+lg+"$"),ug=["material","materials","bones","map"],hl=["__proto__","constructor","prototype"],qu=class{constructor(e,t,n){let s=n||Bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Bt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ig,"")}static parseTrackName(e){let t=cg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ug.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ut("PropertyBinding: No target node found for track: "+this.path+".");return}if(hl.includes(n)||hl.includes(t.objectIndex)||hl.includes(s)||hl.includes(r)){ct("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ct("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ct("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ct("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ct("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ct("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;ct("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){ct("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Bt.Composite=qu;Bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Bt.prototype.GetterByBindingType=[Bt.prototype._getValue_direct,Bt.prototype._getValue_array,Bt.prototype._getValue_arrayElement,Bt.prototype._getValue_toArray];Bt.prototype.SetterByBindingTypeAndVersioning=[[Bt.prototype._setValue_direct,Bt.prototype._setValue_direct_setNeedsUpdate,Bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_array,Bt.prototype._setValue_array_setNeedsUpdate,Bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_arrayElement,Bt.prototype._setValue_arrayElement_setNeedsUpdate,Bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_fromArray,Bt.prototype._setValue_fromArray_setNeedsUpdate,Bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var u_=new Float32Array(1);var Ch=class Ch{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Ch.prototype.isMatrix2=!0;var Xu=Ch;function bh(i,e,t,n){let s=hg(n);switch(t){case uh:return i*e;case jl:return i*e/s.components*s.byteLength;case Ql:return i*e/s.components*s.byteLength;case Rs:return i*e*2/s.components*s.byteLength;case ec:return i*e*2/s.components*s.byteLength;case hh:return i*e*3/s.components*s.byteLength;case vi:return i*e*4/s.components*s.byteLength;case tc:return i*e*4/s.components*s.byteLength;case $a:case Ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ja:case Qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ic:case rc:return Math.max(i,16)*Math.max(e,8)/4;case nc:case sc:return Math.max(i,8)*Math.max(e,8)/2;case ac:case oc:case cc:case uc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case lc:case eo:case hc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case dc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case pc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case mc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case gc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case xc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case yc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case vc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Sc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case _c:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Mc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case bc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ac:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ec:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case wc:case Tc:case Cc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Rc:case Pc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case to:case Dc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function hg(i){switch(i){case On:case ah:return{byteLength:1,components:1};case Yr:case oh:case $n:return{byteLength:2,components:1};case $l:case Kl:return{byteLength:2,components:4};case yi:case Jl:case Pn:return{byteLength:4,components:1};case lh:case ch:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function pp(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function yg(i){let e=new WeakMap;function t(l,c){let u=l.array,d=l.usage,h=u.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,u,d),l.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let d=c.array,h=c.updateRanges;if(i.bindBuffer(u,l),h.length===0)i.bufferSubData(u,0,d);else{h.sort(s);let f=0;for(let p=1;p<h.length;p++){let y=h[f],m=h[p];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++f,h[f]=m)}h.length=f+1;for(let p=0,y=h.length;p<y;p++){let m=h[p];i.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var vg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sg=`#ifdef USE_ALPHAHASH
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
#endif`,_g=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ag=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Eg=`#ifdef USE_AOMAP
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
#endif`,wg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tg=`#ifdef USE_BATCHING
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
#endif`,Cg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Dg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ig=`#ifdef USE_IRIDESCENCE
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
#endif`,Lg=`#ifdef USE_BUMPMAP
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
#endif`,Fg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ng=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ug=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Og=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,kg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Hg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Vg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,zg=`#define PI 3.141592653589793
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
} // validated`,Gg=`vec3 transformedNormal = objectNormal;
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
#endif`,Wg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$g=`#ifdef USE_ENVMAP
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
#endif`,Kg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,jg=`#ifdef USE_ENVMAP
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
#endif`,Qg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ex=`#ifdef USE_ENVMAP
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
#endif`,tx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ix=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rx=`#ifdef USE_GRADIENTMAP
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
}`,ax=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ox=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ux=`#ifdef USE_ANISOTROPY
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
#endif`,hx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,px=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mx=`PhysicalMaterial material;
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
#endif`,gx=`uniform sampler2D dfgLUT;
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
}`,xx=`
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
#endif`,yx=`#if defined( RE_IndirectDiffuse )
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
#endif`,vx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,_x=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ax=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ex=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cx=`#if defined( USE_POINTS_UV )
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
#endif`,Rx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Px=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ix=`#if defined( USE_MORPHCOLORS )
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
#endif`,Lx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fx=`#ifdef USE_MORPHTARGETS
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
#endif`,Nx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ux=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ox=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Vx=`#ifdef USE_NORMALMAP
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
#endif`,zx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Zx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$x=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Kx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,e1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,t1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,n1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,i1=`float getShadowMask() {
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
}`,s1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,r1=`#ifdef USE_SKINNING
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
#endif`,a1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,o1=`#ifdef USE_SKINNING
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
#endif`,l1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,c1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,u1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,h1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,d1=`#ifdef USE_TRANSMISSION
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
#endif`,f1=`#ifdef USE_TRANSMISSION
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
#endif`,p1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,y1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,v1=`uniform sampler2D t2D;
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
}`,S1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_1=`uniform float backgroundBlurriness;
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
}`,M1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A1=`#include <common>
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
}`,E1=`#if DEPTH_PACKING == 3200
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
}`,w1=`#define DISTANCE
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
}`,T1=`#define DISTANCE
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
}`,C1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,R1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P1=`uniform float scale;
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
}`,D1=`uniform vec3 diffuse;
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
}`,I1=`#include <common>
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
}`,L1=`uniform vec3 diffuse;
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
}`,F1=`#define LAMBERT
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
}`,N1=`#define LAMBERT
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
}`,U1=`#define MATCAP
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
}`,B1=`#define MATCAP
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
}`,O1=`#define NORMAL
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
}`,k1=`#define NORMAL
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
}`,H1=`#define PHONG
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
}`,V1=`#define PHONG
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
}`,z1=`#define STANDARD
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
}`,G1=`#define STANDARD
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
}`,W1=`#define TOON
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
}`,q1=`#define TOON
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
}`,X1=`uniform float size;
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
}`,Y1=`uniform vec3 diffuse;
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
}`,Z1=`#include <common>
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
}`,J1=`uniform vec3 color;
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
}`,$1=`uniform float rotation;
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
}`,K1=`uniform vec3 diffuse;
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
}`,_t={alphahash_fragment:vg,alphahash_pars_fragment:Sg,alphamap_fragment:_g,alphamap_pars_fragment:Mg,alphatest_fragment:bg,alphatest_pars_fragment:Ag,aomap_fragment:Eg,aomap_pars_fragment:wg,batching_pars_vertex:Tg,batching_vertex:Cg,begin_vertex:Rg,beginnormal_vertex:Pg,bsdfs:Dg,iridescence_fragment:Ig,bumpmap_pars_fragment:Lg,clipping_planes_fragment:Fg,clipping_planes_pars_fragment:Ng,clipping_planes_pars_vertex:Ug,clipping_planes_vertex:Bg,color_fragment:Og,color_pars_fragment:kg,color_pars_vertex:Hg,color_vertex:Vg,common:zg,defaultnormal_vertex:Gg,displacementmap_pars_vertex:Wg,displacementmap_vertex:qg,emissivemap_fragment:Xg,emissivemap_pars_fragment:Yg,colorspace_fragment:Zg,colorspace_pars_fragment:Jg,envmap_fragment:$g,envmap_common_pars_fragment:Kg,envmap_pars_fragment:jg,envmap_pars_vertex:Qg,envmap_physical_pars_fragment:ux,envmap_vertex:ex,fog_vertex:tx,fog_pars_vertex:nx,fog_fragment:ix,fog_pars_fragment:sx,gradientmap_pars_fragment:rx,lightmap_pars_fragment:ax,lights_lambert_fragment:ox,lights_lambert_pars_fragment:lx,lights_pars_begin:cx,lights_toon_fragment:hx,lights_toon_pars_fragment:dx,lights_phong_fragment:fx,lights_phong_pars_fragment:px,lights_physical_fragment:mx,lights_physical_pars_fragment:gx,lights_fragment_begin:xx,lights_fragment_maps:yx,lights_fragment_end:vx,lightprobes_pars_fragment:Sx,logdepthbuf_fragment:_x,logdepthbuf_pars_fragment:Mx,logdepthbuf_pars_vertex:bx,logdepthbuf_vertex:Ax,map_fragment:Ex,map_pars_fragment:wx,map_particle_fragment:Tx,map_particle_pars_fragment:Cx,metalnessmap_fragment:Rx,metalnessmap_pars_fragment:Px,morphinstance_vertex:Dx,morphcolor_vertex:Ix,morphnormal_vertex:Lx,morphtarget_pars_vertex:Fx,morphtarget_vertex:Nx,normal_fragment_begin:Ux,normal_fragment_maps:Bx,normal_pars_fragment:Ox,normal_pars_vertex:kx,normal_vertex:Hx,normalmap_pars_fragment:Vx,clearcoat_normal_fragment_begin:zx,clearcoat_normal_fragment_maps:Gx,clearcoat_pars_fragment:Wx,iridescence_pars_fragment:qx,opaque_fragment:Xx,packing:Yx,premultiplied_alpha_fragment:Zx,project_vertex:Jx,dithering_fragment:$x,dithering_pars_fragment:Kx,roughnessmap_fragment:jx,roughnessmap_pars_fragment:Qx,shadowmap_pars_fragment:e1,shadowmap_pars_vertex:t1,shadowmap_vertex:n1,shadowmask_pars_fragment:i1,skinbase_vertex:s1,skinning_pars_vertex:r1,skinning_vertex:a1,skinnormal_vertex:o1,specularmap_fragment:l1,specularmap_pars_fragment:c1,tonemapping_fragment:u1,tonemapping_pars_fragment:h1,transmission_fragment:d1,transmission_pars_fragment:f1,uv_pars_fragment:p1,uv_pars_vertex:m1,uv_vertex:g1,worldpos_vertex:x1,background_vert:y1,background_frag:v1,backgroundCube_vert:S1,backgroundCube_frag:_1,cube_vert:M1,cube_frag:b1,depth_vert:A1,depth_frag:E1,distance_vert:w1,distance_frag:T1,equirect_vert:C1,equirect_frag:R1,linedashed_vert:P1,linedashed_frag:D1,meshbasic_vert:I1,meshbasic_frag:L1,meshlambert_vert:F1,meshlambert_frag:N1,meshmatcap_vert:U1,meshmatcap_frag:B1,meshnormal_vert:O1,meshnormal_frag:k1,meshphong_vert:H1,meshphong_frag:V1,meshphysical_vert:z1,meshphysical_frag:G1,meshtoon_vert:W1,meshtoon_frag:q1,points_vert:X1,points_frag:Y1,shadow_vert:Z1,shadow_frag:J1,sprite_vert:$1,sprite_frag:K1},ao=class extends un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Pa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _n(5,5,5),r=new en({name:"CubemapFromEquirect",uniforms:ir(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Rn,blending:Ks});r.uniforms.tEquirect.value=t;let a=new It(s,r),o=t.minFilter;return t.minFilter===er&&(t.minFilter=cn),new Wr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Uc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Wr(1,10,null),this._boxMesh=new It(new _n(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===as||e.mapping===Cs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Yf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Bc(i,e,t){return new ao(i,{minFilter:er,generateMipmaps:e,type:$n,colorSpace:Ma,depthBuffer:t})}function $r(i,e,t){return new en({name:i,uniforms:e,vertexShader:_t.cube_vert,fragmentShader:t,side:Rn,blending:Ks,depthTest:!1,depthWrite:!1})}function Yf(i){return $r(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Zf(i){return $r(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var j1=256,Jf=256,Q1=512,Dh=class{constructor(e){this._cubeMapGenerator=new Uc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(no(6/r),16),j1),o=Math.min(2*a,Jf),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Bc(a,!1,!1),n.texture.minFilter=cn);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=ey());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===as||e.mapping===Cs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(no(s),Jf),Q1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Bc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function ey(){return $r("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var qe={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new dt}},envmap:{envMap:{value:null},envMapRotation:{value:new dt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new dt},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0},uvTransform:{value:new dt}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}}},Oi={basic:{uniforms:bn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.fog]),vertexShader:_t.meshbasic_vert,fragmentShader:_t.meshbasic_frag},lambert:{uniforms:bn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new rt(0)},envMapIntensity:{value:1}}]),vertexShader:_t.meshlambert_vert,fragmentShader:_t.meshlambert_frag},phong:{uniforms:bn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_t.meshphong_vert,fragmentShader:_t.meshphong_frag},standard:{uniforms:bn([qe.common,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.roughnessmap,qe.metalnessmap,qe.fog,qe.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag},toon:{uniforms:bn([qe.common,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.gradientmap,qe.fog,qe.lights,{emissive:{value:new rt(0)}}]),vertexShader:_t.meshtoon_vert,fragmentShader:_t.meshtoon_frag},matcap:{uniforms:bn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,{matcap:{value:null}}]),vertexShader:_t.meshmatcap_vert,fragmentShader:_t.meshmatcap_frag},points:{uniforms:bn([qe.points,qe.fog]),vertexShader:_t.points_vert,fragmentShader:_t.points_frag},dashed:{uniforms:bn([qe.common,qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_t.linedashed_vert,fragmentShader:_t.linedashed_frag},depth:{uniforms:bn([qe.common,qe.displacementmap]),vertexShader:_t.depth_vert,fragmentShader:_t.depth_frag},normal:{uniforms:bn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,{opacity:{value:1}}]),vertexShader:_t.meshnormal_vert,fragmentShader:_t.meshnormal_frag},sprite:{uniforms:bn([qe.sprite,qe.fog]),vertexShader:_t.sprite_vert,fragmentShader:_t.sprite_frag},background:{uniforms:{uvTransform:{value:new dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_t.background_vert,fragmentShader:_t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new dt}},vertexShader:_t.backgroundCube_vert,fragmentShader:_t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_t.cube_vert,fragmentShader:_t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_t.equirect_vert,fragmentShader:_t.equirect_frag},distance:{uniforms:bn([qe.common,qe.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_t.distance_vert,fragmentShader:_t.distance_frag},shadow:{uniforms:bn([qe.lights,qe.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:_t.shadow_vert,fragmentShader:_t.shadow_frag}};Oi.physical={uniforms:bn([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new dt},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new dt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new dt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new dt},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new dt},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new dt},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new dt},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new dt}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag};var Fc={r:0,b:0,g:0},ty=new bt,mp=new dt;mp.set(-1,0,0,0,1,0,0,0,1);function ny(i,e,t,n,s,r){let a=new rt(0),o=s===!0?0:1,l,c,u=null,d=0,h=null,f=new WeakMap,p=null;function y(E){let _=E.isScene===!0?E.background:null;if(_&&_.isTexture){let x=_.mapping;(x===as||x===Cs||x===Za||x===Ja)&&E.backgroundBlurriness>0&&_.isPMREMTexture===!1?_=m(E):_=e.get(_)}return _}function m(E){let _=E.background,x=f.get(E);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(E,x));let S=E.backgroundBlurriness;if(x.texture!==_||x.version!==_.pmremVersion||x.blurriness!==S){let D=_.image;if(!(D&&(_.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;p===null&&(p=new Dh(i)),x.renderTarget=p.fromTexture(_,S,x.renderTarget),x.texture!==_&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),_.addEventListener("dispose",x.onTextureDispose),x.texture=_),x.version=_.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function g(E){let _=!1,x=y(E);x===null?A(a,o):x&&x.isColor&&(A(x,1),_=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(E,_){let x=y(_);x&&x.isCubeTexture?(c===void 0&&(c=new It(new _n(1,1,1),new en({name:"BackgroundCubeMaterial",uniforms:ir(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,D,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ty.makeRotationFromEuler(_.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(mp),c.material.toneMapped=At.getTransfer(x.colorSpace)!==Ct,(u!==x||d!==x.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,h=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new It(new zt(2,2),new en({name:"BackgroundMaterial",uniforms:ir(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:Ts,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=At.getTransfer(x.colorSpace)!==Ct,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,d=x.version,h=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function A(E,_){E.getRGB(Fc,Sh(i)),t.buffers.color.setClear(Fc.r,Fc.g,Fc.b,_,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(E,_=1){a.set(E),o=_,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,A(a,o)},render:g,addToRenderList:v,dispose:M}}function iy(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(R,I,L,N,B){let Y=!1,G=d(R,N,L,I);r!==G&&(r=G,c(r.object)),Y=f(R,N,L,B),Y&&p(R,N,L,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,M(R,I,L,N),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function u(R){return i.deleteVertexArray(R)}function d(R,I,L,N){let B=N.wireframe===!0,Y=n[I.id];Y===void 0&&(Y={},n[I.id]=Y);let G=R.isInstancedMesh===!0?R.id:0,Z=Y[G];Z===void 0&&(Z={},Y[G]=Z);let V=Z[L.id];V===void 0&&(V={},Z[L.id]=V);let ne=V[B];return ne===void 0&&(ne=h(l()),V[B]=ne),ne}function h(R){let I=[],L=[],N=[];for(let B=0;B<t;B++)I[B]=0,L[B]=0,N[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:L,attributeDivisors:N,object:R,attributes:{},index:null}}function f(R,I,L,N){let B=r.attributes,Y=I.attributes,G=0,Z=L.getAttributes();for(let V in Z)if(Z[V].location>=0){let te=B[V],ue=Y[V];if(ue===void 0&&(V==="instanceMatrix"&&R.instanceMatrix&&(ue=R.instanceMatrix),V==="instanceColor"&&R.instanceColor&&(ue=R.instanceColor)),te===void 0||te.attribute!==ue||ue&&te.data!==ue.data)return!0;G++}return r.attributesNum!==G||r.index!==N}function p(R,I,L,N){let B={},Y=I.attributes,G=0,Z=L.getAttributes();for(let V in Z)if(Z[V].location>=0){let te=Y[V];te===void 0&&(V==="instanceMatrix"&&R.instanceMatrix&&(te=R.instanceMatrix),V==="instanceColor"&&R.instanceColor&&(te=R.instanceColor));let ue={};ue.attribute=te,te&&te.data&&(ue.data=te.data),B[V]=ue,G++}r.attributes=B,r.attributesNum=G,r.index=N}function y(){let R=r.newAttributes;for(let I=0,L=R.length;I<L;I++)R[I]=0}function m(R){g(R,0)}function g(R,I){let L=r.newAttributes,N=r.enabledAttributes,B=r.attributeDivisors;L[R]=1,N[R]===0&&(i.enableVertexAttribArray(R),N[R]=1),B[R]!==I&&(i.vertexAttribDivisor(R,I),B[R]=I)}function v(){let R=r.newAttributes,I=r.enabledAttributes;for(let L=0,N=I.length;L<N;L++)I[L]!==R[L]&&(i.disableVertexAttribArray(L),I[L]=0)}function A(R,I,L,N,B,Y,G){G===!0?i.vertexAttribIPointer(R,I,L,B,Y):i.vertexAttribPointer(R,I,L,N,B,Y)}function M(R,I,L,N){y();let B=N.attributes,Y=L.getAttributes(),G=I.defaultAttributeValues;for(let Z in Y){let V=Y[Z];if(V.location>=0){let ne=B[Z];if(ne===void 0&&(Z==="instanceMatrix"&&R.instanceMatrix&&(ne=R.instanceMatrix),Z==="instanceColor"&&R.instanceColor&&(ne=R.instanceColor)),ne!==void 0){let te=ne.normalized,ue=ne.itemSize,De=e.get(ne);if(De===void 0)continue;let X=De.buffer,xe=De.type,pe=De.bytesPerElement,Ge=xe===i.INT||xe===i.UNSIGNED_INT||ne.gpuType===Jl;if(ne.isInterleavedBufferAttribute){let $=ne.data,me=$.isInterleavedBuffer===!0?$.stride:$.itemSize,je=ne.offset;if($.isInstancedInterleavedBuffer||$.isInstancedBufferAttribute){for(let we=0;we<V.locationSize;we++)g(V.location+we,$.meshPerAttribute);R.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let we=0;we<V.locationSize;we++)m(V.location+we);i.bindBuffer(i.ARRAY_BUFFER,X);for(let we=0;we<V.locationSize;we++)A(V.location+we,ue/V.locationSize,xe,te,me*pe,(je+ue/V.locationSize*we)*pe,Ge)}else{if(ne.isInstancedBufferAttribute){for(let $=0;$<V.locationSize;$++)g(V.location+$,ne.meshPerAttribute);R.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let $=0;$<V.locationSize;$++)m(V.location+$);i.bindBuffer(i.ARRAY_BUFFER,X);for(let $=0;$<V.locationSize;$++)A(V.location+$,ue/V.locationSize,xe,te,ue*pe,ue/V.locationSize*$*pe,Ge)}}else if(G!==void 0){let te=G[Z];if(te!==void 0)switch(te.length){case 2:i.vertexAttrib2fv(V.location,te);break;case 3:i.vertexAttrib3fv(V.location,te);break;case 4:i.vertexAttrib4fv(V.location,te);break;default:i.vertexAttrib1fv(V.location,te)}}}}v()}function E(){D();for(let R in n){let I=n[R];for(let L in I){let N=I[L];for(let B in N){let Y=N[B];for(let G in Y)u(Y[G].object),delete Y[G];delete N[B]}}delete n[R]}}function _(R){if(n[R.id]===void 0)return;let I=n[R.id];for(let L in I){let N=I[L];for(let B in N){let Y=N[B];for(let G in Y)u(Y[G].object),delete Y[G];delete N[B]}}delete n[R.id]}function x(R){for(let I in n){let L=n[I];for(let N in L){let B=L[N];if(B[R.id]===void 0)continue;let Y=B[R.id];for(let G in Y)u(Y[G].object),delete Y[G];delete B[R.id]}}}function S(R){for(let I in n){let L=n[I],N=R.isInstancedMesh===!0?R.id:0,B=L[N];if(B!==void 0){for(let Y in B){let G=B[Y];for(let Z in G)u(G[Z].object),delete G[Z];delete B[Y]}delete L[N],Object.keys(L).length===0&&delete n[I]}}}function D(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:T,dispose:E,releaseStatesOfGeometry:_,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:m,disableUnusedAttributes:v}}function sy(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function ry(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==vi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let S=x===$n&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==On&&x!==Pn&&!S&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(ut("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&ut("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),_=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:A,maxFragmentUniforms:M,maxSamples:E,samples:_}}function ay(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Xn,o=new dt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||s;return s=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let p=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,g=i.get(d);if(!s||p===null||p.length===0||r&&!m)r?u(null):c();else{let v=r?0:n,A=v*4,M=g.clippingState||null;l.value=M,M=u(p,h,A,f);for(let E=0;E!==A;++E)M[E]=t[E];g.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,p){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=l.value,p!==!0||m===null){let g=f+y*4,v=h.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let A=0,M=f;A!==y;++A,M+=4)a.copy(d[A]).applyMatrix4(v,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}var $f=256,oy=3,ly=20,gp=256,xp=16,cy=3,uy=new k,hy=new rt,Ps=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Uc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=uy}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(hy));let m=new Wr(n,s,u);return m.position.copy(o),m.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=p,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max($f,no(e))}_fromTexture(e,t){e.mapping===as||e.mapping===Cs?this._setSize(e.image.length===0?$f:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Bc(e,!1,!1),n=Math.log2(e)-oy;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Bc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=dy(),this._integrationMaterial=fy());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/xp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-cy)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(gp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=py());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function dy(){return $r("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${gp}u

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
	`)}function fy(){return $r("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:xp}},`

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
	`)}function py(){return $r("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ly}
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
	`)}function my(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===Za||f===Ja)if(e.has(h)){let p=e.get(h).texture;return o(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let y=new ao(p.height);return y.fromEquirectangularTexture(i,h),e.set(h,y),h.addEventListener("dispose",c),o(y.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,p=f===Za||f===Ja,y=f===as||f===Cs;if(p||y){let m=t.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new Ps(i)),m=p?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let v=h.image;return p&&v&&v.height>0||y&&v&&l(v)?(n===null&&(n=new Ps(i)),m=p?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,f){return f===Za?h.mapping=as:f===Ja&&(h.mapping=Cs),h}function l(h){let f=0,p=6;for(let y=0;y<p;y++)h[y]!==void 0&&f++;return f===p}function c(h){let f=h.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function gy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&si("WebGLRenderer: "+n+" extension not supported."),s}}}function xy(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let y=r.get(p);y&&(e.remove(y),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function u(p){let y=p.attributes;for(let m in y)e.update(y[m],i.ARRAY_BUFFER)}function d(p){let y=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=y!==null?y.count:m.count-1,A=m.count>=65535?Or:Br,M=new A(Math.ceil(v/3)*6,1),E=M.array;if(y!==null){let x=y.array;g=y.version;for(let S=0,D=0;S<v;S+=3){let T=x[S+0],R=x[S+1],I=x[S+2];E[D++]=T,E[D++]=R,E[D++]=R,E[D++]=I,E[D++]=I,E[D++]=T}}else{g=m.version;for(let x=0,S=0;x<v;x+=3){let D=x+0,T=x+1,R=x+2;E[S++]=D,E[S++]=T,E[S++]=T,E[S++]=R,E[S++]=R,E[S++]=D}}M.version=g;let _=r.get(p);_&&e.remove(_),r.set(p,M)}function h(p){let y=r.get(p);if(y){let m=p.index;m!==null&&y.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let y=s[p].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function yy(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){i.drawElements(n,h,r,d*a),t.update(h,n,1)}function c(d,h,f){f!==0&&(i.drawElementsInstanced(n,h,r,d*a,f),t.update(h,n,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,f);let y=0;for(let m=0;m<f;m++)y+=h[m];t.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function vy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:ct("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Sy(i,e,t){let n=new WeakMap,s=new Rt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==d){let D=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",D)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],A=0;f===!0&&(A=1),p===!0&&(A=2),y===!0&&(A=3);let M=o.attributes.position.count*A,E=1;M>e.maxTextureSize&&(E=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let _=new Float32Array(M*E*4*d),x=new Aa(_,M,E,d);x.type=Pn,x.needsUpdate=!0;let S=A*4;for(let T=0;T<d;T++){let R=m[T],I=g[T],L=v[T],N=M*E*4*T;for(let B=0;B<R.count;B++){let Y=B*S;f===!0&&(s.fromBufferAttribute(R,B),_[N+Y+0]=s.x,_[N+Y+1]=s.y,_[N+Y+2]=s.z,_[N+Y+3]=0),p===!0&&(s.fromBufferAttribute(I,B),_[N+Y+4]=s.x,_[N+Y+5]=s.y,_[N+Y+6]=s.z,_[N+Y+7]=0),y===!0&&(s.fromBufferAttribute(L,B),_[N+Y+8]=s.x,_[N+Y+9]=s.y,_[N+Y+10]=s.z,_[N+Y+11]=L.itemSize===4?s.w:1)}}h={count:d,texture:x,size:new Ee(M,E)},n.set(o,h),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function _y(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var My={[Qu]:"LINEAR_TONE_MAPPING",[eh]:"REINHARD_TONE_MAPPING",[th]:"CINEON_TONE_MAPPING",[Xa]:"ACES_FILMIC_TONE_MAPPING",[ih]:"AGX_TONE_MAPPING",[Ya]:"NEUTRAL_TONE_MAPPING",[nh]:"CUSTOM_TONE_MAPPING"};function by(i,e,t,n,s,r){let a=new un(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Ot;u.setAttribute("position",new yt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new yt([0,2,0,0,2,0],2));let d=new Ll({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new It(u,d),f=new $s(-1,1,1,-1,0,1),p=null,y=null,m=!1,g,v=null,A=[],M=!1,E=performance.now();this.setSize=function(_,x){a.setSize(_,x),o!==null&&o.setSize(_,x),l!==null&&l.setSize(_,x);for(let S=0;S<A.length;S++){let D=A[S];D.setSize&&D.setSize(_,x)}},this.setEffects=function(_){A=_,M=A.length>0&&A[0].isRenderPass===!0;let x=a.width,S=a.height;A.length>0&&o===null&&(o=new un(x,S,{type:$n,depthBuffer:!1,stencilBuffer:!1}),l=new un(x,S,{type:$n,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&A.some(T=>T.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&c===null&&(c=new ss(x,S),r===!0&&(c.format=Ui,c.type=tr)),a.dispose(),a.depthTexture=D?c:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let T=0;T<A.length;T++){let R=A[T];R.setSize&&R.setSize(x,S),D&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(_,x){if(m||_.toneMapping===Ni&&A.length===0)return!1;if(v=x,x!==null){let S=x.width,D=x.height;(a.width!==S||a.height!==D)&&this.setSize(S,D)}return M===!1&&_.setRenderTarget(a),g=_.toneMapping,_.toneMapping=Ni,!0},this.hasRenderPass=function(){return M},this.end=function(_){_.toneMapping=g,m=!0;let x=performance.now(),S=(x-E)/1e3;E=x;let D=a,T=o;for(let R=0;R<A.length;R++){let I=A[R];I.enabled!==!1&&(I.render(_,T,D,S),I.needsSwap!==!1&&(D=T,T=T===o?l:o))}if(p!==_.outputColorSpace||y!==_.toneMapping){p=_.outputColorSpace,y=_.toneMapping,d.defines={},At.getTransfer(p)===Ct&&(d.defines.SRGB_TRANSFER="");let R=My[y];R&&(d.defines[R]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=D.texture,_.setRenderTarget(v),_.render(h,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var yp=new Sn,vp=new ss(1,1),Sp=new Da(1),_p=new Aa,Mp=new wl,bp=new Pa,Kf=[],jf=[],Qf=new Float32Array(16),ep=new Float32Array(9),tp=new Float32Array(4);function Kr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Kf[s];if(r===void 0&&(r=new Float32Array(s),Kf[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function rn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function an(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Oc(i,e){let t=jf[e];t===void 0&&(t=new Int32Array(e),jf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ay(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ey(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2fv(this.addr,e),an(t,e)}}function wy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(rn(t,e))return;i.uniform3fv(this.addr,e),an(t,e)}}function Ty(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4fv(this.addr,e),an(t,e)}}function Cy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),an(t,e)}else{if(rn(t,n))return;tp.set(n),i.uniformMatrix2fv(this.addr,!1,tp),an(t,n)}}function Ry(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),an(t,e)}else{if(rn(t,n))return;ep.set(n),i.uniformMatrix3fv(this.addr,!1,ep),an(t,n)}}function Py(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),an(t,e)}else{if(rn(t,n))return;Qf.set(n),i.uniformMatrix4fv(this.addr,!1,Qf),an(t,n)}}function Dy(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Iy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2iv(this.addr,e),an(t,e)}}function Ly(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;i.uniform3iv(this.addr,e),an(t,e)}}function Fy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4iv(this.addr,e),an(t,e)}}function Ny(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Uy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2uiv(this.addr,e),an(t,e)}}function By(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;i.uniform3uiv(this.addr,e),an(t,e)}}function Oy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4uiv(this.addr,e),an(t,e)}}function kc(i){return i.version===0&&(i.compareFunction=ph,i.needsUpdate=!0),i}function ky(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=kc(vp):r=yp,t.setTexture2D(e||r,s)}function Hy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Mp,s)}function Vy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=kc(Sp):r=bp,t.setTextureCube(e||r,s)}function zy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||_p,s)}function Gy(i){switch(i){case 5126:return Ay;case 35664:return Ey;case 35665:return wy;case 35666:return Ty;case 35674:return Cy;case 35675:return Ry;case 35676:return Py;case 5124:case 35670:return Dy;case 35667:case 35671:return Iy;case 35668:case 35672:return Ly;case 35669:case 35673:return Fy;case 5125:return Ny;case 36294:return Uy;case 36295:return By;case 36296:return Oy;case 35678:case 36198:case 36298:case 36306:case 35682:return ky;case 35679:case 36299:case 36307:return Hy;case 35680:case 36300:case 36308:case 36293:return Vy;case 36289:case 36303:case 36311:case 36292:return zy}}function Wy(i,e){i.uniform1fv(this.addr,e)}function qy(i,e){let t=Kr(e,this.size,2);i.uniform2fv(this.addr,t)}function Xy(i,e){let t=Kr(e,this.size,3);i.uniform3fv(this.addr,t)}function Yy(i,e){let t=Kr(e,this.size,4);i.uniform4fv(this.addr,t)}function Zy(i,e){let t=Kr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Jy(i,e){let t=Kr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function $y(i,e){let t=Kr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Ky(i,e){i.uniform1iv(this.addr,e)}function jy(i,e){i.uniform2iv(this.addr,e)}function Qy(i,e){i.uniform3iv(this.addr,e)}function ev(i,e){i.uniform4iv(this.addr,e)}function tv(i,e){i.uniform1uiv(this.addr,e)}function nv(i,e){i.uniform2uiv(this.addr,e)}function iv(i,e){i.uniform3uiv(this.addr,e)}function sv(i,e){i.uniform4uiv(this.addr,e)}function rv(i,e,t){let n=this.cache,s=e.length,r=Oc(t,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=kc(vp):a=yp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function av(i,e,t){let n=this.cache,s=e.length,r=Oc(t,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Mp,r[a])}function ov(i,e,t){let n=this.cache,s=e.length,r=Oc(t,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=kc(Sp):a=bp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function lv(i,e,t){let n=this.cache,s=e.length,r=Oc(t,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||_p,r[a])}function cv(i){switch(i){case 5126:return Wy;case 35664:return qy;case 35665:return Xy;case 35666:return Yy;case 35674:return Zy;case 35675:return Jy;case 35676:return $y;case 5124:case 35670:return Ky;case 35667:case 35671:return jy;case 35668:case 35672:return Qy;case 35669:case 35673:return ev;case 5125:return tv;case 36294:return nv;case 36295:return iv;case 36296:return sv;case 35678:case 36198:case 36298:case 36306:case 35682:return rv;case 35679:case 36299:case 36307:return av;case 35680:case 36300:case 36308:case 36293:return ov;case 36289:case 36303:case 36311:case 36292:return lv}}var Ih=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Gy(t.type)}},Lh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=cv(t.type)}},Fh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Rh=/(\w+)(\])?(\[|\.)?/g;function np(i,e){i.seq.push(e),i.map[e.id]=e}function uv(i,e,t){let n=i.name,s=n.length;for(Rh.lastIndex=0;;){let r=Rh.exec(n),a=Rh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){np(t,c===void 0?new Ih(o,i,e):new Lh(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Fh(o),np(t,d)),t=d}}}var Zr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);uv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function ip(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var hv=37297,dv=0;function fv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var sp=new dt;function pv(i){At._getMatrix(sp,At.workingColorSpace,i);let e=`mat3( ${sp.elements.map(t=>t.toFixed(4))} )`;switch(At.getTransfer(i)){case ba:return[e,"LinearTransferOETF"];case Ct:return[e,"sRGBTransferOETF"];default:return ut("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function rp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+fv(i.getShaderSource(e),o)}else return r}function mv(i,e){let t=pv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var gv={[Qu]:"Linear",[eh]:"Reinhard",[th]:"Cineon",[Xa]:"ACESFilmic",[ih]:"AgX",[Ya]:"Neutral",[nh]:"Custom"};function xv(i,e){let t=gv[e];return t===void 0?(ut("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Nc=new k;function yv(){At.getLuminanceCoefficients(Nc);let i=Nc.x.toFixed(4),e=Nc.y.toFixed(4),t=Nc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ro).join(`
`)}function Sv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function _v(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ro(i){return i!==""}function ap(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function op(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Mv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nh(i){return i.replace(Mv,bv)}function bv(i,e){let t=_t[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Nh(t)}var Av=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lp(i){return i.replace(Av,Ev)}function Ev(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function cp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var wv={[qa]:"SHADOWMAP_TYPE_PCF",[qr]:"SHADOWMAP_TYPE_VSM"};function Tv(i){return wv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Cv={[Cs]:"ENVMAP_MODE_REFRACTION"};function Rv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Cv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Pv={[ju]:"ENVMAP_BLENDING_MULTIPLY",[Mf]:"ENVMAP_BLENDING_MIX",[bf]:"ENVMAP_BLENDING_ADD"};function Dv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Pv[i.combine]||"ENVMAP_BLENDING_NONE"}function Iv(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Tv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Rv(t),d=Dv(t),h=vv(t),f=Sv(r),p=s.createProgram(),y,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ro).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ro).join(`
`),m.length>0&&(m+=`
`)):(y=[cp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ro).join(`
`),m=[cp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ni?"#define TONE_MAPPING":"",t.toneMapping!==Ni?_t.tonemapping_pars_fragment:"",t.toneMapping!==Ni?xv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",_t.colorspace_pars_fragment,mv("linearToOutputTexel",t.outputColorSpace),yv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ro).join(`
`)),a=Nh(a),a=ap(a,t),a=op(a,t),o=Nh(o),o=ap(o,t),o=op(o,t),a=lp(a),o=lp(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",t.glslVersion===mh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===mh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+y+a,A=g+m+o,M=ip(s,s.VERTEX_SHADER,v),E=ip(s,s.FRAGMENT_SHADER,A);s.attachShader(p,M),s.attachShader(p,E),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function _(T){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(p)||"",I=s.getShaderInfoLog(M)||"",L=s.getShaderInfoLog(E)||"",N=R.trim(),B=I.trim(),Y=L.trim(),G=!0,Z=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,E);else{let V=rp(s,M,"vertex"),ne=rp(s,E,"fragment");ct("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+N+`
`+V+`
`+ne)}else N!==""?ut("WebGLProgram: Program Info Log:",N):(B===""||Y==="")&&(Z=!1);Z&&(T.diagnostics={runnable:G,programLog:N,vertexShader:{log:B,prefix:y},fragmentShader:{log:Y,prefix:m}})}s.deleteShader(M),s.deleteShader(E),x=new Zr(s,p),S=_v(s,p)}let x;this.getUniforms=function(){return x===void 0&&_(this),x};let S;this.getAttributes=function(){return S===void 0&&_(this),S};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(p,hv)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=dv++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=E,this}var Lv=0,Uh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Bh(e),t.set(e,n)),n}},Bh=class{constructor(e){this.id=Lv++,this.code=e,this.usedTimes=0}};function Fv(i){return i===Rs||i===eo||i===to}function Nv(i,e,t,n,s,r){let a=new Ea,o=new Uh,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,S,D,T,R,I){let L=T.fog,N=R.geometry,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?T.environment:null,Y=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,G=e.get(x.envMap||B,Y),Z=h[x.type],V=n.precision;x.precision!==null&&(V=n.getMaxPrecision(x.precision),V!==x.precision&&ut("WebGLProgram.getParameters:",x.precision,"not supported, using",V,"instead."));let ne=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,te=ne!==void 0?ne.length:0,ue=0;N.morphAttributes.position!==void 0&&(ue=1),N.morphAttributes.normal!==void 0&&(ue=2),N.morphAttributes.color!==void 0&&(ue=3);let De,X,xe,pe;if(Z){let de=Oi[Z];De=de.vertexShader,X=de.fragmentShader}else{De=x.vertexShader,X=x.fragmentShader;let de=o.getVertexShaderStage(x),Ze=o.getFragmentShaderStage(x);o.update(x,de,Ze),xe=de.id,pe=Ze.id}let Ge=i.getRenderTarget(),$=i.state.buffers.depth.getReversed(),me=R.isInstancedMesh===!0,je=R.isBatchedMesh===!0,we=!!x.map,Ye=!!x.matcap,Pe=!!G,se=Pe&&G.isPMREMTexture===!0,Te=!!x.aoMap,fe=!!x.lightMap,Ne=!!x.bumpMap&&x.wireframe===!1,Ie=!!x.normalMap,Je=!!x.displacementMap,Ve=!!x.emissiveMap,ht=!!x.metalnessMap,at=!!x.roughnessMap,mt=x.anisotropy>0,H=x.clearcoat>0,ce=x.diffuseRoughness>0,ge=x.dispersion>0,z=x.retroreflectivity>0,U=x.iridescence>0,Ae=x.sheen>0,Me=x.transmission>0,Re=mt&&!!x.anisotropyMap,C=H&&!!x.clearcoatMap,b=H&&!!x.clearcoatNormalMap,q=H&&!!x.clearcoatRoughnessMap,he=ce&&!!x.diffuseRoughnessMap,le=U&&!!x.iridescenceMap,ye=U&&!!x.iridescenceThicknessMap,Ce=Ae&&!!x.sheenColorMap,ae=Ae&&!!x.sheenRoughnessMap,oe=!!x.specularMap,Le=!!x.specularColorMap,He=!!x.specularIntensityMap,F=Me&&!!x.transmissionMap,re=Me&&!!x.thicknessMap,_e=!!x.gradientMap,P=!!x.alphaMap,j=x.alphaTest>0,J=!!x.alphaHash,ee=!!x.extensions,W=Ni;x.toneMapped&&(Ge===null||Ge.isXRRenderTarget===!0)&&(W=i.toneMapping);let ve=se?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,be={shaderID:Z,shaderType:x.type,shaderName:x.name,vertexShader:De,fragmentShader:X,defines:x.defines,customVertexShaderID:xe,customFragmentShaderID:pe,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:V,batching:je,batchingColor:je&&R._colorsTexture!==null,instancing:me,instancingColor:me&&R.instanceColor!==null,instancingMorph:me&&R.morphTexture!==null,outputColorSpace:Ge===null?i.outputColorSpace:Ge.isXRRenderTarget===!0?Ge.texture.colorSpace:At.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:we,matcap:Ye,envMap:Pe,envMapMode:Pe&&G.mapping,envMapPMREM:se,envMapMaxLod:se?ve.length-1:null,envMapSize:se?ve[0].width:null,aoMap:Te,lightMap:fe,bumpMap:Ne,normalMap:Ie,displacementMap:Je,emissiveMap:Ve,normalMapObjectSpace:Ie&&x.normalMapType===wf,normalMapTangentSpace:Ie&&x.normalMapType===Ic,packedNormalMap:Ie&&x.normalMapType===Ic&&Fv(x.normalMap.format),metalnessMap:ht,roughnessMap:at,anisotropy:mt,anisotropyMap:Re,clearcoat:H,clearcoatMap:C,clearcoatNormalMap:b,clearcoatRoughnessMap:q,diffuseRoughness:ce,diffuseRoughnessMap:he,dispersion:ge,retroreflection:z,iridescence:U,iridescenceMap:le,iridescenceThicknessMap:ye,sheen:Ae,sheenColorMap:Ce,sheenRoughnessMap:ae,specularMap:oe,specularColorMap:Le,specularIntensityMap:He,transmission:Me,transmissionMap:F,thicknessMap:re,gradientMap:_e,opaque:x.transparent===!1&&x.blending===Xr&&x.alphaToCoverage===!1,alphaMap:P,alphaTest:j,alphaHash:J,combine:x.combine,mapUv:we&&f(x.map.channel),aoMapUv:Te&&f(x.aoMap.channel),lightMapUv:fe&&f(x.lightMap.channel),bumpMapUv:Ne&&f(x.bumpMap.channel),normalMapUv:Ie&&f(x.normalMap.channel),displacementMapUv:Je&&f(x.displacementMap.channel),emissiveMapUv:Ve&&f(x.emissiveMap.channel),metalnessMapUv:ht&&f(x.metalnessMap.channel),roughnessMapUv:at&&f(x.roughnessMap.channel),anisotropyMapUv:Re&&f(x.anisotropyMap.channel),clearcoatMapUv:C&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:le&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:ae&&f(x.sheenRoughnessMap.channel),specularMapUv:oe&&f(x.specularMap.channel),specularColorMapUv:Le&&f(x.specularColorMap.channel),specularIntensityMapUv:He&&f(x.specularIntensityMap.channel),transmissionMapUv:F&&f(x.transmissionMap.channel),thicknessMapUv:re&&f(x.thicknessMap.channel),alphaMapUv:P&&f(x.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Ie||mt),vertexNormals:!!N.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!N.attributes.uv&&(we||P),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||N.attributes.normal===void 0&&Ie===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:$,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:ue,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(de=>de.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:W,decodeVideoTexture:we&&x.map.isVideoTexture===!0&&At.getTransfer(x.map.colorSpace)===Ct,decodeVideoTextureEmissive:Ve&&x.emissiveMap.isVideoTexture===!0&&At.getTransfer(x.emissiveMap.colorSpace)===Ct,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Gt,flipSided:x.side===Rn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ee&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&x.extensions.multiDraw===!0||je)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return be.vertexUv1s=l.has(1),be.vertexUv2s=l.has(2),be.vertexUv3s=l.has(3),l.clear(),be}function y(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let D in x.defines)S.push(D),S.push(x.defines[D]);return x.isRawShaderMaterial===!1&&(m(S,x),g(S,x)),S.push(x.customProgramCacheKey),S.join()}function m(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function g(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let S=h[x.type],D;if(S){let T=Oi[S];D=Lc.clone(T.uniforms)}else D=x.uniforms;return D}function A(x,S){let D=u.get(S);return D!==void 0?++D.usedTimes:(D=new Iv(i,S,x,s),c.push(D),u.set(S,D)),D}function M(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function E(x){o.remove(x)}function _(){o.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:v,acquireProgram:A,releaseProgram:M,releaseShaderCache:E,programs:c,dispose:_}}function Uv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Bv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function up(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function hp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,p,y,m,g){let v=i[e];return v===void 0?(v={id:h.id,object:h,geometry:f,material:p,materialVariant:a(h),groupOrder:y,renderOrder:h.renderOrder,z:m,group:g},i[e]=v):(v.id=h.id,v.object=h,v.geometry=f,v.material=p,v.materialVariant=a(h),v.groupOrder=y,v.renderOrder=h.renderOrder,v.z=m,v.group=g),e++,v}function l(h,f,p,y,m,g,v){v.reversedDepth===!0&&(m=-m);let A=o(h,f,p,y,m,g);p.transmission>0?n.push(A):p.transparent===!0?s.push(A):t.push(A)}function c(h,f,p,y,m,g){let v=o(h,f,p,y,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):t.unshift(v)}function u(h,f){t.length>1&&t.sort(h||Bv),n.length>1&&n.sort(f||up),s.length>1&&s.sort(f||up)}function d(){for(let h=e,f=i.length;h<f;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function Ov(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new hp,i.set(n,[a])):s>=r.length?(a=new hp,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function kv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new k,color:new rt};break;case"SpotLight":t={position:new k,direction:new k,color:new rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new rt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new rt,groundColor:new rt};break;case"RectAreaLight":t={color:new rt,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function Hv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Vv=0;function zv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Gv(i){let e=new kv,t=Hv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new k,r=new bt,a=new bt;function o(c){let u=0,d=0,h=0,f=0,p=0,y=0,m=0,g=0,v=0,A=0,M=0,E=0,_=0,x=0,S=0,D=0;c.sort(zv);for(let R=0,I=c.length;R<I;R++){let L=c[R],N=L.color,B=L.intensity,Y=L.distance,G=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Rs?G=L.shadow.map.texture:G=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=N.r*B,d+=N.g*B,h+=N.b*B;else if(L.isSunLight){let Z=e.get(L);if(Z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let V=L.shadow,ne=t.get(L);ne.shadowIntensity=V.intensity,ne.shadowBias=V.bias,ne.shadowNormalBias=V.normalBias,ne.shadowRadius=V.radius,ne.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[p]=ne,n.sunShadowMap[p]=G;let te=V.getViewportCount();for(let ue=0;ue<te;ue++)n.sunShadowMatrix[y+ue]=V.getMatrix(ue),n.sunShadowCascade[y+ue]=V._cascadeData[ue];y+=te,p++}n.sun[f]=Z,f++}else if(L.isDirectionalLight){let Z=e.get(L);if(Z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let V=L.shadow,ne=t.get(L);ne.shadowIntensity=V.intensity,ne.shadowBias=V.bias,ne.shadowNormalBias=V.normalBias,ne.shadowRadius=V.radius,ne.shadowMapSize=V.mapSize,n.directionalShadow[m]=ne,n.directionalShadowMap[m]=G,n.directionalShadowMatrix[m]=L.shadow.matrix,E++}n.directional[m]=Z,m++}else if(L.isSpotLight){let Z=e.get(L);Z.position.setFromMatrixPosition(L.matrixWorld),Z.color.copy(N).multiplyScalar(B),Z.distance=Y,Z.coneCos=Math.cos(L.angle),Z.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Z.decay=L.decay,n.spot[v]=Z;let V=L.shadow;if(L.map&&(n.spotLightMap[S]=L.map,S++,V.updateMatrices(L),L.castShadow&&D++),n.spotLightMatrix[v]=V.matrix,L.castShadow){let ne=t.get(L);ne.shadowIntensity=V.intensity,ne.shadowBias=V.bias,ne.shadowNormalBias=V.normalBias,ne.shadowRadius=V.radius,ne.shadowMapSize=V.mapSize,n.spotShadow[v]=ne,n.spotShadowMap[v]=G,x++}v++}else if(L.isRectAreaLight){let Z=e.get(L);Z.color.copy(N).multiplyScalar(B),Z.halfWidth.set(L.width*.5,0,0),Z.halfHeight.set(0,L.height*.5,0),n.rectArea[A]=Z,A++}else if(L.isPointLight){let Z=e.get(L);if(Z.color.copy(L.color).multiplyScalar(L.intensity),Z.distance=L.distance,Z.decay=L.decay,L.castShadow){let V=L.shadow,ne=t.get(L);ne.shadowIntensity=V.intensity,ne.shadowBias=V.bias,ne.shadowNormalBias=V.normalBias,ne.shadowRadius=V.radius,ne.shadowMapSize=V.mapSize,ne.shadowCameraNear=V.camera.near,ne.shadowCameraFar=V.camera.far,n.pointShadow[g]=ne,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=L.shadow.matrix,_++}n.point[g]=Z,g++}else if(L.isHemisphereLight){let Z=e.get(L);Z.skyColor.copy(L.color).multiplyScalar(B),Z.groundColor.copy(L.groundColor).multiplyScalar(B),n.hemi[M]=Z,M++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=qe.LTC_FLOAT_1,n.rectAreaLTC2=qe.LTC_FLOAT_2):(n.rectAreaLTC1=qe.LTC_HALF_1,n.rectAreaLTC2=qe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let T=n.hash;(T.sunLength!==f||T.directionalLength!==m||T.pointLength!==g||T.spotLength!==v||T.rectAreaLength!==A||T.hemiLength!==M||T.numSunShadows!==p||T.numDirectionalShadows!==E||T.numPointShadows!==_||T.numSpotShadows!==x||T.numSpotMaps!==S)&&(n.sun.length=f,n.directional.length=m,n.spot.length=v,n.rectArea.length=A,n.point.length=g,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=_,n.pointShadowMap.length=_,n.pointShadowMatrix.length=_,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-D,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=D,T.sunLength=f,T.directionalLength=m,T.pointLength=g,T.spotLength=v,T.rectAreaLength=A,T.hemiLength=M,T.numSunShadows=p,T.numDirectionalShadows=E,T.numPointShadows=_,T.numSpotShadows=x,T.numSpotMaps=S,n.version=Vv++)}function l(c,u){let d=0,h=0,f=0,p=0,y=0,m=0,g=u.matrixWorldInverse;for(let v=0,A=c.length;v<A;v++){let M=c[v];if(M.isSunLight){let E=n.sun[d];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(g),d++}else if(M.isDirectionalLight){let E=n.directional[h];E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),h++}else if(M.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let E=n.rectArea[y];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),y++}else if(M.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function dp(i){let e=new Gv(i),t=[],n=[],s=[];function r(d){u.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Wv(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new dp(i),e.set(s,[o])):r>=a.length?(o=new dp(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var qv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xv=`uniform sampler2D shadow_pass;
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
}`,Yv=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],Zv=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],fp=new bt,so=new k,Ph=new k;function Jv(i,e,t){let n=new Ms,s=new Ee,r=new Ee,a=new Rt,o=new Fl,l=new Nl,c={},u=t.maxTextureSize,d={[Ts]:Rn,[Rn]:Ts,[Gt]:Gt},h=new en({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:qv,fragmentShader:Xv}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let p=new Ot;p.setAttribute("position",new Nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new It(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qa;let g=this.type;this.render=function(_,x,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||_.length===0)return;this.type===nf&&(ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=qa);let D=i.getRenderTarget(),T=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Ks),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let L=g!==this.type;L&&x.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(B=>B.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,B=_.length;N<B;N++){let Y=_[N],G=Y.shadow;if(G===void 0){ut("WebGLShadowMap:",Y,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let Z=G.getFrameExtents();s.multiply(Z),r.copy(G.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Z.x),s.x=r.x*Z.x,G.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Z.y),s.y=r.y*Z.y,G.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=V,G.map===null||L===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===qr){if(Y.isPointLight){ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new un(s.x,s.y,{format:Rs,type:$n,minFilter:cn,magFilter:cn,generateMipmaps:!1}),G.map.texture.name=Y.name+".shadowMap",G.map.depthTexture=new ss(s.x,s.y,Pn),G.map.depthTexture.name=Y.name+".shadowMapDepth",G.map.depthTexture.format=Di,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Vt,G.map.depthTexture.magFilter=Vt}else Y.isPointLight?(G.map=new ao(s.x),G.map.depthTexture=new Da(s.x,yi)):(G.map=new un(s.x,s.y),G.map.depthTexture=new ss(s.x,s.y,yi)),G.map.depthTexture.name=Y.name+".shadowMap",G.map.depthTexture.format=Di,this.type===qa?(G.map.depthTexture.compareFunction=V?fh:dh,G.map.depthTexture.minFilter=cn,G.map.depthTexture.magFilter=cn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Vt,G.map.depthTexture.magFilter=Vt);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let ne=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();Y.isPointLight!==!0&&G.updateMatrices(Y,S);let te=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:S.layers;for(let ue=0;ue<ne;ue++){let De=G.getCamera(ue);if(Y.isPointLight){let X=G.camera,xe=G.matrix,pe=Y.distance||X.far;pe!==X.far&&(X.far=pe,X.updateProjectionMatrix()),so.setFromMatrixPosition(Y.matrixWorld),X.position.copy(so),Ph.copy(X.position),Ph.add(Yv[ue]),X.up.copy(Zv[ue]),X.lookAt(Ph),X.updateMatrixWorld(),xe.makeTranslation(-so.x,-so.y,-so.z),fp.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),G._frustum.setFromProjectionMatrix(fp,X.coordinateSystem,X.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,ue),i.clear();else{ue===0&&(i.setRenderTarget(G.map),i.clear());let X=G.getViewport(ue);a.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),I.viewport(a)}n=G.getFrustum(ue),M(x,S,De,Y,te,this.type)}G.isPointLightShadow!==!0&&this.type===qr&&v(G,S),G.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(D,T,R)};function v(_,x){let S=e.update(y);h.defines.VSM_SAMPLES!==_.blurSamples&&(h.defines.VSM_SAMPLES=_.blurSamples,f.defines.VSM_SAMPLES=_.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),_.mapPass===null?_.mapPass=new un(s.x,s.y,{format:Rs,type:$n}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),h.uniforms.shadow_pass.value=_.map.depthTexture,h.uniforms.resolution.value.set(_.map.width,_.map.height),h.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(x,null,S,h,y,null),f.uniforms.shadow_pass.value=_.mapPass.texture,f.uniforms.resolution.value.set(_.map.width,_.map.height),f.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(x,null,S,f,y,null)}function A(_,x,S,D){let T=null,R=S.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(R!==void 0)T=R;else if(T=S.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let I=T.uuid,L=x.uuid,N=c[I];N===void 0&&(N={},c[I]=N);let B=N[L];B===void 0&&(B=T.clone(),N[L]=B,x.addEventListener("dispose",E)),T=B}if(T.visible=x.visible,T.wireframe=x.wireframe,D===qr?T.side=x.shadowSide!==null?x.shadowSide:x.side:T.side=x.shadowSide!==null?x.shadowSide:d[x.side],T.alphaMap=x.alphaMap,T.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,T.map=x.map,T.clipShadows=x.clipShadows,T.clippingPlanes=x.clippingPlanes,T.clipIntersection=x.clipIntersection,T.displacementMap=x.displacementMap,T.displacementScale=x.displacementScale,T.displacementBias=x.displacementBias,T.wireframeLinewidth=x.wireframeLinewidth,T.linewidth=x.linewidth,S.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let I=i.properties.get(T);I.light=S}return T}function M(_,x,S,D,T,R){if(_.visible===!1)return;if(_.layers.test(T)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&R===qr)&&(!_.frustumCulled||_.intersectsFrustum(n))){_.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,_.matrixWorld);let N=e.update(_),B=_.material;if(Array.isArray(B)){let Y=N.groups;for(let G=0,Z=Y.length;G<Z;G++){let V=Y[G],ne=B[V.materialIndex];if(ne&&ne.visible){let te=A(_,ne,D,R);_.onBeforeShadow(i,_,x,S,N,te,V),i.renderBufferDirect(S,null,N,te,_,V),_.onAfterShadow(i,_,x,S,N,te,V)}}}else if(B.visible){let Y=A(_,B,D,R);_.onBeforeShadow(i,_,x,S,N,Y,null),i.renderBufferDirect(S,null,N,Y,_,null),_.onAfterShadow(i,_,x,S,N,Y,null)}}let L=_.children;for(let N=0,B=L.length;N<B;N++)M(L[N],x,S,D,T,R)}function E(_){_.target.removeEventListener("dispose",E);for(let S in c){let D=c[S],T=_.target.uuid;T in D&&(D[T].dispose(),delete D[T])}}}function $v(i,e){function t(){let F=!1,re=new Rt,_e=null,P=new Rt(0,0,0,0);return{setMask:function(j){_e!==j&&!F&&(i.colorMask(j,j,j,j),_e=j)},setLocked:function(j){F=j},setClear:function(j,J,ee,W,ve){ve===!0&&(j*=W,J*=W,ee*=W),re.set(j,J,ee,W),P.equals(re)===!1&&(i.clearColor(j,J,ee,W),P.copy(re))},reset:function(){F=!1,_e=null,P.set(-1,0,0,0)}}}function n(){let F=!1,re=!1,_e=null,P=null,j=null;return{setReversed:function(J){if(re!==J){let ee=e.get("EXT_clip_control");J?ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.ZERO_TO_ONE_EXT):ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.NEGATIVE_ONE_TO_ONE_EXT),re=J;let W=j;j=null,this.setClear(W)}},getReversed:function(){return re},setTest:function(J){J?$(i.DEPTH_TEST):me(i.DEPTH_TEST)},setMask:function(J){_e!==J&&!F&&(i.depthMask(J),_e=J)},setFunc:function(J){if(re&&(J=Bf[J]),P!==J){switch(J){case ml:i.depthFunc(i.NEVER);break;case gl:i.depthFunc(i.ALWAYS);break;case xl:i.depthFunc(i.LESS);break;case Pr:i.depthFunc(i.LEQUAL);break;case yl:i.depthFunc(i.EQUAL);break;case vl:i.depthFunc(i.GEQUAL);break;case Sl:i.depthFunc(i.GREATER);break;case _l:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}P=J}},setLocked:function(J){F=J},setClear:function(J){j!==J&&(j=J,re&&(J=1-J),i.clearDepth(J))},reset:function(){F=!1,_e=null,P=null,j=null,re=!1}}}function s(){let F=!1,re=null,_e=null,P=null,j=null,J=null,ee=null,W=null,ve=null;return{setTest:function(be){F||(be?$(i.STENCIL_TEST):me(i.STENCIL_TEST))},setMask:function(be){re!==be&&!F&&(i.stencilMask(be),re=be)},setFunc:function(be,de,Ze){(_e!==be||P!==de||j!==Ze)&&(i.stencilFunc(be,de,Ze),_e=be,P=de,j=Ze)},setOp:function(be,de,Ze){(J!==be||ee!==de||W!==Ze)&&(i.stencilOp(be,de,Ze),J=be,ee=de,W=Ze)},setLocked:function(be){F=be},setClear:function(be){ve!==be&&(i.clearStencil(be),ve=be)},reset:function(){F=!1,re=null,_e=null,P=null,j=null,J=null,ee=null,W=null,ve=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,u={},d={},h={},f=new WeakMap,p=[],y=null,m=!1,g=null,v=null,A=null,M=null,E=null,_=null,x=null,S=new rt(0,0,0),D=0,T=!1,R=null,I=null,L=null,N=null,B=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,Z=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(V)[1]),G=Z>=1):V.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),G=Z>=2);let ne=null,te={},ue=i.getParameter(i.SCISSOR_BOX),De=i.getParameter(i.VIEWPORT),X=new Rt().fromArray(ue),xe=new Rt().fromArray(De);function pe(F,re,_e,P){let j=new Uint8Array(4),J=i.createTexture();i.bindTexture(F,J),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ee=0;ee<_e;ee++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(re,0,i.RGBA,1,1,P,0,i.RGBA,i.UNSIGNED_BYTE,j):i.texImage2D(re+ee,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,j);return J}let Ge={};Ge[i.TEXTURE_2D]=pe(i.TEXTURE_2D,i.TEXTURE_2D,1),Ge[i.TEXTURE_CUBE_MAP]=pe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ge[i.TEXTURE_2D_ARRAY]=pe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ge[i.TEXTURE_3D]=pe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),$(i.DEPTH_TEST),a.setFunc(Pr),Ie(!1),Je(Yu),$(i.CULL_FACE),fe(Ks);function $(F){u[F]!==!0&&(i.enable(F),u[F]=!0)}function me(F){u[F]!==!1&&(i.disable(F),u[F]=!1)}function je(F,re){return F===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===re&&h[i.READ_FRAMEBUFFER]===re?!1:(i.bindFramebuffer(i.FRAMEBUFFER,re),h[i.DRAW_FRAMEBUFFER]=re,h[i.READ_FRAMEBUFFER]=re,!0):h[F]===re?!1:(i.bindFramebuffer(F,re),h[F]=re,!0)}function we(F){return F===i.FRAMEBUFFER&&(F=i.DRAW_FRAMEBUFFER),h[F]||null}function Ye(F,re){let _e=p,P=!1;if(F){_e=f.get(re),_e===void 0&&(_e=[],f.set(re,_e));let j=F.textures;if(_e.length!==j.length||_e[0]!==i.COLOR_ATTACHMENT0){for(let J=0,ee=j.length;J<ee;J++)_e[J]=i.COLOR_ATTACHMENT0+J;_e.length=j.length,P=!0}}else _e[0]!==i.BACK&&(_e[0]=i.BACK,P=!0);P&&i.drawBuffers(_e)}function Pe(F){return y!==F?(i.useProgram(F),y=F,!0):!1}let se={[Qs]:i.FUNC_ADD,[rf]:i.FUNC_SUBTRACT,[af]:i.FUNC_REVERSE_SUBTRACT};se[of]=i.MIN,se[lf]=i.MAX;let Te={[cf]:i.ZERO,[uf]:i.ONE,[hf]:i.SRC_COLOR,[$u]:i.SRC_ALPHA,[xf]:i.SRC_ALPHA_SATURATE,[mf]:i.DST_COLOR,[ff]:i.DST_ALPHA,[df]:i.ONE_MINUS_SRC_COLOR,[Ku]:i.ONE_MINUS_SRC_ALPHA,[gf]:i.ONE_MINUS_DST_COLOR,[pf]:i.ONE_MINUS_DST_ALPHA,[yf]:i.CONSTANT_COLOR,[vf]:i.ONE_MINUS_CONSTANT_COLOR,[Sf]:i.CONSTANT_ALPHA,[_f]:i.ONE_MINUS_CONSTANT_ALPHA};function fe(F,re,_e,P,j,J,ee,W,ve,be){if(F===Ks){m===!0&&(me(i.BLEND),m=!1);return}if(m===!1&&($(i.BLEND),m=!0),F!==sf){if(F!==g||be!==T){if((v!==Qs||E!==Qs)&&(i.blendEquation(i.FUNC_ADD),v=Qs,E=Qs),be)switch(F){case Xr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case js:i.blendFunc(i.ONE,i.ONE);break;case Zu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ju:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ct("WebGLState: Invalid blending: ",F);break}else switch(F){case Xr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case js:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Zu:ct("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ju:ct("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ct("WebGLState: Invalid blending: ",F);break}A=null,M=null,_=null,x=null,S.set(0,0,0),D=0,g=F,T=be}return}j=j||re,J=J||_e,ee=ee||P,(re!==v||j!==E)&&(i.blendEquationSeparate(se[re],se[j]),v=re,E=j),(_e!==A||P!==M||J!==_||ee!==x)&&(i.blendFuncSeparate(Te[_e],Te[P],Te[J],Te[ee]),A=_e,M=P,_=J,x=ee),(W.equals(S)===!1||ve!==D)&&(i.blendColor(W.r,W.g,W.b,ve),S.copy(W),D=ve),g=F,T=!1}function Ne(F,re){F.side===Gt?me(i.CULL_FACE):$(i.CULL_FACE);let _e=F.side===Rn;re&&(_e=!_e),Ie(_e),F.blending===Xr&&F.transparent===!1?fe(Ks):fe(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let P=F.stencilWrite;o.setTest(P),P&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ht(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?$(i.SAMPLE_ALPHA_TO_COVERAGE):me(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ie(F){R!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),R=F)}function Je(F){F!==ef?($(i.CULL_FACE),F!==I&&(F===Yu?i.cullFace(i.BACK):F===tf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):me(i.CULL_FACE),I=F}function Ve(F){F!==L&&(G&&i.lineWidth(F),L=F)}function ht(F,re,_e){F?($(i.POLYGON_OFFSET_FILL),(N!==re||B!==_e)&&(N=re,B=_e,a.getReversed()&&(re=-re,_e=-_e),i.polygonOffset(re,_e))):me(i.POLYGON_OFFSET_FILL)}function at(F){F?$(i.SCISSOR_TEST):me(i.SCISSOR_TEST)}function mt(F){F===void 0&&(F=i.TEXTURE0+Y-1),ne!==F&&(i.activeTexture(F),ne=F)}function H(F,re,_e){_e===void 0&&(ne===null?_e=i.TEXTURE0+Y-1:_e=ne);let P=te[_e];P===void 0&&(P={type:void 0,texture:void 0},te[_e]=P),(P.type!==F||P.texture!==re)&&(ne!==_e&&(i.activeTexture(_e),ne=_e),i.bindTexture(F,re||Ge[F]),P.type=F,P.texture=re)}function ce(){let F=te[ne];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function ge(){try{i.compressedTexImage2D(...arguments)}catch(F){ct("WebGLState:",F)}}function z(){try{i.compressedTexImage3D(...arguments)}catch(F){ct("WebGLState:",F)}}function U(){try{i.texSubImage2D(...arguments)}catch(F){ct("WebGLState:",F)}}function Ae(){try{i.texSubImage3D(...arguments)}catch(F){ct("WebGLState:",F)}}function Me(){try{i.compressedTexSubImage2D(...arguments)}catch(F){ct("WebGLState:",F)}}function Re(){try{i.compressedTexSubImage3D(...arguments)}catch(F){ct("WebGLState:",F)}}function C(){try{i.texStorage2D(...arguments)}catch(F){ct("WebGLState:",F)}}function b(){try{i.texStorage3D(...arguments)}catch(F){ct("WebGLState:",F)}}function q(){try{i.texImage2D(...arguments)}catch(F){ct("WebGLState:",F)}}function he(){try{i.texImage3D(...arguments)}catch(F){ct("WebGLState:",F)}}function le(F){return d[F]!==void 0?d[F]:i.getParameter(F)}function ye(F,re){d[F]!==re&&(i.pixelStorei(F,re),d[F]=re)}function Ce(F){X.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),X.copy(F))}function ae(F){xe.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),xe.copy(F))}function oe(F,re){let _e=c.get(re);_e===void 0&&(_e=new WeakMap,c.set(re,_e));let P=_e.get(F);P===void 0&&(P=i.getUniformBlockIndex(re,F.name),i.uniformBlockBinding(re,P,P),_e.set(F,P))}function Le(F,re,_e){let j=c.get(re).get(F);l[j]!==_e&&(i.bindBufferBase(i.UNIFORM_BUFFER,j,_e),l[j]=_e)}function He(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},ne=null,te={},h={},l={},f=new WeakMap,p=[],y=null,m=!1,g=null,v=null,A=null,M=null,E=null,_=null,x=null,S=new rt(0,0,0),D=0,T=!1,R=null,I=null,L=null,N=null,B=null,X.set(0,0,i.canvas.width,i.canvas.height),xe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:$,disable:me,bindFramebuffer:je,getBoundFramebuffer:we,drawBuffers:Ye,useProgram:Pe,setBlending:fe,setMaterial:Ne,setFlipSided:Ie,setCullFace:Je,setLineWidth:Ve,setPolygonOffset:ht,setScissorTest:at,activeTexture:mt,bindTexture:H,unbindTexture:ce,compressedTexImage2D:ge,compressedTexImage3D:z,texImage2D:q,texImage3D:he,pixelStorei:ye,getParameter:le,updateUBOMapping:oe,uniformBlockBinding:Le,texStorage2D:C,texStorage3D:b,texSubImage2D:U,texSubImage3D:Ae,compressedTexSubImage2D:Me,compressedTexSubImage3D:Re,scissor:Ce,viewport:ae,reset:He}}function Kv(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ee,u=new WeakMap,d=new Set,h,f=new WeakMap,p=new Set,y=new FinalizationRegistry(C=>p.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,b){return m?new OffscreenCanvas(C,b):Ir("canvas")}function v(C,b,q){let he=1,le=Re(C);if((le.width>q||le.height>q)&&(he=q/Math.max(le.width,le.height)),he<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ye=Math.floor(he*le.width),Ce=Math.floor(he*le.height);h===void 0&&(h=g(ye,Ce));let ae=b?g(ye,Ce):h;return ae.width=ye,ae.height=Ce,ae.getContext("2d").drawImage(C,0,0,ye,Ce),ut("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+ye+"x"+Ce+")."),ae}else return"data"in C&&ut("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),C;return C}function A(C){return C.type===Pn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function M(C){i.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(C,b,q,he,le,ye=!1){if(C!==null){if(i[C]!==void 0)return i[C];ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Ce;he&&(Ce=e.get("EXT_texture_norm16"),Ce||ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ae=b;if(b===i.RED&&(q===i.FLOAT&&(ae=i.R32F),q===i.HALF_FLOAT&&(ae=i.R16F),q===i.UNSIGNED_BYTE&&(ae=i.R8),q===i.UNSIGNED_SHORT&&Ce&&(ae=Ce.R16_EXT),q===i.SHORT&&Ce&&(ae=Ce.R16_SNORM_EXT)),b===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(ae=i.R8UI),q===i.UNSIGNED_SHORT&&(ae=i.R16UI),q===i.UNSIGNED_INT&&(ae=i.R32UI),q===i.BYTE&&(ae=i.R8I),q===i.SHORT&&(ae=i.R16I),q===i.INT&&(ae=i.R32I)),b===i.RG&&(q===i.FLOAT&&(ae=i.RG32F),q===i.HALF_FLOAT&&(ae=i.RG16F),q===i.UNSIGNED_BYTE&&(ae=i.RG8),q===i.UNSIGNED_SHORT&&Ce&&(ae=Ce.RG16_EXT),q===i.SHORT&&Ce&&(ae=Ce.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(ae=i.RG8UI),q===i.UNSIGNED_SHORT&&(ae=i.RG16UI),q===i.UNSIGNED_INT&&(ae=i.RG32UI),q===i.BYTE&&(ae=i.RG8I),q===i.SHORT&&(ae=i.RG16I),q===i.INT&&(ae=i.RG32I)),b===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(ae=i.RGB8UI),q===i.UNSIGNED_SHORT&&(ae=i.RGB16UI),q===i.UNSIGNED_INT&&(ae=i.RGB32UI),q===i.BYTE&&(ae=i.RGB8I),q===i.SHORT&&(ae=i.RGB16I),q===i.INT&&(ae=i.RGB32I)),b===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(ae=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(ae=i.RGBA16UI),q===i.UNSIGNED_INT&&(ae=i.RGBA32UI),q===i.BYTE&&(ae=i.RGBA8I),q===i.SHORT&&(ae=i.RGBA16I),q===i.INT&&(ae=i.RGBA32I)),b===i.RGB&&(q===i.UNSIGNED_SHORT&&Ce&&(ae=Ce.RGB16_EXT),q===i.SHORT&&Ce&&(ae=Ce.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(ae=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(ae=i.R11F_G11F_B10F)),b===i.RGBA){let oe=ye?ba:At.getTransfer(le);q===i.FLOAT&&(ae=i.RGBA32F),q===i.HALF_FLOAT&&(ae=i.RGBA16F),q===i.UNSIGNED_BYTE&&(ae=oe===Ct?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&Ce&&(ae=Ce.RGBA16_EXT),q===i.SHORT&&Ce&&(ae=Ce.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(ae=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(ae=i.RGB5_A1)}return(ae===i.R16F||ae===i.R32F||ae===i.RG16F||ae===i.RG32F||ae===i.RGBA16F||ae===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function x(C,b){let q;return C?b===null||b===yi||b===tr?q=i.DEPTH24_STENCIL8:b===Pn?q=i.DEPTH32F_STENCIL8:b===Yr&&(q=i.DEPTH24_STENCIL8,ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===yi||b===tr?q=i.DEPTH_COMPONENT24:b===Pn?q=i.DEPTH_COMPONENT32F:b===Yr&&(q=i.DEPTH_COMPONENT16),q}function S(C,b){return A(C)===!0||C.isFramebufferTexture&&C.minFilter!==Vt&&C.minFilter!==cn?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function D(C){let b=new WeakRef(C);n.get(C).__ref=b,p.add(b),y.register(C,b,b)}function T(C){let b=n.get(C).__ref;b!==void 0&&(p.delete(b),y.unregister(b))}function R(C){L(C.target)}function I(C){N(C.target)}function L(C){C.removeEventListener("dispose",R),T(C),Y(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&d.delete(C)}function N(C){C.removeEventListener("dispose",I),T(C),Z(C)}function B(){for(let C of p){let b=C.deref();b!==void 0&&(b.isRenderTarget===!0?N(b):L(b))}p.clear(),d.clear()}function Y(C){let b=n.get(C);if(b.__webglInit===void 0)return;let q=C.source,he=f.get(q);if(he){let le=he[b.__cacheKey];le.usedTimes--,le.usedTimes===0&&G(C),Object.keys(he).length===0&&f.delete(q)}n.remove(C)}function G(C){let b=n.get(C);i.deleteTexture(b.__webglTexture);let q=C.source,he=f.get(q);delete he[b.__cacheKey],a.memory.textures--}function Z(C){let b=n.get(C);b.__depthDisposeCallback&&b.__depthDisposeCallback();let q=C.depthTexture;if(q&&q.renderTarget===C&&L(q),C.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(b.__webglFramebuffer[le]))for(let ye=0;ye<b.__webglFramebuffer[le].length;ye++)i.deleteFramebuffer(b.__webglFramebuffer[le][ye]);else i.deleteFramebuffer(b.__webglFramebuffer[le]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[le])}else{if(Array.isArray(b.__webglFramebuffer))for(let le=0;le<b.__webglFramebuffer.length;le++)i.deleteFramebuffer(b.__webglFramebuffer[le]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let le=0;le<b.__webglColorRenderbuffer.length;le++)b.__webglColorRenderbuffer[le]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[le]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let he=C.textures;for(let le=0,ye=he.length;le<ye;le++){let Ce=n.get(he[le]);Ce.__webglTexture&&(i.deleteTexture(Ce.__webglTexture),a.memory.textures--),n.remove(he[le])}n.remove(C)}let V=0;function ne(){V=0}function te(){return V}function ue(C){V=C}function De(){let C=V;return C>=s.maxTextures&&ut("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,C}function X(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.mipmapsAutoUpdate),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function xe(C,b){let q=n.get(C);if(C.isVideoTexture&&Ae(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&q.__version!==C.version){let he=C.image;if(he===null)ut("WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)ut("WebGLRenderer: Texture marked for update but image is incomplete");else{fe(q,C,b);return}}else C.isExternalTexture&&(q.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+b)}function pe(C,b){let q=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){fe(q,C,b);return}else C.isExternalTexture&&(q.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+b)}function Ge(C,b){let q=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){fe(q,C,b);return}t.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+b)}function $(C,b){let q=n.get(C);if(C.version>0&&q.__version!==C.version){Ne(q,C,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+b)}let me={[es]:i.REPEAT,[Ri]:i.CLAMP_TO_EDGE,[Ml]:i.MIRRORED_REPEAT},je={[Vt]:i.NEAREST,[Zl]:i.NEAREST_MIPMAP_NEAREST,[rh]:i.NEAREST_MIPMAP_LINEAR,[cn]:i.LINEAR,[Af]:i.LINEAR_MIPMAP_NEAREST,[er]:i.LINEAR_MIPMAP_LINEAR},we={[Cf]:i.NEVER,[ph]:i.ALWAYS,[Rf]:i.LESS,[dh]:i.LEQUAL,[Pf]:i.EQUAL,[fh]:i.GEQUAL,[Df]:i.GREATER,[If]:i.NOTEQUAL};function Ye(C,b){let q=b.magFilter,he=b.minFilter;if(b.type===Pn&&b.format!==Di&&b.format!==Ui&&e.has("OES_texture_float_linear")===!1&&((q!==Vt||he!==Vt&&he!==Zl)&&si("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=Vt,he=he!==Vt&&he!==cn&&b.mipmaps.length>0?Zl:Vt),i.texParameteri(C,i.TEXTURE_WRAP_S,me[b.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,me[b.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,me[b.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,je[q]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,je[he]),b.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,we[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Vt||b.minFilter!==rh&&b.minFilter!==er||b.type===Pn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let le=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,le.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Pe(C,b){let q=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",R),D(b));let he=b.source,le=f.get(he);le===void 0&&(le={},f.set(he,le));let ye=X(b);if(ye!==C.__cacheKey){le[ye]===void 0&&(le[ye]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,q=!0),le[ye].usedTimes++;let Ce=le[C.__cacheKey];Ce!==void 0&&(le[C.__cacheKey].usedTimes--,Ce.usedTimes===0&&G(b)),C.__cacheKey=ye,C.__webglTexture=le[ye].texture}return q}function se(C,b,q){return Math.floor(Math.floor(C/q)/b)}function Te(C,b,q,he){let ye=C.updateRanges;if(ye.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,q,he,b.data);else{ye.sort((He,F)=>He.start-F.start);let Ce=0;for(let He=1;He<ye.length;He++){let F=ye[Ce],re=ye[He],_e=F.start+F.count,P=se(re.start,b.width,4),j=se(F.start,b.width,4);re.start<=_e+1&&P===j&&se(re.start+re.count-1,b.width,4)===P?F.count=Math.max(F.count,re.start+re.count-F.start):(++Ce,ye[Ce]=re)}ye.length=Ce+1;let ae=t.getParameter(i.UNPACK_ROW_LENGTH),oe=t.getParameter(i.UNPACK_SKIP_PIXELS),Le=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let He=0,F=ye.length;He<F;He++){let re=ye[He],_e=Math.floor(re.start/4),P=Math.ceil(re.count/4),j=_e%b.width,J=Math.floor(_e/b.width),ee=P,W=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,j),t.pixelStorei(i.UNPACK_SKIP_ROWS,J),t.texSubImage2D(i.TEXTURE_2D,0,j,J,ee,W,q,he,b.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ae),t.pixelStorei(i.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Le)}}function fe(C,b,q){let he=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(he=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(he=i.TEXTURE_3D);let le=Pe(C,b),ye=b.source;t.bindTexture(he,C.__webglTexture,i.TEXTURE0+q);let Ce=n.get(ye);if(ye.version!==Ce.__version||le===!0){if(t.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let W=At.getPrimaries(At.workingColorSpace),ve=b.colorSpace===os?null:At.getPrimaries(b.colorSpace),be=b.colorSpace===os||W===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let oe=v(b.image,!1,s.maxTextureSize);oe=Me(b,oe);let Le=r.convert(b.format,b.colorSpace),He=r.convert(b.type),F=_(b.internalFormat,Le,He,b.normalized,b.colorSpace,b.isVideoTexture);Ye(he,b);let re,_e=b.mipmaps,P=b.isVideoTexture!==!0,j=Ce.__version===void 0||le===!0,J=ye.dataReady,ee=S(b,oe);if(b.isDepthTexture)F=x(b.format===Ui,b.type),j&&(P?t.texStorage2D(i.TEXTURE_2D,1,F,oe.width,oe.height):t.texImage2D(i.TEXTURE_2D,0,F,oe.width,oe.height,0,Le,He,null));else if(b.isDataTexture)if(_e.length>0){P&&j&&t.texStorage2D(i.TEXTURE_2D,ee,F,_e[0].width,_e[0].height);for(let W=0,ve=_e.length;W<ve;W++)re=_e[W],P?J&&t.texSubImage2D(i.TEXTURE_2D,W,0,0,re.width,re.height,Le,He,re.data):t.texImage2D(i.TEXTURE_2D,W,F,re.width,re.height,0,Le,He,re.data);b.generateMipmaps=!1}else P?(j&&t.texStorage2D(i.TEXTURE_2D,ee,F,oe.width,oe.height),J&&Te(b,oe,Le,He)):t.texImage2D(i.TEXTURE_2D,0,F,oe.width,oe.height,0,Le,He,oe.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){P&&j&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ee,F,_e[0].width,_e[0].height,oe.depth);for(let W=0,ve=_e.length;W<ve;W++)if(re=_e[W],b.format!==vi)if(Le!==null)if(P){if(J)if(b.layerUpdates.size>0){let be=bh(re.width,re.height,b.format,b.type);for(let de of b.layerUpdates){let Ze=re.data.subarray(de*be/re.data.BYTES_PER_ELEMENT,(de+1)*be/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,de,re.width,re.height,1,Le,Ze)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,re.width,re.height,oe.depth,Le,re.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,W,F,re.width,re.height,oe.depth,0,re.data,0,0);else ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else P?J&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,re.width,re.height,oe.depth,Le,He,re.data):t.texImage3D(i.TEXTURE_2D_ARRAY,W,F,re.width,re.height,oe.depth,0,Le,He,re.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{P&&j&&t.texStorage2D(i.TEXTURE_2D,ee,F,_e[0].width,_e[0].height);for(let W=0,ve=_e.length;W<ve;W++)re=_e[W],b.format!==vi?Le!==null?P?J&&t.compressedTexSubImage2D(i.TEXTURE_2D,W,0,0,re.width,re.height,Le,re.data):t.compressedTexImage2D(i.TEXTURE_2D,W,F,re.width,re.height,0,re.data):ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):P?J&&t.texSubImage2D(i.TEXTURE_2D,W,0,0,re.width,re.height,Le,He,re.data):t.texImage2D(i.TEXTURE_2D,W,F,re.width,re.height,0,Le,He,re.data)}else if(b.isDataArrayTexture)if(P){if(j&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ee,F,oe.width,oe.height,oe.depth),J)if(b.layerUpdates.size>0){let W=bh(oe.width,oe.height,b.format,b.type);for(let ve of b.layerUpdates){let be=oe.data.subarray(ve*W/oe.data.BYTES_PER_ELEMENT,(ve+1)*W/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ve,oe.width,oe.height,1,Le,He,be)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,Le,He,oe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,F,oe.width,oe.height,oe.depth,0,Le,He,oe.data);else if(b.isData3DTexture)P?(j&&t.texStorage3D(i.TEXTURE_3D,ee,F,oe.width,oe.height,oe.depth),J&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,Le,He,oe.data)):t.texImage3D(i.TEXTURE_3D,0,F,oe.width,oe.height,oe.depth,0,Le,He,oe.data);else if(b.isFramebufferTexture){if(j)if(P)t.texStorage2D(i.TEXTURE_2D,ee,F,oe.width,oe.height);else{let W=oe.width,ve=oe.height;for(let be=0;be<ee;be++)t.texImage2D(i.TEXTURE_2D,be,F,W,ve,0,Le,He,null),W>>=1,ve>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let W=i.canvas;if(W.getAttribute("content")!=="drawable"&&W.setAttribute("content","drawable"),oe.hasAttribute("drawable")||oe.setAttribute("drawable",""),oe.parentNode!==W){W.appendChild(oe),d.add(b),W.onpaint=Ze=>{let ot=Ze.changedElements;for(let gt of d)ot.includes(gt.image)&&(gt.needsUpdate=!0)},W.requestPaint();return}let ve;try{ve=W.getElementImageDefaultSize(oe)}catch(Ze){if(Ze.name!=="InvalidStateError")throw Ze;W.requestPaint();return}let be=Math.ceil(ve.width),de=Math.ceil(ve.height);if(be===0||de===0)return;(j||C.__width!==be||C.__height!==de)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,be,de,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=be,C.__height=de),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,oe,{width:be,height:de}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(_e.length>0){if(P&&j){let W=Re(_e[0]);t.texStorage2D(i.TEXTURE_2D,ee,F,W.width,W.height)}for(let W=0,ve=_e.length;W<ve;W++)re=_e[W],P?J&&t.texSubImage2D(i.TEXTURE_2D,W,0,0,Le,He,re):t.texImage2D(i.TEXTURE_2D,W,F,Le,He,re);b.generateMipmaps=!1}else if(P){if(j){let W=Re(oe);t.texStorage2D(i.TEXTURE_2D,ee,F,W.width,W.height)}J&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Le,He,oe)}else t.texImage2D(i.TEXTURE_2D,0,F,Le,He,oe);A(b)&&b.mipmapsAutoUpdate===!0&&M(he),Ce.__version=ye.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function Ne(C,b,q){if(b.image.length!==6)return;let he=Pe(C,b),le=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+q);let ye=n.get(le);if(le.version!==ye.__version||he===!0){t.activeTexture(i.TEXTURE0+q);let Ce=At.getPrimaries(At.workingColorSpace),ae=b.colorSpace===os?null:At.getPrimaries(b.colorSpace),oe=b.colorSpace===os||Ce===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let Le=b.isCompressedTexture||b.image[0].isCompressedTexture,He=b.image[0]&&b.image[0].isDataTexture,F=[];for(let de=0;de<6;de++)!Le&&!He?F[de]=v(b.image[de],!0,s.maxCubemapSize):F[de]=He?b.image[de].image:b.image[de],F[de]=Me(b,F[de]);let re=F[0],_e=r.convert(b.format,b.colorSpace),P=r.convert(b.type),j=_(b.internalFormat,_e,P,b.normalized,b.colorSpace),J=b.isVideoTexture!==!0,ee=ye.__version===void 0||he===!0,W=le.dataReady,ve=S(b,re);Ye(i.TEXTURE_CUBE_MAP,b);let be;if(b.isDepthTexture){if(j=x(b.format===Ui,b.type),ee)if(J)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,j,re.width,re.height);else for(let de=0;de<6;de++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,j,re.width,re.height,0,_e,P,null)}else if(Le){J&&ee&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ve,j,re.width,re.height);for(let de=0;de<6;de++){be=F[de].mipmaps;for(let Ze=0;Ze<be.length;Ze++){let ot=be[Ze];b.format!==vi?_e!==null?J?W&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ze,0,0,ot.width,ot.height,_e,ot.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ze,j,ot.width,ot.height,0,ot.data):ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):J?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ze,0,0,ot.width,ot.height,_e,P,ot.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ze,j,ot.width,ot.height,0,_e,P,ot.data)}}}else{if(be=b.mipmaps,J&&ee){be.length>0&&ve++;let de=Re(F[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ve,j,de.width,de.height)}for(let de=0;de<6;de++)if(He){J?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,F[de].width,F[de].height,_e,P,F[de].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,j,F[de].width,F[de].height,0,_e,P,F[de].data);for(let Ze=0;Ze<be.length;Ze++){let gt=be[Ze].image[de].image;J?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ze+1,0,0,gt.width,gt.height,_e,P,gt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ze+1,j,gt.width,gt.height,0,_e,P,gt.data)}}else{J?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,_e,P,F[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,j,_e,P,F[de]);for(let Ze=0;Ze<be.length;Ze++){let ot=be[Ze];J?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ze+1,0,0,_e,P,ot.image[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ze+1,j,_e,P,ot.image[de])}}}A(b)&&b.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),ye.__version=le.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function Ie(C,b,q,he,le,ye){let Ce=r.convert(q.format,q.colorSpace),ae=r.convert(q.type),oe=_(q.internalFormat,Ce,ae,q.normalized,q.colorSpace),Le=n.get(b),He=n.get(q);if(He.__renderTarget=b,!Le.__hasExternalTextures){let F=Math.max(1,b.width>>ye),re=Math.max(1,b.height>>ye);le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?t.texImage3D(le,ye,oe,F,re,b.depth,0,Ce,ae,null):t.texImage2D(le,ye,oe,F,re,0,Ce,ae,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),U(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,le,He.__webglTexture,0,z(b)):(le===i.TEXTURE_2D||le>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,he,le,He.__webglTexture,ye),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Je(C,b,q){if(i.bindRenderbuffer(i.RENDERBUFFER,C),b.depthBuffer){let he=b.depthTexture,le=he&&he.isDepthTexture?he.type:null,ye=x(b.stencilBuffer,le),Ce=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;U(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,z(b),ye,b.width,b.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,z(b),ye,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ye,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ce,i.RENDERBUFFER,C)}else{let he=b.textures;for(let le=0;le<he.length;le++){let ye=he[le],Ce=r.convert(ye.format,ye.colorSpace),ae=r.convert(ye.type),oe=_(ye.internalFormat,Ce,ae,ye.normalized,ye.colorSpace);U(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,z(b),oe,b.width,b.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,z(b),oe,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,oe,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ve(C,b,q){let he=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let le=n.get(b.depthTexture);le.__renderTarget=b;let ye=he?b.depthTexture.image[0]:b.depthTexture.image;(!le.__webglTexture||ye.width!==b.width||ye.height!==b.height)&&(ye.width=b.width,ye.height=b.height,b.depthTexture.needsUpdate=!0),he?$(b.depthTexture,0):xe(b.depthTexture,0);let Ce=le.__webglTexture,ae=z(b),oe=he?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,Le=b.depthTexture.format===Ui?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Di)U(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Le,oe,Ce,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,Le,oe,Ce,0);else if(b.depthTexture.format===Ui)U(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Le,oe,Ce,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,Le,oe,Ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ht(C){let b=n.get(C),q=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let he=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),he){let le=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,he.removeEventListener("dispose",le)};he.addEventListener("dispose",le),b.__depthDisposeCallback=le}b.__boundDepthTexture=he}if(C.depthTexture&&!b.__autoAllocateDepthBuffer)if(q)for(let he=0;he<6;he++)Ve(b.__webglFramebuffer[he],C,he);else C.texture.mipmaps.length>0?Ve(b.__webglFramebuffer[0],C,0):Ve(b.__webglFramebuffer,C,0);else if(q){b.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[he]),b.__webglDepthbuffer[he]===void 0)b.__webglDepthbuffer[he]=i.createRenderbuffer(),Je(b.__webglDepthbuffer[he],C,!1);else{let le=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=b.__webglDepthbuffer[he];i.bindRenderbuffer(i.RENDERBUFFER,ye),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,ye)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Je(b.__webglDepthbuffer,C,!1);else{let le=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ye),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,ye)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function at(C,b,q){let he=n.get(C);b!==void 0&&Ie(he.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&ht(C)}function mt(C){let b=C.texture,q=n.get(C),he=n.get(b);C.addEventListener("dispose",I),D(C);let le=C.textures,ye=C.isWebGLCubeRenderTarget===!0,Ce=le.length>1;if(Ce||(he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture()),he.__version=b.version,a.memory.textures++),ye){q.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(b.mipmaps.length>0){q.__webglFramebuffer[ae]=[];for(let oe=0;oe<b.mipmaps.length;oe++)q.__webglFramebuffer[ae][oe]=i.createFramebuffer()}else q.__webglFramebuffer[ae]=i.createFramebuffer()}else{if(b.mipmaps.length>0){q.__webglFramebuffer=[];for(let ae=0;ae<b.mipmaps.length;ae++)q.__webglFramebuffer[ae]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(Ce)for(let ae=0,oe=le.length;ae<oe;ae++){let Le=n.get(le[ae]);Le.__webglTexture===void 0&&(Le.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&U(C)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ae=0;ae<le.length;ae++){let oe=le[ae];q.__webglColorRenderbuffer[ae]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[ae]);let Le=r.convert(oe.format,oe.colorSpace),He=r.convert(oe.type),F=_(oe.internalFormat,Le,He,oe.normalized,oe.colorSpace,C.isXRRenderTarget===!0),re=z(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,re,F,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,q.__webglColorRenderbuffer[ae])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),Je(q.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ye){t.bindTexture(i.TEXTURE_CUBE_MAP,he.__webglTexture),Ye(i.TEXTURE_CUBE_MAP,b);for(let ae=0;ae<6;ae++)if(b.mipmaps.length>0)for(let oe=0;oe<b.mipmaps.length;oe++)Ie(q.__webglFramebuffer[ae][oe],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,oe);else Ie(q.__webglFramebuffer[ae],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);A(b)?M(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(Ce){for(let ae=0,oe=le.length;ae<oe;ae++){let Le=le[ae],He=n.get(Le),F=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(F=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(F,He.__webglTexture),Ye(F,Le),Ie(q.__webglFramebuffer,C,Le,i.COLOR_ATTACHMENT0+ae,F,0),A(Le)&&M(F)}t.unbindTexture()}else{let ae=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ae=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,he.__webglTexture),Ye(ae,b),b.mipmaps.length>0)for(let oe=0;oe<b.mipmaps.length;oe++)Ie(q.__webglFramebuffer[oe],C,b,i.COLOR_ATTACHMENT0,ae,oe);else Ie(q.__webglFramebuffer,C,b,i.COLOR_ATTACHMENT0,ae,0);A(b)?M(ae):b.mipmaps.length>0&&i.texParameteri(ae,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&ht(C)}function H(C){let b=C.textures;for(let q=0,he=b.length;q<he;q++){let le=b[q];if(A(le)&&le.mipmapsAutoUpdate===!0){let ye=E(C),Ce=n.get(le).__webglTexture;t.bindTexture(ye,Ce),M(ye),t.unbindTexture()}}}let ce=[];function ge(C){if(C.samples>0){if(U(C)===!1){let b=C.textures,q=C.width,he=C.height,le=i.COLOR_BUFFER_BIT,ye=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=n.get(C),ae=b.length>1;if(ae)for(let Le=0;Le<b.length;Le++)t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Le=0;Le<b.length;Le++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(le|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(le|=i.STENCIL_BUFFER_BIT)),ae){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Le]);let He=n.get(b[Le]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,He,0)}i.blitFramebuffer(0,0,q,he,0,0,q,he,le,i.NEAREST),l===!0&&(ce.length=0,ce.push(i.COLOR_ATTACHMENT0+Le),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&ce.push(ye),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ce))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ae)for(let Le=0;Le<b.length;Le++){t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Le]);let He=n.get(b[Le]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,He,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let b=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function z(C){return Math.min(s.maxSamples,C.samples)}function U(C){let b=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ae(C){let b=a.render.frame;u.get(C)!==b&&(u.set(C,b),C.update())}function Me(C,b){let q=C.colorSpace,he=C.format,le=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||q!==Ma&&q!==os&&(At.getTransfer(q)===Ct?(he!==vi||le!==On)&&ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ct("WebGLTextures: Unsupported texture color space:",q)),b}function Re(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=De,this.resetTextureUnits=ne,this.getTextureUnits=te,this.setTextureUnits=ue,this.setTexture2D=xe,this.setTexture2DArray=pe,this.setTexture3D=Ge,this.setTextureCube=$,this.rebindTextures=at,this.setupRenderTarget=mt,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=ht,this.setupFrameBufferTexture=Ie,this.useMultisampledRTT=U,this.dispose=B}function jv(i,e){function t(n,s=os){let r,a=At.getTransfer(s);if(n===On)return i.UNSIGNED_BYTE;if(n===$l)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Kl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===lh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ch)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ah)return i.BYTE;if(n===oh)return i.SHORT;if(n===Yr)return i.UNSIGNED_SHORT;if(n===Jl)return i.INT;if(n===yi)return i.UNSIGNED_INT;if(n===Pn)return i.FLOAT;if(n===$n)return i.HALF_FLOAT;if(n===uh)return i.ALPHA;if(n===hh)return i.RGB;if(n===vi)return i.RGBA;if(n===Di)return i.DEPTH_COMPONENT;if(n===Ui)return i.DEPTH_STENCIL;if(n===jl)return i.RED;if(n===Ql)return i.RED_INTEGER;if(n===Rs)return i.RG;if(n===ec)return i.RG_INTEGER;if(n===tc)return i.RGBA_INTEGER;if(n===$a||n===Ka||n===ja||n===Qa)if(a===Ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===$a)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===$a)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ka)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ja)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Qa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===nc||n===ic||n===sc||n===rc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===nc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ic)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===sc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===rc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ac||n===oc||n===lc||n===cc||n===uc||n===eo||n===hc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ac||n===oc)return a===Ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===lc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===cc)return r.COMPRESSED_R11_EAC;if(n===uc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===eo)return r.COMPRESSED_RG11_EAC;if(n===hc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===dc||n===fc||n===pc||n===mc||n===gc||n===xc||n===yc||n===vc||n===Sc||n===_c||n===Mc||n===bc||n===Ac||n===Ec)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===dc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===pc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===mc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===gc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===xc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===yc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===vc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Sc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_c)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Mc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ac)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ec)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wc||n===Tc||n===Cc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===wc)return a===Ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Tc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Cc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Rc||n===Pc||n===to||n===Dc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Rc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Pc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===to)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Dc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===tr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Qv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,eS=`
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

}`,Oh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ia(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new en({vertexShader:Qv,fragmentShader:eS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new It(new zt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},kh=class extends Ii{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,p=null,y=typeof XRWebGLBinding<"u",m=new Oh,g={},v=t.getContextAttributes(),A=null,M=null,E=[],_=[],x=new Ee,S=null,D=null,T=new ln;T.viewport=new Rt;let R=new ln;R.viewport=new Rt;let I=[T,R],L=new Xl,N=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let xe=E[X];return xe===void 0&&(xe=new Ur,E[X]=xe),xe.getTargetRaySpace()},this.getControllerGrip=function(X){let xe=E[X];return xe===void 0&&(xe=new Ur,E[X]=xe),xe.getGripSpace()},this.getHand=function(X){let xe=E[X];return xe===void 0&&(xe=new Ur,E[X]=xe),xe.getHandSpace()};function Y(X){let xe=_.indexOf(X.inputSource);if(xe===-1)return;let pe=E[xe];pe!==void 0&&(pe.update(X.inputSource,X.frame,c||a),pe.dispatchEvent({type:X.type,data:X.inputSource}))}function G(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",Z);for(let X=0;X<E.length;X++){let xe=_[X];xe!==null&&(_[X]=null,E[X].disconnect(xe))}N=null,B=null,m.reset();for(let X in g)delete g[X];if(e.setRenderTarget(A),f=null,h=null,d=null,s=null,M=null,De.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(x.width,x.height,!1),D!==null){let X=D.camera;X.fov=D.fov,X.zoom=D.zoom,X.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",G),s.addEventListener("inputsourceschange",Z),v.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,Ge=null,$=null;v.depth&&($=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=v.stencil?Ui:Di,Ge=v.stencil?tr:yi);let me={colorFormat:t.RGBA8,depthFormat:$,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(me),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),M=new un(h.textureWidth,h.textureHeight,{format:vi,type:On,depthTexture:new ss(h.textureWidth,h.textureHeight,Ge,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let pe={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,pe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new un(f.framebufferWidth,f.framebufferHeight,{format:vi,type:On,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),De.setContext(s),De.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z(X){for(let xe=0;xe<X.removed.length;xe++){let pe=X.removed[xe],Ge=_.indexOf(pe);Ge>=0&&(_[Ge]=null,E[Ge].disconnect(pe))}for(let xe=0;xe<X.added.length;xe++){let pe=X.added[xe],Ge=_.indexOf(pe);if(Ge===-1){for(let me=0;me<E.length;me++)if(me>=_.length){_.push(pe),Ge=me;break}else if(_[me]===null){_[me]=pe,Ge=me;break}if(Ge===-1)break}let $=E[Ge];$&&$.connect(pe)}}function V(X,xe){xe===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(xe.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let xe=X.near,pe=X.far;m.texture!==null&&(m.depthNear>0&&(xe=m.depthNear),m.depthFar>0&&(pe=m.depthFar)),L.near=R.near=T.near=xe,L.far=R.far=T.far=pe,(N!==L.near||B!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),N=L.near,B=L.far),L.layers.mask=X.layers.mask|6,T.layers.mask=L.layers.mask&-5,R.layers.mask=L.layers.mask&-3;let Ge=X.parent,$=L.cameras;V(L,Ge);for(let me=0;me<$.length;me++)V($[me],Ge);L.projectionMatrix.copy(T.projectionMatrix),L.projectionMatrixInverse.copy(T.projectionMatrixInverse),D===null&&X.isPerspectiveCamera&&(D={camera:X,fov:X.fov,zoom:X.zoom}),ne(X,L,Ge)};function ne(X,xe,pe){pe===null?X.matrix.copy(xe.matrixWorld):(X.matrix.copy(pe.matrixWorld),X.matrix.invert(),X.matrix.multiply(xe.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(xe.projectionMatrix),X.projectionMatrixInverse.copy(xe.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Fr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(X){l=X,h!==null&&(h.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(X){return g[X]};let te=null;function ue(X,xe){if(u=xe.getViewerPose(c||a),p=xe,u!==null){let pe=u.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let Ge=!1;pe.length!==L.cameras.length&&(L.cameras.length=0,Ge=!0);for(let we=0;we<pe.length;we++){let Ye=pe[we],Pe=null;if(f!==null)Pe=f.getViewport(Ye);else{let Te=d.getViewSubImage(h,Ye);Pe=Te.viewport,we===0&&(e.setRenderTargetTextures(M,Te.colorTexture,Te.depthStencilTexture),e.setRenderTarget(M))}let se=I[we];se===void 0&&(se=new ln,se.layers.enable(we),se.viewport=new Rt,I[we]=se),se.matrix.fromArray(Ye.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(Ye.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(Pe.x,Pe.y,Pe.width,Pe.height),we===0&&(L.matrix.copy(se.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Ge===!0&&L.cameras.push(se)}let $=s.enabledFeatures;if($&&$.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let we=d.getDepthInformation(pe[0]);we&&we.isValid&&we.texture&&m.init(we,s.renderState)}if($&&$.includes("camera-access")&&y){e.state.unbindTexture(),d=n.getBinding();for(let we=0;we<pe.length;we++){let Ye=pe[we].camera;if(Ye){let Pe=g[Ye];Pe||(Pe=new Ia,g[Ye]=Pe);let se=d.getCameraImage(Ye);Pe.sourceTexture=se}}}}for(let pe=0;pe<E.length;pe++){let Ge=_[pe],$=E[pe];Ge!==null&&$!==void 0&&$.update(Ge,xe,c||a)}te&&te(X,xe),xe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xe}),p=null}let De=new pp;De.setAnimationLoop(ue),this.setAnimationLoop=function(X){te=X},this.dispose=function(){}}},tS=new bt,Ap=new dt;Ap.set(-1,0,0,0,1,0,0,0,1);function nS(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Sh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,A,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),h(m,g),g.isMeshPhysicalMaterial&&f(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),y(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,v,A):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Rn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Rn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=e.get(g),A=v.envMap,M=v.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(tS.makeRotationFromEuler(M)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Ap),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,A){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=A*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Rn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function y(m,g){let v=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function iS(i,e,t,n){let s={},r={};function a(v,A){let M=A.program;n.uniformBlockBinding(v,M,s[v.id])}function o(v,A){let M=s[v.id];M===void 0&&(p(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",m));let E=A.program;n.updateUBOMapping(v,E);let _=e.render.frame;r[v.id]!==_&&(c(v),r[v.id]=_)}function l(v){let A=i.createBuffer(),M=v.__size,E=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,M,E),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(v){let A=s[v.id],M=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let _=0,x=M.length;_<x;_++){let S=M[_];if(Array.isArray(S))for(let D=0,T=S.length;D<T;D++)u(S[D],_,D,E);else u(S,_,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,A,M,E){if(h(v,A,M,E)===!0){let _=v.__offset,x=v.value;if(Array.isArray(x)){let S=0;for(let D=0;D<x.length;D++){let T=x[D],R=y(T,!0);d(T,v.__data,S),S+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,v.__data)}}function d(v,A,M){typeof v=="number"||typeof v=="boolean"?A[M]=v:v.isMatrix3?(A[M]=v.elements[0],A[M+1]=v.elements[1],A[M+2]=v.elements[2],A[M+3]=0,A[M+4]=v.elements[3],A[M+5]=v.elements[4],A[M+6]=v.elements[5],A[M+7]=0,A[M+8]=v.elements[6],A[M+9]=v.elements[7],A[M+10]=v.elements[8],A[M+11]=0):ArrayBuffer.isView(v)?A.set(v.subarray(0,A.length-M),M):v.toArray(A,M)}function h(v,A,M,E){let _=v.value,x=A+"_"+M;if(Array.isArray(_)){E[x]===void 0&&(E[x]=[]);let S=E[x],D=!1;for(let T=0;T<_.length;T++)f(_[T],S,T)===!0&&(D=!0);return D}return f(_,E,x)}function f(v,A,M){if(A[M]===void 0)return typeof v=="number"||typeof v=="boolean"?A[M]=v:ArrayBuffer.isView(v)?A[M]=v.slice():A[M]=v.clone(),!0;{let E=A[M];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return A[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function p(v){let A=v.uniforms,M=0,E=16;for(let x=0,S=A.length;x<S;x++){let D=Array.isArray(A[x])?A[x]:[A[x]];for(let T=0,R=D.length;T<R;T++){let I=D[T],L=Array.isArray(I.value)?I.value:[I.value],N=Array.isArray(A[x])||Array.isArray(I.value),B=M;for(let G=0,Z=L.length;G<Z;G++){let V=L[G],ne=y(V,N),te=M%E,ue=te%ne.boundary,De=te+ue;M+=ue,De!==0&&E-De<ne.storage&&(M+=E-De),G===0&&(B=M),M+=ne.storage}let Y=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new Y((M-B)/Float32Array.BYTES_PER_ELEMENT),I.__offset=B}}let _=M%E;return _>0&&(M+=E-_),v.__size=M,v.__cache={},this}function y(v,A){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):ut("WebGLRenderer: Unsupported uniform value type.",v),A===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(v){let A=v.target;A.removeEventListener("dispose",m),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:g}}var sS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Bi=null;function rS(){return Bi===null&&(Bi=new Ra(sS,16,16,Rs,$n),Bi.name="DFG_LUT",Bi.minFilter=cn,Bi.magFilter=cn,Bi.wrapS=Ri,Bi.wrapT=Ri,Bi.generateMipmaps=!1,Bi.needsUpdate=!0),Bi}var Jr=class{constructor(e={}){let{canvas:t=Ff(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=On}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let y=f,m=new Set([tc,ec,Ql]),g=new Set([On,yi,Yr,tr,$l,Kl]),v=new Uint32Array(4),A=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,_=null,x=[],S=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,R=!1,I=null,L=null,N=null,B=null;this._outputColorSpace=gn;let Y=0,G=0,Z=null,V=-1,ne=null,te=new Rt,ue=new Rt,De=null,X=new rt(0),xe=0,pe=t.width,Ge=t.height,$=1,me=null,je=null,we=new Rt(0,0,pe,Ge),Ye=new Rt(0,0,pe,Ge),Pe=!1,se=new Ms,Te=new Tl,fe=!1,Ne=!1,Ie=new bt,Je=new k,Ve=new Rt,ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function mt(){return Z===null?$:1}let H=n;function ce(w,O){return t.getContext(w,O)}let ge,z,U,Ae,Me,Re,C,b,q,he,le,ye,Ce,ae,oe,Le,He,F,re,_e,P,j,J;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ve,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",de,!1),H===null){let O="webgl2";if(H=ce(O,w),H===null)throw ce(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ee()}catch(w){throw t.removeEventListener("webglcontextlost",ve,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",de,!1),ct("WebGLRenderer: "+w.message),w}function ee(){ge=new gy(H),ge.init(),P=new jv(H,ge),z=new ry(H,ge,e,P),U=new $v(H,ge),z.reversedDepthBuffer&&h&&U.buffers.depth.setReversed(!0),L=H.createFramebuffer(),N=H.createFramebuffer(),B=H.createFramebuffer(),Ae=new vy(H),Me=new Uv,Re=new Kv(H,ge,U,Me,z,P,Ae),C=new my(T),b=new yg(H),j=new iy(H,b),q=new xy(H,b,Ae,j),he=new _y(H,q,b,j,Ae),F=new Sy(H,z,Re),oe=new ay(Me),le=new Nv(T,C,ge,z,j,oe),ye=new nS(T,Me),Ce=new Ov,ae=new Wv(ge),He=new ny(T,C,U,he,p,l),Le=new Jv(T,he,z),J=new iS(H,Ae,z,U),re=new sy(H,ge,Ae),_e=new yy(H,ge,Ae),Ae.programs=le.programs,T.capabilities=z,T.extensions=ge,T.properties=Me,T.renderLists=Ce,T.shadowMap=Le,T.state=U,T.info=Ae}y!==On&&(D=new by(y,t.width,t.height,o,s,r));let W=new kh(T,H);this.xr=W,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let w=ge.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=ge.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(w){w===void 0||w===$||($=w,this.setSize(pe,Ge,!1))},this.getSize=function(w){return w.set(pe,Ge)},this.setSize=function(w,O,ie=!0){if(W.isPresenting){ut("WebGLRenderer: Can't change size while VR device is presenting.");return}pe=w,Ge=O,t.width=Math.floor(w*$),t.height=Math.floor(O*$),ie===!0&&(t.style.width=w+"px",t.style.height=O+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(pe*$,Ge*$).floor()},this.setDrawingBufferSize=function(w,O,ie){pe=w,Ge=O,$=ie,t.width=Math.floor(w*ie),t.height=Math.floor(O*ie),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,w,O)},this.setEffects=function(w){if(y===On){ct("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let O=0;O<w.length;O++)if(w[O].isOutputPass===!0){ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(te)},this.getViewport=function(w){return w.copy(we)},this.setViewport=function(w,O,ie,Q){w.isVector4?we.set(w.x,w.y,w.z,w.w):we.set(w,O,ie,Q),U.viewport(te.copy(we).multiplyScalar(mt()).round())},this.getScissor=function(w){return w.copy(Ye)},this.setScissor=function(w,O,ie,Q){w.isVector4?Ye.set(w.x,w.y,w.z,w.w):Ye.set(w,O,ie,Q),U.scissor(ue.copy(Ye).multiplyScalar(mt()).round())},this.getScissorTest=function(){return Pe},this.setScissorTest=function(w){U.setScissorTest(Pe=w)},this.setOpaqueSort=function(w){me=w},this.setTransparentSort=function(w){je=w},this.getClearColor=function(w){return w.copy(He.getClearColor())},this.setClearColor=function(){He.setClearColor(...arguments)},this.getClearAlpha=function(){return He.getClearAlpha()},this.setClearAlpha=function(){He.setClearAlpha(...arguments)},this.clear=function(w=!0,O=!0,ie=!0){let Q=0;if(w){let K=!1;if(Z!==null){let Oe=Z.texture.format;K=m.has(Oe)}if(K){let Oe=Z.texture.type,$e=g.has(Oe),Ue=He.getClearColor(),We=He.getClearAlpha(),tt=Ue.r,lt=Ue.g,Mt=Ue.b;$e?(v[0]=tt,v[1]=lt,v[2]=Mt,v[3]=We,H.clearBufferuiv(H.COLOR,0,v)):(A[0]=tt,A[1]=lt,A[2]=Mt,A[3]=We,H.clearBufferiv(H.COLOR,0,A))}else Q|=H.COLOR_BUFFER_BIT}O&&(Q|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ie&&(Q|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&H.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),I=w},this.dispose=function(){t.removeEventListener("webglcontextlost",ve,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",de,!1),D!==null&&D.dispose(),He.dispose(),Ce.dispose(),ae.dispose(),Re.dispose(),Me.dispose(),C.dispose(),he.dispose(),q.dispose(),j.dispose(),J.dispose(),le.dispose(),W.dispose(),W.removeEventListener("sessionstart",Ns),W.removeEventListener("sessionend",dr),qi.stop()};function ve(w){w.preventDefault(),gh("WebGLRenderer: Context Lost."),R=!0}function be(){gh("WebGLRenderer: Context Restored."),R=!1;let w=Ae.autoReset,O=Le.enabled,ie=Le.autoUpdate,Q=Le.needsUpdate,K=Le.type;ee(),Ae.autoReset=w,Le.enabled=O,Le.autoUpdate=ie,Le.needsUpdate=Q,Le.type=K}function de(w){ct("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ze(w){let O=w.target;O.removeEventListener("dispose",Ze),ot(O)}function ot(w){gt(w),Me.remove(w)}function gt(w){let O=Me.get(w).programs;O!==void 0&&(O.forEach(function(ie){le.releaseProgram(ie)}),(w.isShaderMaterial||w.isNodeMaterial)&&le.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,ie,Q,K,Oe){O===null&&(O=ht);let $e=K.isMesh&&K.matrixWorld.determinantAffine()<0,Ue=No(w,O,ie,Q,K);U.setMaterial(Q,$e);let We=ie.index,tt=1;if(Q.wireframe===!0){if(We=q.getWireframeAttribute(ie),We===void 0)return;tt=2}let lt=ie.drawRange,Mt=ie.attributes.position,Qe=lt.start*tt,pt=(lt.start+lt.count)*tt;Oe!==null&&(Qe=Math.max(Qe,Oe.start*tt),pt=Math.min(pt,(Oe.start+Oe.count)*tt)),We!==null?(Qe=Math.max(Qe,0),pt=Math.min(pt,We.count)):Mt!=null&&(Qe=Math.max(Qe,0),pt=Math.min(pt,Mt.count));let ze=pt-Qe;if(ze<0||ze===1/0)return;j.setup(K,Q,Ue,ie,We);let Ke,nt=re;if(We!==null&&(Ke=b.get(We),nt=_e,nt.setIndex(Ke)),K.isMesh)Q.wireframe===!0?(U.setLineWidth(Q.wireframeLinewidth*mt()),nt.setMode(H.LINES)):nt.setMode(H.TRIANGLES);else if(K.isLine){let Dt=Q.linewidth;Dt===void 0&&(Dt=1),U.setLineWidth(Dt*mt()),K.isLineSegments?nt.setMode(H.LINES):K.isLineLoop?nt.setMode(H.LINE_LOOP):nt.setMode(H.LINE_STRIP)}else K.isPoints?nt.setMode(H.POINTS):K.isSprite&&nt.setMode(H.TRIANGLES);if(K.isBatchedMesh)if(ge.get("WEBGL_multi_draw"))nt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let Dt=K._multiDrawStarts,Be=K._multiDrawCounts,$t=K._multiDrawCount,xt=We?b.get(We).bytesPerElement:1,Tn=Me.get(Q).currentProgram.getUniforms();for(let on=0;on<$t;on++)Tn.setValue(H,"_gl_DrawID",on),nt.render(Dt[on]/xt,Be[on])}else if(K.isInstancedMesh)nt.renderInstances(Qe,ze,K.count);else if(ie.isInstancedBufferGeometry){let Dt=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,Be=Math.min(ie.instanceCount,Dt);nt.renderInstances(Qe,ze,Be)}else nt.render(Qe,ze)};function Jt(w,O,ie,Q){I!==null&&w.isNodeMaterial&&I.setObject(Q,w),fe===!0&&oe.setState(w,ie,!1),w.transparent===!0&&w.side===Gt&&w.forceSinglePass===!1?(w.side=Rn,w.needsUpdate=!0,Us(w,O,Q),w.side=Ts,w.needsUpdate=!0,Us(w,O,Q),w.side=Gt):Us(w,O,Q)}this.compile=function(w,O,ie=null){ie===null&&(ie=w),I!==null&&I.renderStart(w,O,ie),_=ae.get(ie),_.init(O),S.push(_),ie.traverseVisible(function(K){K.isLight&&K.layers.test(O.layers)&&(_.pushLight(K),K.castShadow&&_.pushShadow(K))}),w!==ie&&w.traverseVisible(function(K){K.isLight&&K.layers.test(O.layers)&&(_.pushLight(K),K.castShadow&&_.pushShadow(K))}),_.setupLights(),I!==null&&I.updateLights(_.state.lightsArray),Ne=this.localClippingEnabled,fe=oe.init(this.clippingPlanes,Ne),fe===!0&&oe.setGlobalState(this.clippingPlanes,O),I!==null&&Le.render(_.state.shadowsArray,ie,O);let Q=new Set;return w.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Oe=K.material;if(Oe)if(Array.isArray(Oe))for(let $e=0;$e<Oe.length;$e++){let Ue=Oe[$e];Jt(Ue,ie,O,K),Q.add(Ue)}else Jt(Oe,ie,O,K),Q.add(Oe)}),_=S.pop(),I!==null&&I.renderEnd(),Q},this.compileAsync=function(w,O,ie=null){let Q=this.compile(w,O,ie);return new Promise(K=>{function Oe(){if(Q.forEach(function($e){let We=Me.get($e).currentProgram;(We===void 0||We.isReady())&&Q.delete($e)}),Q.size===0){K(w);return}setTimeout(Oe,10)}ge.get("KHR_parallel_shader_compile")!==null?Oe():setTimeout(Oe,10)})};let gs=null;function Io(w){gs&&gs(w)}function Ns(){qi.stop()}function dr(){qi.start()}let qi=new pp;qi.setAnimationLoop(Io),typeof self<"u"&&qi.setContext(self),this.setAnimationLoop=function(w){gs=w,W.setAnimationLoop(w),w===null?qi.stop():qi.start()},W.addEventListener("sessionstart",Ns),W.addEventListener("sessionend",dr),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){ct("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;I!==null&&I.renderStart(w,O);let ie=W.enabled===!0&&W.isPresenting===!0,Q=D!==null&&(Z===null||ie)&&D.begin(T,Z);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(W.cameraAutoUpdate===!0&&W.updateCamera(O),O=W.getCamera()),w.isScene===!0&&w.onBeforeRender(T,w,O,Z),_=ae.get(w,S.length),_.init(O),_.state.textureUnits=Re.getTextureUnits(),S.push(_),Ie.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?Te.setFromArrayCamera(O):se.setFromProjectionMatrix(Ie,ii,O.reversedDepth),Ne=this.localClippingEnabled,fe=oe.init(this.clippingPlanes,Ne),E=Ce.get(w,x.length),E.init(),x.push(E),this.info.render.frame++,W.enabled===!0&&W.isPresenting===!0){let $e=T.xr.getDepthSensingMesh();$e!==null&&oa($e,O,-1/0,T.sortObjects)}oa(w,O,0,T.sortObjects),E.finish(),I!==null&&I.updateLights(_.state.lightsArray),T.sortObjects===!0&&E.sort(me,je),at=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,at&&He.addToRenderList(E,w),this.info.autoReset===!0&&this.info.reset(),fe===!0&&oe.beginShadows();let K=_.state.shadowsArray;if(Le.render(K,w,O),fe===!0&&oe.endShadows(),(Q&&D.hasRenderPass())===!1){let $e=E.opaque,Ue=E.transmissive;if(_.setupLights(),O.isArrayCamera){let We=O.cameras;if(Ue.length>0)for(let tt=0,lt=We.length;tt<lt;tt++){let Mt=We[tt];Xi($e,Ue,w,Mt)}at&&He.render(w);for(let tt=0,lt=We.length;tt<lt;tt++){let Mt=We[tt];Ai(E,w,Mt,Mt.viewport)}}else Ue.length>0&&Xi($e,Ue,w,O),at&&He.render(w),Ai(E,w,O)}Z!==null&&G===0&&(Re.updateMultisampleRenderTarget(Z),Re.updateRenderTargetMipmap(Z)),Q&&D.end(T),w.isScene===!0&&w.onAfterRender(T,w,O),j.resetDefaultState(),V=-1,ne=null,S.pop(),S.length>0?(_=S[S.length-1],Re.setTextureUnits(_.state.textureUnits),fe===!0&&oe.setGlobalState(T.clippingPlanes,_.state.camera)):_=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,I!==null&&I.renderEnd()};function oa(w,O,ie,Q){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)ie=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)_.pushLight(w),w.castShadow&&_.pushShadow(w);else if(w.isSprite){let $e=O.isArrayCamera?Te:se;if(!w.frustumCulled||w.intersectsFrustum($e)){Q&&Ve.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Ie);let Ue=he.update(w),We=w.material;We.visible&&E.push(w,Ue,We,ie,Ve.z,null,O)}}else if(w.isMesh||w.isLine||w.isPoints){let $e=O.isArrayCamera?Te:se;if(!w.frustumCulled||w.intersectsFrustum($e)){let Ue=he.update(w),We=w.material;if(Q&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ve.copy(w.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),Ve.copy(Ue.boundingSphere.center)),Ve.applyMatrix4(w.matrixWorld).applyMatrix4(Ie)),Array.isArray(We)){let tt=Ue.groups;for(let lt=0,Mt=tt.length;lt<Mt;lt++){let Qe=tt[lt],pt=We[Qe.materialIndex];pt&&pt.visible&&E.push(w,Ue,pt,ie,Ve.z,Qe,O)}}else We.visible&&E.push(w,Ue,We,ie,Ve.z,null,O)}}}let Oe=w.children;for(let $e=0,Ue=Oe.length;$e<Ue;$e++)oa(Oe[$e],O,ie,Q)}function Ai(w,O,ie,Q){let{opaque:K,transmissive:Oe,transparent:$e}=w;_.setupLightsView(ie),fe===!0&&oe.setGlobalState(T.clippingPlanes,ie),Q&&U.viewport(te.copy(Q)),K.length>0&&ti(K,O,ie),Oe.length>0&&ti(Oe,O,ie),$e.length>0&&ti($e,O,ie),U.buffers.depth.setTest(!0),U.buffers.depth.setMask(!0),U.buffers.color.setMask(!0),U.setPolygonOffset(!1)}function Xi(w,O,ie,Q){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[Q.id]===void 0){let Qe=ge.has("EXT_color_buffer_half_float")||ge.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[Q.id]=new un(1,1,{generateMipmaps:!0,type:Qe?$n:On,minFilter:er,samples:Math.max(4,z.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:At.workingColorSpace})}let Oe=_.state.transmissionRenderTarget[Q.id],$e=Q.viewport||te;Oe.setSize($e.z*T.transmissionResolutionScale,$e.w*T.transmissionResolutionScale);let Ue=T.getRenderTarget(),We=T.getActiveCubeFace(),tt=T.getActiveMipmapLevel();T.setRenderTarget(Oe),T.getClearColor(X),xe=T.getClearAlpha(),xe<1&&T.setClearColor(16777215,.5),T.clear(),at&&He.render(ie);let lt=T.toneMapping;T.toneMapping=Ni;let Mt=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),_.setupLightsView(Q),fe===!0&&oe.setGlobalState(T.clippingPlanes,Q),ti(w,ie,Q),Re.updateMultisampleRenderTarget(Oe),Re.updateRenderTargetMipmap(Oe),ge.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let pt=0,ze=O.length;pt<ze;pt++){let Ke=O[pt],{object:nt,geometry:Dt,material:Be,group:$t}=Ke;if(Be.side===Gt&&nt.layers.test(Q.layers)){let xt=Be.side;Be.side=Rn,Be.needsUpdate=!0,la(nt,ie,Q,Dt,Be,$t),Be.side=xt,Be.needsUpdate=!0,Qe=!0}}Qe===!0&&(Re.updateMultisampleRenderTarget(Oe),Re.updateRenderTargetMipmap(Oe))}T.setRenderTarget(Ue,We,tt),T.setClearColor(X,xe),Mt!==void 0&&(Q.viewport=Mt),T.toneMapping=lt}function ti(w,O,ie){let Q=O.isScene===!0?O.overrideMaterial:null;for(let K=0,Oe=w.length;K<Oe;K++){let $e=w[K],{object:Ue,geometry:We,group:tt}=$e,lt=$e.material;lt.allowOverride===!0&&Q!==null&&(lt=Q),Ue.layers.test(ie.layers)&&la(Ue,O,ie,We,lt,tt)}}function la(w,O,ie,Q,K,Oe){I!==null&&K.isNodeMaterial&&I.setObject(w,K),w.onBeforeRender(T,O,ie,Q,K,Oe),w.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),K.onBeforeRender(T,O,ie,Q,w,Oe),K.transparent===!0&&K.side===Gt&&K.forceSinglePass===!1?(K.side=Rn,K.needsUpdate=!0,T.renderBufferDirect(ie,O,Q,K,w,Oe),K.side=Ts,K.needsUpdate=!0,T.renderBufferDirect(ie,O,Q,K,w,Oe),K.side=Gt):T.renderBufferDirect(ie,O,Q,K,w,Oe),w.onAfterRender(T,O,ie,Q,K,Oe)}function xs(w){let O=0;for(let ie of w)ie.texture!==null&&O++;return O}function Us(w,O,ie){O.isScene!==!0&&(O=ht);let Q=Me.get(w),K=_.state.lights,Oe=_.state.shadowsArray,$e=K.state.version,Ue=le.getParameters(w,K.state,Oe,O,ie,_.state.lightProbeGridArray),We=le.getProgramCacheKey(Ue),tt=Q.programs;Q.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?O.environment:null,Q.fog=O.fog;let lt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;Q.envMap=C.get(w.envMap||Q.environment,lt),Q.envMapRotation=Q.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,tt===void 0&&(w.addEventListener("dispose",Ze),tt=new Map,Q.programs=tt,Q.programVariants=new Map);let Mt=tt.get(We);if(Mt!==void 0){if(Q.currentProgram===Mt&&Q.lightsStateVersion===$e)return Fo(w,Ue),Mt}else Ue.uniforms=le.getUniforms(w),I!==null&&w.isNodeMaterial&&I.build(w,ie,Ue),w.onBeforeCompile(Ue,T),Mt=le.acquireProgram(Ue,We),tt.set(We,Mt),Q.uniforms=Ue.uniforms;let Qe=Q.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Qe.clippingPlanes=oe.uniform),Fo(w,Ue),Q.needsLights=Kt(w),Q.lightsStateVersion=$e,Q.needsLights&&(Qe.ambientLightColor.value=K.state.ambient,Qe.sunLights.value=K.state.sun,Qe.sunLightShadows.value=K.state.sunShadow,Qe.directionalLights.value=K.state.directional,Qe.directionalLightShadows.value=K.state.directionalShadow,Qe.spotLights.value=K.state.spot,Qe.spotLightShadows.value=K.state.spotShadow,Qe.rectAreaLights.value=K.state.rectArea,Qe.ltc_1.value=K.state.rectAreaLTC1,Qe.ltc_2.value=K.state.rectAreaLTC2,Qe.pointLights.value=K.state.point,Qe.pointLightShadows.value=K.state.pointShadow,Qe.hemisphereLights.value=K.state.hemi,Qe.sunShadowMatrix.value=K.state.sunShadowMatrix,Qe.sunShadowCascade.value=K.state.sunShadowCascade,Qe.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Qe.spotLightMatrix.value=K.state.spotLightMatrix,Qe.spotLightMap.value=K.state.spotLightMap,Qe.pointShadowMatrix.value=K.state.pointShadowMatrix),Q.numLightProbeGrids=xs(_.state.lightProbeGridArray),Q.currentProgram=Mt,Q.uniformsList=null,Mt}function ca(w,O,ie,Q,K){let Oe=Me.get(w),$e=Oe.currentProgram.id+","+Q+","+K,Ue=Oe.programVariants.get($e);return Ue===void 0?(Ue=Us(w,O,ie),Oe.programVariants.set($e,Ue)):(Oe.currentProgram=Ue,Oe.uniformsList=null,Oe.outputColorSpace=Q,Oe.toneMapping=K),Ue}function Lo(w){if(w.uniformsList===null){let O=w.currentProgram.getUniforms();w.uniformsList=Zr.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function Fo(w,O){let ie=Me.get(w);ie.outputColorSpace=O.outputColorSpace,ie.batching=O.batching,ie.batchingColor=O.batchingColor,ie.instancing=O.instancing,ie.instancingColor=O.instancingColor,ie.instancingMorph=O.instancingMorph,ie.skinning=O.skinning,ie.morphTargets=O.morphTargets,ie.morphNormals=O.morphNormals,ie.morphColors=O.morphColors,ie.morphTargetsCount=O.morphTargetsCount,ie.numClippingPlanes=O.numClippingPlanes,ie.numIntersection=O.numClipIntersection,ie.vertexAlphas=O.vertexAlphas,ie.vertexTangents=O.vertexTangents,ie.toneMapping=O.toneMapping}function No(w,O,ie,Q,K){O.isScene!==!0&&(O=ht),Re.resetTextureUnits();let Oe=O.fog,$e=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?O.environment:null,Ue=Z===null?T.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:At.workingColorSpace,We=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,tt=C.get(Q.envMap||$e,We),lt=Q.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,Mt=!!ie.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Qe=!!ie.morphAttributes.position,pt=!!ie.morphAttributes.normal,ze=!!ie.morphAttributes.color,Ke=Ni;Q.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Ke=T.toneMapping);let nt=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,Dt=nt!==void 0?nt.length:0,Be=Me.get(Q),$t=_.state.lights;if(fe===!0&&(Ne===!0||w!==ne)){let Lt=w===ne&&Q.id===V;oe.setState(Q,w,Lt)}let xt=!1,Tn=!1;Q.version===Be.__version?Be.needsLights&&Be.lightsStateVersion!==$t.state.version||K.isBatchedMesh&&Be.batching===!1||!K.isBatchedMesh&&Be.batching===!0||K.isBatchedMesh&&Be.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Be.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Be.instancing===!1||!K.isInstancedMesh&&Be.instancing===!0||K.isSkinnedMesh&&Be.skinning===!1||!K.isSkinnedMesh&&Be.skinning===!0||K.isInstancedMesh&&Be.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Be.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Be.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Be.instancingMorph===!1&&K.morphTexture!==null||Be.envMap!==tt||Q.fog===!0&&Be.fog!==Oe||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==oe.numPlanes||Be.numIntersection!==oe.numIntersection)||Be.vertexAlphas!==lt||Be.vertexTangents!==Mt||Be.morphTargets!==Qe||Be.morphNormals!==pt||Be.morphColors!==ze||Be.morphTargetsCount!==Dt||Be.numLightProbeGrids!==xs(_.state.lightProbeGridArray)?xt=!0:(Be.outputColorSpace!==Ue||Be.toneMapping!==Ke)&&(Tn=!0):(xt=!0,Be.__version=Q.version);let on=Be.currentProgram;(xt===!0||Tn===!0)&&(on=Tn===!0?ca(Q,O,K,Ue,Ke):Us(Q,O,K),I&&Q.isNodeMaterial&&I.onUpdateProgram(Q,on,Be));let fr=!1,Ei=!1,Yi=!1,Et=on.getUniforms(),jt=Be.uniforms;if(U.useProgram(on.program)&&(fr=!0,Ei=!0,Yi=!0),Q.id!==V&&(V=Q.id,Ei=!0),fr||ne!==w){U.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Et.setValue(H,"projectionMatrix",w.projectionMatrix),Et.setValue(H,"viewMatrix",w.matrixWorldInverse);let nn=Et.map.cameraPosition;nn!==void 0&&nn.setValue(H,Je.setFromMatrixPosition(w.matrixWorld)),z.logarithmicDepthBuffer&&Et.setValue(H,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Et.setValue(H,"isOrthographic",w.isOrthographicCamera===!0),ne!==w&&(ne=w,Ei=!0,Yi=!0)}if(Be.needsLights&&($t.state.sunShadowMap.length>0&&Et.setValue(H,"sunShadowMap",$t.state.sunShadowMap,Re),$t.state.directionalShadowMap.length>0&&Et.setValue(H,"directionalShadowMap",$t.state.directionalShadowMap,Re),$t.state.spotShadowMap.length>0&&Et.setValue(H,"spotShadowMap",$t.state.spotShadowMap,Re),$t.state.pointShadowMap.length>0&&Et.setValue(H,"pointShadowMap",$t.state.pointShadowMap,Re)),K.isSkinnedMesh){Et.setOptional(H,K,"bindMatrix"),Et.setOptional(H,K,"bindMatrixInverse");let Lt=K.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),Et.setValue(H,"boneTexture",Lt.boneTexture,Re))}K.isBatchedMesh&&(Et.setOptional(H,K,"batchingTexture"),Et.setValue(H,"batchingTexture",K._matricesTexture,Re),Et.setOptional(H,K,"batchingIdTexture"),Et.setValue(H,"batchingIdTexture",K._indirectTexture,Re),Et.setOptional(H,K,"batchingColorTexture"),K._colorsTexture!==null&&Et.setValue(H,"batchingColorTexture",K._colorsTexture,Re));let Gn=ie.morphAttributes;if((Gn.position!==void 0||Gn.normal!==void 0||Gn.color!==void 0)&&F.update(K,ie,on),(Ei||Be.receiveShadow!==K.receiveShadow)&&(Be.receiveShadow=K.receiveShadow,Et.setValue(H,"receiveShadow",K.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&O.environment!==null&&(jt.envMapIntensity.value=O.environmentIntensity),jt.dfgLUT!==void 0&&(jt.dfgLUT.value=rS()),Ei){if(Et.setValue(H,"toneMappingExposure",T.toneMappingExposure),Be.needsLights&&En(jt,Yi),Oe&&Q.fog===!0&&ye.refreshFogUniforms(jt,Oe),ye.refreshMaterialUniforms(jt,Q,$,Ge,_.state.transmissionRenderTarget[w.id]),Be.needsLights&&Be.numLightProbeGrids>0){let Lt=M,nn=0;for(let wi of _.state.lightProbeGridArray)wi.texture!==null&&(Lt.textures[nn]=wi.texture,Lt.min[nn]=wi.boundingBox.min,Lt.max[nn]=wi.boundingBox.max,Lt.resolution[nn]=wi.resolution,Lt.intensity[nn]=wi.intensity,nn++);for(let wi in Lt)Lt[wi].length=nn;jt.probesSH.value=Lt.textures,jt.probesMin.value=Lt.min,jt.probesMax.value=Lt.max,jt.probesResolution.value=Lt.resolution,jt.probesIntensity.value=Lt.intensity}Zr.upload(H,Lo(Be),jt,Re)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Zr.upload(H,Lo(Be),jt,Re),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Et.setValue(H,"center",K.center),Et.setValue(H,"modelViewMatrix",K.modelViewMatrix),Et.setValue(H,"normalMatrix",K.normalMatrix),Et.setValue(H,"modelMatrix",K.matrixWorld),Q.uniformsGroups!==void 0){let Lt=Q.uniformsGroups;for(let nn=0,wi=Lt.length;nn<wi;nn++){let md=Lt[nn];J.update(md,on),J.bind(md,on)}}return on}function En(w,O){w.ambientLightColor.needsUpdate=O,w.sunLights.needsUpdate=O,w.sunLightShadows.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function Kt(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(w,O,ie){let Q=Me.get(w);Q.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Me.get(w.texture).__webglTexture=O,Me.get(w.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:ie,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,O){let ie=Me.get(w);ie.__webglFramebuffer=O,ie.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(w,O=0,ie=0){Z=w,Y=O,G=ie;let Q=null,K=!1,Oe=!1;if(w){let Ue=Me.get(w);if(Ue.__useDefaultFramebuffer!==void 0){U.bindFramebuffer(H.FRAMEBUFFER,Ue.__webglFramebuffer),te.copy(w.viewport),ue.copy(w.scissor),De=w.scissorTest,U.viewport(te),U.scissor(ue),U.setScissorTest(De),V=-1;return}else if(Ue.__webglFramebuffer===void 0)Re.setupRenderTarget(w);else if(Ue.__hasExternalTextures)Re.rebindTextures(w,Me.get(w.texture).__webglTexture,Me.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let lt=w.depthTexture;if(Ue.__boundDepthTexture!==lt){if(lt!==null&&Me.has(lt)&&(w.width!==lt.image.width||w.height!==lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Re.setupDepthRenderbuffer(w)}}let We=w.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(Oe=!0);let tt=Me.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(tt[O])?Q=tt[O][ie]:Q=tt[O],K=!0):w.samples>0&&Re.useMultisampledRTT(w)===!1?Q=Me.get(w).__webglMultisampledFramebuffer:Array.isArray(tt)?Q=tt[ie]:Q=tt,te.copy(w.viewport),ue.copy(w.scissor),De=w.scissorTest}else te.copy(we).multiplyScalar($).round(),ue.copy(Ye).multiplyScalar($).round(),De=Pe;if(ie!==0&&(Q=L),U.bindFramebuffer(H.FRAMEBUFFER,Q)&&U.drawBuffers(w,Q),U.viewport(te),U.scissor(ue),U.setScissorTest(De),K){let Ue=Me.get(w.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ue.__webglTexture,ie)}else if(Oe){let Ue=O;for(let We=0;We<w.textures.length;We++){let tt=Me.get(w.textures[We]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+We,tt.__webglTexture,ie,Ue)}}else if(w!==null&&ie!==0){let Ue=Me.get(w.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ue.__webglTexture,ie)}V=-1};function wn(w){let O=Me.get(w);return(O.__readFormat!==w.format||O.__readType!==w.type)&&(O.__readFormat=w.format,O.__readType=w.type,O.__formatReadable=z.textureFormatReadable(w.format),O.__typeReadable=z.textureTypeReadable(w.type)),O}this.readRenderTargetPixels=function(w,O,ie,Q,K,Oe,$e,Ue=0){if(!(w&&w.isWebGLRenderTarget)){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=Me.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&$e!==void 0&&(We=We[$e]),Array.isArray(We)&&(We=We[0]),We){let tt=U.getBoundFramebuffer(H.READ_FRAMEBUFFER);U.bindFramebuffer(H.READ_FRAMEBUFFER,We);try{let lt=w.textures[Ue],Mt=lt.format,Qe=lt.type;w.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ue);let pt=wn(lt);if(pt.__formatReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(pt.__typeReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-Q&&ie>=0&&ie<=w.height-K&&H.readPixels(O,ie,Q,K,P.convert(Mt),P.convert(Qe),Oe)}finally{U.bindFramebuffer(H.READ_FRAMEBUFFER,tt)}}},this.readRenderTargetPixelsAsync=async function(w,O,ie,Q,K,Oe,$e,Ue=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=Me.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&$e!==void 0&&(We=We[$e]),Array.isArray(We)&&(We=We[0]),We)if(O>=0&&O<=w.width-Q&&ie>=0&&ie<=w.height-K){let tt=U.getBoundFramebuffer(H.READ_FRAMEBUFFER);U.bindFramebuffer(H.READ_FRAMEBUFFER,We);let lt=w.textures[Ue],Mt=lt.format,Qe=lt.type;w.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ue);let pt=wn(lt);if(pt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(pt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ze=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,ze),H.bufferData(H.PIXEL_PACK_BUFFER,Oe.byteLength,H.STREAM_READ),H.readPixels(O,ie,Q,K,P.convert(Mt),P.convert(Qe),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),U.bindFramebuffer(H.READ_FRAMEBUFFER,tt);let Ke=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Uf(H,Ke,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,ze),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Oe),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(ze),H.deleteSync(Ke),Oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,O=null,ie=0){let Q=Math.pow(2,-ie),K=Math.floor(w.image.width*Q),Oe=Math.floor(w.image.height*Q),$e=O!==null?O.x:0,Ue=O!==null?O.y:0;Re.setTexture2D(w,0),U.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,ie,0,0,$e,Ue,K,Oe),U.unbindTexture()},this.copyTextureToTexture=function(w,O,ie=null,Q=null,K=0,Oe=0){let $e,Ue,We,tt,lt,Mt,Qe,pt,ze,Ke=w.isCompressedTexture?w.mipmaps[Oe]:w.image;if(ie!==null)$e=ie.max.x-ie.min.x,Ue=ie.max.y-ie.min.y,We=ie.isBox3?ie.max.z-ie.min.z:1,tt=ie.min.x,lt=ie.min.y,Mt=ie.isBox3?ie.min.z:0;else{let Et=Math.pow(2,-K);$e=Math.floor(w.width*Et),Ue=Math.floor(w.height*Et),w.isDataArrayTexture?We=Ke.depth:w.isData3DTexture?We=Math.floor(Ke.depth*Et):We=1,tt=0,lt=0,Mt=0}Q!==null?(Qe=Q.x,pt=Q.y,ze=Q.z):(Qe=0,pt=0,ze=0);let nt=P.convert(O.format),Dt=P.convert(O.type),Be;O.isData3DTexture?(Re.setTexture3D(O,0),Be=H.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Re.setTexture2DArray(O,0),Be=H.TEXTURE_2D_ARRAY):(Re.setTexture2D(O,0),Be=H.TEXTURE_2D),U.activeTexture(H.TEXTURE0),U.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,O.flipY),U.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),U.pixelStorei(H.UNPACK_ALIGNMENT,O.unpackAlignment);let $t=U.getParameter(H.UNPACK_ROW_LENGTH),xt=U.getParameter(H.UNPACK_IMAGE_HEIGHT),Tn=U.getParameter(H.UNPACK_SKIP_PIXELS),on=U.getParameter(H.UNPACK_SKIP_ROWS),fr=U.getParameter(H.UNPACK_SKIP_IMAGES);U.pixelStorei(H.UNPACK_ROW_LENGTH,Ke.width),U.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ke.height),U.pixelStorei(H.UNPACK_SKIP_PIXELS,tt),U.pixelStorei(H.UNPACK_SKIP_ROWS,lt),U.pixelStorei(H.UNPACK_SKIP_IMAGES,Mt);let Ei=w.isDataArrayTexture||w.isData3DTexture,Yi=O.isDataArrayTexture||O.isData3DTexture;if(w.isDepthTexture){let Et=Me.get(w),jt=Me.get(O),Gn=Me.get(Et.__renderTarget),Lt=Me.get(jt.__renderTarget);U.bindFramebuffer(H.READ_FRAMEBUFFER,Gn.__webglFramebuffer),U.bindFramebuffer(H.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let nn=0;nn<We;nn++)Ei&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Me.get(w).__webglTexture,K,Mt+nn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Me.get(O).__webglTexture,Oe,ze+nn)),H.blitFramebuffer(tt,lt,tt+$e,lt+Ue,Qe,pt,Qe+$e,pt+Ue,H.DEPTH_BUFFER_BIT,H.NEAREST);U.bindFramebuffer(H.READ_FRAMEBUFFER,null),U.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(K!==0||w.isRenderTargetTexture||Me.has(w)){let Et=Me.get(w),jt=Me.get(O);U.bindFramebuffer(H.READ_FRAMEBUFFER,N),U.bindFramebuffer(H.DRAW_FRAMEBUFFER,B);for(let Gn=0;Gn<We;Gn++)Ei?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Et.__webglTexture,K,Mt+Gn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Et.__webglTexture,K),Yi?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,jt.__webglTexture,Oe,ze+Gn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,jt.__webglTexture,Oe),K!==0?H.blitFramebuffer(tt,lt,tt+$e,lt+Ue,Qe,pt,Qe+$e,pt+Ue,H.COLOR_BUFFER_BIT,H.NEAREST):Yi?H.copyTexSubImage3D(Be,Oe,Qe,pt,ze+Gn,tt,lt,$e,Ue):H.copyTexSubImage2D(Be,Oe,Qe,pt,tt,lt,$e,Ue);U.bindFramebuffer(H.READ_FRAMEBUFFER,null),U.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Yi?w.isDataTexture||w.isData3DTexture?H.texSubImage3D(Be,Oe,Qe,pt,ze,$e,Ue,We,nt,Dt,Ke.data):O.isCompressedArrayTexture?H.compressedTexSubImage3D(Be,Oe,Qe,pt,ze,Ke.width,Ke.height,We,nt,Ke.data):H.texSubImage3D(Be,Oe,Qe,pt,ze,$e,Ue,We,nt,Dt,Ke):w.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Oe,Qe,pt,$e,Ue,nt,Dt,Ke.data):w.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Oe,Qe,pt,Ke.width,Ke.height,nt,Ke.data):H.texSubImage2D(H.TEXTURE_2D,Oe,Qe,pt,$e,Ue,nt,Dt,Ke);U.pixelStorei(H.UNPACK_ROW_LENGTH,$t),U.pixelStorei(H.UNPACK_IMAGE_HEIGHT,xt),U.pixelStorei(H.UNPACK_SKIP_PIXELS,Tn),U.pixelStorei(H.UNPACK_SKIP_ROWS,on),U.pixelStorei(H.UNPACK_SKIP_IMAGES,fr),Oe===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&H.generateMipmap(Be),U.unbindTexture()},this.initRenderTarget=function(w){Me.get(w).__webglFramebuffer===void 0&&Re.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Re.setTextureCube(w,0):w.isData3DTexture?Re.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Re.setTexture2DArray(w,0):Re.setTexture2D(w,0),U.unbindTexture()},this.resetState=function(){Y=0,G=0,Z=null,U.reset(),j.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=At._getDrawingBufferColorSpace(e),t.unpackColorSpace=At._getUnpackColorSpace()}};var oo=class i extends It{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,s=t.color!==void 0?new rt(t.color):new rt(8355711),r=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,l=t.shader||i.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,u=new Xn,d=new k,h=new k,f=new k,p=new bt,y=new k(0,0,-1),m=new Rt,g=new k,v=new k,A=new Rt,M=new bt,E=new un(r,a,{samples:c,type:$n}),_=new en({name:l.name!==void 0?l.name:"unspecified",uniforms:Lc.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});_.uniforms.tDiffuse.value=E.texture,_.uniforms.color.value=s,_.uniforms.textureMatrix.value=M,this.material=_,this.onBeforeRender=function(x,S,D){let T=this.getReflectionCamera(D);if(h.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(D.matrixWorld),p.extractRotation(n.matrixWorld),d.set(0,0,1),d.applyMatrix4(p),g.subVectors(h,f),g.dot(d)>0===!0&&this.forceUpdate===!1)return;g.reflect(d).negate(),g.add(h),p.extractRotation(D.matrixWorld),y.set(0,0,-1),y.applyMatrix4(p),y.add(f),v.subVectors(h,y),v.reflect(d).negate(),v.add(h),T.position.copy(g),T.up.set(0,1,0),T.up.applyMatrix4(p),T.up.reflect(d),T.lookAt(v),T.far=D.far,T.updateMatrixWorld(),T.projectionMatrix.copy(D.projectionMatrix),T.projectionMatrix.elements[8]*=-1,T.projectionMatrix.elements[12]*=-1,M.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),M.multiply(T.projectionMatrix),M.multiply(T.matrixWorldInverse),M.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(d,h),u.applyMatrix4(T.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let I=T.projectionMatrix;T.isOrthographicCamera?(A.x=(Math.sign(m.x)+I.elements[8])/I.elements[0],A.y=(Math.sign(m.y)+I.elements[9])/I.elements[5],A.z=-D.far,A.w=1):(A.x=(Math.sign(m.x)+I.elements[8])/I.elements[0],A.y=(Math.sign(m.y)+I.elements[9])/I.elements[5],A.z=-1,A.w=(1+I.elements[10])/I.elements[14]),m.multiplyScalar(2/m.dot(A)),I.elements[2]=m.x,I.elements[6]=m.y,T.isOrthographicCamera?(I.elements[10]=m.z-o,I.elements[14]=m.w-1):(I.elements[10]=m.z+1-o,I.elements[14]=m.w),n.visible=!1;let L=x.getRenderTarget(),N=x.xr.enabled,B=x.shadowMap.autoUpdate;x.xr.enabled=!1,x.shadowMap.autoUpdate=!1,x.setRenderTarget(E),x.state.buffers.depth.setMask(!0),x.autoClear===!1&&x.clear(),x.render(S,T),x.xr.enabled=N,x.shadowMap.autoUpdate=B,x.setRenderTarget(L);let Y=D.viewport;Y!==void 0&&x.state.viewport(Y),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return E},this.dispose=()=>{super.dispose(),E.dispose(),n.material.dispose()},this.getReflectionCamera=function(x){let S=this._reflectionCameras.get(x);return S===void 0&&(S=x.clone(),this._reflectionCameras.set(x,S)),S}}};oo.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var lo=new k;function ai(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;lo.copy(e),lo[n]=0,lo.normalize();let c=.5*a/(a+o),u=1-lo.angleTo(i)/l;return Math.sign(lo[t])===1?u*c:o/(a+o)+c+c*(1-u)}var Si=class i extends _n{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new k,c=new k,u=new k(e,t,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,p=d.length/6,y=new k,m=.5/a;for(let g=0,v=0;g<d.length;g+=3,v+=2)switch(l.fromArray(d,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[g+0]=u.x*Math.sign(l.x)+c.x*r,d[g+1]=u.y*Math.sign(l.y)+c.y*r,d[g+2]=u.z*Math.sign(l.z)+c.z*r,h[g+0]=c.x,h[g+1]=c.y,h[g+2]=c.z,Math.floor(g/p)){case 0:y.set(1,0,0),f[v+0]=ai(y,c,"z","y",r,n),f[v+1]=1-ai(y,c,"y","z",r,t);break;case 1:y.set(-1,0,0),f[v+0]=1-ai(y,c,"z","y",r,n),f[v+1]=1-ai(y,c,"y","z",r,t);break;case 2:y.set(0,1,0),f[v+0]=1-ai(y,c,"x","z",r,e),f[v+1]=ai(y,c,"z","x",r,n);break;case 3:y.set(0,-1,0),f[v+0]=1-ai(y,c,"x","z",r,e),f[v+1]=1-ai(y,c,"z","x",r,n);break;case 4:y.set(0,0,1),f[v+0]=1-ai(y,c,"x","y",r,e),f[v+1]=1-ai(y,c,"y","x",r,t);break;case 5:y.set(0,0,-1),f[v+0]=ai(y,c,"x","y",r,e),f[v+1]=1-ai(y,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Dn=3.2,fn=1.8,Ep=15073298,it=(i,e={})=>new Zn({color:i,roughness:.5,metalness:.1,...e}),wt=(i,e,t=0,n=0,s=0)=>{let r=new It(i,e);return r.position.set(t,n,s),r},kt=(i,e,t,n,s,r,a)=>wt(new _n(i,e,t),n,s,r,a),xn=(i,e,t,n,s,r,a,o,l=4)=>wt(new Si(i,e,t,l,n),s,r,a,o),kn=(i,e,t,n,s,r)=>wt(new zt(i,e),t,n,s,r);function co(i,e,t,n=Bn){let s=new n,r=-i/2,a=-e/2;return s.moveTo(r+t,a),s.lineTo(r+i-t,a),s.quadraticCurveTo(r+i,a,r+i,a+t),s.lineTo(r+i,a+e-t),s.quadraticCurveTo(r+i,a+e,r+i-t,a+e),s.lineTo(r+t,a+e),s.quadraticCurveTo(r,a+e,r,a+e-t),s.lineTo(r,a+t),s.quadraticCurveTo(r,a,r+t,a),s}function Hh(i,e,t,n,s=.03,r=.008){let a=co(i,e,s);return a.holes.push(co(i-t*2,e-t*2,.008,Fi)),new Cn(a,{depth:n,bevelEnabled:r>0,bevelSize:r,bevelThickness:r,bevelSegments:2,curveSegments:6})}function Wt(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e;let s=n.getContext("2d"),r=new Ws(n);return r.colorSpace=gn,r.anisotropy=8,r.redraw=(...a)=>{s.clearRect(0,0,i,e),t(s,i,e,...a),r.needsUpdate=!0},r.redraw(),r}var aS='"Hanken Grotesk","Noto Sans TC","PingFang TC","Microsoft JhengHei",system-ui,sans-serif';function uo(i,e,t,n,s,r,{weight:a=750,align:o="center",stretch:l="expanded"}={}){i.textAlign=o,i.textBaseline="middle","fontStretch"in i&&(i.fontStretch=l);let c=d=>{i.font=`${a} ${d}px ${aS}`,"letterSpacing"in i&&(i.letterSpacing=`${(-d*.035).toFixed(1)}px`)};c(r);let u=i.measureText(e).width;return u>s&&(r*=s/u,c(r)),i.fillText(e,t,n),r}var oS,lS=()=>oS??=(()=>{let i=document.querySelector(".logo svg"),e=[...i.querySelectorAll("path")],t=i.getBBox();return{red:new Path2D(e[0].getAttribute("d")),dark:new Path2D(e[1].getAttribute("d")),x:t.x,y:t.y,w:t.width,h:t.height}})();function li(i,e,t,n,s,r,{dark:a="#0b0b0c",red:o="#e60012",tall:l=1.55,...c}={}){if(e)return i.fillStyle=a,uo(i,e,t,n,s,r,c);let u=lS(),d=Math.min(s/u.w,r*l/u.h);i.save(),i.translate(t-u.w*d/2,n-u.h*d/2),i.scale(d,d),i.translate(-u.x,-u.y),i.fillStyle=o,i.fill(u.red,"evenodd"),i.fillStyle=a,i.fill(u.dark,"evenodd"),i.restore()}function wp(i){return new en({toneMapped:!1,uniforms:{uT:{value:0},uMask:{value:i},uOn:{value:1},uHome:{value:0},uDim:{value:1},uPulse:{value:9},uPix:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`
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
      }`})}function Tp(i,e,t){let n=new et,s={},r=Z=>{let V=new et;return V.userData.mats=[],n.add(V),s[Z]=V,V},a=(Z,V)=>(V.userData.c=V.color.clone(),V.userData.e=V.emissiveIntensity??0,V.userData.env=V.envMapIntensity??1,Z.userData.mats.push(V),V),o=r("frame"),l=a(o,it(1776415,{metalness:.9,roughness:.3}));o.add(wt(Hh(Dn+.036,fn+.036,.018,.036,.024,.005),l,0,0,0)),o.add(xn(.56,.05,.034,.012,l,0,-fn/2-.034,.02));let c=a(o,new Ft({map:e,transparent:!0,toneMapped:!1}));o.add(kn(.448,.042,c,0,-fn/2-.036,.0375));let u=a(o,new Ft({color:Ep,toneMapped:!1})),d=kn(.011,.011,u,.245,-fn/2-.036,.0375);d.rotation.z=Math.PI/4,o.add(d);let h=r("panel");h.add(kn(Dn,fn,i,0,0,.012)),h.add(kt(Dn+.01,fn+.01,.016,a(h,it(657933,{roughness:.3})),0,0,0));let f=a(h,new xi({color:0,transparent:!0,opacity:.022,roughness:.08,metalness:0,clearcoat:1,envMapIntensity:1.1}));h.add(kn(Dn,fn,f,0,0,.016));let p=r("diffuser"),y=a(p,new Zn({color:13225172,transparent:!0,opacity:.46,roughness:.75,emissive:16777215,emissiveIntensity:.1,side:Gt,depthWrite:!1}));p.add(kn(Dn-.02,fn-.02,y,0,0,0)),p.add(wt(Hh(Dn,fn,.012,.008,.02,0),a(p,it(12106955,{roughness:.4,metalness:.3})),0,0,0));let m=r("light");m.add(kt(Dn,fn,.02,a(m,it(3816e3,{roughness:.8})),0,0,-.02)),m.add(wt(Hh(Dn+.02,fn+.02,.02,.06,.02,0),a(m,it(9475232,{metalness:.9,roughness:.35})),0,0,-.03));let g=12,v=6,A=g*v,M=a(m,new Zn({color:16777215,emissive:16777215,emissiveIntensity:5})),E=new zs(new Zs(.026,12,8,0,6.3,0,1.6),M,A),_=new bt().makeRotationX(Math.PI/2),x=[];for(let Z=0;Z<A;Z++){let V=(Z%g-(g-1)/2)*.262,ne=(Math.floor(Z/g)-(v-1)/2)*.29;_.setPosition(V,ne,-.005),E.setMatrixAt(Z,_),x.push(V,ne,.02)}for(let Z=0;Z<v;Z++)m.add(kt(Dn-.1,.05,.006,a(m,it(11844044,{roughness:.6})),0,(Z-(v-1)/2)*.29,-.007));m.add(E);let S=new Ot;S.setAttribute("position",new yt(x,3));let D=a(m,new Hr({size:.74,map:uS(),transparent:!0,blending:js,depthWrite:!1,color:16777215,opacity:.85,toneMapped:!1}));m.add(new Gs(S,D)),s.glowMat=D;let T=r("board"),R=a(T,it(10132643,{metalness:.85,roughness:.45}));T.add(kt(Dn-.04,fn-.04,.02,R,0,0,0));for(let Z of[-.55,0,.55])T.add(kt(Dn-.3,.03,.022,R,0,Z,.004));cS(T,a);let I=r("sound"),L=a(I,it(921105,{roughness:.6})),N=a(I,it(3816006,{metalness:.5,roughness:.35}));s.cones=[];for(let Z of[-1,1]){I.add(xn(.62,.2,.1,.03,L,Z*1.12,-.76,0));for(let V of[-.15,.15]){let ne=wt(new Zs(.085,24,12,0,6.3,0,1.1),N,Z*1.12+V,-.76,-0);ne.rotation.x=Math.PI/2,ne.scale.set(1,.7,1),I.add(ne),s.cones.push(ne);let te=wt(new Mn(.082,.008,8,32),N,Z*1.12+V,-.76,.052);I.add(te)}}let B=r("cover"),Y=a(B,it(1315864,{roughness:.55,metalness:.25}));B.add(xn(Dn+.03,fn+.03,.03,.014,Y,0,0,0)),B.add(xn(Dn-.7,.9,.11,.045,Y,0,-.34,-.05));let G=a(B,it(328966,{roughness:.9}));for(let Z=0;Z<26;Z++)B.add(kt(.05,.12,.01,G,-1.2+Z*.096,.55,-.026));s.feet=new et,B.add(s.feet);{let Z=a(B,it(2763568,{metalness:.95,roughness:.34})),V=new Cn(co(1.36,.5,.07),{depth:.012,bevelEnabled:!0,bevelSize:.004,bevelThickness:.004,bevelSegments:2,curveSegments:10}),ne=wt(V,Z,0,-fn/2-.285,.02);ne.rotation.x=-Math.PI/2,s.feet.add(ne),s.feet.add(xn(.46,.42,.03,.012,Z,0,-fn/2-.075,-.045))}return{group:n,L:s}}function cS(i,e){let t=Wt(1024,640,(h,f,p)=>{h.fillStyle="#0c4634",h.fillRect(0,0,f,p),h.strokeStyle="rgba(120,205,160,.34)",h.lineWidth=2;let y=7,m=()=>(y=y*16807%2147483647)/2147483647;for(let g=0;g<150;g++){let v=m()*f,A=m()*p;h.beginPath(),h.moveTo(v,A);for(let M=0;M<4;M++){let E=20+m()*110,_=Math.floor(m()*8)*Math.PI/4;v+=Math.cos(_)*E,A+=Math.sin(_)*E,h.lineTo(v,A)}h.stroke(),h.fillStyle="rgba(222,190,110,.8)",h.beginPath(),h.arc(v,A,3.4,0,7),h.fill()}h.fillStyle="rgba(240,250,245,.75)",h.font="600 15px monospace",["HDMI1","HDMI2","HDMI3","USB1","USB2","CI+","LAN","TUNER","OPTICAL"].forEach((g,v)=>h.fillText(g,40+v*106,p-20));for(let g=0;g<130;g++)h.fillStyle=m()>.5?"#c9b48a":"#1d1d20",h.fillRect(m()*f,m()*p,9,5)}),n=new et;n.position.set(.52,-.12,.03),i.add(n),i.userData.main=n,n.add(kt(1.2,.75,.018,e(i,it(16777215,{map:t,roughness:.5})),0,0,0));let s=e(i,it(1118484,{roughness:.4})),r=e(i,it(13883620,{metalness:.55,roughness:.35})),a=e(i,it(13214810,{metalness:1,roughness:.3})),o=e(i,it(2371662,{roughness:.4,metalness:.3}));n.add(kt(.3,.3,.02,s,-.08,.08,.02));for(let h=0;h<9;h++)n.add(kt(.022,.27,.085,r,-.2+h*.03,.08,.07));n.add(kt(.13,.1,.02,s,.2,.16,.018)),n.add(kt(.13,.1,.02,s,.2,.02,.018)),n.add(kt(.2,.12,.03,r,-.42,.24,.02));let l=new et;n.add(l),i.userData.ports=l;let c=e(i,it(12830674,{metalness:1,roughness:.25,emissive:Ep,emissiveIntensity:0}));i.userData.portMat=c,[.09,.09,.09,.08,.08,.14,.1,.1,.06].reduce((h,f,p)=>(l.add(kt(f,.1,p===7?.12:.07,p===8?a:c,h+f/2,-.33,.045)),h+f+.035),-.565);let u=new et;u.position.set(-.75,-.1,.03),i.add(u),u.add(kt(.85,.7,.018,e(i,it(12162910,{roughness:.7})),0,0,0));for(let[h,f,p]of[[-.25,.15,.06],[-.1,.17,.06],[-.28,-.05,.045],[.28,-.2,.04],[.18,-.2,.04]]){let y=wt(new dn(p,p,.16,20),o,h,f,.085);y.rotation.x=Math.PI/2,u.add(y)}u.add(kt(.2,.2,.14,e(i,it(14726466,{roughness:.6})),.1,.08,.07)),u.add(kt(.03,.3,.12,r,.32,.12,.06)),u.add(kt(.03,.3,.12,r,-.02,-.18,.06));let d=e(i,it(15263982,{roughness:.6}));i.add(kt(.34,.06,.006,d,-.2,-.02,.05)),i.add(kt(.16,.5,.006,d,.45,.5,.03)),i.add(kt(1.1,.12,.018,e(i,it(16777215,{map:t})),.45,.74,.03))}var Vc;function uS(){return Vc||(Vc=Wt(128,128,i=>{let e=i.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.25,"rgba(255,255,255,.38)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.fillRect(0,0,128,128)}),Vc)}var Vh=(i,e,t)=>{let n=new Ys(co(i,e,t),12),s=n.attributes.position,r=n.attributes.uv;for(let a=0;a<s.count;a++)r.setXY(a,s.getX(a)/i+.5,s.getY(a)/e+.5);return n};function Cp(i){let e=new et,t=it(11843518,{metalness:1,roughness:.3}),n=new Cn(co(2.5,1.61,.15),{depth:.056,bevelEnabled:!0,bevelSize:.008,bevelThickness:.008,bevelSegments:3,curveSegments:14});e.add(wt(n,t,0,0,-.028)),e.add(wt(Vh(2.5,1.61,.15),new xi({color:131587,roughness:.1,clearcoat:1}),0,0,.0365));let s=new Ft({map:i,toneMapped:!1});e.add(wt(Vh(2.37,1.481,.09),s,0,0,.038)),e.add(wt(Vh(2.37,1.481,.09),new xi({color:0,transparent:!0,opacity:.02,roughness:.05,clearcoat:1}),0,0,.04));let r=wt(new dn(.07,.07,.02,32),it(328967,{roughness:.1,metalness:.9}),1.04,.6,-.045);return r.rotation.x=Math.PI/2,e.add(r),{group:e,scr:s}}function Rp(i){let e=new et,t=it(9277592,{metalness:1,roughness:.24}),n=it(1513243,{roughness:.72}),s=[[0,-.1],[.58,-.1],[.67,-.055],[.703,.01],[.7,.07],[.68,.103],[.662,.108],[.655,.1]].map(p=>new Ee(...p)),r=wt(new rs(s,96),t);r.rotation.x=Math.PI/2,e.add(r),e.add(wt(new hn(.66,96),new xi({color:131587,roughness:.08,clearcoat:1}),0,0,.103));let a=new Ft({map:i,transparent:!0,toneMapped:!1});e.add(wt(new hn(.64,96),a,0,0,.106));let o=wt(new dn(.06,.06,.07,32),t,.725,0,0);o.rotation.z=Math.PI/2,e.add(o);let l=new Bn,c=new Fi,u=90,d=(p,y)=>{let m=Math.sin(p);return[Math.cos(p)*(.8-y),m*(.86-y)]};for(let p=0;p<=u;p++){let y=p/u*Math.PI*2,m=d(y,0),g=d(y,.075);p?l.lineTo(...m):l.moveTo(...m),p?c.lineTo(...g):c.moveTo(...g)}l.holes.push(c);let h=new Cn(l,{depth:.62,bevelEnabled:!0,bevelSize:.015,bevelThickness:.02,bevelSegments:2});h.translate(0,0,-.31);let f=h.attributes.position;for(let p=0;p<f.count;p++){let y=f.getX(p),m=io.clamp((y+.8)/1.6,0,1),g=.7+.42*m;f.setZ(p,f.getZ(p)*g)}h.rotateY(-Math.PI/2),h.computeVertexNormals(),e.add(wt(h,n,0,0,-.74));for(let p of[-.34,-.2,.2,.34])e.add(kt(.075,.045,.03,it(263173),0,p,-1.535));return e.add(wt(new Mn(0,0,3,3),t)),{group:e,scr:a}}function Pp(i,e,t){let n=new et,s=Wt(512,64,(d,h,f)=>{d.fillStyle="#1a1a1f",d.fillRect(0,0,h,f),d.fillStyle="#060608";for(let p=0;p<f;p+=6)for(let y=p/6%2*3;y<h;y+=6)d.beginPath(),d.arc(y,p,1.9,0,7),d.fill()});s.wrapS=s.wrapT=es,s.repeat.set(4,1);let r=it(16777215,{map:s,roughness:.65,metalness:.4}),a=it(657932,{roughness:.15,metalness:.5});n.add(xn(3.5,.28,.3,.1,a,0,.16,0,8)),n.add(xn(3.4,.17,.03,.014,r,0,.165,.139)),n.add(kn(.36,.12,new Ft({map:i,transparent:!0,toneMapped:!1}),0,.175,.158)),n.add(kn(.4,.1,new Ft({map:e,transparent:!0,toneMapped:!1}),1.36,.175,.158));let o=new et;o.position.set(-1.25,0,-1.15),n.add(o),o.add(kn(.44,.11,new Ft({map:e,transparent:!0,toneMapped:!1}),0,.235,.478));let l=it(1184278,{roughness:.8});o.add(xn(.95,1.18,.95,.03,l,0,.71,0));for(let d of[-.36,.36])for(let h of[-.36,.36])o.add(wt(new dn(.05,.04,.12,16),it(13159638,{metalness:1,roughness:.2}),d,.06,h));let c=wt(new Zs(.3,40,16,0,6.3,0,1),it(2500141,{roughness:.35,metalness:.4}),0,.66,.36);c.rotation.x=Math.PI/2,c.scale.set(1.05,.55,1.05),o.add(c),o.add(wt(new Mn(.325,.026,12,60),it(3816002,{metalness:1,roughness:.3}),0,.66,.478));let u=[15073298,15329774,9211028,1776415].map((d,h)=>{let f=new et,p=it(d,{metalness:.75,roughness:.34});return f.add(xn(.5,.42,.5,.075,p,0,.22,0,6)),f.add(xn(.44,.03,.44,.014,it(526346,{roughness:.8}),0,.43,0)),f.add(kn(.34,.085,new Ft({map:h===1?t:e,transparent:!0,toneMapped:!1}),0,.2,.2515)),f.position.set([.35,1,1.62,.98][h],0,[-.95,-1.25,-.9,-.6][h]),f.rotation.y=[.35,-.15,-.5,.2][h],n.add(f),f});return{group:n,sub:o,cone:c,cubes:u}}function Dp(i){let e=new et,t=it(855312,{roughness:.28,metalness:.35}),n=new xi({color:15856115,roughness:.3,clearcoat:.6}),s=it(9278110,{metalness:1,roughness:.25}),r=[[0,.02],[.74,.02],[.79,.06],[.8,.2],[.78,.27],[.74,.3],[0,.3]].map(h=>new Ee(...h));e.add(wt(new rs(r,96),t));let a=wt(new hn(.735,90),n,0,.3015,0);a.rotation.x=-Math.PI/2,e.add(a);let o=wt(new Mn(.742,.009,8,96),s,0,.3,0);o.rotation.x=Math.PI/2,e.add(o),e.add(xn(.27,.012,.46,.006,it(1908002,{roughness:.4}),0,.305,-.42));let l=wt(new dn(.075,.075,.02,40),s,0,.31,-.18);e.add(l);let c=kn(.66,.165,new Ft({map:i,transparent:!0,toneMapped:!1}),0,.304,.29);c.rotation.set(-Math.PI/2,0,Math.PI/2),e.add(c);let u=wt(new hn(.018,20),new Ft({color:15073298,toneMapped:!1}),0,.3225,-.18);u.rotation.x=-Math.PI/2,e.add(u);let d=[-1,1].map(h=>{let f=new et;f.position.set(h*.52,.03,-.58);for(let p=0;p<3;p++){let y=new et;y.rotation.y=p*Math.PI*2/3,y.add(kt(.34,.008,.03,it(3947588),.17,0,0)),f.add(y)}return e.add(f),f});return{group:e,brushes:d}}function Ip(i){let e=new et,t=it(13027794,{metalness:.72,roughness:.36}),n=it(1118484,{roughness:.4});e.add(xn(.95,1.45,.95,.15,t,0,.8,0,8)),e.add(xn(.97,.12,.97,.05,n,0,.06,0)),e.add(xn(.99,.2,.99,.09,n,0,1.5,0,6)),e.add(kn(.62,.155,new Ft({map:i,transparent:!0,toneMapped:!1}),0,1.12,.4765));let s=kt(.7,.02,.7,it(0,{roughness:1}),0,1.602,0);e.add(s);let r=new et;r.position.set(0,1.61,-.4),r.add(xn(.8,.05,.8,.025,it(3882052,{roughness:.35,metalness:.5}),0,.02,.4)),r.add(xn(.3,.012,.12,.005,it(2763313,{roughness:.2}),0,.05,.66));let a=wt(new hn(.02,16),new Ft({color:15073298,toneMapped:!1}),0,.058,.66);return a.rotation.x=-Math.PI/2,r.add(a),e.add(r),{group:e,lid:r}}function Lp(i){let e=new et,t=it(15132910,{roughness:.42}),n=it(1052692,{roughness:.2}),s=Wt(1024,256,(o,l,c)=>{o.fillStyle="#e6e8ee",o.fillRect(0,0,l,c),o.fillStyle="#55575f";for(let u=14;u<c-6;u+=13)for(let d=6;d<l;d+=13)o.beginPath(),o.arc(d,u,3.1,0,7),o.fill()});e.add(wt(new dn(.56,.58,.82,64,1,!0),t,0,1.02,0)),e.add(wt(new dn(.58,.57,.6,64,1,!0),it(16777215,{map:s,roughness:.5}),0,.33,0)),e.add(wt(new dn(.53,.565,.07,64),n,0,1.46,0)),e.add(xn(.3,1.42,.12,.05,n,0,.74,.54));let r=wt(new Mn(.045,.008,8,30),new Ft({color:15073298,toneMapped:!1}),0,.3,.605);e.add(r);let a=kn(.5,.125,new Ft({map:i,transparent:!0,toneMapped:!1}),0,.86,.603);return a.rotation.z=Math.PI/2,e.add(a),{group:e}}var oi=3.6,In=2.3,Kn=.62;function Fp(i,e,t){let n=it(12159577,{roughness:.92,metalness:0}),s=it(8149559,{roughness:1}),r=it(16777215,{map:i,roughness:.92,metalness:0}),a=it(16777215,{map:e,roughness:.92,metalness:0}),o=it(16777215,{map:t,roughness:.92,metalness:0}),l=new et,c=.012,u=(y,m,g,v,A,M,E)=>{let _=kn(y,m,g,v,A,M);_.rotation.y=E,l.add(_);let x=kn(y,m,s,v,A,M);x.rotation.y=E+Math.PI,x.position.x-=Math.sin(E)*c,x.position.z-=Math.cos(E)*c,l.add(x)};u(oi,In,r,0,In/2,Kn/2,0),u(oi,In,r,0,In/2,-Kn/2,Math.PI),u(Kn,In,a,oi/2,In/2,0,Math.PI/2),u(Kn,In,a,-oi/2,In/2,0,-Math.PI/2);let d=[],h=(y,m,g,v,A,M)=>{let E=new et,_=new et;E.position.set(g,In,v),E.rotation.y=A,E.add(_),_.add(kt(y,.012,m,n,0,0,-m/2)),l.add(E),d.push({k:_,long:M})};h(Kn,.4,oi/2,0,Math.PI/2,!1),h(Kn,.4,-oi/2,0,-Math.PI/2,!1),h(oi,Kn/2,0,Kn/2,0,!0),h(oi,Kn/2,0,-Kn/2,Math.PI,!0);let f=kt(oi+.01,.004,.14,it(14268810,{roughness:.35}),0,In+.012,0);return l.add(f),{group:l,flaps:d,tape:f,solid:[a,a,o,n,r,r],set(y){for(let m of d){let g=m.long?y:io.clamp(y*1.7-0,0,1);m.k.rotation.x=g*2.35,m.k.position.y=m.long?.008:0}f.visible=y<.01}}}var pn=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),ft=(i,e,t)=>{let n=pn((t-i)/(e-i));return n*n*(3-2*n)},Xt=(i,e,t)=>i+(e-i)*t,_i=(i,e)=>{if(i<=e[0][0])return e[0][1];for(let t=1;t<e.length;t++)if(i<e[t][0]){let[n,s]=e[t-1],[r,a]=e[t],o=ft(n,r,i);return Array.isArray(s)?s.map((l,c)=>Xt(l,a[c],o)):Xt(s,a,o)}return e[e.length-1][1]},rr=[18.5,21.5,24,25,32,40,43,50,55,58,65,70,75,82],dS=["panel","light","board","ports","sound","cover"],sr=0,zh=8.5,Gh=15.5,ho=23,zc=32,qt=46;function Np(i,{reduced:e=!1}={}){let t=Math.min(innerWidth,innerHeight)<600||matchMedia("(pointer:coarse)").matches,n=new Jr({canvas:i,antialias:!0,powerPreference:"high-performance"});n.toneMapping=Xa,n.toneMappingExposure=1.05;let s=new Li;s.background=new rt(16777215),s.fog=new wa(16777215,14,30);let r=new ln(26,1,.1,260);{let P=new Li,j=(ee,W,ve,be,de,Ze,ot)=>{let gt=new It(new zt(ee,W),new Ft({color:new rt(Ze).multiplyScalar(ot),side:Gt}));gt.position.set(ve,be,de),gt.lookAt(0,0,0),P.add(gt)};P.background=new rt(5592410),j(10,5,0,8,1,16777215,5),j(2.4,9,-8,2,3,16777215,6),j(2.4,9,8.5,2,1,16777215,5),j(14,3,0,3,-9,16777215,3),j(5,2,2,2.4,10,16777215,1.4),j(30,30,0,-9,0,16777215,.9);let J=new Ps(n);s.environment=J.fromScene(P,.035).texture,s.environmentIntensity=1,J.dispose()}let a=new ws(16777215,1.7);a.position.set(-3,7,6),s.add(a,a.target);let o=new ws(16777215,1);o.position.set(5,4,-6),s.add(o,o.target);let l=new oo(new zt(90,40),{textureWidth:t?384:900,textureHeight:t?512:560,clipBias:.002,multisample:t?0:4,shader:{name:"WetFloor",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},uF:{value:26},uK:{value:.26}},vertexShader:"uniform mat4 textureMatrix; varying vec4 vUv; varying vec3 vW; void main(){ vUv=textureMatrix*vec4(position,1.); vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`uniform sampler2D tDiffuse; uniform vec3 color; uniform float uK,uF; varying vec4 vUv; varying vec3 vW;
        void main(){ vec2 u=vUv.xy/vUv.w; vec3 c=vec3(0.); float s=0.;
          for(int i=-5;i<=5;i++){ float f=float(i), k=exp(-f*f*.09); c+=texture2D(tDiffuse,u+vec2(f*.0011,f*.0062)).rgb*k; c+=texture2D(tDiffuse,u+vec2(-f*.0024,f*.0030)).rgb*k; s+=2.*k; }
          c=min(c/s,1.); float d=length(vW-cameraPosition); c=mix(vec3(1.),c,uK*smoothstep(uF,uF*.42,d));
          gl_FragColor=vec4(c,1.);
          #include <colorspace_fragment>
        }`}});l.rotation.x=-Math.PI/2,l.position.set(22,0,0),s.add(l);let c="",u=Wt(t?1600:2560,t?900:1440,(P,j,J,ee="")=>{li(P,ee,j/2,J*.42,j*(ee?.78:.62),J*.24,{weight:700,stretch:"ultra-expanded"})}),d=Wt(1024,96,(P,j,J,ee="")=>{li(P,ee,j/2,J*.54,j*.94,ee?74:60,{dark:"#f1f1f4",red:"#ff2433",weight:700,stretch:"expanded"})}),h=Wt(1280,800,(P,j,J,ee="")=>{P.fillStyle="#fff",P.fillRect(0,0,j,J);for(let W=0;W<26;W++){let ve=W/25,be=de=>J*(.7+.07*Math.sin(de*.0026+W*.1)+(ve-.5)*(-.1-.62*Math.pow(de/j,2.6)));P.beginPath(),P.moveTo(0,J);for(let de=0;de<=j;de+=16)P.lineTo(de,be(de));P.lineTo(j,J),P.fillStyle=`rgba(${200+50*ve},${20*ve},${18+22*ve},.085)`,P.fill(),P.beginPath();for(let de=0;de<=j;de+=16)P.lineTo(de,be(de));P.lineWidth=2,P.strokeStyle=`rgba(${200+40*ve},0,20,.4)`,P.stroke()}P.fillStyle="#0b0b0c",uo(P,"10:09",74,150,460,190,{weight:600,align:"left",stretch:"normal"}),li(P,ee,j-(ee?350:300),152,ee?560:440,ee?110:120,{weight:700}),P.fillStyle="rgba(255,255,255,.7)",P.beginPath(),P.roundRect(j/2-440,J-196,880,164,50),P.fill(),["#0b0b0c","#e60012","#ffffff","#0b0b0c","#e60012","#ffffff"].forEach((W,ve)=>{let be=j/2-402+ve*139,de=J-168,Ze=W==="#ffffff"?"#e60012":"#fff";P.fillStyle=W,P.beginPath(),P.roundRect(be,de,108,108,30),P.fill(),P.fillStyle=Ze,P.beginPath(),ve%3===0?P.arc(be+54,de+54,22,0,7):ve%3===1?(P.moveTo(be+42,de+32),P.lineTo(be+76,de+54),P.lineTo(be+42,de+76)):P.roundRect(be+32,de+32,44,44,10),P.fill()})}),f=Wt(1024,1024,(P,j,J,ee="")=>{P.save(),P.scale(j/640,J/640),P.fillStyle="#060607",P.beginPath(),P.arc(320,320,320,0,7),P.fill(),P.lineCap="round",P.lineWidth=22,[["#ff1a2c",.78,294],["#ffffff",.58,263],["#85858d",.86,232]].forEach(([ve,be,de])=>{P.strokeStyle=ve+"33",P.beginPath(),P.arc(320,320,de,0,7),P.stroke(),P.strokeStyle=ve,P.beginPath(),P.arc(320,320,de,-Math.PI/2,-Math.PI/2+be*Math.PI*2),P.stroke()}),P.fillStyle="#fff",uo(P,"10:09",320,286,340,150,{weight:600,stretch:"normal"}),li(P,ee,320,404,ee?290:240,ee?46:60,{dark:ee?"#ff3b46":"#fff",red:"#ff2433",weight:650}),P.restore()}),p=Wt(192,64,(P,j,J,ee="bt")=>{P.fillStyle="#ff2a2a";let W=(be,de)=>{let Ze=[[4,0,22,5],[24,4,5,22],[24,30,5,22],[4,51,22,5],[0,30,5,22],[0,4,5,22],[4,25,22,5]];de.split("").forEach((ot,gt)=>{ot==="1"&&P.fillRect(be+Ze[gt][0],4+Ze[gt][1],Ze[gt][2],Ze[gt][3])})},ve={b:"0011111",t:"0001111",4:"0110011",0:"1111110"," ":"0000000"};(" "+ee+" ").slice(0,4).split("").forEach((be,de)=>W(8+de*45,ve[be]||ve[" "]))}),y=Wt(768,192,(P,j,J,ee="")=>{li(P,ee,j/2,J/2,j*.96,ee?140:112,{dark:"#fff",red:"#fff",weight:700})}),m=Wt(1024,256,(P,j,J,ee="")=>{li(P,ee,j/2,J/2,j*.96,ee?190:150,{weight:700})}),g=(P,j,J)=>{P.fillStyle="#b98a59",P.fillRect(0,0,j,J);let ee=11;for(let W=0;W<2600;W++){ee=ee*16807%2147483647;let ve=ee%j,be=(ee>>9)%J;P.fillStyle=W%2?"rgba(70,40,15,.10)":"rgba(255,230,190,.10)",P.fillRect(ve,be,14,1.4)}},v="#1c130b",A=(P,j,J,ee)=>{P.strokeStyle=P.fillStyle=v,P.lineWidth=ee*.05;let W=ve=>j+ve*ee*1.25;for(let ve=0;ve<3;ve++)P.strokeRect(W(ve),J,ee,ee);for(let ve of[.3,.7])P.beginPath(),P.moveTo(W(0)+ee*ve,J+ee*.14),P.lineTo(W(0)+ee*(ve+.16),J+ee*.4),P.lineTo(W(0)+ee*(ve-.16),J+ee*.4),P.fill(),P.fillRect(W(0)+ee*(ve-.05),J+ee*.38,ee*.1,ee*.36);P.fillRect(W(0)+ee*.12,J+ee*.8,ee*.76,ee*.06),P.beginPath(),P.moveTo(W(1)+ee*.28,J+ee*.14),P.lineTo(W(1)+ee*.72,J+ee*.14),P.quadraticCurveTo(W(1)+ee*.72,J+ee*.56,W(1)+ee*.54,J+ee*.58),P.lineTo(W(1)+ee*.54,J+ee*.8),P.lineTo(W(1)+ee*.7,J+ee*.86),P.lineTo(W(1)+ee*.3,J+ee*.86),P.lineTo(W(1)+ee*.46,J+ee*.8),P.lineTo(W(1)+ee*.46,J+ee*.58),P.quadraticCurveTo(W(1)+ee*.28,J+ee*.56,W(1)+ee*.28,J+ee*.14),P.fill(),P.beginPath(),P.arc(W(2)+ee*.5,J+ee*.5,ee*.36,Math.PI,0),P.fill(),P.fillRect(W(2)+ee*.47,J+ee*.45,ee*.06,ee*.36)},M=Wt(1440,920,(P,j,J,ee="")=>{g(P,j,J),li(P,ee,j/2,J*.37,j*(ee?.82:.74),250,{dark:v,weight:800,stretch:"ultra-expanded"}),P.fillStyle=v,P.fillRect(90,J*.66,j-180,5),uo(P,"55\u2033  4K UHD LED TV",90,J*.78,720,62,{weight:700,align:"left"}),P.font='500 28px "Hanken Grotesk",sans-serif',P.fillText("3840 x 2160   DVB-T2/C/S2   CI+",92,J*.865),A(P,j-470,J*.72,108)}),E=Wt(256,920,(P,j,J,ee="")=>{g(P,j,J),P.fillStyle=v,P.save(),P.translate(j*.5,J*.36),P.rotate(-Math.PI/2),li(P,ee,0,0,J*.56,110,{dark:v,weight:800,stretch:"expanded"}),P.restore(),P.fillStyle=v;let W=34,ve=5;for(;W<j-34;){ve=ve*16807%2147483647;let be=2+ve%6;P.fillRect(W,J*.74,be,150),W+=be+2+(ve>>5)%5}}),_=Wt(1440,256,(P,j,J)=>{g(P,j,J),P.fillStyle="rgba(224,192,146,.9)",P.fillRect(0,J/2-30,j,60),P.fillStyle="rgba(60,35,12,.6)",P.fillRect(0,J/2-1.5,j,3)}),x=[u,d,h,f,y,m,M,E],S=wp(u),D=S.uniforms,T=Tp(S,d,t),R=T.L,I=fn/2+.36;s.add(T.group);let L=new et;T.group.children.slice().forEach(P=>L.add(P)),L.position.y=I,T.group.add(L);let N=new It(new zt(9,5.6),new en({transparent:!0,depthWrite:!1,blending:js,toneMapped:!1,uniforms:{uK:{value:0}},vertexShader:"varying vec2 u; void main(){u=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u; uniform float uK; void main(){ float d=length(u*vec2(1.,1.05)); float a=pow(clamp(1.-d,0.,1.),2.2); vec3 c=mix(vec3(.10,.09,.50),vec3(.42,.05,.30),smoothstep(-.6,.7,u.x)); gl_FragColor=vec4(c*a*uK,1.);} "}));N.visible=!1;let B=rr.map(P=>{let j=P/55,J=(Dn+.07)*j,ee=(fn+.07)*j,W=.011,ve=new Ft({color:0,transparent:!0,toneMapped:!1}),be=new et,de=(Ze,ot,gt,Jt)=>{let gs=new It(new zt(Ze,ot),ve);gs.position.set(gt,Jt,0),be.add(gs)};return de(J,W,0,0),de(J,W,0,ee),de(W,ee,-J/2,ee/2),de(W,ee,J/2,ee/2),be.position.set(0,.3*j,-.12),be.userData.m=ve,s.add(be),be}),Y=Cp(h),G=Rp(f),Z=Pp(p,y,m),V=Dp(m),ne=Ip(m),te=Lp(y);for(let P of[Y,G,Z,V,ne,te])s.add(P.group);let ue=Wt(256,256,P=>{let j=P.createRadialGradient(128,128,0,128,128,128);for(let J=0;J<=10;J++)j.addColorStop(J/10,`rgba(0,0,0,${Math.pow(1-J/10,1.7)})`);P.fillStyle=j,P.fillRect(0,0,256,256)}),De=()=>{let P=new It(new zt(1,1),new Ft({map:ue,transparent:!0,depthWrite:!1,toneMapped:!1,fog:!1}));return P.rotation.order="YXZ",P.rotation.x=-Math.PI/2,P.position.y=.004,P.renderOrder=1,s.add(P),P},X=Object.fromEntries(["tv","tab","wat","bar","sub","vac","bin","pur","box"].map(P=>[P,De()])),xe=[0,1,2,3].map(De),pe=(P,j,J,ee,W,ve,be,de=0)=>{P.visible=j&&be>.01,P.visible&&(P.position.x=J,P.position.z=ee,P.scale.set(W,ve,1),P.rotation.y=de,P.material.opacity=be)},Ge=19,$=36.4,me=-2.6,je=2.08,we=t?.15:.115,Ye=[];for(let P=me;P<=je;P+=we)for(let j=Ge+(P/we&1?we/2:0);j<=$;j+=we)Ye.push(j+(Math.random()-.5)*.03,.012,P+(Math.random()-.5)*.03);let Pe={x0:29.6,x1:34.3,z0:1.5,dz:-1.22,n:3};Pe.len=Pe.x1-Pe.x0;let se={uT:{value:0},uAmp:{value:0},uS:{value:-1},uK:{value:1},uPx:{value:1}},Te=new Ot;Te.setAttribute("position",new yt(Ye,3));let fe=new Gs(Te,new en({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:se,vertexShader:`uniform float uT,uAmp,uS,uPx; varying float vA; varying vec3 vC;
      void main(){ vec3 p=position; vec2 d=p.xz-vec2(${ho.toFixed(1)}+.0,.0); float r=length(d*vec2(.72,1.)); float w=sin(r*7.-uT*6.5)*exp(-r*.32);
        float near=smoothstep(7.5,3.5,abs(p.x-${ho.toFixed(1)}-.3)); p.y+=max(w,0.)*.30*uAmp*near;
        vA=.46+.54*max(w,0.)*uAmp*near; vC=mix(vec3(.42),vec3(.90,.0,.07),smoothstep(.02,.45,max(w,0.)*uAmp*near));
        float row=floor((p.z-${Pe.z0.toFixed(2)})/(${Pe.dz.toFixed(2)})+.5); float inside=step(-.5,row)*step(row,${(Pe.n-1).toFixed(1)}+.5)*step(${(Pe.x0-.8).toFixed(2)},p.x)*step(p.x,40.);
        float dir=mod(row,2.); float s=row*${Pe.len.toFixed(2)}+(dir<.5? p.x-${Pe.x0.toFixed(2)} : ${Pe.x1.toFixed(2)}-p.x);
        if(row<.5) s=p.x-${Pe.x0.toFixed(2)};
        vA*=1.-step(abs(p.x-23.),1.95)*step(-1.85,p.z)*step(p.z,.42); vA*=1.-inside*smoothstep(s-.05,s+.25,uS);
        vA*=smoothstep(${Ge.toFixed(1)},${(Ge+2).toFixed(1)},p.x)*smoothstep(${$.toFixed(1)},${($-1.6).toFixed(1)},p.x);
        vec4 m=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*m; gl_PointSize=uPx*(.038+.03*max(w,0.)*uAmp*near)/-m.z; }`,fragmentShader:"varying float vA; varying vec3 vC; uniform float uK; void main(){ vec2 q=abs(gl_PointCoord-.5); float d=q.x+q.y; if(d>.5) discard; gl_FragColor=vec4(vC,vA*uK); }"}));fe.frustumCulled=!1,s.add(fe);let Ne=Fp(M,E,_);s.add(Ne.group);let Ie=t?44:74,Je=new zs(new _n(oi,In,Kn),Ne.solid,Ie);Je.frustumCulled=!1,s.add(Je);let Ve=new et;{let P=new Ft({color:15073298,toneMapped:!1,transparent:!0});Ve.userData.m=P;let j=(J,ee,W,ve)=>Ve.add(new It(new _n(J,ee,.05),P).translateX(W).translateY(ve));j(.05,3.1,-1.05,1.55),j(.05,3.1,1.05,1.55),j(2.15,.05,0,3.1)}s.add(Ve);let ht=new Js(16719920,0,5,1.6);s.add(ht);let at=[[0,[sr,1.1,0,0,.05,3.35,2.6]],[1,[sr,1.2,0,0,.09,4,3]],[2,[sr,1.25,0,0,.15,4.6,3.3]],[3,[sr,1.25,0,0,.12,4.4,3.2]],[3.8,[sr,1.42,0,0,.035,5.5,3.5]],[5,[sr,1.42,0,0,.035,5.5,3.5]]],mt=[[-1,[0,0,0,0,.15,4.6,3.3]],[-.35,[0,.02,-.2,0,.2,5.3,3.5]],[.12,[0,.02,-.2,.02,.2,5.2,3.5]],[.55,[0,.05,.9,.06,.1,3.9,2.6]],[.9,[0,.05,.8,.06,.1,3.8,2.6]],[1.4,[0,.02,.1,.1,.12,3.8,2.6]],[1.9,[0,.02,.1,.06,.12,3.7,2.5]],[2.4,[.08,-.02,-.6,.06,.1,3,2.1]],[2.85,[.15,-.05,-.6,-.02,.08,2.6,1.9]],[3.3,[.55,-.42,-.5,-.34,.12,1.5,1]],[3.85,[.62,-.42,-.5,-.02,.14,1.45,.95]],[4.35,[0,-.42,-.6,.05,.03,3.4,1.9]],[4.85,[0,-.42,-.6,.16,.03,3.3,1.9]],[5.45,[.12,-.8,.05,.16,.05,1.35,.9]],[6.1,[.1,-.8,.05,-.02,.05,1.3,.86]],[7,[0,0,0,0,.12,4.4,3.2]]],H=[[0,[zh,1.12,0,0,.09,3,2.3]],[.8,[zh,1.12,0,-.08,.09,2.9,2.25]],[1.12,[Gh,1.18,-.3,0,.06,2.5,2.4]],[1.8,[Gh,1.18,-.3,.06,.06,2.4,2.3]],[2.12,[ho,.75,-.4,.14,.22,4.6,2.9]],[2.8,[ho,.75,-.4,-.12,.24,4.4,2.8]],[3.14,[zc,.55,0,.1,.42,5.6,3.6]],[4,[zc,.55,0,-.06,.4,5.6,3.6]]],ce=[[-.6,[qt+.1,1.05,0,0,.13,7,3.7]],[.55,[qt+.1,1.05,0,0,.13,6.6,3.6]],[1.05,[qt,1.2,0,0,.08,4.1,3]],[1.7,[qt,1.2,0,.05,.08,4,2.9]],[2.05,[qt,2,0,.3,.22,5,5]],[2.45,[qt,1.9,0,.32,.26,5,5]],[2.95,[qt,1.2,0,.22,.16,4.7,3.3]],[3.35,[qt+1.2,1.1,0,-.85,.3,8.2,5.2]],[4.05,[qt+.6,1.1,0,-.95,.28,7.4,4.8]],[4.8,[qt+.4,1.2,0,-.8,.22,6.4,4.3]],[5.3,[qt,2.6,0,-.34,.14,13,7.6]],[6,[qt,3,0,-.16,.1,17,9.2]]],ge=0,z=!1,U=0,Ae=1,Me=1,Re=[0,0,1,1],C=null,b=P=>{let j=getComputedStyle(document.documentElement),J=ot=>parseFloat(j.getPropertyValue(ot))||0,ee=Ae<Me&&Ae<=1100,W=C?C.length:0,ve=Math.min(Math.floor(Math.max(P,0)/2),W-1),be=Math.min(ve+1,W-1),de=ft(2*ve+1,2*ve+2,P),Ze=ot=>C[ve][ot]+(C[be][ot]-C[ve][ot])*de;if(ee){let ot=.07+pn(J("--sat")/Me,0,.15);Re=[0,ot,1,W?pn(Ze(0)/Me-ot-.015,.15,.5):.5]}else if(Ae>900){let ot=pn(80/Me,.06,.16);Re=[.36,ot,.615,.97-ot]}else{let ot=W?pn(Ze(1)/Ae+.015,.4,.6):.44;Re=[ot,.13,1-ot-J("--sar")/Ae,.84]}},q=()=>{Ae=i.clientWidth||innerWidth,Me=i.clientHeight||innerHeight;let P=devicePixelRatio||1,j=pn(P,1.5,2),J=P>1.4?1.35:1,ee=z&&ge?Math.max(J,j*[1,.82,.66][ge]):j;n.setPixelRatio(ee),n.setSize(Ae,Me,!1),b(0),r.aspect=Ae/Me,se.uPx.value=Me*ee/(2*Math.tan(r.fov*Math.PI/360))};q(),addEventListener("resize",q);let he=l.onBeforeRender;l.onBeforeRender=(...P)=>{(!ge||!z||U++%2===0)&&he.apply(l,P)};let le=P=>{let[j,J,ee,W,ve,be,de]=P,Ze=Math.tan(r.fov*Math.PI/360),ot=Math.max(de/(2*Ze*Re[3]),be/(2*Ze*r.aspect*Re[2]));r.position.set(j+Math.sin(W)*Math.cos(ve)*ot,J+Math.sin(ve)*ot,ee+Math.cos(W)*Math.cos(ve)*ot),r.position.y<.12&&(r.position.y=.12),r.lookAt(j,J,ee);let gt=Re[0]+Re[2]/2-.5,Jt=Re[1]+Re[3]/2-.5;r.setViewOffset(Ae,Me,-gt*Ae,-Jt*Me,Ae,Me),r.updateMatrixWorld(),s.fog.near=ot+5,s.fog.far=ot+22,l.material.uniforms.uF.value=ot*1.9,a.position.set(j-3,7,6),a.target.position.set(j,.8,0),o.position.set(j+5,4,-6),o.target.position.set(j,.8,0)},ye=(P,j,J=j)=>{for(let ee of P.userData.mats)ee.color.copy(ee.userData.c).multiplyScalar(j),ee.envMapIntensity=ee.userData.env*j,ee.userData.e!==void 0&&ee.emissive&&(ee.emissiveIntensity=ee.userData.e*J)},Ce=-9,ae=-1,oe=0,Le=new bt,He=new k,F=new ri,re=new k(1,1,1),_e={renderer:n,camera:r,scene:s,setBrand(P,j=!0){c=P,x.forEach(J=>J.redraw(c)),j&&(Ce=oe)},powerOn(){ae=oe},get level(){return ge},set level(P){ge=pn(P,0,2),q()},motion(P){P!==z&&(z=P,ge&&q())},fit(P){C=P},frame(P,j){b(P),oe+=e?0:j;let J=oe;D.uT.value=J+4,D.uPulse.value=e?9:J-Ce,D.uOn.value=e?1:ae<0?0:pn((J-ae)*.9,0,3);let ee=P<5?-1:P<6?Xt(-.9,0,P-5):pn(P-6)*4,W=P<7?-1:P<8?Xt(-.95,0,P-7):pn(P-8)*6,ve=P<=5?_i(P,at):null;if(P>5&&P<7){let ze=at[at.length-1][1],Ke=_i(Math.max(ee,0),H),nt=ft(5,5.95,P);ve=P<6?ze.map((Dt,Be)=>Xt(Dt,Ke[Be],nt)):Ke}if(P>=7){let ze=_i(W,ce).slice();Re[2]===1&&(ze[5]*=Xt(1.2,1,ft(.6,1,W)));let Ke=H[H.length-1][1],nt=ft(7,7.95,P);ve=P<8?Ke.map((Dt,Be)=>Xt(Dt,ze[Be],nt)):ze}let be=P>6.4,de=pn(P-2),Ze=(de-.13)/.125,ot=pn(Ze,0,6),gt=ft(-.85,-.2,Ze)*(1-ft(4.85,5.4,Ze)),Jt=T.group;Jt.visible=P<6||be,Jt.position.x=be?qt:sr;let gs=P>3&&P<6.4?_i(P,[[3,55],[3.75,18.5],[4.05,18.5],[4.9,82],[5,82]]):55,Io=rr.length,Ns=gs;if(P>4&&P<5){let ze=pn((P-4.04)/.84)*(Io-1),Ke=Math.floor(ze),nt=ze-Ke;Ns=Xt(rr[Ke],rr[Math.min(Ke+1,Io-1)],ft(.35,.95,nt))}let dr=Ns/55;Jt.scale.setScalar(dr);let qi=W>0?_i(W,[[1.6,0],[1.98,2.42],[2.08,2.42],[2.46,0]]):0,oa=be?0:gt*.12;Jt.position.y=qi+oa,Jt.rotation.y=be?_i(W,[[.6,0],[1.05,-.42],[1.6,.34],[1.92,0]]):_i(P,[[0,-.44],[1,-.62],[2,-.8],[2.14,-.86],[2.21,-.52],[2.32,-.42],[2.5,-.3],[2.62,-.34],[2.72,-.26],[2.82,-.4],[2.88,-.44],[3,-.55],[3.7,0]]),P>2&&P<3&&(ve=_i(Ze,mt),He.set(ve[0],ve[1]+I,ve[2]).applyAxisAngle(sn.DEFAULT_UP,Jt.rotation.y),ve=[He.x+Jt.position.x,He.y+Jt.position.y,He.z,...ve.slice(3)],ve[3]+=_i(Ze,[[-.35,0],[.55,-.12],[6.1,-.12],[7,0]])),le(ve);let Ai=dS.map((ze,Ke)=>ft(Ke-.08,Ke+.3,Ze)*(1-ft(Ke+.85,Ke+1.15,Ze))),Xi={panel:Ai[0],light:Ai[1],board:Math.max(Ai[2],Ai[3]),sound:Ai[4],cover:Ai[5]},ti=(ze,Ke,nt=0,Dt=0)=>{R[ze].position.set(Dt,nt,Ke)},la=1-ft(4.8,5.35,Ze),xs=ze=>ft(ze,ze+.42,Ze)*la,Us=1-.45*ft(.2,.6,Ze)*la;ti("frame",gt*1.5*Us,xs(.88)*4.2),ti("panel",-.012+gt*1.05,xs(.95)*4),ti("diffuser",-.03+gt*.45,xs(1.3)*3.6),ti("light",-.045+gt*-.02,xs(1.92)*3.6),ti("board",-.075+gt*-.7,0),ti("sound",-.075+gt*Xt(-1.12,-.62,xs(3.95)),0),ti("cover",-.09+gt*-1.62,0),R.board.scale.z=Xt(.1,1,gt);for(let ze of["diffuser","light","board","sound"])R[ze].visible=gt>.004;let ca=1-ft(.1,.5,Ze),Lo=1-.55*gt*(1-ca*.75);for(let ze of["frame","diffuser","light","board","sound","cover"]){let Ke=ze==="diffuser"?Xi.light:ze==="frame"?Xi.cover:Xi[ze];ye(R[ze],Xt(Lo,ze==="sound"?5.5:1.1,Ke),Xt(gt<.01?0:.16+.5*ca,1,Ke))}R.glowMat.color.setHex(16777215).multiplyScalar(gt*(.1+.4*ca+.8*Xi.light)),R.board.userData.portMat.emissiveIntensity=Ai[3]*(.24+.12*Math.sin(J*5)),D.uDim.value=1,D.uPix.value=ft(.28,.5,Ze)*(1-ft(.78,.95,Ze)),R.board.userData.main.position.z=.03+Xi.board*.1,R.feet.position.y=-gt*0;let Fo=Math.pow(Math.max(0,Math.sin(J*7.2)),3);R.cones.forEach((ze,Ke)=>ze.scale.setY(.7+Xi.sound*Fo*.5)),D.uHome.value=0,N.material.uniforms.uK.value=(1-gt*.8)*pn(D.uOn.value*1.4)*(be?_i(W,[[1.6,1],[2.1,0]]):1);let No=ft(3.55,3.95,P)*(1-ft(4.98,5.25,P));B.forEach((ze,Ke)=>{ze.visible=No>.01,ze.userData.m.opacity=No*(rr[Ke]>Ns+.2?.3:0)});let En=W>-.62,Kt=ee,wn=Y.group;if(wn.visible=P>5&&(Kt<1.7||En),!En){let ze=pn((Kt+.55)/1.05);wn.position.set(zh,1.12+Math.sin(J*.9)*.025,0),wn.scale.setScalar(1),wn.rotation.set(Xt(.55,-.06,ft(0,1,ze)),Xt(-3,-.42,ft(0,1,ze))+ft(.6,1.1,Kt)*.5,Xt(-.75,.06,ft(0,1,ze))),Y.scr.color.setScalar(ft(.02,.3,Kt))}let w=G.group;if(w.visible=P>5.4&&(Kt>.3&&Kt<2.6||En),!En){let ze=pn((Kt-.55)/.85);w.position.set(Gh,1.18+Math.sin(J*.8+1)*.025,0),w.scale.setScalar(1.18),w.rotation.set(Xt(-.5,.1,ft(0,1,ze)),Xt(2.35,-.5,ft(0,1,ze))+ft(1.55,2.1,Kt)*.4,Xt(.4,-.1,ft(0,1,ze))),G.scr.opacity=ft(.95,1.25,Kt)}let O=Z.group,ie=ft(1.85,2.2,Kt)*(1-ft(2.75,3.05,Kt));O.visible=P>5.4&&Kt>1.2&&!En||En,En||(O.position.set(ho,0,0),O.scale.setScalar(1));let Q=ie*Math.pow(Math.max(0,Math.sin(J*6.5)),4);Z.cone.scale.y=.55+Q*.35,Z.cubes.forEach((ze,Ke)=>{let nt=En?0:ie*Math.pow(Math.max(0,Math.sin(J*6.5-Ke*.9)),2);ze.position.y=nt*.16,ze.scale.set(1-nt*.03,1+nt*.05,1-nt*.03)}),fe.visible=P>5.4&&P<7.7,se.uT.value=J,se.uAmp.value=ie,se.uK.value=1-ft(7.2,7.6,P);let K=V.group,Oe=Pe.len*Pe.n,$e=_i(Kt,[[2.95,-3.2],[3.12,0],[3.95,Oe-1.2],[4,Oe]])+(P>7?(P-7)*14:0);if(!En){let ze=pn(Math.floor($e/Pe.len),0,Pe.n-1),Ke=$e-ze*Pe.len,nt=ze%2,Dt=nt?Pe.x1-Ke:Pe.x0+Ke,Be=Pe.z0+ze*Pe.dz,$t=nt?Math.PI/2:-Math.PI/2,xt=.42;if(ze<Pe.n-1&&Ke>Pe.len-xt){let Tn=(Ke-Pe.len+xt)/(2*xt);Be+=Pe.dz*ft(0,1,Tn),$t+=(nt?-1:1)*Math.PI*ft(0,1,Tn)}if(ze>0&&Ke<xt){let Tn=.5+Ke/(2*xt);Be-=Pe.dz*(1-ft(0,1,Tn)),$t-=(nt?1:-1)*Math.PI*(1-ft(0,1,Tn))*-1}K.position.set(Dt,0,Be),K.rotation.y=$t,K.scale.setScalar(.82)}if(K.visible=P>5.8&&(Kt>2.4||En),se.uS.value=Kt>2.7?$e:-5,V.brushes.forEach((ze,Ke)=>{ze.rotation.y=(Ke?1:-1)*($e*4+J*3)}),ne.group.visible=te.group.visible=Kt>2.2&&P<7.8,ne.group.position.set(zc+1.9,0,-2.75),te.group.position.set(zc-.3,0,-2.85),te.group.scale.setScalar(.92),ne.group.scale.setScalar(.92),ne.lid.rotation.x=-1.25*ft(3.45,3.62,Kt)*(1-ft(3.86,3.98,Kt)),En){let ze=ft(.62,1.05,W),Ke=ze*ze,nt=W<1.1;for(let Dt of[Y,G,Z,V])Dt.group.visible=nt;wn.position.set(qt+2.55+Ke*6,.52,1),wn.scale.setScalar(.62),wn.rotation.set(-.2,-.35,0),Y.scr.color.setScalar(1),w.position.set(qt+1.35+Ke*7,.5,1.75),w.scale.setScalar(.46),w.rotation.set(-.12,-.25,0),G.scr.opacity=1,O.position.set(qt-2.15-Ke*7,0,.95),O.scale.setScalar(.62),K.position.set(qt-.1-Ke*8,0,2),K.scale.setScalar(.5),K.rotation.y=.6}let Ue=Ne.group,We=ft(1.55,1.98,W);if(Ue.visible=W>1.5&&W<3.02,Ue.position.set(qt+(1-We)*9,0,0),Ne.set(1-ft(2.52,2.86,W)),be&&W>2.5&&(Jt.visible=!1),be&&W>2.2?R.feet.visible=W<2.2:R.feet.visible=!0,Je.visible=W>2.98,Je.visible){let ze=(W-3)*2.2,Ke=Be=>ft(0,1,pn((W-4.75-Be%9*.035)/.62)),nt=t?4:6,Dt=4;for(let Be=0;Be<Ie;Be++){let $t=qt-Math.ceil(Be/2)*(Be%2?1:-1)*1.5*ft(3,3.45,W+(Be<1?1:0)),xt=Ke(Be),Tn=ft(3,3.4,W),on=Be%nt,fr=Math.floor(Be/nt)%Dt,Ei=Math.floor(Be/(nt*Dt)),Yi=qt+(on-(nt-1)/2)*(oi+.05),Et=In/2+fr*(In+.015),jt=-Ei*(Kn+.06)-.4,Gn=$t-ze%1.5*1,Lt=Be>0&&W<3.02?-50:0;He.set(Xt(Gn,Yi,xt),Xt(In/2,Et,xt)+Math.sin(xt*Math.PI)*1.6,Xt(0,jt,xt)+Lt),F.setFromAxisAngle(sn.DEFAULT_UP,Xt(Tn*Math.PI/2*-1,0,xt)),Le.compose(He,F,re),Je.setMatrixAt(Be,Le)}Je.instanceMatrix.needsUpdate=!0}let tt=ft(3.85,4.15,W)*(1-ft(4.72,4.95,W));Ve.visible=tt>.01,Ve.position.set(qt+.2,0,0),Ve.scale.set(2.1,1,1),Ve.rotation.y=Math.PI/2,Ve.userData.m.opacity=tt,ht.position.set(qt+.2,1.6,1.4*Math.sin(J*2.4)),ht.intensity=tt*26;let lt=Jt.position.x,Mt=Jt.position.y,Qe=1/(1+Mt*1.6),pt=O.scale.x;return pe(X.tv,Jt.visible,lt,Jt.position.z,4.3*dr*(1+Mt*.25),(1.1+gt*3.4)*dr,(.42-gt*.12)*Qe,Jt.rotation.y),pe(X.tab,wn.visible,wn.position.x,wn.position.z,3*wn.scale.x,1.2*wn.scale.x,En?.34:.22,0),pe(X.wat,w.visible,w.position.x,w.position.z-.5*w.scale.x,2.1*w.scale.x,1.6*w.scale.x,En?.32:.22,0),pe(X.bar,O.visible,O.position.x,O.position.z+.02,4.3*pt,.85*pt,.5),pe(X.sub,O.visible,O.position.x-1.25*pt,O.position.z-1.15*pt,1.75*pt,1.75*pt,.5),pe(X.vac,K.visible,K.position.x,K.position.z,2.15*K.scale.x,2.15*K.scale.x,.55),pe(X.bin,ne.group.visible,ne.group.position.x,ne.group.position.z,1.65,1.65,.5),pe(X.pur,te.group.visible,te.group.position.x,te.group.position.z,1.8,1.8,.45),pe(X.box,Ue.visible,Ue.position.x,0,4.9,1.7,.5),xe.forEach((ze,Ke)=>{let nt=ft(5.1,5.7,W);Ke===0?pe(ze,Je.visible,qt,-.5,30,3.4,.42*nt):pe(ze,!1)}),n.render(s,r),{sz:Ns,seg:ot,ex:gt,r:ee,p:W}}};return x.forEach(P=>P.redraw(c)),_e}var jr={en:{title:"Jaynics: electronics made under your brand",desc:"Jaynics sources and supplies TVs, tablets, wearables, audio and home appliances under your brand name. OEM and ODM from Taiwan since 2002.",skip:"Skip to the products",menu:"Menu",close:"Close","nav.parts":"TVs","nav.range":"Range","nav.process":"How it works","nav.company":"Company","nav.catalogue":"Catalogue","nav.quote":"Request a quote","hero.h":"Put your name on it.","hero.p":"We get TVs, tablets, wearables, audio and home appliances made for other brands. Type yours and watch it appear.","show.label":"Product highlights","show.pause":"Pause the moving banner","show.play":"Play the moving banner","show.0":"82 inches, 4K, streaming built in.","show.1":"Android on 10.1 inches, in black or white.","show.2":"Calls, sleep and heart rate on your wrist.","show.3":"A soundbar and a subwoofer, no cable between them.","show.4":"140 m\xB3 of clean air an hour.","hero.label":"Your brand name","hero.ph":"Your brand","hero.browse":"Browse {n} products","hero.hint":"Scroll to take the TV apart","parts.h":"Every part is a choice.","parts.p":"It carries your name, so you decide what goes inside.","parts.0.h":"Panel","parts.0.p":"14 sizes from 18.5 to 82 inches, in HD, Full HD or 4K UHD.","parts.1.h":"Backlight","parts.1.p":"LED backlight on every model, rated for 30,000 hours.","parts.2.h":"System","parts.2.p":"Android TV, VIDAA with Netflix and YouTube built in, or a plain TV with no smart system.","parts.3.h":"Tuner and ports","parts.3.p":"DVB-T2, C and S2 with a CI+ slot, plus HDMI and USB. Some models add a DVD player or 12 V power.","parts.4.h":"Sound","parts.4.p":"Two full-range speakers, up to 8 W each.","parts.5.h":"Frame and logo","parts.5.p":"Your logo goes here. The on-screen menu comes in seven languages.","sizes.h":"Fourteen sizes from one supplier.","sizes.p":"{n} TVs to start from. 4K UHD begins at 43 inches.","sizes.a":"See all {n} TVs","sizes.as":"Available as","range.0.h":"Tablets","range.0.p":"7 and 10.1 inch Android tablets with Wi-Fi, some with a 3G or 4G SIM slot.","range.0.a":"See {n} tablets","range.1.h":"Watches and trackers","range.1.p":"Heart rate, sleep and step tracking, with call and message alerts on the wrist.","range.1.a":"See {n} wearables","range.2.h":"Soundbars and speakers","range.2.p":"Soundbars with HDMI ARC or a wireless subwoofer, and small Bluetooth speakers that pair up for stereo.","range.2.a":"See {n} audio products","range.3.h":"Home appliances","range.3.p":"Robot vacuums, air purifiers with HEPA filters, bins that open on their own, and a double-blade mixer.","range.3.a":"See {n} appliances","proc.h":"From first message to your warehouse.","proc.0.h":"Sourcing","proc.0.p":"Tell us what you need and the price you have to hit. We have over 20 years of factory contacts to find it.","proc.1.h":"OEM and ODM","proc.1.p":"Put your brand on one of our models, or have a product made to your specification.","proc.2.h":"Your packaging","proc.2.p":"Our artwork team designs the gift box, carton, manual and warranty card, and gets the manual translated for your market.","proc.3.h":"Production tracking","proc.3.p":"We follow your order from the first material check to the finished goods, so problems show up before shipping.","proc.4.h":"Quality control","proc.4.p":"We can arrange inspections with accredited bodies such as VDE and SGS, whom we have worked with for decades.","proc.5.h":"Shipping","proc.5.p":"Our logistics team arranges delivery and deals with whatever comes up on the way.","co.h":"In this business since 2002.","co.p1":"Jaynics started as a purchasing office for a German customer. The job is still the same: find the right factory, agree the price, and stay with the order until it ships.","co.p2":"Buying from China gets hard when the time zone, the language and the way of working are all different. We sit in the same time zone as the factories, so your questions get asked while they are open.","co.you":"Your time","co.we":"Our time in New Taipei City","cat.h":"The catalogue","cat.search":"Search by size, name or model","cat.all":"All","cat.vidaa":"VIDAA TV","cat.android":"Android TV","cat.led":"LED TV","cat.tablet":"Tablets","cat.watch":"Smart watches","cat.band":"Fitness trackers","cat.speaker":"Audio","cat.home":"Home","cat.tv":"All TVs","cat.wear":"Wearables","cat.count":"{n} products","cat.count1":"1 product","cat.more":"Show all {n}","cat.add":"Add to quote","cat.added":"Added","cat.none":"Nothing matches \u201C{q}\u201D. Try a size such as 55, or ask us to source it.","cat.ask":"Ask us to source it","cat.open":"Specifications","q.h":"Tell us what you need.","q.p":"This writes an email to our sales team. You can check it before you send it.","q.name":"Your name","q.company":"Brand or company","q.mail":"Email","q.country":"Country","q.qty":"Quantity","q.qtyph":"e.g. 500 units","q.items":"Products","q.noitems":"None yet. Add some from the catalogue, or describe what you need below.","q.remove":"Remove {x}","q.cust":"What should carry your brand?","q.c0":"Product logo","q.c1":"Packaging","q.c2":"Manual and translation","q.msg":"Anything else","q.msgph":"Target price, certificates, delivery date","q.send":"Open as email","q.copy":"Copy the text","q.sent":"Your email app should now be open. If it is not, copy the text and send it to sales@jaynics.com.","q.copied":"Copied. Paste it into an email to sales@jaynics.com.","q.nocopy":"Copying is blocked in this browser. Please write to sales@jaynics.com.","q.err":"Please add your name and an email address so we can reply.","ft.phone":"Phone","ft.mail":"Email","ft.addr":"Address","ft.terms":"Terms","ft.disc":"Disclaimer","spec.note":"","nav.places":"Scenes","place.label":"Products in dramatic places","place.see":"See it in 3D","place.92":"Zinc alloy case, IP67 rated.","place.108":"Eighty-two inches of 4K.","place.94":"Fifteen grams on your wrist.","place.132":"Four colours. Two pair up for stereo.","place.93":"Steps, sleep, heart rate, temperature.","place.84":"A speaker with a flame inside.","place.98":"Mountain air, at home.","place.133":"10.1 inches, 485 grams.","place.89":"Steel bracelet, smart inside.","place.83":"Chops, mixes, purees.","place.104":"Forty watts, and no cable to the bass.","place.85":"Cleans for up to two hours, then drives itself home.","one.tablet":"Android tablet","pp.back":"All products","pp.drag":"Drag to turn it","pp.view":"3D view of {x}. Use the arrow keys to turn it.","pp.brand":"Put your brand on it","pp.in":"Zoom in","pp.out":"Zoom out","pp.full":"Full view","pp.exit":"Leave full view","pp.save":"Save","pp.saved":"Saved","pp.cmp":"Compare","pp.cmpd":"In your comparison","pp.copy":"Copy link","pp.copied":"Link copied","pp.print":"Print spec sheet","pp.also":"More in this range","pp.seen":"You looked at","pp.prev":"Back","pp.next":"Forward","pp.colour":"Colour","act.power":"Turn it on|Turn it off","act.flame":"Light the flame|Put it out","act.lid":"Open the lid|Close the lid","act.air":"Start the fan|Stop the fan","act.clean":"Start cleaning|Stop cleaning","act.blend":"Blend|Stop","cmp.h":"Compare","cmp.go":"Compare {n}","cmp.one":"Pick one more to compare","cmp.clear":"Clear the comparison","cmp.diff":"Only what differs","cmp.yes":"Yes","cmp.no":"No","cat.saved":"Saved","cat.nosaved":"Nothing saved yet. Tap the heart on a product to keep it here.","sort.label":"Sort","sort.0":"Our order","sort.1":"Smallest first","sort.2":"Largest first","sort.3":"Name","faq.h":"Common questions","faq.0.q":"Can the products carry our own brand?","faq.0.a":"Yes, that is what we do. Put your brand on one of our models, or have a product made to your specification. Type your name on any product page to see it.","faq.1.q":"Who takes care of the box and the manual?","faq.1.a":"Our artwork team. They design the gift box, carton, manual and warranty card, and get the manual translated for your market.","faq.2.q":"How is quality checked?","faq.2.a":"We follow your order from the first material check to the finished goods, and can arrange inspections with accredited bodies such as VDE and SGS.","faq.3.q":"Which languages does the TV menu speak?","faq.3.a":"German, English, French, Italian, Spanish, Portuguese and Dutch.","faq.4.q":"The product I need is not in the catalogue.","faq.4.a":"Tell us what it is and the price you have to hit. Finding it is part of the job.","faq.5.q":"How do I get a price?","faq.5.a":"Add the products you like to your quote, fill in the short form below, and send it to our sales team.","help.h":"Contact us","help.p":"Write to us or call. We are in New Taipei City, Taiwan.","help.top":"Back to the top","cat.tvs":"TVs","pdf.a":"Download the catalogue (PDF)","plan.h":"How many, and by when?","plan.p":"Pick a product and a quantity to see how long the order takes, from artwork to your warehouse.","plan.kind":"Product","plan.units":"units","plan.min":"Minimum order: {n} units","plan.low":"Below the minimum of {n} units. Ask us anyway.","plan.art":"Artwork","plan.make":"Production","plan.check":"Inspection","plan.ship":"Sea freight","plan.w":"{n} weeks","plan.w1":"1 week","plan.when":"In your warehouse around {d}","plan.weeks":"{n} weeks from the day you approve the sample","plan.use":"Put this in my quote","plan.used":"Quantity added to your quote","plan.note":"Example figures. We confirm minimums and dates in every quote.","pp.moq":"From {n} units, about {w} weeks to your warehouse (example figures)","pa.h":"The papers your market asks for.","pa.p":"Which marks and reports a product needs depends on where you sell it. Pick your market.","pa.mk":"Market","mk.eu":"European Union","mk.uk":"United Kingdom","mk.us":"United States","mk.tw":"Taiwan","pa.ce":"Electrical safety, interference and radio rules.","pa.rohs":"Limits on lead and other harmful substances.","pa.label":"EU energy label, needed for TVs.","pa.weee":"Take-back and recycling of old devices.","pa.ukca":"The British mark for safety and radio rules.","pa.ukrohs":"Limits on lead and other harmful substances.","pa.uklabel":"UK energy label, needed for TVs.","pa.fcc":"Limits on radio and electrical interference.","pa.ul":"Safety listing that most US shops ask for.","pa.guide":"Yellow energy label, needed for TVs.","pa.bsmi":"Safety and interference inspection for electrical goods.","pa.ncc":"Approval for anything with Wi-Fi or Bluetooth.","pa.ask":"Ask for these files","pa.used":"Added to your message","pa.line":"Please send the files for: {x}","re.h":"What customers say","re.tag":"Example","re.0":"A customer\u2019s own words about their first order go here.","re.1":"A customer\u2019s own words about their box and manual go here.","re.2":"A customer\u2019s own words about why they came back go here.","re.by":"Name, company, country","ch.h":"Ask us","ch.auto":"Automatic answers","ch.hi":"Hello! Pick a question or write your own.","ch.ph":"Write a question","ch.send":"Send","ch.wait":"Writing","ch.q.brand":"Can it carry our brand?","ch.q.time":"Minimum order and delivery?","ch.q.sample":"Can I get a sample?","ch.q.price":"How do I get a price?","ch.time":"That depends on the product and the quantity. The order planner shows both.","ch.sample":"Yes. Open a product and press \u201CAsk for a sample\u201D.","ch.cert":"That depends on where you sell. Pick your market to see what it asks for.","ch.none":"I don\u2019t have a ready answer for that. Please ask our sales team.","ch.go#plan":"Open the planner","ch.go#catalogue":"Open the catalogue","ch.go#papers":"See the papers","ch.go#quote":"Open the quote form","nw.h":"New products, by email.","nw.ph":"Your email address","nw.go":"Sign up","nw.ok":"Thank you. (Preview: nothing was sent.)","nw.err":"Please check the email address.","sa.a":"Ask for a sample","sa.h":"Try it first.","sa.p":"Tell us where to send one, and we will get back to you with the cost and the date.","sa.addr":"Where should it go?","sa.logo":"With our logo on it","sa.go":"Send the request","sa.err":"Please fill in your name, email and address.","sa.ok":"Thank you.","sa.okp":"This is a preview, so nothing was sent.","ro.a":"In your room","ro.hint":"Drag to move it. Pinch or scroll to resize.","ro.wait":"Your browser may ask to use the camera. The picture stays on your device.","ro.no":"No camera picture. Use a photo of your room instead.","ro.bad":"This file could not be opened. Try a JPG or PNG photo.","ro.photo":"Use a photo","ro.cam":"Try the camera","ro.shot":"Save a picture","ro.saved":"Picture saved","ro.l":"Turn left","ro.r":"Turn right"},zh:{title:"Jaynics\uFF1A\u639B\u4E0A\u60A8\u54C1\u724C\u7684\u6D88\u8CBB\u6027\u96FB\u5B50\u7522\u54C1",desc:"Jaynics \u4EE5\u60A8\u7684\u54C1\u724C\u4F9B\u61C9\u96FB\u8996\u3001\u5E73\u677F\u3001\u7A7F\u6234\u88DD\u7F6E\u3001\u97F3\u97FF\u8207\u5BB6\u96FB\u30022002 \u5E74\u8D77\u65BC\u53F0\u7063\u63D0\u4F9B OEM\uFF0FODM \u670D\u52D9\u3002",skip:"\u8DF3\u5230\u7522\u54C1",menu:"\u9078\u55AE",close:"\u95DC\u9589","nav.parts":"\u96FB\u8996","nav.range":"\u7522\u54C1\u7DDA","nav.process":"\u5408\u4F5C\u6D41\u7A0B","nav.company":"\u95DC\u65BC\u6211\u5011","nav.catalogue":"\u7522\u54C1\u578B\u9304","nav.quote":"\u7D22\u53D6\u5831\u50F9","hero.h":"\u639B\u4E0A\u60A8\u7684\u54C1\u724C\u3002","hero.p":"\u96FB\u8996\u3001\u5E73\u677F\u3001\u7A7F\u6234\u88DD\u7F6E\u3001\u97F3\u97FF\u3001\u5BB6\u96FB\uFF0C\u6211\u5011\u70BA\u5404\u5730\u54C1\u724C\u627E\u5DE5\u5EE0\u3001\u505A\u7522\u54C1\u3002\u8F38\u5165\u60A8\u7684\u54C1\u724C\uFF0C\u99AC\u4E0A\u770B\u898B\u6210\u54C1\u7684\u6A23\u5B50\u3002","show.label":"\u7522\u54C1\u7CBE\u9078","show.pause":"\u66AB\u505C\u8F2A\u64AD","show.play":"\u64AD\u653E\u8F2A\u64AD","show.0":"82 \u540B 4K\uFF0C\u5167\u5EFA\u4E32\u6D41\u5F71\u97F3\u3002","show.1":"10.1 \u540B Android \u5E73\u677F\uFF0C\u9ED1\u767D\u5169\u8272\u3002","show.2":"\u4F86\u96FB\u3001\u7761\u7720\u3001\u5FC3\u7387\uFF0C\u62AC\u8155\u5C31\u770B\u5F97\u5230\u3002","show.3":"\u8072\u9738\u52A0\u91CD\u4F4E\u97F3\u5587\u53ED\uFF0C\u4E2D\u9593\u4E0D\u7528\u63A5\u7DDA\u3002","show.4":"\u6BCF\u5C0F\u6642 140 \u7ACB\u65B9\u516C\u5C3A\u7684\u4E7E\u6DE8\u7A7A\u6C23\u3002","hero.label":"\u60A8\u7684\u54C1\u724C\u540D\u7A31","hero.ph":"\u60A8\u7684\u54C1\u724C","hero.browse":"\u700F\u89BD {n} \u6B3E\u7522\u54C1","hero.hint":"\u5F80\u4E0B\u6372\u52D5\uFF0C\u62C6\u958B\u9019\u53F0\u96FB\u8996","parts.h":"\u6BCF\u500B\u96F6\u4EF6\uFF0C\u90FD\u7531\u60A8\u6C7A\u5B9A\u3002","parts.p":"\u639B\u7684\u662F\u60A8\u7684\u540D\u5B57\uFF0C\u88E1\u9762\u7528\u4EC0\u9EBC\u7576\u7136\u7531\u60A8\u9078\u3002","parts.0.h":"\u9762\u677F","parts.0.p":"18.5 \u5230 82 \u540B\u5171 14 \u7A2E\u5C3A\u5BF8\uFF0CHD\u3001Full HD \u6216 4K UHD\u3002","parts.1.h":"\u80CC\u5149","parts.1.p":"\u5168\u7CFB\u5217\u63A1\u7528 LED \u80CC\u5149\uFF0C\u6A19\u793A\u58FD\u547D 30,000 \u5C0F\u6642\u3002","parts.2.h":"\u7CFB\u7D71","parts.2.p":"Android TV\u3001\u5167\u5EFA Netflix \u8207 YouTube \u7684 VIDAA\uFF0C\u6216\u4E0D\u542B\u667A\u6167\u7CFB\u7D71\u7684\u4E00\u822C\u96FB\u8996\u3002","parts.3.h":"\u8ABF\u8AE7\u5668\u8207\u9023\u63A5\u57E0","parts.3.p":"\u652F\u63F4 DVB-T2\u3001C\u3001S2 \u8207 CI+ \u63D2\u69FD\uFF0C\u53E6\u6709 HDMI \u8207 USB\u3002\u90E8\u5206\u6A5F\u578B\u9644 DVD \u64AD\u653E\u5668\u6216 12 V \u4F9B\u96FB\u3002","parts.4.h":"\u8072\u97F3","parts.4.p":"\u5169\u9846\u5168\u97F3\u57DF\u5587\u53ED\uFF0C\u6BCF\u9846\u6700\u9AD8 8 W\u3002","parts.5.h":"\u5916\u6846\u8207\u5546\u6A19","parts.5.p":"\u60A8\u7684\u5546\u6A19\u5C31\u5728\u9019\u88E1\u3002\u87A2\u5E55\u9078\u55AE\u63D0\u4F9B\u4E03\u7A2E\u8A9E\u8A00\u3002","sizes.h":"\u5341\u56DB\u7A2E\u5C3A\u5BF8\uFF0C\u4E00\u5BB6\u4F9B\u61C9\u5546\u3002","sizes.p":"{n} \u6B3E\u96FB\u8996\u53EF\u4F5C\u70BA\u8D77\u9EDE\uFF0C43 \u540B\u8D77\u6709 4K UHD\u3002","sizes.a":"\u67E5\u770B\u5168\u90E8 {n} \u6B3E\u96FB\u8996","sizes.as":"\u53EF\u9078","range.0.h":"\u5E73\u677F\u96FB\u8166","range.0.p":"7 \u540B\u8207 10.1 \u540B Android \u5E73\u677F\uFF0C\u652F\u63F4 Wi-Fi\uFF0C\u90E8\u5206\u6A5F\u578B\u53EF\u63D2 3G \u6216 4G SIM \u5361\u3002","range.0.a":"\u67E5\u770B {n} \u6B3E\u5E73\u677F","range.1.h":"\u667A\u6167\u624B\u9336\u8207\u624B\u74B0","range.1.p":"\u5FC3\u7387\u3001\u7761\u7720\u8207\u6B65\u6578\u8FFD\u8E64\uFF0C\u4F86\u96FB\u548C\u8A0A\u606F\u76F4\u63A5\u5728\u624B\u8155\u4E0A\u63D0\u9192\u3002","range.1.a":"\u67E5\u770B {n} \u6B3E\u7A7F\u6234\u88DD\u7F6E","range.2.h":"\u8072\u9738\u8207\u5587\u53ED","range.2.p":"\u6709 HDMI ARC \u6216\u642D\u914D\u7121\u7DDA\u91CD\u4F4E\u97F3\u7684\u8072\u9738\uFF0C\u4E5F\u6709\u53EF\u5169\u9846\u914D\u5C0D\u6210\u7ACB\u9AD4\u8072\u7684\u5C0F\u578B\u85CD\u7259\u5587\u53ED\u3002","range.2.a":"\u67E5\u770B {n} \u6B3E\u97F3\u97FF","range.3.h":"\u5BB6\u7528\u96FB\u5668","range.3.p":"\u6383\u5730\u6A5F\u5668\u4EBA\u3001HEPA \u6FFE\u7DB2\u7A7A\u6C23\u6E05\u6DE8\u6A5F\u3001\u81EA\u52D5\u611F\u61C9\u5783\u573E\u6876\uFF0C\u4EE5\u53CA\u96D9\u5200\u8ABF\u7406\u6A5F\u3002","range.3.a":"\u67E5\u770B {n} \u6B3E\u5BB6\u96FB","proc.h":"\u5F9E\u7B2C\u4E00\u5C01\u4FE1\uFF0C\u5230\u8CA8\u9032\u60A8\u7684\u5009\u5EAB\u3002","proc.0.h":"\u7522\u54C1\u63A1\u8CFC","proc.0.p":"\u544A\u8A34\u6211\u5011\u60A8\u8981\u4EC0\u9EBC\u3001\u76EE\u6A19\u50F9\u662F\u591A\u5C11\u3002\u6211\u5011\u6709\u4E8C\u5341\u591A\u5E74\u7684\u5DE5\u5EE0\u4EBA\u8108\uFF0C\u5E6B\u60A8\u627E\u5230\u3002","proc.1.h":"OEM \u8207 ODM","proc.1.p":"\u53EF\u5728\u73FE\u6709\u6A5F\u578B\u4E0A\u639B\u60A8\u7684\u54C1\u724C\uFF0C\u4E5F\u53EF\u4F9D\u60A8\u7684\u898F\u683C\u751F\u7522\u3002","proc.2.h":"\u5BA2\u88FD\u5305\u88DD","proc.2.p":"\u7F8E\u7DE8\u5718\u968A\u8CA0\u8CAC\u5F69\u76D2\u3001\u5916\u7BB1\u3001\u8AAA\u660E\u66F8\u8207\u4FDD\u56FA\u5361\u8A2D\u8A08\uFF0C\u4E26\u4F9D\u60A8\u7684\u5E02\u5834\u7FFB\u8B6F\u8AAA\u660E\u66F8\u3002","proc.3.h":"\u751F\u7522\u8FFD\u8E64","proc.3.p":"\u5F9E\u9032\u6599\u6AA2\u9A57\u4E00\u8DEF\u8DDF\u5230\u6210\u54C1\uFF0C\u554F\u984C\u5728\u51FA\u8CA8\u524D\u5C31\u6703\u88AB\u767C\u73FE\u3002","proc.4.h":"\u54C1\u8CEA\u7BA1\u63A7","proc.4.p":"\u53EF\u5B89\u6392 VDE\u3001SGS \u7B49\u8A8D\u8B49\u6A5F\u69CB\u9A57\u8CA8\uFF0C\u6211\u5011\u8207\u9019\u4E9B\u6A5F\u69CB\u5408\u4F5C\u5DF2\u6709\u6578\u5341\u5E74\u3002","proc.5.h":"\u7269\u6D41\u5B89\u6392","proc.5.p":"\u7269\u6D41\u5718\u968A\u5B89\u6392\u904B\u9001\uFF0C\u9014\u4E2D\u6709\u7A81\u767C\u72C0\u6CC1\u4E5F\u7531\u6211\u5011\u8655\u7406\u3002","co.h":"2002 \u5E74\u8D77\uFF0C\u5C08\u6CE8\u505A\u9019\u4EF6\u4E8B\u3002","co.p1":"Jaynics \u6700\u65E9\u662F\u4E00\u5BB6\u5FB7\u570B\u5BA2\u6236\u7684\u63A1\u8CFC\u4E2D\u5FC3\u3002\u4E8C\u5341\u591A\u5E74\u4F86\u5DE5\u4F5C\u6C92\u6709\u8B8A\uFF1A\u627E\u5C0D\u5DE5\u5EE0\u3001\u8AC7\u597D\u50F9\u683C\uFF0C\u4E00\u8DEF\u8DDF\u5230\u51FA\u8CA8\u3002","co.p2":"\u6642\u5340\u3001\u8A9E\u8A00\u548C\u505A\u4E8B\u65B9\u5F0F\u90FD\u4E0D\u540C\u6642\uFF0C\u5411\u4E2D\u570B\u63A1\u8CFC\u4E26\u4E0D\u5BB9\u6613\u3002\u6211\u5011\u548C\u5DE5\u5EE0\u5728\u540C\u4E00\u500B\u6642\u5340\uFF0C\u60A8\u7684\u554F\u984C\u80FD\u5728\u5DE5\u5EE0\u4E0A\u73ED\u6642\u9593\u5C31\u554F\u6E05\u695A\u3002","co.you":"\u60A8\u7684\u6642\u9593","co.we":"\u6211\u5011\u7684\u6642\u9593\uFF08\u65B0\u5317\u5E02\uFF09","cat.h":"\u7522\u54C1\u578B\u9304","cat.search":"\u641C\u5C0B\u5C3A\u5BF8\u3001\u540D\u7A31\u6216\u578B\u865F","cat.all":"\u5168\u90E8","cat.vidaa":"VIDAA \u96FB\u8996","cat.android":"Android \u96FB\u8996","cat.led":"LED \u96FB\u8996","cat.tablet":"\u5E73\u677F","cat.watch":"\u667A\u6167\u624B\u9336","cat.band":"\u904B\u52D5\u624B\u74B0","cat.speaker":"\u97F3\u97FF","cat.home":"\u5BB6\u96FB","cat.tv":"\u6240\u6709\u96FB\u8996","cat.wear":"\u7A7F\u6234\u88DD\u7F6E","cat.count":"{n} \u6B3E\u7522\u54C1","cat.count1":"1 \u6B3E\u7522\u54C1","cat.more":"\u986F\u793A\u5168\u90E8 {n} \u6B3E","cat.add":"\u52A0\u5165\u8A62\u50F9","cat.added":"\u5DF2\u52A0\u5165","cat.none":"\u627E\u4E0D\u5230\u300C{q}\u300D\u3002\u53EF\u4EE5\u8A66\u8A66\u5C3A\u5BF8\uFF0C\u4F8B\u5982 55\uFF0C\u6216\u76F4\u63A5\u8ACB\u6211\u5011\u5E6B\u60A8\u627E\u3002","cat.ask":"\u8ACB\u6211\u5011\u5E6B\u60A8\u627E","cat.open":"\u898F\u683C","q.h":"\u544A\u8A34\u6211\u5011\u60A8\u7684\u9700\u6C42\u3002","q.p":"\u7CFB\u7D71\u6703\u5E6B\u60A8\u5BEB\u597D\u4E00\u5C01\u7D66\u696D\u52D9\u5718\u968A\u7684\u4FE1\uFF0C\u5BC4\u51FA\u524D\u53EF\u4EE5\u518D\u78BA\u8A8D\u3002","q.name":"\u60A8\u7684\u59D3\u540D","q.company":"\u54C1\u724C\u6216\u516C\u53F8","q.mail":"\u96FB\u5B50\u90F5\u4EF6","q.country":"\u570B\u5BB6","q.qty":"\u6578\u91CF","q.qtyph":"\u4F8B\u5982 500 \u53F0","q.items":"\u7522\u54C1","q.noitems":"\u9084\u6C92\u6709\u9078\u64C7\u3002\u53EF\u5F9E\u578B\u9304\u52A0\u5165\uFF0C\u6216\u5728\u4E0B\u65B9\u63CF\u8FF0\u9700\u6C42\u3002","q.remove":"\u79FB\u9664 {x}","q.cust":"\u54EA\u4E9B\u5730\u65B9\u8981\u653E\u60A8\u7684\u54C1\u724C\uFF1F","q.c0":"\u7522\u54C1\u5546\u6A19","q.c1":"\u5305\u88DD","q.c2":"\u8AAA\u660E\u66F8\u8207\u7FFB\u8B6F","q.msg":"\u5176\u4ED6\u9700\u6C42","q.msgph":"\u76EE\u6A19\u50F9\u3001\u8A8D\u8B49\u3001\u4EA4\u671F","q.send":"\u7528\u96FB\u5B50\u90F5\u4EF6\u958B\u555F","q.copy":"\u8907\u88FD\u6587\u5B57","q.sent":"\u90F5\u4EF6\u7A0B\u5F0F\u61C9\u8A72\u5DF2\u7D93\u958B\u555F\u3002\u5982\u679C\u6C92\u6709\uFF0C\u8ACB\u8907\u88FD\u6587\u5B57\u4E26\u5BC4\u5230 sales@jaynics.com\u3002","q.copied":"\u5DF2\u8907\u88FD\uFF0C\u8ACB\u8CBC\u5230\u90F5\u4EF6\u4E26\u5BC4\u5230 sales@jaynics.com\u3002","q.nocopy":"\u6B64\u700F\u89BD\u5668\u7121\u6CD5\u8907\u88FD\uFF0C\u8ACB\u76F4\u63A5\u4F86\u4FE1 sales@jaynics.com\u3002","q.err":"\u8ACB\u586B\u5BEB\u59D3\u540D\u8207\u96FB\u5B50\u90F5\u4EF6\uFF0C\u6211\u5011\u624D\u80FD\u56DE\u8986\u60A8\u3002","ft.phone":"\u96FB\u8A71","ft.mail":"\u96FB\u5B50\u90F5\u4EF6","ft.addr":"\u5730\u5740","ft.terms":"\u4F7F\u7528\u689D\u6B3E","ft.disc":"\u514D\u8CAC\u8072\u660E","spec.note":"\u8A73\u7D30\u898F\u683C\u4EE5\u82F1\u6587\u63D0\u4F9B\u3002","nav.places":"\u60C5\u5883","place.label":"\u7522\u54C1\u60C5\u5883\u5716","place.see":"\u7528 3D \u770B\u770B","place.92":"\u92C5\u5408\u91D1\u9336\u6BBC\uFF0CIP67 \u9632\u8B77\u3002","place.108":"82 \u540B\u7684 4K \u756B\u9762\u3002","place.94":"\u624B\u8155\u4E0A\u53EA\u591A\u4E86 15 \u516C\u514B\u3002","place.132":"\u56DB\u7A2E\u984F\u8272\uFF0C\u5169\u9846\u5C31\u662F\u7ACB\u9AD4\u8072\u3002","place.93":"\u6B65\u6578\u3001\u7761\u7720\u3001\u5FC3\u7387\u3001\u9AD4\u6EAB\u3002","place.84":"\u6703\u653E\u97F3\u6A02\u7684\u706B\u7130\u71C8\u3002","place.98":"\u628A\u5C71\u4E0A\u7684\u7A7A\u6C23\u5E36\u56DE\u5BB6\u3002","place.133":"10.1 \u540B\uFF0C485 \u516C\u514B\u3002","place.89":"\u92FC\u9336\u5E36\uFF0C\u88E1\u9762\u5F88\u8070\u660E\u3002","place.83":"\u5207\u788E\u3001\u652A\u62CC\u3001\u6253\u6210\u6CE5\u3002","place.104":"40 \u74E6\uFF0C\u91CD\u4F4E\u97F3\u4E0D\u7528\u63A5\u7DDA\u3002","place.85":"\u6700\u9577\u6383\u5169\u5C0F\u6642\uFF0C\u6383\u5B8C\u81EA\u5DF1\u56DE\u5BB6\u3002","one.tablet":"Android \u5E73\u677F","pp.back":"\u6240\u6709\u7522\u54C1","pp.drag":"\u62D6\u66F3\u5373\u53EF\u65CB\u8F49","pp.view":"{x} \u7684 3D \u6A21\u578B\uFF0C\u53EF\u7528\u65B9\u5411\u9375\u65CB\u8F49\u3002","pp.brand":"\u653E\u4E0A\u60A8\u7684\u54C1\u724C","pp.in":"\u653E\u5927","pp.out":"\u7E2E\u5C0F","pp.full":"\u5168\u87A2\u5E55\u6AA2\u8996","pp.exit":"\u96E2\u958B\u5168\u87A2\u5E55","pp.save":"\u6536\u85CF","pp.saved":"\u5DF2\u6536\u85CF","pp.cmp":"\u6BD4\u8F03","pp.cmpd":"\u5DF2\u52A0\u5165\u6BD4\u8F03","pp.copy":"\u8907\u88FD\u9023\u7D50","pp.copied":"\u5DF2\u8907\u88FD\u9023\u7D50","pp.print":"\u5217\u5370\u898F\u683C\u8868","pp.also":"\u540C\u7CFB\u5217\u7522\u54C1","pp.seen":"\u6700\u8FD1\u770B\u904E","pp.prev":"\u4E0A\u4E00\u9801","pp.next":"\u4E0B\u4E00\u9801","pp.colour":"\u984F\u8272","act.power":"\u958B\u6A5F|\u95DC\u6A5F","act.flame":"\u9EDE\u4EAE\u706B\u7130|\u7184\u6EC5\u706B\u7130","act.lid":"\u6253\u958B\u84CB\u5B50|\u95DC\u4E0A\u84CB\u5B50","act.air":"\u555F\u52D5\u98A8\u6247|\u505C\u6B62\u98A8\u6247","act.clean":"\u958B\u59CB\u6E05\u6383|\u505C\u6B62\u6E05\u6383","act.blend":"\u958B\u59CB\u652A\u62CC|\u505C\u6B62","cmp.h":"\u7522\u54C1\u6BD4\u8F03","cmp.go":"\u6BD4\u8F03 {n} \u6B3E","cmp.one":"\u518D\u9078\u4E00\u6B3E\u5C31\u80FD\u6BD4\u8F03","cmp.clear":"\u6E05\u9664\u6BD4\u8F03","cmp.diff":"\u53EA\u770B\u4E0D\u540C\u4E4B\u8655","cmp.yes":"\u6709","cmp.no":"\u7121","cat.saved":"\u6536\u85CF","cat.nosaved":"\u9084\u6C92\u6709\u6536\u85CF\u3002\u9EDE\u7522\u54C1\u4E0A\u7684\u611B\u5FC3\uFF0C\u5C31\u6703\u7559\u5728\u9019\u88E1\u3002","sort.label":"\u6392\u5E8F","sort.0":"\u9810\u8A2D","sort.1":"\u5C3A\u5BF8\u7531\u5C0F\u5230\u5927","sort.2":"\u5C3A\u5BF8\u7531\u5927\u5230\u5C0F","sort.3":"\u540D\u7A31","faq.h":"\u5E38\u898B\u554F\u984C","faq.0.q":"\u7522\u54C1\u53EF\u4EE5\u639B\u6211\u5011\u81EA\u5DF1\u7684\u54C1\u724C\u55CE\uFF1F","faq.0.a":"\u53EF\u4EE5\uFF0C\u9019\u6B63\u662F\u6211\u5011\u7684\u5DE5\u4F5C\u3002\u60A8\u53EF\u4EE5\u5728\u73FE\u6709\u6A5F\u578B\u4E0A\u639B\u81EA\u5DF1\u7684\u54C1\u724C\uFF0C\u4E5F\u53EF\u4EE5\u7167\u60A8\u7684\u898F\u683C\u958B\u767C\u3002\u5728\u4EFB\u4F55\u7522\u54C1\u9801\u8F38\u5165\u540D\u7A31\uFF0C\u5C31\u80FD\u770B\u5230\u6A23\u5B50\u3002","faq.1.q":"\u5305\u88DD\u548C\u8AAA\u660E\u66F8\u7531\u8AB0\u8655\u7406\uFF1F","faq.1.a":"\u7531\u6211\u5011\u7684\u7F8E\u7DE8\u5718\u968A\u8CA0\u8CAC\uFF1A\u5F69\u76D2\u3001\u5916\u7BB1\u3001\u8AAA\u660E\u66F8\u8207\u4FDD\u56FA\u5361\u90FD\u80FD\u8A2D\u8A08\uFF0C\u8AAA\u660E\u66F8\u4E5F\u6703\u7FFB\u8B6F\u6210\u7576\u5730\u8A9E\u8A00\u3002","faq.2.q":"\u54C1\u8CEA\u600E\u9EBC\u628A\u95DC\uFF1F","faq.2.a":"\u5F9E\u7B2C\u4E00\u6B21\u7269\u6599\u6AA2\u67E5\u5230\u6210\u54C1\uFF0C\u6211\u5011\u5168\u7A0B\u8DDF\u55AE\uFF0C\u4E5F\u80FD\u5B89\u6392 VDE\u3001SGS \u7B49\u8A8D\u8B49\u6A5F\u69CB\u9A57\u8CA8\u3002","faq.3.q":"\u96FB\u8996\u9078\u55AE\u6709\u54EA\u4E9B\u8A9E\u8A00\uFF1F","faq.3.a":"\u5FB7\u6587\u3001\u82F1\u6587\u3001\u6CD5\u6587\u3001\u7FA9\u5927\u5229\u6587\u3001\u897F\u73ED\u7259\u6587\u3001\u8461\u8404\u7259\u6587\u8207\u8377\u862D\u6587\u3002","faq.4.q":"\u578B\u9304\u88E1\u6C92\u6709\u6211\u8981\u7684\u7522\u54C1\u600E\u9EBC\u8FA6\uFF1F","faq.4.a":"\u544A\u8A34\u6211\u5011\u60A8\u8981\u4EC0\u9EBC\u3001\u76EE\u6A19\u50F9\u591A\u5C11\uFF0C\u5E6B\u60A8\u627E\u5230\u5C31\u662F\u6211\u5011\u7684\u5DE5\u4F5C\u3002","faq.5.q":"\u600E\u9EBC\u53D6\u5F97\u5831\u50F9\uFF1F","faq.5.a":"\u628A\u559C\u6B61\u7684\u7522\u54C1\u52A0\u5165\u8A62\u50F9\u55AE\uFF0C\u586B\u597D\u4E0B\u65B9\u7C21\u77ED\u7684\u8868\u55AE\uFF0C\u5BC4\u7D66\u6211\u5011\u7684\u696D\u52D9\u5718\u968A\u5373\u53EF\u3002","help.h":"\u806F\u7D61\u6211\u5011","help.p":"\u6B61\u8FCE\u4F86\u4FE1\u6216\u4F86\u96FB\u3002\u6211\u5011\u5728\u53F0\u7063\u65B0\u5317\u5E02\u3002","help.top":"\u56DE\u5230\u6700\u4E0A\u9762","cat.tvs":"\u96FB\u8996","pdf.a":"\u4E0B\u8F09\u578B\u9304\uFF08PDF\uFF09","plan.h":"\u8981\u591A\u5C11\uFF1F\u4EC0\u9EBC\u6642\u5019\u8981\uFF1F","plan.p":"\u9078\u7522\u54C1\u3001\u62C9\u6578\u91CF\uFF0C\u5C31\u80FD\u770B\u5230\u5F9E\u8A2D\u8A08\u7A3F\u5230\u8CA8\u9032\u5009\u5EAB\u8981\u591A\u4E45\u3002","plan.kind":"\u7522\u54C1","plan.units":"\u53F0","plan.min":"\u6700\u4F4E\u8A02\u8CFC\u91CF\uFF1A{n} \u53F0","plan.low":"\u4F4E\u65BC\u6700\u4F4E\u8A02\u8CFC\u91CF {n} \u53F0\uFF0C\u4ECD\u6B61\u8FCE\u4F86\u4FE1\u8A0E\u8AD6\u3002","plan.art":"\u8A2D\u8A08\u7A3F","plan.make":"\u751F\u7522","plan.check":"\u6AA2\u9A57","plan.ship":"\u6D77\u904B","plan.w":"{n} \u9031","plan.w1":"1 \u9031","plan.when":"\u7D04 {d} \u9032\u60A8\u7684\u5009\u5EAB","plan.weeks":"\u81EA\u6A23\u54C1\u78BA\u8A8D\u8D77 {n} \u9031","plan.use":"\u653E\u9032\u6211\u7684\u8A62\u50F9","plan.used":"\u6578\u91CF\u5DF2\u653E\u9032\u8A62\u50F9","plan.note":"\u6578\u5B57\u70BA\u7BC4\u4F8B\uFF0C\u5BE6\u969B\u6700\u4F4E\u8A02\u8CFC\u91CF\u8207\u4EA4\u671F\u4EE5\u5831\u50F9\u55AE\u70BA\u6E96\u3002","pp.moq":"{n} \u53F0\u8D77\u8A02\uFF0C\u7D04 {w} \u9031\u5230\u8CA8\uFF08\u7BC4\u4F8B\u6578\u5B57\uFF09","pa.h":"\u60A8\u7684\u5E02\u5834\u9700\u8981\u54EA\u4E9B\u6587\u4EF6\uFF1F","pa.p":"\u7522\u54C1\u9700\u8981\u54EA\u4E9B\u6A19\u7AE0\u548C\u5831\u544A\uFF0C\u8981\u770B\u5728\u54EA\u88E1\u92B7\u552E\u3002\u5148\u9078\u60A8\u7684\u5E02\u5834\u3002","pa.mk":"\u5E02\u5834","mk.eu":"\u6B50\u76DF","mk.uk":"\u82F1\u570B","mk.us":"\u7F8E\u570B","mk.tw":"\u53F0\u7063","pa.ce":"\u96FB\u6C23\u5B89\u5168\u3001\u96FB\u78C1\u5E72\u64FE\u8207\u7121\u7DDA\u96FB\u898F\u7BC4\u3002","pa.rohs":"\u9650\u5236\u925B\u7B49\u6709\u5BB3\u7269\u8CEA\u542B\u91CF\u3002","pa.label":"\u6B50\u76DF\u80FD\u6E90\u6A19\u7C64\uFF0C\u96FB\u8996\u5FC5\u5099\u3002","pa.weee":"\u5EE2\u68C4\u96FB\u5B50\u7522\u54C1\u7684\u56DE\u6536\u8207\u8655\u7406\u3002","pa.ukca":"\u82F1\u570B\u7684\u5B89\u5168\u8207\u7121\u7DDA\u96FB\u6A19\u7AE0\u3002","pa.ukrohs":"\u9650\u5236\u925B\u7B49\u6709\u5BB3\u7269\u8CEA\u542B\u91CF\u3002","pa.uklabel":"\u82F1\u570B\u80FD\u6E90\u6A19\u7C64\uFF0C\u96FB\u8996\u5FC5\u5099\u3002","pa.fcc":"\u7121\u7DDA\u96FB\u8207\u96FB\u78C1\u5E72\u64FE\u9650\u5236\u3002","pa.ul":"\u591A\u6578\u7F8E\u570B\u901A\u8DEF\u8981\u6C42\u7684\u5B89\u5168\u8A8D\u8B49\u3002","pa.guide":"\u9EC3\u8272\u80FD\u6E90\u6A19\u7C64\uFF0C\u96FB\u8996\u5FC5\u5099\u3002","pa.bsmi":"\u96FB\u5668\u5546\u54C1\u7684\u5B89\u898F\u8207\u96FB\u78C1\u76F8\u5BB9\u6AA2\u9A57\u3002","pa.ncc":"\u542B Wi-Fi \u6216\u85CD\u7259\u7684\u7522\u54C1\u5BE9\u9A57\u3002","pa.ask":"\u7D22\u53D6\u9019\u4E9B\u6587\u4EF6","pa.used":"\u5DF2\u52A0\u9032\u60A8\u7684\u7559\u8A00","pa.line":"\u8ACB\u63D0\u4F9B\u4EE5\u4E0B\u6587\u4EF6\uFF1A{x}","re.h":"\u5BA2\u6236\u600E\u9EBC\u8AAA","re.tag":"\u7BC4\u4F8B","re.0":"\u9019\u88E1\u653E\u5BA2\u6236\u5C0D\u7B2C\u4E00\u7B46\u8A02\u55AE\u7684\u771F\u5BE6\u611F\u60F3\u3002","re.1":"\u9019\u88E1\u653E\u5BA2\u6236\u5C0D\u5305\u88DD\u548C\u8AAA\u660E\u66F8\u7684\u771F\u5BE6\u611F\u60F3\u3002","re.2":"\u9019\u88E1\u653E\u5BA2\u6236\u70BA\u4EC0\u9EBC\u518D\u6B21\u4E0B\u55AE\u7684\u771F\u5BE6\u611F\u60F3\u3002","re.by":"\u59D3\u540D\u3001\u516C\u53F8\u3001\u570B\u5BB6","ch.h":"\u554F\u554F\u6211\u5011","ch.auto":"\u81EA\u52D5\u56DE\u8986","ch.hi":"\u60A8\u597D\uFF01\u8ACB\u9EDE\u9078\u554F\u984C\uFF0C\u6216\u76F4\u63A5\u8F38\u5165\u3002","ch.ph":"\u8F38\u5165\u554F\u984C","ch.send":"\u9001\u51FA","ch.wait":"\u8F38\u5165\u4E2D","ch.q.brand":"\u53EF\u4EE5\u639B\u6211\u5011\u7684\u54C1\u724C\u55CE\uFF1F","ch.q.time":"\u6700\u4F4E\u8A02\u8CFC\u91CF\u548C\u4EA4\u671F\uFF1F","ch.q.sample":"\u53EF\u4EE5\u5148\u770B\u6A23\u54C1\u55CE\uFF1F","ch.q.price":"\u600E\u9EBC\u53D6\u5F97\u5831\u50F9\uFF1F","ch.time":"\u4F9D\u7522\u54C1\u548C\u6578\u91CF\u800C\u5B9A\uFF0C\u7528\u4EA4\u671F\u8A66\u7B97\u5C31\u80FD\u770B\u5230\u3002","ch.sample":"\u53EF\u4EE5\u3002\u6253\u958B\u4EFB\u4E00\u7522\u54C1\uFF0C\u6309\u300C\u7D22\u53D6\u6A23\u54C1\u300D\u5373\u53EF\u3002","ch.cert":"\u8981\u770B\u92B7\u552E\u5730\u5340\u3002\u9078\u64C7\u5E02\u5834\u5C31\u80FD\u770B\u5230\u9700\u8981\u54EA\u4E9B\u6587\u4EF6\u3002","ch.none":"\u9019\u984C\u6211\u6C92\u6709\u73FE\u6210\u7B54\u6848\uFF0C\u8ACB\u76F4\u63A5\u8A62\u554F\u696D\u52D9\u5718\u968A\u3002","ch.go#plan":"\u958B\u555F\u4EA4\u671F\u8A66\u7B97","ch.go#catalogue":"\u958B\u555F\u578B\u9304","ch.go#papers":"\u67E5\u770B\u6587\u4EF6","ch.go#quote":"\u958B\u555F\u8A62\u50F9\u8868","nw.h":"\u65B0\u7522\u54C1\uFF0C\u5BC4\u5230\u60A8\u7684\u4FE1\u7BB1\u3002","nw.ph":"\u60A8\u7684\u96FB\u5B50\u90F5\u4EF6","nw.go":"\u8A02\u95B1","nw.ok":"\u8B1D\u8B1D\u60A8\u3002\uFF08\u9810\u89BD\u7248\uFF0C\u672A\u5BE6\u969B\u9001\u51FA\u3002\uFF09","nw.err":"\u8ACB\u78BA\u8A8D\u96FB\u5B50\u90F5\u4EF6\u5730\u5740\u3002","sa.a":"\u7D22\u53D6\u6A23\u54C1","sa.h":"\u5148\u8A66\u7528\u770B\u770B\u3002","sa.p":"\u544A\u8A34\u6211\u5011\u5BC4\u5230\u54EA\u88E1\uFF0C\u6211\u5011\u6703\u56DE\u8986\u8CBB\u7528\u8207\u6642\u9593\u3002","sa.addr":"\u5BC4\u9001\u5730\u5740","sa.logo":"\u5370\u4E0A\u6211\u5011\u7684\u5546\u6A19","sa.go":"\u9001\u51FA\u7533\u8ACB","sa.err":"\u8ACB\u586B\u5BEB\u59D3\u540D\u3001\u96FB\u5B50\u90F5\u4EF6\u8207\u5730\u5740\u3002","sa.ok":"\u8B1D\u8B1D\u60A8\u3002","sa.okp":"\u9019\u662F\u9810\u89BD\u7248\uFF0C\u672A\u5BE6\u969B\u9001\u51FA\u3002","ro.a":"\u653E\u9032\u60A8\u7684\u7A7A\u9593","ro.hint":"\u62D6\u66F3\u79FB\u52D5\uFF0C\u96D9\u6307\u6216\u6EFE\u8F2A\u7E2E\u653E\u3002","ro.wait":"\u700F\u89BD\u5668\u53EF\u80FD\u6703\u8A62\u554F\u76F8\u6A5F\u6B0A\u9650\uFF0C\u756B\u9762\u53EA\u7559\u5728\u60A8\u7684\u88DD\u7F6E\u4E0A\u3002","ro.no":"\u6C92\u6709\u76F8\u6A5F\u756B\u9762\uFF0C\u53EF\u4EE5\u6539\u7528\u4E00\u5F35\u623F\u9593\u7167\u7247\u3002","ro.bad":"\u7121\u6CD5\u958B\u555F\u9019\u500B\u6A94\u6848\uFF0C\u8ACB\u6539\u7528 JPG \u6216 PNG \u7167\u7247\u3002","ro.photo":"\u4F7F\u7528\u7167\u7247","ro.cam":"\u958B\u555F\u76F8\u6A5F","ro.shot":"\u5132\u5B58\u756B\u9762","ro.saved":"\u5DF2\u5132\u5B58\u756B\u9762","ro.l":"\u5411\u5DE6\u8F49","ro.r":"\u5411\u53F3\u8F49"},de:{title:"Jaynics: Elektronik unter Ihrer Marke",desc:"Jaynics liefert Fernseher, Tablets, Wearables, Audio und Haushaltsger\xE4te unter Ihrer Marke. OEM und ODM aus Taiwan seit 2002.",skip:"Zu den Produkten springen",menu:"Men\xFC",close:"Schlie\xDFen","nav.parts":"Fernseher","nav.range":"Sortiment","nav.process":"Ablauf","nav.company":"Unternehmen","nav.catalogue":"Katalog","nav.quote":"Angebot anfragen","hero.h":"Mit Ihrem Namen drauf.","hero.p":"Wir lassen Fernseher, Tablets, Wearables, Audio und Haushaltsger\xE4te f\xFCr andere Marken fertigen. Geben Sie Ihre ein und sehen Sie, wie es aussieht.","show.label":"Produkt-Highlights","show.pause":"Laufendes Banner anhalten","show.play":"Laufendes Banner starten","show.0":"82 Zoll, 4K, Streaming eingebaut.","show.1":"Android auf 10,1 Zoll, in Schwarz oder Wei\xDF.","show.2":"Anrufe, Schlaf und Puls am Handgelenk.","show.3":"Soundbar und Subwoofer, ohne Kabel dazwischen.","show.4":"140 m\xB3 saubere Luft pro Stunde.","hero.label":"Ihr Markenname","hero.ph":"Ihre Marke","hero.browse":"{n} Produkte ansehen","hero.hint":"Scrollen, um den Fernseher zu zerlegen","parts.h":"Jedes Teil ist Ihre Wahl.","parts.p":"Ihr Name steht drauf. Also entscheiden Sie, was drinsteckt.","parts.0.h":"Panel","parts.0.p":"14 Gr\xF6\xDFen von 18,5 bis 82 Zoll, in HD, Full HD oder 4K UHD.","parts.1.h":"Hintergrundbeleuchtung","parts.1.p":"LED bei allen Modellen, ausgelegt auf 30.000 Stunden.","parts.2.h":"System","parts.2.p":"Android TV, VIDAA mit Netflix und YouTube oder ein einfacher Fernseher ohne Smart-System.","parts.3.h":"Tuner und Anschl\xFCsse","parts.3.p":"DVB-T2, C und S2 mit CI+-Schacht, dazu HDMI und USB. Einige Modelle mit DVD-Player oder 12-V-Betrieb.","parts.4.h":"Ton","parts.4.p":"Zwei Breitbandlautsprecher mit bis zu je 8 W.","parts.5.h":"Rahmen und Logo","parts.5.p":"Hier sitzt Ihr Logo. Das Bildschirmmen\xFC gibt es in sieben Sprachen.","sizes.h":"Vierzehn Gr\xF6\xDFen von einem Lieferanten.","sizes.p":"{n} Fernseher als Ausgangspunkt. 4K UHD gibt es ab 43 Zoll.","sizes.a":"Alle {n} Fernseher ansehen","sizes.as":"Erh\xE4ltlich als","range.0.h":"Tablets","range.0.p":"Android-Tablets mit 7 und 10,1 Zoll und WLAN, teils mit 3G- oder 4G-SIM-Schacht.","range.0.a":"{n} Tablets ansehen","range.1.h":"Uhren und Tracker","range.1.p":"Puls, Schlaf und Schritte, dazu Anrufe und Nachrichten direkt am Handgelenk.","range.1.a":"{n} Wearables ansehen","range.2.h":"Soundbars und Lautsprecher","range.2.p":"Soundbars mit HDMI ARC oder kabellosem Subwoofer und kleine Bluetooth-Lautsprecher, die sich zum Stereopaar koppeln lassen.","range.2.a":"{n} Audioprodukte ansehen","range.3.h":"Haushaltsger\xE4te","range.3.p":"Saugroboter, Luftreiniger mit HEPA-Filter, Abfalleimer mit Sensor und ein Mixer mit Doppelklinge.","range.3.a":"{n} Ger\xE4te ansehen","proc.h":"Von der ersten Nachricht bis in Ihr Lager.","proc.0.h":"Beschaffung","proc.0.p":"Sagen Sie uns, was Sie brauchen und welchen Preis Sie erreichen m\xFCssen. Wir finden es, mit \xFCber 20 Jahren Fabrikkontakten.","proc.1.h":"OEM und ODM","proc.1.p":"Ihre Marke auf einem unserer Modelle oder ein Produkt nach Ihrer Spezifikation.","proc.2.h":"Ihre Verpackung","proc.2.p":"Unser Grafikteam gestaltet Geschenkbox, Karton, Anleitung und Garantiekarte und l\xE4sst die Anleitung f\xFCr Ihren Markt \xFCbersetzen.","proc.3.h":"Produktionsverfolgung","proc.3.p":"Wir begleiten Ihren Auftrag von der Wareneingangspr\xFCfung bis zum fertigen Produkt. So fallen Probleme vor dem Versand auf.","proc.4.h":"Qualit\xE4tskontrolle","proc.4.p":"Auf Wunsch organisieren wir Pr\xFCfungen durch akkreditierte Stellen wie VDE und SGS, mit denen wir seit Jahrzehnten arbeiten.","proc.5.h":"Versand","proc.5.p":"Unser Logistikteam organisiert die Lieferung und k\xFCmmert sich, wenn unterwegs etwas dazwischenkommt.","co.h":"Seit 2002 im Gesch\xE4ft.","co.p1":"Jaynics begann als Einkaufsb\xFCro f\xFCr einen deutschen Kunden. Die Aufgabe ist geblieben: die richtige Fabrik finden, den Preis verhandeln und den Auftrag bis zum Versand begleiten.","co.p2":"Einkaufen in China wird schwierig, wenn Zeitzone, Sprache und Arbeitsweise anders sind. Wir arbeiten in derselben Zeitzone wie die Fabriken und kl\xE4ren Ihre Fragen, solange dort jemand da ist.","co.you":"Ihre Uhrzeit","co.we":"Unsere Uhrzeit in Neu-Taipeh","cat.h":"Der Katalog","cat.search":"Gr\xF6\xDFe, Name oder Modell suchen","cat.all":"Alle","cat.vidaa":"VIDAA-TV","cat.android":"Android-TV","cat.led":"LED-TV","cat.tablet":"Tablets","cat.watch":"Smartwatches","cat.band":"Fitnesstracker","cat.speaker":"Audio","cat.home":"Haushalt","cat.tv":"Alle Fernseher","cat.wear":"Wearables","cat.count":"{n} Produkte","cat.count1":"1 Produkt","cat.more":"Alle {n} anzeigen","cat.add":"Zur Anfrage","cat.added":"Hinzugef\xFCgt","cat.none":"Keine Treffer f\xFCr \u201E{q}\u201C. Versuchen Sie eine Gr\xF6\xDFe wie 55 oder lassen Sie uns danach suchen.","cat.ask":"Suche beauftragen","cat.open":"Technische Daten","q.h":"Sagen Sie uns, was Sie brauchen.","q.p":"Hier entsteht eine E-Mail an unser Verkaufsteam. Sie k\xF6nnen sie vor dem Senden pr\xFCfen.","q.name":"Ihr Name","q.company":"Marke oder Firma","q.mail":"E-Mail","q.country":"Land","q.qty":"Menge","q.qtyph":"z. B. 500 St\xFCck","q.items":"Produkte","q.noitems":"Noch keine. F\xFCgen Sie welche aus dem Katalog hinzu oder beschreiben Sie unten Ihren Bedarf.","q.remove":"{x} entfernen","q.cust":"Was soll Ihre Marke tragen?","q.c0":"Logo am Produkt","q.c1":"Verpackung","q.c2":"Anleitung und \xDCbersetzung","q.msg":"Weitere Angaben","q.msgph":"Zielpreis, Zertifikate, Liefertermin","q.send":"Als E-Mail \xF6ffnen","q.copy":"Text kopieren","q.sent":"Ihr E-Mail-Programm sollte jetzt ge\xF6ffnet sein. Falls nicht, kopieren Sie den Text und senden Sie ihn an sales@jaynics.com.","q.copied":"Kopiert. F\xFCgen Sie den Text in eine E-Mail an sales@jaynics.com ein.","q.nocopy":"Kopieren ist in diesem Browser gesperrt. Bitte schreiben Sie an sales@jaynics.com.","q.err":"Bitte geben Sie Ihren Namen und eine E-Mail-Adresse an, damit wir antworten k\xF6nnen.","ft.phone":"Telefon","ft.mail":"E-Mail","ft.addr":"Adresse","ft.terms":"Nutzungsbedingungen","ft.disc":"Haftungsausschluss","spec.note":"Technische Daten auf Englisch.","nav.places":"Szenen","place.label":"Produkte in Szene gesetzt","place.see":"In 3D ansehen","place.92":"Geh\xE4use aus Zinklegierung, Schutzart IP67.","place.108":"82 Zoll in 4K.","place.94":"15 Gramm am Handgelenk.","place.132":"Vier Farben. Zwei davon ergeben Stereo.","place.93":"Schritte, Schlaf, Puls, Temperatur.","place.84":"Ein Lautsprecher mit Flamme.","place.98":"Bergluft f\xFCr zu Hause.","place.133":"10,1 Zoll, 485 Gramm.","place.89":"Stahlband, innen smart.","place.83":"Hackt, mixt, p\xFCriert.","place.104":"40 Watt, und kein Kabel zum Bass.","place.85":"Saugt bis zu zwei Stunden und f\xE4hrt dann selbst heim.","one.tablet":"Android-Tablet","pp.back":"Alle Produkte","pp.drag":"Zum Drehen ziehen","pp.view":"3D-Ansicht von {x}. Mit den Pfeiltasten drehen.","pp.brand":"Mit Ihrer Marke ansehen","pp.in":"Vergr\xF6\xDFern","pp.out":"Verkleinern","pp.full":"Vollansicht","pp.exit":"Vollansicht verlassen","pp.save":"Merken","pp.saved":"Gemerkt","pp.cmp":"Vergleichen","pp.cmpd":"Im Vergleich","pp.copy":"Link kopieren","pp.copied":"Link kopiert","pp.print":"Datenblatt drucken","pp.also":"Mehr aus dieser Reihe","pp.seen":"Zuletzt angesehen","pp.prev":"Zur\xFCck","pp.next":"Weiter","pp.colour":"Farbe","act.power":"Einschalten|Ausschalten","act.flame":"Flamme an|Flamme aus","act.lid":"Deckel \xF6ffnen|Deckel schlie\xDFen","act.air":"L\xFCfter an|L\xFCfter aus","act.clean":"Reinigung starten|Anhalten","act.blend":"Mixen|Stopp","cmp.h":"Vergleich","cmp.go":"{n} vergleichen","cmp.one":"Noch ein Produkt ausw\xE4hlen","cmp.clear":"Vergleich leeren","cmp.diff":"Nur Unterschiede","cmp.yes":"Ja","cmp.no":"Nein","cat.saved":"Gemerkt","cat.nosaved":"Noch nichts gemerkt. Tippen Sie auf das Herz an einem Produkt.","sort.label":"Sortieren","sort.0":"Unsere Reihenfolge","sort.1":"Kleinste zuerst","sort.2":"Gr\xF6\xDFte zuerst","sort.3":"Name","faq.h":"H\xE4ufige Fragen","faq.0.q":"K\xF6nnen die Produkte unsere Marke tragen?","faq.0.a":"Ja, genau das machen wir. Ihre Marke kommt auf eines unserer Modelle, oder wir lassen ein Produkt nach Ihren Vorgaben fertigen. Geben Sie auf einer Produktseite Ihren Namen ein, dann sehen Sie es.","faq.1.q":"Wer k\xFCmmert sich um Karton und Anleitung?","faq.1.a":"Unser Grafikteam. Es gestaltet Geschenkkarton, Umkarton, Anleitung und Garantiekarte und l\xE4sst die Anleitung f\xFCr Ihren Markt \xFCbersetzen.","faq.2.q":"Wie wird die Qualit\xE4t gepr\xFCft?","faq.2.a":"Wir begleiten Ihren Auftrag von der ersten Materialpr\xFCfung bis zur fertigen Ware und k\xF6nnen Pr\xFCfungen durch akkreditierte Stellen wie VDE und SGS veranlassen.","faq.3.q":"Welche Sprachen hat das TV-Men\xFC?","faq.3.a":"Deutsch, Englisch, Franz\xF6sisch, Italienisch, Spanisch, Portugiesisch und Niederl\xE4ndisch.","faq.4.q":"Mein Produkt steht nicht im Katalog.","faq.4.a":"Sagen Sie uns, was Sie brauchen und welchen Preis Sie erreichen m\xFCssen. Das Finden geh\xF6rt zu unserer Arbeit.","faq.5.q":"Wie bekomme ich einen Preis?","faq.5.a":"F\xFCgen Sie passende Produkte zur Anfrage hinzu, f\xFCllen Sie das kurze Formular unten aus und schicken Sie es an unser Verkaufsteam.","help.h":"Kontakt","help.p":"Schreiben Sie uns oder rufen Sie an. Wir sitzen in New Taipei City, Taiwan.","help.top":"Nach oben","cat.tvs":"Fernseher","pdf.a":"Katalog herunterladen (PDF)","plan.h":"Wie viele, und bis wann?","plan.p":"W\xE4hlen Sie Produkt und Menge und sehen Sie, wie lange der Auftrag dauert, von der Druckvorlage bis in Ihr Lager.","plan.kind":"Produkt","plan.units":"St\xFCck","plan.min":"Mindestmenge: {n} St\xFCck","plan.low":"Unter der Mindestmenge von {n} St\xFCck. Fragen Sie trotzdem.","plan.art":"Gestaltung","plan.make":"Produktion","plan.check":"Pr\xFCfung","plan.ship":"Seefracht","plan.w":"{n} Wochen","plan.w1":"1 Woche","plan.when":"Um den {d} in Ihrem Lager","plan.weeks":"{n} Wochen ab Ihrer Freigabe des Musters","plan.use":"In meine Anfrage \xFCbernehmen","plan.used":"Menge in die Anfrage \xFCbernommen","plan.note":"Beispielwerte. Mindestmengen und Termine best\xE4tigen wir in jedem Angebot.","pp.moq":"Ab {n} St\xFCck, rund {w} Wochen bis in Ihr Lager (Beispielwerte)","pa.h":"Die Papiere, die Ihr Markt verlangt.","pa.p":"Welche Zeichen und Berichte ein Produkt braucht, h\xE4ngt vom Verkaufsland ab. W\xE4hlen Sie Ihren Markt.","pa.mk":"Markt","mk.eu":"Europ\xE4ische Union","mk.uk":"Gro\xDFbritannien","mk.us":"USA","mk.tw":"Taiwan","pa.ce":"Elektrische Sicherheit, St\xF6rungen und Funk.","pa.rohs":"Grenzwerte f\xFCr Blei und andere Schadstoffe.","pa.label":"EU-Energielabel, Pflicht f\xFCr Fernseher.","pa.weee":"R\xFCcknahme und Recycling alter Ger\xE4te.","pa.ukca":"Das britische Zeichen f\xFCr Sicherheit und Funk.","pa.ukrohs":"Grenzwerte f\xFCr Blei und andere Schadstoffe.","pa.uklabel":"Britisches Energielabel, Pflicht f\xFCr Fernseher.","pa.fcc":"Grenzwerte f\xFCr Funk und elektrische St\xF6rungen.","pa.ul":"Sicherheitspr\xFCfung, die die meisten US-H\xE4ndler verlangen.","pa.guide":"Gelbes Energielabel, Pflicht f\xFCr Fernseher.","pa.bsmi":"Pr\xFCfung von Sicherheit und St\xF6rungen bei Elektroger\xE4ten.","pa.ncc":"Zulassung f\xFCr alles mit WLAN oder Bluetooth.","pa.ask":"Diese Unterlagen anfragen","pa.used":"In Ihre Nachricht \xFCbernommen","pa.line":"Bitte senden Sie die Unterlagen f\xFCr: {x}","re.h":"Das sagen Kunden","re.tag":"Beispiel","re.0":"Hier steht, was ein Kunde \xFCber seinen ersten Auftrag sagt.","re.1":"Hier steht, was ein Kunde \xFCber Karton und Anleitung sagt.","re.2":"Hier steht, warum ein Kunde wieder bestellt hat.","re.by":"Name, Firma, Land","ch.h":"Fragen Sie uns","ch.auto":"Automatische Antworten","ch.hi":"Hallo! W\xE4hlen Sie eine Frage oder schreiben Sie selbst.","ch.ph":"Frage schreiben","ch.send":"Senden","ch.wait":"Schreibt","ch.q.brand":"Geht das mit unserer Marke?","ch.q.time":"Mindestmenge und Lieferzeit?","ch.q.sample":"Bekomme ich ein Muster?","ch.q.price":"Wie bekomme ich einen Preis?","ch.time":"Das h\xE4ngt von Produkt und Menge ab. Der Auftragsplaner zeigt beides.","ch.sample":"Ja. \xD6ffnen Sie ein Produkt und dr\xFCcken Sie \u201EMuster anfragen\u201C.","ch.cert":"Das h\xE4ngt vom Verkaufsland ab. W\xE4hlen Sie Ihren Markt, dann sehen Sie, was n\xF6tig ist.","ch.none":"Darauf habe ich keine fertige Antwort. Bitte fragen Sie unser Verkaufsteam.","ch.go#plan":"Planer \xF6ffnen","ch.go#catalogue":"Katalog \xF6ffnen","ch.go#papers":"Papiere ansehen","ch.go#quote":"Anfrage \xF6ffnen","nw.h":"Neue Produkte per E-Mail.","nw.ph":"Ihre E-Mail-Adresse","nw.go":"Anmelden","nw.ok":"Vielen Dank. (Vorschau: Es wurde nichts gesendet.)","nw.err":"Bitte pr\xFCfen Sie die E-Mail-Adresse.","sa.a":"Muster anfragen","sa.h":"Erst testen.","sa.p":"Sagen Sie uns, wohin es gehen soll. Wir melden uns mit Kosten und Termin.","sa.addr":"Wohin soll es gehen?","sa.logo":"Mit unserem Logo","sa.go":"Anfrage senden","sa.err":"Bitte Name, E-Mail und Adresse ausf\xFCllen.","sa.ok":"Vielen Dank.","sa.okp":"Dies ist eine Vorschau, es wurde nichts gesendet.","ro.a":"In Ihrem Raum","ro.hint":"Ziehen zum Bewegen. Zwei Finger oder Mausrad f\xFCr die Gr\xF6\xDFe.","ro.wait":"Ihr Browser fragt vielleicht nach der Kamera. Das Bild bleibt auf Ihrem Ger\xE4t.","ro.no":"Kein Kamerabild. Nehmen Sie stattdessen ein Foto Ihres Raums.","ro.bad":"Diese Datei lie\xDF sich nicht \xF6ffnen. Bitte JPG oder PNG nehmen.","ro.photo":"Foto nehmen","ro.cam":"Kamera versuchen","ro.shot":"Bild speichern","ro.saved":"Bild gespeichert","ro.l":"Nach links drehen","ro.r":"Nach rechts drehen"}},Up={Features:["\u7522\u54C1\u7279\u8272","Merkmale"],Specifications:["\u898F\u683C","Technische Daten"],Specification:["\u898F\u683C","Technische Daten"],"Features & specification":["\u7279\u8272\u8207\u898F\u683C","Merkmale und Daten"],Accessories:["\u914D\u4EF6","Zubeh\xF6r"],Display:["\u986F\u793A","Display"],"Atv system":["\u985E\u6BD4\u96FB\u8996","Analog-TV"],"Dtv system":["\u6578\u4F4D\u96FB\u8996","Digital-TV"],"Video input":["\u5F71\u50CF\u8F38\u5165","Videoeingang"],"Audio output":["\u97F3\u8A0A\u8F38\u51FA","Audioausgang"],"Smart tv":["\u667A\u6167\u96FB\u8996","Smart-TV"],Others:["\u5176\u4ED6","Sonstiges"],"Supported discs":["\u652F\u63F4\u5149\u789F","Unterst\xFCtzte Discs"],"The air is cleaned in four steps:":["\u56DB\u6B65\u9A5F\u6DE8\u5316\u7A7A\u6C23","So wird die Luft gereinigt"],Resolution:["\u89E3\u6790\u5EA6","Aufl\xF6sung"],"Contrast Ratio":["\u5C0D\u6BD4\u5EA6","Kontrast"],Luminance:["\u4EAE\u5EA6","Helligkeit"],"View Angle":["\u53EF\u8996\u89D2\u5EA6","Blickwinkel"],"Response Time":["\u53CD\u61C9\u6642\u9593","Reaktionszeit"],"Life Time":["\u58FD\u547D","Lebensdauer"],"Video System":["\u5F71\u50CF\u7CFB\u7D71","Videosystem"],"Sound System":["\u97F3\u8A0A\u7CFB\u7D71","Tonsystem"],"Basic Function":["\u57FA\u672C\u529F\u80FD","Grundfunktionen"],"AV Color System":["AV \u5F69\u8272\u7CFB\u7D71","AV-Farbsystem"],"HD-Input Format":["HD \u8F38\u5165\u683C\u5F0F","HD-Eingangsformate"],"Output Power":["\u8F38\u51FA\u529F\u7387","Ausgangsleistung"],"Speaker Unit":["\u5587\u53ED\u55AE\u9AD4","Lautsprecher"],Processor:["\u8655\u7406\u5668","Prozessor"],CPU:["\u8655\u7406\u5668","Prozessor"],RAM:["\u8A18\u61B6\u9AD4","Arbeitsspeicher"],"NAND Flash":["\u5132\u5B58\u7A7A\u9593","Speicher"],"Internal Memory":["\u5132\u5B58\u7A7A\u9593","Speicher"],"Internet Connection":["\u7DB2\u8DEF\u9023\u7DDA","Internetverbindung"],Connector:["\u9023\u63A5\u57E0","Anschl\xFCsse"],"OSD Languages":["\u9078\u55AE\u8A9E\u8A00","Men\xFCsprachen"],"Power Source":["\u96FB\u6E90","Stromversorgung"],"Power Supply":["\u96FB\u6E90","Stromversorgung"],"Power Saving":["\u5F85\u6A5F\u8017\u96FB","Standby-Verbrauch"],Dimension:["\u5C3A\u5BF8","Abmessungen"],Dimensions:["\u5C3A\u5BF8","Abmessungen"],"Dimension (mm)":["\u5C3A\u5BF8 (mm)","Abmessungen (mm)"],Weight:["\u91CD\u91CF","Gewicht"],Material:["\u6750\u8CEA","Material"],Battery:["\u96FB\u6C60","Akku"],Charging:["\u5145\u96FB\u65B9\u5F0F","Laden"],Waterproof:["\u9632\u6C34\u7B49\u7D1A","Schutzart"],"Operating System":["\u4F5C\u696D\u7CFB\u7D71","Betriebssystem"],"Display Size":["\u87A2\u5E55\u5C3A\u5BF8","Displaygr\xF6\xDFe"],"Display Type":["\u87A2\u5E55\u985E\u578B","Displaytyp"],"Display Resolution":["\u87A2\u5E55\u89E3\u6790\u5EA6","Displayaufl\xF6sung"],Camera:["\u76F8\u6A5F","Kamera"],Connectivity:["\u9023\u7DDA","Konnektivit\xE4t"],Adaptor:["\u8B8A\u58D3\u5668","Netzteil"],Connection:["\u9023\u63A5\u65B9\u5F0F","Anschluss"],"Free APP":["\u642D\u914D App","Kostenlose App"],"Heart rate chip":["\u5FC3\u7387\u6676\u7247","Pulssensor"],"Frequency Range":["\u983B\u7387\u7BC4\u570D","Frequenzbereich"],"Frequency Response":["\u983B\u7387\u97FF\u61C9","Frequenzgang"],"Signal to Noise Ratio":["\u8A0A\u566A\u6BD4","Signal-Rausch-Abstand"],"External Expansion":["\u64F4\u5145","Erweiterung"],"Built-in microphone":["\u5167\u5EFA\u9EA5\u514B\u98A8","Mikrofon"],"Built-in speaker":["\u5167\u5EFA\u5587\u53ED","Lautsprecher"],Output:["\u8F38\u51FA","Ausgang"],Housing:["\u5916\u6BBC","Geh\xE4use"]},Qr=(i,e)=>e==="en"||!Up[i]?i.replace("Atv","ATV").replace("Dtv","DTV").replace("Smart tv","Smart TV"):Up[i][e==="zh"?0:1];var Ln=[{id:108,name:'82" VIDAA 4K UHD TV',desc:"81.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / VIDAA, built-in Netflix, Disney+, YouTube, Prime Video, etc.",cat:"vidaa",size:82,n:1,secs:[["Display",[["Display","207 cm / 82-Inch (81.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL"]]],["Dtv system",[["Video System","MPEG-2, MPEG-4, H.265.Main@L5.1-4096*2160@75fps"],["Sound System","MPEG-1 layer 1/2,MPEG-2 layer 2/AC3/EAC3"],["Basic Function","EPG, Subtitle, LCN, TELETEXT"]]],["Video input",[["AV Color System","PAL, NTSC"],["HD-Input Format","480i, 480p, 720p, 1080i, 1080p, 2160P"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9602, ARM CA53*4-core"],["RAM","1.5 GB"],["NAND Flash","4 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n/ac, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Optical, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1833 (W) x 379 (D) x 1124 (H) (with Stand), 1833 (W) x 77 (D) x 1064 (H) (without Stand)"],["Weight","Approx. 41.1 kg (with Stand), Approx. 39.9 kg (without Stand)"]]]],g:["m",0],a:"w"},{id:107,name:'75" VIDAA 4K UHD TV',desc:"74.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / VIDAA, built-in Netflix, Disney+, YouTube, Prime Video, etc.",cat:"vidaa",size:75,n:3,secs:[["Display",[["Display","189 cm / 75-Inch (74.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL"]]],["Dtv system",[["Video System","MPEG-2, MPEG-4, H.265.Main@L5.1-4096*2160@75fps"],["Sound System","MPEG-1 layer 1/2,MPEG-2 layer 2/AC3/EAC3"],["Basic Function","EPG, Subtitle, LCN, TELETEXT"]]],["Video input",[["AV Color System","PAL, NTSC"],["HD-Input Format","480i, 480p, 720p, 1080i, 1080p, 2160P"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9602, ARM CA53*4-core"],["RAM","1.5 GB"],["NAND Flash","4 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n/ac, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Optical, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1684 (W) x 289 (D) x 1028 (H) (with Stand), 1684 (W) x 85 (D) x 965 (H) (without Stand)"],["Weight","Approx. 31.4 kg (with Stand), Approx. 30.8 kg (without Stand)"]]]],g:["m",1,2],a:"r"},{id:106,name:'70" VIDAA 4K UHD TV',desc:"69.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / VIDAA, built-in Netflix, Disney+, YouTube, Prime Video, etc.",cat:"vidaa",size:70,n:2,secs:[["Display",[["Display","178 cm / 70-Inch (69.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL"]]],["Dtv system",[["Video System","MPEG-2, MPEG-4, H.265.Main@L5.1-4096*2160@75fps"],["Sound System","MPEG-1 layer 1/2,MPEG-2 layer 2/AC3/EAC3"],["Basic Function","EPG, Subtitle, LCN, TELETEXT"]]],["Video input",[["AV Color System","PAL, NTSC"],["HD-Input Format","480i, 480p, 720p, 1080i, 1080p, 2160P"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9602, ARM CA53*4-core"],["RAM","1.5 GB"],["NAND Flash","4 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n/ac, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Optical, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1581 (W) x 254 (D) x 944 (H) (with Stand), 1581 (W) x 82 (D) x 882 (H) (without Stand)"],["Weight","Approx. 21.2 kg (with Stand), Approx. 21.0 kg (without Stand)"]]]],g:["m",0,1],a:"k"},{id:82,name:'65" VIDAA 4K UHD TV',desc:"64.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / VIDAA, built-in Netflix, Disney+, YouTube, Prime Video, etc.",cat:"vidaa",size:65,n:4,secs:[["Display",[["Display","164 cm / 65-Inch (64.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL"]]],["Dtv system",[["Video System","MPEG-2, MPEG-4, H.265.Main@L5.1-4096*2160@75fps"],["Sound System","MPEG-1 layer 1/2,MPEG-2 layer 2/AC3/EAC3"],["Basic Function","EPG, Subtitle, LCN, TELETEXT"]]],["Video input",[["AV Color System","PAL, NTSC"],["HD-Input Format","480i, 480p, 720p, 1080i, 1080p, 2160P"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9602, ARM CA53*4-core"],["RAM","1.5 GB"],["NAND Flash","4 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n/ac, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Optical, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1461 (W) x 254 (D) x 905 (H) (with Stand), 1461 (W) x 81 (D) x 843 (H) (without Stand)"],["Weight","Approx. 16.8 kg (with Stand), Approx. 16.6 kg (without Stand)"]]]],g:["m",0,1,2,3],a:"w"},{id:81,name:'55" VIDAA 4K UHD TV',desc:"54.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / VIDAA, built-in Netflix, Disney+, YouTube, Prime Video, etc.",cat:"vidaa",size:55,n:4,secs:[["Display",[["Display","139 cm / 55-Inch (54.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL"]]],["Dtv system",[["Video System","MPEG-2, MPEG-4, H.265.Main@L5.1-4096*2160@75fps"],["Sound System","MPEG-1 layer 1/2,MPEG-2 layer 2/AC3/EAC3"],["Basic Function","EPG, Subtitle, LCN, TELETEXT"]]],["Video input",[["AV Color System","PAL, NTSC"],["HD-Input Format","480i, 480p, 720p, 1080i, 1080p, 2160P"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9602, ARM CA53*4-core"],["RAM","1.5 GB"],["NAND Flash","4 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n/ac, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Optical, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1244 (W) x 243 (D) x 781 (H) (with Stand), 1244 (W) x 79 (D) x 723 (H) (without Stand)"],["Weight","Approx. 11.5 kg (with Stand), Approx. 11.4 kg (without Stand)"]]]],g:["m",0,1,2,3],a:"r"},{id:80,name:'50" VIDAA 4K UHD TV',desc:"49.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / VIDAA, built-in Netflix, Disney+, YouTube, Prime Video, etc.",cat:"vidaa",size:50,n:4,secs:[["Display",[["Display","126 cm / 50-Inch (49.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL"]]],["Dtv system",[["Video System","MPEG-2, MPEG-4, H.265.Main@L5.1-4096*2160@75fps"],["Sound System","MPEG-1 layer 1/2,MPEG-2 layer 2/AC3/EAC3"],["Basic Function","EPG, Subtitle, LCN, TELETEXT"]]],["Video input",[["AV Color System","PAL, NTSC"],["HD-Input Format","480i, 480p, 720p, 1080i, 1080p, 2160P"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9602, ARM CA53*4-core"],["RAM","1.5 GB"],["NAND Flash","4 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n/ac, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Optical, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1130 (W) x 243 (D) x 718 (H) (with Stand), 1130 (W) x 79 (D) x 659 (H) (without Stand)"],["Weight","Approx. 8.8 kg (with Stand), Approx. 8.7 kg (without Stand)"]]]],g:["m",0,1,2,3],a:"k"},{id:140,name:'43" VIDAA 4K UHD TV',desc:"42.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / VIDAA, built-in Netflix, Disney+, YouTube, Prime Video, etc.",cat:"vidaa",size:43,n:4,secs:[["Display",[["Display","108 cm / 43-Inch (42.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL"]]],["Dtv system",[["Video System","MPEG-2, MPEG-4, H.265.Main@L5.1-4096*2160@75fps"],["Sound System","MPEG-1 layer 1/2,MPEG-2 layer 2/AC3/EAC3"],["Basic Function","EPG, Subtitle, LCN, TELETEXT"]]],["Video input",[["AV Color System","PAL, NTSC"],["HD-Input Format","480i, 480p, 720p, 1080i, 1080p, 2160P"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9602, ARM CA53*4-core"],["RAM","1.5 GB"],["NAND Flash","4 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n/ac, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Optical, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","973 (W) x 207 (D) x 616 (H) (with Stand), 973 (W) x 83 (D) x 566 (H) (without Stand)"],["Weight","Approx. 6.80 kg (with Stand), Approx. 6.75 kg (without Stand)"]]]],g:["m",0,1,2,3],a:"w"},{id:78,name:'40" VIDAA FHD TV',desc:"39.5-inch / 1920x1080 / HDMI / CI+ / DVB-T2, C, S2 / VIDAA, built-in Netflix, Disney+, YouTube, Prime Video, etc.",cat:"vidaa",size:40,n:4,secs:[["Display",[["Display","100 cm / 40-Inch (39.5\u201D) TFT panel with LED backlight"],["Resolution","1920 x 1080 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30.000 Hours"]]],["Atv system",[["Video System","PAL"]]],["Dtv system",[["Video System","MPEG-2, MPEG-4, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2/AC3/EAC3"],["Basic Function","EPG, Subtitle, LCN, TELETEXT"]]],["Video input",[["AV Color System","PAL, NTSC"],["HD-Input Format","480i, 480p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9602, ARM CA53*4-Core"],["RAM","1 GB"],["NAND Flash","4 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Optical, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","907 (W) x 207 (D) x 568 (H) (with Stand), 907 (W) x 81 (D) x 519 (H) (without Stand)"],["Weight","Approx. 5.5 kg (with Stand), Approx. 5.4 kg (without Stand)"]]]],g:["m",0,1,2,3],a:"r"},{id:77,name:'32" VIDAA HD TV',desc:"31.5-inch / 1366x768 / HDMI / CI+ / DVB-T2, C, S2 / VIDAA, built-in Netflix, Disney+, YouTube, Prime Video, etc.",cat:"vidaa",size:32,n:4,secs:[["Display",[["Display","80 cm / 32-Inch (31.5\u201D) TFT panel with LED backlight"],["Resolution","1366 x 768 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30.000 Hours"]]],["Atv system",[["Video System","PAL"]]],["Dtv system",[["Video System","MPEG-2, MPEG-4, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2/AC3/EAC3"],["Basic Function","EPG, Subtitle, LCN, TELETEXT"]]],["Video input",[["AV Color System","PAL, NTSC"],["HD-Input Format","480i, 480p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9602, ARM CA53*4-Core"],["RAM","1 GB"],["NAND Flash","4 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Optical, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","732 (W) x 191 (D) x 481 (H) (with Stand), 732 (W) x 70 (D) x 434 (H) (without Stand)"],["Weight","Approx. 3.8 kg (with Stand), Approx. 3.7 kg (without Stand)"]]]],g:["m",0,1,2,3],a:"k"},{id:76,name:'82" Android 4K UHD TV',desc:"81.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / Android",cat:"android",size:82,n:3,secs:[["Display",[["Display","207 cm / 82-Inch (81.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p, 2160p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9632, A53*4-core"],["RAM","1.5 GB"],["NAND Flash","8 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1833 (W) x 379 (D) x 1124 (H) (with Stand), 1833 (W) x 77 (D) x 1064 (H) (without Stand)"],["Weight","Approx. 41.1 kg (with Stand), Approx. 39.9 kg (without Stand)"]]]],g:["m",1,2],a:"w"},{id:75,name:'75" Android 4K UHD TV',desc:"74.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / Android",cat:"android",size:75,n:4,secs:[["Display",[["Display","189 cm / 75-Inch (74.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p, 2160p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (12W/8\u03A9)"]]],["Smart tv",[["Processor","9632, A53*4-core"],["RAM","1.5 GB"],["NAND Flash","8 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1684 (W) x 289 (D) x 1028 (H) (with Stand), 1684 (W) x 85 (D) x 965 (H) (without Stand)"],["Weight","Approx. 31.4 kg (with Stand), Approx. 30.8 kg (without Stand)"]]]],g:["m",1,2,3],a:"r"},{id:74,name:'70" Android 4K UHD TV',desc:"69.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / Android",cat:"android",size:70,n:4,secs:[["Display",[["Display","178 cm / 70-Inch (69.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p, 2160p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9632, A53*4-core"],["RAM","1.5 GB"],["NAND Flash","8 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1581 (W) x 254 (D) x 944 (H) (with Stand), 1581 (W) x 82 (D) x 882 (H) (without Stand)"],["Weight","Approx. 21.2 kg (with Stand), Approx. 21.0 kg (without Stand)"]]]],g:["m",1,2,3],a:"k"},{id:73,name:'65" Android 4K UHD TV',desc:"64.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / Android",cat:"android",size:65,n:3,secs:[["Display",[["Display","164 cm / 65-Inch (64.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p, 2160p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9632, A53*4-core"],["RAM","1.5 GB"],["NAND Flash","8 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1461 (W) x 254 (D) x 905 (H) (with Stand), 1461 (W) x 81 (D) x 843 (H) (without Stand)"],["Weight","Approx. 17.3 kg (with Stand), Approx. 17.1 kg (without Stand)"]]]],g:["m",1,2],a:"w"},{id:72,name:'58" Android 4K UHD TV',desc:"57.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / Android",cat:"android",size:58,n:3,secs:[["Display",[["Display","147 cm / 58-Inch (57.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p, 2160p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9632, A53*4-core"],["RAM","1.5 GB"],["NAND Flash","8 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1299 (W) x 243 (D) x 822 (H) (with Stand), 1299 (W) x 79 (D) x 759 (H) (without Stand)"],["Weight","Approx. 13.6 kg (with Stand), Approx. 13.5 kg (without Stand)"]]]],g:["m",1,2],a:"r"},{id:71,name:'55" Android 4K UHD TV',desc:"54.6-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / Android",cat:"android",size:55,n:3,secs:[["Display",[["Display","139 cm / 55-Inch (54.6\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p, 2160p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9632, A53*4-core"],["RAM","1.5 GB"],["NAND Flash","8 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1244 (W) x 243 (D) x 782 (H) (with Stand), 1244 (W) x 79 (D) x 722 (H) (without Stand)"],["Weight","Approx. 11.1 kg (with Stand), Approx. 11.0 kg (without Stand)"]]]],g:["m",1,2],a:"k"},{id:70,name:'50" Android 4K UHD TV',desc:"49.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / Android",cat:"android",size:50,n:4,secs:[["Display",[["Display","126 cm / 50-Inch (49.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p, 2160p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9632, A53*4-core"],["RAM","1.5 GB"],["NAND Flash","8 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1130 (W) x 243 (D) x 718 (H) (with Stand), 1130 (W) x 79 (D) x 659 (H) (without Stand)"],["Weight","Approx. 9.5 kg (with Stand), Approx. 9.4 kg (without Stand)"]]]],g:["m",1,2,3],a:"w"},{id:69,name:'43" Android 4K UHD TV',desc:"42.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / Android",cat:"android",size:43,n:4,secs:[["Display",[["Display","108 cm / 43-Inch (42.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p, 2160p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9632, A53*4-core"],["RAM","1.5 GB"],["NAND Flash","8 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","973 (W) x 207 (D) x 616 (H) (with Stand), 973 (W) x 83 (D) x 566 (H) (without Stand)"],["Weight","Approx. 6.9 kg (with Stand), Approx. 6.8 kg (without Stand)"]]]],g:["m",1,2,3],a:"r"},{id:68,name:'40" Android FHD TV',desc:"39.5-inch / 1920x1080 / HDMI / CI+ / DVB-T2, C, S2 / Android",cat:"android",size:40,n:4,secs:[["Display",[["Display","100 cm / 40-Inch (39.5\u201D) TFT panel with LED backlight"],["Resolution","1920 x 1080 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","6681, A53*4-core"],["RAM","1 GB"],["NAND Flash","8 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, PC-RGB (VGA), A/V, LAN (RJ45), Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","907 (W) x 207 (D) x 568 (H) (with Stand), 907 (W) x 81 (D) x 519 (H) (without Stand)"],["Weight","Approx. 5.8 kg (with Stand), Approx. 5.7 kg (without Stand)"]]]],g:["m",1,2,3],a:"k"},{id:67,name:'32" Android HD TV',desc:"31.5-inch / 1366x768 / HDMI / CI+ / DVB-T2, C, S2 / Android",cat:"android",size:32,n:4,secs:[["Display",[["Display","80 cm / 32-Inch (31.5\u201D) TFT panel with LED backlight"],["Resolution","1366 x 768 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","6681, A53*4-core"],["RAM","1 GB"],["NAND Flash","8 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, PC-RGB (VGA), A/V, LAN (RJ45), Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","732 (W) x 191 (D) x 481 (H) (with Stand), 732 (W) x 70 (D) x 434 (H) (without Stand)"],["Weight","Approx. 3.8 kg (with Stand), Approx. 3.7 kg (without Stand)"]]]],g:["m",1,2,3],a:"w"},{id:65,name:'24" Android HD TV',desc:"23.6-inch / 1366x768 / HDMI / CI+ / DVB-T2, C, S2 / Android",cat:"android",size:24,n:4,secs:[["Display",[["Display","60 cm / 24-Inch (23.6\u201D) TFT panel with LED backlight"],["Resolution","1366 x 768 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","3W x 2 @ 4\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (5W/4\u03A9)"]]],["Smart tv",[["Processor","6681, A53*4-core"],["RAM","1 GB"],["NAND Flash","8 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 2, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","557 (W) x 165 (D) x 369 (H) (with Stand), 557 (W) x 80 (D) x 333 (H) (without Stand)"],["Weight","Approx. 2.4 kg (with Stand), Approx. 2.3 kg (without Stand)"]]]],g:["m",1,2,3],a:"r"},{id:66,name:'24" Android FHD TV',desc:"23.8-inch / 1920x1080 / HDMI / CI+ / DVB-T2, C, S2 / Android",cat:"android",size:24,n:4,secs:[["Display",[["Display","61cm / 24-Inch (23.8\u201D) TFT panel with LED backlight"],["Resolution","1920 x 1080 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","3W x 2 @ 4\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (5W/4\u03A9)"]]],["Smart tv",[["Processor","6681, A53*4-core"],["RAM","1 GB"],["NAND Flash","8 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 2, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","557 (W) x 165 (D) x 367(H) (with Stand), 557 (W) x 79 (D) x 334 (H) (without Stand)"],["Weight","Approx. 2.4 kg (with Stand), Approx. 2.3 kg (without Stand)"]]]],g:["m",1,2,3],a:"k"},{id:136,name:'82" 4K UHD LED TV',desc:"81.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2",cat:"led",size:82,n:1,secs:[["Display",[["Display","207 cm / 82-Inch (81.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p, 2160p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, SCART, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1833 (W) x 379 (D) x 1124 (H) (with Stand), 1833 (W) x 77 (D) x 1064 (H) (without Stand)"],["Weight","Approx. 41.1 kg (with Stand), Approx. 39.9 kg (without Stand)"]]]],g:["m"],a:"w",r:1},{id:135,name:'75" 4K UHD LED TV',desc:"74.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2",cat:"led",size:75,n:2,secs:[["Display",[["Display","189 cm / 75-Inch (74.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p, 2160p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, SCART, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1684 (W) x 289 (D) x 1028 (H) (with Stand), 1684 (W) x 85 (D) x 965 (H) (without Stand)"],["Weight","Approx. 31.4 kg (with Stand), Approx. 30.8 kg (without Stand)"]]]],g:["m",1],a:"r"},{id:134,name:'70" 4K UHD LED TV',desc:"69.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2",cat:"led",size:70,n:2,secs:[["Display",[["Display","178 cm / 70-Inch (69.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p, 2160p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, SCART, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1581 (W) x 254 (D) x 944 (H) (with Stand), 1581 (W) x 82 (D) x 882 (H) (without Stand)"],["Weight","Approx. 21.2 kg (with Stand), Approx. 21.0 kg (without Stand)"]]]],g:["m",1],a:"k"},{id:137,name:'65" 4K UHD LED TV',desc:"64.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2",cat:"led",size:65,n:2,secs:[["Display",[["Display","164 cm / 65-Inch (64.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p, 2160p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, SCART, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1461 (W) x 254 (D) x 905 (H) (with Stand), 1461 (W) x 81 (D) x 843 (H) (without Stand)"],["Weight","Approx. 17.3 kg (with Stand), Approx. 17.1 kg (without Stand)"]]]],g:["m",1],a:"w"},{id:113,name:'55" 4K UHD LED TV',desc:"54.6-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2",cat:"led",size:55,n:2,secs:[["Display",[["Display","139 cm / 55-Inch (54.6\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p, 2160p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, SCART, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1244 (W) x 243 (D) x 782 (H) (with Stand), 1244 (W) x 79 (D) x 722 (H) (without Stand)"],["Weight","Approx. 11.1 kg (with Stand), Approx. 11.0 kg (without Stand)"]]]],g:["m",1],a:"r"},{id:114,name:'50" 4K UHD LED TV',desc:"49.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2",cat:"led",size:50,n:4,secs:[["Display",[["Display","126 cm / 50-Inch (49.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p, 2160p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, SCART, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1130 (W) x 243 (D) x 718 (H) (with Stand), 1130 (W) x 79 (D) x 659 (H) (without Stand)"],["Weight","Approx. 9.50 kg (with Stand), Approx. 9.40 kg (without Stand)"]]]],g:["m",1,2,3],a:"k"},{id:116,name:'43" FHD LED TV',desc:"42.5-inch / 1920x1080 / HDMI / CI+ / DVB-T2, C, S2",cat:"led",size:43,n:1,secs:[["Display",[["Display","108 cm / 43-Inch (42.5\u201D) TFT panel with LED backlight"],["Resolution","1920 x 1080 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, SCART, YPbPr, RF (TV), RF (Satellite TV), CI+, PC-RGB (VGA), PC Audio, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","973 (W) x 207 (D) x 616 (H) (with Stand), 973 (W) x 83 (D) x 566 (H) (without Stand)"],["Weight","Approx. 6.80 kg (with Stand), Approx. 6.75 kg (without Stand)"]]]],g:["m"],a:"w",r:1},{id:117,name:'40" FHD LED TV + DVD',desc:"39.5-inch / 1920x1080 / HDMI / CI+ / DVB-T2, C, S2 / DVD",cat:"led",size:40,n:5,secs:[["Display",[["Display","100 cm / 40-Inch (39.5\u201D) TFT panel with LED backlight"],["Resolution","1920 x 1080 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Supported discs",[["(12 cm)","DVD / CD / CD-R / CD-RW / DVD-R / DVD+R / DVD-RW / DVD+RW / VCD, / SVCD"]]],["Others",[["Connector","HD-Input x 2, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, PC-RGB (VGA), PC Audio, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","911 (W) x 205 (D) x 567 (H) (with Stand), 911 (W) x 95 (D) x 522 (H) (without Stand)"],["Weight","Approx. 6.90 kg (with Stand), Approx. 6.80 kg (without Stand)"]]]],g:["m",0,1,2,3,4],a:"r"},{id:118,name:'40" FHD LED TV',desc:"39.5-inch / 1920x1080 / HDMI / CI+ / DVB-T2, C, S2",cat:"led",size:40,n:4,secs:[["Display",[["Display","100 cm / 40-Inch (39.5\u201D) TFT panel with LED backlight"],["Resolution","1920 x 1080 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Others",[["Connector","HD-Input x 2, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, PC-RGB (VGA), PC Audio, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","907 (W) x 207 (D) x 568 (H) (with Stand), 907 (W) x 81 (D) x 519 (H) (without Stand)"],["Weight","Approx. 5.80 kg (with Stand), Approx. 5.70 kg (without Stand)"]]]],g:["m",1,2,3],a:"k"},{id:119,name:'32" HD LED TV + DVD',desc:"31.5-inch / 1366x768 / HDMI / CI+ / DVB-T2, C, S2 / DVD",cat:"led",size:32,n:5,secs:[["Display",[["Display","80 cm / 32-Inch (31.5\u201D) TFT panel with LED backlight"],["Resolution","1366 x 768 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Supported discs",[["(12 cm)","DVD / CD / CD-R / CD-RW / DVD-R / DVD+R / DVD-RW / DVD+RW / VCD, / SVCD"]]],["Others",["HD-Input x 3, USB x 2, SCART, YPbPr, RF (TV),",["Connector","RF (Satellite TV), CI+, PC-RGB (VGA), PC Audio, A/V, Coaxial, Earphone, German, English, French, Italian, Spanish,"],["OSD Languages","Portuguese, Dutch, AC 100-240V, 50/60Hz"],["Power Source","< 0.5 W (in standby)"],["Power Saving","732 (W) x 191 (D) x 481 (H) (with Stand)"],["Dimension (mm)","732 (W) x 70 (D) x 434 (H) (without Stand), Approx. 4.20 kg (with Stand)"],["Weight","Approx. 4.10 kg (without Stand)"]]]],g:["m",0,1,2,3,4],a:"w"},{id:120,name:'32" HD LED TV',desc:"31.5-inch / 1366x768 / HDMI / CI+ / DVB-T2, C, S2",cat:"led",size:32,n:4,secs:[["Display",[["Display","80 cm / 32-Inch (31.5\u201D) TFT panel with LED backlight"],["Resolution","1366 x 768 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Others",[["Connector","HD-Input x 2, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, PC-RGB (VGA), PC Audio, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","732 (W) x 191 (D) x 481 (H) (with Stand), 732 (W) x 70 (D) x 434 (H) (without Stand)"],["Weight","Approx. 3.80 kg (with Stand), Approx. 3.70 kg (without Stand)"]]]],g:["m",1,2,3],a:"r"},{id:121,name:'25" FHD LED TV + DVD',desc:"24.5-inch / 1920x1080 / HDMI / CI+ / DVB-T2, C, S2 / DVD",cat:"led",size:25,n:5,secs:[["Display",[["Display","62 cm / 25-Inch (24.5\u201D) TFT panel with LED backlight"],["Resolution","1920 x 1080 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","3W x 2 @ 4\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (5W/4\u03A9)"]]],["Supported discs",[["(12 cm)","DVD / CD / CD-R / CD-RW / DVD-R / DVD+R / DVD-RW / DVD+RW / VCD, / SVCD"]]],["Others",["HD-Input, USB x 2, SCART, YPbPr, RF (TV),",["Connector","RF (Satellite TV), CI+, PC-RGB (VGA), PC Audio, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","567 (W) x 165 (D) x 369 (H) (with Stand), 567 (W) x 85 (D) x 334 (H) (without Stand)"],["Weight","Approx. 2.80 kg (with Stand), Approx. 2.75 kg (without Stand)"]]]],g:["m",0,1,2,3,4],a:"k"},{id:122,name:'25" FHD LED TV + DVD + 12V',desc:"24.5-inch / 1920x1080 / HDMI / CI+ / DVB-T2, C, S2 / DVD / DC 12V",cat:"led",size:25,n:5,secs:[["Display",[["Display","62 cm / 25-Inch (24.5\u201D) TFT panel with LED backlight"],["Resolution","1920 x 1080 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","3W x 2 @ 4\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (5W/4\u03A9)"]]],["Supported discs",[["(12 cm)","DVD / CD / CD-R / CD-RW / DVD-R / DVD+R / DVD-RW / DVD+RW / VCD, / SVCD"]]],["Others",[["Connector","HD-Input, USB x 2, SCART, YPbPr, RF (TV), RF (Satellite TV), CI+, PC-RGB (VGA), PC Audio, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz, DC 12V"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","567 (W) x 165 (D) x 369 (H) (with Stand), 567 (W) x 85 (D) x 334 (H) (without Stand)"],["Weight","Approx. 2.80 kg (with Stand), Approx. 2.75 kg (without Stand)"]]]],g:["m",0,1,2,3,4],a:"w"},{id:123,name:'25" FHD LED TV',desc:"24.5-inch / 1920x1080 / HDMI / CI+ / DVB-T2, C, S2",cat:"led",size:25,n:4,secs:[["Display",[["Display","62 cm / 25-Inch (24.5\u201D) TFT panel with LED backlight"],["Resolution","1920 x 1080 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","3W x 2 @ 4\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (5W/4\u03A9)"]]],["Others",[["Connector","HD-Input, USB x 2, SCART, YPbPr, RF (TV), RF (Satellite TV), CI+, PC-RGB (VGA), PC Audio, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","567 (W) x 165 (D) x 369 (H) (with Stand), 567 (W) x 85 (D) x 334 (H) (without Stand)"],["Weight","Approx. 2.40 kg (with Stand), Approx. 2.30 kg (without Stand)"]]]],g:["m",1,2,3],a:"r"},{id:124,name:'24" HD LED TV + DVD',desc:"23.6-inch / 1366x768 / HDMI / CI+ / DVB-T2, C, S2 / DVD",cat:"led",size:24,n:5,secs:[["Display",[["Display","60 cm / 24-Inch (23.6\u201D) TFT panel with LED backlight"],["Resolution","1366 x 768 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","3W x 2 @ 4\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (5W/4\u03A9)"]]],["Supported discs",[["(12 cm)","DVD / CD / CD-R / CD-RW / DVD-R / DVD+R / DVD-RW / DVD+RW / VCD, / SVCD"]]],["Others",[["Connector","HD-Input, USB x 2, SCART, YPbPr, RF (TV), RF (Satellite TV), CI+, PC-RGB (VGA), PC Audio, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","557 (W) x 165 (D) x 369 (H) (with Stand), 557 (W) x 86 (D) x 333 (H) (without Stand)"],["Weight","Approx. 2.60 kg (with Stand), Approx. 2.55 kg (without Stand)"]]]],g:["m",0,1,2,3,4],a:"k"},{id:125,name:'24" HD LED TV',desc:"23.6-inch / 1366x768 / HDMI / CI+ / DVB-T2, C, S2",cat:"led",size:24,n:4,secs:[["Display",[["Display","60 cm / 24-Inch (23.6\u201D) TFT panel with LED backlight"],["Resolution","1366 x 768 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","3W x 2 @ 4\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (5W/4\u03A9)"]]],["Others",[["Connector","HD-Input, USB x 2, SCART, YPbPr, RF (TV), RF (Satellite TV), CI+, PC-RGB (VGA), PC Audio, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","557 (W) x 165 (D) x 369 (H) (with Stand), 557 (W) x 78 (D) x 333 (H) (without Stand)"],["Weight","Approx. 2.30 kg (with Stand), Approx. 2.20 kg (without Stand)"]]]],g:["m",1,2,3],a:"w"},{id:126,name:'21.5" FHD LED TV',desc:"21.5-inch / 1920x1080 / HDMI / CI+ / DVB-T2, C, S2",cat:"led",size:21.5,n:4,secs:[["Display",[["Display","55 cm / 21.5-Inch (21.5\u201D) TFT panel with LED backlight"],["Resolution","1920 x 1080 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","3W x 2 @ 4\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (5W/4\u03A9)"]]],["Others",[["Connector","HD-Input, USB x 2, SCART, YPbPr, RF (TV), RF (Satellite TV), CI+, PC-RGB (VGA), PC Audio, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","509 (W) x 175 (D) x 335 (H) (with Stand), 509 (W) x 78 (D) x 307 (H) (without Stand)"],["Weight","Approx. 2.65 kg (with Stand), Approx. 2.10 kg (without Stand)"]]]],g:["m",1,2,3],a:"r"},{id:127,name:'18.5" HD LED TV',desc:"18.5-inch / 1366x768 / HDMI / CI+ / DVB-T2, C, S2",cat:"led",size:18.5,n:1,secs:[["Display",[["Display","47 cm / 18.5-Inch (18.5\u201D) TFT panel with LED backlight"],["Resolution","1366 x 768 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","3W x 2 @ 4\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (5W/4\u03A9)"]]],["Others",[["Connector","HD-Input, USB x 2, SCART, YPbPr, RF (TV), RF (Satellite TV), CI+, PC-RGB (VGA), PC Audio, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","443 (W) x 48.7 (D) x 276 (H) (with Stand), 443 (W) x 48.7 (D) x 276 (H) (without Stand)"],["Weight","Approx. 2.40 kg (with Stand), Approx. 2.40 kg (without Stand)"]]]],g:["m"],a:"k",r:1},{id:109,name:"TP-Y01-M701M",desc:'7" TFT / Android 6.0 / 4-Core / 1G+8G / 3G/GSM SIM',cat:"tablet",size:null,n:5,secs:[["Features",["Android 6.0","Cortex-A7 Quad-Core, 1.3 GHz CPU","17.8 cm (7 Inch) Capacitive TFT LCD 1024 x 600, 16:9","Dual 3G/2G SIM Card Slots","0.3 MP Front Camera","2.0 MP Rear Camera","Micro-USB Connection","1 GB DDR II RAM","8 GB Internal Memory","Internet via WLAN: 802.11 b/g/n","Built-in GPS (with A-GPS)","Built-in Microphone","Built-in Speaker","microSD Card Slot","3 Axis G-Sensor"]],["Specifications",[["Processor","ARM Cortex-A7 Quad-Core, 1.3 GHz"],["Operating System","Android 6.0"],["Display Size","17.8 cm (7 inch)"],["Display Type","Capacitive TFT"],["Display Resolution","1024 x 600"],["RAM","1 GB DDR II"],["Internal Memory","8 GB*"],["External Expansion","microSD Card, USB-Disk"],["Camera","Front 0.3 MP / Rear 2.0 MP"],["Connectivity","WLAN IEEE 802.11 b/g/n"],["2G / GSM / GPRS / EDGE","850/900/1800/1900 MHz"],["3G / UMTS / W-CDMA","2100 MHz"],["G-Sensor","Yes (3 axis)"],["GPS","Yes (with A-GPS)"],["Power Source","3.7 V 2500 mAh Li-Polymer Battery"],["Adaptor","100-240 V input, 5.0 V / 1.5 A output"],["Built-in Microphone","Yes"],["Built-in Speaker","Yes"],["Connector","Micro-USB, 3.5 mm stereo earphone jack"],["Dimension","Approx. 188.7 x 109.0 x 11.4 mm"],["Weight","Approx. 275 g"],"* Available storage is less due to system software."]],["Accessories",["USB Cable \u2022 OTG Cable","Power Adaptor \u2022 User\u2019s Manual"]]],g:["m",0,1,2,3,4],a:"w"},{id:110,name:"TP-Y01-M701R (W)",desc:'7" TFT / Android 6.0.1 / 4-Core / 1G+8G / White',cat:"tablet",size:null,n:5,secs:[["Features",["Android 6.0.1","Quad-Core Cortex A7, 1.2 GHz","17.8 cm (7.0 inch) TFT LCD","Capacitive 1024 x 600, 16:9","8 GB Internal Memory","1 GB DDR III RAM","0.3 MP Front Camera","Internet via WLAN: 802.11 b/g/n","Micro USB Port","microSD Card Slot"]],["Specifications",[["Processor","Quad-Core Cortex A7, 1,2 GHz"],["Operating System","Android 6.0.1"],["Display Size","17.8 cm (7.0 inch)"],["Display Type","Capacitive LCD"],["Display Resolution","1024 x 600"],["RAM","1 GB DDR III"],["Internal Memory","8 GB*"],["External Expansion","microSD Card, USB-Disk"],["Camera","Front 0.3 Megapixel"],["Connectivity","WLAN IEEE 802.11 b/g/n"],["G-Sensor","Yes (3 axis)"],["Power Source","3.7 V 2500 mAh Li-Polymer Battery"],["Adaptor","100 - 240 V input, 5.0 V / 1.5 A output"],["Built-in microphone","Yes"],["Built-in speaker","Yes"],["Connector","Micro-USB, 3.5 mm stereo earphone jack, DC-In"],["Dimension","Approx. 192.0 x 117.1 x 11.2 mm"],["Weight","Approx. 305 g"],"* Available storage is less due to system software."]],["Accessories",["USB Cable \u2022 OTG Cable","Power Adaptor \u2022 User\u2019s Manual"]]],g:["m",0,1,2,3,4],a:"r"},{id:111,name:"TP-Y01-M1001R (S)",desc:'10.1" IPS / Android 6.0.1 / 4-Core / 1G+8G / Silver',cat:"tablet",size:null,n:5,secs:[["Features",["Android 6.0.1 Operating System","A7 Quad-Core Processor, 1.2 GHz","25.6 cm (10.1-inch) LCD IPS 1280 x 800 Touch Screen","1 GB DDR III RAM","8 GB Internal Memory","0.3 MP Front Camera","microSD Card Slot","Micro USB Port","Internet via Wi-Fi: 802.11 b/g/n","Earphone Jack","Built-in Microphone","Built-in Speaker","3-Axis G-sensor"]],["Specifications",[["Processor","A7 Quad-Core, 1.2 GHz"],["Operating System","Android 6.0.1"],["Display Size","25.6 cm (10.1 inch), 16:9"],["Display Type","Capacitive IPS"],["Display Resolution","1280 x 800"],["RAM","1 GB DDR III"],["Internal Memory","8 GB*"],["External Expansion","microSD Card, USB-Disk"],["Camera","Front 0.3 Megapixel"],["Connectivity","WLAN IEEE 802.11 b/g/n"],["G-Sensor","Yes (3 axis)"],["Power Source","3.7 V 4000 mAh Li-Polymer Battery"],["Adaptor","100-240 V input, 5.0 V / 2.0 A output"],["Built-in microphone","Yes"],["Built-in speaker","Yes"],["Connector","Micro-USB, 3.5 mm stereo earphone jack"],["Dimension","Approx. 241.5 x 170.0 x 10.0 mm"],["Weight","Approx. 485 g"],"* Available storage is less due to system software."]],["Accessories",["USB Cable \u2022 OTG Cable","Power Adaptor \u2022 User\u2019s Manual"]]],g:["m",0,1,2,3,4],a:"k"},{id:112,name:"TP-Y01-MID1001-S",desc:'10.1" IPS / Android 11 / 8-Core / 3G+16G / 4G LTE SIM',cat:"tablet",size:null,n:5,secs:[["Features",["Android 11","Cortex A55 8-Core Processor, 1.6 GHz 64-bit","25.6 cm (10.1-inch) LCD 800 x 1280 IPS Touch Screen","3 GB RAM","16 GB Internal Memory","0.3 MP Front Camera","2.0 MP Rear Camera","microSD Card Slot","USB Type-C\u2122 Port","Internet via Wi-Fi: 802.11 b/g/n","Earphone Jack","Built-in Microphone","Built-in Speaker","3-Axis G-sensor"]],["Specifications",[["Processor","Cortex A55 8-Core Processor, 1.6 GHz 64-bit"],["Operating System","Android 11"],["Display Size","25.6 cm (10.1 inch), 16:9"],["Display Type","Capacitive IPS"],["Display Resolution","800 x 1280"],["RAM","3 GB"],["Internal Memory","16 GB*"],["External Expansion","microSD Card, USB-Disk"],["Camera","Front 0.3 MP / Rear 2.0 MP"],["Connectivity","WLAN IEEE 802.11 b/g/n"],["2G / GSM / GPRS / EDGE","850/900/1800/1900 MHz"],["3G / UMTS / W-CDMA","900/2100 MHz"],["4G / LTE","B1 (2100) / B3 (1800) / B7 (2600) / B8 (900) / B20 (800)"],["G-Sensor","Yes (3 axis)"],["GPS","Yes (with A-GPS)"],["Power Source","3.7 V 5000 mAh Li-Polymer Battery"],["Adaptor","100-240 V input, 5.0 V / 2.0 A output"],["Built-in microphone","Yes"],["Built-in speaker","Yes"],["Connector","USB Type-C, 3.5 mm stereo earphone jack, MicroSIM"],["Dimension","Approx. 245.7 x 152.7 x 9.15 mm"],["Weight","Approx. 520 g"],"* Available storage is less due to system software."]],["Accessories",["USB Type-C Cable","Power Adaptor","User\u2019s Manual"]]],g:["m",0,1,2,3,4],a:"w"},{id:128,name:"TP-Y01-M701R (K)",desc:'7" TFT / Android 6.0.1 / 4-Core / 1G+8G / Black',cat:"tablet",size:null,n:5,secs:[["Features",["Android 6.0.1","Quad-Core Cortex A7, 1.2 GHz","17.8 cm (7.0 inch) TFT LCD","Capacitive 1024 x 600, 16:9","8 GB Internal Memory","1 GB DDR III RAM","0.3 MP Front Camera","Internet via WLAN: 802.11 b/g/n","Micro USB Port","microSD Card Slot"]],["Specifications",[["Processor","Quad-Core Cortex A7, 1,2 GHz"],["Operating System","Android 6.0.1"],["Display Size","17.8 cm (7.0 inch)"],["Display Type","Capacitive LCD"],["Display Resolution","1024 x 600"],["RAM","1 GB DDR III"],["Internal Memory","8 GB*"],["External Expansion","microSD Card, USB-Disk"],["Camera","Front 0.3 Megapixel"],["Connectivity","WLAN IEEE 802.11 b/g/n"],["G-Sensor","Yes (3 axis)"],["Power Source","3.7 V 2500 mAh Li-Polymer Battery"],["Adaptor","100 - 240 V input, 5.0 V / 1.5 A output"],["Built-in microphone","Yes"],["Built-in speaker","Yes"],["Connector","Micro-USB, 3.5 mm stereo earphone jack, DC-In"],["Dimension","Approx. 192.0 x 117.1 x 11.2 mm"],["Weight","Approx. 305 g"],"* Available storage is less due to system software."]],["Accessories",["USB Cable \u2022 OTG Cable","Power Adaptor \u2022 User\u2019s Manual"]]],g:["m",0,1,2,3,4],a:"r"},{id:129,name:"TP-Y01-M1001M",desc:'10.1" IPS / Android 6.0 / 4-Core / 1G+8G / Dual 3G/GSM SIM',cat:"tablet",size:null,n:5,secs:[["Features",["Android 6.0","Cortex-A7 Quad-Core, 1.3 GHz CPU","25.6 cm (10.1 Inch) Capacitive LCD IPS 1280 x 800, 16:9","Dual 3G/2G SIM Card Slots","2.0 MP Front Camera","5.0 MP Rear Camera","Micro-USB Connection","1 GB DDR II RAM","8 GB Internal Memory","Internet via WLAN: 802.11 b/g/n","Built-in GPS (with A-GPS)","Built-in Microphone","Built-in Speaker","microSD Card Slot","3 Axis G-Sensor"]],["Specifications",[["Processor","ARM Cortex-A7 Quad-Core, 1.3 GHz"],["Operating System","Android 6.0"],["Display Size","25.6 cm (10.1 inch)"],["Display Type","Capacitive IPS"],["Display Resolution","1280 x 800"],["RAM","1 GB DDR II"],["Internal Memory","8 GB*"],["External Expansion","microSD Card, USB-Disk"],["Camera","Front 2.0 MP / Rear 5.0 MP"],["Connectivity","WLAN IEEE 802.11 b/g/n"],["2G / GSM / GPRS / EDGE","850/900/1800/1900 MHz"],["3G / UMTS / W-CDMA","2100 MHz"],["G-Sensor","Yes (3 axis)"],["GPS","Yes (with A-GPS)"],["Power Source","3.8 V 5000 mAh Li-Polymer Battery"],["Adaptor","100-240 V input, 5.0 V / 2.0 A output"],["Built-in Microphone","Yes"],["Built-in Speaker","Yes"],["Connector","Micro-USB, 3.5 mm stereo earphone jack"],["Dimension","Approx. 244.5 x 166.0 x 11.0 mm"],["Weight","Approx. 487 g"],"* Available storage is less due to system software."]],["Accessories",["USB Cable \u2022 OTG Cable","Power Adaptor \u2022 User\u2019s Manual"]]],g:["m",0,1,2,3,4],a:"k"},{id:130,name:"TP-Y01-M1001R (W)",desc:'10.1" IPS / Android 6.0.1 / 4-Core / 1G+8G / White',cat:"tablet",size:null,n:5,secs:[["Features",["Android 6.0.1 Operating System","A7 Quad-Core Processor, 1.2 GHz","25.6 cm (10.1-inch) LCD IPS 1280 x 800 Touch Screen","1 GB DDR III RAM","8 GB Internal Memory","0.3 MP Front Camera","microSD Card Slot","Micro USB Port","Internet via Wi-Fi: 802.11 b/g/n","Earphone Jack","Built-in Microphone","Built-in Speaker","3-Axis G-sensor"]],["Specifications",[["Processor","A7 Quad-Core, 1.2 GHz"],["Operating System","Android 6.0.1"],["Display Size","25.6 cm (10.1 inch), 16:9"],["Display Type","Capacitive IPS"],["Display Resolution","1280 x 800"],["RAM","1 GB DDR III"],["Internal Memory","8 GB*"],["External Expansion","microSD Card, USB-Disk"],["Camera","Front 0.3 Megapixel"],["Connectivity","WLAN IEEE 802.11 b/g/n"],["G-Sensor","Yes (3 axis)"],["Power Source","3.7 V 4000 mAh Li-Polymer Battery"],["Adaptor","100-240 V input, 5.0 V / 2.0 A output"],["Built-in microphone","Yes"],["Built-in speaker","Yes"],["Connector","Micro-USB, 3.5 mm stereo earphone jack"],["Dimension","Approx. 241.5 x 170.0 x 10.0 mm"],["Weight","Approx. 485 g"],"* Available storage is less due to system software."]],["Accessories",["USB Cable \u2022 OTG Cable","Power Adaptor \u2022 User\u2019s Manual"]]],g:["m",0,1,2,3,4],a:"w"},{id:133,name:"TP-Y01-M1001R (K)",desc:'10.1" IPS / Android 6.0.1 / 4-Core / 1G+8G / Black',cat:"tablet",size:null,n:5,secs:[["Features",["Android 6.0.1 Operating System","A7 Quad-Core Processor, 1.2 GHz","25.6 cm (10.1-inch) LCD IPS 1280 x 800 Touch Screen","1 GB DDR III RAM","8 GB Internal Memory","0.3 MP Front Camera","microSD Card Slot","Micro USB Port","Internet via Wi-Fi: 802.11 b/g/n","Earphone Jack","Built-in Microphone","Built-in Speaker","3-Axis G-sensor"]],["Specifications",[["Processor","A7 Quad-Core, 1.2 GHz"],["Operating System","Android 6.0.1"],["Display Size","25.6 cm (10.1 inch), 16:9"],["Display Type","Capacitive IPS"],["Display Resolution","1280 x 800"],["RAM","1 GB DDR III"],["Internal Memory","8 GB*"],["External Expansion","microSD Card, USB-Disk"],["Camera","Front 0.3 Megapixel"],["Connectivity","WLAN IEEE 802.11 b/g/n"],["G-Sensor","Yes (3 axis)"],["Power Source","3.7 V 4000 mAh Li-Polymer Battery"],["Adaptor","100-240 V input, 5.0 V / 2.0 A output"],["Built-in microphone","Yes"],["Built-in speaker","Yes"],["Connector","Micro-USB, 3.5 mm stereo earphone jack"],["Dimension","Approx. 241.5 x 170.0 x 10.0 mm"],["Weight","Approx. 485 g"],"* Available storage is less due to system software."]],["Accessories",["USB Cable \u2022 OTG Cable","Power Adaptor \u2022 User\u2019s Manual"]]],g:["m",0,1,2,3,4],a:"r"},{id:89,name:"SW-G02-GR1",desc:'1.28" IPS Smart Watch',cat:"watch",size:null,n:6,secs:[["Features",["COLOR IPS","Pedometer","Heart rate monitoring","Blood pressure monitoring","Calorie consumption","Sleep monitoring","Call notification","Message notification"]],["Specifications",[["Display","1.28\u201C (3.25cm) TFT (240 x 240)"],["CPU","Hs6621"],["Heart rate chip","SC7R30"],["Waterproof","IP67"],["G-Sensor","3-Axis"],["Battery","3.7V / 200 mAh Li-Polymer Battery"],["Charging","Magnetic charging"],["Free APP","Wearfit Pro"],["Material","Zinc alloy body + PC bottom shell case, 316Stainless steel Strap"],["Dimension","Case: approx. 51.5 x 48.7 x 10.8 mm, Strap: approx. 260 x 20 x 3.7 mm"],["Weight","Approx. 107 g"]]],["Accessories",["USB Magnetic charging, Bracelet disassembler"]]]},{id:91,name:"SW-M01-S8T",desc:'1.05" IPS Smart Watch',cat:"watch",size:null,n:6,secs:[["Features",["Body temperature","COLOR Display","Pedometer","Heart rate monitoring","Blood pressure monitoring","Blood oxygen monitoring","Calorie consumption","Sleep monitoring","Call notification","Message notification","Weather"]],["Specifications",[["Display","1.05\u201C (2.67cm) IPS (240 x 240)"],["CPU","RTL8762C"],["Heart rate chip","V31"],["Waterproof","IP67"],["G-Sensor","3-Axis"],["Battery","3.7V / 180 mAh Li-Polymer Battery"],["Charging","Magnetic charging"],["Free APP","GloryFit"],["Material","Aluminum alloy Front case, ABS+PC Back case, Liquid silicone Strap"],["Dimension","Case: approx. \xF846.2 mm x 11.58 mm, Strap: approx. 265.6 x 22 x 2.64 mm"],["Weight","Approx. 50 g"]]],["Accessories",["USB Magnetic charging"]]]},{id:92,name:"SW-M01-S11",desc:'1.28" IPS Smart Watch',cat:"watch",size:null,n:6,secs:[["Features",["COLOR IPS","Pedometer","Heart rate monitoring","Blood pressure monitoring","Calorie consumption","Sleep monitoring","Call notification","Message notification"]],["Specifications",[["Display","1.28\u201C (3.25cm) IPS (240 x 240)"],["CPU","RTL8762C"],["Heart rate chip","VC31"],["Waterproof","IP67"],["G-Sensor","STK8321"],["Battery","3.7V / 200 mAh Li-Polymer Battery"],["Charging","Magnetic charging"],["Free APP","GloryFit"],["Material","Zinc-alloy Front case, ABS+PC Back case, Liquid silicone Strap"],["Dimension","Case: approx. \xF846 mm x 12.9 mm, Strap: approx. 265 x 22 x 3.3 mm"],["Weight","Approx. 55 g"]]],["Accessories",["USB Magnetic charging"]]]},{id:93,name:"SW-M01-S22T",desc:'1.09" IPS Smart Watch',cat:"watch",size:null,n:6,secs:[["Features",["Body temperature","COLOR Display","Pedometer","Heart rate monitoring","Blood pressure monitoring","Blood oxygen monitoring","Calorie consumption","Sleep monitoring","Call notification","Message notification","Weather"]],["Specifications",[["Display","1.09\u201C (2.8cm) IPS (240 x 240)"],["CPU","RTL8762C"],["Heart rate chip","HRS3300 + Thermometer"],["Waterproof","IP67"],["G-Sensor","3-Axis"],["Battery","3.7V / 160 mAh Li-Polymer Battery"],["Charging","Magnetic charging"],["Free APP","Da Fit"],["Material","Zinc-alloy Front case, ABS+PC Back case, Liquid silicone Strap"],["Dimension","Case: approx. \xF841.6 mm x 11.7 mm, Strap: approx. 228.8 x 20 x 3.38 mm"],["Weight","Approx. 32 g"]]],["Accessories",["USB Magnetic charging"]]]},{id:95,name:"SW-M01-Y27",desc:'1.54" IPS Smart Watch',cat:"watch",size:null,n:5,secs:[["Features",["SOS","COLOR IPS","Pedometer","Heart rate monitoring","Blood pressure monitoring","Calorie consumption","Sleep monitoring","Call notification","GPS","Message notification","Body temperature"]],["Specifications",[["Display","1.54\u201C (3.95cm) IPS (240 x 240)"],["CPU","ASR3603S"],["Network","FDD (4G) / WCDMA (3G) / GSM (2G)"],["GPS","GPS: 5-50 M / Wi-Fi: 50-200 M / LBS: 200-1000 M"],["G-Sensor","3-Axis"],["Battery","3.7V / 800 mAh Li-Polymer Battery"],["Charging","Magnetic charging"],["Free APP","SeTracker"],["Material","ABS case, Silicone Strap"],["Dimension","Case: approx. 43 x 47 x 18.8 mm, Strap: approx. 249 x 20 x 3.0 mm"],["Weight","Approx. 58 g"]]],["Accessories",["USB Magnetic charging"]]]},{id:96,name:"SW-Y03-Y58",desc:'1.69" IPS Smart Watch',cat:"watch",size:null,n:3,secs:[["Features",["SOS","COLOR Display","Pedometer","Heart rate monitoring","Blood pressure monitoring","Blood oxygen monitoring","Calorie consumption","Sleep monitoring","Call notification","GPS","Message notification","Weather synchronization"]],["Specifications",[["Display","1.69\u201C (4.29cm) IPS (240 x 280)"],["CPU","IS2806"],["G-Sensor","3-Axis"],["Battery","3.7V / 200 mAh Li-Polymer Battery"],["Charging","Magnetic charging"],["Free APP","V Band"],["Material","Zinc alloy case, TPU Strap"],["Dimension","Case: approx. 44 x 38 x 10.4 mm, Strap: approx. 254 x 22 x 2.5 mm"],["Weight","Approx. 35 g"]]],["Accessories",["USB Magnetic charging"]]]},{id:87,name:"FT-G02-D18S",desc:'1.44" TFT Smart Watch',cat:"band",size:null,n:4,secs:[["Features",["Pedometer","Heart rate monitoring","Blood pressure monitoring","Blood oxygen monitoring","Calorie consumption","Sleep monitoring","Call notification","Message notification"]],["Specifications",[["Display","1.44\u201C (3.66cm) (128 x 128)"],["CPU","TLSR8232"],["G-Sensor","3-Axis"],["Battery","3.7V / 90 mAh Li-Polymer Battery"],["Charging","USB Port"],["Free APP","FitPro"],["Material","ABS Case, TPU Strap"],["Dimension","Case: approx. \xF847 mm x 12.75 mm, Strap: approx. 252.5 x 22 x 2 mm"],["Weight","Approx. 29 g"]]]]},{id:88,name:"FT-G02-GM9",desc:'0.96" TFT Fitness Tracker',cat:"band",size:null,n:4,secs:[["Features",["Body temperature","Pedometer","Heart rate monitoring","Blood pressure monitoring","Blood oxygen monitoring","Calorie consumption","Sleep monitoring","Call notification","Message notification"]],["Specifications",[["Single Touch Display","0.96\u201C (2.4cm) TFT (80 x 160)"],["CPU","DIALOG 14585"],["Heart rate chip","HRS3300"],["Waterproof","IP67"],["G-Sensor","3-Axis"],["Battery","3.7V / 90 mAh Li-Polymer Battery"],["Charging","USB port charging directly"],["Free APP","JyouPro"],["Material","ABS case, TPU Strap"],["Dimension","Case: approx. 41 x 20 x 12 mm, Strap: approx. 280 x 20 x 2 mm"],["Weight","Approx. 22 g"]]]]},{id:90,name:"FT-G02-GTS",desc:'1.14" TFT Fitness Tracker',cat:"band",size:null,n:4,secs:[["Features",["Body temperature","Pedometer","Heart rate monitoring","Blood pressure monitoring","Blood oxygen monitoring","Calorie consumption","Sleep monitoring","Call notification","Message notification","Weather"]],["Specifications",[["Single Touch Display","1.14\u201C (2.9cm) TFT (135 x 240)"],["CPU","Hs6620D"],["Heart rate chip","SC7R30"],["G-Sensor","3-Axis"],["Battery","3.7V / 105 mAh Li-Polymer Battery"],["Charging","USB port charging directly"],["Free APP","Wearfit 2.0"],["Material","Plastic + Stainless steel case, silicone Strap"],["Dimension","Case: approx. 41.7 x 22.7 x 12 mm, Strap: approx. 257 x 20 x 2.5 mm"],["Weight","Approx. 27 g"]]]]},{id:94,name:"FT-Y03-Y6",desc:'0.96" TFT Fitness Tracker',cat:"band",size:null,n:3,secs:[["Features",["Pedometer","Heart rate monitoring","Blood pressure monitoring","Blood oxygen monitoring","Calorie consumption","Sleep monitoring","Call notification","Message notification","Weather synchronization"]],["Specifications",[["Single touch Display","0.96\u201C (2.4cm) (80 x 160)"],["CPU","HS6620D"],["G-Sensor","3-Axis"],["Battery","3.7V / 90 mAh Li-ion Battery"],["Charging","Clip charging"],["Free APP","Fitpro"],["Material","Plastic case, TPU Strap"],["Dimension","Case: approx. 46.5x 18 x 11.5 mm, Strap: approx. 255 x 15 x 2 mm"],["Weight","Approx. 15 g"]]],["Accessories",["USB charging station"]]]},{id:131,name:"FT-G02-M4",desc:'0.96" TFT Fitness Tracker',cat:"band",size:null,n:3,secs:[["Features",["Pedometer","Heart rate monitoring","Blood pressure monitoring","Blood oxygen monitoring","Calorie consumption","Sleep monitoring","Call notification","Message notification","Weather synchronization"]],["Specifications",[["Single touch Display","0.96\u201C (2.4cm) (80 x 160)"],["CPU","Hs6620D"],["Waterproof","IP67"],["G-Sensor","3-Axis"],["Battery","3.7V / 90 mAh Li-ion Battery"],["Charging","Clip charging"],["Free APP","Wearfit"],["Material","ABS+ PC, TPU Strap"],["Dimension","Case: approx. 46.8 x 18 x 12 mm, Strap: approx. 245 x 15 x 2.5 mm"],["Weight","Approx. 20 g"]]],["Accessories",["USB charging station"]]]},{id:84,name:"SP-E01-BT-DF6",desc:"LED Light Bluetooth Speaker",cat:"speaker",size:null,n:3,secs:[["Features",["Loudspeaker: 5 Watts","Stereo sound (TWS)","Bluetooth V5.0","Bluetooth distance up to 10 meters","LED light with flame effect","IP65 waterproof","Integrated: 3.7V / 1500 mAh battery","Charging time: approx. 4-5 hours","Music playback time: about 4-5 hours","Up to 13-15 hours of LED light without music"]],["Specifications",[["Output","5 W"],["Frequency Range","20-20 K"],["Signal to Noise Ratio","> 75 dB"],["Power Supply","Built-in 1,500 mAh Li-ion battery"],["Bluetooth","5.0 (Supports Stereo Bluetooth Function with 2 x BT-DF6)"],["Connection","Micro-USB"],["Dimension","\u03C6 100 x 165 mm"],["Weight","Approx. 300 g"]]],["Accessories",["USB Cable, User\u2019s Manual"]]]},{id:102,name:"SB-E02-1830",desc:"Bluetooth Soundbar + HDMI (ARC)",cat:"speaker",size:null,n:6,secs:[["Features",["2.0 Channel soundbar","Output power: Max. 40 Watt PMPO (Full range speaker + bass extension)","Audio Input: HD-Input (ARC) / AUX-in / USB / BT / Optical input","LED indicator light","Remote control"]],["Specification",[["Power supply","DC 19V / 1.5A"],["Frequency response","60 Hz - 16 kHz"],["Signal-to-noise ratio","\u2265 80 dB"],["Dimensions","80.0 x 6.0 x 6.0 cm"],["Weight","Approx. 1.1 kg"],["Material","PVC"],["Color","Black"]]],["Accessories",["AUX-in Cable","AC Adaptor","Remote Control"]]]},{id:103,name:"SB-G01-SB201L",desc:"40W Bluetooth Soundbar + HDMI (ARC)",cat:"speaker",size:null,n:6,secs:[["Features",["Audio Input: AUX IN / USB / HDMI ARC","Output: 4 x 10 Watt (40W)","Speaker Units: 4 X 2.0\u201D Full Range","2.0-Channel speaker with metal grill","LED Digital Display","Remote Control"]],["Specifications",[["Output Power","4 x 10 Watt (40W)"],["Signal to Noise Ratio","\u2265 78dB"],["THD","\u2264 10%"],["Frequency Response","90 Hz - 15 kHz"],["USB Port","Yes (Up to 128 GB)"],["Power Supply","DC 18 V / 1.3 A"],["Dimension","75.0 x 5.8 x 6.0 cm"],["Weight","Approx. 1.35 kg"]]],["Accessories",["3.5 mm AUX Cable","3.5 mm Stereo to RCA Audio Cable","AC Adaptor","Remote Control","User\u2019s Manual"]]]},{id:104,name:"SB-G01-SB202C",desc:"Bluetooth Soundbar w/ Wireless Subwoofer",cat:"speaker",size:null,n:6,secs:[["Features",["2.1-channel soundbar + wireless subwoofer","Output power: 4 x 10 watts (40W)","Audio input: AUX / USB / Optical input",'Loudspeakers: 4 X 2" full range + 5" Subwoofer',"Connection to the subwoofer: Wireless","LED display: Red 4-digit display","Remote control"]],["Specifications",[["Output Power","40 W"],["Signal to Noise Ratio","\u2265 78 dB"],["THD","< 13%"],["Frequency Response","70 Hz - 15 kHz"],["USB Port","Yes (Up to 128 GB)"],["Power Supply","DC 12 V / 1 A"],["Soundbar Dimension","75.0 x 6.1 x 6.0 cm"],["Soundbar Weight","Approx. 1.34 kg"],["Subwoofer Dimension","20.0 x 20.0 x 25.0 cm"],["Subwoofer Weight","Approx. 2.04 kg"]]],["Accessories",["RCA Cable","Line-in Cable","2 x AC Adaptor","Remote Control + Battery","User\u2019s Manual"]]]},{id:132,name:"SP-G03-A20",desc:"Bluetooth Speaker",cat:"speaker",size:null,n:3,secs:[["Specifications",[["Housing","Aluminum"],["Memory Card Slot","For microSD card up to 32 GB"],["Output","Max. 3 Watt (4 \u03A9)"],["Frequency Range","150 - 18,000 Hz"],["Signal to Noise Ratio","\u2265 78 dB"],["Power Supply","Built-in 300 mAh Li-ion battery"],["Bluetooth","5.0 (Supports Stereo Bluetooth Function with 2 x Speaker)"],["Connection","Micro-USB, AUX-IN (3.5 mm)"],["Dimension","68 x 68 x 54.2 mm (L x W x H)"],["Weight","Approx. 200 g"]]],["Accessories",["USB Cable, AUX-IN Cable, Wrist Strap, User\u2019s Manual"]]]},{id:83,name:"HA-K03-FP119",desc:"Stand Mixer, Double Blade",cat:"home",size:null,n:5,secs:[["Features",["All-in-one","Chop, mix, puree","Make breadcrumbs, ice crush, smoothie yourself","One-touch operation","Double blades"]],["Features",["300 watts of power","One-Touch operation for precise control","Stainless steel double blades","Splash guard","Non-slip base","Easy cleaning","Dimensions: 11.7 x 11.7 x 25.3 cm","Weight: Approx. 1.06 kg"]],["Accessories",["700 ml plastic container, stainless steel blade set"]]]},{id:85,name:"HA-F01-R210",desc:"Robot Vacuum Cleaner",cat:"home",size:null,n:6,secs:[["Specifications",["Obstacle detection through anti-collision sensors","Safety technology through anti-fall sensors","Independent charging function","Operating time up to 120 minutes","2000 Pa output","Sweeping function with a main brush + 2 three-armed side brushes","Random cleaning mode with an irregular path","Large 600 ml dust container","Infrared sensors: Anti-collision / Anti-fall","Automatic climbing up to 15 mm","2500 mAh lithium battery with floor charging station - Automatic return","Suitable for smooth floors and carpets","Very quiet: Noise less than 65dB","Flat and slim with the dimensions \xF8 33 cm x 7.6 cm (including wheels)"]],["Accessories",["Charging Station + AC Adaptor","Remote Control","1 Set x Side Brushes","1 x HEPA Filter","Cleaning Brush"]]]},{id:86,name:"HA-F01-R330",desc:"Smart Robot Vacuum Cleaner + Mopping",cat:"home",size:null,n:6,secs:[["Specifications",["In just a few steps, the vacuum robot turns into a mopping robot that independently wipes and mops the floor throughout the room with water and a microfiber cloth.","Level safety technology","Obstacle detection","Gyro navigation measures the rotary movements from the charging station","Operating time up to 120 minutes","2000 Pa output","Sweeping function with a main brush + 2 three-armed side brushes","4 cleaning modes: Zigzag (driving in straight paths), Spot (spots), Corners, One-room mode","WLAN mode + Smart Control app with free Tuya Smart app","Intelligent navigation in space thanks to modern gyroscope technology","Large 600 ml dust container / 350 ml water tank","Sensors: Anti-fall / Gyroscope / Anti-collision (2 mechanical + 9 infrared) / Distance sensor / Dirt container sensor / Sensor for virtual wall / 4 sets of infrared sensors","HEPA filter technology","Automatic climbing up to 15 mm","2500 mAh lithium battery with floor charging station - Automatic return","Suitable for smooth floors and carpets","Very quiet: Noise less than 65 dB","Flat and slim with the dimensions \xF8 33 cm x 7.6 cm (including wheels)"]],["Accessories",["350ml Water Tank","2 x Mopping Pad","Charging Station + AC Adaptor","Remote Control","2 Set x Side Brushes","2 x HEPA Filter","Cleaning Brush"]]]},{id:97,name:"HA-B01-BKJ-5",desc:"Air Purifiers (CADR 40 m3/h, 17W)",cat:"home",size:null,n:4,secs:[["Features & specification",["Filter types: Prefilter, HEPA filter, activated carbon filter","HEPA filter type: H14 (99.9% filtration of viruses, pollen & all microorganisms)","Ionization function","Aroma therapy function","Touch control panel","3 fan speeds","Filter change display","CADR: 40 m3/h","Power: 17 Watt","Noise level: \u2264 55 dB","Electric voltage: 220 V - 240 V","Dimensions: Approx. \xF8 170 mm x 230 mm"]],["The air is cleaned in four steps:",["A pre-filter binds and removes large particles and dirt. The active charcoal filter absorbs odors and volatile organic compounds.","The ionization system electrically charges harmful particles. As a result, they combine, become heavier and can be absorbed more quickly.","Viruses, bacteria, pollen, dust particles, mold spores, smoke particles and animal hair, all of these air pollutants can cause breathing difficulties and other upsets, especially in children and the elderly."]]]},{id:98,name:"HA-B01-BKJ-15A",desc:"Air Purifiers (CADR 140 m3/h, 25W)",cat:"home",size:null,n:5,secs:[["Features & specification",["Filter types: Prefilter, HEPA filter, activated carbon filter","HEPA filter type: H14 (99.9% filtration of viruses, pollen & all microorganisms)","Ionization function","Touch control panel","3 fan speeds","Filter change display","CADR: 140 m3/h","Power: 25 Watt","Noise level: \u2264 60 dB","Electric voltage: 220 V - 240 V","Dimensions: Approx. \xF8 213 mm x 282 mm"]],["The air is cleaned in four steps:",["A pre-filter binds and removes large particles and dirt. The active charcoal filter absorbs odors and volatile organic compounds.","The ionization system electrically charges harmful particles. As a result, they combine, become heavier and can be absorbed more quickly.","Viruses, bacteria, pollen, dust particles, mold spores, smoke particles and animal hair, all of these air pollutants can cause breathing difficulties and other upsets, especially in children and the elderly."]]]},{id:99,name:"HA-H01-JAH6310",desc:"7L Stainless Automatic Sensor Trash Bin",cat:"home",size:null,n:3,secs:[["Features & specification",["Sensor-controlled lid opening without contact","Kick-to-open function","Plastic inner bucket with a capacity of 7 liters","Stainless steel case","Practical and hygienic waste disposal","Automatic closing after 5 seconds","Power switch on the back of the lid","Induction zone and screen","Battery compartment","Non-slip design in the base","Dimensions: Approx. 250 (L) x 250 (W) x 328 (H) mm","Weight: Approx. 2.15 Kg"]]]},{id:100,name:"HA-H01-JAH6311",desc:"20L Stainless Automatic Sensor Trash Bin",cat:"home",size:null,n:6,secs:[["Features & specification",["Sensor-controlled lid opening without contact","Kick-to-open function","Plastic trash bag holder","Capacity of 20 liters","Stainless steel case","Practical and hygienic waste disposal","Automatic closing after 5 seconds","Power switch on the back of the lid","Induction zone and screen","Battery compartment","Non-slip design in the base","Dimensions: Approx. 250 (L) x 250 (W) x 428 (H) mm","Weight: Approx. 2.54 Kg"]]]},{id:101,name:"HA-H01-JAH6313",desc:"25L Stainless Automatic Sensor Trash Bin",cat:"home",size:null,n:6,secs:[["Features & specification",["Sensor-controlled lid opening without contact","Kick-to-open function","Plastic trash bag holder","Capacity of 25 liters","Stainless steel case","Practical and hygienic waste disposal","Automatic closing after 5 seconds","Power switch on the back of the lid","Induction zone and screen","Battery compartment","Non-slip design in the base","Dimensions: Approx. 250 (L) x 250 (W) x 498 (H) mm","Weight: Approx. 2.6 Kg"]]]}];function Ds(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Ot;l.morphTargetsRelative=o;let c=0;for(let u=0;u<i.length;++u){let d=i[u],h=0,f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0,d=[];for(let h=0;h<i.length;++h){let f=i[h].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+u);u+=i[h].attributes.position.count}l.setIndex(d)}for(let u in r){let d=Bp(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(let u in a){let d=a[u][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<d;++h){let f=[];for(let y=0;y<a[u].length;++y)f.push(a[u][y][h]);let p=Bp(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function Bp(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=u.isInterleavedBufferAttribute?Pn:u.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),o=new Nn(a,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let d=l/t;for(let h=0,f=u.count;h<f;h++)for(let p=0;p<t;p++){let y=u.getComponent(h,p);o.setComponent(h+d,p,y)}}else a.set(u.array,l);l+=u.count*t}return s!==void 0&&(o.gpuType=s),o}var pS=new Float64Array(1),_2=new Int32Array(pS.buffer);function Op(i,e=Math.PI/3,t=1e-4){t=Math.max(t,Number.EPSILON);let n=i.index?i.toNonIndexed():i,s=n.attributes.position,r=s.count,a;if(s.isBufferAttribute===!0&&s.itemSize===3&&s.normalized===!1)a=s.array;else{a=new Float64Array(r*3);for(let E=0;E<r;E++)a[3*E+0]=s.getX(E),a[3*E+1]=s.getY(E),a[3*E+2]=s.getZ(E)}let o=Math.cos(e),l=(1+1e-10)/t,c=r/3,u=new Float64Array(c*3);for(let E=0;E<c;E++){let _=9*E,x=a[_+0],S=a[_+1],D=a[_+2],T=a[_+3],R=a[_+4],I=a[_+5],L=a[_+6],N=a[_+7],B=a[_+8],Y=L-T,G=N-R,Z=B-I,V=x-T,ne=S-R,te=D-I,ue=G*te-Z*ne,De=Z*V-Y*te,X=Y*ne-G*V,xe=1/(Math.sqrt(ue*ue+De*De+X*X)||1);u[3*E+0]=ue*xe,u[3*E+1]=De*xe,u[3*E+2]=X*xe}let d=new Int32Array(r),h=new Float64Array(r*3),f=1;for(;f<r*2;)f<<=1;let p=f-1,y=new Int32Array(f),m=0;for(let E=0;E<r;E++){let _=3*E,x=Math.trunc(a[_+0]*l),S=Math.trunc(a[_+1]*l),D=Math.trunc(a[_+2]*l),T=(Math.imul(x,73856093)^Math.imul(S,19349663)^Math.imul(D,83492791))&p;for(;;){let R=y[T];if(R===0){let L=3*m;h[L+0]=x,h[L+1]=S,h[L+2]=D,y[T]=m+1,d[E]=m++;break}let I=3*(R-1);if(h[I+0]===x&&h[I+1]===S&&h[I+2]===D){d[E]=R-1;break}T=T+1&p}}let g=new Int32Array(m+1);for(let E=0;E<r;E++)g[d[E]+1]++;for(let E=0;E<m;E++)g[E+1]+=g[E];let v=new Int32Array(r),A=g.slice(0,m);for(let E=0;E<c;E++){let _=3*E;v[A[d[_+0]]++]=E,v[A[d[_+1]]++]=E,v[A[d[_+2]]++]=E}let M=new Float32Array(r*3);for(let E=0;E<c;E++){let _=3*E,x=u[_+0],S=u[_+1],D=u[_+2];for(let T=0;T<3;T++){let R=_+T,I=d[R],L=0,N=0,B=0;for(let G=g[I],Z=g[I+1];G<Z;G++){let V=3*v[G],ne=u[V+0],te=u[V+1],ue=u[V+2];x*ne+S*te+D*ue>o&&(L+=ne,N+=te,B+=ue)}let Y=1/(Math.sqrt(L*L+N*N+B*B)||1);M[3*R+0]=L*Y,M[3*R+1]=N*Y,M[3*R+2]=B*Y}}return n.setAttribute("normal",new Nn(M,3,!1)),n}var{PI:Xe,sin:mn,cos:Fn,abs:ls,hypot:mo,atan2:kp,acos:mS,sqrt:Gc,max:us,min:Ut,round:cs}=Math,ci=(...i)=>new k(...i),st=(i,e={},t="")=>{let n=new Zn({color:i,roughness:.5,metalness:0,...e});return n.name=t,n},tn=(i,e={},t="")=>{let n=new xi({color:i,roughness:.3,metalness:0,...e});return n.name=t,n},Pt=(i=13225170,e=.24)=>st(i,{metalness:1,roughness:e},"steel"),Hi=(i=526346)=>tn(i,{roughness:.12,clearcoat:1,clearcoatRoughness:.04},"gloss"),Yh=(i=1579035)=>st(i,{roughness:.62,normalMap:yo(),normalScale:new Ee(.25,.25)},"rubber"),gS=new Va,ar={},qp=i=>ar[i]??=(()=>{let e=gS.load(globalThis.__IMG?.["3d/"+i]||`img/3d/${i}.webp`);return e.colorSpace=gn,e.anisotropy=8,e})(),qc=(i,e=1)=>tn(0,{emissive:16777215,emissiveMap:i,emissiveIntensity:e,roughness:.08,clearcoat:1,clearcoatRoughness:.03},"screen"),Vi=(i,e=1)=>st(0,{emissive:i,emissiveIntensity:e,roughness:.4},"glow"),Zh=new Set,xo="";function Xp(i){i!==xo&&(xo=i,Zh.forEach(e=>e.redraw()))}var xS=(i,e)=>ar["mark"+i+e]??=(()=>{let t=Wt(1024,320,(n,s,r)=>li(n,xo,s/2,r/2,s*.96,190,{dark:i,weight:700,...e?{red:e}:{}}));return Zh.add(t),t})(),Yp=(i,[e,t,n,s],r)=>ar["art"+i]??=(()=>{let a=new Image;a.src=globalThis.__IMG?.["3d/"+i]||`img/3d/${i}.webp`;let o=i[1]==="a",l=o?1100:1440,c=o?688:810,u=Wt(l,c,d=>{if(!a.naturalWidth){d.fillStyle=i.endsWith("w")?"#fdf6f6":i.endsWith("r")?"#c4000f":"#0d0608",d.fillRect(0,0,l,c);return}if(d.drawImage(a,0,0,l,c),!xo)return;let h=e*l|0,f=t*c|0,p=n*l|0,y=s*c|0,m=d.getImageData(h,f,p,1).data,g=d.getImageData(h,f+y,p,1).data,v=d.createImageData(p,y);for(let A=0;A<y;A++)for(let M=0;M<p;M++)for(let E=0;E<4;E++)v.data[(A*p+M)*4+E]=m[M*4+E]+(g[M*4+E]-m[M*4+E])*A/y;d.putImageData(v,h,f),li(d,xo,h+p/2,f+y/2,p*.94,r*c,{dark:i.endsWith("w")?"#0b0b0c":"#fff",weight:700})});return Zh.add(u),a.onload=()=>u.redraw(),u})(),Hn=(i,e,t)=>{let n=new Zn({map:xS(e,t),transparent:!0,roughness:.5,polygonOffset:!0,polygonOffsetFactor:-2});return n.name="decal",Se(new zt(i,i*.3125),n)};function Xc(i,e,t,n,s=3){if(ar[i])return ar[i];let r=document.createElement("canvas");r.width=e,r.height=t;let a=r.getContext("2d",{willReadFrequently:!0});a.fillStyle="#808080",a.fillRect(0,0,e,t),n(a,e,t);let o=a.getImageData(0,0,e,t),l=a.createImageData(e,t),c=(d,h)=>o.data[((h+t)%t*e+(d+e)%e)*4]/255;for(let d=0;d<t;d++)for(let h=0;h<e;h++){let f=(c(h-1,d)-c(h+1,d))*s,p=(c(h,d+1)-c(h,d-1))*s,y=1/mo(f,p,1),m=(d*e+h)*4;l.data[m]=(f*y*.5+.5)*255,l.data[m+1]=(p*y*.5+.5)*255,l.data[m+2]=(y*.5+.5)*255,l.data[m+3]=255}a.putImageData(l,0,0);let u=new Ws(r);return u.wrapS=u.wrapT=es,u.anisotropy=8,ar[i]=u}var Hp=7,go=()=>(Hp=Hp*16807%2147483647)/2147483647,yo=()=>Xc("grain",128,128,(i,e,t)=>{for(let n=0;n<5e3;n++){let s=96+go()*64|0;i.fillStyle=`rgb(${s},${s},${s})`,i.fillRect(go()*e,go()*t,1.4,1.4)}},1.2),yS=()=>Xc("brush",256,256,(i,e,t)=>{for(let n=0;n<1800;n++){let s=100+go()*56|0;i.fillStyle=`rgba(${s},${s},${s},.5)`,i.fillRect(go()*e,0,1,t)}},.8),ki=(i,e,t)=>{let n=i.clone();return n.repeat.set(e,t),n.needsUpdate=!0,n},Zp=()=>Xc("holes",64,64,i=>{i.fillStyle="#202020";for(let[e,t]of[[16,16],[48,48]])i.beginPath(),i.arc(e,t,11,0,7),i.fill()},3),Jp=(i,e,t)=>ar[t]??=(()=>{let n=Wt(64,64,s=>{s.fillStyle=i,s.fillRect(0,0,64,64),s.fillStyle=e;for(let[r,a]of[[16,16],[48,48]])s.beginPath(),s.arc(r,a,10,0,7),s.fill()});return n.wrapS=n.wrapT=es,n})(),vS=(i,e,t)=>Xc(i,128,128,(n,s,r)=>{n.lineWidth=s/e*.5,n.strokeStyle="#303030";for(let a=-e;a<e*2;a++)n.beginPath(),n.moveTo(a*s/e,0),n.lineTo(a*s/e+t*s,r),n.stroke()},2),Se=(i,e,t=0,n=0,s=0)=>{let r=new It(i,e);return r.position.set(t,n,s),r},Nt=(i,e,t,n,s,r,a,o,l=5)=>Se(new Si(i,e,t,l,Ut(n,i/2-.001,e/2-.001,t/2-.001)),s,r,a,o),Zt=(i,e,t,n,s,r,a,o=64)=>Se(new dn(i,e,t,o),n,s,r,a),Wc=(i,e,t,n=14,s=Bn)=>{let r=new s,a=i/2,o=e/2;return t=Ut(t,a,o),r.moveTo(a,-o+t),r.lineTo(a,o-t),r.absarc(a-t,o-t,t,0,Xe/2),r.lineTo(-a+t,o),r.absarc(-a+t,o-t,t,Xe/2,Xe),r.lineTo(-a,-o+t),r.absarc(-a+t,-o+t,t,Xe,Xe*1.5),r.lineTo(a-t,-o),r.absarc(a-t,-o+t,t,Xe*1.5,Xe*2),r},or=(i,e=.6)=>Op(i,e),Tt=(i,e,t,n,s=.1,r=5,a=16)=>{s=Ut(s,n/2-.001);let o=new Cn(Wc(i-2*s,e-2*s,us(t-s,.01)),{depth:n-2*s,bevelEnabled:!0,bevelSize:s,bevelThickness:s,bevelSegments:r,curveSegments:a});return o.translate(0,0,-n/2+s),or(o)},Yc=(i,e,t,n,s,r=.04)=>{let a=Wc(i-2*r,e-2*r,us(t-r,.01));a.holes.push(Wc(i-2*n+2*r,e-2*n+2*r,us(t-n,.02),14,Fi));let o=new Cn(a,{depth:s-2*r,bevelEnabled:!0,bevelSize:r,bevelThickness:r,bevelSegments:3,curveSegments:16});return o.translate(0,0,r),or(o)},Jh=(i,e,t)=>{let n=new Ys(Wc(i,e,t),20),s=n.attributes.position,r=n.attributes.uv;for(let a=0;a<s.count;a++)r.setXY(a,s.getX(a)/i+.5,s.getY(a)/e+.5);return n},Yt=(i,e=128,t=.5)=>or(new rs(i.map(n=>new Ee(...n)),e),t),vo=i=>i.rotateX(Xe/2);function SS(i,e,t=96,n=10){let s=[];for(let l=0;l<=n;l++){let c=1-l/n;s.push(new Ee(i*c,e*(1-c*c)))}let r=new rs(s,t);vo(r);let a=r.attributes.position,o=r.attributes.uv;for(let l=0;l<a.count;l++)o.setXY(l,a.getX(l)/(2*i)+.5,a.getY(l)/(2*i)+.5);return r.computeVertexNormals(),r}var $h=(i,e,t,n,s=.03)=>{let r=[];for(let o=0;o<e*6;o++){let l=o/(e*6)*Xe*2;r.push(new Ee(Fn(l),mn(l)).multiplyScalar(i-t*(.5-.5*Fn(l*e))))}let a=new Cn(new Bn(r),{depth:n-2*s,bevelEnabled:!0,bevelSize:s,bevelThickness:s,bevelSegments:2});return a.translate(0,0,s-n/2),or(a,.7)};function So(i,e=.02){let t=[],n=[],s=[],r=0,a=(c,u)=>{let d=Ut(u*.42,.12),h=[],f=c/2;for(let y=0;y<=10;y++){let m=y/10*2-1,g=m*(f-d);h.push([g,e*c*(1-m*m)])}let p=(y,m,g)=>{for(let v=1;v<6;v++){let A=g-v/6*Xe/2;h.push([y+d*Fn(A),m+d*mn(A)])}};return p(f-d,-d,Xe/2),h.push([f,-d],[f,-u+d]),p(f-d,-u+d,0),h.push([f-d,-u]),h.push([-f+d,-u]),p(-f+d,-u+d,-Xe/2),h.push([-f,-u+d],[-f,-d]),p(-f+d,-d,Xe),h},o=0;i.forEach((c,u)=>{u&&(r+=mo(c.y-i[u-1].y,c.z-i[u-1].z));let d=a(c.w,c.t);o=d.length,d.forEach(([h,f],p)=>{t.push(h,c.y+c.ny*f,c.z+c.nz*f),n.push(p<=10?h:h+9,r)})});for(let c=0;c<i.length-1;c++)for(let u=0;u<o;u++){let d=c*o+u,h=c*o+(u+1)%o,f=d+o,p=h+o;s.push(d,h,f,h,p,f)}for(let[c,u]of[[0,1],[(i.length-1)*o,0]])for(let d=1;d<o-1;d++)u?s.push(c,c+d+1,c+d):s.push(c,c+d,c+d+1);let l=new Ot;return l.setAttribute("position",new yt(t,3)),l.setAttribute("uv",new yt(n,2)),l.setIndex(s),l.computeVertexNormals(),l}function $p(i,e,t,n,s=150){let r=Math.asin(Ut(.98,(i+.25)/t)),a=-(e-.12)+n*Fn(r),o=[ci(0,i-.3,e+.02),ci(0,i,e)];for(let u=0;u<=26;u++){let d=r+(2*Xe-2*r)*u/26;o.push(ci(0,t*mn(d),-a+n*Fn(d)))}o.push(ci(0,-i,e),ci(0,-i+.3,e+.02));let l=new qs(o,!1,"centripetal"),c=[];for(let u=0;u<=s;u++){let d=l.getPointAt(u/s),h=l.getTangentAt(u/s),f=-h.z,p=h.y;f*d.y+p*(d.z+a)<0&&(f=-f,p=-p),c.push({y:d.y,z:d.z,ny:f,nz:p,ty:h.y,tz:h.z,f:u/s})}return c.len=l.getLength(),c.back=-a-n,c}var hs=(i,e,t=0)=>(i.position.set(i.position.x,e.y+e.ny*t,e.z+e.nz*t),i.quaternion.setFromRotationMatrix(new bt().makeBasis(ci(1,0,0),ci(0,e.ty,e.tz),ci(0,e.ny,e.nz))),i);function Kp(i,e,{w0:t,w1:n,t0:s=.32,t1:r=.22,mat:a,metal:o,hole:l=328966,keepers:c=2,buckle:u=!0,crown:d=.03,shape:h}){let f=_=>{let x=Ut(_,1-_)*2,S=Ut(1,x/.55);return(t+(n-t)*S*S*(3-2*S))*(h?h(_):1)},p=_=>s+(r-s)*Ut(1,Ut(_,1-_)*2/.4);i.add(Se(So(e.map(_=>({..._,w:f(_.f),t:p(_.f)})),d),a));let y=e.length-1,m=_=>e[cs(_*y)];if(!u)return;let g=e.filter(_=>_.f>.27&&_.f<.5).map(_=>({..._,y:_.y+_.ny*(r+.02),z:_.z+_.nz*(r+.02),w:f(_.f)*.97*Ut(1,.55+.45*Gc(Ut(1,(_.f-.27)/.025))),t:r}));i.add(Se(So(g,d),a));for(let _ of[.335,.372].slice(0,c)){let x=Se(Tt(n+.22,.5,.08,r*2+.3,.07),a);i.add(hs(x,m(_),0))}let v=m(.475),A=new et;A.add(Se(Yc(n+.44,.92,.2,.15,.2,.05),o));let M=Nt(.15,.84,.12,.05,o,0,0,.16);A.add(M),hs(A,v,.12),i.add(A);let E=st(l,{roughness:.9},"hole");for(let _=0;_<7;_++){let x=Se(Tt(.42,.17,.08,.03,.01,1,6),E);i.add(hs(x,m(.53+_*.032),.008+d*n))}}function _S(i,e,t,n,s){let r=[],a=[],o=cs(e.len/.62),l=e.length-1,c=(f,p,y,m,g)=>{let v=new sn;v.position.x=p,hs(v,y,g),v.updateMatrix(),f.applyMatrix4(v.matrix),m.push(f)};for(let f=0;f<o;f++){let p=(f+.5)/o,y=e[cs(p*l)],m=e[cs(Ut(1,(f+1)/o)*l)],g=Ut(p,1-p)*2,v=t*(1-.16*Ut(1,g/.6));if(!(p>.43&&p<.57)){c(new Si(v*.4,.5,.3,4,.09),0,y,r,-.14);for(let M of[-1,1])c(new Si(v*.285,.58,.3,4,.07),M*v*.35,m,a,-.15)}}i.add(Se(Ds(r),n),Se(Ds(a),s));let u=e[cs(.5*l)],d=Se(Tt(t*.86,2.7,.12,.36,.1),s);i.add(hs(d,u,-.12));let h=Hn(1.1,"#5a5c62","#8a1a22");h.rotation.set(0,0,0),hs(h,u,.075),h.rotateZ(Xe),i.add(h)}function MS(i,e,t,n,s,r,a=.07){let o=[e+t,n],l=mo(...o),c=kp(o[1],o[0])-mS(Ut(1,i/l)),u=[],d=(A,M,E,_,x)=>{for(let S=1;S<=x;S++)u.push([A+(E-A)*S/x,M+(_-M)*S/x])};for(let A=0;A<=20;A++){let M=c*A/20;u.push([i*Fn(M),i*mn(M)])}let h=u.at(-1),f=Gc(i*i-e*e)-.06;d(...h,o[0],o[1]-.1,14),u.push([o[0]-.05,o[1]-.02],[o[0]-.12,o[1]],[e+.1,n],[e+.02,n-.05]),d(e,n-.1,e,f,10);let p=kp(f,e);for(let A=1;A<=12;A++){let M=p+(Xe/2-p)*A/12;u.push([mo(e,f)*Fn(M),mo(e,f)*mn(M)])}let y=u,m=[...y,...y.slice(0,-1).reverse().map(([A,M])=>[-A,M]),...y.slice(1).map(([A,M])=>[-A,-M]),...y.slice(1,-1).reverse().map(([A,M])=>[A,-M])],g=new Cn(new Bn(m.map(A=>new Ee(...A))),{depth:s-2*a,bevelEnabled:!0,bevelSize:a,bevelThickness:a,bevelSegments:4});g.translate(0,0,-s/2+a);let v=g.attributes.position;for(let A=0;A<v.count;A++){let M=us(0,ls(v.getY(A))-i*.55);v.setZ(A,v.getZ(A)-r*M*M)}return or(g,.55)}var jp=(i,e,t)=>{let n=new et;n.position.z=t,n.rotation.y=Xe,n.add(Se(vo(Yt([[0,.16],[e*.72,.15],[e*.8,.1],[e,.06],[e,-.1]])),Hi(789518))),n.add(Se(vo(Yt([[e*.62,.165],[e*.66,.17],[e*.68,.155]])),Pt(9080212)));for(let[s,r,a]of[[-.2,0,1495136],[.2,0,1495136],[0,0,2763312]]){let o=Se(new hn(.09,24),a===2763312?Hi(a):Vi(a,.9),s,r,.166);n.add(o)}for(let s of[-.18,.18])n.add(Zt(.07,.07,.05,Pt(14201956),s,-e*.5,.15).rotateX(Xe/2));i.add(n)},bS=(i,e,t,n,s,r)=>{let a=Se($h(t,26,t*.1,n,.03),s);if(a.rotation.y=Xe/2,a.position.x=e+n/2,i.add(a),i.add(Zt(t*.55,t*.7,.14,s,e-.04,0,0).rotateZ(Xe/2)),r){let o=Zt(t*.62,t*.62,.03,r,e+n,0,0);o.rotation.z=Xe/2,i.add(o)}};function fo(i,e){let t=new et,n=new et;t.add(n);let s=e.T,r=s/2,a=e.metal||Pt(4079168,.26),o=e.bracelet?Pt(13883099,.3):Yh(e.colors?.[0].c??1513242);if(e.lug&&n.add(Se(MS(e.R*(e.lug.k||.97),e.lug.lx,e.lug.lw,e.lug.Ly,s*.56,e.lug.bend,.08),a)),n.add(Se(vo(Yt([[0,-r+.02],[e.R*.8,-r+.02],[e.R*.9,-r+.14],[e.R*.985,-s*.24],[e.R,-s*.1],[e.R,s*.16],[e.R*.985,s*.28],...e.rim||[[e.gr+.1,r-.02],[e.gr+.04,r],[e.gr,r-.03],[e.gr-.02,r-.1]]])),e.lug&&!e.rimM?a:e.rimM||a)),e.coin&&n.add(Se($h(e.R*1.02,60,.07,.22,.04).translate(0,0,r-.13),e.coin)),n.add(Se(SS(e.gr,e.rise??.05),qc(qp(String(i.id)),e.lum??1),0,0,r-.035)),e.crown&&bS(n,e.R*.97,e.crown[0],e.crown[1],e.crownM||a,e.cap),e.guard)for(let u of[-1,1])n.add(Nt(.34,.5,.4,.12,a,e.R*1,u*.55,-.02).rotateZ(-u*.5));if(e.ticks)for(let u=0;u<12;u++){let d=u/12*Xe*2,h=Se(new _n(.035,.16,.012),st(657931,{roughness:.7}),(e.R+e.gr)/2*mn(d),(e.R+e.gr)/2*Fn(d),r-.022);h.rotation.z=-d,n.add(h)}jp(n,e.R*.62,-r+.02);let l=$p(e.lug?e.lug.Ly-.12:e.R*.94,e.sz??-.12,e.a||3.15,e.b||2.7);e.bracelet?_S(n,l,e.bracelet,Pt(14869736,.12),o):Kp(n,l,{w0:e.w0,w1:e.w1,mat:o,metal:e.buckle||Pt(12172483,.2),...e.strap||{}}),e.dress&&e.dress(n,l,o,a);let c=e.colors?.length>1?e.colors.map(u=>({c:u.c,set(){o.color.set(u.c),u.m!==void 0&&a.color.set(u.m)}})):null;return{g:t,body:n,colors:c,wear:!0,back:l.back,spots:[{k:"Display|Single Touch Display|Single touch Display",at:[e.R*.68,-e.R*.68,r-.1],n:[0,0,1]},{k:"Heart rate chip|G-Sensor",at:[0,0,-r-.1],n:[0,0,-1]},{k:"Battery",at:[e.R,0,0],n:[1,0,.15]},{k:"Material",at:[e.w0*.3,l[34].y,l[34].z],n:[.2,l[34].ny,l[34].nz]}]}}function po(i,e){let t=new et,n=new et;t.add(n);let s=e.T,r=s/2,a=e.metal,o=Yh(e.colors?.[0].c??1513242);e.tail&&n.add(Se(Tt(e.tail.w,e.tail.h,e.tail.r,s*.62,.14),e.tail.m||o,0,0,-s*.1)),n.add(Se(Tt(e.W,e.H,e.r,s,e.bev??.22,7,24),a));let l=e.gw,c=e.gh;n.add(Se(Tt(l,c,e.gr,.14,.06,5,24),Hi(328966),e.gx||0,e.gy||0,r-.035)),n.add(Se(Jh(l-.1,c-.1,e.gr-.05),qc(qp(String(i.id))),e.gx||0,e.gy||0,r+.037)),e.dress&&e.dress(n,a,o,r),jp(n,Ut(e.W,e.H)*.38,-r+.02);let u=$p(e.sy??e.H/2-.02,e.sz??-.14,e.a||3.1,e.b||2.65);return Kp(n,u,{w0:e.w0,w1:e.w1,mat:o,metal:e.buckle||Pt(10132900,.2),...e.strap||{}}),e.after&&e.after(n,u,o),{g:t,body:n,wear:!0,back:u.back,spots:[{k:"Display|Single Touch Display|Single touch Display",at:[e.W*.4,-e.H*.36,r],n:[0,0,1]},{k:"Heart rate chip|G-Sensor",at:[0,0,-r-.1],n:[0,0,-1]},{k:"Battery|GPS",at:[e.W/2,-.2,0],n:[1,0,.15]},{k:"Material",at:[e.w0*.3,u[36].y,u[36].z],n:[.2,u[36].ny,u[36].nz]}]}}var Vp=i=>st(i,{roughness:.6,normalMap:ki(vS("twill",8,1),.8,.8)},"rubber"),AS={89:i=>fo(i,{R:2.18,T:1.08,gr:2.12,rise:.07,metal:Pt(14080478,.16),rimM:Pt(14080478,.16),coin:Pt(14277857,.16),lug:{k:1,lx:1.02,lw:.36,Ly:2.5,bend:.16},crown:[.3,.3],guard:1,bracelet:2,a:3.15,b:2.75}),91:i=>{let e=Pt(5789786,.34);return fo(i,{R:2.31,T:1.16,gr:1.84,rise:.04,metal:e,rim:[[2.22,.56],[1.96,.585],[1.88,.58],[1.84,.54],[1.82,.46]],ticks:1,lug:{lx:1.13,lw:.34,Ly:2.55,bend:.13},crown:[.24,.26],w0:2.2,w1:2,colors:[{c:1579035,m:5789786},{c:14277597,m:12172482}]})},92:i=>{let e=Pt(3289652,.28);return fo(i,{R:2.3,T:1.29,gr:2.2,rise:.06,metal:e,lug:{lx:1.14,lw:.36,Ly:2.68,bend:.15},crown:[.3,.28],cap:st(789518,{roughness:.4}),w0:2.24,w1:2,colors:[{c:1447449,m:3289652},{c:10989755,m:13027791}],dress(t,n,s){for(let r of[.055,.945])for(let a of[0,1]){let o=n[cs((r+(r<.5?1:-1)*a*.03)*150)],l=Se(Tt(a?2.1:.8,a?.06:.9,.03,.1,.03,2,6),s);hs(l,o,a?0:.055),t.add(l)}}})},93:i=>{let e=Pt(4079168,.2);return fo(i,{R:2.08,T:1.17,gr:2,rise:.11,rim:[[2.06,.42],[2.03,.47],[2,.46]],metal:e,lug:{k:.93,lx:1.02,lw:.17,Ly:2.16,bend:.1},crown:[.17,.1],w0:2,w1:1.9,a:3,b:2.6,colors:[{c:2303017,m:4079168},{c:14995382,m:14201996},{c:15382980,m:14395302}]})},87:i=>{let e=fo(i,{R:2.35,T:1.27,gr:2.27,rise:.1,rim:[[2.33,.46],[2.29,.52],[2.27,.5]],metal:tn(789518,{roughness:.22,clearcoat:.6}),w0:2.15,w1:2,sz:-.2,a:3.1,b:2.6,colors:[{c:1381655}]});return e.g.traverse(t=>{t.material?.name==="rubber"&&(t.material=Vp(1381655))}),e},95:i=>po(i,{W:4.3,H:4.72,r:1,T:1.7,bev:.34,gw:3.72,gh:4.2,gr:.72,metal:st(2894894,{roughness:.42,metalness:.35}),tail:{w:2.9,h:5.7,r:.7,m:st(2368550,{roughness:.5,metalness:.3})},sy:2.75,sz:-.32,w0:2.3,w1:2,a:3.45,b:2.8,strap:{t0:.36,t1:.27},dress(e,t,n,s){e.add(Nt(.2,.8,.42,.09,tn(13637142,{roughness:.25,clearcoat:.6}),2.17,.85,0),Nt(.2,.8,.42,.09,Pt(5921632),2.17,-.75,0)),e.add(Se(Yc(4.02,4.5,.86,.13,.1,.03).translate(0,0,s-.07),Pt(4868944,.3)))},after(e,t){let n=Yh(6121068);e.add(Se(So(t.filter(s=>s.f>.03&&s.f<.25||0).map(s=>({...s,w:.34,t:.1,y:s.y+s.ny*.1,z:s.z+s.nz*.1})),.02),n),Se(So(t.filter(s=>s.f>.76&&s.f<.97).map(s=>({...s,w:.34,t:.1,y:s.y+s.ny*.1,z:s.z+s.nz*.1})),.02),n))}}),96:i=>po(i,{W:3.8,H:4.4,r:1.08,T:1.04,bev:.42,gw:3.42,gh:4.02,gr:.9,metal:st(4868684,{metalness:.9,roughness:.34}),sy:2.12,sz:-.1,w0:2.75,w1:2.2,a:3,b:2.6,strap:{keepers:1,t0:.3,t1:.24},dress(e,t){let n=Se($h(.32,40,.03,.22,.03),t,1.98,.82,0);n.rotation.y=Xe/2,e.add(n);let s=Se(new Mn(.22,.035,10,40),Vi(12587040,.5),2.1,.82,0);s.rotation.y=Xe/2,e.add(s),e.add(Nt(.06,1.1,.3,.03,t,1.89,-.65,0))}}),88:i=>po(i,{W:2.06,H:4.2,r:.46,T:1.1,bev:.3,gw:1.8,gh:3.62,gr:.22,gy:.02,metal:Pt(14080220,.22),sz:-.12,w0:2.02,w1:1.8,a:2.75,b:2.5,sy:2,strap:{keepers:1}}),90:i=>{let e=po(i,{W:2.27,H:4.17,r:.34,T:1.1,bev:.28,gw:2.12,gh:3.22,gr:.12,gy:.38,metal:tn(1052690,{roughness:.2,clearcoat:.5}),sz:-.12,w0:2,w1:1.85,a:2.75,b:2.5,sy:2,strap:{keepers:1},dress(t,n,s,r){t.add(Se(Tt(2.29,.82,.3,1.12,.28),st(15129803,{metalness:.85,roughness:.26}),0,-1.68,.02));let a=Wt(512,160,l=>{l.strokeStyle="#3a3630",l.lineWidth=6,l.lineJoin="round",l.beginPath(),[[20,80],[130,80],[150,60],[170,100],[190,40],[214,80],[238,80],[262,16],[290,146],[310,70],[330,80],[356,58],[376,96],[392,80],[492,80]].forEach(([c,u],d)=>d?l.lineTo(c,u):l.moveTo(c,u)),l.stroke()}),o=new Zn({map:a,transparent:!0,polygonOffset:!0,polygonOffsetFactor:-2});o.name="decal",t.add(Se(new zt(1.5,.47),o,0,-1.68,.5820000000000001))}});return e.g.traverse(t=>{t.material?.name==="rubber"&&(t.material=Vp(1710621))}),e},94:i=>zp(i,1.98,4.75,1.72,4.5),131:i=>zp(i,1.92,4.75,1.62,4.36)};function zp(i,e,t,n,s){return po(i,{W:n+.1,H:s+.1,r:(n+.1)/2,T:1.15,bev:.3,gw:n,gh:s,gr:n/2,metal:tn(855311,{roughness:.2,clearcoat:.7}),tail:{w:e,h:t+.34,r:e/2},sz:-.16,sy:t/2-.12,w0:1.62,w1:1.5,a:2.95,b:2.45,strap:{buckle:!1,t0:.3,t1:.22},after(r,a,o){for(let u=0;u<9;u++)r.add(hs(Zt(.09,.09,.03,st(263173,{roughness:1}),0,0,0,20),a[cs((.56+u*.028)*150)],.035)),r.children.at(-1).rotateX(Xe/2);let c=a.filter(u=>u.f>.28&&u.f<.52).map(u=>({...u,y:u.y+u.ny*.24,z:u.z+u.nz*.24,w:1.5,t:.22}));r.add(Se(So(c,.03),o)),r.add(hs(Se(Tt(2,.6,.12,.8,.16),o),a[cs(.31*150)],.02))}})}var Qp=(i,...e)=>{for(let[,t]of i.secs)for(let n of t)if(Array.isArray(n)&&e.some(s=>n[0].startsWith(s)))return n[1]};function ES(i){let e=i.size,t=[...(Qp(i,"Dimension")||"").matchAll(/(\d+)\s*\(W\)\s*x\s*(\d+)\s*\(D\)\s*x\s*(\d+)\s*\(H\)\s*\((with|without)/g)].map(te=>[te[4],+te[1]/10,+te[2]/10,+te[3]/10]),n=t.find(te=>te[0]==="without"),s=t.find(te=>te[0]==="with"),r=n?.[1]||e*2.24,a=n?.[3]||e*1.29,o=Ut(n?.[2]||7.6,9),l=s?us(s[3]-a,3):e*.15,c=s?.[2]||e*.45,u=new et,d=new et;u.add(d),d.position.y=l+a/2;let h=st(1381914,{metalness:.55,roughness:.38},"frame"),f=st(2237222,{roughness:.6,metalness:.15,normalMap:ki(yo(),.05,.05)},"back"),p=st(328966,{roughness:.8}),y=e>60?.9:e>35?.8:.95,m=y+(e>35?.7:1.1),g=o/2;d.add(Se(Tt(r,a,.5,1.5,.18),h,0,0,g-.75));let v=qc(Yp("tv-"+i.a,[.24,.25,.52,.3],.2));v.userData.k=1,d.add(Se(Tt(r-.5,a-.5,.35,.1,.03,2),Hi(394759),0,0,g)),d.add(Se(Jh(r-2*y,a-y-m,.15),v,0,(m-y)/2,g+.1));let A=Hn(r*.062,"#d6d8dc","#ff2433");A.position.set(0,-a/2+m*.52,g+.11),A.scale.setScalar(Ut(1,m*.75/(r*.062*.3125))),d.add(A);let M=Se(new hn(.12,20),Vi(15073298,1.4),r*.46,-a/2+m*.5,g+.11);d.add(M);let E=r*(e>60?.62:.74),_=a*(e>60?.46:.62),x=-a*(e>60?.22:.13),S=o-1.5;d.add(Se(Tt(E,_,2.2,S+.5,Ut(1.2,S*.45),5),f,0,x,g-1.15-S/2)),d.add(Se(Tt(r-.7,a-.7,.5,.2,.05,2),f,0,0,g-1.52));let D=g-1.4-S,T=[],R=cs(E/1.6);for(let te=0;te<3;te++)for(let ue=0;ue<R;ue++){if(ls(ue-R/2)<2)continue;let De=new Si(1,.22,.06,2,.03);De.translate((ue-(R-1)/2)*1.6*.9,x+_*.36-te*.75,D),T.push(De)}d.add(Se(Ds(T),p));let I=e>60?20:e>39||e>30?10:5;d.add(Se(Tt(I*2+5,I*1.6+4,1,.5,.2),f,0,x-_*.06,D));for(let te of[-1,1])for(let ue of[-1,1]){let De=Zt(.55,.55,.3,Pt(7040371,.4),te*I,x-_*.06+ue*I*.66,D-.26,28);De.rotation.x=Xe/2,d.add(De);let X=Zt(.28,.28,.32,p,te*I,x-_*.06+ue*I*.66,D-.27,20);X.rotation.x=Xe/2,d.add(X)}let L=-E*.36,N=new et;N.position.set(L,x-_*.1,D),N.rotation.y=Xe,d.add(N);let B=Ut(_*.62,20);N.add(Se(Tt(4.2,B,.5,.3,.1),st(723725,{roughness:.5}),0,0,.02));let Y=Pt(12106690,.3),G=B/8;["h","h","h","u","u","l","a","o"].forEach((te,ue)=>{let De=B/2-G*(ue+.5),X=Ut(1,G/1.7);if(te==="a"){let xe=Zt(.45*X,.45*X,1,Y,0,De,.5,24);xe.rotation.x=Xe/2,N.add(xe)}else N.add(Nt((te==="h"?1.7:te==="u"?1.4:1.6)*X,(te==="l"?1.3:.62)*X,.3,.08,Y,0,De,.16)),N.add(Nt((te==="h"?1.4:te==="u"?1.15:1.2)*X,(te==="l"?1:.36)*X,.31,.06,p,0,De,.17))});let Z=Hn(Ut(r*.12,12),"#8d9096","#d0202c");Z.rotation.y=Xe,Z.position.set(0,a*.36,g-1.63),d.add(Z),/DVD/i.test(i.name+i.desc)&&d.add(Nt(.3,13,.5,.1,st(394759),r/2-.02,-a*.05,g-1),Nt(.32,13.6,1.1,.2,f,r/2-.12,-a*.05,g-1));let V=e>80?Pt(5592925,.35):st(1710878,{metalness:.5,roughness:.4},"frame"),ne=(te,ue,De,X,xe,pe,Ge,$)=>{let me=ci(te,ue,De),je=ci(X,xe,pe),we=me.distanceTo(je),Ye=Se(Tt(Ge,we+$,$*.45,$,$*.3),V);Ye.position.copy(me).lerp(je,.5),Ye.quaternion.setFromUnitVectors(ci(0,1,0),me.clone().sub(je).normalize()),u.add(Ye)};for(let te of[-1,1]){let ue=te*r*(e>80?.44:.37);if(e>80)u.add(Nt(7,l+1.5,3.2,.8,V,ue,l/2+.4,0),Nt(13,1.4,3,.5,V,ue,.75,c*.3),Nt(13,1.4,3,.5,V,ue,.75,-c*.3),Nt(3,1.3,c*.8,.5,V,ue,.8,0));else{let De=e>45?2.2:2,X=e>35?1.1:1.5,xe=l*(e>60?1.1:.62);for(let pe of[-1,1])ne(ue,l+1.6,0,ue+te*xe,X*.5,pe*(c/2-1.2),De,X),u.add(Nt(De*.8,.3,2,.12,p,ue+te*xe,.16,pe*(c/2-1.2)));u.add(Nt(De*1.5,2.4,3,.5,V,ue,l+.9,0))}}return{g:u,body:d,act:{k:"power",on:!0,set(te){this.on=te,this.to=te?1:0}},tick(te){let ue=this.act;ue.to!==void 0&&(v.emissiveIntensity+=(ue.to*v.userData.k-v.emissiveIntensity)*(1-Math.exp(-te*8)))},scr:v,W:r,H:a,spots:[{k:"Resolution",at:[r*.4,l+a*.82,g],n:[0,0,1]},{k:"Connector",at:[L,l+a/2+x,D-.4],n:[0,0,-1]},{k:"Output Power",at:[r*.3,l+1,g-1],n:[0,-.2,1]},{k:"Dimension",at:[r/2,l+a*.55,0],n:[1,0,0]}]}}function wS(i){let[e,t,n]=(Qp(i,"Dimension").match(/\d+(\.\d+)?/g)||[241,170,10]).slice(0,3).map(v=>v/10),s=[110,130].includes(i.id),r=i.id===111,a=e<21,o=new et,l=new et;o.add(l),l.position.y=t/2;let c=r?st(12830153,{metalness:.85,roughness:.38}):st(s?15330028:1842207,{roughness:.46,metalness:s?0:.2,normalMap:ki(yo(),.3,.3)}),u=n/2,d=a?.95:1.05;l.add(Se(Tt(e,t,d,n,Ut(n*.42,.34),7,20),c)),l.add(Se(Tt(e-.74,t-.74,d-.35,.08,.03,3,20),Hi(s?15921907:394759),0,0,u));let h=Ut(e-1.7,(t-1.9)*1.6),f=qc(Yp("tab-"+i.a,[.57,.1,.4,.22],.13));l.add(Se(Jh(h,h/1.6,.06),f,0,0,u+.042));let p=(v,A,M,E)=>{let _=new et;_.position.set(v,A,M*(u+(M>0?.042:0))),M<0&&(_.rotation.y=Xe),_.add(Zt(E*1.35,E*1.35,.08,Pt(7303543,.3),0,0,0,40).rotateX(Xe/2),Zt(E,E,.1,Hi(329228),0,0,0,40).rotateX(Xe/2)),l.add(_)};{let v=Se(new hn(.13,24),Hi(1052696),0,t/2-.5,u+.043);l.add(v)}let y=/rear/i.test(JSON.stringify(i.secs));y&&p(e/2-1.5,t/2-1.3,-1,.33);let m=Hn(e*.2,s||r?"#1b1b1e":"#d9dade",s||r?void 0:"#ff2433");m.rotation.y=Xe,m.position.z=-u-.005,l.add(m);let g=st(328966,{roughness:.9});for(let v=0;v<7;v++)for(let A of[-1,1])l.add(Nt(.11,.75,.04,.05,g,A*(e*.36)+(v-3)*.24,-t*.4,-u,2));return l.add(Nt(.12,1.7,n*.3,.05,c,e/2,t*.22,0),Nt(.12,.7,n*.3,.05,c,e/2,t*.34,0)),l.add(Nt(.1,.85,.3,.08,g,e/2,-t*.1,0),Zt(.18,.18,.1,g,e/2,-t*.22,0,24).rotateZ(Xe/2)),{g:o,body:l,scr:f,lean:-.22,colors:null,spots:[{k:"Display Size|Display",at:[e*.41,t*.52,u],n:[0,0,1]},y?{k:"Camera",at:[e/2-1.5,t-1.3,-u],n:[0,0,-1]}:{k:"Camera",at:[.75,t-.5,u],n:[0,0,1]},{k:"Operating System",at:[-e*.25,t*.3,u],n:[0,0,1]},{k:"Connector|Connectivity|Connection|External Expansion",at:[e/2,t*.4,0],n:[1,0,0]}]}}function Wh(i,e,t,{caps:n=!0,light:s=!1}={}){let r=new et,a=tn(1052691,{roughness:.3,clearcoat:.5},"shell"),o=Tt(t,e,1.3,i,.3,4,14);o.rotateY(Xe/2),r.add(Se(o,a,0,e/2+.3,0));let l=st(1776415,{roughness:.55,metalness:.5,map:ki(Jp("#8a8a92","#0a0a0c","mh"),1,1),normalMap:ki(Zp(),1,1)},"grill"),c=Tt(i-2.4,e-1.5,.7,.5,.2,3,10),u=c.attributes.uv,d=c.attributes.position;for(let v=0;v<d.count;v++)u.setXY(v,d.getX(v)*2.2,d.getY(v)*2.2);r.add(Se(c,l,0,e/2+.3,t/2-.14));let h=Tt(i-2.4,t*.72,.8,.1,.04,2,10),f=h.attributes.uv,p=h.attributes.position;for(let v=0;v<p.count;v++)f.setXY(v,p.getX(v)*2.2,p.getY(v)*2.2);let y=Hn(4.4,"#e6e7ea","#ff2433");y.position.set(i*.4,e/2+.3,t/2+.115),r.add(y);let m=Se(new hn(.14,20),Vi(15073298,2),-i*.43,e/2+.3,t/2+.115);if(r.add(m),s){let v=Wt(256,96,M=>{M.fillStyle="#ff3b30",M.font="700 80px ui-monospace,monospace",M.textAlign="center",M.textBaseline="middle",M.fillText("bt",128,52)}),A=new Zn({color:0,emissive:16777215,emissiveMap:v,emissiveIntensity:1.6,transparent:!0,alphaMap:v});A.name="glow",r.add(Se(new zt(3.2,1.2),A,0,e/2+.3,t/2+.115))}if(n)for(let v=0;v<4;v++){let A=Zt(.42,.42,.16,st(2829361,{roughness:.35,metalness:.4}),i/2+.02,e/2+.3+(1.5-v)*1.12,0,32);A.rotation.z=Xe/2,r.add(A)}for(let v of[-.36,.36])r.add(Nt(6,.4,t*.6,.15,st(460552,{roughness:.9}),v*i,.2,0));let g=Se(Tt(12,e*.5,.4,.2,.08),st(394759,{roughness:.5}),0,e/2+.3,-t/2);return r.add(g),[-4,-2,0,2,4].forEach((v,A)=>r.add(A%2?Zt(.35,.35,.2,Pt(12106690),v,e/2+.3,-t/2-.1,24).rotateX(Xe/2):Nt(1.3,.6,.2,.08,Pt(12106690),v,e/2+.3,-t/2-.1))),r}var TS={102:()=>({g:Wh(80,6,6),spots:qh(80,6,6)}),103:()=>({g:Wh(75,5.8,6,{light:!0}),spots:qh(75,6,6)}),104:()=>{let i=new et,e=Wh(75,6.1,6,{light:!0});e.position.z=13,i.add(e);let t=new et;t.position.set(-24,0,-8),i.add(t);let n=st(1513242,{roughness:.68,normalMap:ki(yo(),.4,.4)},"wood");t.add(Nt(20,25,20,.6,n,0,14.6,0));for(let l of[-7.4,7.4])for(let c of[-7.4,7.4])t.add(Zt(1.1,.9,2.2,Pt(13817306,.18),l,1.1,c,40));let s=Se(vo(Yt([[2.6,-1.6],[2.7,0],[3.1,.32],[3.5,.3],[3.6,0]])),Hi(1052691),0,19.4,-10);s.rotation.y=Xe,t.add(s);let r=Se(new hn(2.65,40),st(0,{roughness:1}),0,19.4,-10.01);r.rotation.y=Xe,t.add(r);let a=Hn(6,"#c9cbd0","#ff2433");a.position.set(0,5.4,10.02),t.add(a);let o=Se(Tt(9,8,.4,.2,.06),st(657932,{roughness:.45}),0,8,-10);return t.add(o),{g:i,spots:[...qh(75,6,6,13).slice(0,2),{k:"Dimension|Dimensions",at:[-24,21,2],n:[0,.2,1]},{k:"Bluetooth|Weight",at:[20,6.4,13],n:[0,1,.3]}]}},132:()=>{let i=new et,e=st(1513242,{metalness:.8,roughness:.36,normalMap:ki(yo(),.6,.6)},"alu"),t=Tt(6.8,6.8,1.25,5.3,.16,4,16);t.rotateX(-Xe/2),i.add(Se(t,e,0,2.85,0));let n=Tt(6.3,6.3,1.05,.3,.08,3,14),s=n.attributes.uv,r=n.attributes.position;for(let u=0;u<r.count;u++)s.setXY(u,r.getX(u)*1.25,r.getY(u)*1.25);n.rotateX(-Xe/2),i.add(Se(n,st(1776415,{roughness:.6,metalness:.5,map:ki(Jp("#77777e","#070708","mh2"),1,1),normalMap:ki(Zp(),1,1)}),0,5.46,0));let a=Yc(6.62,6.62,1.18,.14,.12,.03);a.rotateX(-Xe/2),i.add(Se(a,Pt(14869736,.15),0,5.44,0));let o=Hn(3.6,"#eceef1","#ff2433");o.position.set(0,2.6,3.41),i.add(o);let l=Hn(3.6,"#121214");l.position.set(0,2.6,3.411),l.visible=!1,i.add(l);let c=Hn(3.6,"#fdfdfe","#fdfdfe");return c.position.copy(o.position),c.visible=!1,i.add(c),i.add(Nt(6,.3,6,.1,st(460552,{roughness:.9}),0,.15,0)),i.add(Nt(1,.42,.1,.1,st(328966),-1.4,1.2,-3.4),Zt(.2,.2,.1,st(328966),0,1.2,-3.4,20).rotateX(Xe/2),Nt(.9,.22,.1,.06,st(328966),1.4,1.2,-3.4)),{g:i,colors:[[1513242,0],[13619670,1],[1615068,2],[14160246,2]].map(([u,d])=>({c:u,set(){e.color.set(u),o.visible=!d,l.visible=d===1,c.visible=d===2}})),spots:[{k:"Output",at:[0,5.7,0],n:[0,1,.2]},{k:"Bluetooth",at:[1.8,3.6,3.4],n:[0,0,1]},{k:"Connection",at:[0,1.2,-3.45],n:[0,0,-1]},{k:"Housing",at:[3.4,3,0],n:[1,0,0]}]}},84:()=>CS()},qh=(i,e,t,n=0)=>[{k:"Output Power|Output|Frequency response|Frequency Response",at:[-i*.2,e*.7,n+t/2],n:[0,0,1]},{k:"USB Port|Power supply|Power Supply",at:[0,e/2,n-t/2],n:[0,0,-1]},{k:"Dimension|Dimensions",at:[i/2,e*.7,n],n:[1,.1,0]},{k:"Weight",at:[i*.2,e+.2,n],n:[0,1,.2]}];function CS(){let i=new et,e=tn(855823,{roughness:.28,clearcoat:.7},"shell"),t=st(987409,{roughness:.42},"lattice"),n=Pt(15001322,.12),s=[[3.35,.7],[3.75,2],[4.35,4.2],[4.8,6.6],[5,8.8],[4.98,10.1]],r=new qs(s.map(([y,m])=>ci(y,m,0))),a=y=>{let m=r.getPoint(y);return[m.x,m.y]};i.add(Se(Yt([[0,0],[3.3,0],[3.5,.12],[3.52,.7],[3.3,.95],[3,.95]]),e)),i.add(Se(Yt([[4.7,9.75],[5.02,9.8],[5.06,10],[5.06,10.35],[5,10.5],[4.8,10.5]]),n)),i.add(Se(Yt([[4.9,10.45],[4.96,10.5],[4.9,11.6],[4.62,12.7],[4.25,13.5],[4.1,13.62],[3.7,13.5],[3.2,13.1],[1.9,12.95],[0,12.95]]),e)),i.add(Se(Yt([[2.9,13.12],[2.8,13.32],[2.5,13.3],[2,13.02],[.9,13.1],[0,13.5]]),st(1974306,{roughness:.3,metalness:.5}))),i.add(Se(Yt([[.25,14.6],[1.1,14.75],[1.6,15],[1.6,15.2],[0,15.2]]),n));for(let y=0;y<4;y++){let m=y*Xe/2+Xe/4,g=Nt(.55,1.6,.5,.15,e,3.75*Fn(m),14.1,3.75*mn(m));g.rotation.y=-m,i.add(g)}i.add(Se(Yt([[2.6,14.62],[3.9,14.6],[4.02,14.72],[3.9,15.05],[3.2,15.9],[2.3,16.38],[1.8,16.45],[1.7,16.35],[0,16.32]]),e)),i.add(Se(Yt([[1.72,16.4],[1.85,16.47],[1.95,16.42]]),n));{let y=Hn(2.2,"#cfd1d5","#ff2433");y.rotation.x=-Xe/2,y.position.set(0,16.335,0),i.add(y)}let o=34,l=(y,m,g)=>{let v=[];for(let A=0;A<y;A++){let M=[],E=[];for(let x=0;x<=o;x++){let S=x/o,[D,T]=a(S),R=A/y*Xe*2+m*S,I=.36/D*(1.05+.25*S);[[D+g,-I],[D+g+.05,0],[D+g,I],[D+g-.34,I],[D+g-.34,-I]].forEach(([N,B])=>M.push(N*mn(R+B),T,N*Fn(R+B)))}for(let x=0;x<o;x++)for(let S=0;S<5;S++){let D=x*5+S,T=x*5+(S+1)%5;E.push(D,T,D+5,T,T+5,D+5)}let _=new Ot;_.setAttribute("position",new yt(M,3)),_.setAttribute("uv",new yt(new Float32Array(M.length/3*2),2)),_.setIndex(E),_.computeVertexNormals(),v.push(_)}return Ds(v)};t.side=Gt,i.add(Se(l(9,1.25,0),t),Se(l(9,-1.25,-.12),t));let c=Wt(512,512,(y,m,g,v=0)=>{let A=y.createLinearGradient(0,g,0,0);A.addColorStop(0,"#ff6a00"),A.addColorStop(.35,"#ffb020"),A.addColorStop(.7,"#ff7a08"),A.addColorStop(1,"#5a1400"),y.fillStyle=A,y.fillRect(0,0,m,g);for(let M=0;M<26;M++){let E=M*97%m,_=g*(.35+.5*ls(mn(M*3.1+v*1.7))),x=40+40*ls(mn(M*1.9+v*2.3)),S=y.createRadialGradient(E,_,0,E,_,x*1.3);S.addColorStop(0,"rgba(255,238,140,.85)"),S.addColorStop(1,"rgba(255,150,20,0)"),y.fillStyle=S,y.save(),y.translate(0,_*0),y.fillRect(E-x*1.3,_-x*2,x*2.6,x*4),y.restore()}}),u=st(0,{emissive:16777215,emissiveMap:c,emissiveIntensity:1.5},"flame");i.add(Se(new dn(3.6,2.7,8.8,48,1,!0),u,0,5.3,0));let d=new Js(16747038,60,40,1.8);d.position.set(0,5.5,0),i.add(d);let h=0,f=1,p=1;return{g:i,act:{k:"flame",on:!0,set(y){f=y?1:0,this.on=y}},tick(y){h+=y,p+=(f-p)*(1-Math.exp(-y*5)),c.redraw(h);let m=p*(1.35+.22*mn(h*9)*mn(h*5.3)+.12*mn(h*17));u.emissiveIntensity=m,d.intensity=45*m},spots:[{k:"Output",at:[0,13.9,3.4],n:[0,.3,1]},{k:"Power Supply",at:[3.4,.6,0],n:[1,0,0]},{k:"Bluetooth",at:[0,16.4,0],n:[0,1,.2]},{k:"Dimension",at:[-4.8,7.5,1.5],n:[-1,0,.4]}]}}function Xh(i){let e=new et,t=st(11843258,{metalness:1,roughness:.33,normalMap:ki(yS(),.12,.02)},"brushed"),n=st(1776414,{roughness:.42},"shell"),s=st(723725,{roughness:.8,side:Gt}),r=24.4,a=v=>v.rotateX(-Xe/2),o=i-5.6,l=Tt(r,r,4.6,o,.12,2,20);a(l);let c=l.attributes.position;for(let v=0;v<c.count;v++){let A=.95+.05*(c.getY(v)/o+.5);c.setX(v,c.getX(v)*A),c.setZ(v,c.getZ(v)*A)}e.add(Se(l,t,0,o/2+1.4,0)),e.add(Se(a(Tt(r*.955,r*.955,4.4,1.6,.3)),n,0,.8,0)),e.add(Se(a(Yc(r+.5,r+.5,4.8,3.4,3,.25)),n,0,i-4.3,0)),e.add(Se(new _n(r*.72,.1,r*.72),st(131587,{roughness:1}),0,i-4.2,0));let u=new et;u.position.set(0,i-1.3,-r*.34),e.add(u);let d=st(2895153,{roughness:.4,metalness:.35});u.add(Se(a(Tt(r-2.6,r*.86,3.6,.9,.3)),d,0,.45,r*.36));let h=Se(a(Tt(r+.2,6.2,2.6,1.5,.35)),n,0,i-.95,-r*.5+3);e.add(h);let f=Se(a(Tt(7.6,2.6,1.2,.22,.08)),Hi(526346),0,1,r*.7);u.add(f);let p=Se(new hn(.28,24),Vi(15073298,1.5),0,1.13,r*.7);p.rotation.x=-Xe/2,u.add(p);let y=Hn(8,"#141416");y.position.set(0,i*.68,r*.493),e.add(y);let m=0,g=0;return{g:e,act:{k:"lid",on:!1,set(v){this.on=v,g=v?1:0}},tick(v){m+=(g-m)*(1-Math.exp(-v*5)),u.rotation.x=-1.45*m},open(v){m=g=v,u.rotation.x=-1.45*v},spots:[{t:0,at:[0,i+.2,r*.36],n:[0,1,.3]},{t:4,at:[r*.47,i*.5,0],n:[1,0,0]},{t:3,at:[0,i-3,r*.5],n:[0,.3,1]}]}}function Gp(i,e,t){let n=new et,s=i/2,r=tn(986898,{roughness:.24,clearcoat:.6},"shell"),a=tn(15790579,{roughness:.3,clearcoat:.35},"white");n.add(Zt(s*.945,s*.945,e-.9,r,0,e/2,0,96)),n.add(Se(Yt([[0,0],[s*.93,0],[s*.97,.2],[s*.97,.9],[s*.9,1]]),r)),n.add(Se(Yt([[s*.95,e-1.9],[s,e-1.6],[s*1,e-.5],[s*.97,e-.1],[s*.9,e],[s*.84,e-.25],[s*.82,e-.7],[0,e-.7]]),r));let o=[];for(let M=0;M<64;M++){let E=new Si(s*.3,.5,.1,2,.04);E.rotateY(.5),E.translate(s*.69,e-.42,0),E.rotateY(M/64*Xe*2),o.push(E)}n.add(Se(Ds(o),st(1513242,{roughness:.4}))),n.add(Se(Yt([[0,e-.02],[s*.5,e-.04],[s*.54,e-.14],[s*.54,e-.6]]),r));let l=Se(new Mn(s*.2,.05,8,60),Vi(5879807,1.6),0,e+0,0);l.rotation.x=Xe/2,n.add(l);let c=Hn(s*.7,"#dfe1e5","#ff2433");c.rotation.x=-Xe/2,c.position.set(0,e-.015,s*.36),n.add(c);let u=Xe*.8,d=e-2.6,h=s*u,f=1.3,p=M=>{let E=M.attributes.position,_=M.attributes.uv;for(let x=0;x<E.count;x++){let S=E.getX(x),D=E.getY(x),T=E.getZ(x);_&&_.setXY(x,S,D);let R=S/s,I=s+T;E.setXYZ(x,I*mn(R),D+d/2+f,I*Fn(R))}return M},y=(M,E,_,x,S=72,D=60)=>{let T=new zt(M,E,S,D),R=T.attributes.position;for(let I=0;I<R.count;I++){let L=R.getX(I),N=R.getY(I),B=M/2-_,Y=E/2-_;if(ls(N)>Y){let Z=ls(N)-Y,V=B+Gc(us(0,_*_-Z*Z));L*=V/(M/2)}let G=Ut(1,Ut(M/2-ls(R.getX(I)),E/2-ls(N))/.35);R.setXYZ(I,L,N,x-.3*(1-Gc(us(0,1-(1-us(0,G))**2))))}return T.computeVertexNormals(),T};for(let M of[0,1]){let E=new et;E.rotation.y=M*Xe+Xe/2;let _=p(y(h,d,s*.42,.22));_.computeVertexNormals(),E.add(Se(_,a)),n.add(E);let x=[],S=t?13:10,D=.52;for(let T=0;T<S;T++)for(let R=0;R<26;R++){let I=-h/2+1+R*D+T%2*D/2;if(!(ls(I)>h/2-1.1))for(let L of[1]){let N=-d/2+1.2+T*D,B=I/s,Y=new hn(.13,10);Y.translate(0,0,s+.232),Y.rotateY(B),Y.translate(0,N+d/2+f,0),x.push(Y)}}E.add(Se(Ds(x),st(2500395,{roughness:.9},"hole")))}let m=Se(new Mn(.42,.06,8,40),Vi(16777215,1),0,2.6,s*.952);n.add(m);for(let M=0;M<4;M++)n.add(Se(new hn(.12,16),Vi(3837439,1.4),0,e*.42+M*1.1,s*.952));let g=1,v=1,A=0;return{g:n,act:{k:"air",on:!0,set(M){this.on=M,g=M?1:0}},tick(M){A+=M,v+=(g-v)*(1-Math.exp(-M*5)),l.material.emissiveIntensity=v*(1.5+.5*mn(A*2))},spots:[{t:0,at:[0,e,0],n:[0,1,.3]},{t:1,at:[s*.9,e*.2,s*.4],n:[.9,0,.4]},{t:2,at:[-s*.9,e*.6,s*.4],n:[-.9,0,.4]}]}}function Wp(i){let e=new et,t=16.5,n=7.6,s=tn(1052691,{roughness:.3,clearcoat:.5},"shell"),r=i?tn(16053750,{roughness:.22,clearcoat:.8},"white"):tn(657932,{roughness:.1,clearcoat:1},"gloss");e.add(Se(Yt([[0,.9],[t*.93,.9],[t*.985,1.5],[t,2.4],[t,5.6],[t*.985,6.4],[t*.95,6.9],[t*.9,6.95]]),i?RS():s)),e.add(Se(Yt([[t*.965,6.55],[t*.955,6.95],[t*.93,7.25],[t*.9,7.36],[0,n-.15]]),r)),e.add(Se(Yt([[t*.975,6.5],[t*.985,6.62],[t*.965,6.78]]),Pt(12830412,.2)));let a=new et;e.add(a);{let f=Xe*1.02,p=new dn(t+.28,t+.28,3.7,90,1,!0,-f/2,f);a.add(Se(p,i?tn(15330028,{roughness:.35,side:Gt}):tn(1315863,{roughness:.35,side:Gt}),0,4.1,0));let y=new dn(t+.31,t+.31,1.7,40,1,!0,-.38,.76);a.add(Se(y,Hi(590339),0,4.2,0))}let o=[];for(let f of[-1,1])for(let p=0;p<4;p++)for(let y=0;y<9;y++){let m=new Si(1.1,.34,.1,1,.04);m.translate(0,3+p*.7,t+.02),m.rotateY(Xe+f*(.42+y*.085)),o.push(m)}if(e.add(Se(Ds(o),st(526346,{roughness:.9}))),i){let f=Tt(8.6,13,1.1,.16,.06,3,12);f.rotateX(-Xe/2),e.add(Se(f,st(11118758,{roughness:.4,metalness:.35}),0,7.43,6.6));for(let p of[-1.3,1.3]){let y=Se(new Mn(.7,.07,8,40),Pt(15527664,.2),p,7.52,9.6);y.rotation.x=Xe/2,e.add(y)}}else{let f=Tt(5.4,9.5,2.6,.12,.05,3,14);f.rotateX(-Xe/2),e.add(Se(f,st(1776415,{roughness:.3,metalness:.3}),0,7.42,8.2));let p=Zt(1.8,1.8,.4,Pt(10132900,.25),0,7.55,5.6,60);e.add(p);let y=Se(new Mn(1.25,.07,8,50),Vi(16777215,1.1),0,7.77,5.6);y.rotation.x=Xe/2,e.add(y);for(let m of[9.1,11]){let g=Se(new Mn(.42,.05,8,30),Vi(16777215,.8),0,7.5,m);g.rotation.x=Xe/2,e.add(g)}}let l=Hn(9,i?"#141416":"#e8e9ec",i?void 0:"#ff2433");l.rotation.x=-Xe/2,l.position.set(0,7.5,-5.4),e.add(l);let c=st(1315862,{roughness:.8});for(let f of[-1,1]){let p=Zt(3.3,3.3,1.8,c,f*11,3.3,0,40);p.rotation.z=Xe/2,e.add(p)}e.add(Zt(1.2,1.2,1.5,c,0,1.2,11,30).rotateZ(Xe/2));let u=[-1,1].map(f=>{let p=new et;p.position.set(f*11.2,.75,10.6);let y=st(2895153,{roughness:.8}),m=st(15311386,{roughness:.5});p.add(Zt(1.3,1.3,.6,m,0,.1,0,30));for(let g=0;g<3;g++)for(let v=0;v<7;v++){let A=new et;A.rotation.y=g*Xe*2/3+(v-3)*.045;let M=Se(new dn(.045,.03,7,6),y,4.4,-.25,0);M.rotation.z=Xe/2-.05,A.add(M),p.add(A)}return e.add(p),p}),d=0,h=0;return{g:e,brushes:u,act:{k:"clean",on:!1,set(f){this.on=f,h=f?1:0}},tick(f){d+=(h*9-d)*(1-Math.exp(-f*3)),u[0].rotation.y+=d*f,u[1].rotation.y-=d*f},spots:[{t:0,at:[0,7.7,5.6],n:[0,1,.2]},{t:1,at:[0,4.2,16.8],n:[0,0,1]},{t:2,at:[-11.2,1,12],n:[-.4,.2,.9]}]}}var RS=()=>tn(15330028,{roughness:.35,clearcoat:.3},"white");function PS(){let i=new et,e=tn(11012628,{metalness:.85,roughness:.26,clearcoat:.6},"red"),t=tn(16777215,{roughness:.04,transparent:!0,opacity:.22,clearcoat:1,side:Gt},"glass"),n=Pt(13619928,.2),s=tn(986898,{roughness:.3},"shell");i.add(Se(Yt([[0,.9],[4.4,.9],[4.75,1.2],[5.25,10.2],[5.35,10.8],[5.2,10.8],[5.1,10.2],[4.6,1.4],[0,1.1]]),t));for(let h=0;h<4;h++){let f=h*Xe/2+Xe/4;i.add(Zt(.75,.85,1,st(9277590,{roughness:.6}),4*Fn(f),.5,4*mn(f),24))}i.add(Se(Yt([[5.1,10.5],[5.65,10.6],[5.7,11.8],[5.4,12.4],[5,12.5],[0,12.5]]),tn(10462122,{roughness:.15,transparent:!0,opacity:.55,clearcoat:1},"glass"))),i.add(Se(Yt([[5,12.4],[5.25,12.5],[5.3,14.6],[5.1,14.8]]),n));let r=[];for(let h=0;h<360;h++){let f=h/360*Xe*2,p=5.12-.09*(.5-.5*Fn(f*60));r.push(new Ee(p*Fn(f),p*mn(f)))}let a=new Cn(new Bn(r),{depth:8,bevelEnabled:!0,bevelSize:.12,bevelThickness:.15,bevelSegments:3});a.rotateX(-Xe/2),i.add(Se(or(a,.5),e,0,14.8,0)),i.add(Se(Yt([[5.2,22.9],[5.25,23.05],[5.2,23.5],[4.8,23.9],[4.1,24]]),s)),i.add(Se(Yt([[4.3,23.9],[4.2,24.35],[3.6,24.9],[2,25.2],[0,25.3]]),e));let o=new et;i.add(o),o.add(Zt(.55,.6,10.5,st(1710621,{roughness:.4}),0,6.6,0,32),Zt(1.1,1.3,1,st(1710621,{roughness:.4}),0,1.8,0,32));let l=Pt(14738150,.15);for(let[h,f,p]of[[2.6,0,.18],[6.6,Xe/2,-.18]])for(let y of[0,Xe]){let m=new Bn;m.moveTo(0,-.5),m.quadraticCurveTo(2.6,-.9,3.9,.5),m.quadraticCurveTo(2.2,.55,0,.55);let g=new Cn(m,{depth:.08,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:1});g.rotateX(-Xe/2+p);let v=Se(or(g,.4),l,0,h,0);v.rotation.y=f+y,o.add(v)}let c=Hn(5.2,"#ffffff","#ffffff");{let h=c.geometry=new zt(5.2,1.625,24,1),f=h.attributes.position;for(let p=0;p<f.count;p++){let y=f.getX(p)/5.16;f.setXYZ(p,5.28*mn(y),f.getY(p),5.28*Fn(y))}h.computeVertexNormals()}c.position.y=19,i.add(c);let u=0,d=0;return{g:i,act:{k:"blend",on:!1,set(h){this.on=h,d=h?1:0}},tick(h){u+=(d*26-u)*(1-Math.exp(-h*3)),o.rotation.y+=u*h},spots:[{t:5,at:[3.1,23.5,4.2],n:[.35,0,.94]},{t:7,at:[2,6.6,4.4],n:[.4,0,1]},{t:6,at:[0,25.3,0],n:[0,1,.2]},{t:9,at:[3.4,.6,3.4],n:[.7,0,.7]}]}}var DS={83:PS,85:()=>Wp(!0),86:()=>Wp(!1),97:()=>Gp(17,23),98:()=>Gp(21.3,28.2,!0),99:()=>Xh(32.8),100:()=>Xh(42.8),101:()=>Xh(49.8)};function em(i){let e=(["vidaa","android","led"].includes(i.cat)?ES:i.cat==="tablet"?wS:AS[i.id]||TS[i.id]||DS[i.id])(i);if(e.wear){let n=new Un().setFromObject(e.g);e.g.children[0].position.y=-n.min.y,e.spots.forEach(s=>{s.at[1]-=n.min.y}),e.g.children[0].position.z=0}let t=new Set;return e.g.traverse(({material:n})=>{if(!n||t.has(n)||/screen|glow|flame|decal/.test(n.name))return;t.add(n);let s=n.color,r=.01;n.metalness<.5&&us(s.r,s.g,s.b)<.05&&s.setRGB(s.r+r,s.g+r,s.b+r)}),e}var{PI:Mo,sin:Kh,cos:jh,tan:IS,abs:Zc,hypot:_o,atan2:LS,asin:FS,max:ds,min:Jc,exp:lr,round:NS,floor:US}=Math,jn=(i,e=0,t=1)=>Jc(t,ds(e,i)),ea=(i,e,t)=>i+(e-i)*t,BS=i=>i*i*(3-2*i);function OS(i){let e=new Li;e.background=new rt(6974064);let t=(r,a,o,l,c,u)=>{let d=new It(new zt(r,a),new Ft({color:new rt(16777215).multiplyScalar(u),side:Gt}));d.position.set(o,l,c),d.lookAt(0,0,0),e.add(d)};t(10,5,0,8,1,6),t(2.4,9,-8,2,3,7),t(2.4,9,8.5,2,1,6),t(14,3,0,3,-9,4),t(5,2,2,2.4,10,1.5),t(30,30,0,-9,0,.9);let n=new Ps(i),s=n.fromScene(e,.03).texture;return n.dispose(),e.traverse(r=>{r.geometry?.dispose(),r.material?.dispose()}),s}function kS(i,e){let n={minFilter:cn,magFilter:cn},s=new un(384,384,n),r=new un(384,384,n),a=new $s(-1,1,1,-1,0,1),o=new en({side:Gt,vertexShader:"varying float d; void main(){ gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); d=gl_Position.z*.5+.5; }",fragmentShader:"varying float d; void main(){ gl_FragColor=vec4(0.,0.,0.,pow(clamp(1.-d,0.,1.),1.6)); }"}),l=new en({depthTest:!1,depthWrite:!1,uniforms:{t:{value:null},s:{value:new Ee}},vertexShader:"varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:"varying vec2 u; uniform sampler2D t; uniform vec2 s; void main(){ float a=0.,w=0.; for(int i=-9;i<=9;i++){ float k=exp(-float(i*i)/32.); a+=texture2D(t,u+s*float(i)).a*k; w+=k; } gl_FragColor=vec4(0.,0.,0.,a/w); }"}),c=new It(new zt(2,2),l),u=new Li;c.frustumCulled=!1,u.add(c);let d=new Ft({map:s.texture,transparent:!0,opacity:.62,depthWrite:!1,toneMapped:!1,color:0}),h=new It(new zt(1,1),d);return h.rotation.x=-Mo/2,h.renderOrder=-1,h.position.y=-.02,e.add(h),(f,p)=>{let y=f.getCenter(new k),m=f.getSize(new k),g=ds(m.x,m.z)*.5+ds(m.x,m.z)*.32,v=ds(m.y*.34,.8);a.left=a.bottom=-g,a.right=a.top=g,a.near=0,a.far=v,a.position.set(y.x,-.02,y.z),a.up.set(0,0,1),a.lookAt(y.x,1,y.z),a.updateProjectionMatrix(),h.visible=!1;let A=e.environment;e.environment=null,e.overrideMaterial=o;let M=[];p.traverse(x=>{(x.isLight||/decal|glow|glass/.test(x.material?.name||""))&&x.visible&&(M.push(x),x.visible=!1)});let E=i.getClearColor(new rt),_=i.getClearAlpha();i.setClearColor(0,0),i.setRenderTarget(s),i.clear(),i.render(e,a),e.overrideMaterial=null,M.forEach(x=>{x.visible=!0});for(let x of[2.4,1])l.uniforms.t.value=s.texture,l.uniforms.s.value.set(x/384,0),i.setRenderTarget(r),i.clear(),i.render(u,a),l.uniforms.t.value=r.texture,l.uniforms.s.value.set(0,x/384),i.setRenderTarget(s),i.clear(),i.render(u,a);i.setRenderTarget(null),i.setClearColor(E,_),e.environment=A,h.visible=!0,h.scale.set(g*2,g*2,1),h.position.x=y.x,h.position.z=y.z,h.scale.x*=-1}}function $c(i,{reduced:e=!1}={}){let t=new Jr({canvas:i,antialias:!0,alpha:!0,powerPreference:"high-performance"});t.toneMapping=Ya,t.setClearColor(16777215,0);let n=new Li,s=new ln(26,1,.1,1e3),r=new ws(16777215,1.6);n.environment=OS(t),r.position.set(-3,7,6),n.add(r);let a=kS(t,n),o=!1,l=!1,c=null,u=new Un,d=new k,h=new k,f=[],p=1,y=1,m={x:0,y:0,w:1,h:1},g=null,v=1,A=0,M=0,E=new k,_=new k,x={yaw:0,pitch:.2,zoom:1,t:new k},S={yaw:0,pitch:0,zoom:1,vy:0,vp:0,on:!1,idle:9,at:0,used:!1},D=0,T=0,R=!1,I=1,L=1,N=$=>$-NS($/(2*Mo))*2*Mo;function B(){if(!c)return;n.remove(c.g);let $=new Set;c.g.traverse(me=>{if(me.geometry?.dispose(),me.material&&!$.has(me.material)){$.add(me.material);for(let je of["map","emissiveMap","normalMap","alphaMap"])me.material[je]?.dispose();me.material.dispose()}}),c=null}function Y($,me=()=>!0){B(),c=em($),c.spots=c.spots.filter(me),n.add(c.g),c.tick?.(.016),c.g.traverse(Pe=>{Pe.material?.name==="screen"&&(Pe.material.polygonOffset=!0,Pe.material.polygonOffsetFactor=Pe.material.polygonOffsetUnits=-2)}),u.setFromObject(c.g),u.getCenter(d),u.getSize(h),a(u,c.g);let je=h.y<ds(h.x,h.z)*.4&&h.z>h.x*.5,we=!c.W&&h.x>h.y*2.6&&!je;f=[{yaw:c.wear?-.5:-.42,pitch:je?.52:.17,zoom:c.wear?1.12:1.04,t:d.clone()}];let Ye=f[0].yaw;for(let Pe of c.spots){let[se,Te,fe]=Pe.n,Ne=_o(se,fe)<.3?Ye:LS(se,fe),Ie=Ne+(_o(se,fe)<.3?.3:Ne>.1?-.34:.34),Je=Ye+N(Ie-Ye);Ye=Je;let Ve=new k(...Pe.at);Pe.p=Ve,Pe.v=new k(...Pe.n).normalize(),f.push({yaw:Je,pitch:jn(FS(jn(Pe.v.y,-1,1))*.72+.14,-.05,.95),zoom:c.W?1.34:c.W===void 0&&c.scr?1.24:we?1.16:1.42,t:d.clone().lerp(Ve,we?.22:.52)})}return Object.assign(S,{yaw:0,pitch:0,zoom:1,vy:0,vp:0,on:!1,idle:9,used:!1}),L=1,D=T=0,I=e?0:1,R=!1,c}function G(){let $=IS(s.fov*Mo/360),me=$*m.h/y,je=$*m.w/y,we=_o(h.x,h.z)/2,Ye=h.x/2,Pe=c.W?Ye*.98:we;return ds((h.y*.54+we*.16)/me,Pe*1.04/je)+we*.45}function Z($,me,je){g=je,m.set||Object.assign(m,je,{set:1}),!($===p&&me===y)&&(p=$,y=me,Object.assign(m,je),t.setPixelRatio(v=Jc(devicePixelRatio||1,2)*(A?.75:1)),t.setSize($,me,!1),s.aspect=$/me,o=me>$)}function V($){let me=jn(US($),0,f.length-1),je=Jc(me+1,f.length-1),we=BS(jn(($-me-.22)/.56)),Ye=f[me],Pe=f[je];return{yaw:ea(Ye.yaw,Pe.yaw,we),pitch:ea(Ye.pitch,Pe.pitch,we),zoom:ea(Ye.zoom,Pe.zoom,we)-.1*Kh(we*Mo),t:_.copy(Ye.t).lerp(Pe.t,we)}}function ne($,me){if(!c)return;if(R||(D=me),Zc(D-S.at)>.16&&!S.on&&!R){let fe=lr(-$*5);S.yaw=N(S.yaw)*fe,S.pitch*=fe,L=ea(L,1,1-fe),S.vy=0,Zc(S.yaw)<.01&&(S.at=D)}T+=(D-T)*(e?1:1-lr(-$*6));let je=V(R?0:T);if(S.idle+=$,S.on||(S.yaw+=S.vy*$,S.vy*=lr(-$*3.2),S.pitch+=S.vp*$,S.vp*=lr(-$*5),!e&&!l&&D<.12&&S.idle>(S.used?5:.4)&&(S.yaw+=$*.32*jn((S.idle-(S.used?5:.4))/1.2),S.at=D)),S.zoom+=(L-S.zoom)*(1-lr(-$*9)),I*=lr(-$*3.4),g)for(let fe of["x","y","w","h"])m[fe]+=(g[fe]-m[fe])*(e?1:1-lr(-$*(l?26:7)));let we=jn(je.pitch+S.pitch,-.32,1.45),Ye=je.yaw+S.yaw-I*1.5,Pe=(o?1+(je.zoom-1)*.28:je.zoom)*S.zoom*(1-I*.22),se=G()/Pe;x.t.copy(je.t).lerp(d,jn(1-1/S.zoom)*0),s.position.set(x.t.x+se*Kh(Ye)*jh(we),x.t.y+se*Kh(we),x.t.z+se*jh(Ye)*jh(we)),s.lookAt(x.t);let Te=h.length()/2;s.near=ds(se-Te*1.7,se*.04),s.far=se+Te*4,s.setViewOffset(p,y,p/2-(m.x+m.w/2),y/2-(m.y+m.h/2),p,y),c.tick?.($),t.render(n,s)}let te=()=>c?c.spots.map($=>{E.copy($.p).project(s);let me=(E.x+1)/2*p,je=(1-E.y)/2*y,we=s.position.clone().sub($.p).normalize().dot($.v);return{x:me,y:je,on:we>.12}}):[],ue=new Map,De=i.parentElement,X=0,xe=0;De.addEventListener("pointerdown",$=>{let me=$.target===i;if(!(!c||!(me||$.target.closest("#dots"))||$.pointerType==="mouse"&&$.button)){if(ue.set($.pointerId,[$.clientX,$.clientY,me?99:0]),me)try{i.setPointerCapture($.pointerId)}catch{}if(S.on=S.used=!0,S.vy=S.vp=0,S.at=D,xe=performance.now(),i.classList.add("held"),ue.size===2){let[je,we]=[...ue.values()];X=_o(je[0]-we[0],je[1]-we[1])}Ge.touched?.()}}),De.addEventListener("pointermove",$=>{let me=ue.get($.pointerId);if(!me)return;let je=$.clientX-me[0],we=$.clientY-me[1];if(me[2]<99&&(me[2]+=Zc(je)+Zc(we))>7){me[2]=99;try{i.setPointerCapture($.pointerId)}catch{}}if(me[0]=$.clientX,me[1]=$.clientY,ue.size===2){let[Te,fe]=[...ue.values()],Ne=_o(Te[0]-fe[0],Te[1]-fe[1]);L=jn(L*Ne/(X||Ne),.7,3.2),X=Ne;return}let Ye=5.2/Jc(ds(m.w,260),900),Pe=performance.now(),se=ds((Pe-xe)/1e3,.008);xe=Pe,S.yaw-=je*Ye,S.pitch=jn(S.pitch+we*Ye*.8,-1.4,1.4),S.vy=ea(S.vy,jn(-je*Ye/se,-9,9),.4),S.vp=ea(S.vp,jn(we*Ye*.8/se,-4,4),.3)});let pe=$=>{ue.delete($.pointerId)&&(ue.size||(S.on=!1,S.idle=0,performance.now()-xe>90&&(S.vy=S.vp=0),e&&(S.vy=S.vp=0),i.classList.remove("held")))};for(let $ of["pointerup","pointercancel"])De.addEventListener($,pe);i.addEventListener("lostpointercapture",pe);let Ge={load:Y,size:Z,frame:ne,spots:te,drop:B,setBrand:Xp,zoom($){L=jn(L*$,.7,3.2),S.idle=0,S.used=!0,S.at=D},turn($,me=0){S.yaw+=$,S.pitch=jn(S.pitch+me,-1.4,1.4),S.idle=0,S.used=!0,S.at=D},reset(){S.yaw=N(S.yaw),S.vy=0,S.at=-9,L=1},set still($){l=$},set free($){R=$,$||(S.at=-9,L=1),S.idle=0},get free(){return R},get model(){return c},get zoomed(){return L},get state(){return{yaw:x.yaw,hand:{...S},step:D,stepNow:T}},recast(){a(u,c.g)},pace($){A||$>.25||(M++,!(M<20)&&(this.sum=(this.sum||0)+$,!(M<60)&&(this.sum/40>.03&&(A=1,p=0),M=-400,this.sum=0)))}};return Ge}var HS="attribute vec2 p; varying vec2 v; void main(){ v=p*.5+.5; gl_Position=vec4(p,0.,1.); }",VS=`precision highp float; varying vec2 v; uniform sampler2D A,Az,B,Bz; uniform vec2 ca,cb,o; uniform float m,za,zb,ratio;
vec2 at(sampler2D Z, vec2 c, float push){ vec2 u=(v-.5)*c*.955+.5, q=u; for(int i=0;i<5;i++){ float d=texture2D(Z,q).r-.5; q=u-o*d-(u-.5)*push*(d+.5); } return clamp(q,.001,.999); }
void main(){ vec2 qa=at(Az,ca,za); vec3 a=texture2D(A,qa).rgb; if(m<=.001){ gl_FragColor=vec4(a,1.); return; }
 float d=texture2D(Az,qa).r; vec3 b=texture2D(B,at(Bz,cb,zb)).rgb; float e=d*.62+.10*(abs(v.x-.5)+abs(v.y-.5)); float k=smoothstep(e,e+.30,m*1.06); gl_FragColor=vec4(mix(a,b,k),1.); }`,zS=`attribute vec4 s; uniform float t,kind,dpr,amt; uniform vec2 o,box; varying float a; varying float h; void main(){ float d=.35+s.z*1.3; vec2 q; float life=fract(s.w+t*(.03+.05*s.z)*(kind<.5?1.6:1.));
 if(kind<.5){ q=vec2(s.x+sin(t*.7+s.w*40.)*.035*d+sin(t*2.1+s.w*90.)*.008, life*1.25-.12); a=smoothstep(0.,.12,life)*(1.-smoothstep(.55,1.,life))*(.55+.45*sin(t*9.+s.w*300.)); }
 else if(kind<1.5){ q=vec2(fract(s.x+t*.012*d+sin(t*.5+s.w*20.)*.02), 1.1-fract(s.y+t*.045*d)*1.2); a=.9; }
 else if(kind<2.5){ q=vec2(fract(s.x+t*.02*d), s.y*.8+sin(t*.4+s.w*30.)*.03); a=.32*(.5+.5*sin(t*.8+s.w*50.)); }
 else { q=vec2(s.x+sin(t*.21+s.w*30.)*.09, s.y+cos(t*.17+s.w*50.)*.08); a=pow(.5+.5*sin(t*1.3+s.w*70.),3.); }
 h=s.w; a*=amt; q+=o*(d-.6)*2.2; gl_Position=vec4(q*2.-1.,0.,1.); gl_PointSize=(kind<.5?4.2:kind<1.5?6.5:kind<2.5?4.:7.)*d*dpr*(s.w>.93?2.6:1.); }`,GS="precision highp float; varying float a; varying float h; uniform float kind; void main(){ float r=length(gl_PointCoord-.5)*2.; float g=smoothstep(1.,h>.93?.0:.25,r)*a*(h>.93?.45:1.); vec3 c=kind<.5?mix(vec3(1.,.30,.05),vec3(1.,.72,.30),h):kind<1.5?vec3(1.):kind<2.5?vec3(1.,.86,.70):vec3(.93,1.,.55); gl_FragColor=vec4(c*g,kind>.5&&kind<1.5?g:g*.15); }",tm={ember:0,snow:1,dust:2,glow:3};function Kc(i,{url:e,reduced:t=!1}){let n=i.getContext("webgl",{alpha:!1,antialias:!1,depth:!1,powerPreference:"high-performance"});if(!n)throw new Error("no webgl");let s=(x,S)=>{let D=n.createProgram();for(let[R,I]of[[n.VERTEX_SHADER,x],[n.FRAGMENT_SHADER,S]]){let L=n.createShader(R);if(n.shaderSource(L,I),n.compileShader(L),!n.getShaderParameter(L,n.COMPILE_STATUS)&&!n.isContextLost())throw new Error(n.getShaderInfoLog(L));n.attachShader(D,L)}n.linkProgram(D);let T={};for(let R=0;R<n.getProgramParameter(D,n.ACTIVE_UNIFORMS);R++){let I=n.getActiveUniform(D,R).name;T[I]=n.getUniformLocation(D,I)}return{p:D,u:T}},r,a,o,l,c=innerWidth<800?46:90,u=new Map;function d(){r=s(HS,VS),a=s(zS,GS),o=n.createBuffer(),n.bindBuffer(n.ARRAY_BUFFER,o),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),n.STATIC_DRAW),l=n.createBuffer();let x=11,S=()=>(x=x*16807%2147483647)/2147483647,D=[];for(let T=0;T<c*4;T++)D.push(S());n.bindBuffer(n.ARRAY_BUFFER,l),n.bufferData(n.ARRAY_BUFFER,new Float32Array(D),n.STATIC_DRAW)}d();let h=!1;i.addEventListener("webglcontextlost",x=>{x.preventDefault(),h=!0}),i.addEventListener("webglcontextrestored",()=>{u.clear(),d(),h=!1});let f=x=>{let S=n.createTexture();n.bindTexture(n.TEXTURE_2D,S),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGB,n.RGB,n.UNSIGNED_BYTE,x);for(let[D,T]of[[n.TEXTURE_MIN_FILTER,n.LINEAR],[n.TEXTURE_MAG_FILTER,n.LINEAR],[n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE],[n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE]])n.texParameteri(n.TEXTURE_2D,D,T);return S},p=async x=>{let S=new Image;return S.src=e(x),await S.decode(),S};function y(x){let S=u.get(x);if(S)return S.used=performance.now(),S;if(S={used:performance.now()},u.set(x,S),Promise.all([p(x),p(x+"z")]).then(([D,T])=>{h||u.get(x)!==S||(S.a=f(D),S.z=f(T),S.r=D.naturalWidth/D.naturalHeight,_.ready?.(x))}).catch(()=>{setTimeout(()=>{u.get(x)===S&&u.delete(x)},1500)}),u.size>5){let[D,T]=[...u].filter(([,R])=>R.a&&R!==S).sort((R,I)=>R[1].used-I[1].used)[0]||[];T&&(n.deleteTexture(T.a),n.deleteTexture(T.z),u.delete(D))}return S}let m=0,g=0,v=0,A={x:0,y:0},M=x=>{let S=i.width/i.height;return S>x.r?[1,x.r/S]:[S/x.r,1]};function E(x,{a:S,b:D,m:T=0,push:R=0,kind:I,amt:L=1}){if(h)return!1;let N=y(S),B=D?y(D):null;if(!N.a)return!1;let Y=B?.a?T:0;m+=x;let G=1-Math.exp(-x*3.2);g+=(A.x-g)*G,v+=(A.y-v)*G;let Z=Math.round(i.clientWidth*Math.min(devicePixelRatio||1,1.75)),V=Math.round(i.clientHeight*Math.min(devicePixelRatio||1,1.75));if(!Z||!V)return!1;(i.width!==Z||i.height!==V)&&(i.width=Z,i.height=V),n.viewport(0,0,Z,V);let ne=t?0:1,te=(g*.035+Math.sin(m*.31)*.008)*ne,ue=(v*.022+Math.cos(m*.23)*.005)*ne;n.disable(n.BLEND),n.useProgram(r.p),n.bindBuffer(n.ARRAY_BUFFER,o);let De=n.getAttribLocation(r.p,"p");if(n.enableVertexAttribArray(De),n.vertexAttribPointer(De,2,n.FLOAT,!1,0,0),[[N.a,"A"],[N.z,"Az"],[B?.a&&B.a||N.a,"B"],[B?.a&&B.z||N.z,"Bz"]].forEach(([X,xe],pe)=>{n.activeTexture(n.TEXTURE0+pe),n.bindTexture(n.TEXTURE_2D,X),n.uniform1i(r.u[xe],pe)}),n.uniform2f(r.u.ca,...M(N)),n.uniform2f(r.u.cb,...M(B?.a?B:N)),n.uniform2f(r.u.o,te,ue),n.uniform1f(r.u.m,Y),n.uniform1f(r.u.za,R*.1+Y*.34),n.uniform1f(r.u.zb,-.16*(1-Y)),n.drawArrays(n.TRIANGLES,0,3),I in tm&&!t&&L>.01){n.enable(n.BLEND),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA),n.useProgram(a.p),n.bindBuffer(n.ARRAY_BUFFER,l);let X=n.getAttribLocation(a.p,"s");n.enableVertexAttribArray(X),n.vertexAttribPointer(X,4,n.FLOAT,!1,0,0),n.uniform1f(a.u.t,m+20),n.uniform1f(a.u.kind,tm[I]),n.uniform1f(a.u.dpr,Math.min(devicePixelRatio||1,1.75)),n.uniform1f(a.u.amt,L),n.uniform2f(a.u.o,te,ue),n.drawArrays(n.POINTS,0,c)}return!0}let _={frame:E,need:y,look(x,S){A.x=x,A.y=S},has:x=>!!u.get(x)?.a};return _}function nm(i){let{$:e,el:t,t:n,spec:s,DATA:r,src:a,large:o,shots:l,label:c,sub:u,addBtn:d,SCENE:h,sceneUrl:f,reduced:p,lively:y,store:m,toast:g}=i,v=e("#sheet"),A=e("#pp"),M=e("#turn"),E=e("#tcopy"),_=e("#view"),x=e("#flat"),S=e("#dots"),D=E.children[0],T=e(".tools"),R=null,I=null,L=!1,N=[],B=-1,Y=0,G=0,Z=!1,V="",ne=null,te=0,ue=m.list("seen"),De=(ce,ge=0,z=1)=>Math.min(z,Math.max(ge,ce));function X(ce){if(ce.t!==void 0){let z=R.secs.flatMap(([,Ae])=>Ae.filter(Me=>!Array.isArray(Me)))[ce.t];if(!z)return null;let U=z.match(/^([^:]{3,32}):\s*(.+)$/);return U?[s(U[1],i.lang()),U[2]]:["",z]}for(let ge of ce.k.split("|"))for(let[,z]of R.secs)for(let U of z)if(Array.isArray(U)&&U[0].toLowerCase().startsWith(ge.toLowerCase()))return[s(U[0],i.lang()),U[1].replace(/\s*\n\s*/g," ").replace(/Li-(?=ion|Poly)/g,"Li-\u2060")];return null}let xe=()=>I?.model?.act,pe=()=>{let ce=xe(),ge=e("#ppAct");if(ge.hidden=!ce,ce){let[z,U]=n("act."+ce.k).split("|");ge.textContent=ce.on?U:z,ge.setAttribute("aria-pressed",!!ce.on)}};e("#ppAct").onclick=()=>{let ce=xe();ce&&(ce.set(!ce.on),pe())};function Ge(){let ce=_.clientWidth,ge=_.clientHeight,z=M.classList.contains("free"),U=ce<1100&&ge>ce,Ae=66;if(z)return{x:0,y:Ae*.6,w:ce,h:ge-Ae};if(U){let Re=E.offsetTop,C=Ae+26;return{x:ce*.02,y:C,w:ce*.96,h:Math.max(140,Re-C-10)}}let Me=Math.min(E.offsetLeft+E.offsetWidth+10,ce*.56);return{x:Me,y:Ae,w:ce-Me-24,h:ge-Ae-Math.min(70,ge*.09)}}let $=()=>Math.max(1,M.offsetHeight-A.clientHeight),me=()=>De(A.scrollTop/$()*1.04)*(N.length-1),je=ce=>A.scrollTo({top:$()/1.04*ce/Math.max(1,N.length-1),behavior:p?"auto":"smooth"});function we(){let ce=I?.model,ge=ce?ce.spots.map((z,U)=>[U,X(z)]):[];E.replaceChildren(D,...ge.map(([,[z,U]])=>t("div",{},z?t("p",{className:"k",textContent:z}):"",t("p",{className:"v"+(U.length>90?" long":U.length>34?" mid":""),textContent:U})))),N=[...E.children],S.replaceChildren(...ge.map(([z,[U,Ae]],Me)=>{let Re=t("button",{type:"button","aria-label":U||Ae},t("i"));return Re.dataset.s=z,Re.onclick=()=>je(Me+1),Re})),M.style.setProperty("--n",N.length-1),B=-1,e("#ppCols").replaceChildren(...(ce?.colors||[]).map((z,U)=>{let Ae=t("button",{type:"button","aria-label":`${n("pp.colour")} ${U+1}`,"aria-pressed":U===te});return Ae.style.setProperty("--c","#"+z.c.toString(16).padStart(6,"0")),Ae.onclick=()=>{te=U,z.set(),[...e("#ppCols").children].forEach((Me,Re)=>Me.setAttribute("aria-pressed",Re===U))},Ae})),e("#ppCols").hidden=!ce?.colors,e("#ppCols").setAttribute("aria-label",n("pp.colour")),_.setAttribute("aria-label",n("pp.view",{x:c(R)})),E.querySelector("label.brand").hidden=!ce,pe()}function Ye(){let ce=R.cat==="tablet"&&R.desc.split(" / "),ge=ce?`${ce[0].split(" ")[0]} ${n("one.tablet")}`:c(R);e("#shName").textContent=e("#ppName").textContent=ge,e("#shDesc").textContent=ce?`${ce.join(", ")}. ${R.name}`:u(R),document.title=`${c(R)} | Jaynics`;let z=d(R,"btn small");z.id="shAdd",e("#shAdd").replaceWith(z),z.addEventListener("click",()=>i.refresh()),i.mark(e("#ppFav"),"fav",R.id),i.mark(e("#ppCmp"),"cmp",R.id);let U=l(R),Ae=ye=>{let Ce=e("#shImg");Ce.src=o(R.id,U[ye]),Ce.alt=c(R),e("#sheet .shot").classList.toggle("sign",U[ye]!=="m"),[...e("#shThumbs").children].forEach((ae,oe)=>ae.setAttribute("aria-pressed",ye===oe))};e("#shThumbs").replaceChildren(...U.length>1?U.map((ye,Ce)=>{let ae=t("button",{type:"button","aria-label":`${Ce+1} / ${U.length}`},t("img",{src:a(R.id,ye),alt:""}));return ae.onclick=()=>Ae(Ce),ae}):[]),Ae(0),e("#shSpecs").replaceChildren(...i.table(R));let Me=i.more.plan(R);e("#ppMoq").textContent=Me?n("pp.moq",Me):"",e("#ppMoq").hidden=!Me;let Re=e("#ppScene"),C=h[R.id];Re.hidden=!C,C&&(Re.className="scenic ink-"+C.ink,Re.querySelector("h3").textContent=n("place."+R.id),Re.querySelector("img").src=f(R.id,innerHeight>innerWidth?"t":"l"),Re.querySelector("canvas").classList.remove("on"));let b=r.filter(ye=>ye.id!==R.id&&ye.cat===R.cat).sort((ye,Ce)=>R.size?Math.abs(ye.size-R.size)-Math.abs(Ce.size-R.size):0),q=b.length<5?b.concat(r.filter(ye=>ye.id!==R.id&&ye.cat!==R.cat&&i.group(ye)===i.group(R)),b.length<4?r.filter(ye=>h[ye.id]&&ye.id!==R.id&&i.group(ye)!==i.group(R)):[]):b,he=(ye,Ce)=>{let ae=t("ul",{className:"strip"},...Ce.map(He=>{let F=t("span",{className:"lit"},t("img",{...i.photo(He.id,l(He)[0],"260px")})),re=t("button",{type:"button",className:"tile"},F,t("strong",{textContent:c(He)}));return y(re,F,He),re.onclick=()=>Pe(He),t("li",{},re)})),oe=He=>ae.scrollBy({left:He*ae.clientWidth*.8,behavior:p?"auto":"smooth"}),Le=(He,F)=>{let re=t("button",{type:"button",className:"ico","aria-label":n(He)});return re.innerHTML=`<svg class="i"><use href="#i-${F<0?"prev":"next"}"/></svg>`,re.onclick=()=>oe(F),re};return[t("div",{className:"striphead"},t("h3",{textContent:ye}),Le("pp.prev",-1),Le("pp.next",1)),ae]},le=ue.get().filter(ye=>ye!==R.id).map(ye=>r.find(Ce=>Ce.id===ye)).filter(Boolean).slice(0,8);e("#ppAlso").replaceChildren(...he(n("pp.also"),q.slice(0,10)),...le.length?he(n("pp.seen"),le):[])}function Pe(ce,ge="push"){let z=!v.open;R=ce,te=0,M.classList.remove("free"),T.classList.remove("hide"),N=[D],B=-1,E.replaceChildren(D),S.replaceChildren(),M.style.setProperty("--n",0),x.src=o(R.id,l(R)[0]),x.classList.remove("off"),_.classList.remove("on"),Ye(),z&&(v.showModal(),i.dock(v)),A.scrollTop=0,pe(),e("#ppAct").hidden=e("#ppCols").hidden=!0;try{ge==="push"&&(history[z?"pushState":"replaceState"]({p:R.id},"","#p-"+R.id),z&&(Z=!0))}catch{}if(e("#shName").focus({preventScroll:!0}),setTimeout(()=>{ue.add(R.id),i.seen()},0),!I&&!L)try{if(location.search.includes("no3d"))throw 0;I=$c(_,{reduced:p}),I.touched=()=>e("#thint").classList.add("off")}catch{L=!0,v.classList.add("flatonly")}let U=R;I?requestAnimationFrame(()=>setTimeout(()=>{U!==R||!v.open||(I.setBrand(V),I.load(R,Ae=>!!X(Ae)),we(),I.size(_.clientWidth,_.clientHeight,Ge()),I.frame(.016,0),setTimeout(()=>{U===R&&(_.classList.add("on"),x.classList.add("off"))},180))},30)):we(),e("#thint").classList.remove("off"),Y||(G=0,Y=requestAnimationFrame(H))}function se(){v.open&&v.close()}function Te(){if(M.classList.contains("free"))return Ne(!1);if(Z){Z=!1;try{return history.back(),setTimeout(se,120)}catch{}}try{history.replaceState(null,"",location.pathname+location.search)}catch{}se()}v.addEventListener("close",()=>{for(let ce of["#room","#sample"])e(ce).open&&e(ce).close();cancelAnimationFrame(Y),Y=0,Z=!1,I?.drop(),document.title=n("title"),i.dock(document.body),i.refresh()}),v.addEventListener("cancel",ce=>{ce.preventDefault(),Te()}),e("#shX").onclick=Te;let fe=()=>{let ce=location.hash.match(/^#p-(\d+)$/),ge=ce&&r.find(z=>z.id===+ce[1]);ge?(!v.open||R!==ge)&&Pe(ge,"none"):v.open&&(Z=!1,se())};addEventListener("popstate",fe),addEventListener("hashchange",fe),v.addEventListener("click",ce=>{let ge=ce.target.closest('a[href^="#"]');if(ge){ce.preventDefault(),Z=!1,se();try{history.replaceState(null,"",ge.getAttribute("href"))}catch{}document.querySelector(ge.getAttribute("href"))?.scrollIntoView()}});function Ne(ce){M.classList.toggle("free",ce),I&&(I.free=ce);let ge=e("#zFull");ge.setAttribute("aria-pressed",ce),ge.setAttribute("aria-label",n(ce?"pp.exit":"pp.full")),ge.title=ge.getAttribute("aria-label"),ce&&je(0)}e("#ppRoom").onclick=()=>{i.more.room(R,V)},e("#ppSample").onclick=()=>i.more.sample(R),e("#zFull").onclick=()=>Ne(!M.classList.contains("free")),e("#zIn").onclick=()=>I?.zoom(1.3),e("#zOut").onclick=()=>I?.zoom(1/1.3),_.addEventListener("wheel",ce=>{(ce.ctrlKey||M.classList.contains("free"))&&(ce.preventDefault(),I?.zoom(Math.exp(-ce.deltaY*.0022)))},{passive:!1}),_.addEventListener("dblclick",()=>I?.zoom(I.zoomed>1.2?1/I.zoomed:1.8)),_.addEventListener("keydown",ce=>{let ge={ArrowLeft:[-.35,0],ArrowRight:[.35,0],ArrowUp:[0,.2],ArrowDown:[0,-.2]}[ce.key];ge?(ce.preventDefault(),I?.turn(...ge)):ce.key==="+"||ce.key==="="?I?.zoom(1.25):ce.key==="-"&&I?.zoom(.8)});let Ie=ce=>{V=ce,I?.setBrand(ce)};e("#ppBrand").oninput=ce=>{Ie(ce.target.value.trim()),i.brand(V)},e("#ppBrand").onkeydown=ce=>{ce.key==="Enter"&&ce.target.blur()};let Je=e("#zoom");Je.addEventListener("pointermove",ce=>{if(ce.pointerType!=="mouse")return;let ge=Je.getBoundingClientRect();Je.style.setProperty("--x",((ce.clientX-ge.left)/ge.width*100).toFixed(1)+"%"),Je.style.setProperty("--y",((ce.clientY-ge.top)/ge.height*100).toFixed(1)+"%"),Je.classList.add("in")}),Je.addEventListener("pointerleave",()=>Je.classList.remove("in")),Je.addEventListener("click",ce=>{if(ce.pointerType&&ce.pointerType!=="mouse"){let ge=Je.getBoundingClientRect();Je.style.setProperty("--x",(ce.clientX-ge.left)/ge.width*100+"%"),Je.style.setProperty("--y",(ce.clientY-ge.top)/ge.height*100+"%"),Je.classList.toggle("in")}}),e("#ppCopy").onclick=async()=>{let ce=location.href.replace(/#.*$/,"")+"#p-"+R.id;try{await navigator.clipboard.writeText(ce),g(n("pp.copied"))}catch{let ge=t("textarea",{value:ce});v.append(ge),ge.select();let z=document.execCommand("copy");ge.remove(),g(z?n("pp.copied"):ce)}},e("#ppPrint").onclick=()=>{let ce=e(".logo svg").cloneNode(!0);e("#paper").replaceChildren(t("header",{},ce,t("span",{textContent:"sales@jaynics.com   +886 (2) 8698 2088"})),t("div",{className:"ph"},t("div",{},t("h1",{textContent:c(R)}),t("p",{textContent:u(R)})),t("img",{src:o(R.id,l(R)[0]),alt:""})),t("div",{className:"ps"},...i.table(R)));try{print()}catch{}};let Ve=e("#ppScene"),ht=Ve.querySelector("canvas"),at=!1;Ve.addEventListener("pointermove",ce=>{let ge=Ve.getBoundingClientRect();ne?.look((ce.clientX-ge.left)/ge.width*2-1,-((ce.clientY-ge.top)/ge.height*2-1))});function mt(ce){let ge=h[R.id];if(!ge||at)return;let z=Ve.getBoundingClientRect(),U=A.clientHeight;if(z.top>U*1.6||z.bottom<-60)return;if(!ne)try{ne=Kc(ht,{url:Me=>f(...Me.split("|")),reduced:p})}catch{at=!0;return}let Ae=z.width/z.height<.95?"t":"l";Ve.style.setProperty("--in",De((U-z.top)/U).toFixed(3)),z.top<U&&ne.frame(ce,{a:`${R.id}|${Ae}`,push:De((U*.5-z.top)/U,-.4,1.4),kind:ge.air})?ht.classList.add("on"):ne.need(`${R.id}|${Ae}`)}function H(ce){if(Y=requestAnimationFrame(H),i.more.roomOpen){G=0;return}let ge=G?(ce-G)/1e3:.016,z=Math.min(ge,.05);G=ce;let U=A.scrollTop,Ae=U<M.offsetHeight;if(A.classList.toggle("past",U>A.clientHeight*.4),Ae){let Me=me(),Re=Math.round(Me);if(Re!==B&&(B=Re,N.forEach((C,b)=>C.classList.toggle("on",b===Re)),E.classList.toggle("deep",Re>0)),I?.model){I.size(_.clientWidth,_.clientHeight,Ge()),I.frame(z,Me),I.pace(ge);let C=I.spots(),b=M.classList.contains("free");[...S.children].forEach((q,he)=>{let le=C[he];le&&(q.style.transform=`translate(${le.x.toFixed(1)}px,${le.y.toFixed(1)}px)`,q.classList.toggle("on",le.on&&!b&&(Re===0?_.classList.contains("on"):he===Re-1)),q.classList.toggle("sel",he===Re-1))})}}mt(z)}return{open:Pe,route:fe,build(){R&&v.open&&(Ye(),I?.model&&we()),Ne(!1)},brand(ce){V=ce,e("#ppBrand").value=ce},get isOpen(){return v.open},get viewer(){return I},get p(){return R}}}function im({$:i,el:e,t,DATA:n,SCENE:s,ORDER:r,sceneUrl:a,label:o,reduced:l,open:c}){let u=i("#places"),d=i("#plBox"),h=i("#plImg"),f=i("#plView"),p=i("#plCopy"),y=i("#rail"),m=r.length,g=(L,N=0,B=1)=>Math.min(B,Math.max(N,L)),v=!1,A=null,M=l,E=-1,_=0,x="",S=!1,D=u.firstElementChild;y.append(...r.map((L,N)=>{let B=e("button",{type:"button"},e("img",{src:a(L,"q"),alt:"",loading:"lazy"}));return B.onclick=()=>{let[Y,G]=T();scrollTo({top:Y+G*(N+.02)/m+(N===m-1?G/m*.4:0),behavior:Math.abs(N-E)>2||l?"auto":"smooth"}),Math.abs(N-E)>2&&(_=N)},B}));let T=()=>[u.getBoundingClientRect().top+scrollY,Math.max(1,u.offsetHeight-D.offsetHeight)];i("#plGo").onclick=()=>c(n.find(L=>L.id===r[E])),new IntersectionObserver(([L])=>{v=L.isIntersecting,v&&(f.style.display="")},{rootMargin:"120% 0px"}).observe(u),D.addEventListener("pointermove",L=>A?.look(L.clientX/innerWidth*2-1,-(L.clientY/innerHeight*2-1)));function R(){if(E<0)return;let L=n.find(N=>N.id===r[E]);i("#plH").textContent=t("place."+L.id),i("#plP").textContent=o(L)+(L.size?"":`, ${L.name}`),[...y.children].forEach((N,B)=>{N.setAttribute("aria-label",o(n.find(Y=>Y.id===r[B]))),N.toggleAttribute("aria-current",B===E)})}function I(L){if(!v)return;let N=u.getBoundingClientRect(),B=innerHeight,Y=Math.max(1,u.offsetHeight-D.offsetHeight),G=g(-N.top/Y),Z=g(G*m,0,m-.001);_+=(Z-_)*(l||Math.abs(Z-_)>2.5?1:1-Math.exp(-L*7));let V=Math.min(Math.floor(_),m-1),ne=_-V,te=V<m-1?g((ne-.56)/.44):0,ue=te*te*(3-2*te),De=te>.5?V+1:V,X=g((B-N.top)/B),xe=g((N.bottom-B*.1)/(B*.9));d.style.setProperty("--g",(l?0:1-Math.min(X,xe)).toFixed(3));let pe=innerWidth/innerHeight<.95?"t":"l";if(De!==E||pe!==x){E=De,x=pe;let $=s[r[E]];D.dataset.ink=$.ink,h.src=a(r[E],pe),R();let me=y.children[E];y.scrollTo({left:me.offsetLeft-(y.clientWidth-me.offsetWidth)/2,behavior:l?"auto":"smooth"})}if(p.style.setProperty("--o",l?1:g(Math.abs(te-.5)*2.6-.3).toFixed(3)),M||N.top>B*1.9||N.bottom<-B*.5)return;if(!A)try{A=Kc(f,{url:$=>a(...$.split("|")),reduced:l})}catch{M=!0;return}let Ge=$=>`${r[g($,0,m-1)]}|${pe}`;if(N.top<B&&N.bottom>0){let $=s[r[te>.5?V+1:V]],me=A.frame(L,{a:Ge(V),b:te>0?Ge(V+1):null,m:ue,push:ne*.8,kind:$.air,amt:g(Math.abs(te-.5)*2)});me!==S&&(S=me,f.classList.toggle("on",me)),ne>.15&&A.need(Ge(V+1)),ne<.3&&V&&A.need(Ge(V-1))}else A.need(Ge(V))}return{step:I,text:R,get at(){return E},get sc(){return A},goto(L){let[N,B]=T();scrollTo({top:N+B*(L+.2)/m,behavior:"instant"}),_=L+.2}}}var Is={tv:{min:200,base:5,per:1600},tablet:{min:500,base:4,per:3e3},wear:{min:500,base:4,per:4e3},speaker:{min:300,base:4,per:3e3},home:{min:300,base:5,per:2e3}},jc=[100,200,300,500,800,1e3,1500,2e3,3e3,5e3,8e3,1e4],Qh={eu:["ce","rohs","label","weee"],uk:["ukca","ukrohs","uklabel"],us:["fcc","ul","guide"],tw:["bsmi","ncc"]},sm={ce:"CE",rohs:"RoHS",label:"A\u2013G",weee:"WEEE",ukca:"UKCA",ukrohs:"RoHS",uklabel:"A\u2013G",fcc:"FCC",ul:"UL / ETL",guide:`Energy
Guide`,bsmi:"BSMI",ncc:"NCC"};function rm(i){let{$:e,el:t,t:n,DATA:s,label:r,shots:a,src:o,icon:l,reduced:c,group:u}=i,d=z=>e(z).scrollIntoView({behavior:c?"auto":"smooth"}),h=()=>({en:"en-GB",zh:"zh-TW",de:"de-DE"})[i.lang()],f=z=>z.toLocaleString(h()),p="tv",y=5,m=["art","make","check","ship"],g=(z,U)=>[2,Math.round(Is[z].base+U/Is[z].per),1,5];e("#plBar").replaceChildren(...m.map(z=>t("li",{},t("i"),t("strong",{"data-t":"plan."+z}),t("span"))));function v(){e("#plKind").replaceChildren(...Object.keys(Is).map(C=>{let b=t("button",{type:"button",textContent:n("cat."+(C==="tv"?"tvs":C)),"aria-pressed":C===p});return b.onclick=()=>{p=C,v()},b}));let z=jc[y],U=g(p,z),Ae=U.reduce((C,b)=>C+b),Me=z<Is[p].min,Re=new Date(Date.now()+Ae*6048e5);e("#plQty").value=y,e("#plQty").setAttribute("aria-valuetext",f(z)),e("#plQty").style.setProperty("--f",y/(jc.length-1)),e("#plN").textContent=f(z),e("#plMin").textContent=n(Me?"plan.low":"plan.min",{n:f(Is[p].min)}),e("#plMin").classList.toggle("low",Me),e("#plWhen").textContent=n("plan.when",{d:Re.toLocaleDateString(h(),{day:"numeric",month:"long",year:"numeric"})}),e("#plAll").textContent=n("plan.weeks",{n:Ae}),[...e("#plBar").children].forEach((C,b)=>{C.style.flexGrow=U[b],C.style.setProperty("--w",U[b]/Ae),C.style.setProperty("--o",U.slice(0,b).reduce((q,he)=>q+he,0)/Ae),C.lastChild.textContent=n(U[b]===1?"plan.w1":"plan.w",{n:U[b]})})}e("#plQty").max=jc.length-1,e("#plQty").oninput=z=>{y=+z.target.value,v()},e("#plUse").onclick=()=>{e("#f-qty").value=`${f(jc[y])} (${n("cat."+(p==="tv"?"tvs":p))})`,d("#quote"),i.toast(n("plan.used"))};let A="eu";function M(){e("#paChips").replaceChildren(...Object.keys(Qh).map(z=>{let U=t("button",{type:"button",textContent:n("mk."+z),"aria-pressed":z===A});return U.onclick=()=>{A=z,M()},U})),e("#paList").replaceChildren(...Qh[A].map((z,U)=>{let Ae=t("li",{},t("b",{textContent:sm[z]}),t("p",{textContent:n("pa."+z)}));return Ae.style.setProperty("--i",U),Ae}))}e("#paAsk").onclick=()=>{let z=e("#f-msg"),U=n("pa.line",{x:`${Qh[A].map(Ae=>sm[Ae].replace(`
`,"")).join(", ")} (${n("mk."+A)})`});z.value.includes(U)||(z.value=(z.value.trim()?z.value.trim()+`
`:"")+U),d("#quote"),i.toast(n("pa.used"))};let E=0,_=z=>{E=(E+z+3)%3,x()};function x(){[...e("#reList").children].forEach((z,U)=>{z.classList.toggle("on",U===E),z.inert=U!==E}),e("#reN").textContent=`${E+1} / 3`}e("#reList").replaceChildren(...[0,1,2].map(z=>t("li",{},t("blockquote",{"data-t":`re.${z}`}),t("p",{"data-t":"re.by"})))),e("#rePrev").onclick=()=>_(-1),e("#reNext").onclick=()=>_(1);let S=e("#helpCard"),D=e("#chLog"),T=[],R=0,I={brand:["faq.0.a"],box:["faq.1.a"],check:["faq.2.a","#papers"],menu:["faq.3.a"],price:["faq.5.a","#quote"],time:["ch.time","#plan"],sample:["ch.sample","#catalogue"],cert:["ch.cert","#papers"],none:["ch.none","#quote"]},L=[["sample",/sampl|muster|probe|樣品|打樣/],["cert",/certif|\bce\b|fcc|rohs|zertif|認證|證書|文件/],["time",/minimum|moq|how (long|many)|lead|deliver|ship|mindest|liefer|dauer|wie lange|最低|起訂|交期|多久|出貨/],["price",/pric|cost|quote|\$|preis|kost|angebot|價|报|報|多少錢/],["box",/box|manual|packag|karton|verpack|anleitung|包裝|說明書/],["menu",/langu|menu|sprach|menü|語言|選單/],["check",/quali|inspect|test|prüf|品質|檢驗|測試/],["brand",/brand|logo|oem|odm|marke|品牌|商標/]],N=["brand","time","sample","price"];function B(){D.replaceChildren(t("p",{className:"you",textContent:n("ch.hi")}),...T.map(z=>{if(z.me)return t("p",{className:"me",textContent:z.k?n("ch.q."+z.k):z.me});let[U,Ae]=I[z.k],Me=t("p",{className:"you",textContent:n(U)});if(Ae){let Re=t("button",{type:"button",className:"link",textContent:n("ch.go"+Ae)});Re.onclick=()=>{i.help(!1),d(Ae)},Me.append(Re)}return Me}),...R?[t("p",{className:"you dots","aria-label":n("ch.wait")},t("i"),t("i"),t("i"))]:[]),e("#chAsk").replaceChildren(...N.filter(z=>!T.some(U=>U.me&&U.k===z)).map(z=>{let U=t("button",{type:"button",textContent:n("ch.q."+z)});return U.onclick=()=>Y("x",z),U})),D.scrollTop=1e5}function Y(z,U){T.push({me:z,k:U});let Ae=U||(L.find(([,Me])=>Me.test(z.toLowerCase()))||["none"])[0];R++,B(),setTimeout(()=>{R--,T.push({k:Ae}),B()},c?0:750)}e("#chForm").onsubmit=z=>{z.preventDefault();let U=e("#chIn"),Ae=U.value.trim();Ae&&(U.value="",Y(Ae))},e("#news").onsubmit=z=>{z.preventDefault();let U=e("#nwIn"),Ae=U.value.trim()&&U.checkValidity();U.setAttribute("aria-invalid",!Ae),e("#nwSt").textContent=n(Ae?"nw.ok":"nw.err"),Ae?U.value="":U.focus()};let G=e("#sample"),Z=e("#saForm"),V=null;function ne(z){V=z,e("#saImg").src=o(z.id,a(z)[0]),e("#saName").textContent=r(z),e("#saModel").textContent=z.name,G.classList.remove("done"),e("#saSt").textContent="";for(let[U,Ae]of[["s-name","f-name"],["s-mail","f-email"]])e("#"+U).value||(e("#"+U).value=e("#"+Ae).value);G.showModal()}Z.onsubmit=z=>{z.preventDefault();let U=null;for(let Ae of["s-name","s-mail","s-addr"]){let Me=e("#"+Ae),Re=!Me.value.trim()||!Me.checkValidity();Me.setAttribute("aria-invalid",Re),Re&&(U??=Me)}if(U)return e("#saSt").textContent=n("sa.err"),U.focus();G.classList.add("done"),e("#saOk").focus()},e("#saX").onclick=e("#saOk").onclick=()=>G.close(),G.onclick=z=>{z.target===G&&G.close()};let te=e("#room"),ue=e("#roVid"),De=e("#roPic"),X=e("#roView"),xe=e("#roPad"),pe=null,Ge=0,$=0,me=null,je=null,we={x:.5,y:.58,s:.5},Ye=!1,Pe=0,se=z=>{let U=e("#roMsg");U.hidden=!z,z&&(U.firstElementChild.textContent=n(z))};function Te(){me?.getTracks().forEach(z=>z.stop()),me=null,ue.srcObject=null}async function fe(){let z=++Pe;se("ro.wait");try{let U=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:"environment"},width:{ideal:1920},height:{ideal:1080}},audio:!1});if(!te.open||z!==Pe)return U.getTracks().forEach(Ae=>Ae.stop());me=U,ue.srcObject=U,te.dataset.on="cam",await ue.play().catch(()=>{}),se(""),Ne()}catch{te.open&&z===Pe&&(te.dataset.on="",se("ro.no"))}}let Ne=()=>{let z=e("#roHint");z.classList.add("on"),clearTimeout(Ne.t),Ne.t=setTimeout(()=>z.classList.remove("on"),5e3)};function Ie(z,U){if(je=z,we={x:.5,y:.58,s:z.size?.62:.46},te.dataset.on="",te.showModal(),e("#roName").textContent=r(z),!pe&&!Ye)try{pe=$c(X,{reduced:c}),pe.still=!0}catch{Ye=!0}pe?.setBrand(U),pe?.load(z,()=>!1),fe(),$=0,cancelAnimationFrame(Ge),Ge=requestAnimationFrame(ht)}let Je=()=>{let z=X.clientWidth,U=X.clientHeight,Ae=we.s*Math.min(z,U)*1.5;return{x:we.x*z-Ae/2,y:we.y*U-Ae/2,w:Ae,h:Ae}};function Ve(z){pe.size(X.clientWidth,X.clientHeight,Je()),pe.frame(z,0)}function ht(z){Ge=requestAnimationFrame(ht);let U=Math.min($?(z-$)/1e3:.016,.05);$=z,pe?.model&&Ve(U)}let at=new Map,mt=null,H=()=>{let[z,U]=[...at.values()];return{d:Math.hypot(z[0]-U[0],z[1]-U[1]),r:Math.atan2(U[1]-z[1],U[0]-z[0])}};xe.addEventListener("pointerdown",z=>{at.set(z.pointerId,[z.clientX,z.clientY]);try{xe.setPointerCapture(z.pointerId)}catch{}mt=at.size===2?H():null,e("#roHint").classList.remove("on")}),xe.addEventListener("pointermove",z=>{let U=at.get(z.pointerId);if(!U)return;let Ae=z.clientX-U[0],Me=z.clientY-U[1];if(U[0]=z.clientX,U[1]=z.clientY,at.size===2&&mt){let Re=H();ce(Re.d/(mt.d||1));let C=Re.r-mt.r;C-=Math.round(C/(2*Math.PI))*2*Math.PI,pe?.turn(-C),mt=Re}else z.shiftKey?pe?.turn(-Ae*.01):(we.x=Math.min(1,Math.max(0,we.x+Ae/xe.clientWidth)),we.y=Math.min(1,Math.max(0,we.y+Me/xe.clientHeight)))});for(let z of["pointerup","pointercancel"])xe.addEventListener(z,U=>{at.delete(U.pointerId),mt=null});let ce=z=>{we.s=Math.min(1.6,Math.max(.12,we.s*z))};xe.addEventListener("wheel",z=>{z.preventDefault(),ce(Math.exp(-z.deltaY*.0016))},{passive:!1}),e("#roL").onclick=()=>pe?.turn(-.4),e("#roR").onclick=()=>pe?.turn(.4),e("#roIn").onclick=()=>ce(1.18),e("#roOut").onclick=()=>ce(1/1.18),e("#roCam").onclick=()=>{Te(),fe()};let ge=e("#roFile");for(let z of["#roUse","#roUse2"])e(z).onclick=()=>ge.click();return ge.onchange=()=>{let z=ge.files[0];if(ge.value="",!z)return;Pe++;let U=URL.createObjectURL(z);De.onload=()=>{Te(),te.dataset.on="pic",se(""),Ne(),URL.revokeObjectURL(De._u),De._u=U},De.onerror=()=>{URL.revokeObjectURL(U),se("ro.bad")},De.src=U},e("#roShot").onclick=()=>{let z=te.dataset.on,U=z==="cam"?ue:z==="pic"?De:null,Ae=X.width,Me=X.height,Re=t("canvas",{width:Ae,height:Me}),C=Re.getContext("2d");if(C.fillStyle="#fff",C.fillRect(0,0,Ae,Me),U){let b=U.videoWidth||U.naturalWidth,q=U.videoHeight||U.naturalHeight,he=Math.max(Ae/b,Me/q);C.drawImage(U,(Ae-b*he)/2,(Me-q*he)/2,b*he,q*he)}pe?.model&&(Ve(0),C.drawImage(X,0,0)),Re.toBlob(b=>{let q=t("a",{href:URL.createObjectURL(b),download:`jaynics-${je.id}.jpg`});q.click(),setTimeout(()=>URL.revokeObjectURL(q.href),4e3),i.toast(n("ro.saved"))},"image/jpeg",.92)},e("#roX").onclick=()=>te.close(),te.addEventListener("close",()=>{Pe++,Te(),cancelAnimationFrame(Ge),pe?.drop(),at.clear()}),{sample:ne,room:Ie,chat:B,get roomOpen(){return te.open},get place(){return we},plan:z=>{let U=u(z);return Is[U]&&{n:f(Is[U].min),w:g(U,Is[U].min).reduce((Ae,Me)=>Ae+Me)}},text(){v(),M(),x(),B()}}}var ke=i=>document.querySelector(i),zn=i=>[...document.querySelectorAll(i)],An=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Fe=(i,e={},...t)=>{let n=document.createElement(i);for(let[s,r]of Object.entries(e))s in n&&s!=="list"?n[s]=r:n.setAttribute(s,r);return n.append(...t),n},ad=!!window.__IMG,zi=(i,e)=>window.__IMG?.[`${i}-${e}`]||`img/${i}-${e}.webp`,ym=(i,e)=>ad?zi(i,e):`img/hd/${i}-${e}.webp`,ms=i=>i.g||[...Array(i.n).keys()],wo=(i,e,t)=>({...ad?{}:{srcset:`${zi(i,e)} 620w, ${ym(i,e)} 1240w`,sizes:t},src:zi(i,e),alt:"",loading:"lazy",width:620,height:620}),Gi=matchMedia("(prefers-reduced-motion: reduce)").matches,id={tv:["vidaa","android","led"],wear:["watch","band"]},vm=(i,e)=>e==="all"||i.cat===e||id[e]?.includes(i.cat),cr=i=>Ln.filter(e=>vm(e,i)).length,am={"hero.browse":cr("all"),"sizes.p":cr("tv"),"sizes.a":cr("tv"),"range.0.a":cr("tablet"),"range.1.a":cr("wear"),"range.2.a":cr("speaker"),"range.3.a":cr("home")},od={92:{ink:"l",air:"ember"},108:{ink:"d"},94:{ink:"l",air:"glow"},132:{ink:"l"},93:{ink:"d",air:"dust"},84:{ink:"l",air:"ember"},98:{ink:"d",air:"snow"},133:{ink:"l",air:"dust"},89:{ink:"d"},83:{ink:"l"},104:{ink:"d"},85:{ink:"l",air:"dust"}},WS=[92,108,94,132,93,84,98,133,89,83,104,85],ld=(i,e)=>window.__IMG?.[`scene/${i}-${e}`]||`img/scene/${i}-${e}.webp`,iu={get(i){try{return JSON.parse(localStorage["jaynics."+i]||"null")}catch{return null}},set(i,e){try{localStorage["jaynics."+i]=JSON.stringify(e)}catch{}},list(i){let e=(this.get(i)||[]).filter(n=>Ln.some(s=>s.id===n)),t=()=>this.set(i,e);return{get:()=>e,has:n=>e.includes(n),add(n){e=[n,...e.filter(s=>s!==n)].slice(0,12),t()},flip(n){return e=e.includes(n)?e.filter(s=>s!==n):[...e,n],t(),e.includes(n)},clear(){e=[],t()}}}},ia=iu.list("fav"),ps=iu.list("cmp"),om={fav:ia,cmp:ps},hi="en",St=(i,e={})=>{let t=jr[hi][i]??jr.en[i]??i;i in am&&(t=t.replace("{n}",am[i]));for(let[n,s]of Object.entries(e))t=t.replace(`{${n}}`,s);return t};zn("[data-steps]").forEach(i=>{let e=i.dataset.steps;for(let t=0;t<+i.dataset.n;t++)i.append(Fe("li",{},Fe("button",{type:"button"},Fe("i",{"aria-hidden":"true"}),Fe("span",{"data-t":`${e}.${t}.h`})),Fe("div",{},Fe("p",{"data-t":`${e}.${t}.p`}))))});["tablet","wear","speaker","home"].forEach((i,e)=>ke("#rangeStack").append(Fe("div",{},Fe("h2",{"data-t":`range.${e}.h`}),Fe("p",{"data-t":`range.${e}.p`}),Fe("a",{className:"link",href:"#catalogue","data-cat":i,"data-t":`range.${e}.a`}))));function Sm(i){hi=i,document.documentElement.lang=i==="zh"?"zh-Hant":i,document.title=St("title"),ke("meta[name=description]").content=St("desc"),zn("[data-t]").forEach(e=>{e.textContent=St(e.dataset.t)}),zn("[data-ph]").forEach(e=>{e.placeholder=St(e.dataset.ph)}),zn("[data-lang]").forEach(e=>e.setAttribute("aria-pressed",e.dataset.lang===i)),ke("#shX").setAttribute("aria-label",St("close")),ke("#status").textContent="",zn("[data-a]").forEach(e=>{e.setAttribute("aria-label",St(e.dataset.a)),e.title=St(e.dataset.a)}),zn("[data-al]").forEach(e=>e.setAttribute("aria-label",St(e.dataset.al))),YS(),jS(),ra(),di(),fd(),Ro(),rd=0,Pm(),bi.last=-1,Co?.text(),Wi?.build(),au?.text(),lu()}zn("[data-lang]").forEach(i=>i.onclick=()=>{try{localStorage.jaynicsLang=i.dataset.lang}catch{}Sm(i.dataset.lang)});var qS=["all","tv","vidaa","android","led","tablet","watch","band","speaker","home"],ur=new Set,Mi="all",su="",sa=!1,ta="",Ao=0,ei=i=>i.cat==="led"||i.size?i.name:`${i.desc}`,_m=i=>i.size?i.desc:i.name;function ra(){ke("#chips").replaceChildren(...[...qS,...Mi==="wear"?["wear"]:[],"saved"].map(e=>{let t=Fe("button",{type:"button",textContent:St("cat."+e),"aria-pressed":e===Mi});return e==="saved"&&(t.classList.add("sv"),t.prepend(To("heart")),ia.get().length&&t.append(Fe("b",{textContent:ia.get().length}))),t.onclick=()=>{Mi=e,sa=!1,ta="",ra(),di()},t}));let i=["tv","vidaa","android","led"].includes(Mi);ke("#res").hidden=!i,i&&ke("#res").replaceChildren(...["","HD","FHD","UHD"].map(e=>{let t=Fe("button",{type:"button",textContent:e?Bm[e]:St("cat.all"),"aria-pressed":e===ta});return t.onclick=()=>{ta=e,sa=!1,ra(),di()},t}))}var To=i=>{let e=document.createElementNS("http://www.w3.org/2000/svg","svg"),t=document.createElementNS("http://www.w3.org/2000/svg","use");return e.setAttribute("class","i"),e.setAttribute("aria-hidden","true"),t.setAttribute("href","#i-"+i),e.append(t),e},XS=i=>i.size?i.name.match(/(UHD|FHD|HD)/)?.[1]:"";function YS(){ke("#sort").replaceChildren(...[0,1,2,3].map(i=>Fe("option",{value:i,textContent:St("sort."+i),selected:i===Ao})))}ke("#sort").onchange=i=>{Ao=+i.target.value,di()};function ZS(){let i=su.toLowerCase().replace(/["”″]|inch|zoll|吋/g,"").trim().split(/\s+/).filter(Boolean),e=Ln.filter(n=>{if((Mi==="saved"?!ia.has(n.id):!vm(n,Mi))||ta&&XS(n)!==ta)return!1;let s=`${n.name} ${n.desc} ${St("cat."+n.cat)} ${jr.en["cat."+n.cat]}`.toLowerCase();return i.every(r=>/^\d+([.,]\d+)?$/.test(r)&&n.size?String(n.size).startsWith(r.replace(",","."))||r.length>2&&s.includes(r):s.includes(r))}),t=n=>n.size||(n.cat==="tablet"?parseFloat(n.desc)||10:0);return Ao===3?e.sort((n,s)=>ei(n).localeCompare(ei(s),"en",{numeric:!0})):Ao?e.sort((n,s)=>(t(n)-t(s))*(Ao===1?1:-1)||0):e}function cd(i,e="add"){let t=Fe("button",{type:"button",className:e}),n=()=>{let s=ur.has(i.id);t.textContent=St(s?"cat.added":"cat.add"),t.setAttribute("aria-pressed",s)};return n(),t.setAttribute("aria-describedby","p"+i.id),t.onclick=()=>{ur.has(i.id)?ur.delete(i.id):ur.add(i.id),n(),fd()},t}function ud(i,e,t){let n=()=>{let s=om[e].has(t);i.setAttribute("aria-pressed",s);let r=St(e==="fav"?s?"pp.saved":"pp.save":s?"pp.cmpd":"pp.cmp");i.setAttribute("aria-label",r),i.title=r};return n(),i.onclick=()=>{e==="cmp"&&!ps.has(t)&&ps.get().length>=4&&ps.flip(ps.get()[0]),om[e].flip(t),n(),i.classList.remove("pop"),i.offsetWidth,i.classList.add("pop"),e==="fav"?(ra(),Mi==="saved"&&di()):Ro()},i}var lm=(i,e,t)=>{let n=Fe("button",{type:"button",className:"ico "+t},To(e==="fav"?"heart":"cmp"));return n.setAttribute("aria-describedby","p"+i.id),ud(n,e,i.id)},JS=i=>[...od[i.id]?[{get s(){return ld(i.id,"q")},full:1}]:[],...ms(i).slice(1,6).map(e=>({get s(){return zi(i.id,e)}})),...i.r?[{get s(){return zi(i.id,"r")}}]:[]];function ru(i,e,t){let n=JS(t);if(!n.length)return;let s=-1,r=null,a=n.length>1?Fe("span",{className:"bars","aria-hidden":"true"},...n.map(()=>Fe("i"))):null,o=l=>{if(r||(r=n.map(d=>Fe("img",{alt:"",className:"alt"+(d.full?" full":"")})),e.append(...r,...a?[a]:[])),l===s)return;s=l;let c=r[l];c&&!c.src&&(c.src=n[l].s),e.classList.toggle("live",l>=0);let u=()=>r.forEach((d,h)=>d.classList.toggle("on",h===s));c&&!c.complete?c.decode().then(u,u):u(),a&&[...a.children].forEach((d,h)=>d.classList.toggle("on",h===l))};i.addEventListener("pointerenter",l=>{l.pointerType==="mouse"&&o(0)}),i.addEventListener("pointerleave",l=>{l.pointerType==="mouse"&&o(-1)}),i.addEventListener("pointermove",l=>{if(l.pointerType!=="mouse"||s<0)return;let c=e.getBoundingClientRect();l.clientY<c.bottom&&o(An(Math.floor((l.clientX-c.left)/c.width*n.length),0,n.length-1))}),i.addEventListener("focusin",()=>{i.matches(":focus-visible")&&o(0)}),i.addEventListener("focusout",()=>o(-1)),e._show=o,Mm?.observe(e)}var Mm=matchMedia("(hover:none)").matches&&!Gi?new IntersectionObserver(i=>i.forEach(e=>{clearTimeout(e.target._t),e.isIntersecting?e.target._t=setTimeout(()=>e.target._show(0),260):e.target._show(-1)}),{rootMargin:"-46% 0px -46% 0px"}):null;function di(){Mm?.disconnect();let i=ZS(),e=sa||i.length<=24?i:i.slice(0,20);ke("#grid").replaceChildren(...e.map(t=>{let n=Fe("span",{className:t.g?"lit":"lit sign"},Fe("img",wo(t.id,ms(t)[0],"(max-width:560px) 46vw, (max-width:1080px) 31vw, 340px"))),s=Fe("button",{type:"button",className:"tile"},n,Fe("strong",{textContent:ei(t),id:"p"+t.id}));return s.onclick=()=>aa(t),ru(s,n,t),Fe("li",{},s,lm(t,"fav","heart"),Fe("p",{textContent:_m(t)}),Fe("div",{className:"acts"},cd(t),lm(t,"cmp","cm")))})),ke("#count").textContent=i.length===1?St("cat.count1"):St("cat.count",{n:i.length}),ke("#none").hidden=i.length>0,ke("#none span").textContent=Mi==="saved"&&!ia.get().length?St("cat.nosaved"):St("cat.none",{q:su||St("cat."+Mi)}),ke("#none a").hidden=Mi==="saved"&&!ia.get().length,ke("#more").hidden=e.length===i.length,ke("#more").textContent=St("cat.more",{n:i.length}),bm()}function bm(){let i=iu.list("seen").get().map(t=>Ln.find(n=>n.id===t)).slice(0,8),e=ke("#seen");e.hidden=i.length<2,e.hidden||e.replaceChildren(Fe("h3",{textContent:St("pp.seen")}),Fe("ul",{className:"strip small"},...i.map(t=>{let n=Fe("span",{className:"lit"},Fe("img",wo(t.id,ms(t)[0],"180px"))),s=Fe("button",{type:"button",className:"tile"},n,Fe("strong",{textContent:ei(t)}));return ru(s,n,t),s.onclick=()=>aa(t),Fe("li",{},s)})))}ke("#q").oninput=i=>{su=i.target.value,sa=!1,di()};ke("#more").onclick=()=>{sa=!0,di()};document.addEventListener("click",i=>{let e=i.target.closest("[data-cat]");e&&(Mi=e.dataset.cat,ta="",su=ke("#q").value="",sa=!1,ra(),di())});var $S=i=>i.secs.flatMap(([e,t])=>{let n=t.filter(Array.isArray),s=t.filter(a=>!Array.isArray(a)),r=[Fe("h4",{textContent:Qr(e,hi)})];return s.length&&r.push(Fe("ul",{},...s.map(a=>Fe("li",{textContent:a})))),n.length&&r.push(Fe("table",{},Fe("tbody",{},...n.map(([a,o])=>Fe("tr",{},Fe("th",{scope:"row",textContent:Qr(a,hi)}),Fe("td",{textContent:o})))))),r}),eu=i=>Object.keys(id).find(e=>id[e].includes(i.cat))||i.cat,cm=0;function Am(i){let e=ke("#toast");e?.remove(),e=Fe("div",{id:"toast",role:"status",textContent:i}),(zn("dialog[open]").pop()||document.body).append(e),clearTimeout(cm),cm=setTimeout(()=>e.remove(),2600)}var Wi=null,au=null,Co=null,aa=i=>Wi.open(i);function Ro(i){let e=ke("#dock");i&&i.append(e);let t=ps.get();if(e.hidden=!t.length,document.documentElement.classList.toggle("docked",!!t.length),!t.length)return;let n=Fe("button",{type:"button",className:"btn small",textContent:St(t.length>1?"cmp.go":"cmp.one",{n:t.length}),disabled:t.length<2}),s=Fe("button",{type:"button",className:"ico","aria-label":St("cmp.clear"),title:St("cmp.clear")},To("x"));n.onclick=KS,s.onclick=()=>{ps.clear(),Ro(),Em()},e.replaceChildren(Fe("div",{className:"mini"},...t.map(r=>{let a=Ln.find(o=>o.id===r);return Fe("img",{src:zi(r,ms(a)[0]),alt:ei(a),title:ei(a)})})),n,s)}function Em(){di(),Wi?.isOpen&&ud(ke("#ppCmp"),"cmp",Wi.p.id)}var Fs=ke("#cmp");function KS(){hd(),Fs.open||Fs.showModal()}function hd(){let i=ps.get().map(o=>Ln.find(l=>l.id===o));if(!i.length)return Fs.close();let e=ke("#cmpDiff").checked,t=[],n=new Map,s=(o,l,c)=>{n.has(o)||(n.set(o,{}),t.push(o));let u=n.get(o);u[l.id]=u[l.id]?u[l.id]+", "+c:c},r=i.every(o=>eu(o)===eu(i[0]));for(let o of i)for(let[l,c]of o.secs)if(l!=="Accessories")for(let u of c)Array.isArray(u)&&s(Qr(l==="Atv system"||l==="Dtv system"?l:u[0],hi)+(l==="Atv system"||l==="Dtv system"?`, ${Qr(u[0],hi)}`:""),o,u[1]);if(r){for(let o of i)for(let[l,c]of o.secs)if(/^Feature/.test(l))for(let u of c)!Array.isArray(u)&&u.length<60&&s(u,o,"\u2713")}let a=t.filter(o=>{let l=n.get(o);return i.filter(u=>l[u.id]).length<(i.length>2?2:1)&&!Object.values(l).includes("\u2713")?!1:!e||new Set(i.map(u=>l[u.id]||"")).size>1});ke("#cmpT").style.setProperty("--k",i.length),ke("#cmpT").replaceChildren(Fe("table",{},Fe("thead",{},Fe("tr",{},Fe("td"),...i.map(o=>{let l=Fe("button",{type:"button",className:"ico","aria-label":St("q.remove",{x:ei(o)})},To("x")),c=Fe("button",{type:"button",className:"tile"},Fe("span",{className:"lit"},Fe("img",{src:zi(o.id,ms(o)[0]),alt:""})),Fe("strong",{textContent:ei(o)}));l.onclick=()=>{ps.flip(o.id),hd(),Ro(),Em()},c.onclick=()=>{Fs.close(),aa(o)};let u=cd(o);return u.addEventListener("click",di),Fe("th",{scope:"col"},l,c,u)}))),Fe("tbody",{},...a.map(o=>{let l=n.get(o),c=new Set(i.map(u=>l[u.id]||"")).size>1;return Fe("tr",{className:c?"diff":""},Fe("th",{scope:"row",textContent:o}),...i.map(u=>{let d=l[u.id];return Fe("td",{textContent:d||"\u2013",...d==="\u2713"?{"aria-label":St("cmp.yes"),className:"yes"}:d?{}:{className:"nil"}})}))}))))}ke("#cmpDiff").onchange=hd;ke("#cmpX").onclick=()=>Fs.close();Fs.onclick=i=>{i.target===Fs&&Fs.close()};var ed=new Set([0]);function jS(){ke("#faqs").replaceChildren(...[0,1,2,3,4,5].map(i=>{let e=Fe("details",{open:ed.has(i)},Fe("summary",{textContent:St(`faq.${i}.q`)}),Fe("p",{textContent:St(`faq.${i}.a`)}));return e.ontoggle=()=>{e.open?ed.add(i):ed.delete(i)},e}))}var wm=ke("#helpB"),tu=ke("#helpCard"),dd=i=>{tu.hidden=!i,wm.setAttribute("aria-expanded",i)};wm.onclick=()=>{dd(tu.hidden),tu.hidden||(Co.chat(),matchMedia("(hover:hover)").matches&&ke("#chIn").focus())};document.addEventListener("click",i=>{!tu.hidden&&i.target.isConnected&&(!i.target.closest("#help")||i.target.closest("#helpCard a"))&&dd(!1)});ke("#toTop").onclick=()=>scrollTo({top:0,behavior:"instant"});var um=["#show","#company","#catalogue","#plan","#papers","#reviews","#faq","#quote"];{let i=new IntersectionObserver(e=>{e.forEach(t=>{t.target._in=t.isIntersecting}),ke("#help").classList.toggle("on",um.some(t=>ke(t)._in))},{rootMargin:"-40% 0px 0px 0px"});for(let e of um)i.observe(ke(e))}var Po=ke("#form");function fd(){let i=Ln.filter(e=>ur.has(e.id));ke("#noitems").hidden=i.length>0,ke("#qcount").hidden=!i.length,ke("#qcount").textContent=i.length,ke("#items").replaceChildren(...i.map(e=>{let t=Fe("button",{type:"button","aria-label":St("q.remove",{x:ei(e)})},ei(e),Fe("span",{"aria-hidden":"true",textContent:"\xD7"}));return t.onclick=()=>{ur.delete(e.id),fd(),di()},Fe("li",{},t)}))}function Tm(){let i=new FormData(Po),e=s=>(i.get(s)||"").trim(),t=Ln.filter(s=>ur.has(s.id)),n=[];return n.push("Hello Jaynics team,","","I would like a quote.","",`Name: ${e("name")}`),e("company")&&n.push(`Brand or company: ${e("company")}`),n.push(`Email: ${e("email")}`),e("country")&&n.push(`Country: ${e("country")}`),e("qty")&&n.push(`Quantity: ${e("qty")}`),t.length&&n.push("","Products:",...t.map(s=>`- ${s.name}${s.size?"":` (${s.desc})`}`)),i.getAll("c").length&&n.push("",`With our brand on: ${i.getAll("c").join(", ")}`),e("msg")&&n.push("",e("msg")),{subject:`Quote request${e("company")?" from "+e("company"):""}`,body:n.join(`
`)}}function Cm(){let i=null;for(let e of["name","email"]){let t=Po.elements[e],n=!t.value.trim()||!t.checkValidity();t.setAttribute("aria-invalid",n),n&&!i&&(i=t)}return i&&(ke("#status").textContent=St("q.err"),i.focus()),!i}Po.onsubmit=i=>{if(i.preventDefault(),!Cm())return;let e=Tm();location.href=`mailto:sales@jaynics.com?subject=${encodeURIComponent(e.subject)}&body=${encodeURIComponent(e.body)}`,ke("#status").textContent=St("q.sent")};ke("#copy").onclick=async()=>{if(!Cm())return;let i=Tm(),e=`${i.subject}

${i.body}`;try{await navigator.clipboard.writeText(e),ke("#status").textContent=St("q.copied")}catch{let t=Fe("textarea",{value:e});document.body.append(t),t.select();let n=document.execCommand("copy");t.remove(),ke("#status").textContent=St(n?"q.copied":"q.nocopy")}};Po.addEventListener("input",i=>{i.target.getAttribute("aria-invalid")==="true"&&i.target.checkValidity()&&(i.target.removeAttribute("aria-invalid"),ke("#status").textContent="")});{let i=["cat.led","cat.android","cat.vidaa","cat.tablet","logo","cat.watch","cat.band","cat.speaker","proc.1.h","logo"],e=()=>Fe("div",{},...[...i,...i].map(t=>t==="logo"?ke(".logo svg").cloneNode(!0):Fe("span",{"data-t":t})));ke("#tick").append(e(),e())}var hm=ke("#tick"),dm=-1;function QS(){let i=An(scrollY/(innerHeight*.2));if(i===dm)return;dm=i,hm.style.visibility=i<1?"":"hidden";let e=innerWidth;for(let t of hm.querySelectorAll("span,svg")){let n=An(t.getBoundingClientRect().left/e),s=An(i*2-n);t.style.transform=s?`translateY(${(s*s*74).toFixed(1)}px) rotate(${(s*9).toFixed(1)}deg)`:"",t.style.opacity=1-s}}var ou=[["tv",108],["tablet",133],["wear",93],["speaker",104],["home",98]],fs=ke("#slides"),Rm=ke("#deck"),bo=ke("#tabs"),sd=ke("#hold"),Ls=ou.length;Rm.append(...ou.map(([i,e],t)=>{let n=Ln.find(r=>r.id===e),s=Fe("button",{type:"button",className:"btn","data-t":"cat.open"});return s.onclick=()=>aa(n),Fe("li",{className:"s-"+i},Fe("div",{className:"say"},Fe("h2",{"data-t":"show."+t}),Fe("div",{className:"row"},s,Fe("a",{className:"btn ghost",href:"#catalogue","data-cat":i,"data-t":i==="tv"?"sizes.a":`range.${t-1}.a`}))),Fe("div",{className:"pic"},Fe("img",wo(e,ms(n)[0],"(max-width:900px) 80vw, 52vw"))))}));ke("#track").append(...[...ou,0].map(()=>Fe("i")));fs.style.setProperty("--n",Ls+1);bo.append(...ou.map(([i],e)=>{let t=Fe("button",{type:"button"},Fe("span",{"data-t":"cat."+i}),Fe("i"));return t.onclick=()=>{bi.k=0,bi.go(e)},t}));var bi={k:0,at:0,paused:Gi,over:!1,seen:!1,quiet:0,last:-1,go(i){fs.scrollTo({left:i*fs.clientWidth,behavior:Gi?"auto":"smooth"})},step(i){if(!this.seen)return;let e=fs.scrollLeft/(fs.clientWidth||1),t=Math.abs(e-this.last)<.001;if(this.quiet=t?this.quiet+i:0,this.quiet>.12&&e>Ls-.02){fs.style.scrollSnapType="none",fs.scrollLeft=0,fs.style.scrollSnapType="",this.last=0;return}let n=Math.round(e)%Ls;if(n!==this.at){this.at=n,this.k=0;let s=bo.children[n];bo.scrollTo({left:s.offsetLeft-(bo.clientWidth-s.offsetWidth)/2,behavior:"smooth"})}[...bo.children].forEach((s,r)=>{s.toggleAttribute("aria-current",r===n),s.lastChild.style.transform=`scaleX(${r===n?this.paused?1:this.k:0})`}),t||[...Rm.children].forEach((s,r)=>{let a=((r-e)%Ls+Ls)%Ls;a>Ls/2&&(a-=Ls);let o=Math.abs(a);s.style.setProperty("--p",An(a,-1,1).toFixed(3)),s.style.setProperty("--q",An(1-o*2.1).toFixed(3)),s.style.setProperty("--r",An(1.25-o*2).toFixed(3)),s.style.visibility=o<.8?"":"hidden",s.inert=r!==n}),this.last=e,!this.paused&&!this.over&&this.quiet>.1&&(this.k+=i/5.2)>=1&&(this.k=0,this.go(this.at+1))}},Pm=()=>{sd.setAttribute("aria-label",St(bi.paused?"show.play":"show.pause")),sd.classList.toggle("off",bi.paused),ke("#show").setAttribute("aria-label",St("show.label"))};sd.onclick=()=>{bi.paused=!bi.paused,Pm()};for(let[i,e]of[["pointerenter",!0],["pointerleave",!1],["focusin",!0],["focusout",!1]])fs.addEventListener(i,t=>{t.pointerType!=="touch"&&(bi.over=e)});new IntersectionObserver(([i])=>{bi.seen=i.isIntersecting},{rootMargin:"80px"}).observe(ke("#show"));var hr=ke("#drift"),Dm=3,Im=[...hr.children].map((i,e)=>{let t=[[108,92,100,110,103,88,86,73,83],[90,104,97,111,84,81,94,85,101]][e];for(let n=0;n<Dm;n++)i.append(...t.map(s=>{let r=Ln.find(o=>o.id===s),a=Fe("button",{type:"button","aria-label":r.name,tabIndex:n?-1:0},Fe("img",wo(s,ms(r)[0],"(max-width:800px) 160px, 300px")));return a.onclick=()=>aa(r),ru(a,a,r),Fe("li",n?{"aria-hidden":"true"}:{},a)}));return{ul:i,x:0}});Gi&&(hr.style.overflowX="auto");var Do=!1,fm=scrollY,td=0;hr.addEventListener("pointerover",i=>{i.pointerType==="mouse"&&(Do=!!i.target.closest("button"))});hr.addEventListener("pointerleave",()=>{Do=!1});hr.addEventListener("focusin",i=>{if(!i.target.matches(":focus-visible"))return;Do=!0;let e=Im.find(t=>t.ul.contains(i.target));e&&(e.x=i.target.parentNode.offsetLeft-innerWidth*.2)});hr.addEventListener("focusout",()=>{Do=!1});function e_(i){let e=scrollY-fm;if(fm=scrollY,Gi)return;let t=hr.getBoundingClientRect();t.bottom<-100||t.top>innerHeight+100||(td+=(An(e,-60,60)*14-td)*(1-Math.exp(-i*6)),Im.forEach((n,s)=>{let r=n.ul.scrollWidth/Dm;n.x+=(s?-1:1)*((Do?0:42)+Math.abs(td))*i,n.x=(n.x%r+r)%r,n.ul.style.transform=`translate3d(${(-n.x).toFixed(1)}px,0,0)`}))}var pm=0;(function i(e){requestAnimationFrame(i);let t=Math.min(((e||0)-pm)/1e3,.05);pm=e||0,t>0&&!Wi?.isOpen&&(QS(),e_(t),bi.step(t),au?.step(t))})();var Lm=()=>{let i={hour:"2-digit",minute:"2-digit",hour12:!1},e=new Date;ke("#tYou").textContent=e.toLocaleTimeString("en-GB",i),ke("#tWe").textContent=e.toLocaleTimeString("en-GB",{...i,timeZone:"Asia/Taipei"})};Lm();setInterval(Lm,1e4);ke("#yr").textContent=new Date().getFullYear();var nu=ke(".menu"),pd=i=>{ke("#top").classList.toggle("open",i),nu.setAttribute("aria-expanded",i),nu.textContent=St(i?"close":"menu")};nu.onclick=()=>pd(nu.getAttribute("aria-expanded")!=="true");ke("#nav").onclick=i=>{i.target.closest("a")&&pd(!1)};addEventListener("keydown",i=>{i.key==="Escape"&&pd(!1)});var t_=["hero","parts","sizes","range","process"].map(i=>ke("#"+i)),Eo=[],Fm=1;function n_(i){let e=i.querySelector(".copy"),t=e.querySelector(".steps"),n=e.offsetTop;if(t){let r=[...t.children],a=r.reduce((o,l)=>o+l.querySelector("button").offsetHeight,0)+Math.max(...r.map(o=>o.querySelector("p").scrollHeight));n-=Math.max(0,Math.max(a,parseFloat(getComputedStyle(t).minHeight)||0)-t.offsetHeight)}let s=e.offsetLeft+e.offsetWidth;return i.style.setProperty("--ct",n+"px"),i.style.setProperty("--cr",s+"px"),[n,s]}function lu(){Fm=innerHeight;let i=zn(".scene .pin").map(n_);Qn?.fit(i),Eo=t_.map(e=>{let t=e.offsetTop;return[t,Math.max(t+1,t+e.offsetHeight-ke(".pin").offsetHeight)]})}function Nm(i){for(let e=0;e<Eo.length;e++){let[t,n]=Eo[e],s=Eo[e+1]?.[0]??n+Fm;if(i<t)return 0;if(i<=n)return 2*e+(i-t)/(n-t);if(i<s)return 2*e+1+(i-n)/(s-n)}return 10}var Um=(i,e)=>{let[t,n]=Eo[i];scrollTo({top:t+(n-t)*e})};zn("#parts .steps button").forEach((i,e)=>i.onclick=()=>Um(1,.13+(e+.55)*.125));zn("#process .steps button").forEach((i,e)=>i.onclick=()=>Um(4,(e+.5)/6));var i_=zn("#parts .steps li"),s_=zn("#process .steps li"),r_=[...ke("#rangeStack").children],mm={},rd=0,nd=(i,e,t)=>{mm[i]!==t&&(mm[i]=t,e.forEach((n,s)=>{n.classList.toggle("on",s===t);let r=n.querySelector("button");r&&(s===t?r.setAttribute("aria-current","step"):r.removeAttribute("aria-current"))}))},Bm={HD:"HD",FHD:"Full HD",UHD:"4K UHD"},a_=zn(".scene .pin");function o_(i,e){if(a_.forEach((t,n)=>t.style.setProperty("--out",An(1-(i-2*n-1)/.13).toFixed(3))),nd("parts",i_,i<2.13?-1:An(Math.floor(e.seg),0,5)),nd("range",r_,i<5.7?-1:An(Math.floor(An(i-6)*4+.02),0,3)),nd("proc",s_,i<7.9?-1:An(Math.floor(An(i-8)*6+.02),0,5)),ke(".hint").classList.toggle("off",i>.3),i>3&&i<6){let t=rr.reduce((s,r)=>Math.abs(r-e.sz)<Math.abs(s-e.sz)?r:s),n=ke("#inch");if(n.style.setProperty("--k",An((e.sz-18.5)/63.5).toFixed(3)),t!==rd){rd=t,n.textContent=(hi==="de"?String(t).replace(".",","):t)+'"';let s=Ln.filter(o=>o.size===t),r=[...new Set(s.map(o=>Bm[o.name.match(/(UHD|FHD|HD)/)[1]]))].sort(),a=["led","android","vidaa"].filter(o=>s.some(l=>l.cat===o)).map(o=>l_(o));ke("#as").textContent=`${r.join(hi==="zh"?"\u3001":", ")}. ${St("sizes.as")} ${a.join(hi==="zh"?"\u3001":", ")}${hi==="zh"?"\u3002":"."}`.replace(/\. (?=可選)/,"\uFF0C")}}}var l_=i=>St("cat."+i),Qn=null,Om=ke("#stage");try{if(location.search.includes("no3d"))throw 0;Qn=Np(Om,{reduced:Gi})}catch{document.documentElement.classList.add("no3d");for(let[e,t]of[["hero","82-m"],["range","133-m"],["process","104-0"]])ke(`#${e} .pin`).append(Fe("span",{className:"lit still"},Fe("img",{src:zi(...t.split("-")),alt:""})))}var km=i=>{Qn?.setBrand(i),Po.elements.company.value=i};ke("#brand").oninput=i=>{let e=i.target.value.trim();km(e),Wi.brand(e)};ke("#brand").onkeydown=i=>{i.key==="Enter"&&i.target.blur()};var Vn=null,gm=0,Qc=0,ui={n:0,sum:0,before:0,settled:!1};function c_(i,e){if(ui.settled||!e||i>.25||(++ui.n>6&&(ui.sum+=i),ui.n<46))return;let t=ui.sum/40;ui.n=ui.sum=0,ui.before&&t>ui.before*.88?(Qn.level--,ui.settled=!0):t>.024&&Qn.level<2?(ui.before=t,Qn.level++):ui.settled=Qn.level>0}function Hm(i){requestAnimationFrame(Hm);let e=(i-gm)/1e3;if(gm=i,Wi?.isOpen)return;let t=Math.min(e,.05),n=Nm(scrollY);if(n>=9.98&&Vn>9.95){Vn=n;return}Vn=Vn===null||Gi||Math.abs(n-Vn)>1.6?n:Vn+(n-Vn)*(1-Math.exp(-t*7)),Math.abs(n-Vn)<1e-4&&(Vn=n),Qc=Math.abs(n-Vn)>2e-4?0:Qc+e,Qn.motion(Qc<.15),c_(e,Qc===0),o_(Vn,Qn.frame(Vn,t)),Om.style.opacity=1-An((Vn-9.1)/.7)}addEventListener("resize",lu);Co=rm({$:ke,el:Fe,t:St,DATA:Ln,label:ei,shots:ms,src:zi,icon:To,reduced:Gi,toast:Am,group:eu,lang:()=>hi,help:i=>dd(i)});ad&&(ke("#pdf").href="https://btsai19.github.io/jaynics-site-test/site/jaynics-catalogue.pdf",ke("#pdf").target="_blank");Wi=nm({more:Co,$:ke,el:Fe,t:St,spec:Qr,DATA:Ln,src:zi,large:ym,shots:ms,photo:wo,label:ei,sub:_m,addBtn:cd,SCENE:od,sceneUrl:ld,reduced:Gi,lively:ru,store:iu,toast:Am,table:$S,mark:ud,lang:()=>hi,group:eu,dock:Ro,seen:bm,refresh:()=>{di(),ra()},brand:i=>{ke("#brand").value=i,km(i)}});au=im({$:ke,el:Fe,t:St,DATA:Ln,SCENE:od,ORDER:WS,sceneUrl:ld,label:ei,reduced:Gi,open:aa});var na="en";try{na=localStorage.jaynicsLang||na}catch{}var xm=new URLSearchParams(location.search).get("lang");jr[xm]?na=xm:jr[na]||(na="en");Sm(na);Wi.route();if(Qn){let i=document.fonts,e=()=>Qn.setBrand(ke("#brand").value.trim(),!1);Promise.race([Promise.all([i.load('700 40px "Hanken Grotesk"')]),new Promise(t=>setTimeout(t,1500))]).then(()=>{e(),lu(),setTimeout(()=>Qn.powerOn(),250),requestAnimationFrame(Hm)}),window.__jaynics={scene:Qn,timeline:Nm,set:t=>{Vn=t}}}(window.__jaynics??={}).page=Wi;window.__jaynics.world=au;window.__jaynics.more=Co;window.__jaynics.show=bi;addEventListener("load",lu);})();
