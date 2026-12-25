(()=>{var lh=0,_c=1,ch=2;var Jr=1,uh=2,Xs=3,Oi=0,an=1,dn=2,Qi=0,qs=1,ji=2,yc=3,Sc=4,hh=5;var es=100,dh=101,fh=102,ph=103,mh=104,gh=200,xh=201,_h=202,yh=203,vc=204,Mc=205,Sh=206,vh=207,Mh=208,bh=209,Ah=210,Th=211,Eh=212,wh=213,Ch=214,Ka=0,Qa=1,ja=2,Ps=3,eo=4,to=5,no=6,io=7,bc=0,Rh=1,Ph=2,ni=0,Ac=1,Tc=2,Ec=3,Zr=4,wc=5,Cc=6,Rc=7;var Pc=300,Mi=301,Vi=302,$r=303,Kr=304,Ds=1e3,Kn=1001,so=1002,Rt=1003,Io=1004;var Dc=1005;var nn=1006,Dh=1007;var ts=1008;var fn=1009,Ic=1010,Lc=1011,Ys=1012,Lo=1013,zn=1014,An=1015,Tn=1016,Fo=1017,No=1018,ns=1020,Fc=35902,Nc=35899,Uc=1021,Bc=1022,kn=1023,jn=1026,ii=1027,Uo=1028,Bo=1029,Hi=1030,Oo=1031;var Vo=1033,Qr=33776,jr=33777,ea=33778,ta=33779,Ho=35840,Go=35841,zo=35842,ko=35843,Wo=36196,Xo=37492,qo=37496,Yo=37488,Jo=37489,na=37490,Zo=37491,$o=37808,Ko=37809,Qo=37810,jo=37811,el=37812,tl=37813,nl=37814,il=37815,sl=37816,rl=37817,al=37818,ol=37819,ll=37820,cl=37821,ul=36492,hl=36494,dl=36495,fl=36283,pl=36284,ia=36285,ml=36286;var xr=2300,ro=2301,Za=2302,rc=2303,ac=2400,oc=2401,lc=2402;var Ih=3200;var gl=0,Lh=1,bi="",tn="srgb",_r="srgb-linear",yr="linear",xt="srgb";var $a=7680;var Fh=519,Nh=512,Uh=513,Bh=514,Oc=515,Oh=516,Vh=517,Vc=518,Hc=519,Hh=35044;var Gc="300 es",Cn=2e3,Is=2001;function uf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var hf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(hf.Float16Array=Float16Array);function df(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Sr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Gh(){let i=Sr("canvas");return i.style.display="block",i}var Tu={},Ls=null;function zc(...i){let e="THREE."+i.shift();Ls?Ls("log",e,...i):console.log(e,...i)}function zh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Xe(...i){i=zh(i);let e="THREE."+i.shift();if(Ls)Ls("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function We(...i){i=zh(i);let e="THREE."+i.shift();if(Ls)Ls("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Rn(...i){let e=i.join(" ");e in Tu||(Tu[e]=!0,Xe(...i))}function kh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Wh={[Ka]:Ka,[ja]:no,[eo]:eo,[Ps]:to,[Qa]:Qa,[no]:ja,[io]:io,[to]:Ps},ei=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},$t=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Eu=1234567,fr=Math.PI/180,Fs=180/Math.PI;function is(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($t[i&255]+$t[i>>8&255]+$t[i>>16&255]+$t[i>>24&255]+"-"+$t[e&255]+$t[e>>8&255]+"-"+$t[e>>16&15|64]+$t[e>>24&255]+"-"+$t[t&63|128]+$t[t>>8&255]+"-"+$t[t>>16&255]+$t[t>>24&255]+$t[n&255]+$t[n>>8&255]+$t[n>>16&255]+$t[n>>24&255]).toLowerCase()}function nt(i,e,t){return Math.max(e,Math.min(t,i))}function kc(i,e){return(i%e+e)%e}function ff(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function pf(i,e,t){return i!==e?(t-i)/(e-i):0}function pr(i,e,t){return(1-t)*i+t*e}function mf(i,e,t,n){return pr(i,e,1-Math.exp(-t*n))}function gf(i,e=1){return e-Math.abs(kc(i,e*2)-e)}function xf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function _f(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function yf(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Sf(i,e){return i+Math.random()*(e-i)}function vf(i){return i*(.5-Math.random())}function Mf(i){i!==void 0&&(Eu=i);let e=Eu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function bf(i){return i*fr}function Af(i){return i*Fs}function Tf(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Ef(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function sa(i){return Math.pow(2,Math.floor(Math.log2(i)))}function wf(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),d=r((e-n)/2),h=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*u,l*d,l*h,o*c);break;case"YZY":i.set(l*h,o*u,l*d,o*c);break;case"ZXZ":i.set(l*d,l*h,o*u,o*c);break;case"XZX":i.set(o*u,l*g,l*f,o*c);break;case"YXY":i.set(l*f,o*u,l*g,o*c);break;case"ZYZ":i.set(l*g,l*f,o*u,o*c);break;default:Xe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Wc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Xh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Wc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function qh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Wc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var xl={DEG2RAD:fr,RAD2DEG:Fs,generateUUID:is,clamp:nt,euclideanModulo:kc,mapLinear:ff,inverseLerp:pf,lerp:pr,damp:mf,pingpong:gf,smoothstep:xf,smootherstep:_f,randInt:yf,randFloat:Sf,randFloatSpread:vf,seededRandom:Mf,degToRad:bf,radToDeg:Af,isPowerOfTwo:Tf,ceilPowerOfTwo:Ef,floorPowerOfTwo:sa,setQuaternionFromProperEuler:wf,normalize:qh,denormalize:Xh},$c=class $c{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};$c.prototype.isVector2=!0;var de=$c,Pn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],h=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(d!==_||l!==h||c!==f||u!==g){let p=l*h+c*f+u*g+d*_;p<0&&(h=-h,f=-f,g=-g,_=-_,p=-p);let m=1-o;if(p<.9995){let v=Math.acos(p),C=Math.sin(v);m=Math.sin(m*v)/C,o=Math.sin(o*v)/C,l=l*m+h*o,c=c*m+f*o,u=u*m+g*o,d=d*m+_*o}else{l=l*m+h*o,c=c*m+f*o,u=u*m+g*o,d=d*m+_*o;let v=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=v,c*=v,u*=v,d*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[a],h=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+u*d+l*f-c*h,e[t+1]=l*g+u*h+c*d-o*f,e[t+2]=c*g+u*f+o*h-l*d,e[t+3]=u*g-o*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),d=o(r/2),h=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"YXZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"ZXY":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"ZYX":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"YZX":this._x=h*u*d+c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d-h*f*g;break;case"XZY":this._x=h*u*d-c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d+h*f*g;break;default:Xe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Kc=class Kc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*u,this.y=n+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Fl.copy(this).projectOnVector(e),this.sub(Fl)}reflect(e){return this.sub(Fl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Kc.prototype.isVector3=!0;var N=Kc,Fl=new N,wu=new Pn,Qc=class Qc{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],g=n[8],_=s[0],p=s[3],m=s[6],v=s[1],C=s[4],E=s[7],P=s[2],T=s[5],x=s[8];return r[0]=a*_+o*v+l*P,r[3]=a*p+o*C+l*T,r[6]=a*m+o*E+l*x,r[1]=c*_+u*v+d*P,r[4]=c*p+u*C+d*T,r[7]=c*m+u*E+d*x,r[2]=h*_+f*v+g*P,r[5]=h*p+f*C+g*T,r[8]=h*m+f*E+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*r,f=c*r-a*l,g=t*d+n*h+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=d*_,e[1]=(s*c-u*n)*_,e[2]=(o*n-s*a)*_,e[3]=h*_,e[4]=(u*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Rn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Nl.makeScale(e,t)),this}rotate(e){return Rn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Nl.makeRotation(-e)),this}translate(e,t){return Rn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Nl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Qc.prototype.isMatrix3=!0;var $e=Qc,Nl=new $e,Cu=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ru=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cf(){let i={enabled:!0,workingColorSpace:_r,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===xt&&(s.r=pi(s.r),s.g=pi(s.g),s.b=pi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===xt&&(s.r=Rs(s.r),s.g=Rs(s.g),s.b=Rs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===bi?yr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[_r]:{primaries:e,whitePoint:n,transfer:yr,toXYZ:Cu,fromXYZ:Ru,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:e,whitePoint:n,transfer:xt,toXYZ:Cu,fromXYZ:Ru,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),i}var lt=Cf();function pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Rs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ms,ao=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ms===void 0&&(ms=Sr("canvas")),ms.width=e.width,ms.height=e.height;let s=ms.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ms}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Sr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=pi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(pi(t[n]/255)*255):t[n]=pi(t[n]);return{data:t,width:e.width,height:e.height}}else return Xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Rf=0,Ns=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=is(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ul(s[a].image)):r.push(Ul(s[a]))}else r=Ul(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ul(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ao.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Xe("Texture: Unable to serialize Texture."),{})}var Pf=0,Bl=new N,sn=class i extends ei{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Kn,s=Kn,r=nn,a=ts,o=kn,l=fn,c=i.DEFAULT_ANISOTROPY,u=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pf++}),this.uuid=is(),this.name="",this.source=new Ns(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Bl).x}get height(){return this.source.getSize(Bl).y}get depth(){return this.source.getSize(Bl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Xe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Xe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Pc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ds:e.x=e.x-Math.floor(e.x);break;case Kn:e.x=e.x<0?0:1;break;case so:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ds:e.y=e.y-Math.floor(e.y);break;case Kn:e.y=e.y<0?0:1;break;case so:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=Pc;sn.DEFAULT_ANISOTROPY=1;var jc=class jc{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=nt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],g=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let C=(c+1)/2,E=(f+1)/2,P=(m+1)/2,T=(u+h)/4,x=(d+_)/4,b=(g+p)/4;return C>E&&C>P?C<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(C),s=T/n,r=x/n):E>P?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=T/s,r=b/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=x/r,s=b/r),this.set(n,s,r,t),this}let v=Math.sqrt((p-g)*(p-g)+(d-_)*(d-_)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(d-_)/v,this.z=(h-u)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};jc.prototype.isVector4=!0;var St=jc,oo=class extends ei{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new sn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:nn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ns(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},rn=class extends oo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},vr=class extends sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Rt,this.minFilter=Rt,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var lo=class extends sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Rt,this.minFilter=Rt,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Do=class Do{constructor(e,t,n,s,r,a,o,l,c,u,d,h,f,g,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,d,h,f,g,_,p)}set(e,t,n,s,r,a,o,l,c,u,d,h,f,g,_,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=d,m[14]=h,m[3]=f,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Do().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/gs.setFromMatrixColumn(e,0).length(),r=1/gs.setFromMatrixColumn(e,1).length(),a=1/gs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=a*u,f=a*d,g=o*u,_=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=h-_*c,t[9]=-o*l,t[2]=_-h*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,f=l*d,g=c*u,_=c*d;t[0]=h+_*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=f*o-g,t[6]=_+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,f=l*d,g=c*u,_=c*d;t[0]=h-_*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*u,t[9]=_-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,f=a*d,g=o*u,_=o*d;t[0]=l*u,t[4]=g*c-f,t[8]=h*c+_,t[1]=l*d,t[5]=_*c+h,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,f=a*c,g=o*l,_=o*c;t[0]=l*u,t[4]=_-h*d,t[8]=g*d+f,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*d+g,t[10]=h-_*d}else if(e.order==="XZY"){let h=a*l,f=a*c,g=o*l,_=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+_,t[5]=a*u,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*u,t[10]=_*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Df,e,If)}lookAt(e,t,n){let s=this.elements;return xn.subVectors(e,t),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),wi.crossVectors(n,xn),wi.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),wi.crossVectors(n,xn)),wi.normalize(),ya.crossVectors(xn,wi),s[0]=wi.x,s[4]=ya.x,s[8]=xn.x,s[1]=wi.y,s[5]=ya.y,s[9]=xn.y,s[2]=wi.z,s[6]=ya.z,s[10]=xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],g=n[2],_=n[6],p=n[10],m=n[14],v=n[3],C=n[7],E=n[11],P=n[15],T=s[0],x=s[4],b=s[8],L=s[12],R=s[1],B=s[5],O=s[9],U=s[13],V=s[2],W=s[6],K=s[10],X=s[14],$=s[3],H=s[7],ee=s[11],_e=s[15];return r[0]=a*T+o*R+l*V+c*$,r[4]=a*x+o*B+l*W+c*H,r[8]=a*b+o*O+l*K+c*ee,r[12]=a*L+o*U+l*X+c*_e,r[1]=u*T+d*R+h*V+f*$,r[5]=u*x+d*B+h*W+f*H,r[9]=u*b+d*O+h*K+f*ee,r[13]=u*L+d*U+h*X+f*_e,r[2]=g*T+_*R+p*V+m*$,r[6]=g*x+_*B+p*W+m*H,r[10]=g*b+_*O+p*K+m*ee,r[14]=g*L+_*U+p*X+m*_e,r[3]=v*T+C*R+E*V+P*$,r[7]=v*x+C*B+E*W+P*H,r[11]=v*b+C*O+E*K+P*ee,r[15]=v*L+C*U+E*X+P*_e,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],g=e[3],_=e[7],p=e[11],m=e[15],v=l*f-c*h,C=o*f-c*d,E=o*h-l*d,P=a*f-c*u,T=a*h-l*u,x=a*d-o*u;return t*(_*v-p*C+m*E)-n*(g*v-p*P+m*T)+s*(g*C-_*P+m*x)-r*(g*E-_*T+p*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],g=e[12],_=e[13],p=e[14],m=e[15],v=t*o-n*a,C=t*l-s*a,E=t*c-r*a,P=n*l-s*o,T=n*c-r*o,x=s*c-r*l,b=u*_-d*g,L=u*p-h*g,R=u*m-f*g,B=d*p-h*_,O=d*m-f*_,U=h*m-f*p,V=v*U-C*O+E*B+P*R-T*L+x*b;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/V;return e[0]=(o*U-l*O+c*B)*W,e[1]=(s*O-n*U-r*B)*W,e[2]=(_*x-p*T+m*P)*W,e[3]=(h*T-d*x-f*P)*W,e[4]=(l*R-a*U-c*L)*W,e[5]=(t*U-s*R+r*L)*W,e[6]=(p*E-g*x-m*C)*W,e[7]=(u*x-h*E+f*C)*W,e[8]=(a*O-o*R+c*b)*W,e[9]=(n*R-t*O-r*b)*W,e[10]=(g*T-_*E+m*v)*W,e[11]=(d*E-u*T-f*v)*W,e[12]=(o*L-a*B-l*b)*W,e[13]=(t*B-n*L+s*b)*W,e[14]=(_*C-g*P-p*v)*W,e[15]=(u*P-d*C+h*v)*W,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,d=o+o,h=r*c,f=r*u,g=r*d,_=a*u,p=a*d,m=o*d,v=l*c,C=l*u,E=l*d,P=n.x,T=n.y,x=n.z;return s[0]=(1-(_+m))*P,s[1]=(f+E)*P,s[2]=(g-C)*P,s[3]=0,s[4]=(f-E)*T,s[5]=(1-(h+m))*T,s[6]=(p+v)*T,s[7]=0,s[8]=(g+C)*x,s[9]=(p-v)*x,s[10]=(1-(h+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=gs.set(s[0],s[1],s[2]).length(),o=gs.set(s[4],s[5],s[6]).length(),l=gs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Bn.copy(this);let c=1/a,u=1/o,d=1/l;return Bn.elements[0]*=c,Bn.elements[1]*=c,Bn.elements[2]*=c,Bn.elements[4]*=u,Bn.elements[5]*=u,Bn.elements[6]*=u,Bn.elements[8]*=d,Bn.elements[9]*=d,Bn.elements[10]*=d,t.setFromRotationMatrix(Bn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Cn,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(n-s),h=(t+e)/(t-e),f=(n+s)/(n-s),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===Cn)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Is)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Cn,l=!1){let c=this.elements,u=2/(t-e),d=2/(n-s),h=-(t+e)/(t-e),f=-(n+s)/(n-s),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===Cn)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===Is)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Do.prototype.isMatrix4=!0;var ct=Do,gs=new N,Bn=new ct,Df=new N(0,0,0),If=new N(1,1,1),wi=new N,ya=new N,xn=new N,Pu=new ct,Du=new Pn,mi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-nt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Pu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Pu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Du.setFromEuler(this),this.setFromQuaternion(Du,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mi.DEFAULT_ORDER="XYZ";var Mr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Lf=0,Iu=new N,xs=new Pn,ci=new ct,Sa=new N,ar=new N,Ff=new N,Nf=new Pn,Lu=new N(1,0,0),Fu=new N(0,1,0),Nu=new N(0,0,1),Uu={type:"added"},Uf={type:"removed"},_s={type:"childadded",child:null},Ol={type:"childremoved",child:null},Vl=!0,Hl=!0,Wt=class i extends ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new N,t=new mi,n=new Pn,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ct},normalMatrix:{value:new $e}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=Vl,this.matrixWorldAutoUpdate=Hl,this.matrixWorldNeedsUpdate=!1,this.layers=new Mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xs.setFromAxisAngle(e,t),this.quaternion.multiply(xs),this}rotateOnWorldAxis(e,t){return xs.setFromAxisAngle(e,t),this.quaternion.premultiply(xs),this}rotateX(e){return this.rotateOnAxis(Lu,e)}rotateY(e){return this.rotateOnAxis(Fu,e)}rotateZ(e){return this.rotateOnAxis(Nu,e)}translateOnAxis(e,t){return Iu.copy(e).applyQuaternion(this.quaternion),this.position.add(Iu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Lu,e)}translateY(e){return this.translateOnAxis(Fu,e)}translateZ(e){return this.translateOnAxis(Nu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Sa.copy(e):Sa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(ar,Sa,this.up):ci.lookAt(Sa,ar,this.up),this.quaternion.setFromRotationMatrix(ci),s&&(ci.extractRotation(s.matrixWorld),xs.setFromRotationMatrix(ci),this.quaternion.premultiply(xs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(We("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Uu),_s.child=e,this.dispatchEvent(_s),_s.child=null):We("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Uf),Ol.child=e,this.dispatchEvent(Ol),Ol.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Uu),_s.child=e,this.dispatchEvent(_s),_s.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,e,Ff),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,Nf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Rn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Vl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Rn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Vl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Rn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Hl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Rn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Hl=e}};Wt.DEFAULT_UP=new N(0,1,0);var mt=class extends Wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Bf={type:"move"},Us=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let p=t.getJointPose(_,n),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&h>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Bf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new mt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Yh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},On={h:0,s:0,l:0},ki={h:0,s:0,l:0};function Gl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=lt.workingColorSpace){if(e=kc(e,1),t=nt(t,0,1),n=nt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Gl(a,r,e+1/3),this.g=Gl(a,r,e),this.b=Gl(a,r,e-1/3)}return lt.colorSpaceToWorking(this,s),this}setStyle(e,t=tn){function n(r){r!==void 0&&parseFloat(r)<1&&Xe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Xe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Xe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=tn){let n=Yh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Xe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pi(e.r),this.g=pi(e.g),this.b=pi(e.b),this}copyLinearToSRGB(e){return this.r=Rs(e.r),this.g=Rs(e.g),this.b=Rs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=tn){return lt.workingToColorSpace(Kt.copy(this),e),Math.round(nt(Kt.r*255,0,255))*65536+Math.round(nt(Kt.g*255,0,255))*256+Math.round(nt(Kt.b*255,0,255))}getHexString(e=tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(Kt.copy(this),t);let n=Kt.r,s=Kt.g,r=Kt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(Kt.copy(this),t),e.r=Kt.r,e.g=Kt.g,e.b=Kt.b,e}getStyle(e=tn){lt.workingToColorSpace(Kt.copy(this),e);let t=Kt.r,n=Kt.g,s=Kt.b;return e!==tn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(On),this.setHSL(On.h+e,On.s+t,On.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(On),e.getHSL(ki),On.s===0&&(On.h=ki.h),ki.s===0&&(ki.h=On.h);let n=pr(On.h,ki.h,t),s=pr(On.s,ki.s,t),r=pr(On.l,ki.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Kt=new Je;Je.NAMES=Yh;var br=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Je(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Bs=class extends Wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mi,this.environmentIntensity=1,this.environmentRotation=new mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Vn=new N,ui=new N,zl=new N,hi=new N,ys=new N,Ss=new N,Bu=new N,kl=new N,Wl=new N,Xl=new N,ql=new St,Yl=new St,Jl=new St,Ar=class i{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Vn.subVectors(e,t),s.cross(Vn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Vn.subVectors(s,t),ui.subVectors(n,t),zl.subVectors(e,t);let a=Vn.dot(Vn),o=Vn.dot(ui),l=Vn.dot(zl),c=ui.dot(ui),u=ui.dot(zl),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-o*u)*h,g=(a*u-o*l)*h;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,hi.x),l.addScaledVector(a,hi.y),l.addScaledVector(o,hi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return ql.setScalar(0),Yl.setScalar(0),Jl.setScalar(0),ql.fromBufferAttribute(e,t),Yl.fromBufferAttribute(e,n),Jl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ql,r.x),a.addScaledVector(Yl,r.y),a.addScaledVector(Jl,r.z),a}static isFrontFacing(e,t,n,s){return Vn.subVectors(n,t),ui.subVectors(e,t),Vn.cross(ui).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Vn.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),Vn.cross(ui).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ys.subVectors(s,n),Ss.subVectors(r,n),kl.subVectors(e,n);let l=ys.dot(kl),c=Ss.dot(kl);if(l<=0&&c<=0)return t.copy(n);Wl.subVectors(e,s);let u=ys.dot(Wl),d=Ss.dot(Wl);if(u>=0&&d<=u)return t.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(ys,a);Xl.subVectors(e,r);let f=ys.dot(Xl),g=Ss.dot(Xl);if(g>=0&&f<=g)return t.copy(r);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Ss,o);let p=u*g-f*d;if(p<=0&&d-u>=0&&f-g>=0)return Bu.subVectors(r,s),o=(d-u)/(d-u+(f-g)),t.copy(s).addScaledVector(Bu,o);let m=1/(p+_+h);return a=_*m,o=h*m,t.copy(n).addScaledVector(ys,a).addScaledVector(Ss,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ti=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Hn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Hn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Hn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Hn):Hn.fromBufferAttribute(r,a),Hn.applyMatrix4(e.matrixWorld),this.expandByPoint(Hn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),va.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),va.copy(n.boundingBox)),va.applyMatrix4(e.matrixWorld),this.union(va)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Hn),Hn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(or),Ma.subVectors(this.max,or),vs.subVectors(e.a,or),Ms.subVectors(e.b,or),bs.subVectors(e.c,or),!Zl(Of,vs,Ms,bs,Ma)))return!1;Ci.subVectors(Ms,vs),Ri.subVectors(bs,Ms),Wi.subVectors(vs,bs);let t=[0,-Ci.z,Ci.y,0,-Ri.z,Ri.y,0,-Wi.z,Wi.y,Ci.z,0,-Ci.x,Ri.z,0,-Ri.x,Wi.z,0,-Wi.x,-Ci.y,Ci.x,0,-Ri.y,Ri.x,0,-Wi.y,Wi.x,0];return Zl(t,vs,Ms,bs,Ma)?(ba.crossVectors(Ci,Ri),t=[ba.x,ba.y,ba.z],Zl(t,vs,Ms,bs,Ma)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Hn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Hn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},di=[new N,new N,new N,new N,new N,new N,new N,new N],Hn=new N,va=new ti,vs=new N,Ms=new N,bs=new N,Ci=new N,Ri=new N,Wi=new N,or=new N,Ma=new N,ba=new N,Xi=new N,Of=[1,0,0,0,1,0,0,0,1];function Zl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Xi.fromArray(i,r);let o=s.x*Math.abs(Xi.x)+s.y*Math.abs(Xi.y)+s.z*Math.abs(Xi.z),l=e.dot(Xi),c=t.dot(Xi),u=n.dot(Xi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Ft=new N,Aa=new de,Vf=0,Gn=class extends ei{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Hh,this.updateRanges=[],this.gpuType=An,this.version=0,this._normalizationScale=e!==void 0?Wc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Aa.fromBufferAttribute(this,t),Aa.applyMatrix3(e),this.setXY(t,Aa.x,Aa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix3(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Xh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):qh(e,this.array)}};var Tr=class extends Gn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Er=class extends Gn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ut=class extends Gn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Hf=new ti,lr=new N,$l=new N,gi=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Hf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;lr.subVectors(e,this.center);let t=lr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(lr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):($l.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(lr.copy(e.center).add($l)),this.expandByPoint(lr.copy(e.center).sub($l))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Gf=0,wn=new ct,Kl=new Wt,As=new N,_n=new ti,cr=new ti,Zn=new N,Ta=new N,Ea=new N,Nt=class i extends ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gf++}),this.uuid=is(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(uf(e)?Er:Tr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $e().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return wn.makeRotationFromQuaternion(e),this.applyMatrix4(wn),this}rotateX(e){return wn.makeRotationX(e),this.applyMatrix4(wn),this}rotateY(e){return wn.makeRotationY(e),this.applyMatrix4(wn),this}rotateZ(e){return wn.makeRotationZ(e),this.applyMatrix4(wn),this}translate(e,t,n){return wn.makeTranslation(e,t,n),this.applyMatrix4(wn),this}scale(e,t,n){return wn.makeScale(e,t,n),this.applyMatrix4(wn),this}lookAt(e){return Kl.lookAt(e),Kl.updateMatrix(),this.applyMatrix4(Kl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(As).negate(),this.translate(As.x,As.y,As.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ut(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];_n.setFromBufferAttribute(r),this.morphTargetsRelative?(Ta.addVectors(this.boundingBox.min,_n.min),Ea.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(Ta),this.boundingBox.expandByPoint(Ea)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&We('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(_n.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];cr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ta.addVectors(_n.min,cr.min),Ea.addVectors(_n.max,cr.max),_n.expandByPoint(Ta),_n.expandByPoint(Ea)):(_n.expandByPoint(cr.min),_n.expandByPoint(cr.max))}_n.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Zn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Zn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Zn.fromBufferAttribute(o,c),l&&(As.fromBufferAttribute(e,c),Zn.add(As)),s=Math.max(s,n.distanceToSquared(Zn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&We('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){We("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Gn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new N,l[L]=new N;let u=new N,d=new N,h=new N,f=new de,g=new de,_=new de,p=new N,m=new N;function v(L,R,B){c[L]=c[R]=c[B]=1,u.fromBufferAttribute(n,L),d.fromBufferAttribute(n,R),h.fromBufferAttribute(n,B),f.fromBufferAttribute(r,L),g.fromBufferAttribute(r,R),_.fromBufferAttribute(r,B),d.sub(u),h.sub(u),g.sub(f),_.sub(f);let O=1/(g.x*_.y-_.x*g.y);isFinite(O)&&(p.copy(d).multiplyScalar(_.y).addScaledVector(h,-g.y).multiplyScalar(O),m.copy(h).multiplyScalar(g.x).addScaledVector(d,-_.x).multiplyScalar(O),o[L].add(p),o[R].add(p),o[B].add(p),l[L].add(m),l[R].add(m),l[B].add(m))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let L=0,R=C.length;L<R;++L){let B=C[L],O=B.start,U=B.count;for(let V=O,W=Math.min(e.count,O+U);V<W;V+=3)v(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let E=new N,P=new N,T=new N,x=new N;function b(L){T.fromBufferAttribute(s,L),x.copy(T);let R=o[L];E.copy(R),E.sub(T.multiplyScalar(T.dot(R))).normalize(),E.lengthSq()===0&&(Math.abs(x.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(x,E).normalize()),P.crossVectors(x,R);let O=P.dot(l[L])<0?-1:1;a.setXYZW(L,E.x,E.y,E.z,O)}for(let L=0,R=n.count;L<R;++L)c[L]&&b(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Gn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,u=new N,d=new N;if(e)for(let h=0,f=e.count;h<f;h+=3){let g=e.getX(h+0),_=e.getX(h+1),p=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,p),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Zn.fromBufferAttribute(e,t),Zn.normalize(),e.setXYZ(t,Zn.x,Zn.y,Zn.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),f=0,g=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*u;for(let m=0;m<u;m++)h[g++]=c[f++]}return new Gn(h,u,d)}if(this.index===null)return Xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=e(h,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ql=new N,zf=new N,kf=new $e,yn=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ql.subVectors(n,t).cross(zf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Ql),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||kf.getNormalMatrix(e),s=this.coplanarPoint(Ql).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Wf=0,xi=class extends ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wf++}),this.uuid=is(),this.name="",this.type="Material",this.blending=qs,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vc,this.blendDst=Mc,this.blendEquation=es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=Ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$a,this.stencilZFail=$a,this.stencilZPass=$a,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Xe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Xe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new yn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new de().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new de().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var fi=new N,jl=new N,wa=new N,Ca=new N,wr=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fi.copy(this.origin).addScaledVector(this.direction,t),fi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){jl.copy(e).add(t).multiplyScalar(.5),wa.copy(t).sub(e).normalize(),Ca.copy(this.origin).sub(jl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(wa),o=Ca.dot(this.direction),l=-Ca.dot(wa),c=Ca.lengthSq(),u=Math.abs(1-a*a),d,h,f,g;if(u>0)if(d=a*l-o,h=a*o-l,g=r*u,d>=0)if(h>=-g)if(h<=g){let _=1/u;d*=_,h*=_,f=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h<=-g?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=g?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(jl).addScaledVector(wa,h),f}intersectSphere(e,t){if(e.radius<0)return null;fi.subVectors(e.center,this.origin);let n=fi.dot(this.direction),s=fi.dot(fi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,fi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=e.x-a.x,h=e.y-a.y,f=e.z-a.z,g=t.x-a.x,_=t.y-a.y,p=t.z-a.z,m=n.x-a.x,v=n.y-a.y,C=n.z-a.z,E=Math.abs(l),P=Math.abs(c),T=Math.abs(u),x,b,L,R,B,O,U,V,W,K,X,$;if(E>=P&&E>=T?(L=l,O=d,W=g,$=m,l>=0?(x=c,b=u,R=h,B=f,U=_,V=p,K=v,X=C):(x=u,b=c,R=f,B=h,U=p,V=_,K=C,X=v)):P>=T?(L=c,O=h,W=_,$=v,c>=0?(x=u,b=l,R=f,B=d,U=p,V=g,K=C,X=m):(x=l,b=u,R=d,B=f,U=g,V=p,K=m,X=C)):(L=u,O=f,W=p,$=C,u>=0?(x=l,b=c,R=d,B=h,U=g,V=_,K=m,X=v):(x=c,b=l,R=h,B=d,U=_,V=g,K=v,X=m)),L===0)return null;let H=x/L,ee=b/L,_e=1/L,Ee=R-H*O,Be=B-ee*O,te=U-H*W,fe=V-ee*W,we=K-H*$,Ue=X-ee*$,Me=we*fe-Ue*te,Oe=Ee*Ue-Be*we,gt=te*Be-fe*Ee;if(s){if(Me<0||Oe<0||gt<0)return null}else if((Me<0||Oe<0||gt<0)&&(Me>0||Oe>0||gt>0))return null;let He=Me+Oe+gt;if(He===0)return null;let Re=_e*(Me*O+Oe*W+gt*$);return(He>0?Re<0:Re>0)?null:this.at(Re/He,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Bt=class extends xi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=bc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ou=new ct,qi=new wr,Ra=new gi,Vu=new N,Pa=new N,Da=new N,Ia=new N,Hu=new N,Gu=new N,zu=new N,La=new de,Fa=new de,Na=new de,ec=new St,Ua=new St,ku=new N,Ba=new N,It=class extends Wt{constructor(e=new Nt,t=new Bt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Ua.setScalar(0);for(let c=0,u=a.length;c<u;c++){let d=l[c];d!==0&&(ec.fromBufferAttribute(a[c],t),o?Ua.addScaledVector(ec,d):Ua.addScaledVector(ec.sub(n),d))}n.add(Ua)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ra.copy(n.boundingSphere),Ra.applyMatrix4(r),qi.copy(e.ray).recast(e.near),!(Ra.containsPoint(qi.origin)===!1&&(qi.intersectSphere(Ra,Vu)===null||qi.origin.distanceToSquared(Vu)>(e.far-e.near)**2))&&(Ou.copy(r).invert(),qi.copy(e.ray).applyMatrix4(Ou),!(n.boundingBox!==null&&qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,qi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=h.length;g<_;g++){let p=h[g],m=a[p.materialIndex],v=Math.max(p.start,f.start),C=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let E=v,P=C;E<P;E+=3){let T=o.getX(E),x=o.getX(E+1),b=o.getX(E+2);s=Oa(this,m,e,n,c,u,d,T,x,b),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){let v=o.getX(p),C=o.getX(p+1),E=o.getX(p+2);s=Oa(this,a,e,n,c,u,d,v,C,E),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=h.length;g<_;g++){let p=h[g],m=a[p.materialIndex],v=Math.max(p.start,f.start),C=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let E=v,P=C;E<P;E+=3){let T=E,x=E+1,b=E+2;s=Oa(this,m,e,n,c,u,d,T,x,b),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){let v=p,C=p+1,E=p+2;s=Oa(this,a,e,n,c,u,d,v,C,E),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Xf(i,e,t,n,s,r,a,o){let l;if(e.side===an?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Oi,o),l===null)return null;Ba.copy(o),Ba.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ba);return c<t.near||c>t.far?null:{distance:c,point:Ba.clone(),object:i}}function Oa(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Pa),i.getVertexAttribute("position",l,Da),i.getVertexAttribute("position",c,Ia);let u=Xf(i,e,t,n,Pa,Da,Ia,ku);if(u){let d=new N;Ar.getBarycoord(ku,Pa,Da,Ia,d),s&&(i.getVertexAttribute("uv",o,La),i.getVertexAttribute("uv",l,Fa),i.getVertexAttribute("uv",c,Na),u.uv=new de().addScaledVector(La,d.x).addScaledVector(Fa,d.y).addScaledVector(Na,d.z)),r&&(i.getVertexAttribute("uv1",o,La),i.getVertexAttribute("uv1",l,Fa),i.getVertexAttribute("uv1",c,Na),u.uv1=new de().addScaledVector(La,d.x).addScaledVector(Fa,d.y).addScaledVector(Na,d.z)),a&&(i.getVertexAttribute("normal",o,Hu),i.getVertexAttribute("normal",l,Gu),i.getVertexAttribute("normal",c,zu),u.normal=new N().addScaledVector(Hu,d.x).addScaledVector(Gu,d.y).addScaledVector(zu,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new N,materialIndex:0};Ar.getNormal(Pa,Da,Ia,h.normal),u.face=h,u.barycoord=d}return u}var Cr=class extends sn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Rt,u=Rt,d,h){super(null,a,o,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rr=class extends Gn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ts=new ct,Wu=new ct,Va=[],Xu=new ti,qf=new ct,ur=new It,hr=new gi,Ji=class extends It{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Rr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,qf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ti),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ts),Xu.copy(e.boundingBox).applyMatrix4(Ts),this.boundingBox.union(Xu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new gi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ts),hr.copy(e.boundingSphere).applyMatrix4(Ts),this.boundingSphere.union(hr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ur.geometry=this.geometry,ur.material=this.material,ur.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hr.copy(this.boundingSphere),hr.applyMatrix4(n),e.ray.intersectsSphere(hr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ts),Wu.multiplyMatrices(n,Ts),ur.matrixWorld=Wu,ur.raycast(e,Va);for(let a=0,o=Va.length;a<o;a++){let l=Va[a];l.instanceId=r,l.object=this,t.push(l)}Va.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Rr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Cr(new Float32Array(s*this.count),s,this.count,Uo,An));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Yi=new gi,Yf=new de(.5,.5),Ha=new N,Di=class{constructor(e=new yn,t=new yn,n=new yn,s=new yn,r=new yn,a=new yn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Cn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],g=r[8],_=r[9],p=r[10],m=r[11],v=r[12],C=r[13],E=r[14],P=r[15];if(s[0].setComponents(c-a,f-u,m-g,P-v).normalize(),s[1].setComponents(c+a,f+u,m+g,P+v).normalize(),s[2].setComponents(c+o,f+d,m+_,P+C).normalize(),s[3].setComponents(c-o,f-d,m-_,P-C).normalize(),n)s[4].setComponents(l,h,p,E).normalize(),s[5].setComponents(c-l,f-h,m-p,P-E).normalize();else if(s[4].setComponents(c-l,f-h,m-p,P-E).normalize(),t===Cn)s[5].setComponents(c+l,f+h,m+p,P+E).normalize();else if(t===Is)s[5].setComponents(l,h,p,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Yi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Yi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Yi)}intersectsSprite(e){Yi.center.set(0,0,0);let t=Yf.distanceTo(e.center);return Yi.radius=.7071067811865476+t,Yi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Yi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ha.x=s.normal.x>0?e.max.x:e.min.x,Ha.y=s.normal.y>0?e.max.y:e.min.y,Ha.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ha)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},qu=new ct,co=class i{constructor(){this.coordinateSystem=Cn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];qu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Di),n[s].setFromProjectionMatrix(qu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Di),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Os=class extends xi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Yu=new ct,cc=new wr,Ga=new gi,za=new N,Zi=class extends Wt{constructor(e=new Nt,t=new Os){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ga.copy(n.boundingSphere),Ga.applyMatrix4(s),Ga.radius+=r,e.ray.intersectsSphere(Ga)===!1)return;Yu.copy(s).invert(),cc.copy(e.ray).applyMatrix4(Yu);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=h,_=f;g<_;g++){let p=c.getX(g);za.fromBufferAttribute(d,p),Ju(za,p,l,s,e,t,this)}}else{let h=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=h,_=f;g<_;g++)za.fromBufferAttribute(d,g),Ju(za,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ju(i,e,t,n,s,r,a){let o=cc.distanceSqToPoint(i);if(o<t){let l=new N;cc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Pr=class extends sn{constructor(e=[],t=Mi,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Dr=class extends sn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var _i=class extends sn{constructor(e,t,n=zn,s,r,a,o=Rt,l=Rt,c,u=jn,d=1){if(u!==jn&&u!==ii)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ns(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ir=class extends _i{constructor(e,t=zn,n=Mi,s,r,a=Rt,o=Rt,l,c=jn){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Lr=class extends sn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Sn=class i extends Nt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ut(c,3)),this.setAttribute("normal",new ut(u,3)),this.setAttribute("uv",new ut(d,2));function g(_,p,m,v,C,E,P,T,x,b,L){let R=E/x,B=P/b,O=E/2,U=P/2,V=T/2,W=x+1,K=b+1,X=0,$=0,H=new N;for(let ee=0;ee<K;ee++){let _e=ee*B-U;for(let Ee=0;Ee<W;Ee++){let Be=Ee*R-O;H[_]=Be*v,H[p]=_e*C,H[m]=V,c.push(H.x,H.y,H.z),H[_]=0,H[p]=0,H[m]=T>0?1:-1,u.push(H.x,H.y,H.z),d.push(Ee/x),d.push(1-ee/b),X+=1}}for(let ee=0;ee<b;ee++)for(let _e=0;_e<x;_e++){let Ee=h+_e+W*ee,Be=h+_e+W*(ee+1),te=h+(_e+1)+W*(ee+1),fe=h+(_e+1)+W*ee;l.push(Ee,Be,fe),l.push(Be,te,fe),$+=6}o.addGroup(f,$,L),f+=$,h+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var yi=class i extends Nt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new N,u=new de;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){let f=n+d/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ut(a,3)),this.setAttribute("normal",new ut(o,3)),this.setAttribute("uv",new ut(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Dn=class i extends Nt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],f=[],g=0,_=[],p=n/2,m=0;v(),a===!1&&(e>0&&C(!0),t>0&&C(!1)),this.setIndex(u),this.setAttribute("position",new ut(d,3)),this.setAttribute("normal",new ut(h,3)),this.setAttribute("uv",new ut(f,2));function v(){let E=new N,P=new N,T=0,x=(t-e)/n;for(let b=0;b<=r;b++){let L=[],R=b/r,B=R*(t-e)+e;for(let O=0;O<=s;O++){let U=O/s,V=U*l+o,W=Math.sin(V),K=Math.cos(V);P.x=B*W,P.y=-R*n+p,P.z=B*K,d.push(P.x,P.y,P.z),E.set(W,x,K).normalize(),h.push(E.x,E.y,E.z),f.push(U,1-R),L.push(g++)}_.push(L)}for(let b=0;b<s;b++)for(let L=0;L<r;L++){let R=_[L][b],B=_[L+1][b],O=_[L+1][b+1],U=_[L][b+1];(e>0||L!==0)&&(u.push(R,B,U),T+=3),(t>0||L!==r-1)&&(u.push(B,O,U),T+=3)}c.addGroup(m,T,0),m+=T}function C(E){let P=g,T=new de,x=new N,b=0,L=E===!0?e:t,R=E===!0?1:-1;for(let O=1;O<=s;O++)d.push(0,p*R,0),h.push(0,R,0),f.push(.5,.5),g++;let B=g;for(let O=0;O<=s;O++){let V=O/s*l+o,W=Math.cos(V),K=Math.sin(V);x.x=L*K,x.y=p*R,x.z=L*W,d.push(x.x,x.y,x.z),h.push(0,R,0),T.x=W*.5+.5,T.y=K*.5*R+.5,f.push(T.x,T.y),g++}for(let O=0;O<s;O++){let U=P+O,V=B+O;E===!0?u.push(V,V+1,U):u.push(V+1,V,U),b+=3}c.addGroup(m,b,E===!0?1:2),m+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],h=n[s+1]-u,f=(a-u)/h;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new de:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new N,s=[],r=[],a=[],o=new N,l=new ct;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(nt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(nt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Vs=class extends vn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new de){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*d+this.aX,c=h*d+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},uo=class extends Vs{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Xc(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,d){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+d)+(l-o)/d;h*=u,f*=u,s(a,o,h,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Zu=new N,$u=new N,tc=new Xc,nc=new Xc,ic=new Xc,ho=class extends vn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new N){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:($u.subVectors(s[0],s[1]).add(s[0]),c=$u);let d=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Zu.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Zu),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(h),f),p=Math.pow(h.distanceToSquared(u),f);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),tc.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,g,_,p),nc.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,g,_,p),ic.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,g,_,p)}else this.curveType==="catmullrom"&&(tc.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),nc.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),ic.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return n.set(tc.calc(l),nc.calc(l),ic.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ku(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Jf(i,e){let t=1-i;return t*t*e}function Zf(i,e){return 2*(1-i)*i*e}function $f(i,e){return i*i*e}function mr(i,e,t,n){return Jf(i,e)+Zf(i,t)+$f(i,n)}function Kf(i,e){let t=1-i;return t*t*t*e}function Qf(i,e){let t=1-i;return 3*t*t*i*e}function jf(i,e){return 3*(1-i)*i*i*e}function ep(i,e){return i*i*i*e}function gr(i,e,t,n,s){return Kf(i,e)+Qf(i,t)+jf(i,n)+ep(i,s)}var Fr=class extends vn{constructor(e=new de,t=new de,n=new de,s=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new de){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(gr(e,s.x,r.x,a.x,o.x),gr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fo=class extends vn{constructor(e=new N,t=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(gr(e,s.x,r.x,a.x,o.x),gr(e,s.y,r.y,a.y,o.y),gr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Nr=class extends vn{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},po=class extends vn{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ur=class extends vn{constructor(e=new de,t=new de,n=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new de){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(mr(e,s.x,r.x,a.x),mr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mo=class extends vn{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(mr(e,s.x,r.x,a.x),mr(e,s.y,r.y,a.y),mr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Br=class extends vn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Ku(o,l.x,c.x,u.x,d.x),Ku(o,l.y,c.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new de().fromArray(s))}return this}},uc=Object.freeze({__proto__:null,ArcCurve:uo,CatmullRomCurve3:ho,CubicBezierCurve:Fr,CubicBezierCurve3:fo,EllipseCurve:Vs,LineCurve:Nr,LineCurve3:po,QuadraticBezierCurve:Ur,QuadraticBezierCurve3:mo,SplineCurve:Br}),go=class extends vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new uc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new uc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ii=class extends go{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Nr(this.currentPoint.clone(),new de(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Ur(this.currentPoint.clone(),new de(e,t),new de(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Fr(this.currentPoint.clone(),new de(e,t),new de(n,s),new de(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Br(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Vs(e,t,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Li=class extends Ii{constructor(e){super(e),this.uuid=is(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ii().fromJSON(s))}return this}};function tp(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Jh(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=ap(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let u=o,d=l;for(let h=t;h<s;h+=t){let f=i[h],g=i[h+1];f<o&&(o=f),g<l&&(l=g),f>u&&(u=f),g>d&&(d=g)}c=Math.max(u-o,d-l),c=c!==0?32767/c:0}return Or(r,a,t,o,l,c,0),a}function Jh(i,e,t,n,s){let r;if(s===xp(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Qu(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Qu(a/n|0,i[a],i[a+1],r);return r&&Hs(r,r.next)&&(Hr(r),r=r.next),r}function $i(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Hs(t,t.next)||Ct(t.prev,t,t.next)===0)){if(Hr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Or(i,e,t,n,s,r,a){if(!i)return;!a&&r&&hp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?ip(i,n,s,r):np(i)){e.push(l.i,i.i,c.i),Hr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=sp($i(i),e),Or(i,e,t,n,s,r,2)):a===2&&rp(i,e,t,n,s,r):Or($i(i),e,t,n,s,r,1);break}}}function np(i){let e=i.prev,t=i,n=i.next;if(Ct(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(s,r,a),d=Math.min(o,l,c),h=Math.max(s,r,a),f=Math.max(o,l,c),g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=h&&g.y>=d&&g.y<=f&&dr(s,o,r,l,a,c,g.x,g.y)&&Ct(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function ip(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Ct(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,d=r.y,h=a.y,f=Math.min(o,l,c),g=Math.min(u,d,h),_=Math.max(o,l,c),p=Math.max(u,d,h),m=hc(f,g,e,t,n),v=hc(_,p,e,t,n),C=i.prevZ,E=i.nextZ;for(;C&&C.z>=m&&E&&E.z<=v;){if(C.x>=f&&C.x<=_&&C.y>=g&&C.y<=p&&C!==s&&C!==a&&dr(o,u,l,d,c,h,C.x,C.y)&&Ct(C.prev,C,C.next)>=0||(C=C.prevZ,E.x>=f&&E.x<=_&&E.y>=g&&E.y<=p&&E!==s&&E!==a&&dr(o,u,l,d,c,h,E.x,E.y)&&Ct(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;C&&C.z>=m;){if(C.x>=f&&C.x<=_&&C.y>=g&&C.y<=p&&C!==s&&C!==a&&dr(o,u,l,d,c,h,C.x,C.y)&&Ct(C.prev,C,C.next)>=0)return!1;C=C.prevZ}for(;E&&E.z<=v;){if(E.x>=f&&E.x<=_&&E.y>=g&&E.y<=p&&E!==s&&E!==a&&dr(o,u,l,d,c,h,E.x,E.y)&&Ct(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function sp(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Hs(n,s)&&$h(n,t,t.next,s)&&Vr(n,s)&&Vr(s,n)&&(e.push(n.i,t.i,s.i),Hr(t),Hr(t.next),t=i=s),t=t.next}while(t!==i);return $i(t)}function rp(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&pp(a,o)){let l=Kh(a,o);a=$i(a,a.next),l=$i(l,l.next),Or(a,e,t,n,s,r,0),Or(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function ap(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Jh(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(fp(c))}s.sort(op);for(let r=0;r<s.length;r++)t=lp(s[r],t);return t}function op(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function lp(i,e){let t=cp(i,e);if(!t)return e;let n=Kh(t,i);return $i(n,n.next),$i(t,t.next)}function cp(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Hs(i,t))return t;do{if(Hs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Zh(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);Vr(t,i)&&(d<u||d===u&&(t.x>a.x||t.x===a.x&&up(a,t)))&&(a=t,u=d)}t=t.next}while(t!==o);return a}function up(i,e){return Ct(i.prev,i,e.prev)<0&&Ct(e.next,i,i.next)<0}function hp(i,e,t,n){let s=i;do s.z===0&&(s.z=hc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,dp(s)}function dp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function hc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function fp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Zh(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function dr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Zh(i,e,t,n,s,r,a,o)}function pp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!mp(i,e)&&(Vr(i,e)&&Vr(e,i)&&gp(i,e)&&(Ct(i.prev,i,e.prev)||Ct(i,e.prev,e))||Hs(i,e)&&Ct(i.prev,i,i.next)>0&&Ct(e.prev,e,e.next)>0)}function Ct(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Hs(i,e){return i.x===e.x&&i.y===e.y}function $h(i,e,t,n){let s=Wa(Ct(i,e,t)),r=Wa(Ct(i,e,n)),a=Wa(Ct(t,n,i)),o=Wa(Ct(t,n,e));return!!(s!==r&&a!==o||s===0&&ka(i,t,e)||r===0&&ka(i,n,e)||a===0&&ka(t,i,n)||o===0&&ka(t,e,n))}function ka(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Wa(i){return i>0?1:i<0?-1:0}function mp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&$h(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Vr(i,e){return Ct(i.prev,i,i.next)<0?Ct(i,e,i.next)>=0&&Ct(i,i.prev,e)>=0:Ct(i,e,i.prev)<0||Ct(i,i.next,e)<0}function gp(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Kh(i,e){let t=dc(i.i,i.x,i.y),n=dc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Qu(i,e,t,n){let s=dc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Hr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function dc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function xp(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var fc=class{static triangulate(e,t,n=2){return tp(e,t,n)}},Qn=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];ju(e),eh(n,e);let a=e.length;t.forEach(ju);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,eh(n,t[l]);let o=fc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function ju(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function eh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Gs=class i extends Nt{constructor(e=new Li([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new ut(s,3)),this.setAttribute("uv",new ut(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:_p,C,E=!1,P,T,x,b;if(m){C=m.getSpacedPoints(u),E=!0,h=!1;let re=m.isCatmullRomCurve3?m.closed:!1;P=m.computeFrenetFrames(u,re),T=new N,x=new N,b=new N}h||(p=0,f=0,g=0,_=0);let L=o.extractPoints(c),R=L.shape,B=L.holes;!Qn.isClockWise(R)&&(R=R.reverse());for(let re=0,ge=B.length;re<ge;re++){let he=B[re];Qn.isClockWise(he)&&(B[re]=he.reverse())}function U(re){let he=10000000000000001e-36,Ce=re[0];for(let pe=1;pe<=re.length;pe++){let Ge=pe%re.length,Fe=re[Ge],et=Fe.x-Ce.x,st=Fe.y-Ce.y,at=et*et+st*st,F=Math.max(Math.abs(Fe.x),Math.abs(Fe.y),Math.abs(Ce.x),Math.abs(Ce.y)),Tt=he*F*F;if(at<=Tt){re.splice(Ge,1),pe--;continue}Ce=Fe}}U(R),B.forEach(U);let V=B.length,W=R;for(let re=0;re<V;re++){let ge=B[re];R=R.concat(ge)}function K(re,ge,he){return ge||We("ExtrudeGeometry: vec does not exist"),re.clone().addScaledVector(ge,he)}let X=R.length;function $(re,ge,he){let Ce,pe,Ge,Fe=re.x-ge.x,et=re.y-ge.y,st=he.x-re.x,at=he.y-re.y,F=Fe*Fe+et*et,Tt=Fe*at-et*st;if(Math.abs(Tt)>Number.EPSILON){let Ze=Math.sqrt(F),ot=Math.sqrt(st*st+at*at),ue=ge.x-et/Ze,Mt=ge.y+Fe/Ze,ze=he.x-at/ot,qe=he.y+st/ot,w=((ze-ue)*at-(qe-Mt)*st)/(Fe*at-et*st);Ce=ue+Fe*w-re.x,pe=Mt+et*w-re.y;let y=Ce*Ce+pe*pe;if(y<=2)return new de(Ce,pe);Ge=Math.sqrt(y/2)}else{let Ze=!1;Fe>Number.EPSILON?st>Number.EPSILON&&(Ze=!0):Fe<-Number.EPSILON?st<-Number.EPSILON&&(Ze=!0):Math.sign(et)===Math.sign(at)&&(Ze=!0),Ze?(Ce=-et,pe=Fe,Ge=Math.sqrt(F)):(Ce=Fe,pe=et,Ge=Math.sqrt(F/2))}return new de(Ce/Ge,pe/Ge)}let H=[];for(let re=0,ge=W.length,he=ge-1,Ce=re+1;re<ge;re++,he++,Ce++)he===ge&&(he=0),Ce===ge&&(Ce=0),H[re]=$(W[re],W[he],W[Ce]);let ee=[],_e,Ee=H.concat();for(let re=0,ge=V;re<ge;re++){let he=B[re];_e=[];for(let Ce=0,pe=he.length,Ge=pe-1,Fe=Ce+1;Ce<pe;Ce++,Ge++,Fe++)Ge===pe&&(Ge=0),Fe===pe&&(Fe=0),_e[Ce]=$(he[Ce],he[Ge],he[Fe]);ee.push(_e),Ee=Ee.concat(_e)}let Be;if(p===0)Be=Qn.triangulateShape(W,B);else{let re=[],ge=[];for(let he=0;he<p;he++){let Ce=he/p,pe=f*Math.cos(Ce*Math.PI/2),Ge=g*Math.sin(Ce*Math.PI/2)+_;for(let Fe=0,et=W.length;Fe<et;Fe++){let st=K(W[Fe],H[Fe],Ge);Oe(st.x,st.y,-pe),Ce===0&&re.push(st)}for(let Fe=0,et=V;Fe<et;Fe++){let st=B[Fe];_e=ee[Fe];let at=[];for(let F=0,Tt=st.length;F<Tt;F++){let Ze=K(st[F],_e[F],Ge);Oe(Ze.x,Ze.y,-pe),Ce===0&&at.push(Ze)}Ce===0&&ge.push(at)}}Be=Qn.triangulateShape(re,ge)}let te=Be.length,fe=g+_;for(let re=0;re<X;re++){let ge=h?K(R[re],Ee[re],fe):R[re];E?(x.copy(P.normals[0]).multiplyScalar(ge.x),T.copy(P.binormals[0]).multiplyScalar(ge.y),b.copy(C[0]).add(x).add(T),Oe(b.x,b.y,b.z)):Oe(ge.x,ge.y,0)}for(let re=1;re<=u;re++)for(let ge=0;ge<X;ge++){let he=h?K(R[ge],Ee[ge],fe):R[ge];E?(x.copy(P.normals[re]).multiplyScalar(he.x),T.copy(P.binormals[re]).multiplyScalar(he.y),b.copy(C[re]).add(x).add(T),Oe(b.x,b.y,b.z)):Oe(he.x,he.y,d/u*re)}for(let re=p-1;re>=0;re--){let ge=re/p,he=f*Math.cos(ge*Math.PI/2),Ce=g*Math.sin(ge*Math.PI/2)+_;for(let pe=0,Ge=W.length;pe<Ge;pe++){let Fe=K(W[pe],H[pe],Ce);Oe(Fe.x,Fe.y,d+he)}for(let pe=0,Ge=B.length;pe<Ge;pe++){let Fe=B[pe];_e=ee[pe];for(let et=0,st=Fe.length;et<st;et++){let at=K(Fe[et],_e[et],Ce);E?Oe(at.x,at.y+C[u-1].y,C[u-1].x+he):Oe(at.x,at.y,d+he)}}}we(),Ue();function we(){let re=s.length/3;if(h){let ge=0,he=X*ge;for(let Ce=0;Ce<te;Ce++){let pe=Be[Ce];gt(pe[2]+he,pe[1]+he,pe[0]+he)}ge=u+p*2,he=X*ge;for(let Ce=0;Ce<te;Ce++){let pe=Be[Ce];gt(pe[0]+he,pe[1]+he,pe[2]+he)}}else{for(let ge=0;ge<te;ge++){let he=Be[ge];gt(he[2],he[1],he[0])}for(let ge=0;ge<te;ge++){let he=Be[ge];gt(he[0]+X*u,he[1]+X*u,he[2]+X*u)}}n.addGroup(re,s.length/3-re,0)}function Ue(){let re=s.length/3,ge=0;Me(W,ge),ge+=W.length;for(let he=0,Ce=B.length;he<Ce;he++){let pe=B[he];Me(pe,ge),ge+=pe.length}n.addGroup(re,s.length/3-re,1)}function Me(re,ge){let he=re.length;for(;--he>=0;){let Ce=he,pe=he-1;pe<0&&(pe=re.length-1);for(let Ge=0,Fe=u+p*2;Ge<Fe;Ge++){let et=X*Ge,st=X*(Ge+1),at=ge+Ce+et,F=ge+pe+et,Tt=ge+pe+st,Ze=ge+Ce+st;He(at,F,Tt,Ze)}}}function Oe(re,ge,he){l.push(re),l.push(ge),l.push(he)}function gt(re,ge,he){Re(re),Re(ge),Re(he);let Ce=s.length/3,pe=v.generateTopUV(n,s,Ce-3,Ce-2,Ce-1);tt(pe[0]),tt(pe[1]),tt(pe[2])}function He(re,ge,he,Ce){Re(re),Re(ge),Re(Ce),Re(ge),Re(he),Re(Ce);let pe=s.length/3,Ge=v.generateSideWallUV(n,s,pe-6,pe-3,pe-2,pe-1);tt(Ge[0]),tt(Ge[1]),tt(Ge[3]),tt(Ge[1]),tt(Ge[2]),tt(Ge[3])}function Re(re){s.push(l[re*3+0]),s.push(l[re*3+1]),s.push(l[re*3+2])}function tt(re){r.push(re.x),r.push(re.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return yp(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new uc[s.type]().fromJSON(s)),new i(n,e.options)}},_p={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new de(r,a),new de(o,l),new de(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],d=e[n*3+2],h=e[s*3],f=e[s*3+1],g=e[s*3+2],_=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new de(a,1-l),new de(c,1-d),new de(h,1-g),new de(_,1-m)]:[new de(o,1-l),new de(u,1-d),new de(f,1-g),new de(p,1-m)]}};function yp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var zs=class i extends Nt{constructor(e=[new de(0,-.5),new de(.5,0),new de(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=nt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/t,d=new N,h=new de,f=new N,g=new N,_=new N,p=0,m=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:p=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,f.x=m*1,f.y=-p,f.z=m*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:p=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(g)}for(let v=0;v<=t;v++){let C=n+v*u*s,E=Math.sin(C),P=Math.cos(C);for(let T=0;T<=e.length-1;T++){d.x=e[T].x*E,d.y=e[T].y,d.z=e[T].x*P,a.push(d.x,d.y,d.z),h.x=v/t,h.y=T/(e.length-1),o.push(h.x,h.y);let x=l[3*T+0]*E,b=l[3*T+1],L=l[3*T+0]*P;c.push(x,b,L)}}for(let v=0;v<t;v++)for(let C=0;C<e.length-1;C++){let E=C+v*e.length,P=E,T=E+e.length,x=E+e.length+1,b=E+1;r.push(P,T,b),r.push(x,b,T)}this.setIndex(r),this.setAttribute("position",new ut(a,3)),this.setAttribute("uv",new ut(o,2)),this.setAttribute("normal",new ut(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Mn=class i extends Nt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,d=e/o,h=t/l,f=[],g=[],_=[],p=[];for(let m=0;m<u;m++){let v=m*h-a;for(let C=0;C<c;C++){let E=C*d-r;g.push(E,-v,0),_.push(0,0,1),p.push(C/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let C=v+c*m,E=v+c*(m+1),P=v+1+c*(m+1),T=v+1+c*m;f.push(C,E,T),f.push(E,P,T)}this.setIndex(f),this.setAttribute("position",new ut(g,3)),this.setAttribute("normal",new ut(_,3)),this.setAttribute("uv",new ut(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Gr=class i extends Nt{constructor(e=new Li([new de(0,.5),new de(-.5,-.5),new de(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new ut(s,3)),this.setAttribute("normal",new ut(r,3)),this.setAttribute("uv",new ut(a,2));function c(u){let d=s.length/3,h=u.extractPoints(t),f=h.shape,g=h.holes;Qn.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){let v=g[p];Qn.isClockWise(v)===!0&&(g[p]=v.reverse())}let _=Qn.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){let v=g[p];f=f.concat(v)}for(let p=0,m=f.length;p<m;p++){let v=f[p];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let p=0,m=_.length;p<m;p++){let v=_[p],C=v[0]+d,E=v[1]+d,P=v[2]+d;n.push(C,E,P),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Sp(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function Sp(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Ki=class i extends Nt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],d=new N,h=new N,f=[],g=[],_=[],p=[];for(let m=0;m<=n;m++){let v=[],C=m/n,E=a+C*o,P=e*Math.cos(E),T=Math.sqrt(e*e-P*P),x=0;m===0&&a===0?x=.5/t:m===n&&l===Math.PI&&(x=-.5/t);for(let b=0;b<=t;b++){let L=b/t,R=s+L*r;d.x=-T*Math.cos(R),d.y=P,d.z=T*Math.sin(R),g.push(d.x,d.y,d.z),h.copy(d).normalize(),_.push(h.x,h.y,h.z),p.push(L+x,1-C),v.push(c++)}u.push(v)}for(let m=0;m<n;m++)for(let v=0;v<t;v++){let C=u[m][v+1],E=u[m][v],P=u[m+1][v],T=u[m+1][v+1];(m!==0||a>0)&&f.push(C,E,T),(m!==n-1||l<Math.PI)&&f.push(E,P,T)}this.setIndex(f),this.setAttribute("position",new ut(g,3)),this.setAttribute("normal",new ut(_,3)),this.setAttribute("uv",new ut(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Si=class i extends Nt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],d=[],h=new N,f=new N,g=new N;for(let _=0;_<=n;_++){let p=a+_/n*o;for(let m=0;m<=s;m++){let v=m/s*r;f.x=(e+t*Math.cos(p))*Math.cos(v),f.y=(e+t*Math.cos(p))*Math.sin(v),f.z=t*Math.sin(p),c.push(f.x,f.y,f.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),g.subVectors(f,h).normalize(),u.push(g.x,g.y,g.z),d.push(m/s),d.push(_/n)}}for(let _=1;_<=n;_++)for(let p=1;p<=s;p++){let m=(s+1)*_+p-1,v=(s+1)*(_-1)+p-1,C=(s+1)*(_-1)+p,E=(s+1)*_+p;l.push(m,v,E),l.push(v,C,E)}this.setIndex(l),this.setAttribute("position",new ut(c,3)),this.setAttribute("normal",new ut(u,3)),this.setAttribute("uv",new ut(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function ss(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(th(s))s.isRenderTargetTexture?(Xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(th(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function jt(i){let e={};for(let t=0;t<i.length;t++){let n=ss(i[t]);for(let s in n)e[s]=n[s]}return e}function th(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function vp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function qc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var _l={clone:ss,merge:jt},Mp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xt=class extends xi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mp,this.fragmentShader=bp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ss(e.uniforms),this.uniformsGroups=vp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Je().setHex(s.value);break;case"v2":this.uniforms[n].value=new de().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new St().fromArray(s.value);break;case"m3":this.uniforms[n].value=new $e().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ct().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},xo=class extends Xt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Fi=class extends xi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gl,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},vi=class extends Fi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new de(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Je(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Je(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Je(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return nt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Rn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Rn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var _o=class extends xi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ih,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},yo=class extends xi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Es(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Xa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ni=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},So=class extends Ni{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ac,endingEnd:ac}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case oc:r=e,o=2*t-n;break;case lc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case oc:a=e,l=2*n-t;break;case lc:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),_=g*g,p=_*g,m=-h*p+2*h*_-h*g,v=(1+h)*p+(-1.5-2*h)*_+(-.5+h)*g+1,C=(-1-f)*p+(1.5+f)*_+.5*g,E=f*p-f*_;for(let P=0;P!==o;++P)r[P]=m*a[u+P]+v*a[c+P]+C*a[l+P]+E*a[d+P];return r}},vo=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}},Mo=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},bo=class extends Ni{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let g=(n-t)/(s-t),_=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*_+a[l+p]*g;return r}let h=o*2,f=e-1;for(let g=0;g!==o;++g){let _=a[c+g],p=a[l+g],m=f*h+g*2,v=d[m],C=d[m+1],E=e*h+g*2,P=u[E],T=u[E+1],x=Tp(n,t,v,P,s);r[g]=Qh(x,_,C,T,p)}return r}};function Qh(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Ap(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Tp(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Qh(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Ap(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var bn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Es(t,this.TimeBufferType),this.values=Es(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Es(e.times,Array),values:Es(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Xa(e.settings)&&(n.settings={inTangents:Es(e.settings.inTangents,Array),outTangents:Es(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Mo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new So(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new bo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case xr:t=this.InterpolantFactoryMethodDiscrete;break;case ro:t=this.InterpolantFactoryMethodLinear;break;case Za:t=this.InterpolantFactoryMethodSmooth;break;case rc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Xe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xr;case this.InterpolantFactoryMethodLinear:return ro;case this.InterpolantFactoryMethodSmooth:return Za;case this.InterpolantFactoryMethodBezier:return rc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Xa(this.settings)&&(nh(this.settings.inTangents,e),nh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Xa(this.settings)&&(ih(this.settings.inTangents,e),ih(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(We("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(We("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){We("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){We("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&df(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){We("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Za,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,h=d-n,f=d+n;for(let g=0;g!==n;++g){let _=t[d+g];if(_!==t[h+g]||_!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,h=a*n;for(let f=0;f!==n;++f)t[h+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Xa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function nh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function ih(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}bn.prototype.ValueTypeName="";bn.prototype.TimeBufferType=Float32Array;bn.prototype.ValueBufferType=Float32Array;bn.prototype.DefaultInterpolation=ro;var Ui=class extends bn{constructor(e,t,n){super(e,t,n)}};Ui.prototype.ValueTypeName="bool";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=xr;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Ao=class extends bn{constructor(e,t,n,s){super(e,t,n,s)}};Ao.prototype.ValueTypeName="color";var To=class extends bn{constructor(e,t,n,s){super(e,t,n,s)}};To.prototype.ValueTypeName="number";var Eo=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)Pn.slerpFlat(r,0,a,c-o,a,c,l);return r}},zr=class extends bn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Eo(this.times,this.values,this.getValueSize(),e)}};zr.prototype.ValueTypeName="quaternion";zr.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends bn{constructor(e,t,n){super(e,t,n)}};Bi.prototype.ValueTypeName="string";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=xr;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var wo=class extends bn{constructor(e,t,n,s){super(e,t,n,s)}};wo.prototype.ValueTypeName="vector";var Co=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},jh=new Co,Ro=class{constructor(e){this.manager=e!==void 0?e:jh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ro.DEFAULT_MATERIAL_NAME="__DEFAULT";var kr=class extends Wt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var sc=new ct,sh=new N,rh=new N,Wr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.mapType=fn,this.map=null,this.mapPass=null,this.matrix=new ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Di,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;sh.setFromMatrixPosition(e.matrixWorld),t.position.copy(sh),rh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(rh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){sc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(sc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Is||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(sc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},qa=new N,Ya=new Pn,$n=new N,Xr=class extends Wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=Cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(qa,Ya,$n),$n.x===1&&$n.y===1&&$n.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qa,Ya,$n.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(qa,Ya,$n),$n.x===1&&$n.y===1&&$n.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qa,Ya,$n.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Pi=new N,ah=new de,oh=new de,Qt=class extends Xr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Fs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(fr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fs*2*Math.atan(Math.tan(fr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z)}getViewSize(e,t){return this.getViewBounds(e,ah,oh),t.subVectors(oh,ah)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(fr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var pc=class extends Wr{constructor(){super(new Qt(90,1,.5,500)),this.isPointLightShadow=!0}},qr=class extends kr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new pc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Yr=class extends Xr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},mc=class extends Wr{constructor(){super(new Yr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ks=class extends kr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.target=new Wt,this.shadow=new mc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ws=-90,Cs=1,Ws=class extends Wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qt(ws,Cs,e,t);s.layers=this.layers,this.add(s);let r=new Qt(ws,Cs,e,t);r.layers=this.layers,this.add(r);let a=new Qt(ws,Cs,e,t);a.layers=this.layers,this.add(a);let o=new Qt(ws,Cs,e,t);o.layers=this.layers,this.add(o);let l=new Qt(ws,Cs,e,t);l.layers=this.layers,this.add(l);let c=new Qt(ws,Cs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Cn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Is)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Po=class extends Qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Yc="\\[\\]\\.:\\/",Ep=new RegExp("["+Yc+"]","g"),Jc="[^"+Yc+"]",wp="[^"+Yc.replace("\\.","")+"]",Cp=/((?:WC+[\/:])*)/.source.replace("WC",Jc),Rp=/(WCOD+)?/.source.replace("WCOD",wp),Pp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jc),Dp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jc),Ip=new RegExp("^"+Cp+Rp+Pp+Dp+"$"),Lp=["material","materials","bones","map"],Ja=["__proto__","constructor","prototype"],gc=class{constructor(e,t,n){let s=n||At.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},At=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ep,"")}static parseTrackName(e){let t=Ip.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Lp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Xe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ja.includes(n)||Ja.includes(t.objectIndex)||Ja.includes(s)||Ja.includes(r)){We("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){We("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){We("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){We("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){We("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){We("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;We("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){We("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};At.Composite=gc;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var k_=new Float32Array(1);var eu=class eu{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};eu.prototype.isMatrix2=!0;var xc=eu;function Zc(i,e,t,n){let s=Fp(n);switch(t){case Uc:return i*e;case Uo:return i*e/s.components*s.byteLength;case Bo:return i*e/s.components*s.byteLength;case Hi:return i*e*2/s.components*s.byteLength;case Oo:return i*e*2/s.components*s.byteLength;case Bc:return i*e*3/s.components*s.byteLength;case kn:return i*e*4/s.components*s.byteLength;case Vo:return i*e*4/s.components*s.byteLength;case Qr:case jr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ea:case ta:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Go:case ko:return Math.max(i,16)*Math.max(e,8)/4;case Ho:case zo:return Math.max(i,8)*Math.max(e,8)/2;case Wo:case Xo:case Yo:case Jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case qo:case na:case Zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $o:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ko:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Qo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case jo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case el:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case tl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case nl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case il:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case sl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case rl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case al:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ol:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ll:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case cl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ul:case hl:case dl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case fl:case pl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ia:case ml:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Fp(i){switch(i){case fn:case Ic:return{byteLength:1,components:1};case Ys:case Lc:case Tn:return{byteLength:2,components:1};case Fo:case No:return{byteLength:2,components:4};case zn:case Lo:case An:return{byteLength:4,components:1};case Fc:case Nc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function vd(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Up(i){let e=new WeakMap;function t(l,c){let u=l.array,d=l.usage,h=u.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,u,d),l.onUploadCallback();let g;if(u instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=i.HALF_FLOAT;else if(u instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=i.SHORT;else if(u instanceof Uint32Array)g=i.UNSIGNED_INT;else if(u instanceof Int32Array)g=i.INT;else if(u instanceof Int8Array)g=i.BYTE;else if(u instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let d=c.array,h=c.updateRanges;if(i.bindBuffer(u,l),h.length===0)i.bufferSubData(u,0,d);else{h.sort(s);let f=0;for(let g=1;g<h.length;g++){let _=h[f],p=h[g];p.start<=_.start+_.count+1?_.count=Math.max(_.count,p.start+p.count-_.start):(++f,h[f]=p)}h.length=f+1;for(let g=0,_=h.length;g<_;g++){let p=h[g];i.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var Bp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Op=`#ifdef USE_ALPHAHASH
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
#endif`,Vp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kp=`#ifdef USE_AOMAP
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
#endif`,Wp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xp=`#ifdef USE_BATCHING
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
#endif`,qp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$p=`#ifdef USE_IRIDESCENCE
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
#endif`,Kp=`#ifdef USE_BUMPMAP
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
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,em=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,im=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,sm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,rm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,am=`#define PI 3.141592653589793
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
} // validated`,om=`vec3 transformedNormal = objectNormal;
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
#endif`,lm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,um=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dm="gl_FragColor = linearToOutputTexel( gl_FragColor );",fm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pm=`#ifdef USE_ENVMAP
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
#endif`,mm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,gm=`#ifdef USE_ENVMAP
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
#endif`,xm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_m=`#ifdef USE_ENVMAP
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
#endif`,ym=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bm=`#ifdef USE_GRADIENTMAP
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
}`,Am=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Cm=`#ifdef USE_ANISOTROPY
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
#endif`,Rm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lm=`PhysicalMaterial material;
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
#endif`,Fm=`uniform sampler2D dfgLUT;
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
}`,Nm=`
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
#endif`,Um=`#if defined( RE_IndirectDiffuse )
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
#endif`,Bm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Om=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Vm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,km=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qm=`#if defined( USE_POINTS_UV )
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
#endif`,Ym=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$m=`#if defined( USE_MORPHCOLORS )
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
#endif`,Km=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qm=`#ifdef USE_MORPHTARGETS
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
#endif`,jm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,t0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,n0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,s0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,r0=`#ifdef USE_NORMALMAP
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
#endif`,a0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,o0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,l0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,c0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,u0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,h0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,d0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,f0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,p0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,m0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,g0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,x0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,y0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,S0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,v0=`float getShadowMask() {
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
}`,M0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,b0=`#ifdef USE_SKINNING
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
#endif`,A0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,T0=`#ifdef USE_SKINNING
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
#endif`,E0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,w0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,C0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,R0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,P0=`#ifdef USE_TRANSMISSION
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
#endif`,D0=`#ifdef USE_TRANSMISSION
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
#endif`,I0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,U0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,B0=`uniform sampler2D t2D;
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
}`,O0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V0=`uniform float backgroundBlurriness;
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
}`,H0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,G0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z0=`#include <common>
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
}`,k0=`#if DEPTH_PACKING == 3200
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
}`,W0=`#define DISTANCE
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
}`,X0=`#define DISTANCE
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
}`,q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Y0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J0=`uniform float scale;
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
}`,Z0=`uniform vec3 diffuse;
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
}`,$0=`#include <common>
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
}`,K0=`uniform vec3 diffuse;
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
}`,Q0=`#define LAMBERT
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
}`,j0=`#define LAMBERT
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
}`,eg=`#define MATCAP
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
}`,tg=`#define MATCAP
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
}`,ng=`#define NORMAL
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
}`,ig=`#define NORMAL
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
}`,sg=`#define PHONG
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
}`,rg=`#define PHONG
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
}`,ag=`#define STANDARD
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
}`,og=`#define STANDARD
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
}`,lg=`#define TOON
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
}`,cg=`#define TOON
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
}`,ug=`uniform float size;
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
}`,hg=`uniform vec3 diffuse;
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
}`,dg=`#include <common>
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
}`,fg=`uniform vec3 color;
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
}`,pg=`uniform float rotation;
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
}`,mg=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:Bp,alphahash_pars_fragment:Op,alphamap_fragment:Vp,alphamap_pars_fragment:Hp,alphatest_fragment:Gp,alphatest_pars_fragment:zp,aomap_fragment:kp,aomap_pars_fragment:Wp,batching_pars_vertex:Xp,batching_vertex:qp,begin_vertex:Yp,beginnormal_vertex:Jp,bsdfs:Zp,iridescence_fragment:$p,bumpmap_pars_fragment:Kp,clipping_planes_fragment:Qp,clipping_planes_pars_fragment:jp,clipping_planes_pars_vertex:em,clipping_planes_vertex:tm,color_fragment:nm,color_pars_fragment:im,color_pars_vertex:sm,color_vertex:rm,common:am,defaultnormal_vertex:om,displacementmap_pars_vertex:lm,displacementmap_vertex:cm,emissivemap_fragment:um,emissivemap_pars_fragment:hm,colorspace_fragment:dm,colorspace_pars_fragment:fm,envmap_fragment:pm,envmap_common_pars_fragment:mm,envmap_pars_fragment:gm,envmap_pars_vertex:xm,envmap_physical_pars_fragment:Cm,envmap_vertex:_m,fog_vertex:ym,fog_pars_vertex:Sm,fog_fragment:vm,fog_pars_fragment:Mm,gradientmap_pars_fragment:bm,lightmap_pars_fragment:Am,lights_lambert_fragment:Tm,lights_lambert_pars_fragment:Em,lights_pars_begin:wm,lights_toon_fragment:Rm,lights_toon_pars_fragment:Pm,lights_phong_fragment:Dm,lights_phong_pars_fragment:Im,lights_physical_fragment:Lm,lights_physical_pars_fragment:Fm,lights_fragment_begin:Nm,lights_fragment_maps:Um,lights_fragment_end:Bm,lightprobes_pars_fragment:Om,logdepthbuf_fragment:Vm,logdepthbuf_pars_fragment:Hm,logdepthbuf_pars_vertex:Gm,logdepthbuf_vertex:zm,map_fragment:km,map_pars_fragment:Wm,map_particle_fragment:Xm,map_particle_pars_fragment:qm,metalnessmap_fragment:Ym,metalnessmap_pars_fragment:Jm,morphinstance_vertex:Zm,morphcolor_vertex:$m,morphnormal_vertex:Km,morphtarget_pars_vertex:Qm,morphtarget_vertex:jm,normal_fragment_begin:e0,normal_fragment_maps:t0,normal_pars_fragment:n0,normal_pars_vertex:i0,normal_vertex:s0,normalmap_pars_fragment:r0,clearcoat_normal_fragment_begin:a0,clearcoat_normal_fragment_maps:o0,clearcoat_pars_fragment:l0,iridescence_pars_fragment:c0,opaque_fragment:u0,packing:h0,premultiplied_alpha_fragment:d0,project_vertex:f0,dithering_fragment:p0,dithering_pars_fragment:m0,roughnessmap_fragment:g0,roughnessmap_pars_fragment:x0,shadowmap_pars_fragment:_0,shadowmap_pars_vertex:y0,shadowmap_vertex:S0,shadowmask_pars_fragment:v0,skinbase_vertex:M0,skinning_pars_vertex:b0,skinning_vertex:A0,skinnormal_vertex:T0,specularmap_fragment:E0,specularmap_pars_fragment:w0,tonemapping_fragment:C0,tonemapping_pars_fragment:R0,transmission_fragment:P0,transmission_pars_fragment:D0,uv_pars_fragment:I0,uv_pars_vertex:L0,uv_vertex:F0,worldpos_vertex:N0,background_vert:U0,background_frag:B0,backgroundCube_vert:O0,backgroundCube_frag:V0,cube_vert:H0,cube_frag:G0,depth_vert:z0,depth_frag:k0,distance_vert:W0,distance_frag:X0,equirect_vert:q0,equirect_frag:Y0,linedashed_vert:J0,linedashed_frag:Z0,meshbasic_vert:$0,meshbasic_frag:K0,meshlambert_vert:Q0,meshlambert_frag:j0,meshmatcap_vert:eg,meshmatcap_frag:tg,meshnormal_vert:ng,meshnormal_frag:ig,meshphong_vert:sg,meshphong_frag:rg,meshphysical_vert:ag,meshphysical_frag:og,meshtoon_vert:lg,meshtoon_frag:cg,points_vert:ug,points_frag:hg,shadow_vert:dg,shadow_frag:fg,sprite_vert:pg,sprite_frag:mg},oa=class extends rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Pr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Sn(5,5,5),r=new Xt({name:"CubemapFromEquirect",uniforms:ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:Qi});r.uniforms.tEquirect.value=t;let a=new It(s,r),o=t.minFilter;return t.minFilter===ts&&(t.minFilter=nn),new Ws(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},vl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ws(1,10,null),this._boxMesh=new It(new Sn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Mi||e.mapping===Vi?(this._cubemapMaterial===null&&(this._cubemapMaterial=td(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ed(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=td(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ed(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ml(i,e,t){return new oa(i,{minFilter:ts,generateMipmaps:e,type:Tn,colorSpace:_r,depthBuffer:t})}function $s(i,e,t){return new Xt({name:i,uniforms:e,vertexShader:it.cube_vert,fragmentShader:t,side:an,blending:Qi,depthTest:!1,depthWrite:!1})}function ed(i){return $s(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function td(i){return $s(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var gg=256,nd=256,xg=512,iu=class{constructor(e){this._cubeMapGenerator=new vl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(sa(6/r),16),gg),o=Math.min(2*a,nd),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Ml(a,!1,!1),n.texture.minFilter=nn);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=_g());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Mi||e.mapping===Vi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(sa(s),nd),xg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ml(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function _g(){return $s("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Te={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},ri={basic:{uniforms:jt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:jt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Je(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:jt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:jt([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:jt([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new Je(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:jt([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:jt([Te.points,Te.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:jt([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:jt([Te.common,Te.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:jt([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:jt([Te.sprite,Te.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:jt([Te.common,Te.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:jt([Te.lights,Te.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};ri.physical={uniforms:jt([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var yl={r:0,b:0,g:0},yg=new ct,Md=new $e;Md.set(-1,0,0,0,1,0,0,0,1);function Sg(i,e,t,n,s,r){let a=new Je(0),o=s===!0?0:1,l,c,u=null,d=0,h=null,f=new WeakMap,g=null;function _(P){let T=P.isScene===!0?P.background:null;if(T&&T.isTexture){let x=T.mapping;(x===Mi||x===Vi||x===$r||x===Kr)&&P.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=p(P):T=e.get(T)}return T}function p(P){let T=P.background,x=f.get(P);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(P,x));let b=P.backgroundBlurriness;if(x.texture!==T||x.version!==T.pmremVersion||x.blurriness!==b){let L=T.image;if(!(L&&(T.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;g===null&&(g=new iu(i)),x.renderTarget=g.fromTexture(T,b,x.renderTarget),x.texture!==T&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),T.addEventListener("dispose",x.onTextureDispose),x.texture=T),x.version=T.pmremVersion,x.blurriness=b}return x.renderTarget.texture}function m(P){let T=!1,x=_(P);x===null?C(a,o):x&&x.isColor&&(C(x,1),T=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(P,T){let x=_(T);x&&x.isCubeTexture?(c===void 0&&(c=new It(new Sn(1,1,1),new Xt({name:"BackgroundCubeMaterial",uniforms:ss(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,L,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(yg.makeRotationFromEuler(T.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Md),c.material.toneMapped=lt.getTransfer(x.colorSpace)!==xt,(u!==x||d!==x.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,h=i.toneMapping),c.layers.enableAll(),P.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new It(new Mn(2,2),new Xt({name:"BackgroundMaterial",uniforms:ss(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=lt.getTransfer(x.colorSpace)!==xt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,d=x.version,h=i.toneMapping),l.layers.enableAll(),P.unshift(l,l.geometry,l.material,0,0,null))}function C(P,T){P.getRGB(yl,qc(i)),t.buffers.color.setClear(yl.r,yl.g,yl.b,T,r)}function E(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(P,T=1){a.set(P),o=T,C(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(P){o=P,C(a,o)},render:m,addToRenderList:v,dispose:E}}function vg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(B,O,U,V,W){let K=!1,X=d(B,V,U,O);r!==X&&(r=X,c(r.object)),K=f(B,V,U,W),K&&g(B,V,U,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,E(B,O,U,V),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return i.createVertexArray()}function c(B){return i.bindVertexArray(B)}function u(B){return i.deleteVertexArray(B)}function d(B,O,U,V){let W=V.wireframe===!0,K=n[O.id];K===void 0&&(K={},n[O.id]=K);let X=B.isInstancedMesh===!0?B.id:0,$=K[X];$===void 0&&($={},K[X]=$);let H=$[U.id];H===void 0&&(H={},$[U.id]=H);let ee=H[W];return ee===void 0&&(ee=h(l()),H[W]=ee),ee}function h(B){let O=[],U=[],V=[];for(let W=0;W<t;W++)O[W]=0,U[W]=0,V[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:U,attributeDivisors:V,object:B,attributes:{},index:null}}function f(B,O,U,V){let W=r.attributes,K=O.attributes,X=0,$=U.getAttributes();for(let H in $)if($[H].location>=0){let _e=W[H],Ee=K[H];if(Ee===void 0&&(H==="instanceMatrix"&&B.instanceMatrix&&(Ee=B.instanceMatrix),H==="instanceColor"&&B.instanceColor&&(Ee=B.instanceColor)),_e===void 0||_e.attribute!==Ee||Ee&&_e.data!==Ee.data)return!0;X++}return r.attributesNum!==X||r.index!==V}function g(B,O,U,V){let W={},K=O.attributes,X=0,$=U.getAttributes();for(let H in $)if($[H].location>=0){let _e=K[H];_e===void 0&&(H==="instanceMatrix"&&B.instanceMatrix&&(_e=B.instanceMatrix),H==="instanceColor"&&B.instanceColor&&(_e=B.instanceColor));let Ee={};Ee.attribute=_e,_e&&_e.data&&(Ee.data=_e.data),W[H]=Ee,X++}r.attributes=W,r.attributesNum=X,r.index=V}function _(){let B=r.newAttributes;for(let O=0,U=B.length;O<U;O++)B[O]=0}function p(B){m(B,0)}function m(B,O){let U=r.newAttributes,V=r.enabledAttributes,W=r.attributeDivisors;U[B]=1,V[B]===0&&(i.enableVertexAttribArray(B),V[B]=1),W[B]!==O&&(i.vertexAttribDivisor(B,O),W[B]=O)}function v(){let B=r.newAttributes,O=r.enabledAttributes;for(let U=0,V=O.length;U<V;U++)O[U]!==B[U]&&(i.disableVertexAttribArray(U),O[U]=0)}function C(B,O,U,V,W,K,X){X===!0?i.vertexAttribIPointer(B,O,U,W,K):i.vertexAttribPointer(B,O,U,V,W,K)}function E(B,O,U,V){_();let W=V.attributes,K=U.getAttributes(),X=O.defaultAttributeValues;for(let $ in K){let H=K[$];if(H.location>=0){let ee=W[$];if(ee===void 0&&($==="instanceMatrix"&&B.instanceMatrix&&(ee=B.instanceMatrix),$==="instanceColor"&&B.instanceColor&&(ee=B.instanceColor)),ee!==void 0){let _e=ee.normalized,Ee=ee.itemSize,Be=e.get(ee);if(Be===void 0)continue;let te=Be.buffer,fe=Be.type,we=Be.bytesPerElement,Ue=fe===i.INT||fe===i.UNSIGNED_INT||ee.gpuType===Lo;if(ee.isInterleavedBufferAttribute){let Me=ee.data,Oe=Me.isInterleavedBuffer===!0?Me.stride:Me.itemSize,gt=ee.offset;if(Me.isInstancedInterleavedBuffer||Me.isInstancedBufferAttribute){for(let He=0;He<H.locationSize;He++)m(H.location+He,Me.meshPerAttribute);B.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let He=0;He<H.locationSize;He++)p(H.location+He);i.bindBuffer(i.ARRAY_BUFFER,te);for(let He=0;He<H.locationSize;He++)C(H.location+He,Ee/H.locationSize,fe,_e,Oe*we,(gt+Ee/H.locationSize*He)*we,Ue)}else{if(ee.isInstancedBufferAttribute){for(let Me=0;Me<H.locationSize;Me++)m(H.location+Me,ee.meshPerAttribute);B.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let Me=0;Me<H.locationSize;Me++)p(H.location+Me);i.bindBuffer(i.ARRAY_BUFFER,te);for(let Me=0;Me<H.locationSize;Me++)C(H.location+Me,Ee/H.locationSize,fe,_e,Ee*we,Ee/H.locationSize*Me*we,Ue)}}else if(X!==void 0){let _e=X[$];if(_e!==void 0)switch(_e.length){case 2:i.vertexAttrib2fv(H.location,_e);break;case 3:i.vertexAttrib3fv(H.location,_e);break;case 4:i.vertexAttrib4fv(H.location,_e);break;default:i.vertexAttrib1fv(H.location,_e)}}}}v()}function P(){L();for(let B in n){let O=n[B];for(let U in O){let V=O[U];for(let W in V){let K=V[W];for(let X in K)u(K[X].object),delete K[X];delete V[W]}}delete n[B]}}function T(B){if(n[B.id]===void 0)return;let O=n[B.id];for(let U in O){let V=O[U];for(let W in V){let K=V[W];for(let X in K)u(K[X].object),delete K[X];delete V[W]}}delete n[B.id]}function x(B){for(let O in n){let U=n[O];for(let V in U){let W=U[V];if(W[B.id]===void 0)continue;let K=W[B.id];for(let X in K)u(K[X].object),delete K[X];delete W[B.id]}}}function b(B){for(let O in n){let U=n[O],V=B.isInstancedMesh===!0?B.id:0,W=U[V];if(W!==void 0){for(let K in W){let X=W[K];for(let $ in X)u(X[$].object),delete X[$];delete W[K]}delete U[V],Object.keys(U).length===0&&delete n[O]}}}function L(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:R,dispose:P,releaseStatesOfGeometry:T,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:p,disableUnusedAttributes:v}}function Mg(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function bg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==kn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let b=x===Tn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==fn&&x!==An&&!b&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Xe("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Xe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:C,maxFragmentUniforms:E,maxSamples:P,samples:T}}function Ag(i){let e=this,t=null,n=0,s=!1,r=!1,a=new yn,o=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||s;return s=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let g=d.clippingPlanes,_=d.clipIntersection,p=d.clipShadows,m=i.get(d);if(!s||g===null||g.length===0||r&&!p)r?u(null):c();else{let v=r?0:n,C=v*4,E=m.clippingState||null;l.value=E,E=u(g,h,C,f);for(let P=0;P!==C;++P)E[P]=t[P];m.clippingState=E,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,g){let _=d!==null?d.length:0,p=null;if(_!==0){if(p=l.value,g!==!0||p===null){let m=f+_*4,v=h.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let C=0,E=f;C!==_;++C,E+=4)a.copy(d[C]).applyMatrix4(v,o),a.normal.toArray(p,E),p[E+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}var id=256,Tg=3,Eg=20,bd=256,Ad=16,wg=3,Cg=new N,Rg=new Je,Zs=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new vl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Cg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(Rg));let p=new Ws(n,s,u);return p.position.copy(o),p.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=g,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(id,sa(e))}_fromTexture(e,t){e.mapping===Mi||e.mapping===Vi?this._setSize(e.image.length===0?id:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ml(e,!1,!1),n=Math.log2(e)-Tg;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ml(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Pg(),this._integrationMaterial=Dg());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Ad);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-wg)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(bd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ig());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Pg(){return $s("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${bd}u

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
	`)}function Dg(){return $s("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ad}},`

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
	`)}function Ig(){return $s("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Eg}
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
	`)}function Lg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===$r||f===Kr)if(e.has(h)){let g=e.get(h).texture;return o(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let _=new oa(g.height);return _.fromEquirectangularTexture(i,h),e.set(h,_),h.addEventListener("dispose",c),o(_.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,g=f===$r||f===Kr,_=f===Mi||f===Vi;if(g||_){let p=t.get(h),m=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new Zs(i)),p=g?n.fromEquirectangular(h,p):n.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),p.texture;if(p!==void 0)return p.texture;{let v=h.image;return g&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new Zs(i)),p=g?n.fromEquirectangular(h):n.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),h.addEventListener("dispose",u),p.texture):null}}}return h}function o(h,f){return f===$r?h.mapping=Mi:f===Kr&&(h.mapping=Vi),h}function l(h){let f=0,g=6;for(let _=0;_<g;_++)h[_]!==void 0&&f++;return f===g}function c(h){let f=h.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Fg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Rn("WebGLRenderer: "+n+" extension not supported."),s}}}function Ng(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let _=r.get(g);_&&(e.remove(_),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function u(g){let _=g.attributes;for(let p in _)e.update(_[p],i.ARRAY_BUFFER)}function d(g){let _=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let v=_!==null?_.count:p.count-1,C=p.count>=65535?Er:Tr,E=new C(Math.ceil(v/3)*6,1),P=E.array;if(_!==null){let x=_.array;m=_.version;for(let b=0,L=0;b<v;b+=3){let R=x[b+0],B=x[b+1],O=x[b+2];P[L++]=R,P[L++]=B,P[L++]=B,P[L++]=O,P[L++]=O,P[L++]=R}}else{m=p.version;for(let x=0,b=0;x<v;x+=3){let L=x+0,R=x+1,B=x+2;P[b++]=L,P[b++]=R,P[b++]=R,P[b++]=B,P[b++]=B,P[b++]=L}}E.version=m;let T=r.get(g);T&&e.remove(T),r.set(g,E)}function h(g){let _=r.get(g);if(_){let p=g.index;p!==null&&_.version<p.version&&d(g)}else d(g);return r.get(g)}function f(){for(let g in s){let _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function Ug(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){i.drawElements(n,h,r,d*a),t.update(h,n,1)}function c(d,h,f){f!==0&&(i.drawElementsInstanced(n,h,r,d*a,f),t.update(h,n,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,f);let _=0;for(let p=0;p<f;p++)_+=h[p];t.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Bg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:We("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Og(i,e,t){let n=new WeakMap,s=new St;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==d){let L=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",L)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],C=0;f===!0&&(C=1),g===!0&&(C=2),_===!0&&(C=3);let E=o.attributes.position.count*C,P=1;E>e.maxTextureSize&&(P=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let T=new Float32Array(E*P*4*d),x=new vr(T,E,P,d);x.type=An,x.needsUpdate=!0;let b=C*4;for(let R=0;R<d;R++){let B=p[R],O=m[R],U=v[R],V=E*P*4*R;for(let W=0;W<B.count;W++){let K=W*b;f===!0&&(s.fromBufferAttribute(B,W),T[V+K+0]=s.x,T[V+K+1]=s.y,T[V+K+2]=s.z,T[V+K+3]=0),g===!0&&(s.fromBufferAttribute(O,W),T[V+K+4]=s.x,T[V+K+5]=s.y,T[V+K+6]=s.z,T[V+K+7]=0),_===!0&&(s.fromBufferAttribute(U,W),T[V+K+8]=s.x,T[V+K+9]=s.y,T[V+K+10]=s.z,T[V+K+11]=U.itemSize===4?s.w:1)}}h={count:d,texture:x,size:new de(E,P)},n.set(o,h),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Vg(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var Hg={[Ac]:"LINEAR_TONE_MAPPING",[Tc]:"REINHARD_TONE_MAPPING",[Ec]:"CINEON_TONE_MAPPING",[Zr]:"ACES_FILMIC_TONE_MAPPING",[Cc]:"AGX_TONE_MAPPING",[Rc]:"NEUTRAL_TONE_MAPPING",[wc]:"CUSTOM_TONE_MAPPING"};function Gg(i,e,t,n,s,r){let a=new rn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Nt;u.setAttribute("position",new ut([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ut([0,2,0,0,2,0],2));let d=new xo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new It(u,d),f=new Yr(-1,1,1,-1,0,1),g=null,_=null,p=!1,m,v=null,C=[],E=!1,P=performance.now();this.setSize=function(T,x){a.setSize(T,x),o!==null&&o.setSize(T,x),l!==null&&l.setSize(T,x);for(let b=0;b<C.length;b++){let L=C[b];L.setSize&&L.setSize(T,x)}},this.setEffects=function(T){C=T,E=C.length>0&&C[0].isRenderPass===!0;let x=a.width,b=a.height;C.length>0&&o===null&&(o=new rn(x,b,{type:Tn,depthBuffer:!1,stencilBuffer:!1}),l=new rn(x,b,{type:Tn,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&C.some(R=>R.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&c===null&&(c=new _i(x,b),r===!0&&(c.format=ii,c.type=ns)),a.dispose(),a.depthTexture=L?c:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let R=0;R<C.length;R++){let B=C[R];B.setSize&&B.setSize(x,b),L&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(c)}},this.begin=function(T,x){if(p||T.toneMapping===ni&&C.length===0)return!1;if(v=x,x!==null){let b=x.width,L=x.height;(a.width!==b||a.height!==L)&&this.setSize(b,L)}return E===!1&&T.setRenderTarget(a),m=T.toneMapping,T.toneMapping=ni,!0},this.hasRenderPass=function(){return E},this.end=function(T){T.toneMapping=m,p=!0;let x=performance.now(),b=(x-P)/1e3;P=x;let L=a,R=o;for(let B=0;B<C.length;B++){let O=C[B];O.enabled!==!1&&(O.render(T,R,L,b),O.needsSwap!==!1&&(L=R,R=R===o?l:o))}if(g!==T.outputColorSpace||_!==T.toneMapping){g=T.outputColorSpace,_=T.toneMapping,d.defines={},lt.getTransfer(g)===xt&&(d.defines.SRGB_TRANSFER="");let B=Hg[_];B&&(d.defines[B]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=L.texture,T.setRenderTarget(v),T.render(h,f),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Td=new sn,Ed=new _i(1,1),wd=new Ir(1),Cd=new vr,Rd=new lo,Pd=new Pr,sd=[],rd=[],ad=new Float32Array(16),od=new Float32Array(9),ld=new Float32Array(4);function Ks(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=sd[s];if(r===void 0&&(r=new Float32Array(s),sd[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Ot(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Vt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Al(i,e){let t=rd[e];t===void 0&&(t=new Int32Array(e),rd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function zg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function kg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2fv(this.addr,e),Vt(t,e)}}function Wg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ot(t,e))return;i.uniform3fv(this.addr,e),Vt(t,e)}}function Xg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4fv(this.addr,e),Vt(t,e)}}function qg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Vt(t,e)}else{if(Ot(t,n))return;ld.set(n),i.uniformMatrix2fv(this.addr,!1,ld),Vt(t,n)}}function Yg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Vt(t,e)}else{if(Ot(t,n))return;od.set(n),i.uniformMatrix3fv(this.addr,!1,od),Vt(t,n)}}function Jg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Vt(t,e)}else{if(Ot(t,n))return;ad.set(n),i.uniformMatrix4fv(this.addr,!1,ad),Vt(t,n)}}function Zg(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function $g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2iv(this.addr,e),Vt(t,e)}}function Kg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3iv(this.addr,e),Vt(t,e)}}function Qg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4iv(this.addr,e),Vt(t,e)}}function jg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ex(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2uiv(this.addr,e),Vt(t,e)}}function tx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3uiv(this.addr,e),Vt(t,e)}}function nx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4uiv(this.addr,e),Vt(t,e)}}function Tl(i){return i.version===0&&(i.compareFunction=Hc,i.needsUpdate=!0),i}function ix(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Tl(Ed):r=Td,t.setTexture2D(e||r,s)}function sx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Rd,s)}function rx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Tl(wd):r=Pd,t.setTextureCube(e||r,s)}function ax(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Cd,s)}function ox(i){switch(i){case 5126:return zg;case 35664:return kg;case 35665:return Wg;case 35666:return Xg;case 35674:return qg;case 35675:return Yg;case 35676:return Jg;case 5124:case 35670:return Zg;case 35667:case 35671:return $g;case 35668:case 35672:return Kg;case 35669:case 35673:return Qg;case 5125:return jg;case 36294:return ex;case 36295:return tx;case 36296:return nx;case 35678:case 36198:case 36298:case 36306:case 35682:return ix;case 35679:case 36299:case 36307:return sx;case 35680:case 36300:case 36308:case 36293:return rx;case 36289:case 36303:case 36311:case 36292:return ax}}function lx(i,e){i.uniform1fv(this.addr,e)}function cx(i,e){let t=Ks(e,this.size,2);i.uniform2fv(this.addr,t)}function ux(i,e){let t=Ks(e,this.size,3);i.uniform3fv(this.addr,t)}function hx(i,e){let t=Ks(e,this.size,4);i.uniform4fv(this.addr,t)}function dx(i,e){let t=Ks(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function fx(i,e){let t=Ks(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function px(i,e){let t=Ks(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function mx(i,e){i.uniform1iv(this.addr,e)}function gx(i,e){i.uniform2iv(this.addr,e)}function xx(i,e){i.uniform3iv(this.addr,e)}function _x(i,e){i.uniform4iv(this.addr,e)}function yx(i,e){i.uniform1uiv(this.addr,e)}function Sx(i,e){i.uniform2uiv(this.addr,e)}function vx(i,e){i.uniform3uiv(this.addr,e)}function Mx(i,e){i.uniform4uiv(this.addr,e)}function bx(i,e,t){let n=this.cache,s=e.length,r=Al(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Tl(Ed):a=Td;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Ax(i,e,t){let n=this.cache,s=e.length,r=Al(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Rd,r[a])}function Tx(i,e,t){let n=this.cache,s=e.length,r=Al(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Tl(wd):a=Pd;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Ex(i,e,t){let n=this.cache,s=e.length,r=Al(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Cd,r[a])}function wx(i){switch(i){case 5126:return lx;case 35664:return cx;case 35665:return ux;case 35666:return hx;case 35674:return dx;case 35675:return fx;case 35676:return px;case 5124:case 35670:return mx;case 35667:case 35671:return gx;case 35668:case 35672:return xx;case 35669:case 35673:return _x;case 5125:return yx;case 36294:return Sx;case 36295:return vx;case 36296:return Mx;case 35678:case 36198:case 36298:case 36306:case 35682:return bx;case 35679:case 36299:case 36307:return Ax;case 35680:case 36300:case 36308:case 36293:return Tx;case 36289:case 36303:case 36311:case 36292:return Ex}}var su=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ox(t.type)}},ru=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=wx(t.type)}},au=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},tu=/(\w+)(\])?(\[|\.)?/g;function cd(i,e){i.seq.push(e),i.map[e.id]=e}function Cx(i,e,t){let n=i.name,s=n.length;for(tu.lastIndex=0;;){let r=tu.exec(n),a=tu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){cd(t,c===void 0?new su(o,i,e):new ru(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new au(o),cd(t,d)),t=d}}}var Js=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Cx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function ud(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Rx=37297,Px=0;function Dx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var hd=new $e;function Ix(i){lt._getMatrix(hd,lt.workingColorSpace,i);let e=`mat3( ${hd.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(i)){case yr:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return Xe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function dd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Dx(i.getShaderSource(e),o)}else return r}function Lx(i,e){let t=Ix(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Fx={[Ac]:"Linear",[Tc]:"Reinhard",[Ec]:"Cineon",[Zr]:"ACESFilmic",[Cc]:"AgX",[Rc]:"Neutral",[wc]:"Custom"};function Nx(i,e){let t=Fx[e];return t===void 0?(Xe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Sl=new N;function Ux(){lt.getLuminanceCoefficients(Sl);let i=Sl.x.toFixed(4),e=Sl.y.toFixed(4),t=Sl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Bx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(aa).join(`
`)}function Ox(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Vx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function aa(i){return i!==""}function fd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function pd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Hx=/^[ \t]*#include +<([\w\d./]+)>/gm;function ou(i){return i.replace(Hx,Gx)}function Gx(i,e){let t=it[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ou(t)}var zx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function md(i){return i.replace(zx,kx)}function kx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Wx={[Jr]:"SHADOWMAP_TYPE_PCF",[Xs]:"SHADOWMAP_TYPE_VSM"};function Xx(i){return Wx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var qx={[Vi]:"ENVMAP_MODE_REFRACTION"};function Yx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":qx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Jx={[bc]:"ENVMAP_BLENDING_MULTIPLY",[Rh]:"ENVMAP_BLENDING_MIX",[Ph]:"ENVMAP_BLENDING_ADD"};function Zx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Jx[i.combine]||"ENVMAP_BLENDING_NONE"}function $x(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Xx(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Yx(t),d=Zx(t),h=Bx(t),f=Ox(r),g=s.createProgram(),_,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(aa).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(aa).join(`
`),p.length>0&&(p+=`
`)):(_=[gd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(aa).join(`
`),p=[gd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ni?"#define TONE_MAPPING":"",t.toneMapping!==ni?it.tonemapping_pars_fragment:"",t.toneMapping!==ni?Nx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,Lx("linearToOutputTexel",t.outputColorSpace),Ux(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(aa).join(`
`)),a=ou(a),a=fd(a,t),a=pd(a,t),o=ou(o),o=fd(o,t),o=pd(o,t),a=md(a),o=md(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",t.glslVersion===Gc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Gc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=m+_+a,C=m+p+o,E=ud(s,s.VERTEX_SHADER,v),P=ud(s,s.FRAGMENT_SHADER,C);s.attachShader(g,E),s.attachShader(g,P),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(R){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(g)||"",O=s.getShaderInfoLog(E)||"",U=s.getShaderInfoLog(P)||"",V=B.trim(),W=O.trim(),K=U.trim(),X=!0,$=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,E,P);else{let H=dd(s,E,"vertex"),ee=dd(s,P,"fragment");We("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+V+`
`+H+`
`+ee)}else V!==""?Xe("WebGLProgram: Program Info Log:",V):(W===""||K==="")&&($=!1);$&&(R.diagnostics={runnable:X,programLog:V,vertexShader:{log:W,prefix:_},fragmentShader:{log:K,prefix:p}})}s.deleteShader(E),s.deleteShader(P),x=new Js(s,g),b=Vx(s,g)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(g,Rx)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Px++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=E,this.fragmentShader=P,this}var Kx=0,lu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new cu(e),t.set(e,n)),n}},cu=class{constructor(e){this.id=Kx++,this.code=e,this.usedTimes=0}};function Qx(i){return i===Hi||i===na||i===ia}function jx(i,e,t,n,s,r){let a=new Mr,o=new lu,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,b,L,R,B,O){let U=R.fog,V=B.geometry,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,K=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,X=e.get(x.envMap||W,K),$=h[x.type],H=n.precision;x.precision!==null&&(H=n.getMaxPrecision(x.precision),H!==x.precision&&Xe("WebGLProgram.getParameters:",x.precision,"not supported, using",H,"instead."));let ee=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,_e=ee!==void 0?ee.length:0,Ee=0;V.morphAttributes.position!==void 0&&(Ee=1),V.morphAttributes.normal!==void 0&&(Ee=2),V.morphAttributes.color!==void 0&&(Ee=3);let Be,te,fe,we;if($){let be=ri[$];Be=be.vertexShader,te=be.fragmentShader}else{Be=x.vertexShader,te=x.fragmentShader;let be=o.getVertexShaderStage(x),Ke=o.getFragmentShaderStage(x);o.update(x,be,Ke),fe=be.id,we=Ke.id}let Ue=i.getRenderTarget(),Me=i.state.buffers.depth.getReversed(),Oe=B.isInstancedMesh===!0,gt=B.isBatchedMesh===!0,He=!!x.map,Re=!!x.matcap,tt=!!X,re=tt&&X.isPMREMTexture===!0,ge=!!x.aoMap,he=!!x.lightMap,Ce=!!x.bumpMap&&x.wireframe===!1,pe=!!x.normalMap,Ge=!!x.displacementMap,Fe=!!x.emissiveMap,et=!!x.metalnessMap,st=!!x.roughnessMap,at=x.anisotropy>0,F=x.clearcoat>0,Tt=x.diffuseRoughness>0,Ze=x.dispersion>0,ot=x.retroreflectivity>0,ue=x.iridescence>0,Mt=x.sheen>0,ze=x.transmission>0,qe=at&&!!x.anisotropyMap,w=F&&!!x.clearcoatMap,y=F&&!!x.clearcoatNormalMap,G=F&&!!x.clearcoatRoughnessMap,ae=Tt&&!!x.diffuseRoughnessMap,se=ue&&!!x.iridescenceMap,xe=ue&&!!x.iridescenceThicknessMap,Se=Mt&&!!x.sheenColorMap,ne=Mt&&!!x.sheenRoughnessMap,A=!!x.specularMap,z=!!x.specularColorMap,q=!!x.specularIntensityMap,M=ze&&!!x.transmissionMap,D=ze&&!!x.thicknessMap,J=!!x.gradientMap,Q=!!x.alphaMap,le=x.alphaTest>0,oe=!!x.alphaHash,Ie=!!x.extensions,j=ni;x.toneMapped&&(Ue===null||Ue.isXRRenderTarget===!0)&&(j=i.toneMapping);let Ne=re?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,Le={shaderID:$,shaderType:x.type,shaderName:x.name,vertexShader:Be,fragmentShader:te,defines:x.defines,customVertexShaderID:fe,customFragmentShaderID:we,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:H,batching:gt,batchingColor:gt&&B._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&B.instanceColor!==null,instancingMorph:Oe&&B.morphTexture!==null,outputColorSpace:Ue===null?i.outputColorSpace:Ue.isXRRenderTarget===!0?Ue.texture.colorSpace:lt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:He,matcap:Re,envMap:tt,envMapMode:tt&&X.mapping,envMapPMREM:re,envMapMaxLod:re?Ne.length-1:null,envMapSize:re?Ne[0].width:null,aoMap:ge,lightMap:he,bumpMap:Ce,normalMap:pe,displacementMap:Ge,emissiveMap:Fe,normalMapObjectSpace:pe&&x.normalMapType===Lh,normalMapTangentSpace:pe&&x.normalMapType===gl,packedNormalMap:pe&&x.normalMapType===gl&&Qx(x.normalMap.format),metalnessMap:et,roughnessMap:st,anisotropy:at,anisotropyMap:qe,clearcoat:F,clearcoatMap:w,clearcoatNormalMap:y,clearcoatRoughnessMap:G,diffuseRoughness:Tt,diffuseRoughnessMap:ae,dispersion:Ze,retroreflection:ot,iridescence:ue,iridescenceMap:se,iridescenceThicknessMap:xe,sheen:Mt,sheenColorMap:Se,sheenRoughnessMap:ne,specularMap:A,specularColorMap:z,specularIntensityMap:q,transmission:ze,transmissionMap:M,thicknessMap:D,gradientMap:J,opaque:x.transparent===!1&&x.blending===qs&&x.alphaToCoverage===!1,alphaMap:Q,alphaTest:le,alphaHash:oe,combine:x.combine,mapUv:He&&f(x.map.channel),aoMapUv:ge&&f(x.aoMap.channel),lightMapUv:he&&f(x.lightMap.channel),bumpMapUv:Ce&&f(x.bumpMap.channel),normalMapUv:pe&&f(x.normalMap.channel),displacementMapUv:Ge&&f(x.displacementMap.channel),emissiveMapUv:Fe&&f(x.emissiveMap.channel),metalnessMapUv:et&&f(x.metalnessMap.channel),roughnessMapUv:st&&f(x.roughnessMap.channel),anisotropyMapUv:qe&&f(x.anisotropyMap.channel),clearcoatMapUv:w&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:se&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:ne&&f(x.sheenRoughnessMap.channel),specularMapUv:A&&f(x.specularMap.channel),specularColorMapUv:z&&f(x.specularColorMap.channel),specularIntensityMapUv:q&&f(x.specularIntensityMap.channel),transmissionMapUv:M&&f(x.transmissionMap.channel),thicknessMapUv:D&&f(x.thicknessMap.channel),alphaMapUv:Q&&f(x.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(pe||at),vertexNormals:!!V.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!V.attributes.uv&&(He||Q),fog:!!U,useFog:x.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||V.attributes.normal===void 0&&pe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Me,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:Ee,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(be=>be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:j,decodeVideoTexture:He&&x.map.isVideoTexture===!0&&lt.getTransfer(x.map.colorSpace)===xt,decodeVideoTextureEmissive:Fe&&x.emissiveMap.isVideoTexture===!0&&lt.getTransfer(x.emissiveMap.colorSpace)===xt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===dn,flipSided:x.side===an,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ie&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&x.extensions.multiDraw===!0||gt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Le.vertexUv1s=l.has(1),Le.vertexUv2s=l.has(2),Le.vertexUv3s=l.has(3),l.clear(),Le}function _(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let L in x.defines)b.push(L),b.push(x.defines[L]);return x.isRawShaderMaterial===!1&&(p(b,x),m(b,x)),b.push(x.customProgramCacheKey),b.join()}function p(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function m(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let b=h[x.type],L;if(b){let R=ri[b];L=_l.clone(R.uniforms)}else L=x.uniforms;return L}function C(x,b){let L=u.get(b);return L!==void 0?++L.usedTimes:(L=new $x(i,b,x,s),c.push(L),u.set(b,L)),L}function E(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function P(x){o.remove(x)}function T(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:v,acquireProgram:C,releaseProgram:E,releaseShaderCache:P,programs:c,dispose:T}}function e_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function t_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function xd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function _d(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,g,_,p,m){let v=i[e];return v===void 0?(v={id:h.id,object:h,geometry:f,material:g,materialVariant:a(h),groupOrder:_,renderOrder:h.renderOrder,z:p,group:m},i[e]=v):(v.id=h.id,v.object=h,v.geometry=f,v.material=g,v.materialVariant=a(h),v.groupOrder=_,v.renderOrder=h.renderOrder,v.z=p,v.group=m),e++,v}function l(h,f,g,_,p,m,v){v.reversedDepth===!0&&(p=-p);let C=o(h,f,g,_,p,m);g.transmission>0?n.push(C):g.transparent===!0?s.push(C):t.push(C)}function c(h,f,g,_,p,m){let v=o(h,f,g,_,p,m);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):t.unshift(v)}function u(h,f){t.length>1&&t.sort(h||t_),n.length>1&&n.sort(f||xd),s.length>1&&s.sort(f||xd)}function d(){for(let h=e,f=i.length;h<f;h++){let g=i[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function n_(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new _d,i.set(n,[a])):s>=r.length?(a=new _d,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function i_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new Je};break;case"SpotLight":t={position:new N,direction:new N,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function s_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var r_=0;function a_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function o_(i){let e=new i_,t=s_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new ct,a=new ct;function o(c){let u=0,d=0,h=0,f=0,g=0,_=0,p=0,m=0,v=0,C=0,E=0,P=0,T=0,x=0,b=0,L=0;c.sort(a_);for(let B=0,O=c.length;B<O;B++){let U=c[B],V=U.color,W=U.intensity,K=U.distance,X=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Hi?X=U.shadow.map.texture:X=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)u+=V.r*W,d+=V.g*W,h+=V.b*W;else if(U.isSunLight){let $=e.get(U);if($.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let H=U.shadow,ee=t.get(U);ee.shadowIntensity=H.intensity,ee.shadowBias=H.bias,ee.shadowNormalBias=H.normalBias,ee.shadowRadius=H.radius,ee.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[g]=ee,n.sunShadowMap[g]=X;let _e=H.getViewportCount();for(let Ee=0;Ee<_e;Ee++)n.sunShadowMatrix[_+Ee]=H.getMatrix(Ee),n.sunShadowCascade[_+Ee]=H._cascadeData[Ee];_+=_e,g++}n.sun[f]=$,f++}else if(U.isDirectionalLight){let $=e.get(U);if($.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let H=U.shadow,ee=t.get(U);ee.shadowIntensity=H.intensity,ee.shadowBias=H.bias,ee.shadowNormalBias=H.normalBias,ee.shadowRadius=H.radius,ee.shadowMapSize=H.mapSize,n.directionalShadow[p]=ee,n.directionalShadowMap[p]=X,n.directionalShadowMatrix[p]=U.shadow.matrix,P++}n.directional[p]=$,p++}else if(U.isSpotLight){let $=e.get(U);$.position.setFromMatrixPosition(U.matrixWorld),$.color.copy(V).multiplyScalar(W),$.distance=K,$.coneCos=Math.cos(U.angle),$.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),$.decay=U.decay,n.spot[v]=$;let H=U.shadow;if(U.map&&(n.spotLightMap[b]=U.map,b++,H.updateMatrices(U),U.castShadow&&L++),n.spotLightMatrix[v]=H.matrix,U.castShadow){let ee=t.get(U);ee.shadowIntensity=H.intensity,ee.shadowBias=H.bias,ee.shadowNormalBias=H.normalBias,ee.shadowRadius=H.radius,ee.shadowMapSize=H.mapSize,n.spotShadow[v]=ee,n.spotShadowMap[v]=X,x++}v++}else if(U.isRectAreaLight){let $=e.get(U);$.color.copy(V).multiplyScalar(W),$.halfWidth.set(U.width*.5,0,0),$.halfHeight.set(0,U.height*.5,0),n.rectArea[C]=$,C++}else if(U.isPointLight){let $=e.get(U);if($.color.copy(U.color).multiplyScalar(U.intensity),$.distance=U.distance,$.decay=U.decay,U.castShadow){let H=U.shadow,ee=t.get(U);ee.shadowIntensity=H.intensity,ee.shadowBias=H.bias,ee.shadowNormalBias=H.normalBias,ee.shadowRadius=H.radius,ee.shadowMapSize=H.mapSize,ee.shadowCameraNear=H.camera.near,ee.shadowCameraFar=H.camera.far,n.pointShadow[m]=ee,n.pointShadowMap[m]=X,n.pointShadowMatrix[m]=U.shadow.matrix,T++}n.point[m]=$,m++}else if(U.isHemisphereLight){let $=e.get(U);$.skyColor.copy(U.color).multiplyScalar(W),$.groundColor.copy(U.groundColor).multiplyScalar(W),n.hemi[E]=$,E++}}C>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Te.LTC_FLOAT_1,n.rectAreaLTC2=Te.LTC_FLOAT_2):(n.rectAreaLTC1=Te.LTC_HALF_1,n.rectAreaLTC2=Te.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let R=n.hash;(R.sunLength!==f||R.directionalLength!==p||R.pointLength!==m||R.spotLength!==v||R.rectAreaLength!==C||R.hemiLength!==E||R.numSunShadows!==g||R.numDirectionalShadows!==P||R.numPointShadows!==T||R.numSpotShadows!==x||R.numSpotMaps!==b)&&(n.sun.length=f,n.directional.length=p,n.spot.length=v,n.rectArea.length=C,n.point.length=m,n.hemi.length=E,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=P,n.directionalShadowMap.length=P,n.directionalShadowMatrix.length=P,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-L,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=L,R.sunLength=f,R.directionalLength=p,R.pointLength=m,R.spotLength=v,R.rectAreaLength=C,R.hemiLength=E,R.numSunShadows=g,R.numDirectionalShadows=P,R.numPointShadows=T,R.numSpotShadows=x,R.numSpotMaps=b,n.version=r_++)}function l(c,u){let d=0,h=0,f=0,g=0,_=0,p=0,m=u.matrixWorldInverse;for(let v=0,C=c.length;v<C;v++){let E=c[v];if(E.isSunLight){let P=n.sun[d];P.direction.setFromMatrixPosition(E.matrixWorld),P.direction.transformDirection(m),d++}else if(E.isDirectionalLight){let P=n.directional[h];P.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(m),h++}else if(E.isSpotLight){let P=n.spot[g];P.position.setFromMatrixPosition(E.matrixWorld),P.position.applyMatrix4(m),P.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(m),g++}else if(E.isRectAreaLight){let P=n.rectArea[_];P.position.setFromMatrixPosition(E.matrixWorld),P.position.applyMatrix4(m),a.identity(),r.copy(E.matrixWorld),r.premultiply(m),a.extractRotation(r),P.halfWidth.set(E.width*.5,0,0),P.halfHeight.set(0,E.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),_++}else if(E.isPointLight){let P=n.point[f];P.position.setFromMatrixPosition(E.matrixWorld),P.position.applyMatrix4(m),f++}else if(E.isHemisphereLight){let P=n.hemi[p];P.direction.setFromMatrixPosition(E.matrixWorld),P.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function yd(i){let e=new o_(i),t=[],n=[],s=[];function r(d){u.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function l_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new yd(i),e.set(s,[o])):r>=a.length?(o=new yd(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var c_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,u_=`uniform sampler2D shadow_pass;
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
}`,h_=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],d_=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Sd=new ct,ra=new N,nu=new N;function f_(i,e,t){let n=new Di,s=new de,r=new de,a=new St,o=new _o,l=new yo,c={},u=t.maxTextureSize,d={[Oi]:an,[an]:Oi,[dn]:dn},h=new Xt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:c_,fragmentShader:u_}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let g=new Nt;g.setAttribute("position",new Gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new It(g,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jr;let m=this.type;this.render=function(T,x,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===uh&&(Xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Jr);let L=i.getRenderTarget(),R=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Qi),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let U=m!==this.type;U&&x.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(W=>W.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,W=T.length;V<W;V++){let K=T[V],X=K.shadow;if(X===void 0){Xe("WebGLShadowMap:",K,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let $=X.getFrameExtents();s.multiply($),r.copy(X.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/$.x),s.x=r.x*$.x,X.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/$.y),s.y=r.y*$.y,X.mapSize.y=r.y));let H=i.state.buffers.depth.getReversed();if(X.camera._reversedDepth=H,X.map===null||U===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Xs){if(K.isPointLight){Xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new rn(s.x,s.y,{format:Hi,type:Tn,minFilter:nn,magFilter:nn,generateMipmaps:!1}),X.map.texture.name=K.name+".shadowMap",X.map.depthTexture=new _i(s.x,s.y,An),X.map.depthTexture.name=K.name+".shadowMapDepth",X.map.depthTexture.format=jn,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Rt,X.map.depthTexture.magFilter=Rt}else K.isPointLight?(X.map=new oa(s.x),X.map.depthTexture=new Ir(s.x,zn)):(X.map=new rn(s.x,s.y),X.map.depthTexture=new _i(s.x,s.y,zn)),X.map.depthTexture.name=K.name+".shadowMap",X.map.depthTexture.format=jn,this.type===Jr?(X.map.depthTexture.compareFunction=H?Vc:Oc,X.map.depthTexture.minFilter=nn,X.map.depthTexture.magFilter=nn):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Rt,X.map.depthTexture.magFilter=Rt);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let ee=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();K.isPointLight!==!0&&X.updateMatrices(K,b);let _e=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:b.layers;for(let Ee=0;Ee<ee;Ee++){let Be=X.getCamera(Ee);if(K.isPointLight){let te=X.camera,fe=X.matrix,we=K.distance||te.far;we!==te.far&&(te.far=we,te.updateProjectionMatrix()),ra.setFromMatrixPosition(K.matrixWorld),te.position.copy(ra),nu.copy(te.position),nu.add(h_[Ee]),te.up.copy(d_[Ee]),te.lookAt(nu),te.updateMatrixWorld(),fe.makeTranslation(-ra.x,-ra.y,-ra.z),Sd.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),X._frustum.setFromProjectionMatrix(Sd,te.coordinateSystem,te.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)i.setRenderTarget(X.map,Ee),i.clear();else{Ee===0&&(i.setRenderTarget(X.map),i.clear());let te=X.getViewport(Ee);a.set(r.x*te.x,r.y*te.y,r.x*te.z,r.y*te.w),O.viewport(a)}n=X.getFrustum(Ee),E(x,b,Be,K,_e,this.type)}X.isPointLightShadow!==!0&&this.type===Xs&&v(X,b),X.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(L,R,B)};function v(T,x){let b=e.update(_);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new rn(s.x,s.y,{format:Hi,type:Tn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),h.uniforms.shadow_pass.value=T.map.depthTexture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(x,null,b,h,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(x,null,b,f,_,null)}function C(T,x,b,L){let R=null,B=b.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(B!==void 0)R=B;else if(R=b.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let O=R.uuid,U=x.uuid,V=c[O];V===void 0&&(V={},c[O]=V);let W=V[U];W===void 0&&(W=R.clone(),V[U]=W,x.addEventListener("dispose",P)),R=W}if(R.visible=x.visible,R.wireframe=x.wireframe,L===Xs?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:d[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let O=i.properties.get(R);O.light=b}return R}function E(T,x,b,L,R,B){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&B===Xs)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,T.matrixWorld);let V=e.update(T),W=T.material;if(Array.isArray(W)){let K=V.groups;for(let X=0,$=K.length;X<$;X++){let H=K[X],ee=W[H.materialIndex];if(ee&&ee.visible){let _e=C(T,ee,L,B);T.onBeforeShadow(i,T,x,b,V,_e,H),i.renderBufferDirect(b,null,V,_e,T,H),T.onAfterShadow(i,T,x,b,V,_e,H)}}}else if(W.visible){let K=C(T,W,L,B);T.onBeforeShadow(i,T,x,b,V,K,null),i.renderBufferDirect(b,null,V,K,T,null),T.onAfterShadow(i,T,x,b,V,K,null)}}let U=T.children;for(let V=0,W=U.length;V<W;V++)E(U[V],x,b,L,R,B)}function P(T){T.target.removeEventListener("dispose",P);for(let b in c){let L=c[b],R=T.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function p_(i,e){function t(){let M=!1,D=new St,J=null,Q=new St(0,0,0,0);return{setMask:function(le){J!==le&&!M&&(i.colorMask(le,le,le,le),J=le)},setLocked:function(le){M=le},setClear:function(le,oe,Ie,j,Ne){Ne===!0&&(le*=j,oe*=j,Ie*=j),D.set(le,oe,Ie,j),Q.equals(D)===!1&&(i.clearColor(le,oe,Ie,j),Q.copy(D))},reset:function(){M=!1,J=null,Q.set(-1,0,0,0)}}}function n(){let M=!1,D=!1,J=null,Q=null,le=null;return{setReversed:function(oe){if(D!==oe){let Ie=e.get("EXT_clip_control");oe?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),D=oe;let j=le;le=null,this.setClear(j)}},getReversed:function(){return D},setTest:function(oe){oe?Me(i.DEPTH_TEST):Oe(i.DEPTH_TEST)},setMask:function(oe){J!==oe&&!M&&(i.depthMask(oe),J=oe)},setFunc:function(oe){if(D&&(oe=Wh[oe]),Q!==oe){switch(oe){case Ka:i.depthFunc(i.NEVER);break;case Qa:i.depthFunc(i.ALWAYS);break;case ja:i.depthFunc(i.LESS);break;case Ps:i.depthFunc(i.LEQUAL);break;case eo:i.depthFunc(i.EQUAL);break;case to:i.depthFunc(i.GEQUAL);break;case no:i.depthFunc(i.GREATER);break;case io:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Q=oe}},setLocked:function(oe){M=oe},setClear:function(oe){le!==oe&&(le=oe,D&&(oe=1-oe),i.clearDepth(oe))},reset:function(){M=!1,J=null,Q=null,le=null,D=!1}}}function s(){let M=!1,D=null,J=null,Q=null,le=null,oe=null,Ie=null,j=null,Ne=null;return{setTest:function(Le){M||(Le?Me(i.STENCIL_TEST):Oe(i.STENCIL_TEST))},setMask:function(Le){D!==Le&&!M&&(i.stencilMask(Le),D=Le)},setFunc:function(Le,be,Ke){(J!==Le||Q!==be||le!==Ke)&&(i.stencilFunc(Le,be,Ke),J=Le,Q=be,le=Ke)},setOp:function(Le,be,Ke){(oe!==Le||Ie!==be||j!==Ke)&&(i.stencilOp(Le,be,Ke),oe=Le,Ie=be,j=Ke)},setLocked:function(Le){M=Le},setClear:function(Le){Ne!==Le&&(i.clearStencil(Le),Ne=Le)},reset:function(){M=!1,D=null,J=null,Q=null,le=null,oe=null,Ie=null,j=null,Ne=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,u={},d={},h={},f=new WeakMap,g=[],_=null,p=!1,m=null,v=null,C=null,E=null,P=null,T=null,x=null,b=new Je(0,0,0),L=0,R=!1,B=null,O=null,U=null,V=null,W=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,$=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(H)[1]),X=$>=1):H.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),X=$>=2);let ee=null,_e={},Ee=i.getParameter(i.SCISSOR_BOX),Be=i.getParameter(i.VIEWPORT),te=new St().fromArray(Ee),fe=new St().fromArray(Be);function we(M,D,J,Q){let le=new Uint8Array(4),oe=i.createTexture();i.bindTexture(M,oe),i.texParameteri(M,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(M,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ie=0;Ie<J;Ie++)M===i.TEXTURE_3D||M===i.TEXTURE_2D_ARRAY?i.texImage3D(D,0,i.RGBA,1,1,Q,0,i.RGBA,i.UNSIGNED_BYTE,le):i.texImage2D(D+Ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,le);return oe}let Ue={};Ue[i.TEXTURE_2D]=we(i.TEXTURE_2D,i.TEXTURE_2D,1),Ue[i.TEXTURE_CUBE_MAP]=we(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ue[i.TEXTURE_2D_ARRAY]=we(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ue[i.TEXTURE_3D]=we(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Me(i.DEPTH_TEST),a.setFunc(Ps),pe(!1),Ge(_c),Me(i.CULL_FACE),he(Qi);function Me(M){u[M]!==!0&&(i.enable(M),u[M]=!0)}function Oe(M){u[M]!==!1&&(i.disable(M),u[M]=!1)}function gt(M,D){return M===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===D&&h[i.READ_FRAMEBUFFER]===D?!1:(i.bindFramebuffer(i.FRAMEBUFFER,D),h[i.DRAW_FRAMEBUFFER]=D,h[i.READ_FRAMEBUFFER]=D,!0):h[M]===D?!1:(i.bindFramebuffer(M,D),h[M]=D,!0)}function He(M){return M===i.FRAMEBUFFER&&(M=i.DRAW_FRAMEBUFFER),h[M]||null}function Re(M,D){let J=g,Q=!1;if(M){J=f.get(D),J===void 0&&(J=[],f.set(D,J));let le=M.textures;if(J.length!==le.length||J[0]!==i.COLOR_ATTACHMENT0){for(let oe=0,Ie=le.length;oe<Ie;oe++)J[oe]=i.COLOR_ATTACHMENT0+oe;J.length=le.length,Q=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,Q=!0);Q&&i.drawBuffers(J)}function tt(M){return _!==M?(i.useProgram(M),_=M,!0):!1}let re={[es]:i.FUNC_ADD,[dh]:i.FUNC_SUBTRACT,[fh]:i.FUNC_REVERSE_SUBTRACT};re[ph]=i.MIN,re[mh]=i.MAX;let ge={[gh]:i.ZERO,[xh]:i.ONE,[_h]:i.SRC_COLOR,[vc]:i.SRC_ALPHA,[Ah]:i.SRC_ALPHA_SATURATE,[Mh]:i.DST_COLOR,[Sh]:i.DST_ALPHA,[yh]:i.ONE_MINUS_SRC_COLOR,[Mc]:i.ONE_MINUS_SRC_ALPHA,[bh]:i.ONE_MINUS_DST_COLOR,[vh]:i.ONE_MINUS_DST_ALPHA,[Th]:i.CONSTANT_COLOR,[Eh]:i.ONE_MINUS_CONSTANT_COLOR,[wh]:i.CONSTANT_ALPHA,[Ch]:i.ONE_MINUS_CONSTANT_ALPHA};function he(M,D,J,Q,le,oe,Ie,j,Ne,Le){if(M===Qi){p===!0&&(Oe(i.BLEND),p=!1);return}if(p===!1&&(Me(i.BLEND),p=!0),M!==hh){if(M!==m||Le!==R){if((v!==es||P!==es)&&(i.blendEquation(i.FUNC_ADD),v=es,P=es),Le)switch(M){case qs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ji:i.blendFunc(i.ONE,i.ONE);break;case yc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Sc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:We("WebGLState: Invalid blending: ",M);break}else switch(M){case qs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ji:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case yc:We("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sc:We("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:We("WebGLState: Invalid blending: ",M);break}C=null,E=null,T=null,x=null,b.set(0,0,0),L=0,m=M,R=Le}return}le=le||D,oe=oe||J,Ie=Ie||Q,(D!==v||le!==P)&&(i.blendEquationSeparate(re[D],re[le]),v=D,P=le),(J!==C||Q!==E||oe!==T||Ie!==x)&&(i.blendFuncSeparate(ge[J],ge[Q],ge[oe],ge[Ie]),C=J,E=Q,T=oe,x=Ie),(j.equals(b)===!1||Ne!==L)&&(i.blendColor(j.r,j.g,j.b,Ne),b.copy(j),L=Ne),m=M,R=!1}function Ce(M,D){M.side===dn?Oe(i.CULL_FACE):Me(i.CULL_FACE);let J=M.side===an;D&&(J=!J),pe(J),M.blending===qs&&M.transparent===!1?he(Qi):he(M.blending,M.blendEquation,M.blendSrc,M.blendDst,M.blendEquationAlpha,M.blendSrcAlpha,M.blendDstAlpha,M.blendColor,M.blendAlpha,M.premultipliedAlpha),a.setFunc(M.depthFunc),a.setTest(M.depthTest),a.setMask(M.depthWrite),r.setMask(M.colorWrite);let Q=M.stencilWrite;o.setTest(Q),Q&&(o.setMask(M.stencilWriteMask),o.setFunc(M.stencilFunc,M.stencilRef,M.stencilFuncMask),o.setOp(M.stencilFail,M.stencilZFail,M.stencilZPass)),et(M.polygonOffset,M.polygonOffsetFactor,M.polygonOffsetUnits),M.alphaToCoverage===!0?Me(i.SAMPLE_ALPHA_TO_COVERAGE):Oe(i.SAMPLE_ALPHA_TO_COVERAGE)}function pe(M){B!==M&&(M?i.frontFace(i.CW):i.frontFace(i.CCW),B=M)}function Ge(M){M!==lh?(Me(i.CULL_FACE),M!==O&&(M===_c?i.cullFace(i.BACK):M===ch?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Oe(i.CULL_FACE),O=M}function Fe(M){M!==U&&(X&&i.lineWidth(M),U=M)}function et(M,D,J){M?(Me(i.POLYGON_OFFSET_FILL),(V!==D||W!==J)&&(V=D,W=J,a.getReversed()&&(D=-D,J=-J),i.polygonOffset(D,J))):Oe(i.POLYGON_OFFSET_FILL)}function st(M){M?Me(i.SCISSOR_TEST):Oe(i.SCISSOR_TEST)}function at(M){M===void 0&&(M=i.TEXTURE0+K-1),ee!==M&&(i.activeTexture(M),ee=M)}function F(M,D,J){J===void 0&&(ee===null?J=i.TEXTURE0+K-1:J=ee);let Q=_e[J];Q===void 0&&(Q={type:void 0,texture:void 0},_e[J]=Q),(Q.type!==M||Q.texture!==D)&&(ee!==J&&(i.activeTexture(J),ee=J),i.bindTexture(M,D||Ue[M]),Q.type=M,Q.texture=D)}function Tt(){let M=_e[ee];M!==void 0&&M.type!==void 0&&(i.bindTexture(M.type,null),M.type=void 0,M.texture=void 0)}function Ze(){try{i.compressedTexImage2D(...arguments)}catch(M){We("WebGLState:",M)}}function ot(){try{i.compressedTexImage3D(...arguments)}catch(M){We("WebGLState:",M)}}function ue(){try{i.texSubImage2D(...arguments)}catch(M){We("WebGLState:",M)}}function Mt(){try{i.texSubImage3D(...arguments)}catch(M){We("WebGLState:",M)}}function ze(){try{i.compressedTexSubImage2D(...arguments)}catch(M){We("WebGLState:",M)}}function qe(){try{i.compressedTexSubImage3D(...arguments)}catch(M){We("WebGLState:",M)}}function w(){try{i.texStorage2D(...arguments)}catch(M){We("WebGLState:",M)}}function y(){try{i.texStorage3D(...arguments)}catch(M){We("WebGLState:",M)}}function G(){try{i.texImage2D(...arguments)}catch(M){We("WebGLState:",M)}}function ae(){try{i.texImage3D(...arguments)}catch(M){We("WebGLState:",M)}}function se(M){return d[M]!==void 0?d[M]:i.getParameter(M)}function xe(M,D){d[M]!==D&&(i.pixelStorei(M,D),d[M]=D)}function Se(M){te.equals(M)===!1&&(i.scissor(M.x,M.y,M.z,M.w),te.copy(M))}function ne(M){fe.equals(M)===!1&&(i.viewport(M.x,M.y,M.z,M.w),fe.copy(M))}function A(M,D){let J=c.get(D);J===void 0&&(J=new WeakMap,c.set(D,J));let Q=J.get(M);Q===void 0&&(Q=i.getUniformBlockIndex(D,M.name),i.uniformBlockBinding(D,Q,Q),J.set(M,Q))}function z(M,D,J){let le=c.get(D).get(M);l[le]!==J&&(i.bindBufferBase(i.UNIFORM_BUFFER,le,J),l[le]=J)}function q(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},ee=null,_e={},h={},l={},f=new WeakMap,g=[],_=null,p=!1,m=null,v=null,C=null,E=null,P=null,T=null,x=null,b=new Je(0,0,0),L=0,R=!1,B=null,O=null,U=null,V=null,W=null,te.set(0,0,i.canvas.width,i.canvas.height),fe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Me,disable:Oe,bindFramebuffer:gt,getBoundFramebuffer:He,drawBuffers:Re,useProgram:tt,setBlending:he,setMaterial:Ce,setFlipSided:pe,setCullFace:Ge,setLineWidth:Fe,setPolygonOffset:et,setScissorTest:st,activeTexture:at,bindTexture:F,unbindTexture:Tt,compressedTexImage2D:Ze,compressedTexImage3D:ot,texImage2D:G,texImage3D:ae,pixelStorei:xe,getParameter:se,updateUBOMapping:A,uniformBlockBinding:z,texStorage2D:w,texStorage3D:y,texSubImage2D:ue,texSubImage3D:Mt,compressedTexSubImage2D:ze,compressedTexSubImage3D:qe,scissor:Se,viewport:ne,reset:q}}function m_(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new de,u=new WeakMap,d=new Set,h,f=new WeakMap,g=new Set,_=new FinalizationRegistry(w=>g.delete(w)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(w,y){return p?new OffscreenCanvas(w,y):Sr("canvas")}function v(w,y,G){let ae=1,se=qe(w);if((se.width>G||se.height>G)&&(ae=G/Math.max(se.width,se.height)),ae<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let xe=Math.floor(ae*se.width),Se=Math.floor(ae*se.height);h===void 0&&(h=m(xe,Se));let ne=y?m(xe,Se):h;return ne.width=xe,ne.height=Se,ne.getContext("2d").drawImage(w,0,0,xe,Se),Xe("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+xe+"x"+Se+")."),ne}else return"data"in w&&Xe("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),w;return w}function C(w){return w.type===An&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:w.generateMipmaps}function E(w){i.generateMipmap(w)}function P(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(w,y,G,ae,se,xe=!1){if(w!==null){if(i[w]!==void 0)return i[w];Xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let Se;ae&&(Se=e.get("EXT_texture_norm16"),Se||Xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=y;if(y===i.RED&&(G===i.FLOAT&&(ne=i.R32F),G===i.HALF_FLOAT&&(ne=i.R16F),G===i.UNSIGNED_BYTE&&(ne=i.R8),G===i.UNSIGNED_SHORT&&Se&&(ne=Se.R16_EXT),G===i.SHORT&&Se&&(ne=Se.R16_SNORM_EXT)),y===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(ne=i.R8UI),G===i.UNSIGNED_SHORT&&(ne=i.R16UI),G===i.UNSIGNED_INT&&(ne=i.R32UI),G===i.BYTE&&(ne=i.R8I),G===i.SHORT&&(ne=i.R16I),G===i.INT&&(ne=i.R32I)),y===i.RG&&(G===i.FLOAT&&(ne=i.RG32F),G===i.HALF_FLOAT&&(ne=i.RG16F),G===i.UNSIGNED_BYTE&&(ne=i.RG8),G===i.UNSIGNED_SHORT&&Se&&(ne=Se.RG16_EXT),G===i.SHORT&&Se&&(ne=Se.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(ne=i.RG8UI),G===i.UNSIGNED_SHORT&&(ne=i.RG16UI),G===i.UNSIGNED_INT&&(ne=i.RG32UI),G===i.BYTE&&(ne=i.RG8I),G===i.SHORT&&(ne=i.RG16I),G===i.INT&&(ne=i.RG32I)),y===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),G===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),G===i.UNSIGNED_INT&&(ne=i.RGB32UI),G===i.BYTE&&(ne=i.RGB8I),G===i.SHORT&&(ne=i.RGB16I),G===i.INT&&(ne=i.RGB32I)),y===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),G===i.UNSIGNED_INT&&(ne=i.RGBA32UI),G===i.BYTE&&(ne=i.RGBA8I),G===i.SHORT&&(ne=i.RGBA16I),G===i.INT&&(ne=i.RGBA32I)),y===i.RGB&&(G===i.UNSIGNED_SHORT&&Se&&(ne=Se.RGB16_EXT),G===i.SHORT&&Se&&(ne=Se.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(ne=i.R11F_G11F_B10F)),y===i.RGBA){let A=xe?yr:lt.getTransfer(se);G===i.FLOAT&&(ne=i.RGBA32F),G===i.HALF_FLOAT&&(ne=i.RGBA16F),G===i.UNSIGNED_BYTE&&(ne=A===xt?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&Se&&(ne=Se.RGBA16_EXT),G===i.SHORT&&Se&&(ne=Se.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function x(w,y){let G;return w?y===null||y===zn||y===ns?G=i.DEPTH24_STENCIL8:y===An?G=i.DEPTH32F_STENCIL8:y===Ys&&(G=i.DEPTH24_STENCIL8,Xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===zn||y===ns?G=i.DEPTH_COMPONENT24:y===An?G=i.DEPTH_COMPONENT32F:y===Ys&&(G=i.DEPTH_COMPONENT16),G}function b(w,y){return C(w)===!0||w.isFramebufferTexture&&w.minFilter!==Rt&&w.minFilter!==nn?Math.log2(Math.max(y.width,y.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?y.mipmaps.length:1}function L(w){let y=new WeakRef(w);n.get(w).__ref=y,g.add(y),_.register(w,y,y)}function R(w){let y=n.get(w).__ref;y!==void 0&&(g.delete(y),_.unregister(y))}function B(w){U(w.target)}function O(w){V(w.target)}function U(w){w.removeEventListener("dispose",B),R(w),K(w),w.isVideoTexture&&u.delete(w),w.isHTMLTexture&&d.delete(w)}function V(w){w.removeEventListener("dispose",O),R(w),$(w)}function W(){for(let w of g){let y=w.deref();y!==void 0&&(y.isRenderTarget===!0?V(y):U(y))}g.clear(),d.clear()}function K(w){let y=n.get(w);if(y.__webglInit===void 0)return;let G=w.source,ae=f.get(G);if(ae){let se=ae[y.__cacheKey];se.usedTimes--,se.usedTimes===0&&X(w),Object.keys(ae).length===0&&f.delete(G)}n.remove(w)}function X(w){let y=n.get(w);i.deleteTexture(y.__webglTexture);let G=w.source,ae=f.get(G);delete ae[y.__cacheKey],a.memory.textures--}function $(w){let y=n.get(w);y.__depthDisposeCallback&&y.__depthDisposeCallback();let G=w.depthTexture;if(G&&G.renderTarget===w&&U(G),w.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(y.__webglFramebuffer[se]))for(let xe=0;xe<y.__webglFramebuffer[se].length;xe++)i.deleteFramebuffer(y.__webglFramebuffer[se][xe]);else i.deleteFramebuffer(y.__webglFramebuffer[se]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[se])}else{if(Array.isArray(y.__webglFramebuffer))for(let se=0;se<y.__webglFramebuffer.length;se++)i.deleteFramebuffer(y.__webglFramebuffer[se]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let se=0;se<y.__webglColorRenderbuffer.length;se++)y.__webglColorRenderbuffer[se]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[se]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let ae=w.textures;for(let se=0,xe=ae.length;se<xe;se++){let Se=n.get(ae[se]);Se.__webglTexture&&(i.deleteTexture(Se.__webglTexture),a.memory.textures--),n.remove(ae[se])}n.remove(w)}let H=0;function ee(){H=0}function _e(){return H}function Ee(w){H=w}function Be(){let w=H;return w>=s.maxTextures&&Xe("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,w}function te(w){let y=[];return y.push(w.wrapS),y.push(w.wrapT),y.push(w.wrapR||0),y.push(w.magFilter),y.push(w.minFilter),y.push(w.anisotropy),y.push(w.internalFormat),y.push(w.format),y.push(w.type),y.push(w.generateMipmaps),y.push(w.mipmapsAutoUpdate),y.push(w.premultiplyAlpha),y.push(w.flipY),y.push(w.unpackAlignment),y.push(w.colorSpace),y.join()}function fe(w,y){let G=n.get(w);if(w.isVideoTexture&&Mt(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&G.__version!==w.version){let ae=w.image;if(ae===null)Xe("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)Xe("WebGLRenderer: Texture marked for update but image is incomplete");else{he(G,w,y);return}}else w.isExternalTexture&&(G.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+y)}function we(w,y){let G=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&G.__version!==w.version){he(G,w,y);return}else w.isExternalTexture&&(G.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+y)}function Ue(w,y){let G=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&G.__version!==w.version){he(G,w,y);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+y)}function Me(w,y){let G=n.get(w);if(w.version>0&&G.__version!==w.version){Ce(G,w,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+y)}let Oe={[Ds]:i.REPEAT,[Kn]:i.CLAMP_TO_EDGE,[so]:i.MIRRORED_REPEAT},gt={[Rt]:i.NEAREST,[Io]:i.NEAREST_MIPMAP_NEAREST,[Dc]:i.NEAREST_MIPMAP_LINEAR,[nn]:i.LINEAR,[Dh]:i.LINEAR_MIPMAP_NEAREST,[ts]:i.LINEAR_MIPMAP_LINEAR},He={[Nh]:i.NEVER,[Hc]:i.ALWAYS,[Uh]:i.LESS,[Oc]:i.LEQUAL,[Bh]:i.EQUAL,[Vc]:i.GEQUAL,[Oh]:i.GREATER,[Vh]:i.NOTEQUAL};function Re(w,y){let G=y.magFilter,ae=y.minFilter;if(y.type===An&&y.format!==jn&&y.format!==ii&&e.has("OES_texture_float_linear")===!1&&((G!==Rt||ae!==Rt&&ae!==Io)&&Rn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=Rt,ae=ae!==Rt&&ae!==nn&&y.mipmaps.length>0?Io:Rt),i.texParameteri(w,i.TEXTURE_WRAP_S,Oe[y.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,Oe[y.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,Oe[y.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,gt[G]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,gt[ae]),y.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,He[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Rt||y.minFilter!==Dc&&y.minFilter!==ts||y.type===An&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let se=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function tt(w,y){let G=!1;w.__webglInit===void 0&&(w.__webglInit=!0,y.addEventListener("dispose",B),L(y));let ae=y.source,se=f.get(ae);se===void 0&&(se={},f.set(ae,se));let xe=te(y);if(xe!==w.__cacheKey){se[xe]===void 0&&(se[xe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),se[xe].usedTimes++;let Se=se[w.__cacheKey];Se!==void 0&&(se[w.__cacheKey].usedTimes--,Se.usedTimes===0&&X(y)),w.__cacheKey=xe,w.__webglTexture=se[xe].texture}return G}function re(w,y,G){return Math.floor(Math.floor(w/G)/y)}function ge(w,y,G,ae){let xe=w.updateRanges;if(xe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,G,ae,y.data);else{xe.sort((q,M)=>q.start-M.start);let Se=0;for(let q=1;q<xe.length;q++){let M=xe[Se],D=xe[q],J=M.start+M.count,Q=re(D.start,y.width,4),le=re(M.start,y.width,4);D.start<=J+1&&Q===le&&re(D.start+D.count-1,y.width,4)===Q?M.count=Math.max(M.count,D.start+D.count-M.start):(++Se,xe[Se]=D)}xe.length=Se+1;let ne=t.getParameter(i.UNPACK_ROW_LENGTH),A=t.getParameter(i.UNPACK_SKIP_PIXELS),z=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let q=0,M=xe.length;q<M;q++){let D=xe[q],J=Math.floor(D.start/4),Q=Math.ceil(D.count/4),le=J%y.width,oe=Math.floor(J/y.width),Ie=Q,j=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,le),t.pixelStorei(i.UNPACK_SKIP_ROWS,oe),t.texSubImage2D(i.TEXTURE_2D,0,le,oe,Ie,j,G,ae,y.data)}w.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ne),t.pixelStorei(i.UNPACK_SKIP_PIXELS,A),t.pixelStorei(i.UNPACK_SKIP_ROWS,z)}}function he(w,y,G){let ae=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(ae=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(ae=i.TEXTURE_3D);let se=tt(w,y),xe=y.source;t.bindTexture(ae,w.__webglTexture,i.TEXTURE0+G);let Se=n.get(xe);if(xe.version!==Se.__version||se===!0){if(t.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let j=lt.getPrimaries(lt.workingColorSpace),Ne=y.colorSpace===bi?null:lt.getPrimaries(y.colorSpace),Le=y.colorSpace===bi||j===Ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le)}t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let A=v(y.image,!1,s.maxTextureSize);A=ze(y,A);let z=r.convert(y.format,y.colorSpace),q=r.convert(y.type),M=T(y.internalFormat,z,q,y.normalized,y.colorSpace,y.isVideoTexture);Re(ae,y);let D,J=y.mipmaps,Q=y.isVideoTexture!==!0,le=Se.__version===void 0||se===!0,oe=xe.dataReady,Ie=b(y,A);if(y.isDepthTexture)M=x(y.format===ii,y.type),le&&(Q?t.texStorage2D(i.TEXTURE_2D,1,M,A.width,A.height):t.texImage2D(i.TEXTURE_2D,0,M,A.width,A.height,0,z,q,null));else if(y.isDataTexture)if(J.length>0){Q&&le&&t.texStorage2D(i.TEXTURE_2D,Ie,M,J[0].width,J[0].height);for(let j=0,Ne=J.length;j<Ne;j++)D=J[j],Q?oe&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,D.width,D.height,z,q,D.data):t.texImage2D(i.TEXTURE_2D,j,M,D.width,D.height,0,z,q,D.data);y.generateMipmaps=!1}else Q?(le&&t.texStorage2D(i.TEXTURE_2D,Ie,M,A.width,A.height),oe&&ge(y,A,z,q)):t.texImage2D(i.TEXTURE_2D,0,M,A.width,A.height,0,z,q,A.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Q&&le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,M,J[0].width,J[0].height,A.depth);for(let j=0,Ne=J.length;j<Ne;j++)if(D=J[j],y.format!==kn)if(z!==null)if(Q){if(oe)if(y.layerUpdates.size>0){let Le=Zc(D.width,D.height,y.format,y.type);for(let be of y.layerUpdates){let Ke=D.data.subarray(be*Le/D.data.BYTES_PER_ELEMENT,(be+1)*Le/D.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,be,D.width,D.height,1,z,Ke)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,D.width,D.height,A.depth,z,D.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,j,M,D.width,D.height,A.depth,0,D.data,0,0);else Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Q?oe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,D.width,D.height,A.depth,z,q,D.data):t.texImage3D(i.TEXTURE_2D_ARRAY,j,M,D.width,D.height,A.depth,0,z,q,D.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{Q&&le&&t.texStorage2D(i.TEXTURE_2D,Ie,M,J[0].width,J[0].height);for(let j=0,Ne=J.length;j<Ne;j++)D=J[j],y.format!==kn?z!==null?Q?oe&&t.compressedTexSubImage2D(i.TEXTURE_2D,j,0,0,D.width,D.height,z,D.data):t.compressedTexImage2D(i.TEXTURE_2D,j,M,D.width,D.height,0,D.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Q?oe&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,D.width,D.height,z,q,D.data):t.texImage2D(i.TEXTURE_2D,j,M,D.width,D.height,0,z,q,D.data)}else if(y.isDataArrayTexture)if(Q){if(le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,M,A.width,A.height,A.depth),oe)if(y.layerUpdates.size>0){let j=Zc(A.width,A.height,y.format,y.type);for(let Ne of y.layerUpdates){let Le=A.data.subarray(Ne*j/A.data.BYTES_PER_ELEMENT,(Ne+1)*j/A.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ne,A.width,A.height,1,z,q,Le)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,A.width,A.height,A.depth,z,q,A.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,M,A.width,A.height,A.depth,0,z,q,A.data);else if(y.isData3DTexture)Q?(le&&t.texStorage3D(i.TEXTURE_3D,Ie,M,A.width,A.height,A.depth),oe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,A.width,A.height,A.depth,z,q,A.data)):t.texImage3D(i.TEXTURE_3D,0,M,A.width,A.height,A.depth,0,z,q,A.data);else if(y.isFramebufferTexture){if(le)if(Q)t.texStorage2D(i.TEXTURE_2D,Ie,M,A.width,A.height);else{let j=A.width,Ne=A.height;for(let Le=0;Le<Ie;Le++)t.texImage2D(i.TEXTURE_2D,Le,M,j,Ne,0,z,q,null),j>>=1,Ne>>=1}}else if(y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let j=i.canvas;if(j.getAttribute("content")!=="drawable"&&j.setAttribute("content","drawable"),A.hasAttribute("drawable")||A.setAttribute("drawable",""),A.parentNode!==j){j.appendChild(A),d.add(y),j.onpaint=Ke=>{let Et=Ke.changedElements;for(let mn of d)Et.includes(mn.image)&&(mn.needsUpdate=!0)},j.requestPaint();return}let Ne;try{Ne=j.getElementImageDefaultSize(A)}catch(Ke){if(Ke.name!=="InvalidStateError")throw Ke;j.requestPaint();return}let Le=Math.ceil(Ne.width),be=Math.ceil(Ne.height);if(Le===0||be===0)return;(le||w.__width!==Le||w.__height!==be)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Le,be,0,i.RGBA,i.UNSIGNED_BYTE,null),w.__width=Le,w.__height=be),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,A,{width:Le,height:be}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(J.length>0){if(Q&&le){let j=qe(J[0]);t.texStorage2D(i.TEXTURE_2D,Ie,M,j.width,j.height)}for(let j=0,Ne=J.length;j<Ne;j++)D=J[j],Q?oe&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,z,q,D):t.texImage2D(i.TEXTURE_2D,j,M,z,q,D);y.generateMipmaps=!1}else if(Q){if(le){let j=qe(A);t.texStorage2D(i.TEXTURE_2D,Ie,M,j.width,j.height)}oe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,z,q,A)}else t.texImage2D(i.TEXTURE_2D,0,M,z,q,A);C(y)&&y.mipmapsAutoUpdate===!0&&E(ae),Se.__version=xe.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function Ce(w,y,G){if(y.image.length!==6)return;let ae=tt(w,y),se=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+G);let xe=n.get(se);if(se.version!==xe.__version||ae===!0){t.activeTexture(i.TEXTURE0+G);let Se=lt.getPrimaries(lt.workingColorSpace),ne=y.colorSpace===bi?null:lt.getPrimaries(y.colorSpace),A=y.colorSpace===bi||Se===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,A);let z=y.isCompressedTexture||y.image[0].isCompressedTexture,q=y.image[0]&&y.image[0].isDataTexture,M=[];for(let be=0;be<6;be++)!z&&!q?M[be]=v(y.image[be],!0,s.maxCubemapSize):M[be]=q?y.image[be].image:y.image[be],M[be]=ze(y,M[be]);let D=M[0],J=r.convert(y.format,y.colorSpace),Q=r.convert(y.type),le=T(y.internalFormat,J,Q,y.normalized,y.colorSpace),oe=y.isVideoTexture!==!0,Ie=xe.__version===void 0||ae===!0,j=se.dataReady,Ne=b(y,D);Re(i.TEXTURE_CUBE_MAP,y);let Le;if(y.isDepthTexture){if(le=x(y.format===ii,y.type),Ie)if(oe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,le,D.width,D.height);else for(let be=0;be<6;be++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,le,D.width,D.height,0,J,Q,null)}else if(z){oe&&Ie&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ne,le,D.width,D.height);for(let be=0;be<6;be++){Le=M[be].mipmaps;for(let Ke=0;Ke<Le.length;Ke++){let Et=Le[Ke];y.format!==kn?J!==null?oe?j&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ke,0,0,Et.width,Et.height,J,Et.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ke,le,Et.width,Et.height,0,Et.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):oe?j&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ke,0,0,Et.width,Et.height,J,Q,Et.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ke,le,Et.width,Et.height,0,J,Q,Et.data)}}}else{if(Le=y.mipmaps,oe&&Ie){Le.length>0&&Ne++;let be=qe(M[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ne,le,be.width,be.height)}for(let be=0;be<6;be++)if(q){oe?j&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,M[be].width,M[be].height,J,Q,M[be].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,le,M[be].width,M[be].height,0,J,Q,M[be].data);for(let Ke=0;Ke<Le.length;Ke++){let mn=Le[Ke].image[be].image;oe?j&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ke+1,0,0,mn.width,mn.height,J,Q,mn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ke+1,le,mn.width,mn.height,0,J,Q,mn.data)}}else{oe?j&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,J,Q,M[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,le,J,Q,M[be]);for(let Ke=0;Ke<Le.length;Ke++){let Et=Le[Ke];oe?j&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ke+1,0,0,J,Q,Et.image[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ke+1,le,J,Q,Et.image[be])}}}C(y)&&y.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),xe.__version=se.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function pe(w,y,G,ae,se,xe){let Se=r.convert(G.format,G.colorSpace),ne=r.convert(G.type),A=T(G.internalFormat,Se,ne,G.normalized,G.colorSpace),z=n.get(y),q=n.get(G);if(q.__renderTarget=y,!z.__hasExternalTextures){let M=Math.max(1,y.width>>xe),D=Math.max(1,y.height>>xe);se===i.TEXTURE_3D||se===i.TEXTURE_2D_ARRAY?t.texImage3D(se,xe,A,M,D,y.depth,0,Se,ne,null):t.texImage2D(se,xe,A,M,D,0,Se,ne,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),ue(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,se,q.__webglTexture,0,ot(y)):(se===i.TEXTURE_2D||se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ae,se,q.__webglTexture,xe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ge(w,y,G){if(i.bindRenderbuffer(i.RENDERBUFFER,w),y.depthBuffer){let ae=y.depthTexture,se=ae&&ae.isDepthTexture?ae.type:null,xe=x(y.stencilBuffer,se),Se=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ue(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ot(y),xe,y.width,y.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,ot(y),xe,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,xe,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Se,i.RENDERBUFFER,w)}else{let ae=y.textures;for(let se=0;se<ae.length;se++){let xe=ae[se],Se=r.convert(xe.format,xe.colorSpace),ne=r.convert(xe.type),A=T(xe.internalFormat,Se,ne,xe.normalized,xe.colorSpace);ue(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ot(y),A,y.width,y.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,ot(y),A,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,A,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Fe(w,y,G){let ae=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let se=n.get(y.depthTexture);se.__renderTarget=y;let xe=ae?y.depthTexture.image[0]:y.depthTexture.image;(!se.__webglTexture||xe.width!==y.width||xe.height!==y.height)&&(xe.width=y.width,xe.height=y.height,y.depthTexture.needsUpdate=!0),ae?Me(y.depthTexture,0):fe(y.depthTexture,0);let Se=se.__webglTexture,ne=ot(y),A=ae?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,z=y.depthTexture.format===ii?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===jn)ue(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,z,A,Se,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,z,A,Se,0);else if(y.depthTexture.format===ii)ue(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,z,A,Se,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,z,A,Se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function et(w){let y=n.get(w),G=w.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==w.depthTexture){let ae=w.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),ae){let se=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,ae.removeEventListener("dispose",se)};ae.addEventListener("dispose",se),y.__depthDisposeCallback=se}y.__boundDepthTexture=ae}if(w.depthTexture&&!y.__autoAllocateDepthBuffer)if(G)for(let ae=0;ae<6;ae++)Fe(y.__webglFramebuffer[ae],w,ae);else w.texture.mipmaps.length>0?Fe(y.__webglFramebuffer[0],w,0):Fe(y.__webglFramebuffer,w,0);else if(G){y.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[ae]),y.__webglDepthbuffer[ae]===void 0)y.__webglDepthbuffer[ae]=i.createRenderbuffer(),Ge(y.__webglDepthbuffer[ae],w,!1);else{let se=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=y.__webglDepthbuffer[ae];i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,xe)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Ge(y.__webglDepthbuffer,w,!1);else{let se=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,xe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function st(w,y,G){let ae=n.get(w);y!==void 0&&pe(ae.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&et(w)}function at(w){let y=w.texture,G=n.get(w),ae=n.get(y);w.addEventListener("dispose",O),L(w);let se=w.textures,xe=w.isWebGLCubeRenderTarget===!0,Se=se.length>1;if(Se||(ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture()),ae.__version=y.version,a.memory.textures++),xe){G.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(y.mipmaps.length>0){G.__webglFramebuffer[ne]=[];for(let A=0;A<y.mipmaps.length;A++)G.__webglFramebuffer[ne][A]=i.createFramebuffer()}else G.__webglFramebuffer[ne]=i.createFramebuffer()}else{if(y.mipmaps.length>0){G.__webglFramebuffer=[];for(let ne=0;ne<y.mipmaps.length;ne++)G.__webglFramebuffer[ne]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Se)for(let ne=0,A=se.length;ne<A;ne++){let z=n.get(se[ne]);z.__webglTexture===void 0&&(z.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&ue(w)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ne=0;ne<se.length;ne++){let A=se[ne];G.__webglColorRenderbuffer[ne]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[ne]);let z=r.convert(A.format,A.colorSpace),q=r.convert(A.type),M=T(A.internalFormat,z,q,A.normalized,A.colorSpace,w.isXRRenderTarget===!0),D=ot(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,D,M,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.RENDERBUFFER,G.__webglColorRenderbuffer[ne])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Ge(G.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xe){t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture),Re(i.TEXTURE_CUBE_MAP,y);for(let ne=0;ne<6;ne++)if(y.mipmaps.length>0)for(let A=0;A<y.mipmaps.length;A++)pe(G.__webglFramebuffer[ne][A],w,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,A);else pe(G.__webglFramebuffer[ne],w,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);C(y)?E(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(Se){for(let ne=0,A=se.length;ne<A;ne++){let z=se[ne],q=n.get(z),M=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(M=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(M,q.__webglTexture),Re(M,z),pe(G.__webglFramebuffer,w,z,i.COLOR_ATTACHMENT0+ne,M,0),C(z)&&E(M)}t.unbindTexture()}else{let ne=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ne=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ne,ae.__webglTexture),Re(ne,y),y.mipmaps.length>0)for(let A=0;A<y.mipmaps.length;A++)pe(G.__webglFramebuffer[A],w,y,i.COLOR_ATTACHMENT0,ne,A);else pe(G.__webglFramebuffer,w,y,i.COLOR_ATTACHMENT0,ne,0);C(y)?E(ne):y.mipmaps.length>0&&i.texParameteri(ne,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&et(w)}function F(w){let y=w.textures;for(let G=0,ae=y.length;G<ae;G++){let se=y[G];if(C(se)&&se.mipmapsAutoUpdate===!0){let xe=P(w),Se=n.get(se).__webglTexture;t.bindTexture(xe,Se),E(xe),t.unbindTexture()}}}let Tt=[];function Ze(w){if(w.samples>0){if(ue(w)===!1){let y=w.textures,G=w.width,ae=w.height,se=i.COLOR_BUFFER_BIT,xe=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=n.get(w),ne=y.length>1;if(ne)for(let z=0;z<y.length;z++)t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+z,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+z,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let z=0;z<y.length;z++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(se|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(se|=i.STENCIL_BUFFER_BIT)),ne){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Se.__webglColorRenderbuffer[z]);let q=n.get(y[z]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,q,0)}i.blitFramebuffer(0,0,G,ae,0,0,G,ae,se,i.NEAREST),l===!0&&(Tt.length=0,Tt.push(i.COLOR_ATTACHMENT0+z),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&Tt.push(xe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Tt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ne)for(let z=0;z<y.length;z++){t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+z,i.RENDERBUFFER,Se.__webglColorRenderbuffer[z]);let q=n.get(y[z]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+z,i.TEXTURE_2D,q,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let y=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function ot(w){return Math.min(s.maxSamples,w.samples)}function ue(w){let y=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Mt(w){let y=a.render.frame;u.get(w)!==y&&(u.set(w,y),w.update())}function ze(w,y){let G=w.colorSpace,ae=w.format,se=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||G!==_r&&G!==bi&&(lt.getTransfer(G)===xt?(ae!==kn||se!==fn)&&Xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):We("WebGLTextures: Unsupported texture color space:",G)),y}function qe(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=Be,this.resetTextureUnits=ee,this.getTextureUnits=_e,this.setTextureUnits=Ee,this.setTexture2D=fe,this.setTexture2DArray=we,this.setTexture3D=Ue,this.setTextureCube=Me,this.rebindTextures=st,this.setupRenderTarget=at,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Ze,this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=ue,this.dispose=W}function g_(i,e){function t(n,s=bi){let r,a=lt.getTransfer(s);if(n===fn)return i.UNSIGNED_BYTE;if(n===Fo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===No)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Fc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Nc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ic)return i.BYTE;if(n===Lc)return i.SHORT;if(n===Ys)return i.UNSIGNED_SHORT;if(n===Lo)return i.INT;if(n===zn)return i.UNSIGNED_INT;if(n===An)return i.FLOAT;if(n===Tn)return i.HALF_FLOAT;if(n===Uc)return i.ALPHA;if(n===Bc)return i.RGB;if(n===kn)return i.RGBA;if(n===jn)return i.DEPTH_COMPONENT;if(n===ii)return i.DEPTH_STENCIL;if(n===Uo)return i.RED;if(n===Bo)return i.RED_INTEGER;if(n===Hi)return i.RG;if(n===Oo)return i.RG_INTEGER;if(n===Vo)return i.RGBA_INTEGER;if(n===Qr||n===jr||n===ea||n===ta)if(a===xt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Qr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Qr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ta)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ho||n===Go||n===zo||n===ko)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ho)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Go)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===zo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ko)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wo||n===Xo||n===qo||n===Yo||n===Jo||n===na||n===Zo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Wo||n===Xo)return a===xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===qo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Yo)return r.COMPRESSED_R11_EAC;if(n===Jo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===na)return r.COMPRESSED_RG11_EAC;if(n===Zo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===$o||n===Ko||n===Qo||n===jo||n===el||n===tl||n===nl||n===il||n===sl||n===rl||n===al||n===ol||n===ll||n===cl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===$o)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ko)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Qo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===jo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===el)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===tl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===nl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===il)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===sl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===rl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===al)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ol)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ll)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===cl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ul||n===hl||n===dl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ul)return a===xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===hl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===dl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fl||n===pl||n===ia||n===ml)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===fl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===pl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ia)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ml)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ns?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var x_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,__=`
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

}`,uu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Lr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Xt({vertexShader:x_,fragmentShader:__,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new It(new Mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hu=class extends ei{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,g=null,_=typeof XRWebGLBinding<"u",p=new uu,m={},v=t.getContextAttributes(),C=null,E=null,P=[],T=[],x=new de,b=null,L=null,R=new Qt;R.viewport=new St;let B=new Qt;B.viewport=new St;let O=[R,B],U=new Po,V=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let fe=P[te];return fe===void 0&&(fe=new Us,P[te]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(te){let fe=P[te];return fe===void 0&&(fe=new Us,P[te]=fe),fe.getGripSpace()},this.getHand=function(te){let fe=P[te];return fe===void 0&&(fe=new Us,P[te]=fe),fe.getHandSpace()};function K(te){let fe=T.indexOf(te.inputSource);if(fe===-1)return;let we=P[fe];we!==void 0&&(we.update(te.inputSource,te.frame,c||a),we.dispatchEvent({type:te.type,data:te.inputSource}))}function X(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",$);for(let te=0;te<P.length;te++){let fe=T[te];fe!==null&&(T[te]=null,P[te].disconnect(fe))}V=null,W=null,p.reset();for(let te in m)delete m[te];if(e.setRenderTarget(C),f=null,h=null,d=null,s=null,E=null,Be.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(x.width,x.height,!1),L!==null){let te=L.camera;te.fov=L.fov,te.zoom=L.zoom,te.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){r=te,n.isPresenting===!0&&Xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){o=te,n.isPresenting===!0&&Xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(te){c=te},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(te){if(s=te,s!==null){if(C=e.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",X),s.addEventListener("inputsourceschange",$),v.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,Ue=null,Me=null;v.depth&&(Me=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=v.stencil?ii:jn,Ue=v.stencil?ns:zn);let Oe={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Oe),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),E=new rn(h.textureWidth,h.textureHeight,{format:kn,type:fn,depthTexture:new _i(h.textureWidth,h.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let we={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,we),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new rn(f.framebufferWidth,f.framebufferHeight,{format:kn,type:fn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Be.setContext(s),Be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function $(te){for(let fe=0;fe<te.removed.length;fe++){let we=te.removed[fe],Ue=T.indexOf(we);Ue>=0&&(T[Ue]=null,P[Ue].disconnect(we))}for(let fe=0;fe<te.added.length;fe++){let we=te.added[fe],Ue=T.indexOf(we);if(Ue===-1){for(let Oe=0;Oe<P.length;Oe++)if(Oe>=T.length){T.push(we),Ue=Oe;break}else if(T[Oe]===null){T[Oe]=we,Ue=Oe;break}if(Ue===-1)break}let Me=P[Ue];Me&&Me.connect(we)}}function H(te,fe){fe===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(fe.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(s===null)return;let fe=te.near,we=te.far;p.texture!==null&&(p.depthNear>0&&(fe=p.depthNear),p.depthFar>0&&(we=p.depthFar)),U.near=B.near=R.near=fe,U.far=B.far=R.far=we,(V!==U.near||W!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),V=U.near,W=U.far),U.layers.mask=te.layers.mask|6,R.layers.mask=U.layers.mask&-5,B.layers.mask=U.layers.mask&-3;let Ue=te.parent,Me=U.cameras;H(U,Ue);for(let Oe=0;Oe<Me.length;Oe++)H(Me[Oe],Ue);U.projectionMatrix.copy(R.projectionMatrix),U.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&te.isPerspectiveCamera&&(L={camera:te,fov:te.fov,zoom:te.zoom}),ee(te,U,Ue)};function ee(te,fe,we){we===null?te.matrix.copy(fe.matrixWorld):(te.matrix.copy(we.matrixWorld),te.matrix.invert(),te.matrix.multiply(fe.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(fe.projectionMatrix),te.projectionMatrixInverse.copy(fe.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=Fs*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(te){l=te,h!==null&&(h.fixedFoveation=te),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=te)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(U)},this.getCameraTexture=function(te){return m[te]};let _e=null;function Ee(te,fe){if(u=fe.getViewerPose(c||a),g=fe,u!==null){let we=u.views;f!==null&&(e.setRenderTargetFramebuffer(E,f.framebuffer),e.setRenderTarget(E));let Ue=!1;we.length!==U.cameras.length&&(U.cameras.length=0,Ue=!0);for(let He=0;He<we.length;He++){let Re=we[He],tt=null;if(f!==null)tt=f.getViewport(Re);else{let ge=d.getViewSubImage(h,Re);tt=ge.viewport,He===0&&(e.setRenderTargetTextures(E,ge.colorTexture,ge.depthStencilTexture),e.setRenderTarget(E))}let re=O[He];re===void 0&&(re=new Qt,re.layers.enable(He),re.viewport=new St,O[He]=re),re.matrix.fromArray(Re.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(Re.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(tt.x,tt.y,tt.width,tt.height),He===0&&(U.matrix.copy(re.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ue===!0&&U.cameras.push(re)}let Me=s.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let He=d.getDepthInformation(we[0]);He&&He.isValid&&He.texture&&p.init(He,s.renderState)}if(Me&&Me.includes("camera-access")&&_){e.state.unbindTexture(),d=n.getBinding();for(let He=0;He<we.length;He++){let Re=we[He].camera;if(Re){let tt=m[Re];tt||(tt=new Lr,m[Re]=tt);let re=d.getCameraImage(Re);tt.sourceTexture=re}}}}for(let we=0;we<P.length;we++){let Ue=T[we],Me=P[we];Ue!==null&&Me!==void 0&&Me.update(Ue,fe,c||a)}_e&&_e(te,fe),fe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:fe}),g=null}let Be=new vd;Be.setAnimationLoop(Ee),this.setAnimationLoop=function(te){_e=te},this.dispose=function(){}}},y_=new ct,Dd=new $e;Dd.set(-1,0,0,0,1,0,0,0,1);function S_(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,qc(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,C,E){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),h(p,m),m.isMeshPhysicalMaterial&&f(p,m,E)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,v,C):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===an&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===an&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=e.get(m),C=v.envMap,E=v.envMapRotation;C&&(p.envMap.value=C,p.envMapRotation.value.setFromMatrix4(y_.makeRotationFromEuler(E)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Dd),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,C){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=C*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function h(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,v){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===an&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){let v=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function v_(i,e,t,n){let s={},r={};function a(v,C){let E=C.program;n.uniformBlockBinding(v,E,s[v.id])}function o(v,C){let E=s[v.id];E===void 0&&(g(v),E=l(v),s[v.id]=E,v.addEventListener("dispose",p));let P=C.program;n.updateUBOMapping(v,P);let T=e.render.frame;r[v.id]!==T&&(c(v),r[v.id]=T)}function l(v){let C=i.createBuffer(),E=v.__size,P=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,C),i.bufferData(i.UNIFORM_BUFFER,E,P),i.bindBuffer(i.UNIFORM_BUFFER,null),C}function c(v){let C=s[v.id],E=v.uniforms,P=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let T=0,x=E.length;T<x;T++){let b=E[T];if(Array.isArray(b))for(let L=0,R=b.length;L<R;L++)u(b[L],T,L,P);else u(b,T,0,P)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,C,E,P){if(h(v,C,E,P)===!0){let T=v.__offset,x=v.value;if(Array.isArray(x)){let b=0;for(let L=0;L<x.length;L++){let R=x[L],B=_(R,!0);d(R,v.__data,b),b+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,v.__data)}}function d(v,C,E){typeof v=="number"||typeof v=="boolean"?C[E]=v:v.isMatrix3?(C[E]=v.elements[0],C[E+1]=v.elements[1],C[E+2]=v.elements[2],C[E+3]=0,C[E+4]=v.elements[3],C[E+5]=v.elements[4],C[E+6]=v.elements[5],C[E+7]=0,C[E+8]=v.elements[6],C[E+9]=v.elements[7],C[E+10]=v.elements[8],C[E+11]=0):ArrayBuffer.isView(v)?C.set(v.subarray(0,C.length-E),E):v.toArray(C,E)}function h(v,C,E,P){let T=v.value,x=C+"_"+E;if(Array.isArray(T)){P[x]===void 0&&(P[x]=[]);let b=P[x],L=!1;for(let R=0;R<T.length;R++)f(T[R],b,R)===!0&&(L=!0);return L}return f(T,P,x)}function f(v,C,E){if(C[E]===void 0)return typeof v=="number"||typeof v=="boolean"?C[E]=v:ArrayBuffer.isView(v)?C[E]=v.slice():C[E]=v.clone(),!0;{let P=C[E];if(typeof v=="number"||typeof v=="boolean"){if(P!==v)return C[E]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(P.equals(v)===!1)return P.copy(v),!0}}return!1}function g(v){let C=v.uniforms,E=0,P=16;for(let x=0,b=C.length;x<b;x++){let L=Array.isArray(C[x])?C[x]:[C[x]];for(let R=0,B=L.length;R<B;R++){let O=L[R],U=Array.isArray(O.value)?O.value:[O.value],V=Array.isArray(C[x])||Array.isArray(O.value),W=E;for(let X=0,$=U.length;X<$;X++){let H=U[X],ee=_(H,V),_e=E%P,Ee=_e%ee.boundary,Be=_e+Ee;E+=Ee,Be!==0&&P-Be<ee.storage&&(E+=P-Be),X===0&&(W=E),E+=ee.storage}let K=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new K((E-W)/Float32Array.BYTES_PER_ELEMENT),O.__offset=W}}let T=E%P;return T>0&&(E+=P-T),v.__size=E,v.__cache={},this}function _(v,C){let E={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(E.boundary=4,E.storage=4):v.isVector2?(E.boundary=8,E.storage=8):v.isVector3||v.isColor?(E.boundary=16,E.storage=12):v.isVector4?(E.boundary=16,E.storage=16):v.isMatrix3?(E.boundary=16,E.storage=48):v.isMatrix4?(E.boundary=16,E.storage=64):v.isTexture?Xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(E.boundary=16,E.storage=v.byteLength):Xe("WebGLRenderer: Unsupported uniform value type.",v),C===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function p(v){let C=v.target;C.removeEventListener("dispose",p),i.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}var M_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),si=null;function b_(){return si===null&&(si=new Cr(M_,16,16,Hi,Tn),si.name="DFG_LUT",si.minFilter=nn,si.magFilter=nn,si.wrapS=Kn,si.wrapT=Kn,si.generateMipmaps=!1,si.needsUpdate=!0),si}var bl=class{constructor(e={}){let{canvas:t=Gh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=fn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let _=f,p=new Set([Vo,Oo,Bo]),m=new Set([fn,zn,Ys,ns,Fo,No]),v=new Uint32Array(4),C=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},P=null,T=null,x=[],b=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,B=!1,O=null,U=null,V=null,W=null;this._outputColorSpace=tn;let K=0,X=0,$=null,H=-1,ee=null,_e=new St,Ee=new St,Be=null,te=new Je(0),fe=0,we=t.width,Ue=t.height,Me=1,Oe=null,gt=null,He=new St(0,0,we,Ue),Re=new St(0,0,we,Ue),tt=!1,re=new Di,ge=new co,he=!1,Ce=!1,pe=new ct,Ge=new N,Fe=new St,et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function at(){return $===null?Me:1}let F=n;function Tt(S,I){return t.getContext(S,I)}let Ze,ot,ue,Mt,ze,qe,w,y,G,ae,se,xe,Se,ne,A,z,q,M,D,J,Q,le,oe;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ne,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",be,!1),F===null){let I="webgl2";if(F=Tt(I,S),F===null)throw Tt(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ie()}catch(S){throw t.removeEventListener("webglcontextlost",Ne,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",be,!1),We("WebGLRenderer: "+S.message),S}function Ie(){Ze=new Fg(F),Ze.init(),Q=new g_(F,Ze),ot=new bg(F,Ze,e,Q),ue=new p_(F,Ze),ot.reversedDepthBuffer&&h&&ue.buffers.depth.setReversed(!0),U=F.createFramebuffer(),V=F.createFramebuffer(),W=F.createFramebuffer(),Mt=new Bg(F),ze=new e_,qe=new m_(F,Ze,ue,ze,ot,Q,Mt),w=new Lg(R),y=new Up(F),le=new vg(F,y),G=new Ng(F,y,Mt,le),ae=new Vg(F,G,y,le,Mt),M=new Og(F,ot,qe),A=new Ag(ze),se=new jx(R,w,Ze,ot,le,A),xe=new S_(R,ze),Se=new n_,ne=new l_(Ze),q=new Sg(R,w,ue,ae,g,l),z=new f_(R,ae,ot),oe=new v_(F,Mt,ot,ue),D=new Mg(F,Ze,Mt),J=new Ug(F,Ze,Mt),Mt.programs=se.programs,R.capabilities=ot,R.extensions=Ze,R.properties=ze,R.renderLists=Se,R.shadowMap=z,R.state=ue,R.info=Mt}_!==fn&&(L=new Gg(_,t.width,t.height,o,s,r));let j=new hu(R,F);this.xr=j,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let S=Ze.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Ze.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return Me},this.setPixelRatio=function(S){S===void 0||S===Me||(Me=S,this.setSize(we,Ue,!1))},this.getSize=function(S){return S.set(we,Ue)},this.setSize=function(S,I,Z=!0){if(j.isPresenting){Xe("WebGLRenderer: Can't change size while VR device is presenting.");return}we=S,Ue=I,t.width=Math.floor(S*Me),t.height=Math.floor(I*Me),Z===!0&&(t.style.width=S+"px",t.style.height=I+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,S,I)},this.getDrawingBufferSize=function(S){return S.set(we*Me,Ue*Me).floor()},this.setDrawingBufferSize=function(S,I,Z){we=S,Ue=I,Me=Z,t.width=Math.floor(S*Z),t.height=Math.floor(I*Z),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,S,I)},this.setEffects=function(S){if(_===fn){We("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let I=0;I<S.length;I++)if(S[I].isOutputPass===!0){Xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(_e)},this.getViewport=function(S){return S.copy(He)},this.setViewport=function(S,I,Z,k){S.isVector4?He.set(S.x,S.y,S.z,S.w):He.set(S,I,Z,k),ue.viewport(_e.copy(He).multiplyScalar(at()).round())},this.getScissor=function(S){return S.copy(Re)},this.setScissor=function(S,I,Z,k){S.isVector4?Re.set(S.x,S.y,S.z,S.w):Re.set(S,I,Z,k),ue.scissor(Ee.copy(Re).multiplyScalar(at()).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(S){ue.setScissorTest(tt=S)},this.setOpaqueSort=function(S){Oe=S},this.setTransparentSort=function(S){gt=S},this.getClearColor=function(S){return S.copy(q.getClearColor())},this.setClearColor=function(){q.setClearColor(...arguments)},this.getClearAlpha=function(){return q.getClearAlpha()},this.setClearAlpha=function(){q.setClearAlpha(...arguments)},this.clear=function(S=!0,I=!0,Z=!0){let k=0;if(S){let Y=!1;if($!==null){let ye=$.texture.format;Y=p.has(ye)}if(Y){let ye=$.texture.type,Pe=m.has(ye),me=q.getClearColor(),ie=q.getClearAlpha(),ce=me.r,Ae=me.g,Ye=me.b;Pe?(v[0]=ce,v[1]=Ae,v[2]=Ye,v[3]=ie,F.clearBufferuiv(F.COLOR,0,v)):(C[0]=ce,C[1]=Ae,C[2]=Ye,C[3]=ie,F.clearBufferiv(F.COLOR,0,C))}else k|=F.COLOR_BUFFER_BIT}I&&(k|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(k|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&F.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),O=S},this.dispose=function(){t.removeEventListener("webglcontextlost",Ne,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",be,!1),L!==null&&L.dispose(),q.dispose(),Se.dispose(),ne.dispose(),qe.dispose(),ze.dispose(),w.dispose(),ae.dispose(),G.dispose(),le.dispose(),oe.dispose(),se.dispose(),j.dispose(),j.removeEventListener("sessionstart",Yn),j.removeEventListener("sessionend",tr),gn.stop()};function Ne(S){S.preventDefault(),zc("WebGLRenderer: Context Lost."),B=!0}function Le(){zc("WebGLRenderer: Context Restored."),B=!1;let S=Mt.autoReset,I=z.enabled,Z=z.autoUpdate,k=z.needsUpdate,Y=z.type;Ie(),Mt.autoReset=S,z.enabled=I,z.autoUpdate=Z,z.needsUpdate=k,z.type=Y}function be(S){We("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Ke(S){let I=S.target;I.removeEventListener("dispose",Ke),Et(I)}function Et(S){mn(S),ze.remove(S)}function mn(S){let I=ze.get(S).programs;I!==void 0&&(I.forEach(function(Z){se.releaseProgram(Z)}),(S.isShaderMaterial||S.isNodeMaterial)&&se.releaseShaderCache(S))}this.renderBufferDirect=function(S,I,Z,k,Y,ye){I===null&&(I=et);let Pe=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,me=sr(S,I,Z,k,Y);ue.setMaterial(k,Pe);let ie=Z.index,ce=1;if(k.wireframe===!0){if(ie=G.getWireframeAttribute(Z),ie===void 0)return;ce=2}let Ae=Z.drawRange,Ye=Z.attributes.position,ve=Ae.start*ce,je=(Ae.start+Ae.count)*ce;ye!==null&&(ve=Math.max(ve,ye.start*ce),je=Math.min(je,(ye.start+ye.count)*ce)),ie!==null?(ve=Math.max(ve,0),je=Math.min(je,ie.count)):Ye!=null&&(ve=Math.max(ve,0),je=Math.min(je,Ye.count));let ht=je-ve;if(ht<0||ht===1/0)return;le.setup(Y,k,me,Z,ie);let dt,yt=D;if(ie!==null&&(dt=y.get(ie),yt=J,yt.setIndex(dt)),Y.isMesh)k.wireframe===!0?(ue.setLineWidth(k.wireframeLinewidth*at()),yt.setMode(F.LINES)):yt.setMode(F.TRIANGLES);else if(Y.isLine){let Ht=k.linewidth;Ht===void 0&&(Ht=1),ue.setLineWidth(Ht*at()),Y.isLineSegments?yt.setMode(F.LINES):Y.isLineLoop?yt.setMode(F.LINE_LOOP):yt.setMode(F.LINE_STRIP)}else Y.isPoints?yt.setMode(F.POINTS):Y.isSprite&&yt.setMode(F.TRIANGLES);if(Y.isBatchedMesh)if(Ze.get("WEBGL_multi_draw"))yt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Ht=Y._multiDrawStarts,De=Y._multiDrawCounts,kt=Y._multiDrawCount,ft=ie?y.get(ie).bytesPerElement:1,li=ze.get(k).currentProgram.getUniforms();for(let Gt=0;Gt<kt;Gt++)li.setValue(F,"_gl_DrawID",Gt),yt.render(Ht[Gt]/ft,De[Gt])}else if(Y.isInstancedMesh)yt.renderInstances(ve,ht,Y.count);else if(Z.isInstancedBufferGeometry){let Ht=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,De=Math.min(Z.instanceCount,Ht);yt.renderInstances(ve,ht,De)}else yt.render(ve,ht)};function xa(S,I,Z,k){O!==null&&S.isNodeMaterial&&O.setObject(k,S),he===!0&&A.setState(S,Z,!1),S.transparent===!0&&S.side===dn&&S.forceSinglePass===!1?(S.side=an,S.needsUpdate=!0,wt(S,I,k),S.side=Oi,S.needsUpdate=!0,wt(S,I,k),S.side=dn):wt(S,I,k)}this.compile=function(S,I,Z=null){Z===null&&(Z=S),O!==null&&O.renderStart(S,I,Z),T=ne.get(Z),T.init(I),b.push(T),Z.traverseVisible(function(Y){Y.isLight&&Y.layers.test(I.layers)&&(T.pushLight(Y),Y.castShadow&&T.pushShadow(Y))}),S!==Z&&S.traverseVisible(function(Y){Y.isLight&&Y.layers.test(I.layers)&&(T.pushLight(Y),Y.castShadow&&T.pushShadow(Y))}),T.setupLights(),O!==null&&O.updateLights(T.state.lightsArray),Ce=this.localClippingEnabled,he=A.init(this.clippingPlanes,Ce),he===!0&&A.setGlobalState(this.clippingPlanes,I),O!==null&&z.render(T.state.shadowsArray,Z,I);let k=new Set;return S.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let ye=Y.material;if(ye)if(Array.isArray(ye))for(let Pe=0;Pe<ye.length;Pe++){let me=ye[Pe];xa(me,Z,I,Y),k.add(me)}else xa(ye,Z,I,Y),k.add(ye)}),T=b.pop(),O!==null&&O.renderEnd(),k},this.compileAsync=function(S,I,Z=null){let k=this.compile(S,I,Z);return new Promise(Y=>{function ye(){if(k.forEach(function(Pe){let ie=ze.get(Pe).currentProgram;(ie===void 0||ie.isReady())&&k.delete(Pe)}),k.size===0){Y(S);return}setTimeout(ye,10)}Ze.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let Nn=null;function Ti(S){Nn&&Nn(S)}function Yn(){gn.stop()}function tr(){gn.start()}let gn=new vd;gn.setAnimationLoop(Ti),typeof self<"u"&&gn.setContext(self),this.setAnimationLoop=function(S){Nn=S,j.setAnimationLoop(S),S===null?gn.stop():gn.start()},j.addEventListener("sessionstart",Yn),j.addEventListener("sessionend",tr),this.render=function(S,I){if(I!==void 0&&I.isCamera!==!0){We("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;O!==null&&O.renderStart(S,I);let Z=j.enabled===!0&&j.isPresenting===!0,k=L!==null&&($===null||Z)&&L.begin(R,$);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(j.cameraAutoUpdate===!0&&j.updateCamera(I),I=j.getCamera()),S.isScene===!0&&S.onBeforeRender(R,S,I,$),T=ne.get(S,b.length),T.init(I),T.state.textureUnits=qe.getTextureUnits(),b.push(T),pe.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?ge.setFromArrayCamera(I):re.setFromProjectionMatrix(pe,Cn,I.reversedDepth),Ce=this.localClippingEnabled,he=A.init(this.clippingPlanes,Ce),P=Se.get(S,x.length),P.init(),x.push(P),this.info.render.frame++,j.enabled===!0&&j.isPresenting===!0){let Pe=R.xr.getDepthSensingMesh();Pe!==null&&nr(Pe,I,-1/0,R.sortObjects)}nr(S,I,0,R.sortObjects),P.finish(),O!==null&&O.updateLights(T.state.lightsArray),R.sortObjects===!0&&P.sort(Oe,gt),st=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,st&&q.addToRenderList(P,S),this.info.autoReset===!0&&this.info.reset(),he===!0&&A.beginShadows();let Y=T.state.shadowsArray;if(z.render(Y,S,I),he===!0&&A.endShadows(),(k&&L.hasRenderPass())===!1){let Pe=P.opaque,me=P.transmissive;if(T.setupLights(),I.isArrayCamera){let ie=I.cameras;if(me.length>0)for(let ce=0,Ae=ie.length;ce<Ae;ce++){let Ye=ie[ce];_a(Pe,me,S,Ye)}st&&q.render(S);for(let ce=0,Ae=ie.length;ce<Ae;ce++){let Ye=ie[ce];ds(P,S,Ye,Ye.viewport)}}else me.length>0&&_a(Pe,me,S,I),st&&q.render(S),ds(P,S,I)}$!==null&&X===0&&(qe.updateMultisampleRenderTarget($),qe.updateRenderTargetMipmap($)),k&&L.end(R),S.isScene===!0&&S.onAfterRender(R,S,I),le.resetDefaultState(),H=-1,ee=null,b.pop(),b.length>0?(T=b[b.length-1],qe.setTextureUnits(T.state.textureUnits),he===!0&&A.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?P=x[x.length-1]:P=null,O!==null&&O.renderEnd()};function nr(S,I,Z,k){if(S.visible===!1)return;if(S.layers.test(I.layers)){if(S.isGroup)Z=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(I);else if(S.isLight)T.pushLight(S),S.castShadow&&T.pushShadow(S);else if(S.isSprite){let Pe=I.isArrayCamera?ge:re;if(!S.frustumCulled||S.intersectsFrustum(Pe)){k&&Fe.setFromMatrixPosition(S.matrixWorld).applyMatrix4(pe);let me=ae.update(S),ie=S.material;ie.visible&&P.push(S,me,ie,Z,Fe.z,null,I)}}else if(S.isMesh||S.isLine||S.isPoints){let Pe=I.isArrayCamera?ge:re;if(!S.frustumCulled||S.intersectsFrustum(Pe)){let me=ae.update(S),ie=S.material;if(k&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Fe.copy(S.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),Fe.copy(me.boundingSphere.center)),Fe.applyMatrix4(S.matrixWorld).applyMatrix4(pe)),Array.isArray(ie)){let ce=me.groups;for(let Ae=0,Ye=ce.length;Ae<Ye;Ae++){let ve=ce[Ae],je=ie[ve.materialIndex];je&&je.visible&&P.push(S,me,je,Z,Fe.z,ve,I)}}else ie.visible&&P.push(S,me,ie,Z,Fe.z,null,I)}}}let ye=S.children;for(let Pe=0,me=ye.length;Pe<me;Pe++)nr(ye[Pe],I,Z,k)}function ds(S,I,Z,k){let{opaque:Y,transmissive:ye,transparent:Pe}=S;T.setupLightsView(Z),he===!0&&A.setGlobalState(R.clippingPlanes,Z),k&&ue.viewport(_e.copy(k)),Y.length>0&&fs(Y,I,Z),ye.length>0&&fs(ye,I,Z),Pe.length>0&&fs(Pe,I,Z),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function _a(S,I,Z,k){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[k.id]===void 0){let ve=Ze.has("EXT_color_buffer_half_float")||Ze.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[k.id]=new rn(1,1,{generateMipmaps:!0,type:ve?Tn:fn,minFilter:ts,samples:Math.max(4,ot.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:lt.workingColorSpace})}let ye=T.state.transmissionRenderTarget[k.id],Pe=k.viewport||_e;ye.setSize(Pe.z*R.transmissionResolutionScale,Pe.w*R.transmissionResolutionScale);let me=R.getRenderTarget(),ie=R.getActiveCubeFace(),ce=R.getActiveMipmapLevel();R.setRenderTarget(ye),R.getClearColor(te),fe=R.getClearAlpha(),fe<1&&R.setClearColor(16777215,.5),R.clear(),st&&q.render(Z);let Ae=R.toneMapping;R.toneMapping=ni;let Ye=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),T.setupLightsView(k),he===!0&&A.setGlobalState(R.clippingPlanes,k),fs(S,Z,k),qe.updateMultisampleRenderTarget(ye),qe.updateRenderTargetMipmap(ye),Ze.has("WEBGL_multisampled_render_to_texture")===!1){let ve=!1;for(let je=0,ht=I.length;je<ht;je++){let dt=I[je],{object:yt,geometry:Ht,material:De,group:kt}=dt;if(De.side===dn&&yt.layers.test(k.layers)){let ft=De.side;De.side=an,De.needsUpdate=!0,ir(yt,Z,k,Ht,De,kt),De.side=ft,De.needsUpdate=!0,ve=!0}}ve===!0&&(qe.updateMultisampleRenderTarget(ye),qe.updateRenderTargetMipmap(ye))}R.setRenderTarget(me,ie,ce),R.setClearColor(te,fe),Ye!==void 0&&(k.viewport=Ye),R.toneMapping=Ae}function fs(S,I,Z){let k=I.isScene===!0?I.overrideMaterial:null;for(let Y=0,ye=S.length;Y<ye;Y++){let Pe=S[Y],{object:me,geometry:ie,group:ce}=Pe,Ae=Pe.material;Ae.allowOverride===!0&&k!==null&&(Ae=k),me.layers.test(Z.layers)&&ir(me,I,Z,ie,Ae,ce)}}function ir(S,I,Z,k,Y,ye){O!==null&&Y.isNodeMaterial&&O.setObject(S,Y),S.onBeforeRender(R,I,Z,k,Y,ye),S.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),Y.onBeforeRender(R,I,Z,k,S,ye),Y.transparent===!0&&Y.side===dn&&Y.forceSinglePass===!1?(Y.side=an,Y.needsUpdate=!0,R.renderBufferDirect(Z,I,k,Y,S,ye),Y.side=Oi,Y.needsUpdate=!0,R.renderBufferDirect(Z,I,k,Y,S,ye),Y.side=dn):R.renderBufferDirect(Z,I,k,Y,S,ye),S.onAfterRender(R,I,Z,k,Y,ye)}function Jt(S){let I=0;for(let Z of S)Z.texture!==null&&I++;return I}function wt(S,I,Z){I.isScene!==!0&&(I=et);let k=ze.get(S),Y=T.state.lights,ye=T.state.shadowsArray,Pe=Y.state.version,me=se.getParameters(S,Y.state,ye,I,Z,T.state.lightProbeGridArray),ie=se.getProgramCacheKey(me),ce=k.programs;k.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?I.environment:null,k.fog=I.fog;let Ae=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;k.envMap=w.get(S.envMap||k.environment,Ae),k.envMapRotation=k.environment!==null&&S.envMap===null?I.environmentRotation:S.envMapRotation,ce===void 0&&(S.addEventListener("dispose",Ke),ce=new Map,k.programs=ce,k.programVariants=new Map);let Ye=ce.get(ie);if(Ye!==void 0){if(k.currentProgram===Ye&&k.lightsStateVersion===Pe)return en(S,me),Ye}else me.uniforms=se.getUniforms(S),O!==null&&S.isNodeMaterial&&O.build(S,Z,me),S.onBeforeCompile(me,R),Ye=se.acquireProgram(me,ie),ce.set(ie,Ye),k.uniforms=me.uniforms;let ve=k.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(ve.clippingPlanes=A.uniform),en(S,me),k.needsLights=hn(S),k.lightsStateVersion=Pe,k.needsLights&&(ve.ambientLightColor.value=Y.state.ambient,ve.sunLights.value=Y.state.sun,ve.sunLightShadows.value=Y.state.sunShadow,ve.directionalLights.value=Y.state.directional,ve.directionalLightShadows.value=Y.state.directionalShadow,ve.spotLights.value=Y.state.spot,ve.spotLightShadows.value=Y.state.spotShadow,ve.rectAreaLights.value=Y.state.rectArea,ve.ltc_1.value=Y.state.rectAreaLTC1,ve.ltc_2.value=Y.state.rectAreaLTC2,ve.pointLights.value=Y.state.point,ve.pointLightShadows.value=Y.state.pointShadow,ve.hemisphereLights.value=Y.state.hemi,ve.sunShadowMatrix.value=Y.state.sunShadowMatrix,ve.sunShadowCascade.value=Y.state.sunShadowCascade,ve.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,ve.spotLightMatrix.value=Y.state.spotLightMatrix,ve.spotLightMap.value=Y.state.spotLightMap,ve.pointShadowMatrix.value=Y.state.pointShadowMatrix),k.numLightProbeGrids=Jt(T.state.lightProbeGridArray),k.currentProgram=Ye,k.uniformsList=null,Ye}function un(S,I,Z,k,Y){let ye=ze.get(S),Pe=ye.currentProgram.id+","+k+","+Y,me=ye.programVariants.get(Pe);return me===void 0?(me=wt(S,I,Z),ye.programVariants.set(Pe,me)):(ye.currentProgram=me,ye.uniformsList=null,ye.outputColorSpace=k,ye.toneMapping=Y),me}function Zt(S){if(S.uniformsList===null){let I=S.currentProgram.getUniforms();S.uniformsList=Js.seqWithValue(I.seq,S.uniforms)}return S.uniformsList}function en(S,I){let Z=ze.get(S);Z.outputColorSpace=I.outputColorSpace,Z.batching=I.batching,Z.batchingColor=I.batchingColor,Z.instancing=I.instancing,Z.instancingColor=I.instancingColor,Z.instancingMorph=I.instancingMorph,Z.skinning=I.skinning,Z.morphTargets=I.morphTargets,Z.morphNormals=I.morphNormals,Z.morphColors=I.morphColors,Z.morphTargetsCount=I.morphTargetsCount,Z.numClippingPlanes=I.numClippingPlanes,Z.numIntersection=I.numClipIntersection,Z.vertexAlphas=I.vertexAlphas,Z.vertexTangents=I.vertexTangents,Z.toneMapping=I.toneMapping}function sr(S,I,Z,k,Y){I.isScene!==!0&&(I=et),qe.resetTextureUnits();let ye=I.fog,Pe=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?I.environment:null,me=$===null?R.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:lt.workingColorSpace,ie=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,ce=w.get(k.envMap||Pe,ie),Ae=k.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Ye=!!Z.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),ve=!!Z.morphAttributes.position,je=!!Z.morphAttributes.normal,ht=!!Z.morphAttributes.color,dt=ni;k.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(dt=R.toneMapping);let yt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Ht=yt!==void 0?yt.length:0,De=ze.get(k),kt=T.state.lights;if(he===!0&&(Ce===!0||S!==ee)){let bt=S===ee&&k.id===H;A.setState(k,S,bt)}let ft=!1,li=!1;k.version===De.__version?De.needsLights&&De.lightsStateVersion!==kt.state.version||Y.isBatchedMesh&&De.batching===!1||!Y.isBatchedMesh&&De.batching===!0||Y.isBatchedMesh&&De.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&De.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&De.instancing===!1||!Y.isInstancedMesh&&De.instancing===!0||Y.isSkinnedMesh&&De.skinning===!1||!Y.isSkinnedMesh&&De.skinning===!0||Y.isInstancedMesh&&De.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&De.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&De.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&De.instancingMorph===!1&&Y.morphTexture!==null||De.envMap!==ce||k.fog===!0&&De.fog!==ye||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==A.numPlanes||De.numIntersection!==A.numIntersection)||De.vertexAlphas!==Ae||De.vertexTangents!==Ye||De.morphTargets!==ve||De.morphNormals!==je||De.morphColors!==ht||De.morphTargetsCount!==Ht||De.numLightProbeGrids!==Jt(T.state.lightProbeGridArray)?ft=!0:(De.outputColorSpace!==me||De.toneMapping!==dt)&&(li=!0):(ft=!0,De.__version=k.version);let Gt=De.currentProgram;(ft===!0||li===!0)&&(Gt=li===!0?un(k,I,Y,me,dt):wt(k,I,Y),O&&k.isNodeMaterial&&O.onUpdateProgram(k,Gt,De));let ps=!1,Ei=!1,zi=!1,pt=Gt.getUniforms(),zt=De.uniforms;if(ue.useProgram(Gt.program)&&(ps=!0,Ei=!0,zi=!0),k.id!==H&&(H=k.id,Ei=!0),ps||ee!==S){ue.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),pt.setValue(F,"projectionMatrix",S.projectionMatrix),pt.setValue(F,"viewMatrix",S.matrixWorldInverse);let Ut=pt.map.cameraPosition;Ut!==void 0&&Ut.setValue(F,Ge.setFromMatrixPosition(S.matrixWorld)),ot.logarithmicDepthBuffer&&pt.setValue(F,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&pt.setValue(F,"isOrthographic",S.isOrthographicCamera===!0),ee!==S&&(ee=S,Ei=!0,zi=!0)}if(De.needsLights&&(kt.state.sunShadowMap.length>0&&pt.setValue(F,"sunShadowMap",kt.state.sunShadowMap,qe),kt.state.directionalShadowMap.length>0&&pt.setValue(F,"directionalShadowMap",kt.state.directionalShadowMap,qe),kt.state.spotShadowMap.length>0&&pt.setValue(F,"spotShadowMap",kt.state.spotShadowMap,qe),kt.state.pointShadowMap.length>0&&pt.setValue(F,"pointShadowMap",kt.state.pointShadowMap,qe)),Y.isSkinnedMesh){pt.setOptional(F,Y,"bindMatrix"),pt.setOptional(F,Y,"bindMatrixInverse");let bt=Y.skeleton;bt&&(bt.boneTexture===null&&bt.computeBoneTexture(),pt.setValue(F,"boneTexture",bt.boneTexture,qe))}Y.isBatchedMesh&&(pt.setOptional(F,Y,"batchingTexture"),pt.setValue(F,"batchingTexture",Y._matricesTexture,qe),pt.setOptional(F,Y,"batchingIdTexture"),pt.setValue(F,"batchingIdTexture",Y._indirectTexture,qe),pt.setOptional(F,Y,"batchingColorTexture"),Y._colorsTexture!==null&&pt.setValue(F,"batchingColorTexture",Y._colorsTexture,qe));let Un=Z.morphAttributes;if((Un.position!==void 0||Un.normal!==void 0||Un.color!==void 0)&&M.update(Y,Z,Gt),(Ei||De.receiveShadow!==Y.receiveShadow)&&(De.receiveShadow=Y.receiveShadow,pt.setValue(F,"receiveShadow",Y.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&I.environment!==null&&(zt.envMapIntensity.value=I.environmentIntensity),zt.dfgLUT!==void 0&&(zt.dfgLUT.value=b_()),Ei){if(pt.setValue(F,"toneMappingExposure",R.toneMappingExposure),De.needsLights&&Ll(zt,zi),ye&&k.fog===!0&&xe.refreshFogUniforms(zt,ye),xe.refreshMaterialUniforms(zt,k,Me,Ue,T.state.transmissionRenderTarget[S.id]),De.needsLights&&De.numLightProbeGrids>0){let bt=E,Ut=0;for(let Jn of T.state.lightProbeGridArray)Jn.texture!==null&&(bt.textures[Ut]=Jn.texture,bt.min[Ut]=Jn.boundingBox.min,bt.max[Ut]=Jn.boundingBox.max,bt.resolution[Ut]=Jn.resolution,bt.intensity[Ut]=Jn.intensity,Ut++);for(let Jn in bt)bt[Jn].length=Ut;zt.probesSH.value=bt.textures,zt.probesMin.value=bt.min,zt.probesMax.value=bt.max,zt.probesResolution.value=bt.resolution,zt.probesIntensity.value=bt.intensity}Js.upload(F,Zt(De),zt,qe)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Js.upload(F,Zt(De),zt,qe),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&pt.setValue(F,"center",Y.center),pt.setValue(F,"modelViewMatrix",Y.modelViewMatrix),pt.setValue(F,"normalMatrix",Y.normalMatrix),pt.setValue(F,"modelMatrix",Y.matrixWorld),k.uniformsGroups!==void 0){let bt=k.uniformsGroups;for(let Ut=0,Jn=bt.length;Ut<Jn;Ut++){let Au=bt[Ut];oe.update(Au,Gt),oe.bind(Au,Gt)}}return Gt}function Ll(S,I){S.ambientLightColor.needsUpdate=I,S.sunLights.needsUpdate=I,S.sunLightShadows.needsUpdate=I,S.directionalLights.needsUpdate=I,S.directionalLightShadows.needsUpdate=I,S.pointLights.needsUpdate=I,S.pointLightShadows.needsUpdate=I,S.spotLights.needsUpdate=I,S.spotLightShadows.needsUpdate=I,S.rectAreaLights.needsUpdate=I,S.hemisphereLights.needsUpdate=I}function hn(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(S,I,Z){let k=ze.get(S);k.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),ze.get(S.texture).__webglTexture=I,ze.get(S.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:Z,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,I){let Z=ze.get(S);Z.__webglFramebuffer=I,Z.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(S,I=0,Z=0){$=S,K=I,X=Z;let k=null,Y=!1,ye=!1;if(S){let me=ze.get(S);if(me.__useDefaultFramebuffer!==void 0){ue.bindFramebuffer(F.FRAMEBUFFER,me.__webglFramebuffer),_e.copy(S.viewport),Ee.copy(S.scissor),Be=S.scissorTest,ue.viewport(_e),ue.scissor(Ee),ue.setScissorTest(Be),H=-1;return}else if(me.__webglFramebuffer===void 0)qe.setupRenderTarget(S);else if(me.__hasExternalTextures)qe.rebindTextures(S,ze.get(S.texture).__webglTexture,ze.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Ae=S.depthTexture;if(me.__boundDepthTexture!==Ae){if(Ae!==null&&ze.has(Ae)&&(S.width!==Ae.image.width||S.height!==Ae.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(S)}}let ie=S.texture;(ie.isData3DTexture||ie.isDataArrayTexture||ie.isCompressedArrayTexture)&&(ye=!0);let ce=ze.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(ce[I])?k=ce[I][Z]:k=ce[I],Y=!0):S.samples>0&&qe.useMultisampledRTT(S)===!1?k=ze.get(S).__webglMultisampledFramebuffer:Array.isArray(ce)?k=ce[Z]:k=ce,_e.copy(S.viewport),Ee.copy(S.scissor),Be=S.scissorTest}else _e.copy(He).multiplyScalar(Me).round(),Ee.copy(Re).multiplyScalar(Me).round(),Be=tt;if(Z!==0&&(k=U),ue.bindFramebuffer(F.FRAMEBUFFER,k)&&ue.drawBuffers(S,k),ue.viewport(_e),ue.scissor(Ee),ue.setScissorTest(Be),Y){let me=ze.get(S.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+I,me.__webglTexture,Z)}else if(ye){let me=I;for(let ie=0;ie<S.textures.length;ie++){let ce=ze.get(S.textures[ie]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+ie,ce.__webglTexture,Z,me)}}else if(S!==null&&Z!==0){let me=ze.get(S.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,me.__webglTexture,Z)}H=-1};function rr(S){let I=ze.get(S);return(I.__readFormat!==S.format||I.__readType!==S.type)&&(I.__readFormat=S.format,I.__readType=S.type,I.__formatReadable=ot.textureFormatReadable(S.format),I.__typeReadable=ot.textureTypeReadable(S.type)),I}this.readRenderTargetPixels=function(S,I,Z,k,Y,ye,Pe,me=0){if(!(S&&S.isWebGLRenderTarget)){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ie=ze.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Pe!==void 0&&(ie=ie[Pe]),Array.isArray(ie)&&(ie=ie[0]),ie){let ce=ue.getBoundFramebuffer(F.READ_FRAMEBUFFER);ue.bindFramebuffer(F.READ_FRAMEBUFFER,ie);try{let Ae=S.textures[me],Ye=Ae.format,ve=Ae.type;S.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+me);let je=rr(Ae);if(je.__formatReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(je.__typeReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=S.width-k&&Z>=0&&Z<=S.height-Y&&F.readPixels(I,Z,k,Y,Q.convert(Ye),Q.convert(ve),ye)}finally{ue.bindFramebuffer(F.READ_FRAMEBUFFER,ce)}}},this.readRenderTargetPixelsAsync=async function(S,I,Z,k,Y,ye,Pe,me=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ie=ze.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Pe!==void 0&&(ie=ie[Pe]),Array.isArray(ie)&&(ie=ie[0]),ie)if(I>=0&&I<=S.width-k&&Z>=0&&Z<=S.height-Y){let ce=ue.getBoundFramebuffer(F.READ_FRAMEBUFFER);ue.bindFramebuffer(F.READ_FRAMEBUFFER,ie);let Ae=S.textures[me],Ye=Ae.format,ve=Ae.type;S.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+me);let je=rr(Ae);if(je.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(je.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ht=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ht),F.bufferData(F.PIXEL_PACK_BUFFER,ye.byteLength,F.STREAM_READ),F.readPixels(I,Z,k,Y,Q.convert(Ye),Q.convert(ve),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),ue.bindFramebuffer(F.READ_FRAMEBUFFER,ce);let dt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await kh(F,dt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ht),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ye),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(ht),F.deleteSync(dt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,I=null,Z=0){let k=Math.pow(2,-Z),Y=Math.floor(S.image.width*k),ye=Math.floor(S.image.height*k),Pe=I!==null?I.x:0,me=I!==null?I.y:0;qe.setTexture2D(S,0),ue.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,Z,0,0,Pe,me,Y,ye),ue.unbindTexture()},this.copyTextureToTexture=function(S,I,Z=null,k=null,Y=0,ye=0){let Pe,me,ie,ce,Ae,Ye,ve,je,ht,dt=S.isCompressedTexture?S.mipmaps[ye]:S.image;if(Z!==null)Pe=Z.max.x-Z.min.x,me=Z.max.y-Z.min.y,ie=Z.isBox3?Z.max.z-Z.min.z:1,ce=Z.min.x,Ae=Z.min.y,Ye=Z.isBox3?Z.min.z:0;else{let pt=Math.pow(2,-Y);Pe=Math.floor(S.width*pt),me=Math.floor(S.height*pt),S.isDataArrayTexture?ie=dt.depth:S.isData3DTexture?ie=Math.floor(dt.depth*pt):ie=1,ce=0,Ae=0,Ye=0}k!==null?(ve=k.x,je=k.y,ht=k.z):(ve=0,je=0,ht=0);let yt=Q.convert(I.format),Ht=Q.convert(I.type),De;I.isData3DTexture?(qe.setTexture3D(I,0),De=F.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(qe.setTexture2DArray(I,0),De=F.TEXTURE_2D_ARRAY):(qe.setTexture2D(I,0),De=F.TEXTURE_2D),ue.activeTexture(F.TEXTURE0),ue.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,I.flipY),ue.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),ue.pixelStorei(F.UNPACK_ALIGNMENT,I.unpackAlignment);let kt=ue.getParameter(F.UNPACK_ROW_LENGTH),ft=ue.getParameter(F.UNPACK_IMAGE_HEIGHT),li=ue.getParameter(F.UNPACK_SKIP_PIXELS),Gt=ue.getParameter(F.UNPACK_SKIP_ROWS),ps=ue.getParameter(F.UNPACK_SKIP_IMAGES);ue.pixelStorei(F.UNPACK_ROW_LENGTH,dt.width),ue.pixelStorei(F.UNPACK_IMAGE_HEIGHT,dt.height),ue.pixelStorei(F.UNPACK_SKIP_PIXELS,ce),ue.pixelStorei(F.UNPACK_SKIP_ROWS,Ae),ue.pixelStorei(F.UNPACK_SKIP_IMAGES,Ye);let Ei=S.isDataArrayTexture||S.isData3DTexture,zi=I.isDataArrayTexture||I.isData3DTexture;if(S.isDepthTexture){let pt=ze.get(S),zt=ze.get(I),Un=ze.get(pt.__renderTarget),bt=ze.get(zt.__renderTarget);ue.bindFramebuffer(F.READ_FRAMEBUFFER,Un.__webglFramebuffer),ue.bindFramebuffer(F.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let Ut=0;Ut<ie;Ut++)Ei&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ze.get(S).__webglTexture,Y,Ye+Ut),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ze.get(I).__webglTexture,ye,ht+Ut)),F.blitFramebuffer(ce,Ae,ce+Pe,Ae+me,ve,je,ve+Pe,je+me,F.DEPTH_BUFFER_BIT,F.NEAREST);ue.bindFramebuffer(F.READ_FRAMEBUFFER,null),ue.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(Y!==0||S.isRenderTargetTexture||ze.has(S)){let pt=ze.get(S),zt=ze.get(I);ue.bindFramebuffer(F.READ_FRAMEBUFFER,V),ue.bindFramebuffer(F.DRAW_FRAMEBUFFER,W);for(let Un=0;Un<ie;Un++)Ei?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,pt.__webglTexture,Y,Ye+Un):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,pt.__webglTexture,Y),zi?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,zt.__webglTexture,ye,ht+Un):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,zt.__webglTexture,ye),Y!==0?F.blitFramebuffer(ce,Ae,ce+Pe,Ae+me,ve,je,ve+Pe,je+me,F.COLOR_BUFFER_BIT,F.NEAREST):zi?F.copyTexSubImage3D(De,ye,ve,je,ht+Un,ce,Ae,Pe,me):F.copyTexSubImage2D(De,ye,ve,je,ce,Ae,Pe,me);ue.bindFramebuffer(F.READ_FRAMEBUFFER,null),ue.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else zi?S.isDataTexture||S.isData3DTexture?F.texSubImage3D(De,ye,ve,je,ht,Pe,me,ie,yt,Ht,dt.data):I.isCompressedArrayTexture?F.compressedTexSubImage3D(De,ye,ve,je,ht,dt.width,dt.height,ie,yt,dt.data):F.texSubImage3D(De,ye,ve,je,ht,Pe,me,ie,yt,Ht,dt):S.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ye,ve,je,Pe,me,yt,Ht,dt.data):S.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ye,ve,je,dt.width,dt.height,yt,dt.data):F.texSubImage2D(F.TEXTURE_2D,ye,ve,je,Pe,me,yt,Ht,dt);ue.pixelStorei(F.UNPACK_ROW_LENGTH,kt),ue.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ft),ue.pixelStorei(F.UNPACK_SKIP_PIXELS,li),ue.pixelStorei(F.UNPACK_SKIP_ROWS,Gt),ue.pixelStorei(F.UNPACK_SKIP_IMAGES,ps),ye===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&F.generateMipmap(De),ue.unbindTexture()},this.initRenderTarget=function(S){ze.get(S).__webglFramebuffer===void 0&&qe.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?qe.setTextureCube(S,0):S.isData3DTexture?qe.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?qe.setTexture2DArray(S,0):qe.setTexture2D(S,0),ue.unbindTexture()},this.resetState=function(){K=0,X=0,$=null,ue.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};var la=class i extends It{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,s=t.color!==void 0?new Je(t.color):new Je(8355711),r=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,l=t.shader||i.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,u=new yn,d=new N,h=new N,f=new N,g=new ct,_=new N(0,0,-1),p=new St,m=new N,v=new N,C=new St,E=new ct,P=new rn(r,a,{samples:c,type:Tn}),T=new Xt({name:l.name!==void 0?l.name:"unspecified",uniforms:_l.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});T.uniforms.tDiffuse.value=P.texture,T.uniforms.color.value=s,T.uniforms.textureMatrix.value=E,this.material=T,this.onBeforeRender=function(x,b,L){let R=this.getReflectionCamera(L);if(h.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(L.matrixWorld),g.extractRotation(n.matrixWorld),d.set(0,0,1),d.applyMatrix4(g),m.subVectors(h,f),m.dot(d)>0===!0&&this.forceUpdate===!1)return;m.reflect(d).negate(),m.add(h),g.extractRotation(L.matrixWorld),_.set(0,0,-1),_.applyMatrix4(g),_.add(f),v.subVectors(h,_),v.reflect(d).negate(),v.add(h),R.position.copy(m),R.up.set(0,1,0),R.up.applyMatrix4(g),R.up.reflect(d),R.lookAt(v),R.far=L.far,R.updateMatrixWorld(),R.projectionMatrix.copy(L.projectionMatrix),R.projectionMatrix.elements[8]*=-1,R.projectionMatrix.elements[12]*=-1,E.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),E.multiply(R.projectionMatrix),E.multiply(R.matrixWorldInverse),E.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(d,h),u.applyMatrix4(R.matrixWorldInverse),p.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let O=R.projectionMatrix;R.isOrthographicCamera?(C.x=(Math.sign(p.x)+O.elements[8])/O.elements[0],C.y=(Math.sign(p.y)+O.elements[9])/O.elements[5],C.z=-L.far,C.w=1):(C.x=(Math.sign(p.x)+O.elements[8])/O.elements[0],C.y=(Math.sign(p.y)+O.elements[9])/O.elements[5],C.z=-1,C.w=(1+O.elements[10])/O.elements[14]),p.multiplyScalar(2/p.dot(C)),O.elements[2]=p.x,O.elements[6]=p.y,R.isOrthographicCamera?(O.elements[10]=p.z-o,O.elements[14]=p.w-1):(O.elements[10]=p.z+1-o,O.elements[14]=p.w),n.visible=!1;let U=x.getRenderTarget(),V=x.xr.enabled,W=x.shadowMap.autoUpdate;x.xr.enabled=!1,x.shadowMap.autoUpdate=!1,x.setRenderTarget(P),x.state.buffers.depth.setMask(!0),x.autoClear===!1&&x.clear(),x.render(b,R),x.xr.enabled=V,x.shadowMap.autoUpdate=W,x.setRenderTarget(U);let K=L.viewport;K!==void 0&&x.state.viewport(K),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return P},this.dispose=()=>{super.dispose(),P.dispose(),n.material.dispose()},this.getReflectionCamera=function(x){let b=this._reflectionCameras.get(x);return b===void 0&&(b=x.clone(),this._reflectionCameras.set(x,b)),b}}};la.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var ca=new N;function In(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;ca.copy(e),ca[n]=0,ca.normalize();let c=.5*a/(a+o),u=1-ca.angleTo(i)/l;return Math.sign(ca[t])===1?u*c:o/(a+o)+c+c*(1-u)}var El=class i extends Sn{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new N,c=new N,u=new N(e,t,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,g=d.length/6,_=new N,p=.5/a;for(let m=0,v=0;m<d.length;m+=3,v+=2)switch(l.fromArray(d,m),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),d[m+0]=u.x*Math.sign(l.x)+c.x*r,d[m+1]=u.y*Math.sign(l.y)+c.y*r,d[m+2]=u.z*Math.sign(l.z)+c.z*r,h[m+0]=c.x,h[m+1]=c.y,h[m+2]=c.z,Math.floor(m/g)){case 0:_.set(1,0,0),f[v+0]=In(_,c,"z","y",r,n),f[v+1]=1-In(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),f[v+0]=1-In(_,c,"z","y",r,n),f[v+1]=1-In(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),f[v+0]=1-In(_,c,"x","z",r,e),f[v+1]=In(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),f[v+0]=1-In(_,c,"x","z",r,e),f[v+1]=1-In(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),f[v+0]=1-In(_,c,"x","y",r,e),f[v+1]=1-In(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),f[v+0]=In(_,c,"x","y",r,e),f[v+1]=1-In(_,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var qt=3.2,Yt=1.8,Ld=15073298,ke=(i,e={})=>new Fi({color:i,roughness:.5,metalness:.1,...e}),_t=(i,e,t=0,n=0,s=0)=>{let r=new It(i,e);return r.position.set(t,n,s),r},vt=(i,e,t,n,s,r,a)=>_t(new Sn(i,e,t),n,s,r,a),ln=(i,e,t,n,s,r,a,o,l=4)=>_t(new El(i,e,t,l,n),s,r,a,o),Wn=(i,e,t,n,s,r)=>_t(new Mn(i,e),t,n,s,r);function fu(i,e,t,n=Li){let s=new n,r=-i/2,a=-e/2;return s.moveTo(r+t,a),s.lineTo(r+i-t,a),s.quadraticCurveTo(r+i,a,r+i,a+t),s.lineTo(r+i,a+e-t),s.quadraticCurveTo(r+i,a+e,r+i-t,a+e),s.lineTo(r+t,a+e),s.quadraticCurveTo(r,a+e,r,a+e-t),s.lineTo(r,a+t),s.quadraticCurveTo(r,a,r+t,a),s}function du(i,e,t,n,s=.03,r=.008){let a=fu(i,e,s);return a.holes.push(fu(i-t*2,e-t*2,.008,Ii)),new Gs(a,{depth:n,bevelEnabled:r>0,bevelSize:r,bevelThickness:r,bevelSegments:2,curveSegments:6})}function cn(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e;let s=n.getContext("2d"),r=new Dr(n);return r.colorSpace=tn,r.anisotropy=8,r.redraw=(...a)=>{s.clearRect(0,0,i,e),t(s,i,e,...a),r.needsUpdate=!0},r.redraw(),r}var A_='"Anybody","Noto Sans TC","PingFang TC","Microsoft JhengHei",system-ui,sans-serif';function Xn(i,e,t,n,s,r,{weight:a=750,align:o="center",stretch:l="expanded"}={}){i.textAlign=o,i.textBaseline="middle","fontStretch"in i&&(i.fontStretch=l);let c=d=>{i.font=`${a} ${d}px ${A_}`};c(r);let u=i.measureText(e).width;return u>s&&(r*=s/u,c(r)),i.fillText(e,t,n),r}function Fd(i){return new Xt({toneMapped:!1,uniforms:{uT:{value:0},uMask:{value:i},uOn:{value:1},uHome:{value:0},uDim:{value:1},uPulse:{value:9},uPix:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`
      precision highp float; varying vec2 vUv;
      uniform float uT,uOn,uHome,uDim,uPulse,uPix; uniform sampler2D uMask;
      vec3 hue(float x){ vec3 a=vec3(.55,.0,.04), b=vec3(.95,.02,.08), c=vec3(1.,.16,.14), d=vec3(1.,.62,.52);
        x=clamp(x,0.,1.)*3.; return x<1.?mix(a,b,x):x<2.?mix(b,c,x-1.):mix(c,d,x-2.); }
      float rr(vec2 p,vec2 b,float r){ vec2 q=abs(p)-b+r; return length(max(q,0.))+min(max(q.x,q.y),0.)-r; }
      vec3 wall(vec2 p){
        vec3 c=mix(vec3(.030,.028,.030),vec3(.075,.012,.018),p.y)+vec3(.20,.0,.02)*smoothstep(.9,.0,distance(p,vec2(1.45,.75)));
        for(int i=0;i<16;i++){ float f=float(i)/15.;
          float y=.44+.19*sin(p.x*1.65+f*1.9+uT*.22)*(.7+.3*sin(uT*.17+f*4.))+(f-.5)*(.10+.62*pow(p.x/1.78,1.4))+.05*sin(p.x*4.1-uT*.31+f*3.);
          float d=p.y-y; vec3 h=hue(f*.85+p.x*.10);
          c+=h*(.0019/(abs(d)+.0022))*(.35+.65*f);
          c+=h*.085*exp(-max(d,0.)*15.)*step(0.,d);
        } return c; }
      void main(){
        vec2 uv=vUv;
        if(uPix>.001){ vec2 n=vec2(96.,54.); uv=mix(uv,(floor(uv*n)+.5)/n,step(.5,uPix)); }
        vec2 p=vec2(uv.x*1.7778,uv.y);
        float r=distance(p,vec2(.889,.5)), w=uPulse*1.5;
        float ring=exp(-pow((r-w)*9.,2.))*exp(-uPulse*2.2);
        vec3 c=wall(p+normalize(p-vec2(.889,.5)+1e-4)*ring*.05);
        c*=.86-.42*exp(-pow((p.y-.5)*3.4,2.))*exp(-pow((p.x-.889)*1.15,4.));
        c+=vec3(1.,.25,.22)*ring*.25;
        float m=texture2D(uMask,vec2(uv.x,uv.y-uHome*.16)).a;
        c=mix(c,vec3(1.),m);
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
      }`})}function Nd(i,e,t){let n=new mt,s={},r=$=>{let H=new mt;return H.userData.mats=[],n.add(H),s[$]=H,H},a=($,H)=>(H.userData.c=H.color.clone(),H.userData.e=H.emissiveIntensity??0,H.userData.env=H.envMapIntensity??1,$.userData.mats.push(H),H),o=r("frame"),l=a(o,ke(1513243,{metalness:.85,roughness:.32}));o.add(_t(du(qt+.07,Yt+.07,.035,.05),l,0,0,0)),o.add(vt(qt+.07,.075,.056,l,0,-Yt/2-.062,.027));let c=a(o,new Bt({map:e,transparent:!0,toneMapped:!1}));o.add(Wn(.62,.058,c,0,-Yt/2-.062,.0565));let u=a(o,new Bt({color:Ld,toneMapped:!1})),d=Wn(.017,.017,u,qt/2-.12,-Yt/2-.062,.0565);d.rotation.z=Math.PI/4,o.add(d);let h=r("panel");h.add(Wn(qt,Yt,i,0,0,.012)),h.add(vt(qt+.01,Yt+.01,.016,a(h,ke(657933,{roughness:.3})),0,0,0));let f=a(h,new vi({color:0,transparent:!0,opacity:.1,roughness:.08,metalness:0,clearcoat:1,envMapIntensity:1.1}));h.add(Wn(qt,Yt,f,0,0,.016));let g=r("diffuser"),_=a(g,new Fi({color:13225172,transparent:!0,opacity:.46,roughness:.75,emissive:16777215,emissiveIntensity:.1,side:dn,depthWrite:!1}));g.add(Wn(qt-.02,Yt-.02,_,0,0,0)),g.add(_t(du(qt,Yt,.012,.008,.02,0),a(g,ke(12106955,{roughness:.4,metalness:.3})),0,0,0));let p=r("light");p.add(vt(qt,Yt,.02,a(p,ke(3816e3,{roughness:.8})),0,0,-.02)),p.add(_t(du(qt+.02,Yt+.02,.02,.06,.02,0),a(p,ke(9475232,{metalness:.9,roughness:.35})),0,0,-.03));let m=12,v=6,C=m*v,E=a(p,new Fi({color:16777215,emissive:16777215,emissiveIntensity:5})),P=new Ji(new Ki(.026,12,8,0,6.3,0,1.6),E,C),T=new ct().makeRotationX(Math.PI/2),x=[];for(let $=0;$<C;$++){let H=($%m-(m-1)/2)*.262,ee=(Math.floor($/m)-(v-1)/2)*.29;T.setPosition(H,ee,-.005),P.setMatrixAt($,T),x.push(H,ee,.02)}for(let $=0;$<v;$++)p.add(vt(qt-.1,.05,.006,a(p,ke(11844044,{roughness:.6})),0,($-(v-1)/2)*.29,-.007));p.add(P);let b=new Nt;b.setAttribute("position",new ut(x,3));let L=a(p,new Os({size:.74,map:E_(),transparent:!0,blending:ji,depthWrite:!1,color:16777215,opacity:.85,toneMapped:!1}));p.add(new Zi(b,L)),s.glowMat=L;let R=r("board"),B=a(R,ke(10132643,{metalness:.85,roughness:.45}));R.add(vt(qt-.04,Yt-.04,.02,B,0,0,0));for(let $ of[-.55,0,.55])R.add(vt(qt-.3,.03,.022,B,0,$,.004));T_(R,a);let O=r("sound"),U=a(O,ke(921105,{roughness:.6})),V=a(O,ke(3816006,{metalness:.5,roughness:.35}));s.cones=[];for(let $ of[-1,1]){O.add(ln(.62,.2,.1,.03,U,$*1.12,-.76,0));for(let H of[-.15,.15]){let ee=_t(new Ki(.085,24,12,0,6.3,0,1.1),V,$*1.12+H,-.76,-0);ee.rotation.x=Math.PI/2,ee.scale.set(1,.7,1),O.add(ee),s.cones.push(ee);let _e=_t(new Si(.082,.008,8,32),V,$*1.12+H,-.76,.052);O.add(_e)}}let W=r("cover"),K=a(W,ke(1315864,{roughness:.55,metalness:.25}));W.add(ln(qt+.05,Yt+.05,.05,.02,K,0,0,0)),W.add(ln(qt-.5,.95,.16,.05,K,0,-.34,-.07));let X=a(W,ke(328966,{roughness:.9}));for(let $=0;$<26;$++)W.add(vt(.05,.12,.01,X,-1.2+$*.096,.55,-.026));s.feet=new mt,W.add(s.feet);for(let $ of[-1,1])for(let H of[-1,1]){let ee=vt(.055,.36,.03,K,$*1.22,-Yt/2-.16,.03+H*.13);ee.rotation.x=-H*.92,ee.rotation.z=$*.12,s.feet.add(ee)}return{group:n,L:s}}function T_(i,e){let t=cn(1024,640,(h,f,g)=>{h.fillStyle="#0c4634",h.fillRect(0,0,f,g),h.strokeStyle="rgba(120,205,160,.34)",h.lineWidth=2;let _=7,p=()=>(_=_*16807%2147483647)/2147483647;for(let m=0;m<150;m++){let v=p()*f,C=p()*g;h.beginPath(),h.moveTo(v,C);for(let E=0;E<4;E++){let P=20+p()*110,T=Math.floor(p()*8)*Math.PI/4;v+=Math.cos(T)*P,C+=Math.sin(T)*P,h.lineTo(v,C)}h.stroke(),h.fillStyle="rgba(222,190,110,.8)",h.beginPath(),h.arc(v,C,3.4,0,7),h.fill()}h.fillStyle="rgba(240,250,245,.75)",h.font="600 15px monospace",["HDMI1","HDMI2","HDMI3","USB1","USB2","CI+","LAN","TUNER","OPTICAL"].forEach((m,v)=>h.fillText(m,40+v*106,g-20));for(let m=0;m<130;m++)h.fillStyle=p()>.5?"#c9b48a":"#1d1d20",h.fillRect(p()*f,p()*g,9,5)}),n=new mt;n.position.set(.52,-.12,.03),i.add(n),i.userData.main=n,n.add(vt(1.2,.75,.018,e(i,ke(16777215,{map:t,roughness:.5})),0,0,0));let s=e(i,ke(1118484,{roughness:.4})),r=e(i,ke(13883620,{metalness:.55,roughness:.35})),a=e(i,ke(13214810,{metalness:1,roughness:.3})),o=e(i,ke(2371662,{roughness:.4,metalness:.3}));n.add(vt(.3,.3,.02,s,-.08,.08,.02));for(let h=0;h<9;h++)n.add(vt(.022,.27,.085,r,-.2+h*.03,.08,.07));n.add(vt(.13,.1,.02,s,.2,.16,.018)),n.add(vt(.13,.1,.02,s,.2,.02,.018)),n.add(vt(.2,.12,.03,r,-.42,.24,.02));let l=new mt;n.add(l),i.userData.ports=l;let c=e(i,ke(12830674,{metalness:1,roughness:.25,emissive:Ld,emissiveIntensity:0}));i.userData.portMat=c,[.09,.09,.09,.08,.08,.14,.1,.1,.06].reduce((h,f,g)=>(l.add(vt(f,.1,g===7?.12:.07,g===8?a:c,h+f/2,-.33,.045)),h+f+.035),-.565);let u=new mt;u.position.set(-.75,-.1,.03),i.add(u),u.add(vt(.85,.7,.018,e(i,ke(12162910,{roughness:.7})),0,0,0));for(let[h,f,g]of[[-.25,.15,.06],[-.1,.17,.06],[-.28,-.05,.045],[.28,-.2,.04],[.18,-.2,.04]]){let _=_t(new Dn(g,g,.16,20),o,h,f,.085);_.rotation.x=Math.PI/2,u.add(_)}u.add(vt(.2,.2,.14,e(i,ke(14726466,{roughness:.6})),.1,.08,.07)),u.add(vt(.03,.3,.12,r,.32,.12,.06)),u.add(vt(.03,.3,.12,r,-.02,-.18,.06));let d=e(i,ke(15263982,{roughness:.6}));i.add(vt(.34,.06,.006,d,-.2,-.02,.05)),i.add(vt(.16,.5,.006,d,.45,.5,.03)),i.add(vt(1.1,.12,.018,e(i,ke(16777215,{map:t})),.45,.74,.03))}var wl;function E_(){return wl||(wl=cn(128,128,i=>{let e=i.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.25,"rgba(255,255,255,.38)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.fillRect(0,0,128,128)}),wl)}function Ud(i){let e=new mt,t=ke(1184278,{metalness:.7,roughness:.35});e.add(ln(2.5,1.56,.09,.044,t,0,0,0,6)),e.add(_t(new Gr(fu(2.46,1.52,.09)),new vi({color:131587,roughness:.1,clearcoat:1}),0,0,.0455));let n=new Bt({map:i,toneMapped:!1});e.add(Wn(2.26,1.4125,n,0,0,.047)),e.add(Wn(2.26,1.4125,new vi({color:0,transparent:!0,opacity:.08,roughness:.05,clearcoat:1}),0,0,.049));let s=_t(new Dn(.055,.055,.02,24),ke(328967,{roughness:.1,metalness:.9}),1.08,.6,-.05);return s.rotation.x=Math.PI/2,e.add(s),{group:e,scr:n}}function Bd(i){let e=new mt,t=ke(3816516,{metalness:1,roughness:.22}),n=ke(1513243,{roughness:.72}),s=[[0,-.1],[.6,-.1],[.685,-.04],[.7,.04],[.675,.095],[.62,.115],[.605,.1]].map(g=>new de(...g)),r=_t(new zs(s,96),t);r.rotation.x=Math.PI/2,e.add(r),e.add(_t(new yi(.607,80),new vi({color:131587,roughness:.08,clearcoat:1}),0,0,.103));let a=new Bt({map:i,transparent:!0,toneMapped:!1});e.add(_t(new yi(.56,80),a,0,0,.106));let o=_t(new Dn(.07,.07,.09,24),t,.735,0,0);o.rotation.z=Math.PI/2,e.add(o);let l=new Li,c=new Ii,u=90,d=(g,_)=>{let p=Math.sin(g);return[Math.cos(g)*(.8-_),p*(.86-_)]};for(let g=0;g<=u;g++){let _=g/u*Math.PI*2,p=d(_,0),m=d(_,.075);g?l.lineTo(...p):l.moveTo(...p),g?c.lineTo(...m):c.moveTo(...m)}l.holes.push(c);let h=new Gs(l,{depth:.62,bevelEnabled:!0,bevelSize:.015,bevelThickness:.02,bevelSegments:2});h.translate(0,0,-.31);let f=h.attributes.position;for(let g=0;g<f.count;g++){let _=f.getX(g),p=xl.clamp((_+.8)/1.6,0,1),m=.7+.42*p;f.setZ(g,f.getZ(g)*m)}h.rotateY(-Math.PI/2),h.computeVertexNormals(),e.add(_t(h,n,0,0,-.74));for(let g of[-.34,-.2,.2,.34])e.add(vt(.075,.045,.03,ke(263173),0,g,-1.535));return e.add(_t(new Si(0,0,3,3),t)),{group:e,scr:a}}function Od(i,e){let t=new mt,n=cn(512,64,(u,d,h)=>{u.fillStyle="#1a1a1f",u.fillRect(0,0,d,h),u.fillStyle="#060608";for(let f=0;f<h;f+=6)for(let g=f/6%2*3;g<d;g+=6)u.beginPath(),u.arc(g,f,1.9,0,7),u.fill()});n.wrapS=n.wrapT=Ds,n.repeat.set(4,1);let s=ke(16777215,{map:n,roughness:.65,metalness:.4}),r=ke(657932,{roughness:.15,metalness:.5});t.add(ln(3.5,.3,.3,.07,r,0,.17,0)),t.add(vt(3.3,.2,.02,s,0,.17,.146)),t.add(Wn(.36,.12,new Bt({map:i,transparent:!0,toneMapped:!1}),0,.175,.158));let a=new mt;a.position.set(-1.25,0,-1.15),t.add(a);let o=ke(1184278,{roughness:.8});a.add(ln(.95,1.18,.95,.03,o,0,.71,0));for(let u of[-.36,.36])for(let d of[-.36,.36])a.add(_t(new Dn(.05,.04,.12,16),ke(13159638,{metalness:1,roughness:.2}),u,.06,d));let l=_t(new Ki(.3,40,16,0,6.3,0,1),ke(2500141,{roughness:.35,metalness:.4}),0,.66,.36);l.rotation.x=Math.PI/2,l.scale.set(1.05,.55,1.05),a.add(l),a.add(_t(new Si(.325,.026,12,60),ke(3816002,{metalness:1,roughness:.3}),0,.66,.478));let c=[15073298,15329774,9211028,1776415].map((u,d)=>{let h=new mt,f=ke(u,{metalness:.75,roughness:.34});return h.add(ln(.5,.42,.5,.075,f,0,.22,0,6)),h.add(ln(.44,.03,.44,.014,ke(526346,{roughness:.8}),0,.43,0)),h.add(Wn(.34,.085,new Bt({map:e,transparent:!0,color:d===1?2236966:16777215}),0,.2,.2515)),h.position.set([.35,1,1.62,.98][d],0,[-.95,-1.25,-.9,-.6][d]),h.rotation.y=[.35,-.15,-.5,.2][d],t.add(h),h});return{group:t,sub:a,cone:l,cubes:c}}function Vd(){let i=new mt,e=ke(855312,{roughness:.28,metalness:.35}),t=new vi({color:328966,roughness:.12,clearcoat:1}),n=ke(9278110,{metalness:1,roughness:.25}),s=[[0,.02],[.74,.02],[.79,.06],[.8,.2],[.78,.27],[.74,.3],[0,.3]].map(u=>new de(...u));i.add(_t(new zs(s,96),e));let r=_t(new yi(.735,90),t,0,.3015,0);r.rotation.x=-Math.PI/2,i.add(r);let a=_t(new Si(.742,.009,8,96),n,0,.3,0);a.rotation.x=Math.PI/2,i.add(a),i.add(ln(.27,.012,.46,.006,ke(1908002,{roughness:.4}),0,.305,-.42));let o=_t(new Dn(.075,.075,.02,40),n,0,.31,-.18);i.add(o);let l=_t(new yi(.018,20),new Bt({color:15073298,toneMapped:!1}),0,.3225,-.18);l.rotation.x=-Math.PI/2,i.add(l);let c=[-1,1].map(u=>{let d=new mt;d.position.set(u*.52,.03,-.58);for(let h=0;h<3;h++){let f=new mt;f.rotation.y=h*Math.PI*2/3,f.add(vt(.34,.008,.03,ke(3947588),.17,0,0)),d.add(f)}return i.add(d),d});return{group:i,brushes:c}}function Hd(){let i=new mt,e=ke(13027794,{metalness:.72,roughness:.36}),t=ke(1118484,{roughness:.4});i.add(ln(.95,1.45,.95,.15,e,0,.8,0,8)),i.add(ln(.97,.12,.97,.05,t,0,.06,0)),i.add(ln(.99,.2,.99,.09,t,0,1.5,0,6));let n=vt(.7,.02,.7,ke(0,{roughness:1}),0,1.602,0);i.add(n);let s=new mt;s.position.set(0,1.61,-.4),s.add(ln(.8,.05,.8,.025,ke(3882052,{roughness:.35,metalness:.5}),0,.02,.4)),s.add(ln(.3,.012,.12,.005,ke(2763313,{roughness:.2}),0,.05,.66));let r=_t(new yi(.02,16),new Bt({color:15073298,toneMapped:!1}),0,.058,.66);return r.rotation.x=-Math.PI/2,s.add(r),i.add(s),{group:i,lid:s}}function Gd(){let i=new mt,e=ke(15132910,{roughness:.42}),t=ke(1052692,{roughness:.2}),n=cn(1024,256,(r,a,o)=>{r.fillStyle="#e6e8ee",r.fillRect(0,0,a,o),r.fillStyle="#55575f";for(let l=14;l<o-6;l+=13)for(let c=6;c<a;c+=13)r.beginPath(),r.arc(c,l,3.1,0,7),r.fill()});i.add(_t(new Dn(.56,.58,.82,64,1,!0),e,0,1.02,0)),i.add(_t(new Dn(.58,.57,.6,64,1,!0),ke(16777215,{map:n,roughness:.5}),0,.33,0)),i.add(_t(new Dn(.53,.565,.07,64),t,0,1.46,0)),i.add(ln(.3,1.42,.12,.05,t,0,.74,.54));let s=_t(new Si(.045,.008,8,30),new Bt({color:15073298,toneMapped:!1}),0,.3,.605);return i.add(s),{group:i}}var Ln=3.6,on=2.3,En=.62;function zd(i,e,t){let n=ke(12159577,{roughness:.92,metalness:0}),s=ke(8149559,{roughness:1}),r=ke(16777215,{map:i,roughness:.92,metalness:0}),a=ke(16777215,{map:e,roughness:.92,metalness:0}),o=ke(16777215,{map:t,roughness:.92,metalness:0}),l=new mt,c=.012,u=(_,p,m,v,C,E,P)=>{let T=Wn(_,p,m,v,C,E);T.rotation.y=P,l.add(T);let x=Wn(_,p,s,v,C,E);x.rotation.y=P+Math.PI,x.position.x-=Math.sin(P)*c,x.position.z-=Math.cos(P)*c,l.add(x)};u(Ln,on,r,0,on/2,En/2,0),u(Ln,on,r,0,on/2,-En/2,Math.PI),u(En,on,a,Ln/2,on/2,0,Math.PI/2),u(En,on,a,-Ln/2,on/2,0,-Math.PI/2);let d=[],h=(_,p,m,v,C,E)=>{let P=new mt,T=new mt;P.position.set(m,on,v),P.rotation.y=C,P.add(T),T.add(vt(_,.012,p,n,0,0,-p/2)),l.add(P),d.push({k:T,long:E})};h(En,.4,Ln/2,0,Math.PI/2,!1),h(En,.4,-Ln/2,0,-Math.PI/2,!1),h(Ln,En/2,0,En/2,0,!0),h(Ln,En/2,0,-En/2,Math.PI,!0);let f=vt(Ln+.01,.004,.14,ke(14268810,{roughness:.35}),0,on+.012,0);return l.add(f),{group:l,flaps:d,tape:f,solid:[a,a,o,n,r,r],set(_){for(let p of d){let m=p.long?_:xl.clamp(_*1.7-0,0,1);p.k.rotation.x=m*2.35,p.k.position.y=p.long?.008:0}f.visible=_<.01}}}var Fn=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Qe=(i,e,t)=>{let n=Fn((t-i)/(e-i));return n*n*(3-2*n)},Lt=(i,e,t)=>i+(e-i)*t,qn=(i,e)=>{if(i<=e[0][0])return e[0][1];for(let t=1;t<e.length;t++)if(i<e[t][0]){let[n,s]=e[t-1],[r,a]=e[t],o=Qe(n,r,i);return Array.isArray(s)?s.map((l,c)=>Lt(l,a[c],o)):Lt(s,a,o)}return e[e.length-1][1]},as=[18.5,21.5,24,25,32,40,43,50,55,58,65,70,75,82],C_=["panel","light","board","ports","sound","cover"],rs=0,pu=8.5,mu=15.5,ua=23,Cl=32,Pt=46;function kd(i,{reduced:e=!1}={}){let t=Math.min(innerWidth,innerHeight)<600||matchMedia("(pointer:coarse)").matches,n=new bl({canvas:i,antialias:!0,powerPreference:"high-performance"});n.toneMapping=Zr,n.toneMappingExposure=1.05;let s=new Bs;s.background=new Je(16777215),s.fog=new br(16777215,14,30);let r=new Qt(26,1,.1,260);{let A=new Bs,z=(M,D,J,Q,le,oe,Ie)=>{let j=new It(new Mn(M,D),new Bt({color:new Je(oe).multiplyScalar(Ie),side:dn}));j.position.set(J,Q,le),j.lookAt(0,0,0),A.add(j)};A.background=new Je(5592410),z(10,5,0,8,1,16777215,5),z(2.4,9,-8,2,3,16777215,6),z(2.4,9,8.5,2,1,16777215,5),z(14,3,0,3,-9,16777215,3),z(5,2,2,2.4,10,16777215,1.4),z(30,30,0,-9,0,16777215,.9);let q=new Zs(n);s.environment=q.fromScene(A,.035).texture,s.environmentIntensity=1,q.dispose()}let a=new ks(16777215,1.7);a.position.set(-3,7,6),s.add(a,a.target);let o=new ks(16777215,1);o.position.set(5,4,-6),s.add(o,o.target);let l=new la(new Mn(90,40),{textureWidth:t?384:900,textureHeight:t?512:560,clipBias:.002,multisample:t?0:4,shader:{name:"WetFloor",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},uF:{value:26},uK:{value:.26}},vertexShader:"uniform mat4 textureMatrix; varying vec4 vUv; varying vec3 vW; void main(){ vUv=textureMatrix*vec4(position,1.); vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`uniform sampler2D tDiffuse; uniform vec3 color; uniform float uK,uF; varying vec4 vUv; varying vec3 vW;
        void main(){ vec2 u=vUv.xy/vUv.w; vec3 c=vec3(0.); float s=0.;
          for(int i=-5;i<=5;i++){ float f=float(i), k=exp(-f*f*.09); c+=texture2D(tDiffuse,u+vec2(f*.0011,f*.0062)).rgb*k; c+=texture2D(tDiffuse,u+vec2(-f*.0024,f*.0030)).rgb*k; s+=2.*k; }
          c=min(c/s,1.); float d=length(vW-cameraPosition); c=mix(vec3(1.),c,uK*smoothstep(uF,uF*.42,d));
          gl_FragColor=vec4(c,1.);
          #include <colorspace_fragment>
        }`}});l.rotation.x=-Math.PI/2,l.position.set(22,0,0),s.add(l);let c="Your brand",u=cn(t?1280:2048,t?720:1152,(A,z,q,M="")=>{A.fillStyle="#fff",Xn(A,M,z/2,q*.5,z*.78,q*.24,{weight:700,stretch:"ultra-expanded"})}),d=cn(1024,96,(A,z,q,M="")=>{A.fillStyle="#d9dbe4",Xn(A,M,z/2,q*.54,z*.94,74,{weight:700,stretch:"expanded"})}),h=cn(1280,800,(A,z,q,M="")=>{let D=A.createLinearGradient(0,0,z,q);D.addColorStop(0,"#0b0b0c"),D.addColorStop(.5,"#3a0307"),D.addColorStop(1,"#d00012"),A.fillStyle=D,A.fillRect(0,0,z,q),A.lineWidth=2;for(let J=0;J<34;J++){A.strokeStyle=`hsla(${352+J*.5},95%,${58+J*.6}%,.30)`,A.beginPath();for(let Q=0;Q<=z;Q+=20)A.lineTo(Q,q*.52+Math.sin(Q*.0042+J*.12)*150+(J-17)*(4+Q*.012));A.stroke()}A.fillStyle="#fff",Xn(A,"10:09",70,74,300,44,{weight:600,align:"left",stretch:"normal"}),A.fillRect(z-128,60,54,26),A.fillRect(z-72,67,5,12),Xn(A,M,z/2,q*.46,z*.76,150,{weight:700,stretch:"ultra-expanded"}),["#ffffff","#e60012","#2b2b2f","#ffffff","#e60012","#2b2b2f"].forEach((J,Q)=>{A.fillStyle=J,A.beginPath(),A.roundRect(z/2-402+Q*138,q-168,108,108,28),A.fill(),A.fillStyle=Q%3===0?"#111":"#fff",A.beginPath(),Q%3===0?A.arc(z/2-348+Q*138,q-114,26,0,7):Q%3===1?A.roundRect(z/2-372+Q*138,q-138,48,48,9):(A.moveTo(z/2-366+Q*138,q-142),A.lineTo(z/2-320+Q*138,q-114),A.lineTo(z/2-366+Q*138,q-86)),A.fill()})}),f=cn(640,640,(A,z,q,M="")=>{let D=z/2;A.lineCap="round",A.lineWidth=26,[["#e60012",.78,292],["#ffffff",.58,256],["#8b8b93",.86,220]].forEach(([J,Q,le])=>{A.strokeStyle=J+"33",A.beginPath(),A.arc(D,D,le,0,7),A.stroke(),A.strokeStyle=J,A.beginPath(),A.arc(D,D,le,-Math.PI/2,-Math.PI/2+Q*Math.PI*2),A.stroke()}),A.fillStyle="#fff",Xn(A,"10:09",D,D-20,340,150,{weight:700,stretch:"normal"}),A.fillStyle="#ff3b46",Xn(A,M,D,D+86,290,44,{weight:650})}),g=cn(192,64,(A,z,q,M="bt")=>{A.fillStyle="#ff2a2a";let D=(Q,le)=>{let oe=[[4,0,22,5],[24,4,5,22],[24,30,5,22],[4,51,22,5],[0,30,5,22],[0,4,5,22],[4,25,22,5]];le.split("").forEach((Ie,j)=>{Ie==="1"&&A.fillRect(Q+oe[j][0],4+oe[j][1],oe[j][2],oe[j][3])})},J={b:"0011111",t:"0001111",4:"0110011",0:"1111110"," ":"0000000"};(" "+M+" ").slice(0,4).split("").forEach((Q,le)=>D(8+le*45,J[Q]||J[" "]))}),_=cn(512,128,(A,z,q,M="")=>{A.fillStyle="#fff",Xn(A,M,z/2,q/2,z*.96,96,{weight:700})}),p=(A,z,q)=>{A.fillStyle="#b98a59",A.fillRect(0,0,z,q);let M=11;for(let D=0;D<2600;D++){M=M*16807%2147483647;let J=M%z,Q=(M>>9)%q;A.fillStyle=D%2?"rgba(70,40,15,.10)":"rgba(255,230,190,.10)",A.fillRect(J,Q,14,1.4)}},m="#1c130b",v=(A,z,q,M)=>{A.strokeStyle=A.fillStyle=m,A.lineWidth=M*.05;let D=J=>z+J*M*1.25;for(let J=0;J<3;J++)A.strokeRect(D(J),q,M,M);for(let J of[.3,.7])A.beginPath(),A.moveTo(D(0)+M*J,q+M*.14),A.lineTo(D(0)+M*(J+.16),q+M*.4),A.lineTo(D(0)+M*(J-.16),q+M*.4),A.fill(),A.fillRect(D(0)+M*(J-.05),q+M*.38,M*.1,M*.36);A.fillRect(D(0)+M*.12,q+M*.8,M*.76,M*.06),A.beginPath(),A.moveTo(D(1)+M*.28,q+M*.14),A.lineTo(D(1)+M*.72,q+M*.14),A.quadraticCurveTo(D(1)+M*.72,q+M*.56,D(1)+M*.54,q+M*.58),A.lineTo(D(1)+M*.54,q+M*.8),A.lineTo(D(1)+M*.7,q+M*.86),A.lineTo(D(1)+M*.3,q+M*.86),A.lineTo(D(1)+M*.46,q+M*.8),A.lineTo(D(1)+M*.46,q+M*.58),A.quadraticCurveTo(D(1)+M*.28,q+M*.56,D(1)+M*.28,q+M*.14),A.fill(),A.beginPath(),A.arc(D(2)+M*.5,q+M*.5,M*.36,Math.PI,0),A.fill(),A.fillRect(D(2)+M*.47,q+M*.45,M*.06,M*.36)},C=cn(1440,920,(A,z,q,M="")=>{p(A,z,q),A.fillStyle=m,Xn(A,M,z/2,q*.4,z*.82,250,{weight:800,stretch:"ultra-expanded"}),A.fillRect(90,q*.66,z-180,5),Xn(A,"55\u2033  4K UHD LED TV",90,q*.78,720,62,{weight:700,align:"left"}),A.font='500 28px "Hanken Grotesk",sans-serif',A.fillText("3840 x 2160   DVB-T2/C/S2   CI+",92,q*.865),v(A,z-470,q*.72,108)}),E=cn(256,920,(A,z,q,M="")=>{p(A,z,q),A.fillStyle=m,A.save(),A.translate(z*.5,q*.36),A.rotate(-Math.PI/2),Xn(A,M,0,0,q*.56,110,{weight:800,stretch:"expanded"}),A.restore();let D=34,J=5;for(;D<z-34;){J=J*16807%2147483647;let Q=2+J%6;A.fillRect(D,q*.74,Q,150),D+=Q+2+(J>>5)%5}}),P=cn(1440,256,(A,z,q)=>{p(A,z,q),A.fillStyle="rgba(224,192,146,.9)",A.fillRect(0,q/2-30,z,60),A.fillStyle="rgba(60,35,12,.6)",A.fillRect(0,q/2-1.5,z,3)}),T=[u,d,h,f,_,C,E],x=Fd(u),b=x.uniforms,L=Nd(x,d,t),R=L.L,B=Yt/2+.36;s.add(L.group);let O=new mt;L.group.children.slice().forEach(A=>O.add(A)),O.position.y=B,L.group.add(O);let U=new It(new Mn(9,5.6),new Xt({transparent:!0,depthWrite:!1,blending:ji,toneMapped:!1,uniforms:{uK:{value:0}},vertexShader:"varying vec2 u; void main(){u=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u; uniform float uK; void main(){ float d=length(u*vec2(1.,1.05)); float a=pow(clamp(1.-d,0.,1.),2.2); vec3 c=mix(vec3(.10,.09,.50),vec3(.42,.05,.30),smoothstep(-.6,.7,u.x)); gl_FragColor=vec4(c*a*uK,1.);} "}));U.visible=!1;let V=as.map(A=>{let z=A/55,q=(qt+.07)*z,M=(Yt+.07)*z,D=.011,J=new Bt({color:0,transparent:!0,toneMapped:!1}),Q=new mt,le=(oe,Ie,j,Ne)=>{let Le=new It(new Mn(oe,Ie),J);Le.position.set(j,Ne,0),Q.add(Le)};return le(q,D,0,0),le(q,D,0,M),le(D,M,-q/2,M/2),le(D,M,q/2,M/2),Q.position.set(0,.3*z,-.12),Q.userData.m=J,s.add(Q),Q}),W=Ud(h),K=Bd(f),X=Od(g,_),$=Vd(),H=Hd(),ee=Gd();for(let A of[W,K,X,$,H,ee])s.add(A.group);let _e=cn(256,256,A=>{let z=A.createRadialGradient(128,128,0,128,128,128);for(let q=0;q<=10;q++)z.addColorStop(q/10,`rgba(0,0,0,${Math.pow(1-q/10,1.7)})`);A.fillStyle=z,A.fillRect(0,0,256,256)}),Ee=()=>{let A=new It(new Mn(1,1),new Bt({map:_e,transparent:!0,depthWrite:!1,toneMapped:!1,fog:!1}));return A.rotation.order="YXZ",A.rotation.x=-Math.PI/2,A.position.y=.004,A.renderOrder=1,s.add(A),A},Be=Object.fromEntries(["tv","tab","wat","bar","sub","vac","bin","pur","box"].map(A=>[A,Ee()])),te=[0,1,2,3].map(Ee),fe=(A,z,q,M,D,J,Q,le=0)=>{A.visible=z&&Q>.01,A.visible&&(A.position.x=q,A.position.z=M,A.scale.set(D,J,1),A.rotation.y=le,A.material.opacity=Q)},we=19,Ue=36.4,Me=-2.6,Oe=2.08,gt=t?.15:.115,He=[];for(let A=Me;A<=Oe;A+=gt)for(let z=we+(A/gt&1?gt/2:0);z<=Ue;z+=gt)He.push(z+(Math.random()-.5)*.03,.012,A+(Math.random()-.5)*.03);let Re={x0:29.6,x1:34.3,z0:1.5,dz:-1.22,n:3};Re.len=Re.x1-Re.x0;let tt={uT:{value:0},uAmp:{value:0},uS:{value:-1},uK:{value:1},uPx:{value:1}},re=new Nt;re.setAttribute("position",new ut(He,3));let ge=new Zi(re,new Xt({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:tt,vertexShader:`uniform float uT,uAmp,uS,uPx; varying float vA; varying vec3 vC;
      void main(){ vec3 p=position; vec2 d=p.xz-vec2(${ua.toFixed(1)}+.0,.0); float r=length(d*vec2(.72,1.)); float w=sin(r*7.-uT*6.5)*exp(-r*.32);
        float near=smoothstep(7.5,3.5,abs(p.x-${ua.toFixed(1)}-.3)); p.y+=max(w,0.)*.30*uAmp*near;
        vA=.46+.54*max(w,0.)*uAmp*near; vC=mix(vec3(.42),vec3(.90,.0,.07),smoothstep(.02,.45,max(w,0.)*uAmp*near));
        float row=floor((p.z-${Re.z0.toFixed(2)})/(${Re.dz.toFixed(2)})+.5); float inside=step(-.5,row)*step(row,${(Re.n-1).toFixed(1)}+.5)*step(${(Re.x0-.8).toFixed(2)},p.x)*step(p.x,40.);
        float dir=mod(row,2.); float s=row*${Re.len.toFixed(2)}+(dir<.5? p.x-${Re.x0.toFixed(2)} : ${Re.x1.toFixed(2)}-p.x);
        if(row<.5) s=p.x-${Re.x0.toFixed(2)};
        vA*=1.-step(abs(p.x-23.),1.95)*step(-1.85,p.z)*step(p.z,.42); vA*=1.-inside*smoothstep(s-.05,s+.25,uS);
        vA*=smoothstep(${we.toFixed(1)},${(we+2).toFixed(1)},p.x)*smoothstep(${Ue.toFixed(1)},${(Ue-1.6).toFixed(1)},p.x);
        vec4 m=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*m; gl_PointSize=uPx*(.038+.03*max(w,0.)*uAmp*near)/-m.z; }`,fragmentShader:"varying float vA; varying vec3 vC; uniform float uK; void main(){ vec2 q=abs(gl_PointCoord-.5); float d=q.x+q.y; if(d>.5) discard; gl_FragColor=vec4(vC,vA*uK); }"}));ge.frustumCulled=!1,s.add(ge);let he=zd(C,E,P);s.add(he.group);let Ce=t?44:74,pe=new Ji(new Sn(Ln,on,En),he.solid,Ce);pe.frustumCulled=!1,s.add(pe);let Ge=new mt;{let A=new Bt({color:15073298,toneMapped:!1,transparent:!0});Ge.userData.m=A;let z=(q,M,D,J)=>Ge.add(new It(new Sn(q,M,.05),A).translateX(D).translateY(J));z(.05,3.1,-1.05,1.55),z(.05,3.1,1.05,1.55),z(2.15,.05,0,3.1)}s.add(Ge);let Fe=new qr(16719920,0,5,1.6);s.add(Fe);let et=[[0,[rs,1.1,0,0,.05,3.35,2.6]],[1,[rs,1.2,0,0,.09,4,3]],[2,[rs,1.25,0,0,.15,4.6,3.3]],[3,[rs,1.25,0,0,.12,4.4,3.2]],[3.8,[rs,1.42,0,0,.035,5.5,3.5]],[5,[rs,1.42,0,0,.035,5.5,3.5]]],st=[[-1,[0,0,0,0,.15,4.6,3.3]],[-.35,[0,.02,-.2,0,.2,5.3,3.5]],[.12,[0,.02,-.2,.02,.2,5.2,3.5]],[.55,[0,.05,.9,.06,.1,3.9,2.6]],[.9,[0,.05,.8,.06,.1,3.8,2.6]],[1.4,[0,.02,.1,.1,.12,3.8,2.6]],[1.9,[0,.02,.1,.06,.12,3.7,2.5]],[2.4,[.08,-.02,-.6,.06,.1,3,2.1]],[2.85,[.15,-.05,-.6,-.02,.08,2.6,1.9]],[3.3,[.55,-.42,-.5,-.34,.12,1.5,1]],[3.85,[.62,-.42,-.5,-.02,.14,1.45,.95]],[4.35,[0,-.42,-.6,.05,.03,3.4,1.9]],[4.85,[0,-.42,-.6,.16,.03,3.3,1.9]],[5.45,[.12,-.8,.05,.16,.05,1.35,.9]],[6.1,[.1,-.8,.05,-.02,.05,1.3,.86]],[7,[0,0,0,0,.12,4.4,3.2]]],at=[[0,[pu,1.12,0,0,.09,3,2.3]],[.8,[pu,1.12,0,-.08,.09,2.9,2.25]],[1.12,[mu,1.18,-.3,0,.06,2.5,2.4]],[1.8,[mu,1.18,-.3,.06,.06,2.4,2.3]],[2.12,[ua,.75,-.4,.14,.22,4.6,2.9]],[2.8,[ua,.75,-.4,-.12,.24,4.4,2.8]],[3.14,[Cl,.55,0,.1,.42,5.6,3.6]],[4,[Cl,.55,0,-.06,.4,5.6,3.6]]],F=[[-.6,[Pt+.1,1.05,0,0,.13,7,3.7]],[.55,[Pt+.1,1.05,0,0,.13,6.6,3.6]],[1.05,[Pt,1.2,0,0,.08,4.1,3]],[1.7,[Pt,1.2,0,.05,.08,4,2.9]],[2.05,[Pt,2,0,.3,.22,5,5]],[2.45,[Pt,1.9,0,.32,.26,5,5]],[2.95,[Pt,1.2,0,.22,.16,4.7,3.3]],[3.35,[Pt+1.2,1.1,0,-.85,.3,8.2,5.2]],[4.05,[Pt+.6,1.1,0,-.95,.28,7.4,4.8]],[4.8,[Pt+.4,1.2,0,-.8,.22,6.4,4.3]],[5.3,[Pt,2.6,0,-.34,.14,13,7.6]],[6,[Pt,3,0,-.16,.1,17,9.2]]],Tt=1,Ze=1,ot=1,ue=[0,0,1,1],Mt=()=>{Ze=i.clientWidth||innerWidth,ot=i.clientHeight||innerHeight;let A=Math.min(devicePixelRatio||1,t?1.6:1.75)*Tt;n.setPixelRatio(A),n.setSize(Ze,ot,!1),ue=Ze>900?[.36,.04,.64,.92]:Ze>ot?[.44,.06,.56,.9]:[0,.07,1,.5],r.aspect=Ze/ot,tt.uPx.value=ot*A/(2*Math.tan(r.fov*Math.PI/360))};Mt(),addEventListener("resize",Mt);let ze=A=>{let[z,q,M,D,J,Q,le]=A,oe=Math.tan(r.fov*Math.PI/360),Ie=Math.max(le/(2*oe*ue[3]),Q/(2*oe*r.aspect*ue[2]));r.position.set(z+Math.sin(D)*Math.cos(J)*Ie,q+Math.sin(J)*Ie,M+Math.cos(D)*Math.cos(J)*Ie),r.position.y<.12&&(r.position.y=.12),r.lookAt(z,q,M);let j=ue[0]+ue[2]/2-.5,Ne=ue[1]+ue[3]/2-.5;r.setViewOffset(Ze,ot,-j*Ze,-Ne*ot,Ze,ot),r.updateMatrixWorld(),s.fog.near=Ie+5,s.fog.far=Ie+22,l.material.uniforms.uF.value=Ie*1.9,a.position.set(z-3,7,6),a.target.position.set(z,.8,0),o.position.set(z+5,4,-6),o.target.position.set(z,.8,0)},qe=(A,z,q=z)=>{for(let M of A.userData.mats)M.color.copy(M.userData.c).multiplyScalar(z),M.envMapIntensity=M.userData.env*z,M.userData.e!==void 0&&M.emissive&&(M.emissiveIntensity=M.userData.e*q)},w=-9,y=-1,G=0,ae=new ct,se=new N,xe=new Pn,Se=new N(1,1,1),ne={renderer:n,camera:r,scene:s,setBrand(A,z=!0){c=A,T.forEach(q=>q.redraw(c)),z&&(w=G)},powerOn(){y=G},lower(){Tt=Math.max(.55,Tt*.82),Mt()},frame(A,z){G+=e?0:z;let q=G;b.uT.value=q+4,b.uPulse.value=e?9:q-w,b.uOn.value=e?1:y<0?0:Fn((q-y)*.9,0,3);let M=A<5?-1:A<6?Lt(-.9,0,A-5):Fn(A-6)*4,D=A<7?-1:A<8?Lt(-.95,0,A-7):Fn(A-8)*6,J=A<=5?qn(A,et):null;if(A>5&&A<7){let ie=et[et.length-1][1],ce=qn(Math.max(M,0),at),Ae=Qe(5,5.95,A);J=A<6?ie.map((Ye,ve)=>Lt(Ye,ce[ve],Ae)):ce}if(A>=7){let ie=qn(D,F).slice();ue[2]===1&&(ie[5]*=Lt(1.2,1,Qe(.6,1,D)));let ce=at[at.length-1][1],Ae=Qe(7,7.95,A);J=A<8?ce.map((Ye,ve)=>Lt(Ye,ie[ve],Ae)):ie}let Q=A>6.4,le=Fn(A-2),oe=(le-.13)/.125,Ie=Fn(oe,0,6),j=Qe(-.85,-.2,oe)*(1-Qe(4.85,5.4,oe)),Ne=L.group;Ne.visible=A<6||Q,Ne.position.x=Q?Pt:rs;let Le=A>3&&A<6.4?qn(A,[[3,55],[3.75,18.5],[4.05,18.5],[4.9,82],[5,82]]):55,be=as.length,Ke=Le;if(A>4&&A<5){let ie=Fn((A-4.04)/.84)*(be-1),ce=Math.floor(ie),Ae=ie-ce;Ke=Lt(as[ce],as[Math.min(ce+1,be-1)],Qe(.35,.95,Ae))}let Et=Ke/55;Ne.scale.setScalar(Et);let mn=D>0?qn(D,[[1.6,0],[1.98,2.42],[2.08,2.42],[2.46,0]]):0,xa=Q?0:j*.12;Ne.position.y=mn+xa,Ne.rotation.y=Q?qn(D,[[.6,0],[1.05,-.42],[1.6,.34],[1.92,0]]):qn(A,[[0,-.44],[1,-.62],[2,-.8],[2.14,-.86],[2.21,-.52],[2.32,-.42],[2.5,-.3],[2.62,-.34],[2.72,-.26],[2.82,-.4],[2.88,-.44],[3,-.55],[3.7,0]]),A>2&&A<3&&(J=qn(oe,st),se.set(J[0],J[1]+B,J[2]).applyAxisAngle(Wt.DEFAULT_UP,Ne.rotation.y),J=[se.x+Ne.position.x,se.y+Ne.position.y,se.z,...J.slice(3)],J[3]+=qn(oe,[[-.35,0],[.55,-.12],[6.1,-.12],[7,0]])),ze(J);let Nn=C_.map((ie,ce)=>Qe(ce-.08,ce+.3,oe)*(1-Qe(ce+.85,ce+1.15,oe))),Ti={panel:Nn[0],light:Nn[1],board:Math.max(Nn[2],Nn[3]),sound:Nn[4],cover:Nn[5]},Yn=(ie,ce,Ae=0,Ye=0)=>{R[ie].position.set(Ye,Ae,ce)},tr=1-Qe(4.8,5.35,oe),gn=ie=>Qe(ie,ie+.42,oe)*tr,nr=1-.45*Qe(.2,.6,oe)*tr;Yn("frame",j*1.5*nr,gn(.88)*4.2),Yn("panel",-.012+j*1.05,gn(.95)*4),Yn("diffuser",-.03+j*.45,gn(1.3)*3.6),Yn("light",-.045+j*-.02,gn(1.92)*3.6),Yn("board",-.075+j*-.7,0),Yn("sound",-.075+j*Lt(-1.12,-.62,gn(3.95)),0),Yn("cover",-.09+j*-1.62,0),R.board.scale.z=Lt(.1,1,j);for(let ie of["diffuser","light","board","sound"])R[ie].visible=j>.004;let ds=1-Qe(.1,.5,oe),_a=1-.55*j*(1-ds*.75);for(let ie of["frame","diffuser","light","board","sound","cover"]){let ce=ie==="diffuser"?Ti.light:ie==="frame"?Ti.cover:Ti[ie];qe(R[ie],Lt(_a,ie==="sound"?5.5:1.1,ce),Lt(j<.01?0:.16+.5*ds,1,ce))}R.glowMat.color.setHex(16777215).multiplyScalar(j*(.1+.4*ds+.8*Ti.light)),R.board.userData.portMat.emissiveIntensity=Nn[3]*(.24+.12*Math.sin(q*5)),b.uDim.value=1,b.uPix.value=Qe(.28,.5,oe)*(1-Qe(.78,.95,oe)),R.board.userData.main.position.z=.03+Ti.board*.1,R.feet.position.y=-j*0;let fs=Math.pow(Math.max(0,Math.sin(q*7.2)),3);R.cones.forEach((ie,ce)=>ie.scale.setY(.7+Ti.sound*fs*.5)),b.uHome.value=0,U.material.uniforms.uK.value=(1-j*.8)*Fn(b.uOn.value*1.4)*(Q?qn(D,[[1.6,1],[2.1,0]]):1);let ir=Qe(3.55,3.95,A)*(1-Qe(4.98,5.25,A));V.forEach((ie,ce)=>{ie.visible=ir>.01,ie.userData.m.opacity=ir*(as[ce]>Ke+.2?.3:0)});let Jt=D>-.62,wt=M,un=W.group;if(un.visible=A>5&&(wt<1.7||Jt),!Jt){let ie=Fn((wt+.55)/1.05);un.position.set(pu,1.12+Math.sin(q*.9)*.025,0),un.scale.setScalar(1),un.rotation.set(Lt(.55,-.06,Qe(0,1,ie)),Lt(-3,-.42,Qe(0,1,ie))+Qe(.6,1.1,wt)*.5,Lt(-.75,.06,Qe(0,1,ie))),W.scr.color.setScalar(Qe(.02,.3,wt))}let Zt=K.group;if(Zt.visible=A>5.4&&(wt>.3&&wt<2.6||Jt),!Jt){let ie=Fn((wt-.55)/.85);Zt.position.set(mu,1.18+Math.sin(q*.8+1)*.025,0),Zt.scale.setScalar(1.18),Zt.rotation.set(Lt(-.5,.1,Qe(0,1,ie)),Lt(2.35,-.5,Qe(0,1,ie))+Qe(1.55,2.1,wt)*.4,Lt(.4,-.1,Qe(0,1,ie))),K.scr.opacity=Qe(.95,1.25,wt)}let en=X.group,sr=Qe(1.85,2.2,wt)*(1-Qe(2.75,3.05,wt));en.visible=A>5.4&&wt>1.2&&!Jt||Jt,Jt||(en.position.set(ua,0,0),en.scale.setScalar(1));let Ll=sr*Math.pow(Math.max(0,Math.sin(q*6.5)),4);X.cone.scale.y=.55+Ll*.35,X.cubes.forEach((ie,ce)=>{let Ae=Jt?0:sr*Math.pow(Math.max(0,Math.sin(q*6.5-ce*.9)),2);ie.position.y=Ae*.16,ie.scale.set(1-Ae*.03,1+Ae*.05,1-Ae*.03)}),ge.visible=A>5.4&&A<7.7,tt.uT.value=q,tt.uAmp.value=sr,tt.uK.value=1-Qe(7.2,7.6,A);let hn=$.group,rr=Re.len*Re.n,S=qn(wt,[[2.95,-3.2],[3.12,0],[3.95,rr-1.2],[4,rr]])+(A>7?(A-7)*14:0);if(!Jt){let ie=Fn(Math.floor(S/Re.len),0,Re.n-1),ce=S-ie*Re.len,Ae=ie%2,Ye=Ae?Re.x1-ce:Re.x0+ce,ve=Re.z0+ie*Re.dz,je=Ae?Math.PI/2:-Math.PI/2,ht=.42;if(ie<Re.n-1&&ce>Re.len-ht){let dt=(ce-Re.len+ht)/(2*ht);ve+=Re.dz*Qe(0,1,dt),je+=(Ae?-1:1)*Math.PI*Qe(0,1,dt)}if(ie>0&&ce<ht){let dt=.5+ce/(2*ht);ve-=Re.dz*(1-Qe(0,1,dt)),je-=(Ae?1:-1)*Math.PI*(1-Qe(0,1,dt))*-1}hn.position.set(Ye,0,ve),hn.rotation.y=je,hn.scale.setScalar(.82)}if(hn.visible=A>5.8&&(wt>2.4||Jt),tt.uS.value=wt>2.7?S:-5,$.brushes.forEach((ie,ce)=>{ie.rotation.y=(ce?1:-1)*(S*4+q*3)}),H.group.visible=ee.group.visible=wt>2.2&&A<7.8,H.group.position.set(Cl+1.9,0,-2.75),ee.group.position.set(Cl-.3,0,-2.85),ee.group.scale.setScalar(.92),H.group.scale.setScalar(.92),H.lid.rotation.x=-1.25*Qe(3.45,3.62,wt)*(1-Qe(3.86,3.98,wt)),Jt){let ie=Qe(.62,1.05,D),ce=ie*ie,Ae=D<1.1;for(let Ye of[W,K,X,$])Ye.group.visible=Ae;un.position.set(Pt+2.55+ce*6,.52,1),un.scale.setScalar(.62),un.rotation.set(-.2,-.35,0),W.scr.color.setScalar(1),Zt.position.set(Pt+1.35+ce*7,.5,1.75),Zt.scale.setScalar(.46),Zt.rotation.set(-.12,-.25,0),K.scr.opacity=1,en.position.set(Pt-2.15-ce*7,0,.95),en.scale.setScalar(.62),hn.position.set(Pt-.1-ce*8,0,2),hn.scale.setScalar(.5),hn.rotation.y=.6}let I=he.group,Z=Qe(1.55,1.98,D);if(I.visible=D>1.5&&D<3.02,I.position.set(Pt+(1-Z)*9,0,0),he.set(1-Qe(2.52,2.86,D)),Q&&D>2.5&&(Ne.visible=!1),Q&&D>2.2?R.feet.visible=D<2.2:R.feet.visible=!0,pe.visible=D>2.98,pe.visible){let ie=(D-3)*2.2,ce=ve=>Qe(0,1,Fn((D-4.75-ve%9*.035)/.62)),Ae=t?4:6,Ye=4;for(let ve=0;ve<Ce;ve++){let je=Pt-Math.ceil(ve/2)*(ve%2?1:-1)*1.5*Qe(3,3.45,D+(ve<1?1:0)),ht=ce(ve),dt=Qe(3,3.4,D),yt=ve%Ae,Ht=Math.floor(ve/Ae)%Ye,De=Math.floor(ve/(Ae*Ye)),kt=Pt+(yt-(Ae-1)/2)*(Ln+.05),ft=on/2+Ht*(on+.015),li=-De*(En+.06)-.4,Gt=je-ie%1.5*1,ps=ve>0&&D<3.02?-50:0;se.set(Lt(Gt,kt,ht),Lt(on/2,ft,ht)+Math.sin(ht*Math.PI)*1.6,Lt(0,li,ht)+ps),xe.setFromAxisAngle(Wt.DEFAULT_UP,Lt(dt*Math.PI/2*-1,0,ht)),ae.compose(se,xe,Se),pe.setMatrixAt(ve,ae)}pe.instanceMatrix.needsUpdate=!0}let k=Qe(3.85,4.15,D)*(1-Qe(4.72,4.95,D));Ge.visible=k>.01,Ge.position.set(Pt+.2,0,0),Ge.scale.set(2.1,1,1),Ge.rotation.y=Math.PI/2,Ge.userData.m.opacity=k,Fe.position.set(Pt+.2,1.6,1.4*Math.sin(q*2.4)),Fe.intensity=k*26;let Y=Ne.position.x,ye=Ne.position.y,Pe=1/(1+ye*1.6),me=en.scale.x;return fe(Be.tv,Ne.visible,Y,Ne.position.z,4.3*Et*(1+ye*.25),(1.1+j*3.4)*Et,(.42-j*.12)*Pe,Ne.rotation.y),fe(Be.tab,un.visible,un.position.x,un.position.z,3*un.scale.x,1.2*un.scale.x,Jt?.34:.22,0),fe(Be.wat,Zt.visible,Zt.position.x,Zt.position.z-.5*Zt.scale.x,2.1*Zt.scale.x,1.6*Zt.scale.x,Jt?.32:.22,0),fe(Be.bar,en.visible,en.position.x,en.position.z+.02,4.3*me,.85*me,.5),fe(Be.sub,en.visible,en.position.x-1.25*me,en.position.z-1.15*me,1.75*me,1.75*me,.5),fe(Be.vac,hn.visible,hn.position.x,hn.position.z,2.15*hn.scale.x,2.15*hn.scale.x,.55),fe(Be.bin,H.group.visible,H.group.position.x,H.group.position.z,1.65,1.65,.5),fe(Be.pur,ee.group.visible,ee.group.position.x,ee.group.position.z,1.8,1.8,.45),fe(Be.box,I.visible,I.position.x,0,4.9,1.7,.5),te.forEach((ie,ce)=>{let Ae=Qe(5.1,5.7,D);ce===0?fe(ie,pe.visible,Pt,-.5,30,3.4,.42*Ae):fe(ie,!1)}),n.render(s,r),{sz:Ke,seg:Ie,ex:j,r:M,p:D}}};return T.forEach(A=>A.redraw(c)),ne}var Qs={en:{title:"Jaynics: electronics made under your brand",desc:"Jaynics sources and supplies TVs, tablets, wearables, audio and home appliances under your brand name. OEM and ODM from Taiwan since 2002.",skip:"Skip to the products",menu:"Menu",close:"Close","nav.parts":"TVs","nav.range":"Range","nav.process":"How it works","nav.company":"Company","nav.catalogue":"Catalogue","nav.quote":"Request a quote","hero.h":"Put your name on it.","hero.p":"We get TVs, tablets, wearables, audio and home appliances made for other brands. Type yours and watch it appear.","hero.label":"Your brand name","hero.ph":"Your brand","hero.browse":"Browse {n} products","hero.hint":"Scroll to take the TV apart","parts.h":"Every part is a choice.","parts.p":"It carries your name, so you decide what goes inside.","parts.0.h":"Panel","parts.0.p":"14 sizes from 18.5 to 82 inches, in HD, Full HD or 4K UHD.","parts.1.h":"Backlight","parts.1.p":"LED backlight on every model, rated for 30,000 hours.","parts.2.h":"System","parts.2.p":"Android TV, VIDAA with Netflix and YouTube built in, or a plain TV with no smart system.","parts.3.h":"Tuner and ports","parts.3.p":"DVB-T2, C and S2 with a CI+ slot, plus HDMI and USB. Some models add a DVD player or 12 V power.","parts.4.h":"Sound","parts.4.p":"Two full-range speakers, up to 8 W each.","parts.5.h":"Frame and logo","parts.5.p":"Your logo goes here. The on-screen menu comes in seven languages.","sizes.h":"Fourteen sizes from one supplier.","sizes.p":"{n} TVs to start from. 4K UHD begins at 43 inches.","sizes.a":"See all {n} TVs","sizes.as":"Available as","range.0.h":"Tablets","range.0.p":"7 and 10.1 inch Android tablets with Wi-Fi, some with a 3G or 4G SIM slot.","range.0.a":"See {n} tablets","range.1.h":"Watches and trackers","range.1.p":"Heart rate, sleep and step tracking, with call and message alerts on the wrist.","range.1.a":"See {n} wearables","range.2.h":"Soundbars and speakers","range.2.p":"Soundbars with HDMI ARC or a wireless subwoofer, and small Bluetooth speakers that pair up for stereo.","range.2.a":"See {n} audio products","range.3.h":"Home appliances","range.3.p":"Robot vacuums, air purifiers with HEPA filters, bins that open on their own, and a double-blade mixer.","range.3.a":"See {n} appliances","proc.h":"From first message to your warehouse.","proc.0.h":"Sourcing","proc.0.p":"Tell us what you need and the price you have to hit. We have over 20 years of factory contacts to find it.","proc.1.h":"OEM and ODM","proc.1.p":"Put your brand on one of our models, or have a product made to your specification.","proc.2.h":"Your packaging","proc.2.p":"Our artwork team designs the gift box, carton, manual and warranty card, and gets the manual translated for your market.","proc.3.h":"Production tracking","proc.3.p":"We follow your order from the first material check to the finished goods, so problems show up before shipping.","proc.4.h":"Quality control","proc.4.p":"We can arrange inspections with accredited bodies such as VDE and SGS, whom we have worked with for decades.","proc.5.h":"Shipping","proc.5.p":"Our logistics team arranges delivery and deals with whatever comes up on the way.","co.h":"In this business since 2002.","co.p1":"Jaynics started as a purchasing office for a German customer. The job is still the same: find the right factory, agree the price, and stay with the order until it ships.","co.p2":"Buying from China gets hard when the time zone, the language and the way of working are all different. We sit in the same time zone as the factories, so your questions get asked while they are open.","co.you":"Your time","co.we":"Our time in New Taipei City","cat.h":"The catalogue","cat.search":"Search by size, name or model","cat.all":"All","cat.vidaa":"VIDAA TV","cat.android":"Android TV","cat.led":"LED TV","cat.tablet":"Tablets","cat.watch":"Smart watches","cat.band":"Fitness trackers","cat.speaker":"Audio","cat.home":"Home","cat.tv":"All TVs","cat.wear":"Wearables","cat.count":"{n} products","cat.count1":"1 product","cat.more":"Show all {n}","cat.add":"Add to quote","cat.added":"Added","cat.none":"Nothing matches \u201C{q}\u201D. Try a size such as 55, or ask us to source it.","cat.ask":"Ask us to source it","cat.open":"Specifications","q.h":"Tell us what you need.","q.p":"This writes an email to our sales team. You can check it before you send it.","q.name":"Your name","q.company":"Brand or company","q.mail":"Email","q.country":"Country","q.qty":"Quantity","q.qtyph":"e.g. 500 units","q.items":"Products","q.noitems":"None yet. Add some from the catalogue, or describe what you need below.","q.remove":"Remove {x}","q.cust":"What should carry your brand?","q.c0":"Product logo","q.c1":"Packaging","q.c2":"Manual and translation","q.msg":"Anything else","q.msgph":"Target price, certificates, delivery date","q.send":"Open as email","q.copy":"Copy the text","q.sent":"Your email app should now be open. If it is not, copy the text and send it to sales@jaynics.com.","q.copied":"Copied. Paste it into an email to sales@jaynics.com.","q.nocopy":"Copying is blocked in this browser. Please write to sales@jaynics.com.","q.err":"Please add your name and an email address so we can reply.","ft.phone":"Phone","ft.mail":"Email","ft.addr":"Address","ft.terms":"Terms","ft.disc":"Disclaimer","spec.note":""},zh:{title:"Jaynics\uFF1A\u639B\u4E0A\u60A8\u54C1\u724C\u7684\u6D88\u8CBB\u6027\u96FB\u5B50\u7522\u54C1",desc:"Jaynics \u4EE5\u60A8\u7684\u54C1\u724C\u4F9B\u61C9\u96FB\u8996\u3001\u5E73\u677F\u3001\u7A7F\u6234\u88DD\u7F6E\u3001\u97F3\u97FF\u8207\u5BB6\u96FB\u30022002 \u5E74\u8D77\u65BC\u53F0\u7063\u63D0\u4F9B OEM\uFF0FODM \u670D\u52D9\u3002",skip:"\u8DF3\u5230\u7522\u54C1",menu:"\u9078\u55AE",close:"\u95DC\u9589","nav.parts":"\u96FB\u8996","nav.range":"\u7522\u54C1\u7DDA","nav.process":"\u5408\u4F5C\u6D41\u7A0B","nav.company":"\u95DC\u65BC\u6211\u5011","nav.catalogue":"\u7522\u54C1\u578B\u9304","nav.quote":"\u7D22\u53D6\u5831\u50F9","hero.h":"\u639B\u4E0A\u60A8\u7684\u54C1\u724C\u3002","hero.p":"\u96FB\u8996\u3001\u5E73\u677F\u3001\u7A7F\u6234\u88DD\u7F6E\u3001\u97F3\u97FF\u3001\u5BB6\u96FB\uFF0C\u6211\u5011\u70BA\u5404\u5730\u54C1\u724C\u627E\u5DE5\u5EE0\u3001\u505A\u7522\u54C1\u3002\u8F38\u5165\u60A8\u7684\u54C1\u724C\uFF0C\u99AC\u4E0A\u770B\u898B\u6210\u54C1\u7684\u6A23\u5B50\u3002","hero.label":"\u60A8\u7684\u54C1\u724C\u540D\u7A31","hero.ph":"\u60A8\u7684\u54C1\u724C","hero.browse":"\u700F\u89BD {n} \u6B3E\u7522\u54C1","hero.hint":"\u5F80\u4E0B\u6372\u52D5\uFF0C\u62C6\u958B\u9019\u53F0\u96FB\u8996","parts.h":"\u6BCF\u500B\u96F6\u4EF6\uFF0C\u90FD\u7531\u60A8\u6C7A\u5B9A\u3002","parts.p":"\u639B\u7684\u662F\u60A8\u7684\u540D\u5B57\uFF0C\u88E1\u9762\u7528\u4EC0\u9EBC\u7576\u7136\u7531\u60A8\u9078\u3002","parts.0.h":"\u9762\u677F","parts.0.p":"18.5 \u5230 82 \u540B\u5171 14 \u7A2E\u5C3A\u5BF8\uFF0CHD\u3001Full HD \u6216 4K UHD\u3002","parts.1.h":"\u80CC\u5149","parts.1.p":"\u5168\u7CFB\u5217\u63A1\u7528 LED \u80CC\u5149\uFF0C\u6A19\u793A\u58FD\u547D 30,000 \u5C0F\u6642\u3002","parts.2.h":"\u7CFB\u7D71","parts.2.p":"Android TV\u3001\u5167\u5EFA Netflix \u8207 YouTube \u7684 VIDAA\uFF0C\u6216\u4E0D\u542B\u667A\u6167\u7CFB\u7D71\u7684\u4E00\u822C\u96FB\u8996\u3002","parts.3.h":"\u8ABF\u8AE7\u5668\u8207\u9023\u63A5\u57E0","parts.3.p":"\u652F\u63F4 DVB-T2\u3001C\u3001S2 \u8207 CI+ \u63D2\u69FD\uFF0C\u53E6\u6709 HDMI \u8207 USB\u3002\u90E8\u5206\u6A5F\u578B\u9644 DVD \u64AD\u653E\u5668\u6216 12 V \u4F9B\u96FB\u3002","parts.4.h":"\u8072\u97F3","parts.4.p":"\u5169\u9846\u5168\u97F3\u57DF\u5587\u53ED\uFF0C\u6BCF\u9846\u6700\u9AD8 8 W\u3002","parts.5.h":"\u5916\u6846\u8207\u5546\u6A19","parts.5.p":"\u60A8\u7684\u5546\u6A19\u5C31\u5728\u9019\u88E1\u3002\u87A2\u5E55\u9078\u55AE\u63D0\u4F9B\u4E03\u7A2E\u8A9E\u8A00\u3002","sizes.h":"\u5341\u56DB\u7A2E\u5C3A\u5BF8\uFF0C\u4E00\u5BB6\u4F9B\u61C9\u5546\u3002","sizes.p":"{n} \u6B3E\u96FB\u8996\u53EF\u4F5C\u70BA\u8D77\u9EDE\uFF0C43 \u540B\u8D77\u6709 4K UHD\u3002","sizes.a":"\u67E5\u770B\u5168\u90E8 {n} \u6B3E\u96FB\u8996","sizes.as":"\u53EF\u9078","range.0.h":"\u5E73\u677F\u96FB\u8166","range.0.p":"7 \u540B\u8207 10.1 \u540B Android \u5E73\u677F\uFF0C\u652F\u63F4 Wi-Fi\uFF0C\u90E8\u5206\u6A5F\u578B\u53EF\u63D2 3G \u6216 4G SIM \u5361\u3002","range.0.a":"\u67E5\u770B {n} \u6B3E\u5E73\u677F","range.1.h":"\u667A\u6167\u624B\u9336\u8207\u624B\u74B0","range.1.p":"\u5FC3\u7387\u3001\u7761\u7720\u8207\u6B65\u6578\u8FFD\u8E64\uFF0C\u4F86\u96FB\u548C\u8A0A\u606F\u76F4\u63A5\u5728\u624B\u8155\u4E0A\u63D0\u9192\u3002","range.1.a":"\u67E5\u770B {n} \u6B3E\u7A7F\u6234\u88DD\u7F6E","range.2.h":"\u8072\u9738\u8207\u5587\u53ED","range.2.p":"\u6709 HDMI ARC \u6216\u642D\u914D\u7121\u7DDA\u91CD\u4F4E\u97F3\u7684\u8072\u9738\uFF0C\u4E5F\u6709\u53EF\u5169\u9846\u914D\u5C0D\u6210\u7ACB\u9AD4\u8072\u7684\u5C0F\u578B\u85CD\u7259\u5587\u53ED\u3002","range.2.a":"\u67E5\u770B {n} \u6B3E\u97F3\u97FF","range.3.h":"\u5BB6\u7528\u96FB\u5668","range.3.p":"\u6383\u5730\u6A5F\u5668\u4EBA\u3001HEPA \u6FFE\u7DB2\u7A7A\u6C23\u6E05\u6DE8\u6A5F\u3001\u81EA\u52D5\u611F\u61C9\u5783\u573E\u6876\uFF0C\u4EE5\u53CA\u96D9\u5200\u8ABF\u7406\u6A5F\u3002","range.3.a":"\u67E5\u770B {n} \u6B3E\u5BB6\u96FB","proc.h":"\u5F9E\u7B2C\u4E00\u5C01\u4FE1\uFF0C\u5230\u8CA8\u9032\u60A8\u7684\u5009\u5EAB\u3002","proc.0.h":"\u7522\u54C1\u63A1\u8CFC","proc.0.p":"\u544A\u8A34\u6211\u5011\u60A8\u8981\u4EC0\u9EBC\u3001\u76EE\u6A19\u50F9\u662F\u591A\u5C11\u3002\u6211\u5011\u6709\u4E8C\u5341\u591A\u5E74\u7684\u5DE5\u5EE0\u4EBA\u8108\uFF0C\u5E6B\u60A8\u627E\u5230\u3002","proc.1.h":"OEM \u8207 ODM","proc.1.p":"\u53EF\u5728\u73FE\u6709\u6A5F\u578B\u4E0A\u639B\u60A8\u7684\u54C1\u724C\uFF0C\u4E5F\u53EF\u4F9D\u60A8\u7684\u898F\u683C\u751F\u7522\u3002","proc.2.h":"\u5BA2\u88FD\u5305\u88DD","proc.2.p":"\u7F8E\u7DE8\u5718\u968A\u8CA0\u8CAC\u5F69\u76D2\u3001\u5916\u7BB1\u3001\u8AAA\u660E\u66F8\u8207\u4FDD\u56FA\u5361\u8A2D\u8A08\uFF0C\u4E26\u4F9D\u60A8\u7684\u5E02\u5834\u7FFB\u8B6F\u8AAA\u660E\u66F8\u3002","proc.3.h":"\u751F\u7522\u8FFD\u8E64","proc.3.p":"\u5F9E\u9032\u6599\u6AA2\u9A57\u4E00\u8DEF\u8DDF\u5230\u6210\u54C1\uFF0C\u554F\u984C\u5728\u51FA\u8CA8\u524D\u5C31\u6703\u88AB\u767C\u73FE\u3002","proc.4.h":"\u54C1\u8CEA\u7BA1\u63A7","proc.4.p":"\u53EF\u5B89\u6392 VDE\u3001SGS \u7B49\u8A8D\u8B49\u6A5F\u69CB\u9A57\u8CA8\uFF0C\u6211\u5011\u8207\u9019\u4E9B\u6A5F\u69CB\u5408\u4F5C\u5DF2\u6709\u6578\u5341\u5E74\u3002","proc.5.h":"\u7269\u6D41\u5B89\u6392","proc.5.p":"\u7269\u6D41\u5718\u968A\u5B89\u6392\u904B\u9001\uFF0C\u9014\u4E2D\u6709\u7A81\u767C\u72C0\u6CC1\u4E5F\u7531\u6211\u5011\u8655\u7406\u3002","co.h":"2002 \u5E74\u8D77\uFF0C\u5C08\u6CE8\u505A\u9019\u4EF6\u4E8B\u3002","co.p1":"Jaynics \u6700\u65E9\u662F\u4E00\u5BB6\u5FB7\u570B\u5BA2\u6236\u7684\u63A1\u8CFC\u4E2D\u5FC3\u3002\u4E8C\u5341\u591A\u5E74\u4F86\u5DE5\u4F5C\u6C92\u6709\u8B8A\uFF1A\u627E\u5C0D\u5DE5\u5EE0\u3001\u8AC7\u597D\u50F9\u683C\uFF0C\u4E00\u8DEF\u8DDF\u5230\u51FA\u8CA8\u3002","co.p2":"\u6642\u5340\u3001\u8A9E\u8A00\u548C\u505A\u4E8B\u65B9\u5F0F\u90FD\u4E0D\u540C\u6642\uFF0C\u5411\u4E2D\u570B\u63A1\u8CFC\u4E26\u4E0D\u5BB9\u6613\u3002\u6211\u5011\u548C\u5DE5\u5EE0\u5728\u540C\u4E00\u500B\u6642\u5340\uFF0C\u60A8\u7684\u554F\u984C\u80FD\u5728\u5DE5\u5EE0\u4E0A\u73ED\u6642\u9593\u5C31\u554F\u6E05\u695A\u3002","co.you":"\u60A8\u7684\u6642\u9593","co.we":"\u6211\u5011\u7684\u6642\u9593\uFF08\u65B0\u5317\u5E02\uFF09","cat.h":"\u7522\u54C1\u578B\u9304","cat.search":"\u641C\u5C0B\u5C3A\u5BF8\u3001\u540D\u7A31\u6216\u578B\u865F","cat.all":"\u5168\u90E8","cat.vidaa":"VIDAA \u96FB\u8996","cat.android":"Android \u96FB\u8996","cat.led":"LED \u96FB\u8996","cat.tablet":"\u5E73\u677F","cat.watch":"\u667A\u6167\u624B\u9336","cat.band":"\u904B\u52D5\u624B\u74B0","cat.speaker":"\u97F3\u97FF","cat.home":"\u5BB6\u96FB","cat.tv":"\u6240\u6709\u96FB\u8996","cat.wear":"\u7A7F\u6234\u88DD\u7F6E","cat.count":"{n} \u6B3E\u7522\u54C1","cat.count1":"1 \u6B3E\u7522\u54C1","cat.more":"\u986F\u793A\u5168\u90E8 {n} \u6B3E","cat.add":"\u52A0\u5165\u8A62\u50F9","cat.added":"\u5DF2\u52A0\u5165","cat.none":"\u627E\u4E0D\u5230\u300C{q}\u300D\u3002\u53EF\u4EE5\u8A66\u8A66\u5C3A\u5BF8\uFF0C\u4F8B\u5982 55\uFF0C\u6216\u76F4\u63A5\u8ACB\u6211\u5011\u5E6B\u60A8\u627E\u3002","cat.ask":"\u8ACB\u6211\u5011\u5E6B\u60A8\u627E","cat.open":"\u898F\u683C","q.h":"\u544A\u8A34\u6211\u5011\u60A8\u7684\u9700\u6C42\u3002","q.p":"\u7CFB\u7D71\u6703\u5E6B\u60A8\u5BEB\u597D\u4E00\u5C01\u7D66\u696D\u52D9\u5718\u968A\u7684\u4FE1\uFF0C\u5BC4\u51FA\u524D\u53EF\u4EE5\u518D\u78BA\u8A8D\u3002","q.name":"\u60A8\u7684\u59D3\u540D","q.company":"\u54C1\u724C\u6216\u516C\u53F8","q.mail":"\u96FB\u5B50\u90F5\u4EF6","q.country":"\u570B\u5BB6","q.qty":"\u6578\u91CF","q.qtyph":"\u4F8B\u5982 500 \u53F0","q.items":"\u7522\u54C1","q.noitems":"\u9084\u6C92\u6709\u9078\u64C7\u3002\u53EF\u5F9E\u578B\u9304\u52A0\u5165\uFF0C\u6216\u5728\u4E0B\u65B9\u63CF\u8FF0\u9700\u6C42\u3002","q.remove":"\u79FB\u9664 {x}","q.cust":"\u54EA\u4E9B\u5730\u65B9\u8981\u653E\u60A8\u7684\u54C1\u724C\uFF1F","q.c0":"\u7522\u54C1\u5546\u6A19","q.c1":"\u5305\u88DD","q.c2":"\u8AAA\u660E\u66F8\u8207\u7FFB\u8B6F","q.msg":"\u5176\u4ED6\u9700\u6C42","q.msgph":"\u76EE\u6A19\u50F9\u3001\u8A8D\u8B49\u3001\u4EA4\u671F","q.send":"\u7528\u96FB\u5B50\u90F5\u4EF6\u958B\u555F","q.copy":"\u8907\u88FD\u6587\u5B57","q.sent":"\u90F5\u4EF6\u7A0B\u5F0F\u61C9\u8A72\u5DF2\u7D93\u958B\u555F\u3002\u5982\u679C\u6C92\u6709\uFF0C\u8ACB\u8907\u88FD\u6587\u5B57\u4E26\u5BC4\u5230 sales@jaynics.com\u3002","q.copied":"\u5DF2\u8907\u88FD\uFF0C\u8ACB\u8CBC\u5230\u90F5\u4EF6\u4E26\u5BC4\u5230 sales@jaynics.com\u3002","q.nocopy":"\u6B64\u700F\u89BD\u5668\u7121\u6CD5\u8907\u88FD\uFF0C\u8ACB\u76F4\u63A5\u4F86\u4FE1 sales@jaynics.com\u3002","q.err":"\u8ACB\u586B\u5BEB\u59D3\u540D\u8207\u96FB\u5B50\u90F5\u4EF6\uFF0C\u6211\u5011\u624D\u80FD\u56DE\u8986\u60A8\u3002","ft.phone":"\u96FB\u8A71","ft.mail":"\u96FB\u5B50\u90F5\u4EF6","ft.addr":"\u5730\u5740","ft.terms":"\u4F7F\u7528\u689D\u6B3E","ft.disc":"\u514D\u8CAC\u8072\u660E","spec.note":"\u8A73\u7D30\u898F\u683C\u4EE5\u82F1\u6587\u63D0\u4F9B\u3002"},de:{title:"Jaynics: Elektronik unter Ihrer Marke",desc:"Jaynics liefert Fernseher, Tablets, Wearables, Audio und Haushaltsger\xE4te unter Ihrer Marke. OEM und ODM aus Taiwan seit 2002.",skip:"Zu den Produkten springen",menu:"Men\xFC",close:"Schlie\xDFen","nav.parts":"Fernseher","nav.range":"Sortiment","nav.process":"Ablauf","nav.company":"Unternehmen","nav.catalogue":"Katalog","nav.quote":"Angebot anfragen","hero.h":"Mit Ihrem Namen drauf.","hero.p":"Wir lassen Fernseher, Tablets, Wearables, Audio und Haushaltsger\xE4te f\xFCr andere Marken fertigen. Geben Sie Ihre ein und sehen Sie, wie es aussieht.","hero.label":"Ihr Markenname","hero.ph":"Ihre Marke","hero.browse":"{n} Produkte ansehen","hero.hint":"Scrollen, um den Fernseher zu zerlegen","parts.h":"Jedes Teil ist Ihre Wahl.","parts.p":"Ihr Name steht drauf. Also entscheiden Sie, was drinsteckt.","parts.0.h":"Panel","parts.0.p":"14 Gr\xF6\xDFen von 18,5 bis 82 Zoll, in HD, Full HD oder 4K UHD.","parts.1.h":"Hintergrundbeleuchtung","parts.1.p":"LED bei allen Modellen, ausgelegt auf 30.000 Stunden.","parts.2.h":"System","parts.2.p":"Android TV, VIDAA mit Netflix und YouTube oder ein einfacher Fernseher ohne Smart-System.","parts.3.h":"Tuner und Anschl\xFCsse","parts.3.p":"DVB-T2, C und S2 mit CI+-Schacht, dazu HDMI und USB. Einige Modelle mit DVD-Player oder 12-V-Betrieb.","parts.4.h":"Ton","parts.4.p":"Zwei Breitbandlautsprecher mit bis zu je 8 W.","parts.5.h":"Rahmen und Logo","parts.5.p":"Hier sitzt Ihr Logo. Das Bildschirmmen\xFC gibt es in sieben Sprachen.","sizes.h":"Vierzehn Gr\xF6\xDFen von einem Lieferanten.","sizes.p":"{n} Fernseher als Ausgangspunkt. 4K UHD gibt es ab 43 Zoll.","sizes.a":"Alle {n} Fernseher ansehen","sizes.as":"Erh\xE4ltlich als","range.0.h":"Tablets","range.0.p":"Android-Tablets mit 7 und 10,1 Zoll und WLAN, teils mit 3G- oder 4G-SIM-Schacht.","range.0.a":"{n} Tablets ansehen","range.1.h":"Uhren und Tracker","range.1.p":"Puls, Schlaf und Schritte, dazu Anrufe und Nachrichten direkt am Handgelenk.","range.1.a":"{n} Wearables ansehen","range.2.h":"Soundbars und Lautsprecher","range.2.p":"Soundbars mit HDMI ARC oder kabellosem Subwoofer und kleine Bluetooth-Lautsprecher, die sich zum Stereopaar koppeln lassen.","range.2.a":"{n} Audioprodukte ansehen","range.3.h":"Haushaltsger\xE4te","range.3.p":"Saugroboter, Luftreiniger mit HEPA-Filter, Abfalleimer mit Sensor und ein Mixer mit Doppelklinge.","range.3.a":"{n} Ger\xE4te ansehen","proc.h":"Von der ersten Nachricht bis in Ihr Lager.","proc.0.h":"Beschaffung","proc.0.p":"Sagen Sie uns, was Sie brauchen und welchen Preis Sie erreichen m\xFCssen. Wir finden es, mit \xFCber 20 Jahren Fabrikkontakten.","proc.1.h":"OEM und ODM","proc.1.p":"Ihre Marke auf einem unserer Modelle oder ein Produkt nach Ihrer Spezifikation.","proc.2.h":"Ihre Verpackung","proc.2.p":"Unser Grafikteam gestaltet Geschenkbox, Karton, Anleitung und Garantiekarte und l\xE4sst die Anleitung f\xFCr Ihren Markt \xFCbersetzen.","proc.3.h":"Produktionsverfolgung","proc.3.p":"Wir begleiten Ihren Auftrag von der Wareneingangspr\xFCfung bis zum fertigen Produkt. So fallen Probleme vor dem Versand auf.","proc.4.h":"Qualit\xE4tskontrolle","proc.4.p":"Auf Wunsch organisieren wir Pr\xFCfungen durch akkreditierte Stellen wie VDE und SGS, mit denen wir seit Jahrzehnten arbeiten.","proc.5.h":"Versand","proc.5.p":"Unser Logistikteam organisiert die Lieferung und k\xFCmmert sich, wenn unterwegs etwas dazwischenkommt.","co.h":"Seit 2002 im Gesch\xE4ft.","co.p1":"Jaynics begann als Einkaufsb\xFCro f\xFCr einen deutschen Kunden. Die Aufgabe ist geblieben: die richtige Fabrik finden, den Preis verhandeln und den Auftrag bis zum Versand begleiten.","co.p2":"Einkaufen in China wird schwierig, wenn Zeitzone, Sprache und Arbeitsweise anders sind. Wir arbeiten in derselben Zeitzone wie die Fabriken und kl\xE4ren Ihre Fragen, solange dort jemand da ist.","co.you":"Ihre Uhrzeit","co.we":"Unsere Uhrzeit in Neu-Taipeh","cat.h":"Der Katalog","cat.search":"Gr\xF6\xDFe, Name oder Modell suchen","cat.all":"Alle","cat.vidaa":"VIDAA-TV","cat.android":"Android-TV","cat.led":"LED-TV","cat.tablet":"Tablets","cat.watch":"Smartwatches","cat.band":"Fitnesstracker","cat.speaker":"Audio","cat.home":"Haushalt","cat.tv":"Alle Fernseher","cat.wear":"Wearables","cat.count":"{n} Produkte","cat.count1":"1 Produkt","cat.more":"Alle {n} anzeigen","cat.add":"Zur Anfrage","cat.added":"Hinzugef\xFCgt","cat.none":"Keine Treffer f\xFCr \u201E{q}\u201C. Versuchen Sie eine Gr\xF6\xDFe wie 55 oder lassen Sie uns danach suchen.","cat.ask":"Suche beauftragen","cat.open":"Technische Daten","q.h":"Sagen Sie uns, was Sie brauchen.","q.p":"Hier entsteht eine E-Mail an unser Verkaufsteam. Sie k\xF6nnen sie vor dem Senden pr\xFCfen.","q.name":"Ihr Name","q.company":"Marke oder Firma","q.mail":"E-Mail","q.country":"Land","q.qty":"Menge","q.qtyph":"z. B. 500 St\xFCck","q.items":"Produkte","q.noitems":"Noch keine. F\xFCgen Sie welche aus dem Katalog hinzu oder beschreiben Sie unten Ihren Bedarf.","q.remove":"{x} entfernen","q.cust":"Was soll Ihre Marke tragen?","q.c0":"Logo am Produkt","q.c1":"Verpackung","q.c2":"Anleitung und \xDCbersetzung","q.msg":"Weitere Angaben","q.msgph":"Zielpreis, Zertifikate, Liefertermin","q.send":"Als E-Mail \xF6ffnen","q.copy":"Text kopieren","q.sent":"Ihr E-Mail-Programm sollte jetzt ge\xF6ffnet sein. Falls nicht, kopieren Sie den Text und senden Sie ihn an sales@jaynics.com.","q.copied":"Kopiert. F\xFCgen Sie den Text in eine E-Mail an sales@jaynics.com ein.","q.nocopy":"Kopieren ist in diesem Browser gesperrt. Bitte schreiben Sie an sales@jaynics.com.","q.err":"Bitte geben Sie Ihren Namen und eine E-Mail-Adresse an, damit wir antworten k\xF6nnen.","ft.phone":"Telefon","ft.mail":"E-Mail","ft.addr":"Adresse","ft.terms":"Nutzungsbedingungen","ft.disc":"Haftungsausschluss","spec.note":"Technische Daten auf Englisch."}},Wd={Features:["\u7522\u54C1\u7279\u8272","Merkmale"],Specifications:["\u898F\u683C","Technische Daten"],Specification:["\u898F\u683C","Technische Daten"],"Features & specification":["\u7279\u8272\u8207\u898F\u683C","Merkmale und Daten"],Accessories:["\u914D\u4EF6","Zubeh\xF6r"],Display:["\u986F\u793A","Display"],"Atv system":["\u985E\u6BD4\u96FB\u8996","Analog-TV"],"Dtv system":["\u6578\u4F4D\u96FB\u8996","Digital-TV"],"Video input":["\u5F71\u50CF\u8F38\u5165","Videoeingang"],"Audio output":["\u97F3\u8A0A\u8F38\u51FA","Audioausgang"],"Smart tv":["\u667A\u6167\u96FB\u8996","Smart-TV"],Others:["\u5176\u4ED6","Sonstiges"],"Supported discs":["\u652F\u63F4\u5149\u789F","Unterst\xFCtzte Discs"],"The air is cleaned in four steps:":["\u56DB\u6B65\u9A5F\u6DE8\u5316\u7A7A\u6C23","So wird die Luft gereinigt"],Resolution:["\u89E3\u6790\u5EA6","Aufl\xF6sung"],"Contrast Ratio":["\u5C0D\u6BD4\u5EA6","Kontrast"],Luminance:["\u4EAE\u5EA6","Helligkeit"],"View Angle":["\u53EF\u8996\u89D2\u5EA6","Blickwinkel"],"Response Time":["\u53CD\u61C9\u6642\u9593","Reaktionszeit"],"Life Time":["\u58FD\u547D","Lebensdauer"],"Video System":["\u5F71\u50CF\u7CFB\u7D71","Videosystem"],"Sound System":["\u97F3\u8A0A\u7CFB\u7D71","Tonsystem"],"Basic Function":["\u57FA\u672C\u529F\u80FD","Grundfunktionen"],"AV Color System":["AV \u5F69\u8272\u7CFB\u7D71","AV-Farbsystem"],"HD-Input Format":["HD \u8F38\u5165\u683C\u5F0F","HD-Eingangsformate"],"Output Power":["\u8F38\u51FA\u529F\u7387","Ausgangsleistung"],"Speaker Unit":["\u5587\u53ED\u55AE\u9AD4","Lautsprecher"],Processor:["\u8655\u7406\u5668","Prozessor"],CPU:["\u8655\u7406\u5668","Prozessor"],RAM:["\u8A18\u61B6\u9AD4","Arbeitsspeicher"],"NAND Flash":["\u5132\u5B58\u7A7A\u9593","Speicher"],"Internal Memory":["\u5132\u5B58\u7A7A\u9593","Speicher"],"Internet Connection":["\u7DB2\u8DEF\u9023\u7DDA","Internetverbindung"],Connector:["\u9023\u63A5\u57E0","Anschl\xFCsse"],"OSD Languages":["\u9078\u55AE\u8A9E\u8A00","Men\xFCsprachen"],"Power Source":["\u96FB\u6E90","Stromversorgung"],"Power Supply":["\u96FB\u6E90","Stromversorgung"],"Power Saving":["\u5F85\u6A5F\u8017\u96FB","Standby-Verbrauch"],Dimension:["\u5C3A\u5BF8","Abmessungen"],Dimensions:["\u5C3A\u5BF8","Abmessungen"],"Dimension (mm)":["\u5C3A\u5BF8 (mm)","Abmessungen (mm)"],Weight:["\u91CD\u91CF","Gewicht"],Material:["\u6750\u8CEA","Material"],Battery:["\u96FB\u6C60","Akku"],Charging:["\u5145\u96FB\u65B9\u5F0F","Laden"],Waterproof:["\u9632\u6C34\u7B49\u7D1A","Schutzart"],"Operating System":["\u4F5C\u696D\u7CFB\u7D71","Betriebssystem"],"Display Size":["\u87A2\u5E55\u5C3A\u5BF8","Displaygr\xF6\xDFe"],"Display Type":["\u87A2\u5E55\u985E\u578B","Displaytyp"],"Display Resolution":["\u87A2\u5E55\u89E3\u6790\u5EA6","Displayaufl\xF6sung"],Camera:["\u76F8\u6A5F","Kamera"],Connectivity:["\u9023\u7DDA","Konnektivit\xE4t"],Adaptor:["\u8B8A\u58D3\u5668","Netzteil"],Connection:["\u9023\u63A5\u65B9\u5F0F","Anschluss"],"Free APP":["\u642D\u914D App","Kostenlose App"],"Heart rate chip":["\u5FC3\u7387\u6676\u7247","Pulssensor"],"Frequency Range":["\u983B\u7387\u7BC4\u570D","Frequenzbereich"],"Frequency Response":["\u983B\u7387\u97FF\u61C9","Frequenzgang"],"Signal to Noise Ratio":["\u8A0A\u566A\u6BD4","Signal-Rausch-Abstand"],"External Expansion":["\u64F4\u5145","Erweiterung"],"Built-in microphone":["\u5167\u5EFA\u9EA5\u514B\u98A8","Mikrofon"],"Built-in speaker":["\u5167\u5EFA\u5587\u53ED","Lautsprecher"],Output:["\u8F38\u51FA","Ausgang"],Housing:["\u5916\u6BBC","Geh\xE4use"]},gu=(i,e)=>e==="en"||!Wd[i]?i.replace("Atv","ATV").replace("Dtv","DTV").replace("Smart tv","Smart TV"):Wd[i][e==="zh"?0:1];var os=[{id:108,name:'82" VIDAA 4K UHD TV',desc:"81.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / VIDAA, built-in Netflix, Disney+, YouTube, Prime Video, etc.",cat:"vidaa",size:82,n:1,secs:[["Display",[["Display","207 cm / 82-Inch (81.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL"]]],["Dtv system",[["Video System","MPEG-2, MPEG-4, H.265.Main@L5.1-4096*2160@75fps"],["Sound System","MPEG-1 layer 1/2,MPEG-2 layer 2/AC3/EAC3"],["Basic Function","EPG, Subtitle, LCN, TELETEXT"]]],["Video input",[["AV Color System","PAL, NTSC"],["HD-Input Format","480i, 480p, 720p, 1080i, 1080p, 2160P"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9602, ARM CA53*4-core"],["RAM","1.5 GB"],["NAND Flash","4 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n/ac, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Optical, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1833 (W) x 379 (D) x 1124 (H) (with Stand), 1833 (W) x 77 (D) x 1064 (H) (without Stand)"],["Weight","Approx. 41.1 kg (with Stand), Approx. 39.9 kg (without Stand)"]]]]},{id:107,name:'75" VIDAA 4K UHD TV',desc:"74.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / VIDAA, built-in Netflix, Disney+, YouTube, Prime Video, etc.",cat:"vidaa",size:75,n:3,secs:[["Display",[["Display","189 cm / 75-Inch (74.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL"]]],["Dtv system",[["Video System","MPEG-2, MPEG-4, H.265.Main@L5.1-4096*2160@75fps"],["Sound System","MPEG-1 layer 1/2,MPEG-2 layer 2/AC3/EAC3"],["Basic Function","EPG, Subtitle, LCN, TELETEXT"]]],["Video input",[["AV Color System","PAL, NTSC"],["HD-Input Format","480i, 480p, 720p, 1080i, 1080p, 2160P"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9602, ARM CA53*4-core"],["RAM","1.5 GB"],["NAND Flash","4 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n/ac, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Optical, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1684 (W) x 289 (D) x 1028 (H) (with Stand), 1684 (W) x 85 (D) x 965 (H) (without Stand)"],["Weight","Approx. 31.4 kg (with Stand), Approx. 30.8 kg (without Stand)"]]]]},{id:106,name:'70" VIDAA 4K UHD TV',desc:"69.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / VIDAA, built-in Netflix, Disney+, YouTube, Prime Video, etc.",cat:"vidaa",size:70,n:2,secs:[["Display",[["Display","178 cm / 70-Inch (69.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL"]]],["Dtv system",[["Video System","MPEG-2, MPEG-4, H.265.Main@L5.1-4096*2160@75fps"],["Sound System","MPEG-1 layer 1/2,MPEG-2 layer 2/AC3/EAC3"],["Basic Function","EPG, Subtitle, LCN, TELETEXT"]]],["Video input",[["AV Color System","PAL, NTSC"],["HD-Input Format","480i, 480p, 720p, 1080i, 1080p, 2160P"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9602, ARM CA53*4-core"],["RAM","1.5 GB"],["NAND Flash","4 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n/ac, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Optical, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1581 (W) x 254 (D) x 944 (H) (with Stand), 1581 (W) x 82 (D) x 882 (H) (without Stand)"],["Weight","Approx. 21.2 kg (with Stand), Approx. 21.0 kg (without Stand)"]]]]},{id:82,name:'65" VIDAA 4K UHD TV',desc:"64.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / VIDAA, built-in Netflix, Disney+, YouTube, Prime Video, etc.",cat:"vidaa",size:65,n:4,secs:[["Display",[["Display","164 cm / 65-Inch (64.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL"]]],["Dtv system",[["Video System","MPEG-2, MPEG-4, H.265.Main@L5.1-4096*2160@75fps"],["Sound System","MPEG-1 layer 1/2,MPEG-2 layer 2/AC3/EAC3"],["Basic Function","EPG, Subtitle, LCN, TELETEXT"]]],["Video input",[["AV Color System","PAL, NTSC"],["HD-Input Format","480i, 480p, 720p, 1080i, 1080p, 2160P"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9602, ARM CA53*4-core"],["RAM","1.5 GB"],["NAND Flash","4 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n/ac, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Optical, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1461 (W) x 254 (D) x 905 (H) (with Stand), 1461 (W) x 81 (D) x 843 (H) (without Stand)"],["Weight","Approx. 16.8 kg (with Stand), Approx. 16.6 kg (without Stand)"]]]]},{id:81,name:'55" VIDAA 4K UHD TV',desc:"54.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / VIDAA, built-in Netflix, Disney+, YouTube, Prime Video, etc.",cat:"vidaa",size:55,n:4,secs:[["Display",[["Display","139 cm / 55-Inch (54.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL"]]],["Dtv system",[["Video System","MPEG-2, MPEG-4, H.265.Main@L5.1-4096*2160@75fps"],["Sound System","MPEG-1 layer 1/2,MPEG-2 layer 2/AC3/EAC3"],["Basic Function","EPG, Subtitle, LCN, TELETEXT"]]],["Video input",[["AV Color System","PAL, NTSC"],["HD-Input Format","480i, 480p, 720p, 1080i, 1080p, 2160P"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9602, ARM CA53*4-core"],["RAM","1.5 GB"],["NAND Flash","4 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n/ac, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Optical, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1244 (W) x 243 (D) x 781 (H) (with Stand), 1244 (W) x 79 (D) x 723 (H) (without Stand)"],["Weight","Approx. 11.5 kg (with Stand), Approx. 11.4 kg (without Stand)"]]]]},{id:80,name:'50" VIDAA 4K UHD TV',desc:"49.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / VIDAA, built-in Netflix, Disney+, YouTube, Prime Video, etc.",cat:"vidaa",size:50,n:4,secs:[["Display",[["Display","126 cm / 50-Inch (49.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL"]]],["Dtv system",[["Video System","MPEG-2, MPEG-4, H.265.Main@L5.1-4096*2160@75fps"],["Sound System","MPEG-1 layer 1/2,MPEG-2 layer 2/AC3/EAC3"],["Basic Function","EPG, Subtitle, LCN, TELETEXT"]]],["Video input",[["AV Color System","PAL, NTSC"],["HD-Input Format","480i, 480p, 720p, 1080i, 1080p, 2160P"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9602, ARM CA53*4-core"],["RAM","1.5 GB"],["NAND Flash","4 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n/ac, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Optical, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1130 (W) x 243 (D) x 718 (H) (with Stand), 1130 (W) x 79 (D) x 659 (H) (without Stand)"],["Weight","Approx. 8.8 kg (with Stand), Approx. 8.7 kg (without Stand)"]]]]},{id:140,name:'43" VIDAA 4K UHD TV',desc:"42.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / VIDAA, built-in Netflix, Disney+, YouTube, Prime Video, etc.",cat:"vidaa",size:43,n:4,secs:[["Display",[["Display","108 cm / 43-Inch (42.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL"]]],["Dtv system",[["Video System","MPEG-2, MPEG-4, H.265.Main@L5.1-4096*2160@75fps"],["Sound System","MPEG-1 layer 1/2,MPEG-2 layer 2/AC3/EAC3"],["Basic Function","EPG, Subtitle, LCN, TELETEXT"]]],["Video input",[["AV Color System","PAL, NTSC"],["HD-Input Format","480i, 480p, 720p, 1080i, 1080p, 2160P"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9602, ARM CA53*4-core"],["RAM","1.5 GB"],["NAND Flash","4 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n/ac, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Optical, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","973 (W) x 207 (D) x 616 (H) (with Stand), 973 (W) x 83 (D) x 566 (H) (without Stand)"],["Weight","Approx. 6.80 kg (with Stand), Approx. 6.75 kg (without Stand)"]]]]},{id:78,name:'40" VIDAA FHD TV',desc:"39.5-inch / 1920x1080 / HDMI / CI+ / DVB-T2, C, S2 / VIDAA, built-in Netflix, Disney+, YouTube, Prime Video, etc.",cat:"vidaa",size:40,n:4,secs:[["Display",[["Display","100 cm / 40-Inch (39.5\u201D) TFT panel with LED backlight"],["Resolution","1920 x 1080 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30.000 Hours"]]],["Atv system",[["Video System","PAL"]]],["Dtv system",[["Video System","MPEG-2, MPEG-4, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2/AC3/EAC3"],["Basic Function","EPG, Subtitle, LCN, TELETEXT"]]],["Video input",[["AV Color System","PAL, NTSC"],["HD-Input Format","480i, 480p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9602, ARM CA53*4-Core"],["RAM","1 GB"],["NAND Flash","4 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Optical, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","907 (W) x 207 (D) x 568 (H) (with Stand), 907 (W) x 81 (D) x 519 (H) (without Stand)"],["Weight","Approx. 5.5 kg (with Stand), Approx. 5.4 kg (without Stand)"]]]]},{id:77,name:'32" VIDAA HD TV',desc:"31.5-inch / 1366x768 / HDMI / CI+ / DVB-T2, C, S2 / VIDAA, built-in Netflix, Disney+, YouTube, Prime Video, etc.",cat:"vidaa",size:32,n:4,secs:[["Display",[["Display","80 cm / 32-Inch (31.5\u201D) TFT panel with LED backlight"],["Resolution","1366 x 768 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30.000 Hours"]]],["Atv system",[["Video System","PAL"]]],["Dtv system",[["Video System","MPEG-2, MPEG-4, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2/AC3/EAC3"],["Basic Function","EPG, Subtitle, LCN, TELETEXT"]]],["Video input",[["AV Color System","PAL, NTSC"],["HD-Input Format","480i, 480p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9602, ARM CA53*4-Core"],["RAM","1 GB"],["NAND Flash","4 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Optical, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","732 (W) x 191 (D) x 481 (H) (with Stand), 732 (W) x 70 (D) x 434 (H) (without Stand)"],["Weight","Approx. 3.8 kg (with Stand), Approx. 3.7 kg (without Stand)"]]]]},{id:76,name:'82" Android 4K UHD TV',desc:"81.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / Android",cat:"android",size:82,n:3,secs:[["Display",[["Display","207 cm / 82-Inch (81.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p, 2160p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9632, A53*4-core"],["RAM","1.5 GB"],["NAND Flash","8 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1833 (W) x 379 (D) x 1124 (H) (with Stand), 1833 (W) x 77 (D) x 1064 (H) (without Stand)"],["Weight","Approx. 41.1 kg (with Stand), Approx. 39.9 kg (without Stand)"]]]]},{id:75,name:'75" Android 4K UHD TV',desc:"74.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / Android",cat:"android",size:75,n:4,secs:[["Display",[["Display","189 cm / 75-Inch (74.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p, 2160p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (12W/8\u03A9)"]]],["Smart tv",[["Processor","9632, A53*4-core"],["RAM","1.5 GB"],["NAND Flash","8 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1684 (W) x 289 (D) x 1028 (H) (with Stand), 1684 (W) x 85 (D) x 965 (H) (without Stand)"],["Weight","Approx. 31.4 kg (with Stand), Approx. 30.8 kg (without Stand)"]]]]},{id:74,name:'70" Android 4K UHD TV',desc:"69.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / Android",cat:"android",size:70,n:4,secs:[["Display",[["Display","178 cm / 70-Inch (69.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p, 2160p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9632, A53*4-core"],["RAM","1.5 GB"],["NAND Flash","8 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1581 (W) x 254 (D) x 944 (H) (with Stand), 1581 (W) x 82 (D) x 882 (H) (without Stand)"],["Weight","Approx. 21.2 kg (with Stand), Approx. 21.0 kg (without Stand)"]]]]},{id:73,name:'65" Android 4K UHD TV',desc:"64.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / Android",cat:"android",size:65,n:3,secs:[["Display",[["Display","164 cm / 65-Inch (64.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p, 2160p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9632, A53*4-core"],["RAM","1.5 GB"],["NAND Flash","8 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1461 (W) x 254 (D) x 905 (H) (with Stand), 1461 (W) x 81 (D) x 843 (H) (without Stand)"],["Weight","Approx. 17.3 kg (with Stand), Approx. 17.1 kg (without Stand)"]]]]},{id:72,name:'58" Android 4K UHD TV',desc:"57.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / Android",cat:"android",size:58,n:3,secs:[["Display",[["Display","147 cm / 58-Inch (57.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p, 2160p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9632, A53*4-core"],["RAM","1.5 GB"],["NAND Flash","8 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1299 (W) x 243 (D) x 822 (H) (with Stand), 1299 (W) x 79 (D) x 759 (H) (without Stand)"],["Weight","Approx. 13.6 kg (with Stand), Approx. 13.5 kg (without Stand)"]]]]},{id:71,name:'55" Android 4K UHD TV',desc:"54.6-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / Android",cat:"android",size:55,n:3,secs:[["Display",[["Display","139 cm / 55-Inch (54.6\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p, 2160p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9632, A53*4-core"],["RAM","1.5 GB"],["NAND Flash","8 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1244 (W) x 243 (D) x 782 (H) (with Stand), 1244 (W) x 79 (D) x 722 (H) (without Stand)"],["Weight","Approx. 11.1 kg (with Stand), Approx. 11.0 kg (without Stand)"]]]]},{id:70,name:'50" Android 4K UHD TV',desc:"49.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / Android",cat:"android",size:50,n:4,secs:[["Display",[["Display","126 cm / 50-Inch (49.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p, 2160p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9632, A53*4-core"],["RAM","1.5 GB"],["NAND Flash","8 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1130 (W) x 243 (D) x 718 (H) (with Stand), 1130 (W) x 79 (D) x 659 (H) (without Stand)"],["Weight","Approx. 9.5 kg (with Stand), Approx. 9.4 kg (without Stand)"]]]]},{id:69,name:'43" Android 4K UHD TV',desc:"42.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / Android",cat:"android",size:43,n:4,secs:[["Display",[["Display","108 cm / 43-Inch (42.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p, 2160p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9632, A53*4-core"],["RAM","1.5 GB"],["NAND Flash","8 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","973 (W) x 207 (D) x 616 (H) (with Stand), 973 (W) x 83 (D) x 566 (H) (without Stand)"],["Weight","Approx. 6.9 kg (with Stand), Approx. 6.8 kg (without Stand)"]]]]},{id:68,name:'40" Android FHD TV',desc:"39.5-inch / 1920x1080 / HDMI / CI+ / DVB-T2, C, S2 / Android",cat:"android",size:40,n:4,secs:[["Display",[["Display","100 cm / 40-Inch (39.5\u201D) TFT panel with LED backlight"],["Resolution","1920 x 1080 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","6681, A53*4-core"],["RAM","1 GB"],["NAND Flash","8 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, PC-RGB (VGA), A/V, LAN (RJ45), Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","907 (W) x 207 (D) x 568 (H) (with Stand), 907 (W) x 81 (D) x 519 (H) (without Stand)"],["Weight","Approx. 5.8 kg (with Stand), Approx. 5.7 kg (without Stand)"]]]]},{id:67,name:'32" Android HD TV',desc:"31.5-inch / 1366x768 / HDMI / CI+ / DVB-T2, C, S2 / Android",cat:"android",size:32,n:4,secs:[["Display",[["Display","80 cm / 32-Inch (31.5\u201D) TFT panel with LED backlight"],["Resolution","1366 x 768 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","6681, A53*4-core"],["RAM","1 GB"],["NAND Flash","8 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, PC-RGB (VGA), A/V, LAN (RJ45), Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","732 (W) x 191 (D) x 481 (H) (with Stand), 732 (W) x 70 (D) x 434 (H) (without Stand)"],["Weight","Approx. 3.8 kg (with Stand), Approx. 3.7 kg (without Stand)"]]]]},{id:65,name:'24" Android HD TV',desc:"23.6-inch / 1366x768 / HDMI / CI+ / DVB-T2, C, S2 / Android",cat:"android",size:24,n:4,secs:[["Display",[["Display","60 cm / 24-Inch (23.6\u201D) TFT panel with LED backlight"],["Resolution","1366 x 768 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","3W x 2 @ 4\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (5W/4\u03A9)"]]],["Smart tv",[["Processor","6681, A53*4-core"],["RAM","1 GB"],["NAND Flash","8 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 2, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","557 (W) x 165 (D) x 369 (H) (with Stand), 557 (W) x 80 (D) x 333 (H) (without Stand)"],["Weight","Approx. 2.4 kg (with Stand), Approx. 2.3 kg (without Stand)"]]]]},{id:66,name:'24" Android FHD TV',desc:"23.8-inch / 1920x1080 / HDMI / CI+ / DVB-T2, C, S2 / Android",cat:"android",size:24,n:4,secs:[["Display",[["Display","61cm / 24-Inch (23.8\u201D) TFT panel with LED backlight"],["Resolution","1920 x 1080 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","3W x 2 @ 4\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (5W/4\u03A9)"]]],["Smart tv",[["Processor","6681, A53*4-core"],["RAM","1 GB"],["NAND Flash","8 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 2, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","557 (W) x 165 (D) x 367(H) (with Stand), 557 (W) x 79 (D) x 334 (H) (without Stand)"],["Weight","Approx. 2.4 kg (with Stand), Approx. 2.3 kg (without Stand)"]]]]},{id:136,name:'82" 4K UHD LED TV',desc:"81.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2",cat:"led",size:82,n:1,secs:[["Display",[["Display","207 cm / 82-Inch (81.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p, 2160p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, SCART, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1833 (W) x 379 (D) x 1124 (H) (with Stand), 1833 (W) x 77 (D) x 1064 (H) (without Stand)"],["Weight","Approx. 41.1 kg (with Stand), Approx. 39.9 kg (without Stand)"]]]]},{id:135,name:'75" 4K UHD LED TV',desc:"74.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2",cat:"led",size:75,n:2,secs:[["Display",[["Display","189 cm / 75-Inch (74.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p, 2160p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, SCART, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1684 (W) x 289 (D) x 1028 (H) (with Stand), 1684 (W) x 85 (D) x 965 (H) (without Stand)"],["Weight","Approx. 31.4 kg (with Stand), Approx. 30.8 kg (without Stand)"]]]]},{id:134,name:'70" 4K UHD LED TV',desc:"69.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2",cat:"led",size:70,n:2,secs:[["Display",[["Display","178 cm / 70-Inch (69.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p, 2160p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, SCART, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1581 (W) x 254 (D) x 944 (H) (with Stand), 1581 (W) x 82 (D) x 882 (H) (without Stand)"],["Weight","Approx. 21.2 kg (with Stand), Approx. 21.0 kg (without Stand)"]]]]},{id:137,name:'65" 4K UHD LED TV',desc:"64.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2",cat:"led",size:65,n:2,secs:[["Display",[["Display","164 cm / 65-Inch (64.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p, 2160p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, SCART, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1461 (W) x 254 (D) x 905 (H) (with Stand), 1461 (W) x 81 (D) x 843 (H) (without Stand)"],["Weight","Approx. 17.3 kg (with Stand), Approx. 17.1 kg (without Stand)"]]]]},{id:113,name:'55" 4K UHD LED TV',desc:"54.6-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2",cat:"led",size:55,n:2,secs:[["Display",[["Display","139 cm / 55-Inch (54.6\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p, 2160p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, SCART, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1244 (W) x 243 (D) x 782 (H) (with Stand), 1244 (W) x 79 (D) x 722 (H) (without Stand)"],["Weight","Approx. 11.1 kg (with Stand), Approx. 11.0 kg (without Stand)"]]]]},{id:114,name:'50" 4K UHD LED TV',desc:"49.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2",cat:"led",size:50,n:4,secs:[["Display",[["Display","126 cm / 50-Inch (49.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p, 2160p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, SCART, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1130 (W) x 243 (D) x 718 (H) (with Stand), 1130 (W) x 79 (D) x 659 (H) (without Stand)"],["Weight","Approx. 9.50 kg (with Stand), Approx. 9.40 kg (without Stand)"]]]]},{id:116,name:'43" FHD LED TV',desc:"42.5-inch / 1920x1080 / HDMI / CI+ / DVB-T2, C, S2",cat:"led",size:43,n:1,secs:[["Display",[["Display","108 cm / 43-Inch (42.5\u201D) TFT panel with LED backlight"],["Resolution","1920 x 1080 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, SCART, YPbPr, RF (TV), RF (Satellite TV), CI+, PC-RGB (VGA), PC Audio, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","973 (W) x 207 (D) x 616 (H) (with Stand), 973 (W) x 83 (D) x 566 (H) (without Stand)"],["Weight","Approx. 6.80 kg (with Stand), Approx. 6.75 kg (without Stand)"]]]]},{id:117,name:'40" FHD LED TV + DVD',desc:"39.5-inch / 1920x1080 / HDMI / CI+ / DVB-T2, C, S2 / DVD",cat:"led",size:40,n:5,secs:[["Display",[["Display","100 cm / 40-Inch (39.5\u201D) TFT panel with LED backlight"],["Resolution","1920 x 1080 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Supported discs",[["(12 cm)","DVD / CD / CD-R / CD-RW / DVD-R / DVD+R / DVD-RW / DVD+RW / VCD, / SVCD"]]],["Others",[["Connector","HD-Input x 2, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, PC-RGB (VGA), PC Audio, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","911 (W) x 205 (D) x 567 (H) (with Stand), 911 (W) x 95 (D) x 522 (H) (without Stand)"],["Weight","Approx. 6.90 kg (with Stand), Approx. 6.80 kg (without Stand)"]]]]},{id:118,name:'40" FHD LED TV',desc:"39.5-inch / 1920x1080 / HDMI / CI+ / DVB-T2, C, S2",cat:"led",size:40,n:4,secs:[["Display",[["Display","100 cm / 40-Inch (39.5\u201D) TFT panel with LED backlight"],["Resolution","1920 x 1080 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Others",[["Connector","HD-Input x 2, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, PC-RGB (VGA), PC Audio, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","907 (W) x 207 (D) x 568 (H) (with Stand), 907 (W) x 81 (D) x 519 (H) (without Stand)"],["Weight","Approx. 5.80 kg (with Stand), Approx. 5.70 kg (without Stand)"]]]]},{id:119,name:'32" HD LED TV + DVD',desc:"31.5-inch / 1366x768 / HDMI / CI+ / DVB-T2, C, S2 / DVD",cat:"led",size:32,n:5,secs:[["Display",[["Display","80 cm / 32-Inch (31.5\u201D) TFT panel with LED backlight"],["Resolution","1366 x 768 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Supported discs",[["(12 cm)","DVD / CD / CD-R / CD-RW / DVD-R / DVD+R / DVD-RW / DVD+RW / VCD, / SVCD"]]],["Others",["HD-Input x 3, USB x 2, SCART, YPbPr, RF (TV),",["Connector","RF (Satellite TV), CI+, PC-RGB (VGA), PC Audio, A/V, Coaxial, Earphone, German, English, French, Italian, Spanish,"],["OSD Languages","Portuguese, Dutch, AC 100-240V, 50/60Hz"],["Power Source","< 0.5 W (in standby)"],["Power Saving","732 (W) x 191 (D) x 481 (H) (with Stand)"],["Dimension (mm)","732 (W) x 70 (D) x 434 (H) (without Stand), Approx. 4.20 kg (with Stand)"],["Weight","Approx. 4.10 kg (without Stand)"]]]]},{id:120,name:'32" HD LED TV',desc:"31.5-inch / 1366x768 / HDMI / CI+ / DVB-T2, C, S2",cat:"led",size:32,n:4,secs:[["Display",[["Display","80 cm / 32-Inch (31.5\u201D) TFT panel with LED backlight"],["Resolution","1366 x 768 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Others",[["Connector","HD-Input x 2, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, PC-RGB (VGA), PC Audio, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","732 (W) x 191 (D) x 481 (H) (with Stand), 732 (W) x 70 (D) x 434 (H) (without Stand)"],["Weight","Approx. 3.80 kg (with Stand), Approx. 3.70 kg (without Stand)"]]]]},{id:121,name:'25" FHD LED TV + DVD',desc:"24.5-inch / 1920x1080 / HDMI / CI+ / DVB-T2, C, S2 / DVD",cat:"led",size:25,n:5,secs:[["Display",[["Display","62 cm / 25-Inch (24.5\u201D) TFT panel with LED backlight"],["Resolution","1920 x 1080 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","3W x 2 @ 4\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (5W/4\u03A9)"]]],["Supported discs",[["(12 cm)","DVD / CD / CD-R / CD-RW / DVD-R / DVD+R / DVD-RW / DVD+RW / VCD, / SVCD"]]],["Others",["HD-Input, USB x 2, SCART, YPbPr, RF (TV),",["Connector","RF (Satellite TV), CI+, PC-RGB (VGA), PC Audio, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","567 (W) x 165 (D) x 369 (H) (with Stand), 567 (W) x 85 (D) x 334 (H) (without Stand)"],["Weight","Approx. 2.80 kg (with Stand), Approx. 2.75 kg (without Stand)"]]]]},{id:122,name:'25" FHD LED TV + DVD + 12V',desc:"24.5-inch / 1920x1080 / HDMI / CI+ / DVB-T2, C, S2 / DVD / DC 12V",cat:"led",size:25,n:5,secs:[["Display",[["Display","62 cm / 25-Inch (24.5\u201D) TFT panel with LED backlight"],["Resolution","1920 x 1080 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","3W x 2 @ 4\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (5W/4\u03A9)"]]],["Supported discs",[["(12 cm)","DVD / CD / CD-R / CD-RW / DVD-R / DVD+R / DVD-RW / DVD+RW / VCD, / SVCD"]]],["Others",[["Connector","HD-Input, USB x 2, SCART, YPbPr, RF (TV), RF (Satellite TV), CI+, PC-RGB (VGA), PC Audio, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz, DC 12V"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","567 (W) x 165 (D) x 369 (H) (with Stand), 567 (W) x 85 (D) x 334 (H) (without Stand)"],["Weight","Approx. 2.80 kg (with Stand), Approx. 2.75 kg (without Stand)"]]]]},{id:123,name:'25" FHD LED TV',desc:"24.5-inch / 1920x1080 / HDMI / CI+ / DVB-T2, C, S2",cat:"led",size:25,n:4,secs:[["Display",[["Display","62 cm / 25-Inch (24.5\u201D) TFT panel with LED backlight"],["Resolution","1920 x 1080 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","3W x 2 @ 4\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (5W/4\u03A9)"]]],["Others",[["Connector","HD-Input, USB x 2, SCART, YPbPr, RF (TV), RF (Satellite TV), CI+, PC-RGB (VGA), PC Audio, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","567 (W) x 165 (D) x 369 (H) (with Stand), 567 (W) x 85 (D) x 334 (H) (without Stand)"],["Weight","Approx. 2.40 kg (with Stand), Approx. 2.30 kg (without Stand)"]]]]},{id:124,name:'24" HD LED TV + DVD',desc:"23.6-inch / 1366x768 / HDMI / CI+ / DVB-T2, C, S2 / DVD",cat:"led",size:24,n:5,secs:[["Display",[["Display","60 cm / 24-Inch (23.6\u201D) TFT panel with LED backlight"],["Resolution","1366 x 768 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","3W x 2 @ 4\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (5W/4\u03A9)"]]],["Supported discs",[["(12 cm)","DVD / CD / CD-R / CD-RW / DVD-R / DVD+R / DVD-RW / DVD+RW / VCD, / SVCD"]]],["Others",[["Connector","HD-Input, USB x 2, SCART, YPbPr, RF (TV), RF (Satellite TV), CI+, PC-RGB (VGA), PC Audio, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","557 (W) x 165 (D) x 369 (H) (with Stand), 557 (W) x 86 (D) x 333 (H) (without Stand)"],["Weight","Approx. 2.60 kg (with Stand), Approx. 2.55 kg (without Stand)"]]]]},{id:125,name:'24" HD LED TV',desc:"23.6-inch / 1366x768 / HDMI / CI+ / DVB-T2, C, S2",cat:"led",size:24,n:4,secs:[["Display",[["Display","60 cm / 24-Inch (23.6\u201D) TFT panel with LED backlight"],["Resolution","1366 x 768 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","3W x 2 @ 4\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (5W/4\u03A9)"]]],["Others",[["Connector","HD-Input, USB x 2, SCART, YPbPr, RF (TV), RF (Satellite TV), CI+, PC-RGB (VGA), PC Audio, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","557 (W) x 165 (D) x 369 (H) (with Stand), 557 (W) x 78 (D) x 333 (H) (without Stand)"],["Weight","Approx. 2.30 kg (with Stand), Approx. 2.20 kg (without Stand)"]]]]},{id:126,name:'21.5" FHD LED TV',desc:"21.5-inch / 1920x1080 / HDMI / CI+ / DVB-T2, C, S2",cat:"led",size:21.5,n:4,secs:[["Display",[["Display","55 cm / 21.5-Inch (21.5\u201D) TFT panel with LED backlight"],["Resolution","1920 x 1080 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","3W x 2 @ 4\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (5W/4\u03A9)"]]],["Others",[["Connector","HD-Input, USB x 2, SCART, YPbPr, RF (TV), RF (Satellite TV), CI+, PC-RGB (VGA), PC Audio, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","509 (W) x 175 (D) x 335 (H) (with Stand), 509 (W) x 78 (D) x 307 (H) (without Stand)"],["Weight","Approx. 2.65 kg (with Stand), Approx. 2.10 kg (without Stand)"]]]]},{id:127,name:'18.5" HD LED TV',desc:"18.5-inch / 1366x768 / HDMI / CI+ / DVB-T2, C, S2",cat:"led",size:18.5,n:1,secs:[["Display",[["Display","47 cm / 18.5-Inch (18.5\u201D) TFT panel with LED backlight"],["Resolution","1366 x 768 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","3W x 2 @ 4\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (5W/4\u03A9)"]]],["Others",[["Connector","HD-Input, USB x 2, SCART, YPbPr, RF (TV), RF (Satellite TV), CI+, PC-RGB (VGA), PC Audio, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","443 (W) x 48.7 (D) x 276 (H) (with Stand), 443 (W) x 48.7 (D) x 276 (H) (without Stand)"],["Weight","Approx. 2.40 kg (with Stand), Approx. 2.40 kg (without Stand)"]]]]},{id:109,name:"TP-Y01-M701M",desc:'7" TFT / Android 6.0 / 4-Core / 1G+8G / 3G/GSM SIM',cat:"tablet",size:null,n:5,secs:[["Features",["Android 6.0","Cortex-A7 Quad-Core, 1.3 GHz CPU","17.8 cm (7 Inch) Capacitive TFT LCD 1024 x 600, 16:9","Dual 3G/2G SIM Card Slots","0.3 MP Front Camera","2.0 MP Rear Camera","Micro-USB Connection","1 GB DDR II RAM","8 GB Internal Memory","Internet via WLAN: 802.11 b/g/n","Built-in GPS (with A-GPS)","Built-in Microphone","Built-in Speaker","microSD Card Slot","3 Axis G-Sensor"]],["Specifications",[["Processor","ARM Cortex-A7 Quad-Core, 1.3 GHz"],["Operating System","Android 6.0"],["Display Size","17.8 cm (7 inch)"],["Display Type","Capacitive TFT"],["Display Resolution","1024 x 600"],["RAM","1 GB DDR II"],["Internal Memory","8 GB*"],["External Expansion","microSD Card, USB-Disk"],["Camera","Front 0.3 MP / Rear 2.0 MP"],["Connectivity","WLAN IEEE 802.11 b/g/n"],["2G / GSM / GPRS / EDGE","850/900/1800/1900 MHz"],["3G / UMTS / W-CDMA","2100 MHz"],["G-Sensor","Yes (3 axis)"],["GPS","Yes (with A-GPS)"],["Power Source","3.7 V 2500 mAh Li-Polymer Battery"],["Adaptor","100-240 V input, 5.0 V / 1.5 A output"],["Built-in Microphone","Yes"],["Built-in Speaker","Yes"],["Connector","Micro-USB, 3.5 mm stereo earphone jack"],["Dimension","Approx. 188.7 x 109.0 x 11.4 mm"],["Weight","Approx. 275 g"],"* Available storage is less due to system software."]],["Accessories",["USB Cable \u2022 OTG Cable","Power Adaptor \u2022 User\u2019s Manual"]]]},{id:110,name:"TP-Y01-M701R (W)",desc:'7" TFT / Android 6.0.1 / 4-Core / 1G+8G / White',cat:"tablet",size:null,n:5,secs:[["Features",["Android 6.0.1","Quad-Core Cortex A7, 1.2 GHz","17.8 cm (7.0 inch) TFT LCD","Capacitive 1024 x 600, 16:9","8 GB Internal Memory","1 GB DDR III RAM","0.3 MP Front Camera","Internet via WLAN: 802.11 b/g/n","Micro USB Port","microSD Card Slot"]],["Specifications",[["Processor","Quad-Core Cortex A7, 1,2 GHz"],["Operating System","Android 6.0.1"],["Display Size","17.8 cm (7.0 inch)"],["Display Type","Capacitive LCD"],["Display Resolution","1024 x 600"],["RAM","1 GB DDR III"],["Internal Memory","8 GB*"],["External Expansion","microSD Card, USB-Disk"],["Camera","Front 0.3 Megapixel"],["Connectivity","WLAN IEEE 802.11 b/g/n"],["G-Sensor","Yes (3 axis)"],["Power Source","3.7 V 2500 mAh Li-Polymer Battery"],["Adaptor","100 - 240 V input, 5.0 V / 1.5 A output"],["Built-in microphone","Yes"],["Built-in speaker","Yes"],["Connector","Micro-USB, 3.5 mm stereo earphone jack, DC-In"],["Dimension","Approx. 192.0 x 117.1 x 11.2 mm"],["Weight","Approx. 305 g"],"* Available storage is less due to system software."]],["Accessories",["USB Cable \u2022 OTG Cable","Power Adaptor \u2022 User\u2019s Manual"]]]},{id:111,name:"TP-Y01-M1001R (S)",desc:'10.1" IPS / Android 6.0.1 / 4-Core / 1G+8G / Silver',cat:"tablet",size:null,n:5,secs:[["Features",["Android 6.0.1 Operating System","A7 Quad-Core Processor, 1.2 GHz","25.6 cm (10.1-inch) LCD IPS 1280 x 800 Touch Screen","1 GB DDR III RAM","8 GB Internal Memory","0.3 MP Front Camera","microSD Card Slot","Micro USB Port","Internet via Wi-Fi: 802.11 b/g/n","Earphone Jack","Built-in Microphone","Built-in Speaker","3-Axis G-sensor"]],["Specifications",[["Processor","A7 Quad-Core, 1.2 GHz"],["Operating System","Android 6.0.1"],["Display Size","25.6 cm (10.1 inch), 16:9"],["Display Type","Capacitive IPS"],["Display Resolution","1280 x 800"],["RAM","1 GB DDR III"],["Internal Memory","8 GB*"],["External Expansion","microSD Card, USB-Disk"],["Camera","Front 0.3 Megapixel"],["Connectivity","WLAN IEEE 802.11 b/g/n"],["G-Sensor","Yes (3 axis)"],["Power Source","3.7 V 4000 mAh Li-Polymer Battery"],["Adaptor","100-240 V input, 5.0 V / 2.0 A output"],["Built-in microphone","Yes"],["Built-in speaker","Yes"],["Connector","Micro-USB, 3.5 mm stereo earphone jack"],["Dimension","Approx. 241.5 x 170.0 x 10.0 mm"],["Weight","Approx. 485 g"],"* Available storage is less due to system software."]],["Accessories",["USB Cable \u2022 OTG Cable","Power Adaptor \u2022 User\u2019s Manual"]]]},{id:112,name:"TP-Y01-MID1001-S",desc:'10.1" IPS / Android 11 / 8-Core / 3G+16G / 4G LTE SIM',cat:"tablet",size:null,n:5,secs:[["Features",["Android 11","Cortex A55 8-Core Processor, 1.6 GHz 64-bit","25.6 cm (10.1-inch) LCD 800 x 1280 IPS Touch Screen","3 GB RAM","16 GB Internal Memory","0.3 MP Front Camera","2.0 MP Rear Camera","microSD Card Slot","USB Type-C\u2122 Port","Internet via Wi-Fi: 802.11 b/g/n","Earphone Jack","Built-in Microphone","Built-in Speaker","3-Axis G-sensor"]],["Specifications",[["Processor","Cortex A55 8-Core Processor, 1.6 GHz 64-bit"],["Operating System","Android 11"],["Display Size","25.6 cm (10.1 inch), 16:9"],["Display Type","Capacitive IPS"],["Display Resolution","800 x 1280"],["RAM","3 GB"],["Internal Memory","16 GB*"],["External Expansion","microSD Card, USB-Disk"],["Camera","Front 0.3 MP / Rear 2.0 MP"],["Connectivity","WLAN IEEE 802.11 b/g/n"],["2G / GSM / GPRS / EDGE","850/900/1800/1900 MHz"],["3G / UMTS / W-CDMA","900/2100 MHz"],["4G / LTE","B1 (2100) / B3 (1800) / B7 (2600) / B8 (900) / B20 (800)"],["G-Sensor","Yes (3 axis)"],["GPS","Yes (with A-GPS)"],["Power Source","3.7 V 5000 mAh Li-Polymer Battery"],["Adaptor","100-240 V input, 5.0 V / 2.0 A output"],["Built-in microphone","Yes"],["Built-in speaker","Yes"],["Connector","USB Type-C, 3.5 mm stereo earphone jack, MicroSIM"],["Dimension","Approx. 245.7 x 152.7 x 9.15 mm"],["Weight","Approx. 520 g"],"* Available storage is less due to system software."]],["Accessories",["USB Type-C Cable","Power Adaptor","User\u2019s Manual"]]]},{id:128,name:"TP-Y01-M701R (K)",desc:'7" TFT / Android 6.0.1 / 4-Core / 1G+8G / Black',cat:"tablet",size:null,n:5,secs:[["Features",["Android 6.0.1","Quad-Core Cortex A7, 1.2 GHz","17.8 cm (7.0 inch) TFT LCD","Capacitive 1024 x 600, 16:9","8 GB Internal Memory","1 GB DDR III RAM","0.3 MP Front Camera","Internet via WLAN: 802.11 b/g/n","Micro USB Port","microSD Card Slot"]],["Specifications",[["Processor","Quad-Core Cortex A7, 1,2 GHz"],["Operating System","Android 6.0.1"],["Display Size","17.8 cm (7.0 inch)"],["Display Type","Capacitive LCD"],["Display Resolution","1024 x 600"],["RAM","1 GB DDR III"],["Internal Memory","8 GB*"],["External Expansion","microSD Card, USB-Disk"],["Camera","Front 0.3 Megapixel"],["Connectivity","WLAN IEEE 802.11 b/g/n"],["G-Sensor","Yes (3 axis)"],["Power Source","3.7 V 2500 mAh Li-Polymer Battery"],["Adaptor","100 - 240 V input, 5.0 V / 1.5 A output"],["Built-in microphone","Yes"],["Built-in speaker","Yes"],["Connector","Micro-USB, 3.5 mm stereo earphone jack, DC-In"],["Dimension","Approx. 192.0 x 117.1 x 11.2 mm"],["Weight","Approx. 305 g"],"* Available storage is less due to system software."]],["Accessories",["USB Cable \u2022 OTG Cable","Power Adaptor \u2022 User\u2019s Manual"]]]},{id:129,name:"TP-Y01-M1001M",desc:'10.1" IPS / Android 6.0 / 4-Core / 1G+8G / Dual 3G/GSM SIM',cat:"tablet",size:null,n:5,secs:[["Features",["Android 6.0","Cortex-A7 Quad-Core, 1.3 GHz CPU","25.6 cm (10.1 Inch) Capacitive LCD IPS 1280 x 800, 16:9","Dual 3G/2G SIM Card Slots","2.0 MP Front Camera","5.0 MP Rear Camera","Micro-USB Connection","1 GB DDR II RAM","8 GB Internal Memory","Internet via WLAN: 802.11 b/g/n","Built-in GPS (with A-GPS)","Built-in Microphone","Built-in Speaker","microSD Card Slot","3 Axis G-Sensor"]],["Specifications",[["Processor","ARM Cortex-A7 Quad-Core, 1.3 GHz"],["Operating System","Android 6.0"],["Display Size","25.6 cm (10.1 inch)"],["Display Type","Capacitive IPS"],["Display Resolution","1280 x 800"],["RAM","1 GB DDR II"],["Internal Memory","8 GB*"],["External Expansion","microSD Card, USB-Disk"],["Camera","Front 2.0 MP / Rear 5.0 MP"],["Connectivity","WLAN IEEE 802.11 b/g/n"],["2G / GSM / GPRS / EDGE","850/900/1800/1900 MHz"],["3G / UMTS / W-CDMA","2100 MHz"],["G-Sensor","Yes (3 axis)"],["GPS","Yes (with A-GPS)"],["Power Source","3.8 V 5000 mAh Li-Polymer Battery"],["Adaptor","100-240 V input, 5.0 V / 2.0 A output"],["Built-in Microphone","Yes"],["Built-in Speaker","Yes"],["Connector","Micro-USB, 3.5 mm stereo earphone jack"],["Dimension","Approx. 244.5 x 166.0 x 11.0 mm"],["Weight","Approx. 487 g"],"* Available storage is less due to system software."]],["Accessories",["USB Cable \u2022 OTG Cable","Power Adaptor \u2022 User\u2019s Manual"]]]},{id:130,name:"TP-Y01-M1001R (W)",desc:'10.1" IPS / Android 6.0.1 / 4-Core / 1G+8G / White',cat:"tablet",size:null,n:5,secs:[["Features",["Android 6.0.1 Operating System","A7 Quad-Core Processor, 1.2 GHz","25.6 cm (10.1-inch) LCD IPS 1280 x 800 Touch Screen","1 GB DDR III RAM","8 GB Internal Memory","0.3 MP Front Camera","microSD Card Slot","Micro USB Port","Internet via Wi-Fi: 802.11 b/g/n","Earphone Jack","Built-in Microphone","Built-in Speaker","3-Axis G-sensor"]],["Specifications",[["Processor","A7 Quad-Core, 1.2 GHz"],["Operating System","Android 6.0.1"],["Display Size","25.6 cm (10.1 inch), 16:9"],["Display Type","Capacitive IPS"],["Display Resolution","1280 x 800"],["RAM","1 GB DDR III"],["Internal Memory","8 GB*"],["External Expansion","microSD Card, USB-Disk"],["Camera","Front 0.3 Megapixel"],["Connectivity","WLAN IEEE 802.11 b/g/n"],["G-Sensor","Yes (3 axis)"],["Power Source","3.7 V 4000 mAh Li-Polymer Battery"],["Adaptor","100-240 V input, 5.0 V / 2.0 A output"],["Built-in microphone","Yes"],["Built-in speaker","Yes"],["Connector","Micro-USB, 3.5 mm stereo earphone jack"],["Dimension","Approx. 241.5 x 170.0 x 10.0 mm"],["Weight","Approx. 485 g"],"* Available storage is less due to system software."]],["Accessories",["USB Cable \u2022 OTG Cable","Power Adaptor \u2022 User\u2019s Manual"]]]},{id:133,name:"TP-Y01-M1001R (K)",desc:'10.1" IPS / Android 6.0.1 / 4-Core / 1G+8G / Black',cat:"tablet",size:null,n:5,secs:[["Features",["Android 6.0.1 Operating System","A7 Quad-Core Processor, 1.2 GHz","25.6 cm (10.1-inch) LCD IPS 1280 x 800 Touch Screen","1 GB DDR III RAM","8 GB Internal Memory","0.3 MP Front Camera","microSD Card Slot","Micro USB Port","Internet via Wi-Fi: 802.11 b/g/n","Earphone Jack","Built-in Microphone","Built-in Speaker","3-Axis G-sensor"]],["Specifications",[["Processor","A7 Quad-Core, 1.2 GHz"],["Operating System","Android 6.0.1"],["Display Size","25.6 cm (10.1 inch), 16:9"],["Display Type","Capacitive IPS"],["Display Resolution","1280 x 800"],["RAM","1 GB DDR III"],["Internal Memory","8 GB*"],["External Expansion","microSD Card, USB-Disk"],["Camera","Front 0.3 Megapixel"],["Connectivity","WLAN IEEE 802.11 b/g/n"],["G-Sensor","Yes (3 axis)"],["Power Source","3.7 V 4000 mAh Li-Polymer Battery"],["Adaptor","100-240 V input, 5.0 V / 2.0 A output"],["Built-in microphone","Yes"],["Built-in speaker","Yes"],["Connector","Micro-USB, 3.5 mm stereo earphone jack"],["Dimension","Approx. 241.5 x 170.0 x 10.0 mm"],["Weight","Approx. 485 g"],"* Available storage is less due to system software."]],["Accessories",["USB Cable \u2022 OTG Cable","Power Adaptor \u2022 User\u2019s Manual"]]]},{id:89,name:"SW-G02-GR1",desc:'1.28" IPS Smart Watch',cat:"watch",size:null,n:6,secs:[["Features",["COLOR IPS","Pedometer","Heart rate monitoring","Blood pressure monitoring","Calorie consumption","Sleep monitoring","Call notification","Message notification"]],["Specifications",[["Display","1.28\u201C (3.25cm) TFT (240 x 240)"],["CPU","Hs6621"],["Heart rate chip","SC7R30"],["Waterproof","IP67"],["G-Sensor","3-Axis"],["Battery","3.7V / 200 mAh Li-Polymer Battery"],["Charging","Magnetic charging"],["Free APP","Wearfit Pro"],["Material","Zinc alloy body + PC bottom shell case, 316Stainless steel Strap"],["Dimension","Case: approx. 51.5 x 48.7 x 10.8 mm, Strap: approx. 260 x 20 x 3.7 mm"],["Weight","Approx. 107 g"]]],["Accessories",["USB Magnetic charging, Bracelet disassembler"]]]},{id:91,name:"SW-M01-S8T",desc:'1.05" IPS Smart Watch',cat:"watch",size:null,n:6,secs:[["Features",["Body temperature","COLOR Display","Pedometer","Heart rate monitoring","Blood pressure monitoring","Blood oxygen monitoring","Calorie consumption","Sleep monitoring","Call notification","Message notification","Weather"]],["Specifications",[["Display","1.05\u201C (2.67cm) IPS (240 x 240)"],["CPU","RTL8762C"],["Heart rate chip","V31"],["Waterproof","IP67"],["G-Sensor","3-Axis"],["Battery","3.7V / 180 mAh Li-Polymer Battery"],["Charging","Magnetic charging"],["Free APP","GloryFit"],["Material","Aluminum alloy Front case, ABS+PC Back case, Liquid silicone Strap"],["Dimension","Case: approx. \xF846.2 mm x 11.58 mm, Strap: approx. 265.6 x 22 x 2.64 mm"],["Weight","Approx. 50 g"]]],["Accessories",["USB Magnetic charging"]]]},{id:92,name:"SW-M01-S11",desc:'1.28" IPS Smart Watch',cat:"watch",size:null,n:6,secs:[["Features",["COLOR IPS","Pedometer","Heart rate monitoring","Blood pressure monitoring","Calorie consumption","Sleep monitoring","Call notification","Message notification"]],["Specifications",[["Display","1.28\u201C (3.25cm) IPS (240 x 240)"],["CPU","RTL8762C"],["Heart rate chip","VC31"],["Waterproof","IP67"],["G-Sensor","STK8321"],["Battery","3.7V / 200 mAh Li-Polymer Battery"],["Charging","Magnetic charging"],["Free APP","GloryFit"],["Material","Zinc-alloy Front case, ABS+PC Back case, Liquid silicone Strap"],["Dimension","Case: approx. \xF846 mm x 12.9 mm, Strap: approx. 265 x 22 x 3.3 mm"],["Weight","Approx. 55 g"]]],["Accessories",["USB Magnetic charging"]]]},{id:93,name:"SW-M01-S22T",desc:'1.09" IPS Smart Watch',cat:"watch",size:null,n:6,secs:[["Features",["Body temperature","COLOR Display","Pedometer","Heart rate monitoring","Blood pressure monitoring","Blood oxygen monitoring","Calorie consumption","Sleep monitoring","Call notification","Message notification","Weather"]],["Specifications",[["Display","1.09\u201C (2.8cm) IPS (240 x 240)"],["CPU","RTL8762C"],["Heart rate chip","HRS3300 + Thermometer"],["Waterproof","IP67"],["G-Sensor","3-Axis"],["Battery","3.7V / 160 mAh Li-Polymer Battery"],["Charging","Magnetic charging"],["Free APP","Da Fit"],["Material","Zinc-alloy Front case, ABS+PC Back case, Liquid silicone Strap"],["Dimension","Case: approx. \xF841.6 mm x 11.7 mm, Strap: approx. 228.8 x 20 x 3.38 mm"],["Weight","Approx. 32 g"]]],["Accessories",["USB Magnetic charging"]]]},{id:95,name:"SW-M01-Y27",desc:'1.54" IPS Smart Watch',cat:"watch",size:null,n:5,secs:[["Features",["SOS","COLOR IPS","Pedometer","Heart rate monitoring","Blood pressure monitoring","Calorie consumption","Sleep monitoring","Call notification","GPS","Message notification","Body temperature"]],["Specifications",[["Display","1.54\u201C (3.95cm) IPS (240 x 240)"],["CPU","ASR3603S"],["Network","FDD (4G) / WCDMA (3G) / GSM (2G)"],["GPS","GPS: 5-50 M / Wi-Fi: 50-200 M / LBS: 200-1000 M"],["G-Sensor","3-Axis"],["Battery","3.7V / 800 mAh Li-Polymer Battery"],["Charging","Magnetic charging"],["Free APP","SeTracker"],["Material","ABS case, Silicone Strap"],["Dimension","Case: approx. 43 x 47 x 18.8 mm, Strap: approx. 249 x 20 x 3.0 mm"],["Weight","Approx. 58 g"]]],["Accessories",["USB Magnetic charging"]]]},{id:96,name:"SW-Y03-Y58",desc:'1.69" IPS Smart Watch',cat:"watch",size:null,n:3,secs:[["Features",["SOS","COLOR Display","Pedometer","Heart rate monitoring","Blood pressure monitoring","Blood oxygen monitoring","Calorie consumption","Sleep monitoring","Call notification","GPS","Message notification","Weather synchronization"]],["Specifications",[["Display","1.69\u201C (4.29cm) IPS (240 x 280)"],["CPU","IS2806"],["G-Sensor","3-Axis"],["Battery","3.7V / 200 mAh Li-Polymer Battery"],["Charging","Magnetic charging"],["Free APP","V Band"],["Material","Zinc alloy case, TPU Strap"],["Dimension","Case: approx. 44 x 38 x 10.4 mm, Strap: approx. 254 x 22 x 2.5 mm"],["Weight","Approx. 35 g"]]],["Accessories",["USB Magnetic charging"]]]},{id:87,name:"FT-G02-D18S",desc:'1.44" TFT Smart Watch',cat:"band",size:null,n:4,secs:[["Features",["Pedometer","Heart rate monitoring","Blood pressure monitoring","Blood oxygen monitoring","Calorie consumption","Sleep monitoring","Call notification","Message notification"]],["Specifications",[["Display","1.44\u201C (3.66cm) (128 x 128)"],["CPU","TLSR8232"],["G-Sensor","3-Axis"],["Battery","3.7V / 90 mAh Li-Polymer Battery"],["Charging","USB Port"],["Free APP","FitPro"],["Material","ABS Case, TPU Strap"],["Dimension","Case: approx. \xF847 mm x 12.75 mm, Strap: approx. 252.5 x 22 x 2 mm"],["Weight","Approx. 29 g"]]]]},{id:88,name:"FT-G02-GM9",desc:'0.96" TFT Fitness Tracker',cat:"band",size:null,n:4,secs:[["Features",["Body temperature","Pedometer","Heart rate monitoring","Blood pressure monitoring","Blood oxygen monitoring","Calorie consumption","Sleep monitoring","Call notification","Message notification"]],["Specifications",[["Single Touch Display","0.96\u201C (2.4cm) TFT (80 x 160)"],["CPU","DIALOG 14585"],["Heart rate chip","HRS3300"],["Waterproof","IP67"],["G-Sensor","3-Axis"],["Battery","3.7V / 90 mAh Li-Polymer Battery"],["Charging","USB port charging directly"],["Free APP","JyouPro"],["Material","ABS case, TPU Strap"],["Dimension","Case: approx. 41 x 20 x 12 mm, Strap: approx. 280 x 20 x 2 mm"],["Weight","Approx. 22 g"]]]]},{id:90,name:"FT-G02-GTS",desc:'1.14" TFT Fitness Tracker',cat:"band",size:null,n:4,secs:[["Features",["Body temperature","Pedometer","Heart rate monitoring","Blood pressure monitoring","Blood oxygen monitoring","Calorie consumption","Sleep monitoring","Call notification","Message notification","Weather"]],["Specifications",[["Single Touch Display","1.14\u201C (2.9cm) TFT (135 x 240)"],["CPU","Hs6620D"],["Heart rate chip","SC7R30"],["G-Sensor","3-Axis"],["Battery","3.7V / 105 mAh Li-Polymer Battery"],["Charging","USB port charging directly"],["Free APP","Wearfit 2.0"],["Material","Plastic + Stainless steel case, silicone Strap"],["Dimension","Case: approx. 41.7 x 22.7 x 12 mm, Strap: approx. 257 x 20 x 2.5 mm"],["Weight","Approx. 27 g"]]]]},{id:94,name:"FT-Y03-Y6",desc:'0.96" TFT Fitness Tracker',cat:"band",size:null,n:3,secs:[["Features",["Pedometer","Heart rate monitoring","Blood pressure monitoring","Blood oxygen monitoring","Calorie consumption","Sleep monitoring","Call notification","Message notification","Weather synchronization"]],["Specifications",[["Single touch Display","0.96\u201C (2.4cm) (80 x 160)"],["CPU","HS6620D"],["G-Sensor","3-Axis"],["Battery","3.7V / 90 mAh Li-ion Battery"],["Charging","Clip charging"],["Free APP","Fitpro"],["Material","Plastic case, TPU Strap"],["Dimension","Case: approx. 46.5x 18 x 11.5 mm, Strap: approx. 255 x 15 x 2 mm"],["Weight","Approx. 15 g"]]],["Accessories",["USB charging station"]]]},{id:131,name:"FT-G02-M4",desc:'0.96" TFT Fitness Tracker',cat:"band",size:null,n:3,secs:[["Features",["Pedometer","Heart rate monitoring","Blood pressure monitoring","Blood oxygen monitoring","Calorie consumption","Sleep monitoring","Call notification","Message notification","Weather synchronization"]],["Specifications",[["Single touch Display","0.96\u201C (2.4cm) (80 x 160)"],["CPU","Hs6620D"],["Waterproof","IP67"],["G-Sensor","3-Axis"],["Battery","3.7V / 90 mAh Li-ion Battery"],["Charging","Clip charging"],["Free APP","Wearfit"],["Material","ABS+ PC, TPU Strap"],["Dimension","Case: approx. 46.8 x 18 x 12 mm, Strap: approx. 245 x 15 x 2.5 mm"],["Weight","Approx. 20 g"]]],["Accessories",["USB charging station"]]]},{id:84,name:"SP-E01-BT-DF6",desc:"LED Light Bluetooth Speaker",cat:"speaker",size:null,n:3,secs:[["Features",["Loudspeaker: 5 Watts","Stereo sound (TWS)","Bluetooth V5.0","Bluetooth distance up to 10 meters","LED light with flame effect","IP65 waterproof","Integrated: 3.7V / 1500 mAh battery","Charging time: approx. 4-5 hours","Music playback time: about 4-5 hours","Up to 13-15 hours of LED light without music"]],["Specifications",[["Output","5 W"],["Frequency Range","20-20 K"],["Signal to Noise Ratio","> 75 dB"],["Power Supply","Built-in 1,500 mAh Li-ion battery"],["Bluetooth","5.0 (Supports Stereo Bluetooth Function with 2 x BT-DF6)"],["Connection","Micro-USB"],["Dimension","\u03C6 100 x 165 mm"],["Weight","Approx. 300 g"]]],["Accessories",["USB Cable, User\u2019s Manual"]]]},{id:102,name:"SB-E02-1830",desc:"Bluetooth Soundbar + HDMI (ARC)",cat:"speaker",size:null,n:6,secs:[["Features",["2.0 Channel soundbar","Output power: Max. 40 Watt PMPO (Full range speaker + bass extension)","Audio Input: HD-Input (ARC) / AUX-in / USB / BT / Optical input","LED indicator light","Remote control"]],["Specification",[["Power supply","DC 19V / 1.5A"],["Frequency response","60 Hz - 16 kHz"],["Signal-to-noise ratio","\u2265 80 dB"],["Dimensions","80.0 x 6.0 x 6.0 cm"],["Weight","Approx. 1.1 kg"],["Material","PVC"],["Color","Black"]]],["Accessories",["AUX-in Cable","AC Adaptor","Remote Control"]]]},{id:103,name:"SB-G01-SB201L",desc:"40W Bluetooth Soundbar + HDMI (ARC)",cat:"speaker",size:null,n:6,secs:[["Features",["Audio Input: AUX IN / USB / HDMI ARC","Output: 4 x 10 Watt (40W)","Speaker Units: 4 X 2.0\u201D Full Range","2.0-Channel speaker with metal grill","LED Digital Display","Remote Control"]],["Specifications",[["Output Power","4 x 10 Watt (40W)"],["Signal to Noise Ratio","\u2265 78dB"],["THD","\u2264 10%"],["Frequency Response","90 Hz - 15 kHz"],["USB Port","Yes (Up to 128 GB)"],["Power Supply","DC 18 V / 1.3 A"],["Dimension","75.0 x 5.8 x 6.0 cm"],["Weight","Approx. 1.35 kg"]]],["Accessories",["3.5 mm AUX Cable","3.5 mm Stereo to RCA Audio Cable","AC Adaptor","Remote Control","User\u2019s Manual"]]]},{id:104,name:"SB-G01-SB202C",desc:"Bluetooth Soundbar w/ Wireless Subwoofer",cat:"speaker",size:null,n:6,secs:[["Features",["2.1-channel soundbar + wireless subwoofer","Output power: 4 x 10 watts (40W)","Audio input: AUX / USB / Optical input",'Loudspeakers: 4 X 2" full range + 5" Subwoofer',"Connection to the subwoofer: Wireless","LED display: Red 4-digit display","Remote control"]],["Specifications",[["Output Power","40 W"],["Signal to Noise Ratio","\u2265 78 dB"],["THD","< 13%"],["Frequency Response","70 Hz - 15 kHz"],["USB Port","Yes (Up to 128 GB)"],["Power Supply","DC 12 V / 1 A"],["Soundbar Dimension","75.0 x 6.1 x 6.0 cm"],["Soundbar Weight","Approx. 1.34 kg"],["Subwoofer Dimension","20.0 x 20.0 x 25.0 cm"],["Subwoofer Weight","Approx. 2.04 kg"]]],["Accessories",["RCA Cable","Line-in Cable","2 x AC Adaptor","Remote Control + Battery","User\u2019s Manual"]]]},{id:132,name:"SP-G03-A20",desc:"Bluetooth Speaker",cat:"speaker",size:null,n:3,secs:[["Specifications",[["Housing","Aluminum"],["Memory Card Slot","For microSD card up to 32 GB"],["Output","Max. 3 Watt (4 \u03A9)"],["Frequency Range","150 - 18,000 Hz"],["Signal to Noise Ratio","\u2265 78 dB"],["Power Supply","Built-in 300 mAh Li-ion battery"],["Bluetooth","5.0 (Supports Stereo Bluetooth Function with 2 x Speaker)"],["Connection","Micro-USB, AUX-IN (3.5 mm)"],["Dimension","68 x 68 x 54.2 mm (L x W x H)"],["Weight","Approx. 200 g"]]],["Accessories",["USB Cable, AUX-IN Cable, Wrist Strap, User\u2019s Manual"]]]},{id:83,name:"HA-K03-FP119",desc:"Stand Mixer, Double Blade",cat:"home",size:null,n:5,secs:[["Features",["All-in-one","Chop, mix, puree","Make breadcrumbs, ice crush, smoothie yourself","One-touch operation","Double blades"]],["Features",["300 watts of power","One-Touch operation for precise control","Stainless steel double blades","Splash guard","Non-slip base","Easy cleaning","Dimensions: 11.7 x 11.7 x 25.3 cm","Weight: Approx. 1.06 kg"]],["Accessories",["700 ml plastic container, stainless steel blade set"]]]},{id:85,name:"HA-F01-R210",desc:"Robot Vacuum Cleaner",cat:"home",size:null,n:6,secs:[["Specifications",["Obstacle detection through anti-collision sensors","Safety technology through anti-fall sensors","Independent charging function","Operating time up to 120 minutes","2000 Pa output","Sweeping function with a main brush + 2 three-armed side brushes","Random cleaning mode with an irregular path","Large 600 ml dust container","Infrared sensors: Anti-collision / Anti-fall","Automatic climbing up to 15 mm","2500 mAh lithium battery with floor charging station - Automatic return","Suitable for smooth floors and carpets","Very quiet: Noise less than 65dB","Flat and slim with the dimensions \xF8 33 cm x 7.6 cm (including wheels)"]],["Accessories",["Charging Station + AC Adaptor","Remote Control","1 Set x Side Brushes","1 x HEPA Filter","Cleaning Brush"]]]},{id:86,name:"HA-F01-R330",desc:"Smart Robot Vacuum Cleaner + Mopping",cat:"home",size:null,n:6,secs:[["Specifications",["In just a few steps, the vacuum robot turns into a mopping robot that independently wipes and mops the floor throughout the room with water and a microfiber cloth.","Level safety technology","Obstacle detection","Gyro navigation measures the rotary movements from the charging station","Operating time up to 120 minutes","2000 Pa output","Sweeping function with a main brush + 2 three-armed side brushes","4 cleaning modes: Zigzag (driving in straight paths), Spot (spots), Corners, One-room mode","WLAN mode + Smart Control app with free Tuya Smart app","Intelligent navigation in space thanks to modern gyroscope technology","Large 600 ml dust container / 350 ml water tank","Sensors: Anti-fall / Gyroscope / Anti-collision (2 mechanical + 9 infrared) / Distance sensor / Dirt container sensor / Sensor for virtual wall / 4 sets of infrared sensors","HEPA filter technology","Automatic climbing up to 15 mm","2500 mAh lithium battery with floor charging station - Automatic return","Suitable for smooth floors and carpets","Very quiet: Noise less than 65 dB","Flat and slim with the dimensions \xF8 33 cm x 7.6 cm (including wheels)"]],["Accessories",["350ml Water Tank","2 x Mopping Pad","Charging Station + AC Adaptor","Remote Control","2 Set x Side Brushes","2 x HEPA Filter","Cleaning Brush"]]]},{id:97,name:"HA-B01-BKJ-5",desc:"Air Purifiers (CADR 40 m3/h, 17W)",cat:"home",size:null,n:4,secs:[["Features & specification",["Filter types: Prefilter, HEPA filter, activated carbon filter","HEPA filter type: H14 (99.9% filtration of viruses, pollen & all microorganisms)","Ionization function","Aroma therapy function","Touch control panel","3 fan speeds","Filter change display","CADR: 40 m3/h","Power: 17 Watt","Noise level: \u2264 55 dB","Electric voltage: 220 V - 240 V","Dimensions: Approx. \xF8 170 mm x 230 mm"]],["The air is cleaned in four steps:",["A pre-filter binds and removes large particles and dirt. The active charcoal filter absorbs odors and volatile organic compounds.","The ionization system electrically charges harmful particles. As a result, they combine, become heavier and can be absorbed more quickly.","Viruses, bacteria, pollen, dust particles, mold spores, smoke particles and animal hair, all of these air pollutants can cause breathing difficulties and other upsets, especially in children and the elderly."]]]},{id:98,name:"HA-B01-BKJ-15A",desc:"Air Purifiers (CADR 140 m3/h, 25W)",cat:"home",size:null,n:5,secs:[["Features & specification",["Filter types: Prefilter, HEPA filter, activated carbon filter","HEPA filter type: H14 (99.9% filtration of viruses, pollen & all microorganisms)","Ionization function","Touch control panel","3 fan speeds","Filter change display","CADR: 140 m3/h","Power: 25 Watt","Noise level: \u2264 60 dB","Electric voltage: 220 V - 240 V","Dimensions: Approx. \xF8 213 mm x 282 mm"]],["The air is cleaned in four steps:",["A pre-filter binds and removes large particles and dirt. The active charcoal filter absorbs odors and volatile organic compounds.","The ionization system electrically charges harmful particles. As a result, they combine, become heavier and can be absorbed more quickly.","Viruses, bacteria, pollen, dust particles, mold spores, smoke particles and animal hair, all of these air pollutants can cause breathing difficulties and other upsets, especially in children and the elderly."]]]},{id:99,name:"HA-H01-JAH6310",desc:"7L Stainless Automatic Sensor Trash Bin",cat:"home",size:null,n:3,secs:[["Features & specification",["Sensor-controlled lid opening without contact","Kick-to-open function","Plastic inner bucket with a capacity of 7 liters","Stainless steel case","Practical and hygienic waste disposal","Automatic closing after 5 seconds","Power switch on the back of the lid","Induction zone and screen","Battery compartment","Non-slip design in the base","Dimensions: Approx. 250 (L) x 250 (W) x 328 (H) mm","Weight: Approx. 2.15 Kg"]]]},{id:100,name:"HA-H01-JAH6311",desc:"20L Stainless Automatic Sensor Trash Bin",cat:"home",size:null,n:6,secs:[["Features & specification",["Sensor-controlled lid opening without contact","Kick-to-open function","Plastic trash bag holder","Capacity of 20 liters","Stainless steel case","Practical and hygienic waste disposal","Automatic closing after 5 seconds","Power switch on the back of the lid","Induction zone and screen","Battery compartment","Non-slip design in the base","Dimensions: Approx. 250 (L) x 250 (W) x 428 (H) mm","Weight: Approx. 2.54 Kg"]]]},{id:101,name:"HA-H01-JAH6313",desc:"25L Stainless Automatic Sensor Trash Bin",cat:"home",size:null,n:6,secs:[["Features & specification",["Sensor-controlled lid opening without contact","Kick-to-open function","Plastic trash bag holder","Capacity of 25 liters","Stainless steel case","Practical and hygienic waste disposal","Automatic closing after 5 seconds","Power switch on the back of the lid","Induction zone and screen","Battery compartment","Non-slip design in the base","Dimensions: Approx. 250 (L) x 250 (W) x 498 (H) mm","Weight: Approx. 2.6 Kg"]]]}];var Ve=i=>document.querySelector(i),oi=i=>[...document.querySelectorAll(i)],Ai=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),rt=(i,e={},...t)=>{let n=document.createElement(i);for(let[s,r]of Object.entries(e))s in n&&s!=="list"?n[s]=r:n.setAttribute(s,r);return n.append(...t),n},fa=(i,e)=>window.__IMG?.[`${i}-${e}`]||`img/${i}-${e}.webp`,Pl=matchMedia("(prefers-reduced-motion: reduce)").matches,P_={tv:["vidaa","android","led"],wear:["watch","band"]},$d=(i,e)=>e==="all"||i.cat===e||P_[e]?.includes(i.cat),ls=i=>os.filter(e=>$d(e,i)).length,Xd={"hero.browse":ls("all"),"sizes.p":ls("tv"),"sizes.a":ls("tv"),"range.0.a":ls("tablet"),"range.1.a":ls("wear"),"range.2.a":ls("speaker"),"range.3.a":ls("home")},Gi="en",Dt=(i,e={})=>{let t=Qs[Gi][i]??Qs.en[i]??i;i in Xd&&(t=t.replace("{n}",Xd[i]));for(let[n,s]of Object.entries(e))t=t.replace(`{${n}}`,s);return t};oi("[data-steps]").forEach(i=>{let e=i.dataset.steps;for(let t=0;t<+i.dataset.n;t++)i.append(rt("li",{},rt("button",{type:"button"},rt("i",{"aria-hidden":"true"}),rt("span",{"data-t":`${e}.${t}.h`})),rt("div",{},rt("p",{"data-t":`${e}.${t}.p`}))))});["tablet","wear","speaker","home"].forEach((i,e)=>Ve("#rangeStack").append(rt("div",{},rt("h2",{"data-t":`range.${e}.h`}),rt("p",{"data-t":`range.${e}.p`}),rt("a",{className:"link",href:"#catalogue","data-cat":i,"data-t":`range.${e}.a`}))));function Kd(i){Gi=i,document.documentElement.lang=i==="zh"?"zh-Hant":i,document.title=Dt("title"),Ve("meta[name=description]").content=Dt("desc"),oi("[data-t]").forEach(e=>{e.textContent=Dt(e.dataset.t)}),oi("[data-ph]").forEach(e=>{e.placeholder=Dt(e.dataset.ph)}),oi("[data-lang]").forEach(e=>e.setAttribute("aria-pressed",e.dataset.lang===i)),Ve("#shX").setAttribute("aria-label",Dt("close")),Ve("#status").textContent="",Su(),hs(),vu(),yu=0,Ve("#brand").value||ai?.setBrand(Dt("hero.ph"),!1),Il()}oi("[data-lang]").forEach(i=>i.onclick=()=>{try{localStorage.jaynicsLang=i.dataset.lang}catch{}Kd(i.dataset.lang)});var D_=["all","tv","vidaa","android","led","tablet","watch","band","speaker","home"],us=new Set,ha="all",Dl="",ma=!1,pa=i=>i.cat==="led"||i.size?i.name:`${i.desc}`,Qd=i=>i.size?i.desc:i.name;function Su(){Ve("#chips").replaceChildren(...[...D_,...ha==="wear"?["wear"]:[]].map(i=>{let e=rt("button",{type:"button",textContent:Dt("cat."+i),"aria-pressed":i===ha});return e.onclick=()=>{ha=i,ma=!1,Su(),hs()},e}))}function I_(){let i=Dl.toLowerCase().replace(/["”″]|inch|zoll|吋/g,"").trim().split(/\s+/).filter(Boolean);return os.filter(e=>{if(!$d(e,ha))return!1;let t=`${e.name} ${e.desc} ${Dt("cat."+e.cat)} ${Qs.en["cat."+e.cat]}`.toLowerCase();return i.every(n=>/^\d+([.,]\d+)?$/.test(n)&&e.size?String(e.size).startsWith(n.replace(",","."))||n.length>2&&t.includes(n):t.includes(n))})}function jd(i,e="add"){let t=rt("button",{type:"button",className:e}),n=()=>{let s=us.has(i.id);t.textContent=Dt(s?"cat.added":"cat.add"),t.setAttribute("aria-pressed",s)};return n(),t.setAttribute("aria-describedby","p"+i.id),t.onclick=()=>{us.has(i.id)?us.delete(i.id):us.add(i.id),n(),vu()},t}function hs(){let i=I_(),e=ma||i.length<=24?i:i.slice(0,20);Ve("#grid").replaceChildren(...e.map(t=>{let n=rt("button",{type:"button",className:"tile"},rt("span",{className:"lit"},rt("img",{src:fa(t.id,0),alt:"",loading:"lazy",width:620,height:620})),rt("strong",{textContent:pa(t),id:"p"+t.id}));return n.onclick=()=>ef(t),rt("li",{},n,rt("p",{textContent:Qd(t)}),jd(t))})),Ve("#count").textContent=i.length===1?Dt("cat.count1"):Dt("cat.count",{n:i.length}),Ve("#none").hidden=i.length>0,Ve("#none span").textContent=Dt("cat.none",{q:Dl}),Ve("#more").hidden=e.length===i.length,Ve("#more").textContent=Dt("cat.more",{n:i.length})}Ve("#q").oninput=i=>{Dl=i.target.value,ma=!1,hs()};Ve("#more").onclick=()=>{ma=!0,hs()};document.addEventListener("click",i=>{let e=i.target.closest("[data-cat]");e&&(ha=e.dataset.cat,Dl=Ve("#q").value="",ma=!1,Su(),hs())});var js=Ve("#sheet");function ef(i){Ve("#shName").textContent=pa(i),Ve("#shDesc").textContent=Qd(i);let e=n=>{Ve("#shImg").src=fa(i.id,n),Ve("#shImg").alt=pa(i),[...Ve("#shThumbs").children].forEach((s,r)=>s.setAttribute("aria-pressed",n===r))};Ve("#shThumbs").replaceChildren(...i.n>1?[...Array(i.n)].map((n,s)=>{let r=rt("button",{type:"button","aria-label":`${s+1} / ${i.n}`},rt("img",{src:fa(i.id,s),alt:""}));return r.onclick=()=>e(s),r}):[]),e(0);let t=jd(i,"btn");t.id="shAdd",Ve("#shAdd").replaceWith(t),t.addEventListener("click",hs),Ve("#shSpecs").replaceChildren(...i.secs.flatMap(([n,s])=>{let r=s.filter(Array.isArray),a=s.filter(l=>!Array.isArray(l)),o=[rt("h4",{textContent:gu(n,Gi)})];return a.length&&o.push(rt("ul",{},...a.map(l=>rt("li",{textContent:l})))),r.length&&o.push(rt("table",{},rt("tbody",{},...r.map(([l,c])=>rt("tr",{},rt("th",{scope:"row",textContent:gu(l,Gi)}),rt("td",{textContent:c})))))),o})),js.showModal(),js.firstElementChild.scrollTop=0,Ve("#shName").focus()}Ve("#shX").onclick=()=>js.close();js.onclick=i=>{i.target===js&&js.close()};var ga=Ve("#form");function vu(){let i=os.filter(e=>us.has(e.id));Ve("#noitems").hidden=i.length>0,Ve("#qcount").hidden=!i.length,Ve("#qcount").textContent=i.length,Ve("#items").replaceChildren(...i.map(e=>{let t=rt("button",{type:"button","aria-label":Dt("q.remove",{x:pa(e)})},pa(e),rt("span",{"aria-hidden":"true",textContent:"\xD7"}));return t.onclick=()=>{us.delete(e.id),vu(),hs()},rt("li",{},t)}))}function tf(){let i=new FormData(ga),e=s=>(i.get(s)||"").trim(),t=os.filter(s=>us.has(s.id)),n=[];return n.push("Hello Jaynics team,","","I would like a quote.","",`Name: ${e("name")}`),e("company")&&n.push(`Brand or company: ${e("company")}`),n.push(`Email: ${e("email")}`),e("country")&&n.push(`Country: ${e("country")}`),e("qty")&&n.push(`Quantity: ${e("qty")}`),t.length&&n.push("","Products:",...t.map(s=>`- ${s.name}${s.size?"":` (${s.desc})`}`)),i.getAll("c").length&&n.push("",`With our brand on: ${i.getAll("c").join(", ")}`),e("msg")&&n.push("",e("msg")),{subject:`Quote request${e("company")?" from "+e("company"):""}`,body:n.join(`
`)}}function nf(){let i=null;for(let e of["name","email"]){let t=ga.elements[e],n=!t.value.trim()||!t.checkValidity();t.setAttribute("aria-invalid",n),n&&!i&&(i=t)}return i&&(Ve("#status").textContent=Dt("q.err"),i.focus()),!i}ga.onsubmit=i=>{if(i.preventDefault(),!nf())return;let e=tf();location.href=`mailto:sales@jaynics.com?subject=${encodeURIComponent(e.subject)}&body=${encodeURIComponent(e.body)}`,Ve("#status").textContent=Dt("q.sent")};Ve("#copy").onclick=async()=>{if(!nf())return;let i=tf(),e=`${i.subject}

${i.body}`;try{await navigator.clipboard.writeText(e),Ve("#status").textContent=Dt("q.copied")}catch{let t=rt("textarea",{value:e});document.body.append(t),t.select();let n=document.execCommand("copy");t.remove(),Ve("#status").textContent=Dt(n?"q.copied":"q.nocopy")}};ga.addEventListener("input",i=>{i.target.getAttribute("aria-invalid")==="true"&&i.target.checkValidity()&&(i.target.removeAttribute("aria-invalid"),Ve("#status").textContent="")});var Mu=Ve("#drift"),L_=[...Mu.children].map((i,e)=>(i.append(...[[108,92,100,110,103,88,86,73,83],[90,104,97,111,84,81,94,85,101]][e].map(t=>{let n=os.find(r=>r.id===t),s=rt("button",{type:"button","aria-label":n.name},rt("img",{src:fa(t,0),alt:"",loading:"lazy"}));return s.onclick=()=>ef(n),rt("li",{},s)})),i));Pl&&(Mu.style.overflowX="auto");var cs=null;function F_(i){if(Pl)return;let e=Mu.getBoundingClientRect();if(e.bottom<-200||e.top>innerHeight+200){cs=null;return}let t=Ai((innerHeight-e.top)/(innerHeight+e.height));cs=cs===null?t:cs+(t-cs)*(1-Math.exp(-i*7)),L_.forEach((n,s)=>{n.style.transform=`translate3d(${((s?cs-1:-cs)*Math.max(0,n.scrollWidth-innerWidth)).toFixed(1)}px,0,0)`})}var sf=()=>{let i={hour:"2-digit",minute:"2-digit",hour12:!1},e=new Date;Ve("#tYou").textContent=e.toLocaleTimeString("en-GB",i),Ve("#tWe").textContent=e.toLocaleTimeString("en-GB",{...i,timeZone:"Asia/Taipei"})};sf();setInterval(sf,1e4);Ve("#yr").textContent=new Date().getFullYear();var Rl=Ve(".menu"),bu=i=>{Ve("#top").classList.toggle("open",i),Rl.setAttribute("aria-expanded",i),Rl.textContent=Dt(i?"close":"menu")};Rl.onclick=()=>bu(Rl.getAttribute("aria-expanded")!=="true");Ve("#nav").onclick=i=>{i.target.closest("a")&&bu(!1)};addEventListener("keydown",i=>{i.key==="Escape"&&bu(!1)});var N_=["hero","parts","sizes","range","process"].map(i=>Ve("#"+i)),da=[],rf=1;function Il(){rf=innerHeight,da=N_.map(i=>{let e=i.offsetTop;return[e,Math.max(e+1,e+i.offsetHeight-Ve(".pin").offsetHeight)]})}function af(i){for(let e=0;e<da.length;e++){let[t,n]=da[e],s=da[e+1]?.[0]??n+rf;if(i<t)return 0;if(i<=n)return 2*e+(i-t)/(n-t);if(i<s)return 2*e+1+(i-n)/(s-n)}return 10}var of=(i,e)=>{let[t,n]=da[i];scrollTo({top:t+(n-t)*e})};oi("#parts .steps button").forEach((i,e)=>i.onclick=()=>of(1,.13+(e+.55)*.125));oi("#process .steps button").forEach((i,e)=>i.onclick=()=>of(4,(e+.5)/6));var U_=oi("#parts .steps li"),B_=oi("#process .steps li"),O_=[...Ve("#rangeStack").children],qd={},yu=0,xu=(i,e,t)=>{qd[i]!==t&&(qd[i]=t,e.forEach((n,s)=>{n.classList.toggle("on",s===t);let r=n.querySelector("button");r&&(s===t?r.setAttribute("aria-current","step"):r.removeAttribute("aria-current"))}))},V_={HD:"HD",FHD:"Full HD",UHD:"4K UHD"},H_=oi(".scene .pin");function G_(i,e){if(H_.forEach((t,n)=>t.style.setProperty("--out",Ai(1-(i-2*n-1)/.13).toFixed(3))),xu("parts",U_,i<2.13?-1:Ai(Math.floor(e.seg),0,5)),xu("range",O_,i<5.7?-1:Ai(Math.floor(Ai(i-6)*4+.02),0,3)),xu("proc",B_,i<7.9?-1:Ai(Math.floor(Ai(i-8)*6+.02),0,5)),Ve(".hint").classList.toggle("off",i>.3),i>3&&i<6){let t=as.reduce((s,r)=>Math.abs(r-e.sz)<Math.abs(s-e.sz)?r:s),n=Ve("#inch");if(n.style.fontStretch=50+100*Ai((e.sz-18.5)/63.5)+"%",t!==yu){yu=t,n.textContent=(Gi==="de"?String(t).replace(".",","):t)+"\u2033";let s=os.filter(o=>o.size===t),r=[...new Set(s.map(o=>V_[o.name.match(/(UHD|FHD|HD)/)[1]]))].sort(),a=["led","android","vidaa"].filter(o=>s.some(l=>l.cat===o)).map(o=>z_(o));Ve("#as").textContent=`${r.join(Gi==="zh"?"\u3001":", ")}. ${Dt("sizes.as")} ${a.join(Gi==="zh"?"\u3001":", ")}${Gi==="zh"?"\u3002":"."}`.replace(/\. (?=可選)/,"\uFF0C")}}}var z_=i=>Dt("cat."+i),ai=null,lf=Ve("#stage");try{if(location.search.includes("no3d"))throw 0;ai=kd(lf,{reduced:Pl})}catch{document.documentElement.classList.add("no3d");for(let[e,t]of[["hero",82],["range",86],["process",104]])Ve(`#${e} .pin`).append(rt("span",{className:"lit still"},rt("img",{src:fa(t,0),alt:""})))}Ve("#brand").oninput=i=>{let e=i.target.value.trim();ai?.setBrand(e||Dt("hero.ph")),ga.elements.company.value=e};Ve("#brand").onkeydown=i=>{i.key==="Enter"&&i.target.blur()};var pn=null,Yd=0,_u=0,Jd=0;function cf(i){requestAnimationFrame(cf);let e=(i-Yd)/1e3;Yd=i;let t=Math.min(e,.05),n=af(scrollY);if(F_(t),n>=9.98&&pn>9.95){pn=n;return}pn=pn===null||Pl||Math.abs(n-pn)>1.6?n:pn+(n-pn)*(1-Math.exp(-t*7)),Math.abs(n-pn)<1e-4&&(pn=n),G_(pn,ai.frame(pn,t)),lf.style.opacity=1-Ai((pn-9.1)/.7),e<.2&&(_u+=e>.027?1:0,++Jd>=50&&(_u>25&&(ai.lower(),ai.frame(pn,0)),_u=Jd=0))}addEventListener("resize",Il);var er="en";try{er=localStorage.jaynicsLang||er}catch{}var Zd=new URLSearchParams(location.search).get("lang");Qs[Zd]?er=Zd:Qs[er]||(er="en");Kd(er);if(ai){let i=document.fonts,e=()=>{Ve("#brand").value||ai.setBrand(Dt("hero.ph"),!1)};Promise.race([Promise.all([i.load('700 40px "Anybody"'),i.load('500 20px "Hanken Grotesk"')]),new Promise(t=>setTimeout(t,1500))]).then(()=>{e(),Il(),setTimeout(()=>ai.powerOn(),250),requestAnimationFrame(cf)}),window.__jaynics={scene:ai,timeline:af,set:t=>{pn=t}}}addEventListener("load",Il);})();
