(()=>{var vh=0,Rc=1,Mh=2;var Kr=1,bh=2,Zs=3,ki=0,un=1,fn=2,rs=0,$s=1,as=2,Pc=3,Dc=4,Ah=5;var os=100,Th=101,Eh=102,wh=103,Ch=104,Rh=200,Ph=201,Dh=202,Ih=203,Ic=204,Lc=205,Lh=206,Fh=207,Nh=208,Uh=209,Bh=210,Oh=211,Vh=212,Hh=213,Gh=214,oo=0,lo=1,co=2,Ns=3,uo=4,ho=5,fo=6,po=7,Fc=0,zh=1,kh=2,ii=0,Nc=1,Uc=2,Bc=3,Qr=4,Oc=5,Vc=6,Hc=7;var Gc=300,Ti=301,Wi=302,jr=303,ea=304,Us=1e3,Qn=1001,mo=1002,Pt=1003,zo=1004;var zc=1005;var on=1006,Wh=1007;var ls=1008;var pn=1009,kc=1010,Wc=1011,Ks=1012,ko=1013,kn=1014,Tn=1015,En=1016,Wo=1017,Xo=1018,cs=1020,Xc=35902,qc=35899,Yc=1021,Jc=1022,Wn=1023,ei=1026,si=1027,qo=1028,Yo=1029,Xi=1030,Jo=1031;var Zo=1033,ta=33776,na=33777,ia=33778,sa=33779,$o=35840,Ko=35841,Qo=35842,jo=35843,el=36196,tl=37492,nl=37496,il=37488,sl=37489,ra=37490,rl=37491,al=37808,ol=37809,ll=37810,cl=37811,ul=37812,hl=37813,dl=37814,fl=37815,pl=37816,ml=37817,gl=37818,xl=37819,_l=37820,yl=37821,Sl=36492,vl=36494,Ml=36495,bl=36283,Al=36284,aa=36285,Tl=36286;var Sr=2300,go=2301,ro=2302,gc=2303,xc=2400,_c=2401,yc=2402;var Xh=3200;var El=0,qh=1,Ei="",an="srgb",vr="srgb-linear",Mr="linear",vt="srgb";var ao=7680;var Yh=519,Jh=512,Zh=513,$h=514,Zc=515,Kh=516,Qh=517,$c=518,Kc=519,jh=35044;var Qc="300 es",Dn=2e3,Bs=2001;function Rf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Pf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Pf.Float16Array=Float16Array);function Df(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function br(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ed(){let i=br("canvas");return i.style.display="block",i}var Ou={},Os=null;function jc(...i){let e="THREE."+i.shift();Os?Os("log",e,...i):console.log(e,...i)}function td(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function $e(...i){i=td(i);let e="THREE."+i.shift();if(Os)Os("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ze(...i){i=td(i);let e="THREE."+i.shift();if(Os)Os("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function In(...i){let e=i.join(" ");e in Ou||(Ou[e]=!0,$e(...i))}function nd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var id={[oo]:oo,[co]:fo,[uo]:uo,[Ns]:ho,[lo]:lo,[fo]:co,[po]:po,[ho]:Ns},ti=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vu=1234567,gr=Math.PI/180,Vs=180/Math.PI;function us(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Kt[i&255]+Kt[i>>8&255]+Kt[i>>16&255]+Kt[i>>24&255]+"-"+Kt[e&255]+Kt[e>>8&255]+"-"+Kt[e>>16&15|64]+Kt[e>>24&255]+"-"+Kt[t&63|128]+Kt[t>>8&255]+"-"+Kt[t>>16&255]+Kt[t>>24&255]+Kt[n&255]+Kt[n>>8&255]+Kt[n>>16&255]+Kt[n>>24&255]).toLowerCase()}function lt(i,e,t){return Math.max(e,Math.min(t,i))}function eu(i,e){return(i%e+e)%e}function If(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Lf(i,e,t){return i!==e?(t-i)/(e-i):0}function xr(i,e,t){return(1-t)*i+t*e}function Ff(i,e,t,n){return xr(i,e,1-Math.exp(-t*n))}function Nf(i,e=1){return e-Math.abs(eu(i,e*2)-e)}function Uf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Bf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Of(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Vf(i,e){return i+Math.random()*(e-i)}function Hf(i){return i*(.5-Math.random())}function Gf(i){i!==void 0&&(Vu=i);let e=Vu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function zf(i){return i*gr}function kf(i){return i*Vs}function Wf(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Xf(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function oa(i){return Math.pow(2,Math.floor(Math.log2(i)))}function qf(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),d=r((e-n)/2),h=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*u,l*d,l*h,o*c);break;case"YZY":i.set(l*h,o*u,l*d,o*c);break;case"ZXZ":i.set(l*d,l*h,o*u,o*c);break;case"XZX":i.set(o*u,l*g,l*f,o*c);break;case"YXY":i.set(l*f,o*u,l*g,o*c);break;case"ZYZ":i.set(l*g,l*f,o*u,o*c);break;default:$e("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function tu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function sd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=tu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function rd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=tu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var wl={DEG2RAD:gr,RAD2DEG:Vs,generateUUID:us,clamp:lt,euclideanModulo:eu,mapLinear:If,inverseLerp:Lf,lerp:xr,damp:Ff,pingpong:Nf,smoothstep:Uf,smootherstep:Bf,randInt:Of,randFloat:Vf,randFloatSpread:Hf,seededRandom:Gf,degToRad:zf,radToDeg:kf,isPowerOfTwo:Wf,ceilPowerOfTwo:Xf,floorPowerOfTwo:oa,setQuaternionFromProperEuler:qf,normalize:rd,denormalize:sd},ou=class ou{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ou.prototype.isVector2=!0;var ue=ou,Ln=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],h=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(d!==_||l!==h||c!==f||u!==g){let p=l*h+c*f+u*g+d*_;p<0&&(h=-h,f=-f,g=-g,_=-_,p=-p);let m=1-o;if(p<.9995){let v=Math.acos(p),w=Math.sin(v);m=Math.sin(m*v)/w,o=Math.sin(o*v)/w,l=l*m+h*o,c=c*m+f*o,u=u*m+g*o,d=d*m+_*o}else{l=l*m+h*o,c=c*m+f*o,u=u*m+g*o,d=d*m+_*o;let v=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=v,c*=v,u*=v,d*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[a],h=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+u*d+l*f-c*h,e[t+1]=l*g+u*h+c*d-o*f,e[t+2]=c*g+u*f+o*h-l*d,e[t+3]=u*g-o*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),d=o(r/2),h=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"YXZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"ZXY":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"ZYX":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"YZX":this._x=h*u*d+c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d-h*f*g;break;case"XZY":this._x=h*u*d-c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d+h*f*g;break;default:$e("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},lu=class lu{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Hu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Hu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*u,this.y=n+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Xl.copy(this).projectOnVector(e),this.sub(Xl)}reflect(e){return this.sub(Xl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};lu.prototype.isVector3=!0;var N=lu,Xl=new N,Hu=new Ln,cu=class cu{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],g=n[8],_=s[0],p=s[3],m=s[6],v=s[1],w=s[4],A=s[7],C=s[2],M=s[5],x=s[8];return r[0]=a*_+o*v+l*C,r[3]=a*p+o*w+l*M,r[6]=a*m+o*A+l*x,r[1]=c*_+u*v+d*C,r[4]=c*p+u*w+d*M,r[7]=c*m+u*A+d*x,r[2]=h*_+f*v+g*C,r[5]=h*p+f*w+g*M,r[8]=h*m+f*A+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*r,f=c*r-a*l,g=t*d+n*h+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=d*_,e[1]=(s*c-u*n)*_,e[2]=(o*n-s*a)*_,e[3]=h*_,e[4]=(u*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return In("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ql.makeScale(e,t)),this}rotate(e){return In("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ql.makeRotation(-e)),this}translate(e,t){return In("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ql.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};cu.prototype.isMatrix3=!0;var et=cu,ql=new et,Gu=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zu=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yf(){let i={enabled:!0,workingColorSpace:vr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===vt&&(s.r=xi(s.r),s.g=xi(s.g),s.b=xi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===vt&&(s.r=Fs(s.r),s.g=Fs(s.g),s.b=Fs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ei?Mr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[vr]:{primaries:e,whitePoint:n,transfer:Mr,toXYZ:Gu,fromXYZ:zu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:e,whitePoint:n,transfer:vt,toXYZ:Gu,fromXYZ:zu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:an}}}),i}var dt=Yf();function xi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Fs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ss,xo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ss===void 0&&(Ss=br("canvas")),Ss.width=e.width,Ss.height=e.height;let s=Ss.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ss}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=br("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=xi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(xi(t[n]/255)*255):t[n]=xi(t[n]);return{data:t,width:e.width,height:e.height}}else return $e("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Jf=0,Hs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=us(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Yl(s[a].image)):r.push(Yl(s[a]))}else r=Yl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Yl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:($e("Texture: Unable to serialize Texture."),{})}var Zf=0,Jl=new N,ln=class i extends ti{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Qn,s=Qn,r=on,a=ls,o=Wn,l=pn,c=i.DEFAULT_ANISOTROPY,u=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zf++}),this.uuid=us(),this.name="",this.source=new Hs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Jl).x}get height(){return this.source.getSize(Jl).y}get depth(){return this.source.getSize(Jl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){$e(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){$e(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Us:e.x=e.x-Math.floor(e.x);break;case Qn:e.x=e.x<0?0:1;break;case mo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Us:e.y=e.y-Math.floor(e.y);break;case Qn:e.y=e.y<0?0:1;break;case mo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=Gc;ln.DEFAULT_ANISOTROPY=1;var uu=class uu{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=lt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],g=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,A=(f+1)/2,C=(m+1)/2,M=(u+h)/4,x=(d+_)/4,b=(g+p)/4;return w>A&&w>C?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=M/n,r=x/n):A>C?A<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),n=M/s,r=b/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=x/r,s=b/r),this.set(n,s,r,t),this}let v=Math.sqrt((p-g)*(p-g)+(d-_)*(d-_)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(d-_)/v,this.z=(h-u)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};uu.prototype.isVector4=!0;var bt=uu,_o=class extends ti{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ln({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:on,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Hs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},cn=class extends _o{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ar=class extends ln{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var yo=class extends ln{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Go=class Go{constructor(e,t,n,s,r,a,o,l,c,u,d,h,f,g,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,d,h,f,g,_,p)}set(e,t,n,s,r,a,o,l,c,u,d,h,f,g,_,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=d,m[14]=h,m[3]=f,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Go().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/vs.setFromMatrixColumn(e,0).length(),r=1/vs.setFromMatrixColumn(e,1).length(),a=1/vs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=a*u,f=a*d,g=o*u,_=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=h-_*c,t[9]=-o*l,t[2]=_-h*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,f=l*d,g=c*u,_=c*d;t[0]=h+_*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=f*o-g,t[6]=_+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,f=l*d,g=c*u,_=c*d;t[0]=h-_*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*u,t[9]=_-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,f=a*d,g=o*u,_=o*d;t[0]=l*u,t[4]=g*c-f,t[8]=h*c+_,t[1]=l*d,t[5]=_*c+h,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,f=a*c,g=o*l,_=o*c;t[0]=l*u,t[4]=_-h*d,t[8]=g*d+f,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*d+g,t[10]=h-_*d}else if(e.order==="XZY"){let h=a*l,f=a*c,g=o*l,_=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+_,t[5]=a*u,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*u,t[10]=_*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose($f,e,Kf)}lookAt(e,t,n){let s=this.elements;return _n.subVectors(e,t),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Di.crossVectors(n,_n),Di.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Di.crossVectors(n,_n)),Di.normalize(),Ra.crossVectors(_n,Di),s[0]=Di.x,s[4]=Ra.x,s[8]=_n.x,s[1]=Di.y,s[5]=Ra.y,s[9]=_n.y,s[2]=Di.z,s[6]=Ra.z,s[10]=_n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],g=n[2],_=n[6],p=n[10],m=n[14],v=n[3],w=n[7],A=n[11],C=n[15],M=s[0],x=s[4],b=s[8],I=s[12],R=s[1],U=s[5],O=s[9],F=s[13],G=s[2],q=s[6],K=s[10],J=s[14],$=s[3],Y=s[7],ee=s[11],he=s[15];return r[0]=a*M+o*R+l*G+c*$,r[4]=a*x+o*U+l*q+c*Y,r[8]=a*b+o*O+l*K+c*ee,r[12]=a*I+o*F+l*J+c*he,r[1]=u*M+d*R+h*G+f*$,r[5]=u*x+d*U+h*q+f*Y,r[9]=u*b+d*O+h*K+f*ee,r[13]=u*I+d*F+h*J+f*he,r[2]=g*M+_*R+p*G+m*$,r[6]=g*x+_*U+p*q+m*Y,r[10]=g*b+_*O+p*K+m*ee,r[14]=g*I+_*F+p*J+m*he,r[3]=v*M+w*R+A*G+C*$,r[7]=v*x+w*U+A*q+C*Y,r[11]=v*b+w*O+A*K+C*ee,r[15]=v*I+w*F+A*J+C*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],g=e[3],_=e[7],p=e[11],m=e[15],v=l*f-c*h,w=o*f-c*d,A=o*h-l*d,C=a*f-c*u,M=a*h-l*u,x=a*d-o*u;return t*(_*v-p*w+m*A)-n*(g*v-p*C+m*M)+s*(g*w-_*C+m*x)-r*(g*A-_*M+p*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],g=e[12],_=e[13],p=e[14],m=e[15],v=t*o-n*a,w=t*l-s*a,A=t*c-r*a,C=n*l-s*o,M=n*c-r*o,x=s*c-r*l,b=u*_-d*g,I=u*p-h*g,R=u*m-f*g,U=d*p-h*_,O=d*m-f*_,F=h*m-f*p,G=v*F-w*O+A*U+C*R-M*I+x*b;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/G;return e[0]=(o*F-l*O+c*U)*q,e[1]=(s*O-n*F-r*U)*q,e[2]=(_*x-p*M+m*C)*q,e[3]=(h*M-d*x-f*C)*q,e[4]=(l*R-a*F-c*I)*q,e[5]=(t*F-s*R+r*I)*q,e[6]=(p*A-g*x-m*w)*q,e[7]=(u*x-h*A+f*w)*q,e[8]=(a*O-o*R+c*b)*q,e[9]=(n*R-t*O-r*b)*q,e[10]=(g*M-_*A+m*v)*q,e[11]=(d*A-u*M-f*v)*q,e[12]=(o*I-a*U-l*b)*q,e[13]=(t*U-n*I+s*b)*q,e[14]=(_*w-g*C-p*v)*q,e[15]=(u*C-d*w+h*v)*q,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,d=o+o,h=r*c,f=r*u,g=r*d,_=a*u,p=a*d,m=o*d,v=l*c,w=l*u,A=l*d,C=n.x,M=n.y,x=n.z;return s[0]=(1-(_+m))*C,s[1]=(f+A)*C,s[2]=(g-w)*C,s[3]=0,s[4]=(f-A)*M,s[5]=(1-(h+m))*M,s[6]=(p+v)*M,s[7]=0,s[8]=(g+w)*x,s[9]=(p-v)*x,s[10]=(1-(h+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=vs.set(s[0],s[1],s[2]).length(),o=vs.set(s[4],s[5],s[6]).length(),l=vs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),On.copy(this);let c=1/a,u=1/o,d=1/l;return On.elements[0]*=c,On.elements[1]*=c,On.elements[2]*=c,On.elements[4]*=u,On.elements[5]*=u,On.elements[6]*=u,On.elements[8]*=d,On.elements[9]*=d,On.elements[10]*=d,t.setFromRotationMatrix(On),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Dn,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(n-s),h=(t+e)/(t-e),f=(n+s)/(n-s),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===Dn)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Bs)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Dn,l=!1){let c=this.elements,u=2/(t-e),d=2/(n-s),h=-(t+e)/(t-e),f=-(n+s)/(n-s),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===Dn)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===Bs)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Go.prototype.isMatrix4=!0;var ft=Go,vs=new N,On=new ft,$f=new N(0,0,0),Kf=new N(1,1,1),Di=new N,Ra=new N,_n=new N,ku=new ft,Wu=new Ln,_i=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(lt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-lt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:$e("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ku.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ku,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wu.setFromEuler(this),this.setFromQuaternion(Wu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_i.DEFAULT_ORDER="XYZ";var Tr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Qf=0,Xu=new N,Ms=new Ln,di=new ft,Pa=new N,cr=new N,jf=new N,ep=new Ln,qu=new N(1,0,0),Yu=new N(0,1,0),Ju=new N(0,0,1),Zu={type:"added"},tp={type:"removed"},bs={type:"childadded",child:null},Zl={type:"childremoved",child:null},$l=!0,Kl=!0,Jt=class i extends ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new N,t=new _i,n=new Ln,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ft},normalMatrix:{value:new et}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=$l,this.matrixWorldAutoUpdate=Kl,this.matrixWorldNeedsUpdate=!1,this.layers=new Tr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ms.setFromAxisAngle(e,t),this.quaternion.multiply(Ms),this}rotateOnWorldAxis(e,t){return Ms.setFromAxisAngle(e,t),this.quaternion.premultiply(Ms),this}rotateX(e){return this.rotateOnAxis(qu,e)}rotateY(e){return this.rotateOnAxis(Yu,e)}rotateZ(e){return this.rotateOnAxis(Ju,e)}translateOnAxis(e,t){return Xu.copy(e).applyQuaternion(this.quaternion),this.position.add(Xu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(qu,e)}translateY(e){return this.translateOnAxis(Yu,e)}translateZ(e){return this.translateOnAxis(Ju,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Pa.copy(e):Pa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(cr,Pa,this.up):di.lookAt(Pa,cr,this.up),this.quaternion.setFromRotationMatrix(di),s&&(di.extractRotation(s.matrixWorld),Ms.setFromRotationMatrix(di),this.quaternion.premultiply(Ms.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Zu),bs.child=e,this.dispatchEvent(bs),bs.child=null):Ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(tp),Zl.child=e,this.dispatchEvent(Zl),Zl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),di.multiply(e.parent.matrixWorld)),e.applyMatrix4(di),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Zu),bs.child=e,this.dispatchEvent(bs),bs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,e,jf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,ep,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return In('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$l}static set DEFAULT_MATRIX_AUTO_UPDATE(e){In('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$l=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return In('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Kl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){In('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Kl=e}};Jt.DEFAULT_UP=new N(0,1,0);var St=class extends Jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},np={type:"move"},Gs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new St,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new St,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new St,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let p=t.getJointPose(_,n),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&h>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(np)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new St;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ad={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vn={h:0,s:0,l:0},$i={h:0,s:0,l:0};function Ql(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=an){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=dt.workingColorSpace){if(e=eu(e,1),t=lt(t,0,1),n=lt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ql(a,r,e+1/3),this.g=Ql(a,r,e),this.b=Ql(a,r,e-1/3)}return dt.colorSpaceToWorking(this,s),this}setStyle(e,t=an){function n(r){r!==void 0&&parseFloat(r)<1&&$e("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:$e("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);$e("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=an){let n=ad[e.toLowerCase()];return n!==void 0?this.setHex(n,t):$e("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xi(e.r),this.g=xi(e.g),this.b=xi(e.b),this}copyLinearToSRGB(e){return this.r=Fs(e.r),this.g=Fs(e.g),this.b=Fs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=an){return dt.workingToColorSpace(Qt.copy(this),e),Math.round(lt(Qt.r*255,0,255))*65536+Math.round(lt(Qt.g*255,0,255))*256+Math.round(lt(Qt.b*255,0,255))}getHexString(e=an){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(Qt.copy(this),t);let n=Qt.r,s=Qt.g,r=Qt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(Qt.copy(this),t),e.r=Qt.r,e.g=Qt.g,e.b=Qt.b,e}getStyle(e=an){dt.workingToColorSpace(Qt.copy(this),e);let t=Qt.r,n=Qt.g,s=Qt.b;return e!==an?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Vn),this.setHSL(Vn.h+e,Vn.s+t,Vn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Vn),e.getHSL($i),Vn.s===0&&(Vn.h=$i.h),$i.s===0&&($i.h=Vn.h);let n=xr(Vn.h,$i.h,t),s=xr(Vn.s,$i.s,t),r=xr(Vn.l,$i.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qt=new je;je.NAMES=ad;var Er=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new je(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},zs=class extends Jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _i,this.environmentIntensity=1,this.environmentRotation=new _i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Hn=new N,fi=new N,jl=new N,pi=new N,As=new N,Ts=new N,$u=new N,ec=new N,tc=new N,nc=new N,ic=new bt,sc=new bt,rc=new bt,wr=class i{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Hn.subVectors(e,t),s.cross(Hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Hn.subVectors(s,t),fi.subVectors(n,t),jl.subVectors(e,t);let a=Hn.dot(Hn),o=Hn.dot(fi),l=Hn.dot(jl),c=fi.dot(fi),u=fi.dot(jl),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-o*u)*h,g=(a*u-o*l)*h;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,pi)===null?!1:pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,pi.x),l.addScaledVector(a,pi.y),l.addScaledVector(o,pi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return ic.setScalar(0),sc.setScalar(0),rc.setScalar(0),ic.fromBufferAttribute(e,t),sc.fromBufferAttribute(e,n),rc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ic,r.x),a.addScaledVector(sc,r.y),a.addScaledVector(rc,r.z),a}static isFrontFacing(e,t,n,s){return Hn.subVectors(n,t),fi.subVectors(e,t),Hn.cross(fi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hn.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),Hn.cross(fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;As.subVectors(s,n),Ts.subVectors(r,n),ec.subVectors(e,n);let l=As.dot(ec),c=Ts.dot(ec);if(l<=0&&c<=0)return t.copy(n);tc.subVectors(e,s);let u=As.dot(tc),d=Ts.dot(tc);if(u>=0&&d<=u)return t.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(As,a);nc.subVectors(e,r);let f=As.dot(nc),g=Ts.dot(nc);if(g>=0&&f<=g)return t.copy(r);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Ts,o);let p=u*g-f*d;if(p<=0&&d-u>=0&&f-g>=0)return $u.subVectors(r,s),o=(d-u)/(d-u+(f-g)),t.copy(s).addScaledVector($u,o);let m=1/(p+_+h);return a=_*m,o=h*m,t.copy(n).addScaledVector(As,a).addScaledVector(Ts,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ni=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Gn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Gn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Gn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Gn):Gn.fromBufferAttribute(r,a),Gn.applyMatrix4(e.matrixWorld),this.expandByPoint(Gn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Da.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Da.copy(n.boundingBox)),Da.applyMatrix4(e.matrixWorld),this.union(Da)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Gn),Gn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ur),Ia.subVectors(this.max,ur),Es.subVectors(e.a,ur),ws.subVectors(e.b,ur),Cs.subVectors(e.c,ur),!ac(ip,Es,ws,Cs,Ia)))return!1;Ii.subVectors(ws,Es),Li.subVectors(Cs,ws),Ki.subVectors(Es,Cs);let t=[0,-Ii.z,Ii.y,0,-Li.z,Li.y,0,-Ki.z,Ki.y,Ii.z,0,-Ii.x,Li.z,0,-Li.x,Ki.z,0,-Ki.x,-Ii.y,Ii.x,0,-Li.y,Li.x,0,-Ki.y,Ki.x,0];return ac(t,Es,ws,Cs,Ia)?(La.crossVectors(Ii,Li),t=[La.x,La.y,La.z],ac(t,Es,ws,Cs,Ia)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Gn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(mi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},mi=[new N,new N,new N,new N,new N,new N,new N,new N],Gn=new N,Da=new ni,Es=new N,ws=new N,Cs=new N,Ii=new N,Li=new N,Ki=new N,ur=new N,Ia=new N,La=new N,Qi=new N,ip=[1,0,0,0,1,0,0,0,1];function ac(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Qi.fromArray(i,r);let o=s.x*Math.abs(Qi.x)+s.y*Math.abs(Qi.y)+s.z*Math.abs(Qi.z),l=e.dot(Qi),c=t.dot(Qi),u=n.dot(Qi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Ht=new N,Fa=new ue,sp=0,zn=class extends ti{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=jh,this.updateRanges=[],this.gpuType=Tn,this.version=0,this._normalizationScale=e!==void 0?tu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Fa.fromBufferAttribute(this,t),Fa.applyMatrix3(e),this.setXY(t,Fa.x,Fa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):sd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):rd(e,this.array)}};var Cr=class extends zn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Rr=class extends zn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var pt=class extends zn{constructor(e,t,n){super(new Float32Array(e),t,n)}},rp=new ni,hr=new N,oc=new N,yi=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):rp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;hr.subVectors(e,this.center);let t=hr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(hr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(oc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(hr.copy(e.center).add(oc)),this.expandByPoint(hr.copy(e.center).sub(oc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ap=0,Pn=new ft,lc=new Jt,Rs=new N,yn=new ni,dr=new ni,$n=new N,Na=new N,Ua=new N,Gt=class i extends ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Rf(e)?Rr:Cr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new et().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Pn.makeRotationFromQuaternion(e),this.applyMatrix4(Pn),this}rotateX(e){return Pn.makeRotationX(e),this.applyMatrix4(Pn),this}rotateY(e){return Pn.makeRotationY(e),this.applyMatrix4(Pn),this}rotateZ(e){return Pn.makeRotationZ(e),this.applyMatrix4(Pn),this}translate(e,t,n){return Pn.makeTranslation(e,t,n),this.applyMatrix4(Pn),this}scale(e,t,n){return Pn.makeScale(e,t,n),this.applyMatrix4(Pn),this}lookAt(e){return lc.lookAt(e),lc.updateMatrix(),this.applyMatrix4(lc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rs).negate(),this.translate(Rs.x,Rs.y,Rs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new pt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&$e("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];yn.setFromBufferAttribute(r),this.morphTargetsRelative?(Na.addVectors(this.boundingBox.min,yn.min),Ua.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(Na),this.boundingBox.expandByPoint(Ua)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(yn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];dr.setFromBufferAttribute(o),this.morphTargetsRelative?(Na.addVectors(yn.min,dr.min),Ua.addVectors(yn.max,dr.max),yn.expandByPoint(Na),yn.expandByPoint(Ua)):(yn.expandByPoint(dr.min),yn.expandByPoint(dr.max))}yn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)$n.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared($n));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)$n.fromBufferAttribute(o,c),l&&(Rs.fromBufferAttribute(e,c),$n.add(Rs)),s=Math.max(s,n.distanceToSquared($n))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new zn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new N,l[I]=new N;let u=new N,d=new N,h=new N,f=new ue,g=new ue,_=new ue,p=new N,m=new N;function v(I,R,U){c[I]=c[R]=c[U]=1,u.fromBufferAttribute(n,I),d.fromBufferAttribute(n,R),h.fromBufferAttribute(n,U),f.fromBufferAttribute(r,I),g.fromBufferAttribute(r,R),_.fromBufferAttribute(r,U),d.sub(u),h.sub(u),g.sub(f),_.sub(f);let O=1/(g.x*_.y-_.x*g.y);isFinite(O)&&(p.copy(d).multiplyScalar(_.y).addScaledVector(h,-g.y).multiplyScalar(O),m.copy(h).multiplyScalar(g.x).addScaledVector(d,-_.x).multiplyScalar(O),o[I].add(p),o[R].add(p),o[U].add(p),l[I].add(m),l[R].add(m),l[U].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let I=0,R=w.length;I<R;++I){let U=w[I],O=U.start,F=U.count;for(let G=O,q=Math.min(e.count,O+F);G<q;G+=3)v(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let A=new N,C=new N,M=new N,x=new N;function b(I){M.fromBufferAttribute(s,I),x.copy(M);let R=o[I];A.copy(R),A.sub(M.multiplyScalar(M.dot(R))).normalize(),A.lengthSq()===0&&(Math.abs(x.x)<.9?A.set(1,0,0):A.set(0,1,0),A.crossVectors(x,A).normalize()),C.crossVectors(x,R);let O=C.dot(l[I])<0?-1:1;a.setXYZW(I,A.x,A.y,A.z,O)}for(let I=0,R=n.count;I<R;++I)c[I]&&b(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new zn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,u=new N,d=new N;if(e)for(let h=0,f=e.count;h<f;h+=3){let g=e.getX(h+0),_=e.getX(h+1),p=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,p),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)$n.fromBufferAttribute(e,t),$n.normalize(),e.setXYZ(t,$n.x,$n.y,$n.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),f=0,g=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*u;for(let m=0;m<u;m++)h[g++]=c[f++]}return new zn(h,u,d)}if(this.index===null)return $e("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=e(h,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var cc=new N,op=new N,lp=new et,Sn=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=cc.subVectors(n,t).cross(op.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(cc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||lp.getNormalMatrix(e),s=this.coplanarPoint(cc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},cp=0,Si=class extends ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=us(),this.name="",this.type="Material",this.blending=$s,this.side=ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ic,this.blendDst=Lc,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=Ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ao,this.stencilZFail=ao,this.stencilZPass=ao,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){$e(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){$e(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Sn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ue().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ue().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var gi=new N,uc=new N,Ba=new N,Oa=new N,Pr=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gi.copy(this.origin).addScaledVector(this.direction,t),gi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){uc.copy(e).add(t).multiplyScalar(.5),Ba.copy(t).sub(e).normalize(),Oa.copy(this.origin).sub(uc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ba),o=Oa.dot(this.direction),l=-Oa.dot(Ba),c=Oa.lengthSq(),u=Math.abs(1-a*a),d,h,f,g;if(u>0)if(d=a*l-o,h=a*o-l,g=r*u,d>=0)if(h>=-g)if(h<=g){let _=1/u;d*=_,h*=_,f=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h<=-g?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=g?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(uc).addScaledVector(Ba,h),f}intersectSphere(e,t){if(e.radius<0)return null;gi.subVectors(e.center,this.origin);let n=gi.dot(this.direction),s=gi.dot(gi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,gi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=e.x-a.x,h=e.y-a.y,f=e.z-a.z,g=t.x-a.x,_=t.y-a.y,p=t.z-a.z,m=n.x-a.x,v=n.y-a.y,w=n.z-a.z,A=Math.abs(l),C=Math.abs(c),M=Math.abs(u),x,b,I,R,U,O,F,G,q,K,J,$;if(A>=C&&A>=M?(I=l,O=d,q=g,$=m,l>=0?(x=c,b=u,R=h,U=f,F=_,G=p,K=v,J=w):(x=u,b=c,R=f,U=h,F=p,G=_,K=w,J=v)):C>=M?(I=c,O=h,q=_,$=v,c>=0?(x=u,b=l,R=f,U=d,F=p,G=g,K=w,J=m):(x=l,b=u,R=d,U=f,F=g,G=p,K=m,J=w)):(I=u,O=f,q=p,$=w,u>=0?(x=l,b=c,R=d,U=h,F=g,G=_,K=m,J=v):(x=c,b=l,R=h,U=d,F=_,G=g,K=v,J=m)),I===0)return null;let Y=x/I,ee=b/I,he=1/I,Ce=R-Y*O,Qe=U-ee*O,Q=F-Y*q,be=G-ee*q,Ae=K-Y*$,Ge=J-ee*$,Me=Ae*be-Ge*Q,ke=Ce*Ge-Qe*Ae,At=Q*Qe-be*Ce;if(s){if(Me<0||ke<0||At<0)return null}else if((Me<0||ke<0||At<0)&&(Me>0||ke>0||At>0))return null;let ze=Me+ke+At;if(ze===0)return null;let at=he*(Me*O+ke*q+At*$);return(ze>0?at<0:at>0)?null:this.at(at/ze,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ct=class extends Si{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.combine=Fc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ku=new ft,ji=new Pr,Va=new yi,Qu=new N,Ha=new N,Ga=new N,za=new N,ju=new N,eh=new N,th=new N,ka=new ue,Wa=new ue,Xa=new ue,hc=new bt,qa=new bt,nh=new N,Ya=new N,Lt=class extends Jt{constructor(e=new Gt,t=new Ct){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){qa.setScalar(0);for(let c=0,u=a.length;c<u;c++){let d=l[c];d!==0&&(hc.fromBufferAttribute(a[c],t),o?qa.addScaledVector(hc,d):qa.addScaledVector(hc.sub(n),d))}n.add(qa)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Va.copy(n.boundingSphere),Va.applyMatrix4(r),ji.copy(e.ray).recast(e.near),!(Va.containsPoint(ji.origin)===!1&&(ji.intersectSphere(Va,Qu)===null||ji.origin.distanceToSquared(Qu)>(e.far-e.near)**2))&&(Ku.copy(r).invert(),ji.copy(e.ray).applyMatrix4(Ku),!(n.boundingBox!==null&&ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ji)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=h.length;g<_;g++){let p=h[g],m=a[p.materialIndex],v=Math.max(p.start,f.start),w=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let A=v,C=w;A<C;A+=3){let M=o.getX(A),x=o.getX(A+1),b=o.getX(A+2);s=Ja(this,m,e,n,c,u,d,M,x,b),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){let v=o.getX(p),w=o.getX(p+1),A=o.getX(p+2);s=Ja(this,a,e,n,c,u,d,v,w,A),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=h.length;g<_;g++){let p=h[g],m=a[p.materialIndex],v=Math.max(p.start,f.start),w=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let A=v,C=w;A<C;A+=3){let M=A,x=A+1,b=A+2;s=Ja(this,m,e,n,c,u,d,M,x,b),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){let v=p,w=p+1,A=p+2;s=Ja(this,a,e,n,c,u,d,v,w,A),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function up(i,e,t,n,s,r,a,o){let l;if(e.side===un?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ki,o),l===null)return null;Ya.copy(o),Ya.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ya);return c<t.near||c>t.far?null:{distance:c,point:Ya.clone(),object:i}}function Ja(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Ha),i.getVertexAttribute("position",l,Ga),i.getVertexAttribute("position",c,za);let u=up(i,e,t,n,Ha,Ga,za,nh);if(u){let d=new N;wr.getBarycoord(nh,Ha,Ga,za,d),s&&(i.getVertexAttribute("uv",o,ka),i.getVertexAttribute("uv",l,Wa),i.getVertexAttribute("uv",c,Xa),u.uv=new ue().addScaledVector(ka,d.x).addScaledVector(Wa,d.y).addScaledVector(Xa,d.z)),r&&(i.getVertexAttribute("uv1",o,ka),i.getVertexAttribute("uv1",l,Wa),i.getVertexAttribute("uv1",c,Xa),u.uv1=new ue().addScaledVector(ka,d.x).addScaledVector(Wa,d.y).addScaledVector(Xa,d.z)),a&&(i.getVertexAttribute("normal",o,ju),i.getVertexAttribute("normal",l,eh),i.getVertexAttribute("normal",c,th),u.normal=new N().addScaledVector(ju,d.x).addScaledVector(eh,d.y).addScaledVector(th,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new N,materialIndex:0};wr.getNormal(Ha,Ga,za,h.normal),u.face=h,u.barycoord=d}return u}var Dr=class extends ln{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Pt,u=Pt,d,h){super(null,a,o,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ir=class extends zn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ps=new ft,ih=new ft,Za=[],sh=new ni,hp=new ft,fr=new Lt,pr=new yi,ts=class extends Lt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ir(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,hp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ni),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ps),sh.copy(e.boundingBox).applyMatrix4(Ps),this.boundingBox.union(sh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new yi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ps),pr.copy(e.boundingSphere).applyMatrix4(Ps),this.boundingSphere.union(pr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(fr.geometry=this.geometry,fr.material=this.material,fr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pr.copy(this.boundingSphere),pr.applyMatrix4(n),e.ray.intersectsSphere(pr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ps),ih.multiplyMatrices(n,Ps),fr.matrixWorld=ih,fr.raycast(e,Za);for(let a=0,o=Za.length;a<o;a++){let l=Za[a];l.instanceId=r,l.object=this,t.push(l)}Za.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ir(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Dr(new Float32Array(s*this.count),s,this.count,qo,Tn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},es=new yi,dp=new ue(.5,.5),$a=new N,Ni=class{constructor(e=new Sn,t=new Sn,n=new Sn,s=new Sn,r=new Sn,a=new Sn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Dn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],g=r[8],_=r[9],p=r[10],m=r[11],v=r[12],w=r[13],A=r[14],C=r[15];if(s[0].setComponents(c-a,f-u,m-g,C-v).normalize(),s[1].setComponents(c+a,f+u,m+g,C+v).normalize(),s[2].setComponents(c+o,f+d,m+_,C+w).normalize(),s[3].setComponents(c-o,f-d,m-_,C-w).normalize(),n)s[4].setComponents(l,h,p,A).normalize(),s[5].setComponents(c-l,f-h,m-p,C-A).normalize();else if(s[4].setComponents(c-l,f-h,m-p,C-A).normalize(),t===Dn)s[5].setComponents(c+l,f+h,m+p,C+A).normalize();else if(t===Bs)s[5].setComponents(l,h,p,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),es.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(e){es.center.set(0,0,0);let t=dp.distanceTo(e.center);return es.radius=.7071067811865476+t,es.applyMatrix4(e.matrixWorld),this.intersectsSphere(es)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if($a.x=s.normal.x>0?e.max.x:e.min.x,$a.y=s.normal.y>0?e.max.y:e.min.y,$a.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint($a)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},rh=new ft,So=class i{constructor(){this.coordinateSystem=Dn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];rh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ni),n[s].setFromProjectionMatrix(rh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ni),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ks=class extends Si{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ah=new ft,Sc=new Pr,Ka=new yi,Qa=new N,ns=class extends Jt{constructor(e=new Gt,t=new ks){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ka.copy(n.boundingSphere),Ka.applyMatrix4(s),Ka.radius+=r,e.ray.intersectsSphere(Ka)===!1)return;ah.copy(s).invert(),Sc.copy(e.ray).applyMatrix4(ah);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=h,_=f;g<_;g++){let p=c.getX(g);Qa.fromBufferAttribute(d,p),oh(Qa,p,l,s,e,t,this)}}else{let h=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=h,_=f;g<_;g++)Qa.fromBufferAttribute(d,g),oh(Qa,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function oh(i,e,t,n,s,r,a){let o=Sc.distanceSqToPoint(i);if(o<t){let l=new N;Sc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Lr=class extends ln{constructor(e=[],t=Ti,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Fr=class extends ln{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var vi=class extends ln{constructor(e,t,n=kn,s,r,a,o=Pt,l=Pt,c,u=ei,d=1){if(u!==ei&&u!==si)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Hs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Nr=class extends vi{constructor(e,t=kn,n=Ti,s,r,a=Pt,o=Pt,l,c=ei){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ur=class extends ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},vn=class i extends Gt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new pt(c,3)),this.setAttribute("normal",new pt(u,3)),this.setAttribute("uv",new pt(d,2));function g(_,p,m,v,w,A,C,M,x,b,I){let R=A/x,U=C/b,O=A/2,F=C/2,G=M/2,q=x+1,K=b+1,J=0,$=0,Y=new N;for(let ee=0;ee<K;ee++){let he=ee*U-F;for(let Ce=0;Ce<q;Ce++){let Qe=Ce*R-O;Y[_]=Qe*v,Y[p]=he*w,Y[m]=G,c.push(Y.x,Y.y,Y.z),Y[_]=0,Y[p]=0,Y[m]=M>0?1:-1,u.push(Y.x,Y.y,Y.z),d.push(Ce/x),d.push(1-ee/b),J+=1}}for(let ee=0;ee<b;ee++)for(let he=0;he<x;he++){let Ce=h+he+q*ee,Qe=h+he+q*(ee+1),Q=h+(he+1)+q*(ee+1),be=h+(he+1)+q*ee;l.push(Ce,Qe,be),l.push(Qe,Q,be),$+=6}o.addGroup(f,$,I),f+=$,h+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Mi=class i extends Gt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new N,u=new ue;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){let f=n+d/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new pt(a,3)),this.setAttribute("normal",new pt(o,3)),this.setAttribute("uv",new pt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Fn=class i extends Gt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],f=[],g=0,_=[],p=n/2,m=0;v(),a===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new pt(d,3)),this.setAttribute("normal",new pt(h,3)),this.setAttribute("uv",new pt(f,2));function v(){let A=new N,C=new N,M=0,x=(t-e)/n;for(let b=0;b<=r;b++){let I=[],R=b/r,U=R*(t-e)+e;for(let O=0;O<=s;O++){let F=O/s,G=F*l+o,q=Math.sin(G),K=Math.cos(G);C.x=U*q,C.y=-R*n+p,C.z=U*K,d.push(C.x,C.y,C.z),A.set(q,x,K).normalize(),h.push(A.x,A.y,A.z),f.push(F,1-R),I.push(g++)}_.push(I)}for(let b=0;b<s;b++)for(let I=0;I<r;I++){let R=_[I][b],U=_[I+1][b],O=_[I+1][b+1],F=_[I][b+1];(e>0||I!==0)&&(u.push(R,U,F),M+=3),(t>0||I!==r-1)&&(u.push(U,O,F),M+=3)}c.addGroup(m,M,0),m+=M}function w(A){let C=g,M=new ue,x=new N,b=0,I=A===!0?e:t,R=A===!0?1:-1;for(let O=1;O<=s;O++)d.push(0,p*R,0),h.push(0,R,0),f.push(.5,.5),g++;let U=g;for(let O=0;O<=s;O++){let G=O/s*l+o,q=Math.cos(G),K=Math.sin(G);x.x=I*K,x.y=p*R,x.z=I*q,d.push(x.x,x.y,x.z),h.push(0,R,0),M.x=q*.5+.5,M.y=K*.5*R+.5,f.push(M.x,M.y),g++}for(let O=0;O<s;O++){let F=C+O,G=U+O;A===!0?u.push(G,G+1,F):u.push(G+1,G,F),b+=3}c.addGroup(m,b,A===!0?1:2),m+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){$e("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],h=n[s+1]-u,f=(a-u)/h;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ue:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new N,s=[],r=[],a=[],o=new N,l=new ft;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(lt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(lt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ws=class extends Mn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ue){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*d+this.aX,c=h*d+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},vo=class extends Ws{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function nu(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,d){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+d)+(l-o)/d;h*=u,f*=u,s(a,o,h,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var lh=new N,ch=new N,dc=new nu,fc=new nu,pc=new nu,Mo=class extends Mn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new N){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(ch.subVectors(s[0],s[1]).add(s[0]),c=ch);let d=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(lh.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=lh),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(h),f),p=Math.pow(h.distanceToSquared(u),f);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),dc.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,g,_,p),fc.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,g,_,p),pc.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,g,_,p)}else this.curveType==="catmullrom"&&(dc.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),fc.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),pc.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return n.set(dc.calc(l),fc.calc(l),pc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function uh(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function fp(i,e){let t=1-i;return t*t*e}function pp(i,e){return 2*(1-i)*i*e}function mp(i,e){return i*i*e}function _r(i,e,t,n){return fp(i,e)+pp(i,t)+mp(i,n)}function gp(i,e){let t=1-i;return t*t*t*e}function xp(i,e){let t=1-i;return 3*t*t*i*e}function _p(i,e){return 3*(1-i)*i*i*e}function yp(i,e){return i*i*i*e}function yr(i,e,t,n,s){return gp(i,e)+xp(i,t)+_p(i,n)+yp(i,s)}var Br=class extends Mn{constructor(e=new ue,t=new ue,n=new ue,s=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ue){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(yr(e,s.x,r.x,a.x,o.x),yr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},bo=class extends Mn{constructor(e=new N,t=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(yr(e,s.x,r.x,a.x,o.x),yr(e,s.y,r.y,a.y,o.y),yr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Or=class extends Mn{constructor(e=new ue,t=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ue){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ao=class extends Mn{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vr=class extends Mn{constructor(e=new ue,t=new ue,n=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ue){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(_r(e,s.x,r.x,a.x),_r(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},To=class extends Mn{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(_r(e,s.x,r.x,a.x),_r(e,s.y,r.y,a.y),_r(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Hr=class extends Mn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ue){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(uh(o,l.x,c.x,u.x,d.x),uh(o,l.y,c.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ue().fromArray(s))}return this}},vc=Object.freeze({__proto__:null,ArcCurve:vo,CatmullRomCurve3:Mo,CubicBezierCurve:Br,CubicBezierCurve3:bo,EllipseCurve:Ws,LineCurve:Or,LineCurve3:Ao,QuadraticBezierCurve:Vr,QuadraticBezierCurve3:To,SplineCurve:Hr}),Eo=class extends Mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new vc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ui=class extends Eo{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Or(this.currentPoint.clone(),new ue(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Vr(this.currentPoint.clone(),new ue(e,t),new ue(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Br(this.currentPoint.clone(),new ue(e,t),new ue(n,s),new ue(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Hr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Ws(e,t,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Bi=class extends Ui{constructor(e){super(e),this.uuid=us(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ui().fromJSON(s))}return this}};function Sp(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=od(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Tp(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let u=o,d=l;for(let h=t;h<s;h+=t){let f=i[h],g=i[h+1];f<o&&(o=f),g<l&&(l=g),f>u&&(u=f),g>d&&(d=g)}c=Math.max(u-o,d-l),c=c!==0?32767/c:0}return Gr(r,a,t,o,l,c,0),a}function od(i,e,t,n,s){let r;if(s===Up(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=hh(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=hh(a/n|0,i[a],i[a+1],r);return r&&Xs(r,r.next)&&(kr(r),r=r.next),r}function is(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Xs(t,t.next)||Rt(t.prev,t,t.next)===0)){if(kr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Gr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Pp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Mp(i,n,s,r):vp(i)){e.push(l.i,i.i,c.i),kr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=bp(is(i),e),Gr(i,e,t,n,s,r,2)):a===2&&Ap(i,e,t,n,s,r):Gr(is(i),e,t,n,s,r,1);break}}}function vp(i){let e=i.prev,t=i,n=i.next;if(Rt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(s,r,a),d=Math.min(o,l,c),h=Math.max(s,r,a),f=Math.max(o,l,c),g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=h&&g.y>=d&&g.y<=f&&mr(s,o,r,l,a,c,g.x,g.y)&&Rt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Mp(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Rt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,d=r.y,h=a.y,f=Math.min(o,l,c),g=Math.min(u,d,h),_=Math.max(o,l,c),p=Math.max(u,d,h),m=Mc(f,g,e,t,n),v=Mc(_,p,e,t,n),w=i.prevZ,A=i.nextZ;for(;w&&w.z>=m&&A&&A.z<=v;){if(w.x>=f&&w.x<=_&&w.y>=g&&w.y<=p&&w!==s&&w!==a&&mr(o,u,l,d,c,h,w.x,w.y)&&Rt(w.prev,w,w.next)>=0||(w=w.prevZ,A.x>=f&&A.x<=_&&A.y>=g&&A.y<=p&&A!==s&&A!==a&&mr(o,u,l,d,c,h,A.x,A.y)&&Rt(A.prev,A,A.next)>=0))return!1;A=A.nextZ}for(;w&&w.z>=m;){if(w.x>=f&&w.x<=_&&w.y>=g&&w.y<=p&&w!==s&&w!==a&&mr(o,u,l,d,c,h,w.x,w.y)&&Rt(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;A&&A.z<=v;){if(A.x>=f&&A.x<=_&&A.y>=g&&A.y<=p&&A!==s&&A!==a&&mr(o,u,l,d,c,h,A.x,A.y)&&Rt(A.prev,A,A.next)>=0)return!1;A=A.nextZ}return!0}function bp(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Xs(n,s)&&cd(n,t,t.next,s)&&zr(n,s)&&zr(s,n)&&(e.push(n.i,t.i,s.i),kr(t),kr(t.next),t=i=s),t=t.next}while(t!==i);return is(t)}function Ap(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Lp(a,o)){let l=ud(a,o);a=is(a,a.next),l=is(l,l.next),Gr(a,e,t,n,s,r,0),Gr(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Tp(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=od(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Ip(c))}s.sort(Ep);for(let r=0;r<s.length;r++)t=wp(s[r],t);return t}function Ep(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function wp(i,e){let t=Cp(i,e);if(!t)return e;let n=ud(t,i);return is(n,n.next),is(t,t.next)}function Cp(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Xs(i,t))return t;do{if(Xs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&ld(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);zr(t,i)&&(d<u||d===u&&(t.x>a.x||t.x===a.x&&Rp(a,t)))&&(a=t,u=d)}t=t.next}while(t!==o);return a}function Rp(i,e){return Rt(i.prev,i,e.prev)<0&&Rt(e.next,i,i.next)<0}function Pp(i,e,t,n){let s=i;do s.z===0&&(s.z=Mc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Dp(s)}function Dp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Mc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Ip(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function ld(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function mr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&ld(i,e,t,n,s,r,a,o)}function Lp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Fp(i,e)&&(zr(i,e)&&zr(e,i)&&Np(i,e)&&(Rt(i.prev,i,e.prev)||Rt(i,e.prev,e))||Xs(i,e)&&Rt(i.prev,i,i.next)>0&&Rt(e.prev,e,e.next)>0)}function Rt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Xs(i,e){return i.x===e.x&&i.y===e.y}function cd(i,e,t,n){let s=eo(Rt(i,e,t)),r=eo(Rt(i,e,n)),a=eo(Rt(t,n,i)),o=eo(Rt(t,n,e));return!!(s!==r&&a!==o||s===0&&ja(i,t,e)||r===0&&ja(i,n,e)||a===0&&ja(t,i,n)||o===0&&ja(t,e,n))}function ja(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function eo(i){return i>0?1:i<0?-1:0}function Fp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&cd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function zr(i,e){return Rt(i.prev,i,i.next)<0?Rt(i,e,i.next)>=0&&Rt(i,i.prev,e)>=0:Rt(i,e,i.prev)<0||Rt(i,i.next,e)<0}function Np(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function ud(i,e){let t=bc(i.i,i.x,i.y),n=bc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function hh(i,e,t,n){let s=bc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function kr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function bc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Up(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Ac=class{static triangulate(e,t,n=2){return Sp(e,t,n)}},jn=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];dh(e),fh(n,e);let a=e.length;t.forEach(dh);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,fh(n,t[l]);let o=Ac.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function dh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function fh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Oi=class i extends Gt{constructor(e=new Bi([new ue(.5,.5),new ue(-.5,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new pt(s,3)),this.setAttribute("uv",new pt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Bp,w,A=!1,C,M,x,b;if(m){w=m.getSpacedPoints(u),A=!0,h=!1;let ie=m.isCatmullRomCurve3?m.closed:!1;C=m.computeFrenetFrames(u,ie),M=new N,x=new N,b=new N}h||(p=0,f=0,g=0,_=0);let I=o.extractPoints(c),R=I.shape,U=I.holes;!jn.isClockWise(R)&&(R=R.reverse());for(let ie=0,fe=U.length;ie<fe;ie++){let de=U[ie];jn.isClockWise(de)&&(U[ie]=de.reverse())}function F(ie){let de=10000000000000001e-36,Re=ie[0];for(let ve=1;ve<=ie.length;ve++){let qe=ve%ie.length,Fe=ie[qe],ot=Fe.x-Re.x,ct=Fe.y-Re.y,gt=ot*ot+ct*ct,L=Math.max(Math.abs(Fe.x),Math.abs(Fe.y),Math.abs(Re.x),Math.abs(Re.y)),It=de*L*L;if(gt<=It){ie.splice(qe,1),ve--;continue}Re=Fe}}F(R),U.forEach(F);let G=U.length,q=R;for(let ie=0;ie<G;ie++){let fe=U[ie];R=R.concat(fe)}function K(ie,fe,de){return fe||Ze("ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(fe,de)}let J=R.length;function $(ie,fe,de){let Re,ve,qe,Fe=ie.x-fe.x,ot=ie.y-fe.y,ct=de.x-ie.x,gt=de.y-ie.y,L=Fe*Fe+ot*ot,It=Fe*gt-ot*ct;if(Math.abs(It)>Number.EPSILON){let nt=Math.sqrt(L),yt=Math.sqrt(ct*ct+gt*gt),pe=fe.x-ot/nt,xt=fe.y+Fe/nt,Ne=de.x-gt/yt,Ve=de.y+ct/yt,E=((Ne-pe)*gt-(Ve-xt)*ct)/(Fe*gt-ot*ct);Re=pe+Fe*E-ie.x,ve=xt+ot*E-ie.y;let y=Re*Re+ve*ve;if(y<=2)return new ue(Re,ve);qe=Math.sqrt(y/2)}else{let nt=!1;Fe>Number.EPSILON?ct>Number.EPSILON&&(nt=!0):Fe<-Number.EPSILON?ct<-Number.EPSILON&&(nt=!0):Math.sign(ot)===Math.sign(gt)&&(nt=!0),nt?(Re=-ot,ve=Fe,qe=Math.sqrt(L)):(Re=Fe,ve=ot,qe=Math.sqrt(L/2))}return new ue(Re/qe,ve/qe)}let Y=[];for(let ie=0,fe=q.length,de=fe-1,Re=ie+1;ie<fe;ie++,de++,Re++)de===fe&&(de=0),Re===fe&&(Re=0),Y[ie]=$(q[ie],q[de],q[Re]);let ee=[],he,Ce=Y.concat();for(let ie=0,fe=G;ie<fe;ie++){let de=U[ie];he=[];for(let Re=0,ve=de.length,qe=ve-1,Fe=Re+1;Re<ve;Re++,qe++,Fe++)qe===ve&&(qe=0),Fe===ve&&(Fe=0),he[Re]=$(de[Re],de[qe],de[Fe]);ee.push(he),Ce=Ce.concat(he)}let Qe;if(p===0)Qe=jn.triangulateShape(q,U);else{let ie=[],fe=[];for(let de=0;de<p;de++){let Re=de/p,ve=f*Math.cos(Re*Math.PI/2),qe=g*Math.sin(Re*Math.PI/2)+_;for(let Fe=0,ot=q.length;Fe<ot;Fe++){let ct=K(q[Fe],Y[Fe],qe);ke(ct.x,ct.y,-ve),Re===0&&ie.push(ct)}for(let Fe=0,ot=G;Fe<ot;Fe++){let ct=U[Fe];he=ee[Fe];let gt=[];for(let L=0,It=ct.length;L<It;L++){let nt=K(ct[L],he[L],qe);ke(nt.x,nt.y,-ve),Re===0&&gt.push(nt)}Re===0&&fe.push(gt)}}Qe=jn.triangulateShape(ie,fe)}let Q=Qe.length,be=g+_;for(let ie=0;ie<J;ie++){let fe=h?K(R[ie],Ce[ie],be):R[ie];A?(x.copy(C.normals[0]).multiplyScalar(fe.x),M.copy(C.binormals[0]).multiplyScalar(fe.y),b.copy(w[0]).add(x).add(M),ke(b.x,b.y,b.z)):ke(fe.x,fe.y,0)}for(let ie=1;ie<=u;ie++)for(let fe=0;fe<J;fe++){let de=h?K(R[fe],Ce[fe],be):R[fe];A?(x.copy(C.normals[ie]).multiplyScalar(de.x),M.copy(C.binormals[ie]).multiplyScalar(de.y),b.copy(w[ie]).add(x).add(M),ke(b.x,b.y,b.z)):ke(de.x,de.y,d/u*ie)}for(let ie=p-1;ie>=0;ie--){let fe=ie/p,de=f*Math.cos(fe*Math.PI/2),Re=g*Math.sin(fe*Math.PI/2)+_;for(let ve=0,qe=q.length;ve<qe;ve++){let Fe=K(q[ve],Y[ve],Re);ke(Fe.x,Fe.y,d+de)}for(let ve=0,qe=U.length;ve<qe;ve++){let Fe=U[ve];he=ee[ve];for(let ot=0,ct=Fe.length;ot<ct;ot++){let gt=K(Fe[ot],he[ot],Re);A?ke(gt.x,gt.y+w[u-1].y,w[u-1].x+de):ke(gt.x,gt.y,d+de)}}}Ae(),Ge();function Ae(){let ie=s.length/3;if(h){let fe=0,de=J*fe;for(let Re=0;Re<Q;Re++){let ve=Qe[Re];At(ve[2]+de,ve[1]+de,ve[0]+de)}fe=u+p*2,de=J*fe;for(let Re=0;Re<Q;Re++){let ve=Qe[Re];At(ve[0]+de,ve[1]+de,ve[2]+de)}}else{for(let fe=0;fe<Q;fe++){let de=Qe[fe];At(de[2],de[1],de[0])}for(let fe=0;fe<Q;fe++){let de=Qe[fe];At(de[0]+J*u,de[1]+J*u,de[2]+J*u)}}n.addGroup(ie,s.length/3-ie,0)}function Ge(){let ie=s.length/3,fe=0;Me(q,fe),fe+=q.length;for(let de=0,Re=U.length;de<Re;de++){let ve=U[de];Me(ve,fe),fe+=ve.length}n.addGroup(ie,s.length/3-ie,1)}function Me(ie,fe){let de=ie.length;for(;--de>=0;){let Re=de,ve=de-1;ve<0&&(ve=ie.length-1);for(let qe=0,Fe=u+p*2;qe<Fe;qe++){let ot=J*qe,ct=J*(qe+1),gt=fe+Re+ot,L=fe+ve+ot,It=fe+ve+ct,nt=fe+Re+ct;ze(gt,L,It,nt)}}}function ke(ie,fe,de){l.push(ie),l.push(fe),l.push(de)}function At(ie,fe,de){at(ie),at(fe),at(de);let Re=s.length/3,ve=v.generateTopUV(n,s,Re-3,Re-2,Re-1);Oe(ve[0]),Oe(ve[1]),Oe(ve[2])}function ze(ie,fe,de,Re){at(ie),at(fe),at(Re),at(fe),at(de),at(Re);let ve=s.length/3,qe=v.generateSideWallUV(n,s,ve-6,ve-3,ve-2,ve-1);Oe(qe[0]),Oe(qe[1]),Oe(qe[3]),Oe(qe[1]),Oe(qe[2]),Oe(qe[3])}function at(ie){s.push(l[ie*3+0]),s.push(l[ie*3+1]),s.push(l[ie*3+2])}function Oe(ie){r.push(ie.x),r.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Op(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new vc[s.type]().fromJSON(s)),new i(n,e.options)}},Bp={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new ue(r,a),new ue(o,l),new ue(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],d=e[n*3+2],h=e[s*3],f=e[s*3+1],g=e[s*3+2],_=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new ue(a,1-l),new ue(c,1-d),new ue(h,1-g),new ue(_,1-m)]:[new ue(o,1-l),new ue(u,1-d),new ue(f,1-g),new ue(p,1-m)]}};function Op(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var qs=class i extends Gt{constructor(e=[new ue(0,-.5),new ue(.5,0),new ue(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=lt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/t,d=new N,h=new ue,f=new N,g=new N,_=new N,p=0,m=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:p=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,f.x=m*1,f.y=-p,f.z=m*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:p=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(g)}for(let v=0;v<=t;v++){let w=n+v*u*s,A=Math.sin(w),C=Math.cos(w);for(let M=0;M<=e.length-1;M++){d.x=e[M].x*A,d.y=e[M].y,d.z=e[M].x*C,a.push(d.x,d.y,d.z),h.x=v/t,h.y=M/(e.length-1),o.push(h.x,h.y);let x=l[3*M+0]*A,b=l[3*M+1],I=l[3*M+0]*C;c.push(x,b,I)}}for(let v=0;v<t;v++)for(let w=0;w<e.length-1;w++){let A=w+v*e.length,C=A,M=A+e.length,x=A+e.length+1,b=A+1;r.push(C,M,b),r.push(x,b,M)}this.setIndex(r),this.setAttribute("position",new pt(a,3)),this.setAttribute("uv",new pt(o,2)),this.setAttribute("normal",new pt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var bn=class i extends Gt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,d=e/o,h=t/l,f=[],g=[],_=[],p=[];for(let m=0;m<u;m++){let v=m*h-a;for(let w=0;w<c;w++){let A=w*d-r;g.push(A,-v,0),_.push(0,0,1),p.push(w/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let w=v+c*m,A=v+c*(m+1),C=v+1+c*(m+1),M=v+1+c*m;f.push(w,A,M),f.push(A,C,M)}this.setIndex(f),this.setAttribute("position",new pt(g,3)),this.setAttribute("normal",new pt(_,3)),this.setAttribute("uv",new pt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Wr=class i extends Gt{constructor(e=new Bi([new ue(0,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new pt(s,3)),this.setAttribute("normal",new pt(r,3)),this.setAttribute("uv",new pt(a,2));function c(u){let d=s.length/3,h=u.extractPoints(t),f=h.shape,g=h.holes;jn.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){let v=g[p];jn.isClockWise(v)===!0&&(g[p]=v.reverse())}let _=jn.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){let v=g[p];f=f.concat(v)}for(let p=0,m=f.length;p<m;p++){let v=f[p];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let p=0,m=_.length;p<m;p++){let v=_[p],w=v[0]+d,A=v[1]+d,C=v[2]+d;n.push(w,A,C),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Vp(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function Vp(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var ss=class i extends Gt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],d=new N,h=new N,f=[],g=[],_=[],p=[];for(let m=0;m<=n;m++){let v=[],w=m/n,A=a+w*o,C=e*Math.cos(A),M=Math.sqrt(e*e-C*C),x=0;m===0&&a===0?x=.5/t:m===n&&l===Math.PI&&(x=-.5/t);for(let b=0;b<=t;b++){let I=b/t,R=s+I*r;d.x=-M*Math.cos(R),d.y=C,d.z=M*Math.sin(R),g.push(d.x,d.y,d.z),h.copy(d).normalize(),_.push(h.x,h.y,h.z),p.push(I+x,1-w),v.push(c++)}u.push(v)}for(let m=0;m<n;m++)for(let v=0;v<t;v++){let w=u[m][v+1],A=u[m][v],C=u[m+1][v],M=u[m+1][v+1];(m!==0||a>0)&&f.push(w,A,M),(m!==n-1||l<Math.PI)&&f.push(A,C,M)}this.setIndex(f),this.setAttribute("position",new pt(g,3)),this.setAttribute("normal",new pt(_,3)),this.setAttribute("uv",new pt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var bi=class i extends Gt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],d=[],h=new N,f=new N,g=new N;for(let _=0;_<=n;_++){let p=a+_/n*o;for(let m=0;m<=s;m++){let v=m/s*r;f.x=(e+t*Math.cos(p))*Math.cos(v),f.y=(e+t*Math.cos(p))*Math.sin(v),f.z=t*Math.sin(p),c.push(f.x,f.y,f.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),g.subVectors(f,h).normalize(),u.push(g.x,g.y,g.z),d.push(m/s),d.push(_/n)}}for(let _=1;_<=n;_++)for(let p=1;p<=s;p++){let m=(s+1)*_+p-1,v=(s+1)*(_-1)+p-1,w=(s+1)*(_-1)+p,A=(s+1)*_+p;l.push(m,v,A),l.push(v,w,A)}this.setIndex(l),this.setAttribute("position",new pt(c,3)),this.setAttribute("normal",new pt(u,3)),this.setAttribute("uv",new pt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function hs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(ph(s))s.isRenderTargetTexture?($e("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(ph(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function en(i){let e={};for(let t=0;t<i.length;t++){let n=hs(i[t]);for(let s in n)e[s]=n[s]}return e}function ph(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Hp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function iu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var Cl={clone:hs,merge:en},Gp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Zt=class extends Si{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gp,this.fragmentShader=zp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=hs(e.uniforms),this.uniformsGroups=Hp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new je().setHex(s.value);break;case"v2":this.uniforms[n].value=new ue().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new bt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new et().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ft().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},wo=class extends Zt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Vi=class extends Si{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=El,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ai=class extends Vi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ue(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new je(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new je(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new je(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return lt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return In('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){In('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Co=class extends Si{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ro=class extends Si{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ds(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function to(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Hi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Po=class extends Hi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xc,endingEnd:xc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case _c:r=e,o=2*t-n;break;case yc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case _c:a=e,l=2*n-t;break;case yc:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),_=g*g,p=_*g,m=-h*p+2*h*_-h*g,v=(1+h)*p+(-1.5-2*h)*_+(-.5+h)*g+1,w=(-1-f)*p+(1.5+f)*_+.5*g,A=f*p-f*_;for(let C=0;C!==o;++C)r[C]=m*a[u+C]+v*a[c+C]+w*a[l+C]+A*a[d+C];return r}},Do=class extends Hi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}},Io=class extends Hi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Lo=class extends Hi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let g=(n-t)/(s-t),_=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*_+a[l+p]*g;return r}let h=o*2,f=e-1;for(let g=0;g!==o;++g){let _=a[c+g],p=a[l+g],m=f*h+g*2,v=d[m],w=d[m+1],A=e*h+g*2,C=u[A],M=u[A+1],x=Wp(n,t,v,C,s);r[g]=hd(x,_,w,M,p)}return r}};function hd(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function kp(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Wp(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=hd(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=kp(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var An=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ds(t,this.TimeBufferType),this.values=Ds(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ds(e.times,Array),values:Ds(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),to(e.settings)&&(n.settings={inTangents:Ds(e.settings.inTangents,Array),outTangents:Ds(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Io(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Do(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Po(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Lo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Sr:t=this.InterpolantFactoryMethodDiscrete;break;case go:t=this.InterpolantFactoryMethodLinear;break;case ro:t=this.InterpolantFactoryMethodSmooth;break;case gc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return $e("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Sr;case this.InterpolantFactoryMethodLinear:return go;case this.InterpolantFactoryMethodSmooth:return ro;case this.InterpolantFactoryMethodBezier:return gc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;to(this.settings)&&(mh(this.settings.inTangents,e),mh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;to(this.settings)&&(gh(this.settings.inTangents,e),gh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ze("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ze("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ze("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Df(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ze("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ro,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,h=d-n,f=d+n;for(let g=0;g!==n;++g){let _=t[d+g];if(_!==t[h+g]||_!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,h=a*n;for(let f=0;f!==n;++f)t[h+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,to(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function mh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function gh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}An.prototype.ValueTypeName="";An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=go;var Gi=class extends An{constructor(e,t,n){super(e,t,n)}};Gi.prototype.ValueTypeName="bool";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Sr;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Fo=class extends An{constructor(e,t,n,s){super(e,t,n,s)}};Fo.prototype.ValueTypeName="color";var No=class extends An{constructor(e,t,n,s){super(e,t,n,s)}};No.prototype.ValueTypeName="number";var Uo=class extends Hi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)Ln.slerpFlat(r,0,a,c-o,a,c,l);return r}},Xr=class extends An{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Uo(this.times,this.values,this.getValueSize(),e)}};Xr.prototype.ValueTypeName="quaternion";Xr.prototype.InterpolantFactoryMethodSmooth=void 0;var zi=class extends An{constructor(e,t,n){super(e,t,n)}};zi.prototype.ValueTypeName="string";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=Sr;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Bo=class extends An{constructor(e,t,n,s){super(e,t,n,s)}};Bo.prototype.ValueTypeName="vector";var Oo=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},dd=new Oo,Vo=class{constructor(e){this.manager=e!==void 0?e:dd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Vo.DEFAULT_MATERIAL_NAME="__DEFAULT";var qr=class extends Jt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new je(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var mc=new ft,xh=new N,_h=new N,Yr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.mapType=pn,this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ni,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;xh.setFromMatrixPosition(e.matrixWorld),t.position.copy(xh),_h.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_h),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){mc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(mc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Bs||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(mc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},no=new N,io=new Ln,Kn=new N,Jr=class extends Jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=Dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(no,io,Kn),Kn.x===1&&Kn.y===1&&Kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(no,io,Kn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(no,io,Kn),Kn.x===1&&Kn.y===1&&Kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(no,io,Kn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Fi=new N,yh=new ue,Sh=new ue,jt=class extends Jr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Vs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(gr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vs*2*Math.atan(Math.tan(gr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fi.x,Fi.y).multiplyScalar(-e/Fi.z),Fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fi.x,Fi.y).multiplyScalar(-e/Fi.z)}getViewSize(e,t){return this.getViewBounds(e,yh,Sh),t.subVectors(Sh,yh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(gr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Tc=class extends Yr{constructor(){super(new jt(90,1,.5,500)),this.isPointLightShadow=!0}},Zr=class extends qr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Tc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},$r=class extends Jr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ec=class extends Yr{constructor(){super(new $r(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ys=class extends qr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.target=new Jt,this.shadow=new Ec}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Is=-90,Ls=1,Js=class extends Jt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new jt(Is,Ls,e,t);s.layers=this.layers,this.add(s);let r=new jt(Is,Ls,e,t);r.layers=this.layers,this.add(r);let a=new jt(Is,Ls,e,t);a.layers=this.layers,this.add(a);let o=new jt(Is,Ls,e,t);o.layers=this.layers,this.add(o);let l=new jt(Is,Ls,e,t);l.layers=this.layers,this.add(l);let c=new jt(Is,Ls,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Dn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Bs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ho=class extends jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var su="\\[\\]\\.:\\/",Xp=new RegExp("["+su+"]","g"),ru="[^"+su+"]",qp="[^"+su.replace("\\.","")+"]",Yp=/((?:WC+[\/:])*)/.source.replace("WC",ru),Jp=/(WCOD+)?/.source.replace("WCOD",qp),Zp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ru),$p=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ru),Kp=new RegExp("^"+Yp+Jp+Zp+$p+"$"),Qp=["material","materials","bones","map"],so=["__proto__","constructor","prototype"],wc=class{constructor(e,t,n){let s=n||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Et=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Xp,"")}static parseTrackName(e){let t=Kp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Qp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){$e("PropertyBinding: No target node found for track: "+this.path+".");return}if(so.includes(n)||so.includes(t.objectIndex)||so.includes(s)||so.includes(r)){Ze("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ze("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ze("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=wc;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dy=new Float32Array(1);var hu=class hu{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};hu.prototype.isMatrix2=!0;var Cc=hu;function au(i,e,t,n){let s=jp(n);switch(t){case Yc:return i*e;case qo:return i*e/s.components*s.byteLength;case Yo:return i*e/s.components*s.byteLength;case Xi:return i*e*2/s.components*s.byteLength;case Jo:return i*e*2/s.components*s.byteLength;case Jc:return i*e*3/s.components*s.byteLength;case Wn:return i*e*4/s.components*s.byteLength;case Zo:return i*e*4/s.components*s.byteLength;case ta:case na:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ia:case sa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ko:case jo:return Math.max(i,16)*Math.max(e,8)/4;case $o:case Qo:return Math.max(i,8)*Math.max(e,8)/2;case el:case tl:case il:case sl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case nl:case ra:case rl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case al:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ol:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ll:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case cl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ul:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case hl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case dl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case fl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case pl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ml:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case gl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case xl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case _l:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case yl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Sl:case vl:case Ml:return Math.ceil(i/4)*Math.ceil(e/4)*16;case bl:case Al:return Math.ceil(i/4)*Math.ceil(e/4)*8;case aa:case Tl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function jp(i){switch(i){case pn:case kc:return{byteLength:1,components:1};case Ks:case Wc:case En:return{byteLength:2,components:1};case Wo:case Xo:return{byteLength:2,components:4};case kn:case ko:case Tn:return{byteLength:4,components:1};case Xc:case qc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?$e("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Fd(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function tm(i){let e=new WeakMap;function t(l,c){let u=l.array,d=l.usage,h=u.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,u,d),l.onUploadCallback();let g;if(u instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=i.HALF_FLOAT;else if(u instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=i.SHORT;else if(u instanceof Uint32Array)g=i.UNSIGNED_INT;else if(u instanceof Int32Array)g=i.INT;else if(u instanceof Int8Array)g=i.BYTE;else if(u instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let d=c.array,h=c.updateRanges;if(i.bindBuffer(u,l),h.length===0)i.bufferSubData(u,0,d);else{h.sort(s);let f=0;for(let g=1;g<h.length;g++){let _=h[f],p=h[g];p.start<=_.start+_.count+1?_.count=Math.max(_.count,p.start+p.count-_.start):(++f,h[f]=p)}h.length=f+1;for(let g=0,_=h.length;g<_;g++){let p=h[g];i.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var nm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,im=`#ifdef USE_ALPHAHASH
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
#endif`,sm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,am=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,om=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lm=`#ifdef USE_AOMAP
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
#endif`,cm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,um=`#ifdef USE_BATCHING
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
#endif`,hm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mm=`#ifdef USE_IRIDESCENCE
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
#endif`,gm=`#ifdef USE_BUMPMAP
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
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ym=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Mm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,bm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Am=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Tm=`#define PI 3.141592653589793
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
} // validated`,Em=`vec3 transformedNormal = objectNormal;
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
#endif`,wm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Im=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lm=`#ifdef USE_ENVMAP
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
#endif`,Fm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Nm=`#ifdef USE_ENVMAP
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
#endif`,Um=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bm=`#ifdef USE_ENVMAP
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
#endif`,Om=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zm=`#ifdef USE_GRADIENTMAP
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
}`,km=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ym=`#ifdef USE_ANISOTROPY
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
#endif`,Jm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$m=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qm=`PhysicalMaterial material;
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
#endif`,jm=`uniform sampler2D dfgLUT;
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
}`,e0=`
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
#endif`,t0=`#if defined( RE_IndirectDiffuse )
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
#endif`,n0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,i0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,s0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,r0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,o0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,l0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,c0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,u0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,h0=`#if defined( USE_POINTS_UV )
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
#endif`,d0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,f0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,p0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,m0=`#if defined( USE_MORPHCOLORS )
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
#endif`,g0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x0=`#ifdef USE_MORPHTARGETS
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
#endif`,_0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,S0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,v0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,b0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,A0=`#ifdef USE_NORMALMAP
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
#endif`,T0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,E0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,w0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,C0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,R0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,P0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,D0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,I0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,L0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,F0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,N0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,U0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,B0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,O0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,V0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,H0=`float getShadowMask() {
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
}`,G0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,z0=`#ifdef USE_SKINNING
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
#endif`,k0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,W0=`#ifdef USE_SKINNING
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
#endif`,X0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,q0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Y0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,J0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Z0=`#ifdef USE_TRANSMISSION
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
#endif`,$0=`#ifdef USE_TRANSMISSION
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
#endif`,K0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,tg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ng=`uniform sampler2D t2D;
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
}`,ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sg=`uniform float backgroundBlurriness;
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
}`,rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ag=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,og=`#include <common>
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
}`,lg=`#if DEPTH_PACKING == 3200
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
}`,cg=`#define DISTANCE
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
}`,ug=`#define DISTANCE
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
}`,hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fg=`uniform float scale;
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
}`,pg=`uniform vec3 diffuse;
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
}`,mg=`#include <common>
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
}`,gg=`uniform vec3 diffuse;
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
}`,xg=`#define LAMBERT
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
}`,_g=`#define LAMBERT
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
}`,yg=`#define MATCAP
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
}`,Sg=`#define MATCAP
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
}`,vg=`#define NORMAL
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
}`,Mg=`#define NORMAL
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
}`,bg=`#define PHONG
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
}`,Ag=`#define PHONG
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
}`,Tg=`#define STANDARD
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
}`,Eg=`#define STANDARD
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
}`,wg=`#define TOON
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
}`,Cg=`#define TOON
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
}`,Rg=`uniform float size;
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
}`,Pg=`uniform vec3 diffuse;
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
}`,Dg=`#include <common>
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
}`,Ig=`uniform vec3 color;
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
}`,Lg=`uniform float rotation;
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
}`,Fg=`uniform vec3 diffuse;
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
}`,ut={alphahash_fragment:nm,alphahash_pars_fragment:im,alphamap_fragment:sm,alphamap_pars_fragment:rm,alphatest_fragment:am,alphatest_pars_fragment:om,aomap_fragment:lm,aomap_pars_fragment:cm,batching_pars_vertex:um,batching_vertex:hm,begin_vertex:dm,beginnormal_vertex:fm,bsdfs:pm,iridescence_fragment:mm,bumpmap_pars_fragment:gm,clipping_planes_fragment:xm,clipping_planes_pars_fragment:_m,clipping_planes_pars_vertex:ym,clipping_planes_vertex:Sm,color_fragment:vm,color_pars_fragment:Mm,color_pars_vertex:bm,color_vertex:Am,common:Tm,defaultnormal_vertex:Em,displacementmap_pars_vertex:wm,displacementmap_vertex:Cm,emissivemap_fragment:Rm,emissivemap_pars_fragment:Pm,colorspace_fragment:Dm,colorspace_pars_fragment:Im,envmap_fragment:Lm,envmap_common_pars_fragment:Fm,envmap_pars_fragment:Nm,envmap_pars_vertex:Um,envmap_physical_pars_fragment:Ym,envmap_vertex:Bm,fog_vertex:Om,fog_pars_vertex:Vm,fog_fragment:Hm,fog_pars_fragment:Gm,gradientmap_pars_fragment:zm,lightmap_pars_fragment:km,lights_lambert_fragment:Wm,lights_lambert_pars_fragment:Xm,lights_pars_begin:qm,lights_toon_fragment:Jm,lights_toon_pars_fragment:Zm,lights_phong_fragment:$m,lights_phong_pars_fragment:Km,lights_physical_fragment:Qm,lights_physical_pars_fragment:jm,lights_fragment_begin:e0,lights_fragment_maps:t0,lights_fragment_end:n0,lightprobes_pars_fragment:i0,logdepthbuf_fragment:s0,logdepthbuf_pars_fragment:r0,logdepthbuf_pars_vertex:a0,logdepthbuf_vertex:o0,map_fragment:l0,map_pars_fragment:c0,map_particle_fragment:u0,map_particle_pars_fragment:h0,metalnessmap_fragment:d0,metalnessmap_pars_fragment:f0,morphinstance_vertex:p0,morphcolor_vertex:m0,morphnormal_vertex:g0,morphtarget_pars_vertex:x0,morphtarget_vertex:_0,normal_fragment_begin:y0,normal_fragment_maps:S0,normal_pars_fragment:v0,normal_pars_vertex:M0,normal_vertex:b0,normalmap_pars_fragment:A0,clearcoat_normal_fragment_begin:T0,clearcoat_normal_fragment_maps:E0,clearcoat_pars_fragment:w0,iridescence_pars_fragment:C0,opaque_fragment:R0,packing:P0,premultiplied_alpha_fragment:D0,project_vertex:I0,dithering_fragment:L0,dithering_pars_fragment:F0,roughnessmap_fragment:N0,roughnessmap_pars_fragment:U0,shadowmap_pars_fragment:B0,shadowmap_pars_vertex:O0,shadowmap_vertex:V0,shadowmask_pars_fragment:H0,skinbase_vertex:G0,skinning_pars_vertex:z0,skinning_vertex:k0,skinnormal_vertex:W0,specularmap_fragment:X0,specularmap_pars_fragment:q0,tonemapping_fragment:Y0,tonemapping_pars_fragment:J0,transmission_fragment:Z0,transmission_pars_fragment:$0,uv_pars_fragment:K0,uv_pars_vertex:Q0,uv_vertex:j0,worldpos_vertex:eg,background_vert:tg,background_frag:ng,backgroundCube_vert:ig,backgroundCube_frag:sg,cube_vert:rg,cube_frag:ag,depth_vert:og,depth_frag:lg,distance_vert:cg,distance_frag:ug,equirect_vert:hg,equirect_frag:dg,linedashed_vert:fg,linedashed_frag:pg,meshbasic_vert:mg,meshbasic_frag:gg,meshlambert_vert:xg,meshlambert_frag:_g,meshmatcap_vert:yg,meshmatcap_frag:Sg,meshnormal_vert:vg,meshnormal_frag:Mg,meshphong_vert:bg,meshphong_frag:Ag,meshphysical_vert:Tg,meshphysical_frag:Eg,meshtoon_vert:wg,meshtoon_frag:Cg,points_vert:Rg,points_frag:Pg,shadow_vert:Dg,shadow_frag:Ig,sprite_vert:Lg,sprite_frag:Fg},ua=class extends cn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Lr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new vn(5,5,5),r=new Zt({name:"CubemapFromEquirect",uniforms:hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:rs});r.uniforms.tEquirect.value=t;let a=new Lt(s,r),o=t.minFilter;return t.minFilter===ls&&(t.minFilter=on),new Js(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Dl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Js(1,10,null),this._boxMesh=new Lt(new vn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ti||e.mapping===Wi?(this._cubemapMaterial===null&&(this._cubemapMaterial=pd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Il(i,e,t){return new ua(i,{minFilter:ls,generateMipmaps:e,type:En,colorSpace:vr,depthBuffer:t})}function er(i,e,t){return new Zt({name:i,uniforms:e,vertexShader:ut.cube_vert,fragmentShader:t,side:un,blending:rs,depthTest:!1,depthWrite:!1})}function fd(i){return er(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function pd(i){return er(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ng=256,md=256,Ug=512,pu=class{constructor(e){this._cubeMapGenerator=new Dl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(oa(6/r),16),Ng),o=Math.min(2*a,md),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Il(a,!1,!1),n.texture.minFilter=on);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Bg());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Ti||e.mapping===Wi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(oa(s),md),Ug);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Il(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Bg(){return er("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var we={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},ai={basic:{uniforms:en([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:en([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new je(0)},envMapIntensity:{value:1}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:en([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:en([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:en([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new je(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:en([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:en([we.points,we.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:en([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:en([we.common,we.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:en([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:en([we.sprite,we.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distance:{uniforms:en([we.common,we.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distance_vert,fragmentShader:ut.distance_frag},shadow:{uniforms:en([we.lights,we.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};ai.physical={uniforms:en([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};var Rl={r:0,b:0,g:0},Og=new ft,Nd=new et;Nd.set(-1,0,0,0,1,0,0,0,1);function Vg(i,e,t,n,s,r){let a=new je(0),o=s===!0?0:1,l,c,u=null,d=0,h=null,f=new WeakMap,g=null;function _(C){let M=C.isScene===!0?C.background:null;if(M&&M.isTexture){let x=M.mapping;(x===Ti||x===Wi||x===jr||x===ea)&&C.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=p(C):M=e.get(M)}return M}function p(C){let M=C.background,x=f.get(C);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(C,x));let b=C.backgroundBlurriness;if(x.texture!==M||x.version!==M.pmremVersion||x.blurriness!==b){let I=M.image;if(!(I&&(M.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;g===null&&(g=new pu(i)),x.renderTarget=g.fromTexture(M,b,x.renderTarget),x.texture!==M&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),M.addEventListener("dispose",x.onTextureDispose),x.texture=M),x.version=M.pmremVersion,x.blurriness=b}return x.renderTarget.texture}function m(C){let M=!1,x=_(C);x===null?w(a,o):x&&x.isColor&&(w(x,1),M=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(C,M){let x=_(M);x&&x.isCubeTexture?(c===void 0&&(c=new Lt(new vn(1,1,1),new Zt({name:"BackgroundCubeMaterial",uniforms:hs(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Og.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Nd),c.material.toneMapped=dt.getTransfer(x.colorSpace)!==vt,(u!==x||d!==x.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,h=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Lt(new bn(2,2),new Zt({name:"BackgroundMaterial",uniforms:hs(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=dt.getTransfer(x.colorSpace)!==vt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,d=x.version,h=i.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function w(C,M){C.getRGB(Rl,iu(i)),t.buffers.color.setClear(Rl.r,Rl.g,Rl.b,M,r)}function A(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(C,M=1){a.set(C),o=M,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(C){o=C,w(a,o)},render:m,addToRenderList:v,dispose:A}}function Hg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(U,O,F,G,q){let K=!1,J=d(U,G,F,O);r!==J&&(r=J,c(r.object)),K=f(U,G,F,q),K&&g(U,G,F,q),q!==null&&e.update(q,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,A(U,O,F,G),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return i.createVertexArray()}function c(U){return i.bindVertexArray(U)}function u(U){return i.deleteVertexArray(U)}function d(U,O,F,G){let q=G.wireframe===!0,K=n[O.id];K===void 0&&(K={},n[O.id]=K);let J=U.isInstancedMesh===!0?U.id:0,$=K[J];$===void 0&&($={},K[J]=$);let Y=$[F.id];Y===void 0&&(Y={},$[F.id]=Y);let ee=Y[q];return ee===void 0&&(ee=h(l()),Y[q]=ee),ee}function h(U){let O=[],F=[],G=[];for(let q=0;q<t;q++)O[q]=0,F[q]=0,G[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:F,attributeDivisors:G,object:U,attributes:{},index:null}}function f(U,O,F,G){let q=r.attributes,K=O.attributes,J=0,$=F.getAttributes();for(let Y in $)if($[Y].location>=0){let he=q[Y],Ce=K[Y];if(Ce===void 0&&(Y==="instanceMatrix"&&U.instanceMatrix&&(Ce=U.instanceMatrix),Y==="instanceColor"&&U.instanceColor&&(Ce=U.instanceColor)),he===void 0||he.attribute!==Ce||Ce&&he.data!==Ce.data)return!0;J++}return r.attributesNum!==J||r.index!==G}function g(U,O,F,G){let q={},K=O.attributes,J=0,$=F.getAttributes();for(let Y in $)if($[Y].location>=0){let he=K[Y];he===void 0&&(Y==="instanceMatrix"&&U.instanceMatrix&&(he=U.instanceMatrix),Y==="instanceColor"&&U.instanceColor&&(he=U.instanceColor));let Ce={};Ce.attribute=he,he&&he.data&&(Ce.data=he.data),q[Y]=Ce,J++}r.attributes=q,r.attributesNum=J,r.index=G}function _(){let U=r.newAttributes;for(let O=0,F=U.length;O<F;O++)U[O]=0}function p(U){m(U,0)}function m(U,O){let F=r.newAttributes,G=r.enabledAttributes,q=r.attributeDivisors;F[U]=1,G[U]===0&&(i.enableVertexAttribArray(U),G[U]=1),q[U]!==O&&(i.vertexAttribDivisor(U,O),q[U]=O)}function v(){let U=r.newAttributes,O=r.enabledAttributes;for(let F=0,G=O.length;F<G;F++)O[F]!==U[F]&&(i.disableVertexAttribArray(F),O[F]=0)}function w(U,O,F,G,q,K,J){J===!0?i.vertexAttribIPointer(U,O,F,q,K):i.vertexAttribPointer(U,O,F,G,q,K)}function A(U,O,F,G){_();let q=G.attributes,K=F.getAttributes(),J=O.defaultAttributeValues;for(let $ in K){let Y=K[$];if(Y.location>=0){let ee=q[$];if(ee===void 0&&($==="instanceMatrix"&&U.instanceMatrix&&(ee=U.instanceMatrix),$==="instanceColor"&&U.instanceColor&&(ee=U.instanceColor)),ee!==void 0){let he=ee.normalized,Ce=ee.itemSize,Qe=e.get(ee);if(Qe===void 0)continue;let Q=Qe.buffer,be=Qe.type,Ae=Qe.bytesPerElement,Ge=be===i.INT||be===i.UNSIGNED_INT||ee.gpuType===ko;if(ee.isInterleavedBufferAttribute){let Me=ee.data,ke=Me.isInterleavedBuffer===!0?Me.stride:Me.itemSize,At=ee.offset;if(Me.isInstancedInterleavedBuffer||Me.isInstancedBufferAttribute){for(let ze=0;ze<Y.locationSize;ze++)m(Y.location+ze,Me.meshPerAttribute);U.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let ze=0;ze<Y.locationSize;ze++)p(Y.location+ze);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let ze=0;ze<Y.locationSize;ze++)w(Y.location+ze,Ce/Y.locationSize,be,he,ke*Ae,(At+Ce/Y.locationSize*ze)*Ae,Ge)}else{if(ee.isInstancedBufferAttribute){for(let Me=0;Me<Y.locationSize;Me++)m(Y.location+Me,ee.meshPerAttribute);U.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let Me=0;Me<Y.locationSize;Me++)p(Y.location+Me);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let Me=0;Me<Y.locationSize;Me++)w(Y.location+Me,Ce/Y.locationSize,be,he,Ce*Ae,Ce/Y.locationSize*Me*Ae,Ge)}}else if(J!==void 0){let he=J[$];if(he!==void 0)switch(he.length){case 2:i.vertexAttrib2fv(Y.location,he);break;case 3:i.vertexAttrib3fv(Y.location,he);break;case 4:i.vertexAttrib4fv(Y.location,he);break;default:i.vertexAttrib1fv(Y.location,he)}}}}v()}function C(){I();for(let U in n){let O=n[U];for(let F in O){let G=O[F];for(let q in G){let K=G[q];for(let J in K)u(K[J].object),delete K[J];delete G[q]}}delete n[U]}}function M(U){if(n[U.id]===void 0)return;let O=n[U.id];for(let F in O){let G=O[F];for(let q in G){let K=G[q];for(let J in K)u(K[J].object),delete K[J];delete G[q]}}delete n[U.id]}function x(U){for(let O in n){let F=n[O];for(let G in F){let q=F[G];if(q[U.id]===void 0)continue;let K=q[U.id];for(let J in K)u(K[J].object),delete K[J];delete q[U.id]}}}function b(U){for(let O in n){let F=n[O],G=U.isInstancedMesh===!0?U.id:0,q=F[G];if(q!==void 0){for(let K in q){let J=q[K];for(let $ in J)u(J[$].object),delete J[$];delete q[K]}delete F[G],Object.keys(F).length===0&&delete n[O]}}}function I(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:R,dispose:C,releaseStatesOfGeometry:M,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:p,disableUnusedAttributes:v}}function Gg(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function zg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Wn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let b=x===En&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==pn&&x!==Tn&&!b&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&($e("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&$e("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&$e("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:A,maxSamples:C,samples:M}}function kg(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Sn,o=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||s;return s=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let g=d.clippingPlanes,_=d.clipIntersection,p=d.clipShadows,m=i.get(d);if(!s||g===null||g.length===0||r&&!p)r?u(null):c();else{let v=r?0:n,w=v*4,A=m.clippingState||null;l.value=A,A=u(g,h,w,f);for(let C=0;C!==w;++C)A[C]=t[C];m.clippingState=A,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,g){let _=d!==null?d.length:0,p=null;if(_!==0){if(p=l.value,g!==!0||p===null){let m=f+_*4,v=h.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let w=0,A=f;w!==_;++w,A+=4)a.copy(d[w]).applyMatrix4(v,o),a.normal.toArray(p,A),p[A+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}var gd=256,Wg=3,Xg=20,Ud=256,Bd=16,qg=3,Yg=new N,Jg=new je,js=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Dl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Yg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(Jg));let p=new Js(n,s,u);return p.position.copy(o),p.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=g,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(gd,oa(e))}_fromTexture(e,t){e.mapping===Ti||e.mapping===Wi?this._setSize(e.image.length===0?gd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Il(e,!1,!1),n=Math.log2(e)-Wg;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Il(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Zg(),this._integrationMaterial=$g());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Bd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-qg)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Ud*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Kg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Zg(){return er("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ud}u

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
	`)}function $g(){return er("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Bd}},`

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
	`)}function Kg(){return er("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Xg}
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
	`)}function Qg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===jr||f===ea)if(e.has(h)){let g=e.get(h).texture;return o(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let _=new ua(g.height);return _.fromEquirectangularTexture(i,h),e.set(h,_),h.addEventListener("dispose",c),o(_.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,g=f===jr||f===ea,_=f===Ti||f===Wi;if(g||_){let p=t.get(h),m=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new js(i)),p=g?n.fromEquirectangular(h,p):n.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),p.texture;if(p!==void 0)return p.texture;{let v=h.image;return g&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new js(i)),p=g?n.fromEquirectangular(h):n.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),h.addEventListener("dispose",u),p.texture):null}}}return h}function o(h,f){return f===jr?h.mapping=Ti:f===ea&&(h.mapping=Wi),h}function l(h){let f=0,g=6;for(let _=0;_<g;_++)h[_]!==void 0&&f++;return f===g}function c(h){let f=h.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function jg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&In("WebGLRenderer: "+n+" extension not supported."),s}}}function ex(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let _=r.get(g);_&&(e.remove(_),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function u(g){let _=g.attributes;for(let p in _)e.update(_[p],i.ARRAY_BUFFER)}function d(g){let _=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let v=_!==null?_.count:p.count-1,w=p.count>=65535?Rr:Cr,A=new w(Math.ceil(v/3)*6,1),C=A.array;if(_!==null){let x=_.array;m=_.version;for(let b=0,I=0;b<v;b+=3){let R=x[b+0],U=x[b+1],O=x[b+2];C[I++]=R,C[I++]=U,C[I++]=U,C[I++]=O,C[I++]=O,C[I++]=R}}else{m=p.version;for(let x=0,b=0;x<v;x+=3){let I=x+0,R=x+1,U=x+2;C[b++]=I,C[b++]=R,C[b++]=R,C[b++]=U,C[b++]=U,C[b++]=I}}A.version=m;let M=r.get(g);M&&e.remove(M),r.set(g,A)}function h(g){let _=r.get(g);if(_){let p=g.index;p!==null&&_.version<p.version&&d(g)}else d(g);return r.get(g)}function f(){for(let g in s){let _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function tx(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){i.drawElements(n,h,r,d*a),t.update(h,n,1)}function c(d,h,f){f!==0&&(i.drawElementsInstanced(n,h,r,d*a,f),t.update(h,n,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,f);let _=0;for(let p=0;p<f;p++)_+=h[p];t.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function nx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ze("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function ix(i,e,t){let n=new WeakMap,s=new bt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==d){let I=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",I)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],w=0;f===!0&&(w=1),g===!0&&(w=2),_===!0&&(w=3);let A=o.attributes.position.count*w,C=1;A>e.maxTextureSize&&(C=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);let M=new Float32Array(A*C*4*d),x=new Ar(M,A,C,d);x.type=Tn,x.needsUpdate=!0;let b=w*4;for(let R=0;R<d;R++){let U=p[R],O=m[R],F=v[R],G=A*C*4*R;for(let q=0;q<U.count;q++){let K=q*b;f===!0&&(s.fromBufferAttribute(U,q),M[G+K+0]=s.x,M[G+K+1]=s.y,M[G+K+2]=s.z,M[G+K+3]=0),g===!0&&(s.fromBufferAttribute(O,q),M[G+K+4]=s.x,M[G+K+5]=s.y,M[G+K+6]=s.z,M[G+K+7]=0),_===!0&&(s.fromBufferAttribute(F,q),M[G+K+8]=s.x,M[G+K+9]=s.y,M[G+K+10]=s.z,M[G+K+11]=F.itemSize===4?s.w:1)}}h={count:d,texture:x,size:new ue(A,C)},n.set(o,h),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function sx(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var rx={[Nc]:"LINEAR_TONE_MAPPING",[Uc]:"REINHARD_TONE_MAPPING",[Bc]:"CINEON_TONE_MAPPING",[Qr]:"ACES_FILMIC_TONE_MAPPING",[Vc]:"AGX_TONE_MAPPING",[Hc]:"NEUTRAL_TONE_MAPPING",[Oc]:"CUSTOM_TONE_MAPPING"};function ax(i,e,t,n,s,r){let a=new cn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Gt;u.setAttribute("position",new pt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new pt([0,2,0,0,2,0],2));let d=new wo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Lt(u,d),f=new $r(-1,1,1,-1,0,1),g=null,_=null,p=!1,m,v=null,w=[],A=!1,C=performance.now();this.setSize=function(M,x){a.setSize(M,x),o!==null&&o.setSize(M,x),l!==null&&l.setSize(M,x);for(let b=0;b<w.length;b++){let I=w[b];I.setSize&&I.setSize(M,x)}},this.setEffects=function(M){w=M,A=w.length>0&&w[0].isRenderPass===!0;let x=a.width,b=a.height;w.length>0&&o===null&&(o=new cn(x,b,{type:En,depthBuffer:!1,stencilBuffer:!1}),l=new cn(x,b,{type:En,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&w.some(R=>R.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new vi(x,b),r===!0&&(c.format=si,c.type=cs)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let R=0;R<w.length;R++){let U=w[R];U.setSize&&U.setSize(x,b),I&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(M,x){if(p||M.toneMapping===ii&&w.length===0)return!1;if(v=x,x!==null){let b=x.width,I=x.height;(a.width!==b||a.height!==I)&&this.setSize(b,I)}return A===!1&&M.setRenderTarget(a),m=M.toneMapping,M.toneMapping=ii,!0},this.hasRenderPass=function(){return A},this.end=function(M){M.toneMapping=m,p=!0;let x=performance.now(),b=(x-C)/1e3;C=x;let I=a,R=o;for(let U=0;U<w.length;U++){let O=w[U];O.enabled!==!1&&(O.render(M,R,I,b),O.needsSwap!==!1&&(I=R,R=R===o?l:o))}if(g!==M.outputColorSpace||_!==M.toneMapping){g=M.outputColorSpace,_=M.toneMapping,d.defines={},dt.getTransfer(g)===vt&&(d.defines.SRGB_TRANSFER="");let U=rx[_];U&&(d.defines[U]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=I.texture,M.setRenderTarget(v),M.render(h,f),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Od=new ln,Vd=new vi(1,1),Hd=new Nr(1),Gd=new Ar,zd=new yo,kd=new Lr,xd=[],_d=[],yd=new Float32Array(16),Sd=new Float32Array(9),vd=new Float32Array(4);function tr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=xd[s];if(r===void 0&&(r=new Float32Array(s),xd[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function kt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Wt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Fl(i,e){let t=_d[e];t===void 0&&(t=new Int32Array(e),_d[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function ox(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function lx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2fv(this.addr,e),Wt(t,e)}}function cx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kt(t,e))return;i.uniform3fv(this.addr,e),Wt(t,e)}}function ux(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4fv(this.addr,e),Wt(t,e)}}function hx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(kt(t,n))return;vd.set(n),i.uniformMatrix2fv(this.addr,!1,vd),Wt(t,n)}}function dx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(kt(t,n))return;Sd.set(n),i.uniformMatrix3fv(this.addr,!1,Sd),Wt(t,n)}}function fx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(kt(t,n))return;yd.set(n),i.uniformMatrix4fv(this.addr,!1,yd),Wt(t,n)}}function px(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function mx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2iv(this.addr,e),Wt(t,e)}}function gx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3iv(this.addr,e),Wt(t,e)}}function xx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4iv(this.addr,e),Wt(t,e)}}function _x(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function yx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2uiv(this.addr,e),Wt(t,e)}}function Sx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3uiv(this.addr,e),Wt(t,e)}}function vx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4uiv(this.addr,e),Wt(t,e)}}function Nl(i){return i.version===0&&(i.compareFunction=Kc,i.needsUpdate=!0),i}function Mx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Nl(Vd):r=Od,t.setTexture2D(e||r,s)}function bx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||zd,s)}function Ax(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Nl(Hd):r=kd,t.setTextureCube(e||r,s)}function Tx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Gd,s)}function Ex(i){switch(i){case 5126:return ox;case 35664:return lx;case 35665:return cx;case 35666:return ux;case 35674:return hx;case 35675:return dx;case 35676:return fx;case 5124:case 35670:return px;case 35667:case 35671:return mx;case 35668:case 35672:return gx;case 35669:case 35673:return xx;case 5125:return _x;case 36294:return yx;case 36295:return Sx;case 36296:return vx;case 35678:case 36198:case 36298:case 36306:case 35682:return Mx;case 35679:case 36299:case 36307:return bx;case 35680:case 36300:case 36308:case 36293:return Ax;case 36289:case 36303:case 36311:case 36292:return Tx}}function wx(i,e){i.uniform1fv(this.addr,e)}function Cx(i,e){let t=tr(e,this.size,2);i.uniform2fv(this.addr,t)}function Rx(i,e){let t=tr(e,this.size,3);i.uniform3fv(this.addr,t)}function Px(i,e){let t=tr(e,this.size,4);i.uniform4fv(this.addr,t)}function Dx(i,e){let t=tr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ix(i,e){let t=tr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Lx(i,e){let t=tr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Fx(i,e){i.uniform1iv(this.addr,e)}function Nx(i,e){i.uniform2iv(this.addr,e)}function Ux(i,e){i.uniform3iv(this.addr,e)}function Bx(i,e){i.uniform4iv(this.addr,e)}function Ox(i,e){i.uniform1uiv(this.addr,e)}function Vx(i,e){i.uniform2uiv(this.addr,e)}function Hx(i,e){i.uniform3uiv(this.addr,e)}function Gx(i,e){i.uniform4uiv(this.addr,e)}function zx(i,e,t){let n=this.cache,s=e.length,r=Fl(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Nl(Vd):a=Od;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function kx(i,e,t){let n=this.cache,s=e.length,r=Fl(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||zd,r[a])}function Wx(i,e,t){let n=this.cache,s=e.length,r=Fl(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Nl(Hd):a=kd;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Xx(i,e,t){let n=this.cache,s=e.length,r=Fl(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Gd,r[a])}function qx(i){switch(i){case 5126:return wx;case 35664:return Cx;case 35665:return Rx;case 35666:return Px;case 35674:return Dx;case 35675:return Ix;case 35676:return Lx;case 5124:case 35670:return Fx;case 35667:case 35671:return Nx;case 35668:case 35672:return Ux;case 35669:case 35673:return Bx;case 5125:return Ox;case 36294:return Vx;case 36295:return Hx;case 36296:return Gx;case 35678:case 36198:case 36298:case 36306:case 35682:return zx;case 35679:case 36299:case 36307:return kx;case 35680:case 36300:case 36308:case 36293:return Wx;case 36289:case 36303:case 36311:case 36292:return Xx}}var mu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ex(t.type)}},gu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=qx(t.type)}},xu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},du=/(\w+)(\])?(\[|\.)?/g;function Md(i,e){i.seq.push(e),i.map[e.id]=e}function Yx(i,e,t){let n=i.name,s=n.length;for(du.lastIndex=0;;){let r=du.exec(n),a=du.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Md(t,c===void 0?new mu(o,i,e):new gu(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new xu(o),Md(t,d)),t=d}}}var Qs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Yx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function bd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Jx=37297,Zx=0;function $x(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Ad=new et;function Kx(i){dt._getMatrix(Ad,dt.workingColorSpace,i);let e=`mat3( ${Ad.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(i)){case Mr:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return $e("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Td(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+$x(i.getShaderSource(e),o)}else return r}function Qx(i,e){let t=Kx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var jx={[Nc]:"Linear",[Uc]:"Reinhard",[Bc]:"Cineon",[Qr]:"ACESFilmic",[Vc]:"AgX",[Hc]:"Neutral",[Oc]:"Custom"};function e_(i,e){let t=jx[e];return t===void 0?($e("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Pl=new N;function t_(){dt.getLuminanceCoefficients(Pl);let i=Pl.x.toFixed(4),e=Pl.y.toFixed(4),t=Pl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function n_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ca).join(`
`)}function i_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function s_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ca(i){return i!==""}function Ed(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function wd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var r_=/^[ \t]*#include +<([\w\d./]+)>/gm;function _u(i){return i.replace(r_,a_)}function a_(i,e){let t=ut[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return _u(t)}var o_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cd(i){return i.replace(o_,l_)}function l_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Rd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var c_={[Kr]:"SHADOWMAP_TYPE_PCF",[Zs]:"SHADOWMAP_TYPE_VSM"};function u_(i){return c_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var h_={[Wi]:"ENVMAP_MODE_REFRACTION"};function d_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":h_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var f_={[Fc]:"ENVMAP_BLENDING_MULTIPLY",[zh]:"ENVMAP_BLENDING_MIX",[kh]:"ENVMAP_BLENDING_ADD"};function p_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":f_[i.combine]||"ENVMAP_BLENDING_NONE"}function m_(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=u_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=d_(t),d=p_(t),h=n_(t),f=i_(r),g=s.createProgram(),_,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ca).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ca).join(`
`),p.length>0&&(p+=`
`)):(_=[Rd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ca).join(`
`),p=[Rd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ii?"#define TONE_MAPPING":"",t.toneMapping!==ii?ut.tonemapping_pars_fragment:"",t.toneMapping!==ii?e_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,Qx("linearToOutputTexel",t.outputColorSpace),t_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ca).join(`
`)),a=_u(a),a=Ed(a,t),a=wd(a,t),o=_u(o),o=Ed(o,t),o=wd(o,t),a=Cd(a),o=Cd(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",t.glslVersion===Qc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Qc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=m+_+a,w=m+p+o,A=bd(s,s.VERTEX_SHADER,v),C=bd(s,s.FRAGMENT_SHADER,w);s.attachShader(g,A),s.attachShader(g,C),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function M(R){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(g)||"",O=s.getShaderInfoLog(A)||"",F=s.getShaderInfoLog(C)||"",G=U.trim(),q=O.trim(),K=F.trim(),J=!0,$=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,A,C);else{let Y=Td(s,A,"vertex"),ee=Td(s,C,"fragment");Ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+G+`
`+Y+`
`+ee)}else G!==""?$e("WebGLProgram: Program Info Log:",G):(q===""||K==="")&&($=!1);$&&(R.diagnostics={runnable:J,programLog:G,vertexShader:{log:q,prefix:_},fragmentShader:{log:K,prefix:p}})}s.deleteShader(A),s.deleteShader(C),x=new Qs(s,g),b=s_(s,g)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let b;this.getAttributes=function(){return b===void 0&&M(this),b};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(g,Jx)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Zx++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=A,this.fragmentShader=C,this}var g_=0,yu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Su(e),t.set(e,n)),n}},Su=class{constructor(e){this.id=g_++,this.code=e,this.usedTimes=0}};function x_(i){return i===Xi||i===ra||i===aa}function __(i,e,t,n,s,r){let a=new Tr,o=new yu,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,b,I,R,U,O){let F=R.fog,G=U.geometry,q=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,K=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,J=e.get(x.envMap||q,K),$=h[x.type],Y=n.precision;x.precision!==null&&(Y=n.getMaxPrecision(x.precision),Y!==x.precision&&$e("WebGLProgram.getParameters:",x.precision,"not supported, using",Y,"instead."));let ee=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,he=ee!==void 0?ee.length:0,Ce=0;G.morphAttributes.position!==void 0&&(Ce=1),G.morphAttributes.normal!==void 0&&(Ce=2),G.morphAttributes.color!==void 0&&(Ce=3);let Qe,Q,be,Ae;if($){let re=ai[$];Qe=re.vertexShader,Q=re.fragmentShader}else{Qe=x.vertexShader,Q=x.fragmentShader;let re=o.getVertexShaderStage(x),De=o.getFragmentShaderStage(x);o.update(x,re,De),be=re.id,Ae=De.id}let Ge=i.getRenderTarget(),Me=i.state.buffers.depth.getReversed(),ke=U.isInstancedMesh===!0,At=U.isBatchedMesh===!0,ze=!!x.map,at=!!x.matcap,Oe=!!J,ie=Oe&&J.isPMREMTexture===!0,fe=!!x.aoMap,de=!!x.lightMap,Re=!!x.bumpMap&&x.wireframe===!1,ve=!!x.normalMap,qe=!!x.displacementMap,Fe=!!x.emissiveMap,ot=!!x.metalnessMap,ct=!!x.roughnessMap,gt=x.anisotropy>0,L=x.clearcoat>0,It=x.diffuseRoughness>0,nt=x.dispersion>0,yt=x.retroreflectivity>0,pe=x.iridescence>0,xt=x.sheen>0,Ne=x.transmission>0,Ve=gt&&!!x.anisotropyMap,E=L&&!!x.clearcoatMap,y=L&&!!x.clearcoatNormalMap,z=L&&!!x.clearcoatRoughnessMap,oe=It&&!!x.diffuseRoughnessMap,se=pe&&!!x.iridescenceMap,me=pe&&!!x.iridescenceThicknessMap,ye=xt&&!!x.sheenColorMap,te=xt&&!!x.sheenRoughnessMap,ne=!!x.specularMap,ge=!!x.specularColorMap,Pe=!!x.specularIntensityMap,P=Ne&&!!x.transmissionMap,j=Ne&&!!x.thicknessMap,le=!!x.gradientMap,T=!!x.alphaMap,k=x.alphaTest>0,V=!!x.alphaHash,X=!!x.extensions,B=ii;x.toneMapped&&(Ge===null||Ge.isXRRenderTarget===!0)&&(B=i.toneMapping);let ae=ie?J.isCompressedCubeTexture?J.image[0].mipmaps:J.mipmaps:null,ce={shaderID:$,shaderType:x.type,shaderName:x.name,vertexShader:Qe,fragmentShader:Q,defines:x.defines,customVertexShaderID:be,customFragmentShaderID:Ae,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:Y,batching:At,batchingColor:At&&U._colorsTexture!==null,instancing:ke,instancingColor:ke&&U.instanceColor!==null,instancingMorph:ke&&U.morphTexture!==null,outputColorSpace:Ge===null?i.outputColorSpace:Ge.isXRRenderTarget===!0?Ge.texture.colorSpace:dt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ze,matcap:at,envMap:Oe,envMapMode:Oe&&J.mapping,envMapPMREM:ie,envMapMaxLod:ie?ae.length-1:null,envMapSize:ie?ae[0].width:null,aoMap:fe,lightMap:de,bumpMap:Re,normalMap:ve,displacementMap:qe,emissiveMap:Fe,normalMapObjectSpace:ve&&x.normalMapType===qh,normalMapTangentSpace:ve&&x.normalMapType===El,packedNormalMap:ve&&x.normalMapType===El&&x_(x.normalMap.format),metalnessMap:ot,roughnessMap:ct,anisotropy:gt,anisotropyMap:Ve,clearcoat:L,clearcoatMap:E,clearcoatNormalMap:y,clearcoatRoughnessMap:z,diffuseRoughness:It,diffuseRoughnessMap:oe,dispersion:nt,retroreflection:yt,iridescence:pe,iridescenceMap:se,iridescenceThicknessMap:me,sheen:xt,sheenColorMap:ye,sheenRoughnessMap:te,specularMap:ne,specularColorMap:ge,specularIntensityMap:Pe,transmission:Ne,transmissionMap:P,thicknessMap:j,gradientMap:le,opaque:x.transparent===!1&&x.blending===$s&&x.alphaToCoverage===!1,alphaMap:T,alphaTest:k,alphaHash:V,combine:x.combine,mapUv:ze&&f(x.map.channel),aoMapUv:fe&&f(x.aoMap.channel),lightMapUv:de&&f(x.lightMap.channel),bumpMapUv:Re&&f(x.bumpMap.channel),normalMapUv:ve&&f(x.normalMap.channel),displacementMapUv:qe&&f(x.displacementMap.channel),emissiveMapUv:Fe&&f(x.emissiveMap.channel),metalnessMapUv:ot&&f(x.metalnessMap.channel),roughnessMapUv:ct&&f(x.roughnessMap.channel),anisotropyMapUv:Ve&&f(x.anisotropyMap.channel),clearcoatMapUv:E&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:se&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:me&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:te&&f(x.sheenRoughnessMap.channel),specularMapUv:ne&&f(x.specularMap.channel),specularColorMapUv:ge&&f(x.specularColorMap.channel),specularIntensityMapUv:Pe&&f(x.specularIntensityMap.channel),transmissionMapUv:P&&f(x.transmissionMap.channel),thicknessMapUv:j&&f(x.thicknessMap.channel),alphaMapUv:T&&f(x.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(ve||gt),vertexNormals:!!G.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!G.attributes.uv&&(ze||T),fog:!!F,useFog:x.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||G.attributes.normal===void 0&&ve===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Me,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:Ce,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(re=>re.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:B,decodeVideoTexture:ze&&x.map.isVideoTexture===!0&&dt.getTransfer(x.map.colorSpace)===vt,decodeVideoTextureEmissive:Fe&&x.emissiveMap.isVideoTexture===!0&&dt.getTransfer(x.emissiveMap.colorSpace)===vt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===fn,flipSided:x.side===un,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:X&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(X&&x.extensions.multiDraw===!0||At)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ce.vertexUv1s=l.has(1),ce.vertexUv2s=l.has(2),ce.vertexUv3s=l.has(3),l.clear(),ce}function _(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)b.push(I),b.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(p(b,x),m(b,x)),b.push(x.customProgramCacheKey),b.join()}function p(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function m(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let b=h[x.type],I;if(b){let R=ai[b];I=Cl.clone(R.uniforms)}else I=x.uniforms;return I}function w(x,b){let I=u.get(b);return I!==void 0?++I.usedTimes:(I=new m_(i,b,x,s),c.push(I),u.set(b,I)),I}function A(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function C(x){o.remove(x)}function M(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:v,acquireProgram:w,releaseProgram:A,releaseShaderCache:C,programs:c,dispose:M}}function y_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function S_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Pd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Dd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,g,_,p,m){let v=i[e];return v===void 0?(v={id:h.id,object:h,geometry:f,material:g,materialVariant:a(h),groupOrder:_,renderOrder:h.renderOrder,z:p,group:m},i[e]=v):(v.id=h.id,v.object=h,v.geometry=f,v.material=g,v.materialVariant=a(h),v.groupOrder=_,v.renderOrder=h.renderOrder,v.z=p,v.group=m),e++,v}function l(h,f,g,_,p,m,v){v.reversedDepth===!0&&(p=-p);let w=o(h,f,g,_,p,m);g.transmission>0?n.push(w):g.transparent===!0?s.push(w):t.push(w)}function c(h,f,g,_,p,m){let v=o(h,f,g,_,p,m);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):t.unshift(v)}function u(h,f){t.length>1&&t.sort(h||S_),n.length>1&&n.sort(f||Pd),s.length>1&&s.sort(f||Pd)}function d(){for(let h=e,f=i.length;h<f;h++){let g=i[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function v_(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Dd,i.set(n,[a])):s>=r.length?(a=new Dd,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function M_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new je};break;case"SpotLight":t={position:new N,direction:new N,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function b_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var A_=0;function T_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function E_(i){let e=new M_,t=b_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new ft,a=new ft;function o(c){let u=0,d=0,h=0,f=0,g=0,_=0,p=0,m=0,v=0,w=0,A=0,C=0,M=0,x=0,b=0,I=0;c.sort(T_);for(let U=0,O=c.length;U<O;U++){let F=c[U],G=F.color,q=F.intensity,K=F.distance,J=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===Xi?J=F.shadow.map.texture:J=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)u+=G.r*q,d+=G.g*q,h+=G.b*q;else if(F.isSunLight){let $=e.get(F);if($.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let Y=F.shadow,ee=t.get(F);ee.shadowIntensity=Y.intensity,ee.shadowBias=Y.bias,ee.shadowNormalBias=Y.normalBias,ee.shadowRadius=Y.radius,ee.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[g]=ee,n.sunShadowMap[g]=J;let he=Y.getViewportCount();for(let Ce=0;Ce<he;Ce++)n.sunShadowMatrix[_+Ce]=Y.getMatrix(Ce),n.sunShadowCascade[_+Ce]=Y._cascadeData[Ce];_+=he,g++}n.sun[f]=$,f++}else if(F.isDirectionalLight){let $=e.get(F);if($.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let Y=F.shadow,ee=t.get(F);ee.shadowIntensity=Y.intensity,ee.shadowBias=Y.bias,ee.shadowNormalBias=Y.normalBias,ee.shadowRadius=Y.radius,ee.shadowMapSize=Y.mapSize,n.directionalShadow[p]=ee,n.directionalShadowMap[p]=J,n.directionalShadowMatrix[p]=F.shadow.matrix,C++}n.directional[p]=$,p++}else if(F.isSpotLight){let $=e.get(F);$.position.setFromMatrixPosition(F.matrixWorld),$.color.copy(G).multiplyScalar(q),$.distance=K,$.coneCos=Math.cos(F.angle),$.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),$.decay=F.decay,n.spot[v]=$;let Y=F.shadow;if(F.map&&(n.spotLightMap[b]=F.map,b++,Y.updateMatrices(F),F.castShadow&&I++),n.spotLightMatrix[v]=Y.matrix,F.castShadow){let ee=t.get(F);ee.shadowIntensity=Y.intensity,ee.shadowBias=Y.bias,ee.shadowNormalBias=Y.normalBias,ee.shadowRadius=Y.radius,ee.shadowMapSize=Y.mapSize,n.spotShadow[v]=ee,n.spotShadowMap[v]=J,x++}v++}else if(F.isRectAreaLight){let $=e.get(F);$.color.copy(G).multiplyScalar(q),$.halfWidth.set(F.width*.5,0,0),$.halfHeight.set(0,F.height*.5,0),n.rectArea[w]=$,w++}else if(F.isPointLight){let $=e.get(F);if($.color.copy(F.color).multiplyScalar(F.intensity),$.distance=F.distance,$.decay=F.decay,F.castShadow){let Y=F.shadow,ee=t.get(F);ee.shadowIntensity=Y.intensity,ee.shadowBias=Y.bias,ee.shadowNormalBias=Y.normalBias,ee.shadowRadius=Y.radius,ee.shadowMapSize=Y.mapSize,ee.shadowCameraNear=Y.camera.near,ee.shadowCameraFar=Y.camera.far,n.pointShadow[m]=ee,n.pointShadowMap[m]=J,n.pointShadowMatrix[m]=F.shadow.matrix,M++}n.point[m]=$,m++}else if(F.isHemisphereLight){let $=e.get(F);$.skyColor.copy(F.color).multiplyScalar(q),$.groundColor.copy(F.groundColor).multiplyScalar(q),n.hemi[A]=$,A++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=we.LTC_FLOAT_1,n.rectAreaLTC2=we.LTC_FLOAT_2):(n.rectAreaLTC1=we.LTC_HALF_1,n.rectAreaLTC2=we.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let R=n.hash;(R.sunLength!==f||R.directionalLength!==p||R.pointLength!==m||R.spotLength!==v||R.rectAreaLength!==w||R.hemiLength!==A||R.numSunShadows!==g||R.numDirectionalShadows!==C||R.numPointShadows!==M||R.numSpotShadows!==x||R.numSpotMaps!==b)&&(n.sun.length=f,n.directional.length=p,n.spot.length=v,n.rectArea.length=w,n.point.length=m,n.hemi.length=A,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-I,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=I,R.sunLength=f,R.directionalLength=p,R.pointLength=m,R.spotLength=v,R.rectAreaLength=w,R.hemiLength=A,R.numSunShadows=g,R.numDirectionalShadows=C,R.numPointShadows=M,R.numSpotShadows=x,R.numSpotMaps=b,n.version=A_++)}function l(c,u){let d=0,h=0,f=0,g=0,_=0,p=0,m=u.matrixWorldInverse;for(let v=0,w=c.length;v<w;v++){let A=c[v];if(A.isSunLight){let C=n.sun[d];C.direction.setFromMatrixPosition(A.matrixWorld),C.direction.transformDirection(m),d++}else if(A.isDirectionalLight){let C=n.directional[h];C.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(m),h++}else if(A.isSpotLight){let C=n.spot[g];C.position.setFromMatrixPosition(A.matrixWorld),C.position.applyMatrix4(m),C.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(m),g++}else if(A.isRectAreaLight){let C=n.rectArea[_];C.position.setFromMatrixPosition(A.matrixWorld),C.position.applyMatrix4(m),a.identity(),r.copy(A.matrixWorld),r.premultiply(m),a.extractRotation(r),C.halfWidth.set(A.width*.5,0,0),C.halfHeight.set(0,A.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),_++}else if(A.isPointLight){let C=n.point[f];C.position.setFromMatrixPosition(A.matrixWorld),C.position.applyMatrix4(m),f++}else if(A.isHemisphereLight){let C=n.hemi[p];C.direction.setFromMatrixPosition(A.matrixWorld),C.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function Id(i){let e=new E_(i),t=[],n=[],s=[];function r(d){u.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function w_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Id(i),e.set(s,[o])):r>=a.length?(o=new Id(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var C_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,R_=`uniform sampler2D shadow_pass;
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
}`,P_=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],D_=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Ld=new ft,la=new N,fu=new N;function I_(i,e,t){let n=new Ni,s=new ue,r=new ue,a=new bt,o=new Co,l=new Ro,c={},u=t.maxTextureSize,d={[ki]:un,[un]:ki,[fn]:fn},h=new Zt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:C_,fragmentShader:R_}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let g=new Gt;g.setAttribute("position",new zn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Lt(g,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kr;let m=this.type;this.render=function(M,x,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;this.type===bh&&($e("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Kr);let I=i.getRenderTarget(),R=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),O=i.state;O.setBlending(rs),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let F=m!==this.type;F&&x.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(q=>q.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,q=M.length;G<q;G++){let K=M[G],J=K.shadow;if(J===void 0){$e("WebGLShadowMap:",K,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let $=J.getFrameExtents();s.multiply($),r.copy(J.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/$.x),s.x=r.x*$.x,J.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/$.y),s.y=r.y*$.y,J.mapSize.y=r.y));let Y=i.state.buffers.depth.getReversed();if(J.camera._reversedDepth=Y,J.map===null||F===!0){if(J.map!==null&&(J.map.depthTexture!==null&&(J.map.depthTexture.dispose(),J.map.depthTexture=null),J.map.dispose()),this.type===Zs){if(K.isPointLight){$e("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}J.map=new cn(s.x,s.y,{format:Xi,type:En,minFilter:on,magFilter:on,generateMipmaps:!1}),J.map.texture.name=K.name+".shadowMap",J.map.depthTexture=new vi(s.x,s.y,Tn),J.map.depthTexture.name=K.name+".shadowMapDepth",J.map.depthTexture.format=ei,J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=Pt,J.map.depthTexture.magFilter=Pt}else K.isPointLight?(J.map=new ua(s.x),J.map.depthTexture=new Nr(s.x,kn)):(J.map=new cn(s.x,s.y),J.map.depthTexture=new vi(s.x,s.y,kn)),J.map.depthTexture.name=K.name+".shadowMap",J.map.depthTexture.format=ei,this.type===Kr?(J.map.depthTexture.compareFunction=Y?$c:Zc,J.map.depthTexture.minFilter=on,J.map.depthTexture.magFilter=on):(J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=Pt,J.map.depthTexture.magFilter=Pt);J.camera.updateProjectionMatrix()}J.map.isWebGLCubeRenderTarget!==!0&&(J.map.width!==s.x||J.map.height!==s.y)&&J.map.setSize(s.x,s.y);let ee=J.map.isWebGLCubeRenderTarget?6:J.getViewportCount();K.isPointLight!==!0&&J.updateMatrices(K,b);let he=(J.camera.layers.mask&4294967294)!==0?J.camera.layers:b.layers;for(let Ce=0;Ce<ee;Ce++){let Qe=J.getCamera(Ce);if(K.isPointLight){let Q=J.camera,be=J.matrix,Ae=K.distance||Q.far;Ae!==Q.far&&(Q.far=Ae,Q.updateProjectionMatrix()),la.setFromMatrixPosition(K.matrixWorld),Q.position.copy(la),fu.copy(Q.position),fu.add(P_[Ce]),Q.up.copy(D_[Ce]),Q.lookAt(fu),Q.updateMatrixWorld(),be.makeTranslation(-la.x,-la.y,-la.z),Ld.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),J._frustum.setFromProjectionMatrix(Ld,Q.coordinateSystem,Q.reversedDepth)}if(J.map.isWebGLCubeRenderTarget)i.setRenderTarget(J.map,Ce),i.clear();else{Ce===0&&(i.setRenderTarget(J.map),i.clear());let Q=J.getViewport(Ce);a.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),O.viewport(a)}n=J.getFrustum(Ce),A(x,b,Qe,K,he,this.type)}J.isPointLightShadow!==!0&&this.type===Zs&&v(J,b),J.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(I,R,U)};function v(M,x){let b=e.update(_);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new cn(s.x,s.y,{format:Xi,type:En}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),h.uniforms.shadow_pass.value=M.map.depthTexture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(x,null,b,h,_,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(x,null,b,f,_,null)}function w(M,x,b,I){let R=null,U=b.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(U!==void 0)R=U;else if(R=b.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let O=R.uuid,F=x.uuid,G=c[O];G===void 0&&(G={},c[O]=G);let q=G[F];q===void 0&&(q=R.clone(),G[F]=q,x.addEventListener("dispose",C)),R=q}if(R.visible=x.visible,R.wireframe=x.wireframe,I===Zs?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:d[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let O=i.properties.get(R);O.light=b}return R}function A(M,x,b,I,R,U){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&U===Zs)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,M.matrixWorld);let G=e.update(M),q=M.material;if(Array.isArray(q)){let K=G.groups;for(let J=0,$=K.length;J<$;J++){let Y=K[J],ee=q[Y.materialIndex];if(ee&&ee.visible){let he=w(M,ee,I,U);M.onBeforeShadow(i,M,x,b,G,he,Y),i.renderBufferDirect(b,null,G,he,M,Y),M.onAfterShadow(i,M,x,b,G,he,Y)}}}else if(q.visible){let K=w(M,q,I,U);M.onBeforeShadow(i,M,x,b,G,K,null),i.renderBufferDirect(b,null,G,K,M,null),M.onAfterShadow(i,M,x,b,G,K,null)}}let F=M.children;for(let G=0,q=F.length;G<q;G++)A(F[G],x,b,I,R,U)}function C(M){M.target.removeEventListener("dispose",C);for(let b in c){let I=c[b],R=M.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function L_(i,e){function t(){let P=!1,j=new bt,le=null,T=new bt(0,0,0,0);return{setMask:function(k){le!==k&&!P&&(i.colorMask(k,k,k,k),le=k)},setLocked:function(k){P=k},setClear:function(k,V,X,B,ae){ae===!0&&(k*=B,V*=B,X*=B),j.set(k,V,X,B),T.equals(j)===!1&&(i.clearColor(k,V,X,B),T.copy(j))},reset:function(){P=!1,le=null,T.set(-1,0,0,0)}}}function n(){let P=!1,j=!1,le=null,T=null,k=null;return{setReversed:function(V){if(j!==V){let X=e.get("EXT_clip_control");V?X.clipControlEXT(X.LOWER_LEFT_EXT,X.ZERO_TO_ONE_EXT):X.clipControlEXT(X.LOWER_LEFT_EXT,X.NEGATIVE_ONE_TO_ONE_EXT),j=V;let B=k;k=null,this.setClear(B)}},getReversed:function(){return j},setTest:function(V){V?Me(i.DEPTH_TEST):ke(i.DEPTH_TEST)},setMask:function(V){le!==V&&!P&&(i.depthMask(V),le=V)},setFunc:function(V){if(j&&(V=id[V]),T!==V){switch(V){case oo:i.depthFunc(i.NEVER);break;case lo:i.depthFunc(i.ALWAYS);break;case co:i.depthFunc(i.LESS);break;case Ns:i.depthFunc(i.LEQUAL);break;case uo:i.depthFunc(i.EQUAL);break;case ho:i.depthFunc(i.GEQUAL);break;case fo:i.depthFunc(i.GREATER);break;case po:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}T=V}},setLocked:function(V){P=V},setClear:function(V){k!==V&&(k=V,j&&(V=1-V),i.clearDepth(V))},reset:function(){P=!1,le=null,T=null,k=null,j=!1}}}function s(){let P=!1,j=null,le=null,T=null,k=null,V=null,X=null,B=null,ae=null;return{setTest:function(ce){P||(ce?Me(i.STENCIL_TEST):ke(i.STENCIL_TEST))},setMask:function(ce){j!==ce&&!P&&(i.stencilMask(ce),j=ce)},setFunc:function(ce,re,De){(le!==ce||T!==re||k!==De)&&(i.stencilFunc(ce,re,De),le=ce,T=re,k=De)},setOp:function(ce,re,De){(V!==ce||X!==re||B!==De)&&(i.stencilOp(ce,re,De),V=ce,X=re,B=De)},setLocked:function(ce){P=ce},setClear:function(ce){ae!==ce&&(i.clearStencil(ce),ae=ce)},reset:function(){P=!1,j=null,le=null,T=null,k=null,V=null,X=null,B=null,ae=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,u={},d={},h={},f=new WeakMap,g=[],_=null,p=!1,m=null,v=null,w=null,A=null,C=null,M=null,x=null,b=new je(0,0,0),I=0,R=!1,U=null,O=null,F=null,G=null,q=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,$=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(Y)[1]),J=$>=1):Y.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),J=$>=2);let ee=null,he={},Ce=i.getParameter(i.SCISSOR_BOX),Qe=i.getParameter(i.VIEWPORT),Q=new bt().fromArray(Ce),be=new bt().fromArray(Qe);function Ae(P,j,le,T){let k=new Uint8Array(4),V=i.createTexture();i.bindTexture(P,V),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let X=0;X<le;X++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(j,0,i.RGBA,1,1,T,0,i.RGBA,i.UNSIGNED_BYTE,k):i.texImage2D(j+X,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,k);return V}let Ge={};Ge[i.TEXTURE_2D]=Ae(i.TEXTURE_2D,i.TEXTURE_2D,1),Ge[i.TEXTURE_CUBE_MAP]=Ae(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ge[i.TEXTURE_2D_ARRAY]=Ae(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ge[i.TEXTURE_3D]=Ae(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Me(i.DEPTH_TEST),a.setFunc(Ns),ve(!1),qe(Rc),Me(i.CULL_FACE),de(rs);function Me(P){u[P]!==!0&&(i.enable(P),u[P]=!0)}function ke(P){u[P]!==!1&&(i.disable(P),u[P]=!1)}function At(P,j){return P===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===j&&h[i.READ_FRAMEBUFFER]===j?!1:(i.bindFramebuffer(i.FRAMEBUFFER,j),h[i.DRAW_FRAMEBUFFER]=j,h[i.READ_FRAMEBUFFER]=j,!0):h[P]===j?!1:(i.bindFramebuffer(P,j),h[P]=j,!0)}function ze(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),h[P]||null}function at(P,j){let le=g,T=!1;if(P){le=f.get(j),le===void 0&&(le=[],f.set(j,le));let k=P.textures;if(le.length!==k.length||le[0]!==i.COLOR_ATTACHMENT0){for(let V=0,X=k.length;V<X;V++)le[V]=i.COLOR_ATTACHMENT0+V;le.length=k.length,T=!0}}else le[0]!==i.BACK&&(le[0]=i.BACK,T=!0);T&&i.drawBuffers(le)}function Oe(P){return _!==P?(i.useProgram(P),_=P,!0):!1}let ie={[os]:i.FUNC_ADD,[Th]:i.FUNC_SUBTRACT,[Eh]:i.FUNC_REVERSE_SUBTRACT};ie[wh]=i.MIN,ie[Ch]=i.MAX;let fe={[Rh]:i.ZERO,[Ph]:i.ONE,[Dh]:i.SRC_COLOR,[Ic]:i.SRC_ALPHA,[Bh]:i.SRC_ALPHA_SATURATE,[Nh]:i.DST_COLOR,[Lh]:i.DST_ALPHA,[Ih]:i.ONE_MINUS_SRC_COLOR,[Lc]:i.ONE_MINUS_SRC_ALPHA,[Uh]:i.ONE_MINUS_DST_COLOR,[Fh]:i.ONE_MINUS_DST_ALPHA,[Oh]:i.CONSTANT_COLOR,[Vh]:i.ONE_MINUS_CONSTANT_COLOR,[Hh]:i.CONSTANT_ALPHA,[Gh]:i.ONE_MINUS_CONSTANT_ALPHA};function de(P,j,le,T,k,V,X,B,ae,ce){if(P===rs){p===!0&&(ke(i.BLEND),p=!1);return}if(p===!1&&(Me(i.BLEND),p=!0),P!==Ah){if(P!==m||ce!==R){if((v!==os||C!==os)&&(i.blendEquation(i.FUNC_ADD),v=os,C=os),ce)switch(P){case $s:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case as:i.blendFunc(i.ONE,i.ONE);break;case Pc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Dc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ze("WebGLState: Invalid blending: ",P);break}else switch(P){case $s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case as:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Pc:Ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dc:Ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ze("WebGLState: Invalid blending: ",P);break}w=null,A=null,M=null,x=null,b.set(0,0,0),I=0,m=P,R=ce}return}k=k||j,V=V||le,X=X||T,(j!==v||k!==C)&&(i.blendEquationSeparate(ie[j],ie[k]),v=j,C=k),(le!==w||T!==A||V!==M||X!==x)&&(i.blendFuncSeparate(fe[le],fe[T],fe[V],fe[X]),w=le,A=T,M=V,x=X),(B.equals(b)===!1||ae!==I)&&(i.blendColor(B.r,B.g,B.b,ae),b.copy(B),I=ae),m=P,R=!1}function Re(P,j){P.side===fn?ke(i.CULL_FACE):Me(i.CULL_FACE);let le=P.side===un;j&&(le=!le),ve(le),P.blending===$s&&P.transparent===!1?de(rs):de(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let T=P.stencilWrite;o.setTest(T),T&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),ot(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?Me(i.SAMPLE_ALPHA_TO_COVERAGE):ke(i.SAMPLE_ALPHA_TO_COVERAGE)}function ve(P){U!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),U=P)}function qe(P){P!==vh?(Me(i.CULL_FACE),P!==O&&(P===Rc?i.cullFace(i.BACK):P===Mh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ke(i.CULL_FACE),O=P}function Fe(P){P!==F&&(J&&i.lineWidth(P),F=P)}function ot(P,j,le){P?(Me(i.POLYGON_OFFSET_FILL),(G!==j||q!==le)&&(G=j,q=le,a.getReversed()&&(j=-j,le=-le),i.polygonOffset(j,le))):ke(i.POLYGON_OFFSET_FILL)}function ct(P){P?Me(i.SCISSOR_TEST):ke(i.SCISSOR_TEST)}function gt(P){P===void 0&&(P=i.TEXTURE0+K-1),ee!==P&&(i.activeTexture(P),ee=P)}function L(P,j,le){le===void 0&&(ee===null?le=i.TEXTURE0+K-1:le=ee);let T=he[le];T===void 0&&(T={type:void 0,texture:void 0},he[le]=T),(T.type!==P||T.texture!==j)&&(ee!==le&&(i.activeTexture(le),ee=le),i.bindTexture(P,j||Ge[P]),T.type=P,T.texture=j)}function It(){let P=he[ee];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function nt(){try{i.compressedTexImage2D(...arguments)}catch(P){Ze("WebGLState:",P)}}function yt(){try{i.compressedTexImage3D(...arguments)}catch(P){Ze("WebGLState:",P)}}function pe(){try{i.texSubImage2D(...arguments)}catch(P){Ze("WebGLState:",P)}}function xt(){try{i.texSubImage3D(...arguments)}catch(P){Ze("WebGLState:",P)}}function Ne(){try{i.compressedTexSubImage2D(...arguments)}catch(P){Ze("WebGLState:",P)}}function Ve(){try{i.compressedTexSubImage3D(...arguments)}catch(P){Ze("WebGLState:",P)}}function E(){try{i.texStorage2D(...arguments)}catch(P){Ze("WebGLState:",P)}}function y(){try{i.texStorage3D(...arguments)}catch(P){Ze("WebGLState:",P)}}function z(){try{i.texImage2D(...arguments)}catch(P){Ze("WebGLState:",P)}}function oe(){try{i.texImage3D(...arguments)}catch(P){Ze("WebGLState:",P)}}function se(P){return d[P]!==void 0?d[P]:i.getParameter(P)}function me(P,j){d[P]!==j&&(i.pixelStorei(P,j),d[P]=j)}function ye(P){Q.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),Q.copy(P))}function te(P){be.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),be.copy(P))}function ne(P,j){let le=c.get(j);le===void 0&&(le=new WeakMap,c.set(j,le));let T=le.get(P);T===void 0&&(T=i.getUniformBlockIndex(j,P.name),i.uniformBlockBinding(j,T,T),le.set(P,T))}function ge(P,j,le){let k=c.get(j).get(P);l[k]!==le&&(i.bindBufferBase(i.UNIFORM_BUFFER,k,le),l[k]=le)}function Pe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},ee=null,he={},h={},l={},f=new WeakMap,g=[],_=null,p=!1,m=null,v=null,w=null,A=null,C=null,M=null,x=null,b=new je(0,0,0),I=0,R=!1,U=null,O=null,F=null,G=null,q=null,Q.set(0,0,i.canvas.width,i.canvas.height),be.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Me,disable:ke,bindFramebuffer:At,getBoundFramebuffer:ze,drawBuffers:at,useProgram:Oe,setBlending:de,setMaterial:Re,setFlipSided:ve,setCullFace:qe,setLineWidth:Fe,setPolygonOffset:ot,setScissorTest:ct,activeTexture:gt,bindTexture:L,unbindTexture:It,compressedTexImage2D:nt,compressedTexImage3D:yt,texImage2D:z,texImage3D:oe,pixelStorei:me,getParameter:se,updateUBOMapping:ne,uniformBlockBinding:ge,texStorage2D:E,texStorage3D:y,texSubImage2D:pe,texSubImage3D:xt,compressedTexSubImage2D:Ne,compressedTexSubImage3D:Ve,scissor:ye,viewport:te,reset:Pe}}function F_(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ue,u=new WeakMap,d=new Set,h,f=new WeakMap,g=new Set,_=new FinalizationRegistry(E=>g.delete(E)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,y){return p?new OffscreenCanvas(E,y):br("canvas")}function v(E,y,z){let oe=1,se=Ve(E);if((se.width>z||se.height>z)&&(oe=z/Math.max(se.width,se.height)),oe<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let me=Math.floor(oe*se.width),ye=Math.floor(oe*se.height);h===void 0&&(h=m(me,ye));let te=y?m(me,ye):h;return te.width=me,te.height=ye,te.getContext("2d").drawImage(E,0,0,me,ye),$e("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+me+"x"+ye+")."),te}else return"data"in E&&$e("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),E;return E}function w(E){return E.type===Tn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function A(E){i.generateMipmap(E)}function C(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(E,y,z,oe,se,me=!1){if(E!==null){if(i[E]!==void 0)return i[E];$e("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ye;oe&&(ye=e.get("EXT_texture_norm16"),ye||$e("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=y;if(y===i.RED&&(z===i.FLOAT&&(te=i.R32F),z===i.HALF_FLOAT&&(te=i.R16F),z===i.UNSIGNED_BYTE&&(te=i.R8),z===i.UNSIGNED_SHORT&&ye&&(te=ye.R16_EXT),z===i.SHORT&&ye&&(te=ye.R16_SNORM_EXT)),y===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(te=i.R8UI),z===i.UNSIGNED_SHORT&&(te=i.R16UI),z===i.UNSIGNED_INT&&(te=i.R32UI),z===i.BYTE&&(te=i.R8I),z===i.SHORT&&(te=i.R16I),z===i.INT&&(te=i.R32I)),y===i.RG&&(z===i.FLOAT&&(te=i.RG32F),z===i.HALF_FLOAT&&(te=i.RG16F),z===i.UNSIGNED_BYTE&&(te=i.RG8),z===i.UNSIGNED_SHORT&&ye&&(te=ye.RG16_EXT),z===i.SHORT&&ye&&(te=ye.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(te=i.RG8UI),z===i.UNSIGNED_SHORT&&(te=i.RG16UI),z===i.UNSIGNED_INT&&(te=i.RG32UI),z===i.BYTE&&(te=i.RG8I),z===i.SHORT&&(te=i.RG16I),z===i.INT&&(te=i.RG32I)),y===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(te=i.RGB8UI),z===i.UNSIGNED_SHORT&&(te=i.RGB16UI),z===i.UNSIGNED_INT&&(te=i.RGB32UI),z===i.BYTE&&(te=i.RGB8I),z===i.SHORT&&(te=i.RGB16I),z===i.INT&&(te=i.RGB32I)),y===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(te=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(te=i.RGBA16UI),z===i.UNSIGNED_INT&&(te=i.RGBA32UI),z===i.BYTE&&(te=i.RGBA8I),z===i.SHORT&&(te=i.RGBA16I),z===i.INT&&(te=i.RGBA32I)),y===i.RGB&&(z===i.UNSIGNED_SHORT&&ye&&(te=ye.RGB16_EXT),z===i.SHORT&&ye&&(te=ye.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&(te=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(te=i.R11F_G11F_B10F)),y===i.RGBA){let ne=me?Mr:dt.getTransfer(se);z===i.FLOAT&&(te=i.RGBA32F),z===i.HALF_FLOAT&&(te=i.RGBA16F),z===i.UNSIGNED_BYTE&&(te=ne===vt?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&ye&&(te=ye.RGBA16_EXT),z===i.SHORT&&ye&&(te=ye.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&(te=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(te=i.RGB5_A1)}return(te===i.R16F||te===i.R32F||te===i.RG16F||te===i.RG32F||te===i.RGBA16F||te===i.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function x(E,y){let z;return E?y===null||y===kn||y===cs?z=i.DEPTH24_STENCIL8:y===Tn?z=i.DEPTH32F_STENCIL8:y===Ks&&(z=i.DEPTH24_STENCIL8,$e("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===kn||y===cs?z=i.DEPTH_COMPONENT24:y===Tn?z=i.DEPTH_COMPONENT32F:y===Ks&&(z=i.DEPTH_COMPONENT16),z}function b(E,y){return w(E)===!0||E.isFramebufferTexture&&E.minFilter!==Pt&&E.minFilter!==on?Math.log2(Math.max(y.width,y.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?y.mipmaps.length:1}function I(E){let y=new WeakRef(E);n.get(E).__ref=y,g.add(y),_.register(E,y,y)}function R(E){let y=n.get(E).__ref;y!==void 0&&(g.delete(y),_.unregister(y))}function U(E){F(E.target)}function O(E){G(E.target)}function F(E){E.removeEventListener("dispose",U),R(E),K(E),E.isVideoTexture&&u.delete(E),E.isHTMLTexture&&d.delete(E)}function G(E){E.removeEventListener("dispose",O),R(E),$(E)}function q(){for(let E of g){let y=E.deref();y!==void 0&&(y.isRenderTarget===!0?G(y):F(y))}g.clear(),d.clear()}function K(E){let y=n.get(E);if(y.__webglInit===void 0)return;let z=E.source,oe=f.get(z);if(oe){let se=oe[y.__cacheKey];se.usedTimes--,se.usedTimes===0&&J(E),Object.keys(oe).length===0&&f.delete(z)}n.remove(E)}function J(E){let y=n.get(E);i.deleteTexture(y.__webglTexture);let z=E.source,oe=f.get(z);delete oe[y.__cacheKey],a.memory.textures--}function $(E){let y=n.get(E);y.__depthDisposeCallback&&y.__depthDisposeCallback();let z=E.depthTexture;if(z&&z.renderTarget===E&&F(z),E.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(y.__webglFramebuffer[se]))for(let me=0;me<y.__webglFramebuffer[se].length;me++)i.deleteFramebuffer(y.__webglFramebuffer[se][me]);else i.deleteFramebuffer(y.__webglFramebuffer[se]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[se])}else{if(Array.isArray(y.__webglFramebuffer))for(let se=0;se<y.__webglFramebuffer.length;se++)i.deleteFramebuffer(y.__webglFramebuffer[se]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let se=0;se<y.__webglColorRenderbuffer.length;se++)y.__webglColorRenderbuffer[se]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[se]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let oe=E.textures;for(let se=0,me=oe.length;se<me;se++){let ye=n.get(oe[se]);ye.__webglTexture&&(i.deleteTexture(ye.__webglTexture),a.memory.textures--),n.remove(oe[se])}n.remove(E)}let Y=0;function ee(){Y=0}function he(){return Y}function Ce(E){Y=E}function Qe(){let E=Y;return E>=s.maxTextures&&$e("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,E}function Q(E){let y=[];return y.push(E.wrapS),y.push(E.wrapT),y.push(E.wrapR||0),y.push(E.magFilter),y.push(E.minFilter),y.push(E.anisotropy),y.push(E.internalFormat),y.push(E.format),y.push(E.type),y.push(E.generateMipmaps),y.push(E.mipmapsAutoUpdate),y.push(E.premultiplyAlpha),y.push(E.flipY),y.push(E.unpackAlignment),y.push(E.colorSpace),y.join()}function be(E,y){let z=n.get(E);if(E.isVideoTexture&&xt(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&z.__version!==E.version){let oe=E.image;if(oe===null)$e("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)$e("WebGLRenderer: Texture marked for update but image is incomplete");else{de(z,E,y);return}}else E.isExternalTexture&&(z.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+y)}function Ae(E,y){let z=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&z.__version!==E.version){de(z,E,y);return}else E.isExternalTexture&&(z.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+y)}function Ge(E,y){let z=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&z.__version!==E.version){de(z,E,y);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+y)}function Me(E,y){let z=n.get(E);if(E.version>0&&z.__version!==E.version){Re(z,E,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+y)}let ke={[Us]:i.REPEAT,[Qn]:i.CLAMP_TO_EDGE,[mo]:i.MIRRORED_REPEAT},At={[Pt]:i.NEAREST,[zo]:i.NEAREST_MIPMAP_NEAREST,[zc]:i.NEAREST_MIPMAP_LINEAR,[on]:i.LINEAR,[Wh]:i.LINEAR_MIPMAP_NEAREST,[ls]:i.LINEAR_MIPMAP_LINEAR},ze={[Jh]:i.NEVER,[Kc]:i.ALWAYS,[Zh]:i.LESS,[Zc]:i.LEQUAL,[$h]:i.EQUAL,[$c]:i.GEQUAL,[Kh]:i.GREATER,[Qh]:i.NOTEQUAL};function at(E,y){let z=y.magFilter,oe=y.minFilter;if(y.type===Tn&&y.format!==ei&&y.format!==si&&e.has("OES_texture_float_linear")===!1&&((z!==Pt||oe!==Pt&&oe!==zo)&&In("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=Pt,oe=oe!==Pt&&oe!==on&&y.mipmaps.length>0?zo:Pt),i.texParameteri(E,i.TEXTURE_WRAP_S,ke[y.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,ke[y.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,ke[y.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,At[z]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,At[oe]),y.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,ze[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Pt||y.minFilter!==zc&&y.minFilter!==ls||y.type===Tn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let se=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Oe(E,y){let z=!1;E.__webglInit===void 0&&(E.__webglInit=!0,y.addEventListener("dispose",U),I(y));let oe=y.source,se=f.get(oe);se===void 0&&(se={},f.set(oe,se));let me=Q(y);if(me!==E.__cacheKey){se[me]===void 0&&(se[me]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),se[me].usedTimes++;let ye=se[E.__cacheKey];ye!==void 0&&(se[E.__cacheKey].usedTimes--,ye.usedTimes===0&&J(y)),E.__cacheKey=me,E.__webglTexture=se[me].texture}return z}function ie(E,y,z){return Math.floor(Math.floor(E/z)/y)}function fe(E,y,z,oe){let me=E.updateRanges;if(me.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,z,oe,y.data);else{me.sort((Pe,P)=>Pe.start-P.start);let ye=0;for(let Pe=1;Pe<me.length;Pe++){let P=me[ye],j=me[Pe],le=P.start+P.count,T=ie(j.start,y.width,4),k=ie(P.start,y.width,4);j.start<=le+1&&T===k&&ie(j.start+j.count-1,y.width,4)===T?P.count=Math.max(P.count,j.start+j.count-P.start):(++ye,me[ye]=j)}me.length=ye+1;let te=t.getParameter(i.UNPACK_ROW_LENGTH),ne=t.getParameter(i.UNPACK_SKIP_PIXELS),ge=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let Pe=0,P=me.length;Pe<P;Pe++){let j=me[Pe],le=Math.floor(j.start/4),T=Math.ceil(j.count/4),k=le%y.width,V=Math.floor(le/y.width),X=T,B=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,k),t.pixelStorei(i.UNPACK_SKIP_ROWS,V),t.texSubImage2D(i.TEXTURE_2D,0,k,V,X,B,z,oe,y.data)}E.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,te),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ne),t.pixelStorei(i.UNPACK_SKIP_ROWS,ge)}}function de(E,y,z){let oe=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(oe=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(oe=i.TEXTURE_3D);let se=Oe(E,y),me=y.source;t.bindTexture(oe,E.__webglTexture,i.TEXTURE0+z);let ye=n.get(me);if(me.version!==ye.__version||se===!0){if(t.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let B=dt.getPrimaries(dt.workingColorSpace),ae=y.colorSpace===Ei?null:dt.getPrimaries(y.colorSpace),ce=y.colorSpace===Ei||B===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce)}t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let ne=v(y.image,!1,s.maxTextureSize);ne=Ne(y,ne);let ge=r.convert(y.format,y.colorSpace),Pe=r.convert(y.type),P=M(y.internalFormat,ge,Pe,y.normalized,y.colorSpace,y.isVideoTexture);at(oe,y);let j,le=y.mipmaps,T=y.isVideoTexture!==!0,k=ye.__version===void 0||se===!0,V=me.dataReady,X=b(y,ne);if(y.isDepthTexture)P=x(y.format===si,y.type),k&&(T?t.texStorage2D(i.TEXTURE_2D,1,P,ne.width,ne.height):t.texImage2D(i.TEXTURE_2D,0,P,ne.width,ne.height,0,ge,Pe,null));else if(y.isDataTexture)if(le.length>0){T&&k&&t.texStorage2D(i.TEXTURE_2D,X,P,le[0].width,le[0].height);for(let B=0,ae=le.length;B<ae;B++)j=le[B],T?V&&t.texSubImage2D(i.TEXTURE_2D,B,0,0,j.width,j.height,ge,Pe,j.data):t.texImage2D(i.TEXTURE_2D,B,P,j.width,j.height,0,ge,Pe,j.data);y.generateMipmaps=!1}else T?(k&&t.texStorage2D(i.TEXTURE_2D,X,P,ne.width,ne.height),V&&fe(y,ne,ge,Pe)):t.texImage2D(i.TEXTURE_2D,0,P,ne.width,ne.height,0,ge,Pe,ne.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){T&&k&&t.texStorage3D(i.TEXTURE_2D_ARRAY,X,P,le[0].width,le[0].height,ne.depth);for(let B=0,ae=le.length;B<ae;B++)if(j=le[B],y.format!==Wn)if(ge!==null)if(T){if(V)if(y.layerUpdates.size>0){let ce=au(j.width,j.height,y.format,y.type);for(let re of y.layerUpdates){let De=j.data.subarray(re*ce/j.data.BYTES_PER_ELEMENT,(re+1)*ce/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,B,0,0,re,j.width,j.height,1,ge,De)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,B,0,0,0,j.width,j.height,ne.depth,ge,j.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,B,P,j.width,j.height,ne.depth,0,j.data,0,0);else $e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else T?V&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,B,0,0,0,j.width,j.height,ne.depth,ge,Pe,j.data):t.texImage3D(i.TEXTURE_2D_ARRAY,B,P,j.width,j.height,ne.depth,0,ge,Pe,j.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{T&&k&&t.texStorage2D(i.TEXTURE_2D,X,P,le[0].width,le[0].height);for(let B=0,ae=le.length;B<ae;B++)j=le[B],y.format!==Wn?ge!==null?T?V&&t.compressedTexSubImage2D(i.TEXTURE_2D,B,0,0,j.width,j.height,ge,j.data):t.compressedTexImage2D(i.TEXTURE_2D,B,P,j.width,j.height,0,j.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):T?V&&t.texSubImage2D(i.TEXTURE_2D,B,0,0,j.width,j.height,ge,Pe,j.data):t.texImage2D(i.TEXTURE_2D,B,P,j.width,j.height,0,ge,Pe,j.data)}else if(y.isDataArrayTexture)if(T){if(k&&t.texStorage3D(i.TEXTURE_2D_ARRAY,X,P,ne.width,ne.height,ne.depth),V)if(y.layerUpdates.size>0){let B=au(ne.width,ne.height,y.format,y.type);for(let ae of y.layerUpdates){let ce=ne.data.subarray(ae*B/ne.data.BYTES_PER_ELEMENT,(ae+1)*B/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ae,ne.width,ne.height,1,ge,Pe,ce)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,ge,Pe,ne.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,P,ne.width,ne.height,ne.depth,0,ge,Pe,ne.data);else if(y.isData3DTexture)T?(k&&t.texStorage3D(i.TEXTURE_3D,X,P,ne.width,ne.height,ne.depth),V&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,ge,Pe,ne.data)):t.texImage3D(i.TEXTURE_3D,0,P,ne.width,ne.height,ne.depth,0,ge,Pe,ne.data);else if(y.isFramebufferTexture){if(k)if(T)t.texStorage2D(i.TEXTURE_2D,X,P,ne.width,ne.height);else{let B=ne.width,ae=ne.height;for(let ce=0;ce<X;ce++)t.texImage2D(i.TEXTURE_2D,ce,P,B,ae,0,ge,Pe,null),B>>=1,ae>>=1}}else if(y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let B=i.canvas;if(B.getAttribute("content")!=="drawable"&&B.setAttribute("content","drawable"),ne.hasAttribute("drawable")||ne.setAttribute("drawable",""),ne.parentNode!==B){B.appendChild(ne),d.add(y),B.onpaint=De=>{let Ye=De.changedElements;for(let st of d)Ye.includes(st.image)&&(st.needsUpdate=!0)},B.requestPaint();return}let ae;try{ae=B.getElementImageDefaultSize(ne)}catch(De){if(De.name!=="InvalidStateError")throw De;B.requestPaint();return}let ce=Math.ceil(ae.width),re=Math.ceil(ae.height);if(ce===0||re===0)return;(k||E.__width!==ce||E.__height!==re)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,ce,re,0,i.RGBA,i.UNSIGNED_BYTE,null),E.__width=ce,E.__height=re),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ne,{width:ce,height:re}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(le.length>0){if(T&&k){let B=Ve(le[0]);t.texStorage2D(i.TEXTURE_2D,X,P,B.width,B.height)}for(let B=0,ae=le.length;B<ae;B++)j=le[B],T?V&&t.texSubImage2D(i.TEXTURE_2D,B,0,0,ge,Pe,j):t.texImage2D(i.TEXTURE_2D,B,P,ge,Pe,j);y.generateMipmaps=!1}else if(T){if(k){let B=Ve(ne);t.texStorage2D(i.TEXTURE_2D,X,P,B.width,B.height)}V&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ge,Pe,ne)}else t.texImage2D(i.TEXTURE_2D,0,P,ge,Pe,ne);w(y)&&y.mipmapsAutoUpdate===!0&&A(oe),ye.__version=me.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function Re(E,y,z){if(y.image.length!==6)return;let oe=Oe(E,y),se=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+z);let me=n.get(se);if(se.version!==me.__version||oe===!0){t.activeTexture(i.TEXTURE0+z);let ye=dt.getPrimaries(dt.workingColorSpace),te=y.colorSpace===Ei?null:dt.getPrimaries(y.colorSpace),ne=y.colorSpace===Ei||ye===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let ge=y.isCompressedTexture||y.image[0].isCompressedTexture,Pe=y.image[0]&&y.image[0].isDataTexture,P=[];for(let re=0;re<6;re++)!ge&&!Pe?P[re]=v(y.image[re],!0,s.maxCubemapSize):P[re]=Pe?y.image[re].image:y.image[re],P[re]=Ne(y,P[re]);let j=P[0],le=r.convert(y.format,y.colorSpace),T=r.convert(y.type),k=M(y.internalFormat,le,T,y.normalized,y.colorSpace),V=y.isVideoTexture!==!0,X=me.__version===void 0||oe===!0,B=se.dataReady,ae=b(y,j);at(i.TEXTURE_CUBE_MAP,y);let ce;if(y.isDepthTexture){if(k=x(y.format===si,y.type),X)if(V)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,k,j.width,j.height);else for(let re=0;re<6;re++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,k,j.width,j.height,0,le,T,null)}else if(ge){V&&X&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ae,k,j.width,j.height);for(let re=0;re<6;re++){ce=P[re].mipmaps;for(let De=0;De<ce.length;De++){let Ye=ce[De];y.format!==Wn?le!==null?V?B&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,De,0,0,Ye.width,Ye.height,le,Ye.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,De,k,Ye.width,Ye.height,0,Ye.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,De,0,0,Ye.width,Ye.height,le,T,Ye.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,De,k,Ye.width,Ye.height,0,le,T,Ye.data)}}}else{if(ce=y.mipmaps,V&&X){ce.length>0&&ae++;let re=Ve(P[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ae,k,re.width,re.height)}for(let re=0;re<6;re++)if(Pe){V?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,P[re].width,P[re].height,le,T,P[re].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,k,P[re].width,P[re].height,0,le,T,P[re].data);for(let De=0;De<ce.length;De++){let st=ce[De].image[re].image;V?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,De+1,0,0,st.width,st.height,le,T,st.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,De+1,k,st.width,st.height,0,le,T,st.data)}}else{V?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,le,T,P[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,k,le,T,P[re]);for(let De=0;De<ce.length;De++){let Ye=ce[De];V?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,De+1,0,0,le,T,Ye.image[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,De+1,k,le,T,Ye.image[re])}}}w(y)&&y.mipmapsAutoUpdate===!0&&A(i.TEXTURE_CUBE_MAP),me.__version=se.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function ve(E,y,z,oe,se,me){let ye=r.convert(z.format,z.colorSpace),te=r.convert(z.type),ne=M(z.internalFormat,ye,te,z.normalized,z.colorSpace),ge=n.get(y),Pe=n.get(z);if(Pe.__renderTarget=y,!ge.__hasExternalTextures){let P=Math.max(1,y.width>>me),j=Math.max(1,y.height>>me);se===i.TEXTURE_3D||se===i.TEXTURE_2D_ARRAY?t.texImage3D(se,me,ne,P,j,y.depth,0,ye,te,null):t.texImage2D(se,me,ne,P,j,0,ye,te,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),pe(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,se,Pe.__webglTexture,0,yt(y)):(se===i.TEXTURE_2D||se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,oe,se,Pe.__webglTexture,me),t.bindFramebuffer(i.FRAMEBUFFER,null)}function qe(E,y,z){if(i.bindRenderbuffer(i.RENDERBUFFER,E),y.depthBuffer){let oe=y.depthTexture,se=oe&&oe.isDepthTexture?oe.type:null,me=x(y.stencilBuffer,se),ye=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pe(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt(y),me,y.width,y.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt(y),me,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,me,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ye,i.RENDERBUFFER,E)}else{let oe=y.textures;for(let se=0;se<oe.length;se++){let me=oe[se],ye=r.convert(me.format,me.colorSpace),te=r.convert(me.type),ne=M(me.internalFormat,ye,te,me.normalized,me.colorSpace);pe(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt(y),ne,y.width,y.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt(y),ne,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,ne,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Fe(E,y,z){let oe=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let se=n.get(y.depthTexture);se.__renderTarget=y;let me=oe?y.depthTexture.image[0]:y.depthTexture.image;(!se.__webglTexture||me.width!==y.width||me.height!==y.height)&&(me.width=y.width,me.height=y.height,y.depthTexture.needsUpdate=!0),oe?Me(y.depthTexture,0):be(y.depthTexture,0);let ye=se.__webglTexture,te=yt(y),ne=oe?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,ge=y.depthTexture.format===si?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===ei)pe(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,ne,ye,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,ge,ne,ye,0);else if(y.depthTexture.format===si)pe(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,ne,ye,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,ge,ne,ye,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ot(E){let y=n.get(E),z=E.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==E.depthTexture){let oe=E.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),oe){let se=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,oe.removeEventListener("dispose",se)};oe.addEventListener("dispose",se),y.__depthDisposeCallback=se}y.__boundDepthTexture=oe}if(E.depthTexture&&!y.__autoAllocateDepthBuffer)if(z)for(let oe=0;oe<6;oe++)Fe(y.__webglFramebuffer[oe],E,oe);else E.texture.mipmaps.length>0?Fe(y.__webglFramebuffer[0],E,0):Fe(y.__webglFramebuffer,E,0);else if(z){y.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[oe]),y.__webglDepthbuffer[oe]===void 0)y.__webglDepthbuffer[oe]=i.createRenderbuffer(),qe(y.__webglDepthbuffer[oe],E,!1);else{let se=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=y.__webglDepthbuffer[oe];i.bindRenderbuffer(i.RENDERBUFFER,me),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,me)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),qe(y.__webglDepthbuffer,E,!1);else{let se=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,me),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,me)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(E,y,z){let oe=n.get(E);y!==void 0&&ve(oe.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&ot(E)}function gt(E){let y=E.texture,z=n.get(E),oe=n.get(y);E.addEventListener("dispose",O),I(E);let se=E.textures,me=E.isWebGLCubeRenderTarget===!0,ye=se.length>1;if(ye||(oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture()),oe.__version=y.version,a.memory.textures++),me){z.__webglFramebuffer=[];for(let te=0;te<6;te++)if(y.mipmaps.length>0){z.__webglFramebuffer[te]=[];for(let ne=0;ne<y.mipmaps.length;ne++)z.__webglFramebuffer[te][ne]=i.createFramebuffer()}else z.__webglFramebuffer[te]=i.createFramebuffer()}else{if(y.mipmaps.length>0){z.__webglFramebuffer=[];for(let te=0;te<y.mipmaps.length;te++)z.__webglFramebuffer[te]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(ye)for(let te=0,ne=se.length;te<ne;te++){let ge=n.get(se[te]);ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&pe(E)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let te=0;te<se.length;te++){let ne=se[te];z.__webglColorRenderbuffer[te]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[te]);let ge=r.convert(ne.format,ne.colorSpace),Pe=r.convert(ne.type),P=M(ne.internalFormat,ge,Pe,ne.normalized,ne.colorSpace,E.isXRRenderTarget===!0),j=yt(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,P,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.RENDERBUFFER,z.__webglColorRenderbuffer[te])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),qe(z.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(me){t.bindTexture(i.TEXTURE_CUBE_MAP,oe.__webglTexture),at(i.TEXTURE_CUBE_MAP,y);for(let te=0;te<6;te++)if(y.mipmaps.length>0)for(let ne=0;ne<y.mipmaps.length;ne++)ve(z.__webglFramebuffer[te][ne],E,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,ne);else ve(z.__webglFramebuffer[te],E,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);w(y)?A(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(ye){for(let te=0,ne=se.length;te<ne;te++){let ge=se[te],Pe=n.get(ge),P=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(P=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(P,Pe.__webglTexture),at(P,ge),ve(z.__webglFramebuffer,E,ge,i.COLOR_ATTACHMENT0+te,P,0),w(ge)&&A(P)}t.unbindTexture()}else{let te=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(te=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,oe.__webglTexture),at(te,y),y.mipmaps.length>0)for(let ne=0;ne<y.mipmaps.length;ne++)ve(z.__webglFramebuffer[ne],E,y,i.COLOR_ATTACHMENT0,te,ne);else ve(z.__webglFramebuffer,E,y,i.COLOR_ATTACHMENT0,te,0);w(y)?A(te):y.mipmaps.length>0&&i.texParameteri(te,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&ot(E)}function L(E){let y=E.textures;for(let z=0,oe=y.length;z<oe;z++){let se=y[z];if(w(se)&&se.mipmapsAutoUpdate===!0){let me=C(E),ye=n.get(se).__webglTexture;t.bindTexture(me,ye),A(me),t.unbindTexture()}}}let It=[];function nt(E){if(E.samples>0){if(pe(E)===!1){let y=E.textures,z=E.width,oe=E.height,se=i.COLOR_BUFFER_BIT,me=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=n.get(E),te=y.length>1;if(te)for(let ge=0;ge<y.length;ge++)t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let ge=0;ge<y.length;ge++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(se|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(se|=i.STENCIL_BUFFER_BIT)),te){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ye.__webglColorRenderbuffer[ge]);let Pe=n.get(y[ge]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Pe,0)}i.blitFramebuffer(0,0,z,oe,0,0,z,oe,se,i.NEAREST),l===!0&&(It.length=0,It.push(i.COLOR_ATTACHMENT0+ge),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&It.push(me),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,It))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),te)for(let ge=0;ge<y.length;ge++){t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,ye.__webglColorRenderbuffer[ge]);let Pe=n.get(y[ge]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,Pe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let y=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function yt(E){return Math.min(s.maxSamples,E.samples)}function pe(E){let y=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function xt(E){let y=a.render.frame;u.get(E)!==y&&(u.set(E,y),E.update())}function Ne(E,y){let z=E.colorSpace,oe=E.format,se=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||z!==vr&&z!==Ei&&(dt.getTransfer(z)===vt?(oe!==Wn||se!==pn)&&$e("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ze("WebGLTextures: Unsupported texture color space:",z)),y}function Ve(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=Qe,this.resetTextureUnits=ee,this.getTextureUnits=he,this.setTextureUnits=Ce,this.setTexture2D=be,this.setTexture2DArray=Ae,this.setTexture3D=Ge,this.setTextureCube=Me,this.rebindTextures=ct,this.setupRenderTarget=gt,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=nt,this.setupDepthRenderbuffer=ot,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=pe,this.dispose=q}function N_(i,e){function t(n,s=Ei){let r,a=dt.getTransfer(s);if(n===pn)return i.UNSIGNED_BYTE;if(n===Wo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Xo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Xc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===qc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===kc)return i.BYTE;if(n===Wc)return i.SHORT;if(n===Ks)return i.UNSIGNED_SHORT;if(n===ko)return i.INT;if(n===kn)return i.UNSIGNED_INT;if(n===Tn)return i.FLOAT;if(n===En)return i.HALF_FLOAT;if(n===Yc)return i.ALPHA;if(n===Jc)return i.RGB;if(n===Wn)return i.RGBA;if(n===ei)return i.DEPTH_COMPONENT;if(n===si)return i.DEPTH_STENCIL;if(n===qo)return i.RED;if(n===Yo)return i.RED_INTEGER;if(n===Xi)return i.RG;if(n===Jo)return i.RG_INTEGER;if(n===Zo)return i.RGBA_INTEGER;if(n===ta||n===na||n===ia||n===sa)if(a===vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ta)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ta)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$o||n===Ko||n===Qo||n===jo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===$o)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ko)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===jo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===el||n===tl||n===nl||n===il||n===sl||n===ra||n===rl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===el||n===tl)return a===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===nl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===il)return r.COMPRESSED_R11_EAC;if(n===sl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ra)return r.COMPRESSED_RG11_EAC;if(n===rl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===al||n===ol||n===ll||n===cl||n===ul||n===hl||n===dl||n===fl||n===pl||n===ml||n===gl||n===xl||n===_l||n===yl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===al)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ol)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ll)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===cl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ul)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===hl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===dl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===pl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ml)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===gl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_l)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Sl||n===vl||n===Ml)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Sl)return a===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ml)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bl||n===Al||n===aa||n===Tl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===bl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Al)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===aa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Tl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===cs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var U_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,B_=`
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

}`,vu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ur(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Zt({vertexShader:U_,fragmentShader:B_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Lt(new bn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mu=class extends ti{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,g=null,_=typeof XRWebGLBinding<"u",p=new vu,m={},v=t.getContextAttributes(),w=null,A=null,C=[],M=[],x=new ue,b=null,I=null,R=new jt;R.viewport=new bt;let U=new jt;U.viewport=new bt;let O=[R,U],F=new Ho,G=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let be=C[Q];return be===void 0&&(be=new Gs,C[Q]=be),be.getTargetRaySpace()},this.getControllerGrip=function(Q){let be=C[Q];return be===void 0&&(be=new Gs,C[Q]=be),be.getGripSpace()},this.getHand=function(Q){let be=C[Q];return be===void 0&&(be=new Gs,C[Q]=be),be.getHandSpace()};function K(Q){let be=M.indexOf(Q.inputSource);if(be===-1)return;let Ae=C[be];Ae!==void 0&&(Ae.update(Q.inputSource,Q.frame,c||a),Ae.dispatchEvent({type:Q.type,data:Q.inputSource}))}function J(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",$);for(let Q=0;Q<C.length;Q++){let be=M[Q];be!==null&&(M[Q]=null,C[Q].disconnect(be))}G=null,q=null,p.reset();for(let Q in m)delete m[Q];if(e.setRenderTarget(w),f=null,h=null,d=null,s=null,A=null,Qe.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(x.width,x.height,!1),I!==null){let Q=I.camera;Q.fov=I.fov,Q.zoom=I.zoom,Q.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&$e("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,n.isPresenting===!0&&$e("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",J),s.addEventListener("inputsourceschange",$),v.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ae=null,Ge=null,Me=null;v.depth&&(Me=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ae=v.stencil?si:ei,Ge=v.stencil?cs:kn);let ke={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(ke),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),A=new cn(h.textureWidth,h.textureHeight,{format:Wn,type:pn,depthTexture:new vi(h.textureWidth,h.textureHeight,Ge,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Ae={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Ae),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),A=new cn(f.framebufferWidth,f.framebufferHeight,{format:Wn,type:pn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Qe.setContext(s),Qe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function $(Q){for(let be=0;be<Q.removed.length;be++){let Ae=Q.removed[be],Ge=M.indexOf(Ae);Ge>=0&&(M[Ge]=null,C[Ge].disconnect(Ae))}for(let be=0;be<Q.added.length;be++){let Ae=Q.added[be],Ge=M.indexOf(Ae);if(Ge===-1){for(let ke=0;ke<C.length;ke++)if(ke>=M.length){M.push(Ae),Ge=ke;break}else if(M[ke]===null){M[ke]=Ae,Ge=ke;break}if(Ge===-1)break}let Me=C[Ge];Me&&Me.connect(Ae)}}function Y(Q,be){be===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(be.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let be=Q.near,Ae=Q.far;p.texture!==null&&(p.depthNear>0&&(be=p.depthNear),p.depthFar>0&&(Ae=p.depthFar)),F.near=U.near=R.near=be,F.far=U.far=R.far=Ae,(G!==F.near||q!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),G=F.near,q=F.far),F.layers.mask=Q.layers.mask|6,R.layers.mask=F.layers.mask&-5,U.layers.mask=F.layers.mask&-3;let Ge=Q.parent,Me=F.cameras;Y(F,Ge);for(let ke=0;ke<Me.length;ke++)Y(Me[ke],Ge);F.projectionMatrix.copy(R.projectionMatrix),F.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&Q.isPerspectiveCamera&&(I={camera:Q,fov:Q.fov,zoom:Q.zoom}),ee(Q,F,Ge)};function ee(Q,be,Ae){Ae===null?Q.matrix.copy(be.matrixWorld):(Q.matrix.copy(Ae.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(be.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(be.projectionMatrix),Q.projectionMatrixInverse.copy(be.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Vs*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(Q){l=Q,h!==null&&(h.fixedFoveation=Q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(F)},this.getCameraTexture=function(Q){return m[Q]};let he=null;function Ce(Q,be){if(u=be.getViewerPose(c||a),g=be,u!==null){let Ae=u.views;f!==null&&(e.setRenderTargetFramebuffer(A,f.framebuffer),e.setRenderTarget(A));let Ge=!1;Ae.length!==F.cameras.length&&(F.cameras.length=0,Ge=!0);for(let ze=0;ze<Ae.length;ze++){let at=Ae[ze],Oe=null;if(f!==null)Oe=f.getViewport(at);else{let fe=d.getViewSubImage(h,at);Oe=fe.viewport,ze===0&&(e.setRenderTargetTextures(A,fe.colorTexture,fe.depthStencilTexture),e.setRenderTarget(A))}let ie=O[ze];ie===void 0&&(ie=new jt,ie.layers.enable(ze),ie.viewport=new bt,O[ze]=ie),ie.matrix.fromArray(at.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(at.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),ze===0&&(F.matrix.copy(ie.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Ge===!0&&F.cameras.push(ie)}let Me=s.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let ze=d.getDepthInformation(Ae[0]);ze&&ze.isValid&&ze.texture&&p.init(ze,s.renderState)}if(Me&&Me.includes("camera-access")&&_){e.state.unbindTexture(),d=n.getBinding();for(let ze=0;ze<Ae.length;ze++){let at=Ae[ze].camera;if(at){let Oe=m[at];Oe||(Oe=new Ur,m[at]=Oe);let ie=d.getCameraImage(at);Oe.sourceTexture=ie}}}}for(let Ae=0;Ae<C.length;Ae++){let Ge=M[Ae],Me=C[Ae];Ge!==null&&Me!==void 0&&Me.update(Ge,be,c||a)}he&&he(Q,be),be.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:be}),g=null}let Qe=new Fd;Qe.setAnimationLoop(Ce),this.setAnimationLoop=function(Q){he=Q},this.dispose=function(){}}},O_=new ft,Wd=new et;Wd.set(-1,0,0,0,1,0,0,0,1);function V_(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,iu(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,w,A){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),h(p,m),m.isMeshPhysicalMaterial&&f(p,m,A)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,v,w):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===un&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===un&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=e.get(m),w=v.envMap,A=v.envMapRotation;w&&(p.envMap.value=w,p.envMapRotation.value.setFromMatrix4(O_.makeRotationFromEuler(A)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Wd),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,w){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=w*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function h(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,v){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===un&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){let v=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function H_(i,e,t,n){let s={},r={};function a(v,w){let A=w.program;n.uniformBlockBinding(v,A,s[v.id])}function o(v,w){let A=s[v.id];A===void 0&&(g(v),A=l(v),s[v.id]=A,v.addEventListener("dispose",p));let C=w.program;n.updateUBOMapping(v,C);let M=e.render.frame;r[v.id]!==M&&(c(v),r[v.id]=M)}function l(v){let w=i.createBuffer(),A=v.__size,C=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,A,C),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(v){let w=s[v.id],A=v.uniforms,C=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let M=0,x=A.length;M<x;M++){let b=A[M];if(Array.isArray(b))for(let I=0,R=b.length;I<R;I++)u(b[I],M,I,C);else u(b,M,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,w,A,C){if(h(v,w,A,C)===!0){let M=v.__offset,x=v.value;if(Array.isArray(x)){let b=0;for(let I=0;I<x.length;I++){let R=x[I],U=_(R,!0);d(R,v.__data,b),b+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,v.__data)}}function d(v,w,A){typeof v=="number"||typeof v=="boolean"?w[A]=v:v.isMatrix3?(w[A]=v.elements[0],w[A+1]=v.elements[1],w[A+2]=v.elements[2],w[A+3]=0,w[A+4]=v.elements[3],w[A+5]=v.elements[4],w[A+6]=v.elements[5],w[A+7]=0,w[A+8]=v.elements[6],w[A+9]=v.elements[7],w[A+10]=v.elements[8],w[A+11]=0):ArrayBuffer.isView(v)?w.set(v.subarray(0,w.length-A),A):v.toArray(w,A)}function h(v,w,A,C){let M=v.value,x=w+"_"+A;if(Array.isArray(M)){C[x]===void 0&&(C[x]=[]);let b=C[x],I=!1;for(let R=0;R<M.length;R++)f(M[R],b,R)===!0&&(I=!0);return I}return f(M,C,x)}function f(v,w,A){if(w[A]===void 0)return typeof v=="number"||typeof v=="boolean"?w[A]=v:ArrayBuffer.isView(v)?w[A]=v.slice():w[A]=v.clone(),!0;{let C=w[A];if(typeof v=="number"||typeof v=="boolean"){if(C!==v)return w[A]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(C.equals(v)===!1)return C.copy(v),!0}}return!1}function g(v){let w=v.uniforms,A=0,C=16;for(let x=0,b=w.length;x<b;x++){let I=Array.isArray(w[x])?w[x]:[w[x]];for(let R=0,U=I.length;R<U;R++){let O=I[R],F=Array.isArray(O.value)?O.value:[O.value],G=Array.isArray(w[x])||Array.isArray(O.value),q=A;for(let J=0,$=F.length;J<$;J++){let Y=F[J],ee=_(Y,G),he=A%C,Ce=he%ee.boundary,Qe=he+Ce;A+=Ce,Qe!==0&&C-Qe<ee.storage&&(A+=C-Qe),J===0&&(q=A),A+=ee.storage}let K=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new K((A-q)/Float32Array.BYTES_PER_ELEMENT),O.__offset=q}}let M=A%C;return M>0&&(A+=C-M),v.__size=A,v.__cache={},this}function _(v,w){let A={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(A.boundary=4,A.storage=4):v.isVector2?(A.boundary=8,A.storage=8):v.isVector3||v.isColor?(A.boundary=16,A.storage=12):v.isVector4?(A.boundary=16,A.storage=16):v.isMatrix3?(A.boundary=16,A.storage=48):v.isMatrix4?(A.boundary=16,A.storage=64):v.isTexture?$e("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(A.boundary=16,A.storage=v.byteLength):$e("WebGLRenderer: Unsupported uniform value type.",v),w===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function p(v){let w=v.target;w.removeEventListener("dispose",p),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}var G_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ri=null;function z_(){return ri===null&&(ri=new Dr(G_,16,16,Xi,En),ri.name="DFG_LUT",ri.minFilter=on,ri.magFilter=on,ri.wrapS=Qn,ri.wrapT=Qn,ri.generateMipmaps=!1,ri.needsUpdate=!0),ri}var Ll=class{constructor(e={}){let{canvas:t=ed(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=pn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let _=f,p=new Set([Zo,Jo,Yo]),m=new Set([pn,kn,Ks,cs,Wo,Xo]),v=new Uint32Array(4),w=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,M=null,x=[],b=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,U=!1,O=null,F=null,G=null,q=null;this._outputColorSpace=an;let K=0,J=0,$=null,Y=-1,ee=null,he=new bt,Ce=new bt,Qe=null,Q=new je(0),be=0,Ae=t.width,Ge=t.height,Me=1,ke=null,At=null,ze=new bt(0,0,Ae,Ge),at=new bt(0,0,Ae,Ge),Oe=!1,ie=new Ni,fe=new So,de=!1,Re=!1,ve=new ft,qe=new N,Fe=new bt,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function gt(){return $===null?Me:1}let L=n;function It(S,D){return t.getContext(S,D)}let nt,yt,pe,xt,Ne,Ve,E,y,z,oe,se,me,ye,te,ne,ge,Pe,P,j,le,T,k,V;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ae,!1),t.addEventListener("webglcontextrestored",ce,!1),t.addEventListener("webglcontextcreationerror",re,!1),L===null){let D="webgl2";if(L=It(D,S),L===null)throw It(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}X()}catch(S){throw t.removeEventListener("webglcontextlost",ae,!1),t.removeEventListener("webglcontextrestored",ce,!1),t.removeEventListener("webglcontextcreationerror",re,!1),Ze("WebGLRenderer: "+S.message),S}function X(){nt=new jg(L),nt.init(),T=new N_(L,nt),yt=new zg(L,nt,e,T),pe=new L_(L,nt),yt.reversedDepthBuffer&&h&&pe.buffers.depth.setReversed(!0),F=L.createFramebuffer(),G=L.createFramebuffer(),q=L.createFramebuffer(),xt=new nx(L),Ne=new y_,Ve=new F_(L,nt,pe,Ne,yt,T,xt),E=new Qg(R),y=new tm(L),k=new Hg(L,y),z=new ex(L,y,xt,k),oe=new sx(L,z,y,k,xt),P=new ix(L,yt,Ve),ne=new kg(Ne),se=new __(R,E,nt,yt,k,ne),me=new V_(R,Ne),ye=new v_,te=new w_(nt),Pe=new Vg(R,E,pe,oe,g,l),ge=new I_(R,oe,yt),V=new H_(L,xt,yt,pe),j=new Gg(L,nt,xt),le=new tx(L,nt,xt),xt.programs=se.programs,R.capabilities=yt,R.extensions=nt,R.properties=Ne,R.renderLists=ye,R.shadowMap=ge,R.state=pe,R.info=xt}_!==pn&&(I=new ax(_,t.width,t.height,o,s,r));let B=new Mu(R,L);this.xr=B,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let S=nt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=nt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return Me},this.setPixelRatio=function(S){S===void 0||S===Me||(Me=S,this.setSize(Ae,Ge,!1))},this.getSize=function(S){return S.set(Ae,Ge)},this.setSize=function(S,D,Z=!0){if(B.isPresenting){$e("WebGLRenderer: Can't change size while VR device is presenting.");return}Ae=S,Ge=D,t.width=Math.floor(S*Me),t.height=Math.floor(D*Me),Z===!0&&(t.style.width=S+"px",t.style.height=D+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,S,D)},this.getDrawingBufferSize=function(S){return S.set(Ae*Me,Ge*Me).floor()},this.setDrawingBufferSize=function(S,D,Z){Ae=S,Ge=D,Me=Z,t.width=Math.floor(S*Z),t.height=Math.floor(D*Z),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,S,D)},this.setEffects=function(S){if(_===pn){Ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let D=0;D<S.length;D++)if(S[D].isOutputPass===!0){$e("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(he)},this.getViewport=function(S){return S.copy(ze)},this.setViewport=function(S,D,Z,W){S.isVector4?ze.set(S.x,S.y,S.z,S.w):ze.set(S,D,Z,W),pe.viewport(he.copy(ze).multiplyScalar(gt()).round())},this.getScissor=function(S){return S.copy(at)},this.setScissor=function(S,D,Z,W){S.isVector4?at.set(S.x,S.y,S.z,S.w):at.set(S,D,Z,W),pe.scissor(Ce.copy(at).multiplyScalar(gt()).round())},this.getScissorTest=function(){return Oe},this.setScissorTest=function(S){pe.setScissorTest(Oe=S)},this.setOpaqueSort=function(S){ke=S},this.setTransparentSort=function(S){At=S},this.getClearColor=function(S){return S.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(S=!0,D=!0,Z=!0){let W=0;if(S){let H=!1;if($!==null){let Se=$.texture.format;H=p.has(Se)}if(H){let Se=$.texture.type,Ie=m.has(Se),xe=Pe.getClearColor(),Ee=Pe.getClearAlpha(),He=xe.r,Je=xe.g,ht=xe.b;Ie?(v[0]=He,v[1]=Je,v[2]=ht,v[3]=Ee,L.clearBufferuiv(L.COLOR,0,v)):(w[0]=He,w[1]=Je,w[2]=ht,w[3]=Ee,L.clearBufferiv(L.COLOR,0,w))}else W|=L.COLOR_BUFFER_BIT}D&&(W|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(W|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&L.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),O=S},this.dispose=function(){t.removeEventListener("webglcontextlost",ae,!1),t.removeEventListener("webglcontextrestored",ce,!1),t.removeEventListener("webglcontextcreationerror",re,!1),I!==null&&I.dispose(),Pe.dispose(),ye.dispose(),te.dispose(),Ve.dispose(),Ne.dispose(),E.dispose(),oe.dispose(),z.dispose(),k.dispose(),V.dispose(),se.dispose(),B.dispose(),B.removeEventListener("sessionstart",Ji),B.removeEventListener("sessionend",_s),ci.stop()};function ae(S){S.preventDefault(),jc("WebGLRenderer: Context Lost."),U=!0}function ce(){jc("WebGLRenderer: Context Restored."),U=!1;let S=xt.autoReset,D=ge.enabled,Z=ge.autoUpdate,W=ge.needsUpdate,H=ge.type;X(),xt.autoReset=S,ge.enabled=D,ge.autoUpdate=Z,ge.needsUpdate=W,ge.type=H}function re(S){Ze("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function De(S){let D=S.target;D.removeEventListener("dispose",De),Ye(D)}function Ye(S){st(S),Ne.remove(S)}function st(S){let D=Ne.get(S).programs;D!==void 0&&(D.forEach(function(Z){se.releaseProgram(Z)}),(S.isShaderMaterial||S.isNodeMaterial)&&se.releaseShaderCache(S))}this.renderBufferDirect=function(S,D,Z,W,H,Se){D===null&&(D=ot);let Ie=H.isMesh&&H.matrixWorld.determinantAffine()<0,xe=Ca(S,D,Z,W,H);pe.setMaterial(W,Ie);let Ee=Z.index,He=1;if(W.wireframe===!0){if(Ee=z.getWireframeAttribute(Z),Ee===void 0)return;He=2}let Je=Z.drawRange,ht=Z.attributes.position,Ue=Je.start*He,it=(Je.start+Je.count)*He;Se!==null&&(Ue=Math.max(Ue,Se.start*He),it=Math.min(it,(Se.start+Se.count)*He)),Ee!==null?(Ue=Math.max(Ue,0),it=Math.min(it,Ee.count)):ht!=null&&(Ue=Math.max(Ue,0),it=Math.min(it,ht.count));let Te=it-Ue;if(Te<0||Te===1/0)return;k.setup(H,W,xe,Z,Ee);let Le,We=j;if(Ee!==null&&(Le=y.get(Ee),We=le,We.setIndex(Le)),H.isMesh)W.wireframe===!0?(pe.setLineWidth(W.wireframeLinewidth*gt()),We.setMode(L.LINES)):We.setMode(L.TRIANGLES);else if(H.isLine){let Mt=W.linewidth;Mt===void 0&&(Mt=1),pe.setLineWidth(Mt*gt()),H.isLineSegments?We.setMode(L.LINES):H.isLineLoop?We.setMode(L.LINE_LOOP):We.setMode(L.LINE_STRIP)}else H.isPoints?We.setMode(L.POINTS):H.isSprite&&We.setMode(L.TRIANGLES);if(H.isBatchedMesh)if(nt.get("WEBGL_multi_draw"))We.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Mt=H._multiDrawStarts,_e=H._multiDrawCounts,Bt=H._multiDrawCount,rt=Ee?y.get(Ee).bytesPerElement:1,rn=Ne.get(W).currentProgram.getUniforms();for(let Xt=0;Xt<Bt;Xt++)rn.setValue(L,"_gl_DrawID",Xt),We.render(Mt[Xt]/rt,_e[Xt])}else if(H.isInstancedMesh)We.renderInstances(Ue,Te,H.count);else if(Z.isInstancedBufferGeometry){let Mt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,_e=Math.min(Z.instanceCount,Mt);We.renderInstances(Ue,Te,_e)}else We.render(Ue,Te)};function Ut(S,D,Z,W){O!==null&&S.isNodeMaterial&&O.setObject(W,S),de===!0&&ne.setState(S,Z,!1),S.transparent===!0&&S.side===fn&&S.forceSinglePass===!1?(S.side=un,S.needsUpdate=!0,Zi(S,D,W),S.side=ki,S.needsUpdate=!0,Zi(S,D,W),S.side=fn):Zi(S,D,W)}this.compile=function(S,D,Z=null){Z===null&&(Z=S),O!==null&&O.renderStart(S,D,Z),M=te.get(Z),M.init(D),b.push(M),Z.traverseVisible(function(H){H.isLight&&H.layers.test(D.layers)&&(M.pushLight(H),H.castShadow&&M.pushShadow(H))}),S!==Z&&S.traverseVisible(function(H){H.isLight&&H.layers.test(D.layers)&&(M.pushLight(H),H.castShadow&&M.pushShadow(H))}),M.setupLights(),O!==null&&O.updateLights(M.state.lightsArray),Re=this.localClippingEnabled,de=ne.init(this.clippingPlanes,Re),de===!0&&ne.setGlobalState(this.clippingPlanes,D),O!==null&&ge.render(M.state.shadowsArray,Z,D);let W=new Set;return S.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let Se=H.material;if(Se)if(Array.isArray(Se))for(let Ie=0;Ie<Se.length;Ie++){let xe=Se[Ie];Ut(xe,Z,D,H),W.add(xe)}else Ut(Se,Z,D,H),W.add(Se)}),M=b.pop(),O!==null&&O.renderEnd(),W},this.compileAsync=function(S,D,Z=null){let W=this.compile(S,D,Z);return new Promise(H=>{function Se(){if(W.forEach(function(Ie){let Ee=Ne.get(Ie).currentProgram;(Ee===void 0||Ee.isReady())&&W.delete(Ie)}),W.size===0){H(S);return}setTimeout(Se,10)}nt.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let Ri=null;function Ta(S){Ri&&Ri(S)}function Ji(){ci.stop()}function _s(){ci.start()}let ci=new Fd;ci.setAnimationLoop(Ta),typeof self<"u"&&ci.setContext(self),this.setAnimationLoop=function(S){Ri=S,B.setAnimationLoop(S),S===null?ci.stop():ci.start()},B.addEventListener("sessionstart",Ji),B.addEventListener("sessionend",_s),this.render=function(S,D){if(D!==void 0&&D.isCamera!==!0){Ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;O!==null&&O.renderStart(S,D);let Z=B.enabled===!0&&B.isPresenting===!0,W=I!==null&&($===null||Z)&&I.begin(R,$);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),B.enabled===!0&&B.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(B.cameraAutoUpdate===!0&&B.updateCamera(D),D=B.getCamera()),S.isScene===!0&&S.onBeforeRender(R,S,D,$),M=te.get(S,b.length),M.init(D),M.state.textureUnits=Ve.getTextureUnits(),b.push(M),ve.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?fe.setFromArrayCamera(D):ie.setFromProjectionMatrix(ve,Dn,D.reversedDepth),Re=this.localClippingEnabled,de=ne.init(this.clippingPlanes,Re),C=ye.get(S,x.length),C.init(),x.push(C),this.info.render.frame++,B.enabled===!0&&B.isPresenting===!0){let Ie=R.xr.getDepthSensingMesh();Ie!==null&&ar(Ie,D,-1/0,R.sortObjects)}ar(S,D,0,R.sortObjects),C.finish(),O!==null&&O.updateLights(M.state.lightsArray),R.sortObjects===!0&&C.sort(ke,At),ct=B.enabled===!1||B.isPresenting===!1||B.hasDepthSensing()===!1,ct&&Pe.addToRenderList(C,S),this.info.autoReset===!0&&this.info.reset(),de===!0&&ne.beginShadows();let H=M.state.shadowsArray;if(ge.render(H,S,D),de===!0&&ne.endShadows(),(W&&I.hasRenderPass())===!1){let Ie=C.opaque,xe=C.transmissive;if(M.setupLights(),D.isArrayCamera){let Ee=D.cameras;if(xe.length>0)for(let He=0,Je=Ee.length;He<Je;He++){let ht=Ee[He];ui(Ie,xe,S,ht)}ct&&Pe.render(S);for(let He=0,Je=Ee.length;He<Je;He++){let ht=Ee[He];Yn(C,S,ht,ht.viewport)}}else xe.length>0&&ui(Ie,xe,S,D),ct&&Pe.render(S),Yn(C,S,D)}$!==null&&J===0&&(Ve.updateMultisampleRenderTarget($),Ve.updateRenderTargetMipmap($)),W&&I.end(R),S.isScene===!0&&S.onAfterRender(R,S,D),k.resetDefaultState(),Y=-1,ee=null,b.pop(),b.length>0?(M=b[b.length-1],Ve.setTextureUnits(M.state.textureUnits),de===!0&&ne.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?C=x[x.length-1]:C=null,O!==null&&O.renderEnd()};function ar(S,D,Z,W){if(S.visible===!1)return;if(S.layers.test(D.layers)){if(S.isGroup)Z=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(D);else if(S.isLight)M.pushLight(S),S.castShadow&&M.pushShadow(S);else if(S.isSprite){let Ie=D.isArrayCamera?fe:ie;if(!S.frustumCulled||S.intersectsFrustum(Ie)){W&&Fe.setFromMatrixPosition(S.matrixWorld).applyMatrix4(ve);let xe=oe.update(S),Ee=S.material;Ee.visible&&C.push(S,xe,Ee,Z,Fe.z,null,D)}}else if(S.isMesh||S.isLine||S.isPoints){let Ie=D.isArrayCamera?fe:ie;if(!S.frustumCulled||S.intersectsFrustum(Ie)){let xe=oe.update(S),Ee=S.material;if(W&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Fe.copy(S.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Fe.copy(xe.boundingSphere.center)),Fe.applyMatrix4(S.matrixWorld).applyMatrix4(ve)),Array.isArray(Ee)){let He=xe.groups;for(let Je=0,ht=He.length;Je<ht;Je++){let Ue=He[Je],it=Ee[Ue.materialIndex];it&&it.visible&&C.push(S,xe,it,Z,Fe.z,Ue,D)}}else Ee.visible&&C.push(S,xe,Ee,Z,Fe.z,null,D)}}}let Se=S.children;for(let Ie=0,xe=Se.length;Ie<xe;Ie++)ar(Se[Ie],D,Z,W)}function Yn(S,D,Z,W){let{opaque:H,transmissive:Se,transparent:Ie}=S;M.setupLightsView(Z),de===!0&&ne.setGlobalState(R.clippingPlanes,Z),W&&pe.viewport(he.copy(W)),H.length>0&&Rn(H,D,Z),Se.length>0&&Rn(Se,D,Z),Ie.length>0&&Rn(Ie,D,Z),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function ui(S,D,Z,W){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[W.id]===void 0){let Ue=nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[W.id]=new cn(1,1,{generateMipmaps:!0,type:Ue?En:pn,minFilter:ls,samples:Math.max(4,yt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dt.workingColorSpace})}let Se=M.state.transmissionRenderTarget[W.id],Ie=W.viewport||he;Se.setSize(Ie.z*R.transmissionResolutionScale,Ie.w*R.transmissionResolutionScale);let xe=R.getRenderTarget(),Ee=R.getActiveCubeFace(),He=R.getActiveMipmapLevel();R.setRenderTarget(Se),R.getClearColor(Q),be=R.getClearAlpha(),be<1&&R.setClearColor(16777215,.5),R.clear(),ct&&Pe.render(Z);let Je=R.toneMapping;R.toneMapping=ii;let ht=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),M.setupLightsView(W),de===!0&&ne.setGlobalState(R.clippingPlanes,W),Rn(S,Z,W),Ve.updateMultisampleRenderTarget(Se),Ve.updateRenderTargetMipmap(Se),nt.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let it=0,Te=D.length;it<Te;it++){let Le=D[it],{object:We,geometry:Mt,material:_e,group:Bt}=Le;if(_e.side===fn&&We.layers.test(W.layers)){let rt=_e.side;_e.side=un,_e.needsUpdate=!0,or(We,Z,W,Mt,_e,Bt),_e.side=rt,_e.needsUpdate=!0,Ue=!0}}Ue===!0&&(Ve.updateMultisampleRenderTarget(Se),Ve.updateRenderTargetMipmap(Se))}R.setRenderTarget(xe,Ee,He),R.setClearColor(Q,be),ht!==void 0&&(W.viewport=ht),R.toneMapping=Je}function Rn(S,D,Z){let W=D.isScene===!0?D.overrideMaterial:null;for(let H=0,Se=S.length;H<Se;H++){let Ie=S[H],{object:xe,geometry:Ee,group:He}=Ie,Je=Ie.material;Je.allowOverride===!0&&W!==null&&(Je=W),xe.layers.test(Z.layers)&&or(xe,D,Z,Ee,Je,He)}}function or(S,D,Z,W,H,Se){O!==null&&H.isNodeMaterial&&O.setObject(S,H),S.onBeforeRender(R,D,Z,W,H,Se),S.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),H.onBeforeRender(R,D,Z,W,S,Se),H.transparent===!0&&H.side===fn&&H.forceSinglePass===!1?(H.side=un,H.needsUpdate=!0,R.renderBufferDirect(Z,D,W,H,S,Se),H.side=ki,H.needsUpdate=!0,R.renderBufferDirect(Z,D,W,H,S,Se),H.side=fn):R.renderBufferDirect(Z,D,W,H,S,Se),S.onAfterRender(R,D,Z,W,H,Se)}function Pi(S){let D=0;for(let Z of S)Z.texture!==null&&D++;return D}function Zi(S,D,Z){D.isScene!==!0&&(D=ot);let W=Ne.get(S),H=M.state.lights,Se=M.state.shadowsArray,Ie=H.state.version,xe=se.getParameters(S,H.state,Se,D,Z,M.state.lightProbeGridArray),Ee=se.getProgramCacheKey(xe),He=W.programs;W.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?D.environment:null,W.fog=D.fog;let Je=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;W.envMap=E.get(S.envMap||W.environment,Je),W.envMapRotation=W.environment!==null&&S.envMap===null?D.environmentRotation:S.envMapRotation,He===void 0&&(S.addEventListener("dispose",De),He=new Map,W.programs=He,W.programVariants=new Map);let ht=He.get(Ee);if(ht!==void 0){if(W.currentProgram===ht&&W.lightsStateVersion===Ie)return wa(S,xe),ht}else xe.uniforms=se.getUniforms(S),O!==null&&S.isNodeMaterial&&O.build(S,Z,xe),S.onBeforeCompile(xe,R),ht=se.acquireProgram(xe,Ee),He.set(Ee,ht),W.uniforms=xe.uniforms;let Ue=W.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ue.clippingPlanes=ne.uniform),wa(S,xe),W.needsLights=Ot(S),W.lightsStateVersion=Ie,W.needsLights&&(Ue.ambientLightColor.value=H.state.ambient,Ue.sunLights.value=H.state.sun,Ue.sunLightShadows.value=H.state.sunShadow,Ue.directionalLights.value=H.state.directional,Ue.directionalLightShadows.value=H.state.directionalShadow,Ue.spotLights.value=H.state.spot,Ue.spotLightShadows.value=H.state.spotShadow,Ue.rectAreaLights.value=H.state.rectArea,Ue.ltc_1.value=H.state.rectAreaLTC1,Ue.ltc_2.value=H.state.rectAreaLTC2,Ue.pointLights.value=H.state.point,Ue.pointLightShadows.value=H.state.pointShadow,Ue.hemisphereLights.value=H.state.hemi,Ue.sunShadowMatrix.value=H.state.sunShadowMatrix,Ue.sunShadowCascade.value=H.state.sunShadowCascade,Ue.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ue.spotLightMatrix.value=H.state.spotLightMatrix,Ue.spotLightMap.value=H.state.spotLightMap,Ue.pointShadowMatrix.value=H.state.pointShadowMatrix),W.numLightProbeGrids=Pi(M.state.lightProbeGridArray),W.currentProgram=ht,W.uniformsList=null,ht}function lr(S,D,Z,W,H){let Se=Ne.get(S),Ie=Se.currentProgram.id+","+W+","+H,xe=Se.programVariants.get(Ie);return xe===void 0?(xe=Zi(S,D,Z),Se.programVariants.set(Ie,xe)):(Se.currentProgram=xe,Se.uniformsList=null,Se.outputColorSpace=W,Se.toneMapping=H),xe}function Ea(S){if(S.uniformsList===null){let D=S.currentProgram.getUniforms();S.uniformsList=Qs.seqWithValue(D.seq,S.uniforms)}return S.uniformsList}function wa(S,D){let Z=Ne.get(S);Z.outputColorSpace=D.outputColorSpace,Z.batching=D.batching,Z.batchingColor=D.batchingColor,Z.instancing=D.instancing,Z.instancingColor=D.instancingColor,Z.instancingMorph=D.instancingMorph,Z.skinning=D.skinning,Z.morphTargets=D.morphTargets,Z.morphNormals=D.morphNormals,Z.morphColors=D.morphColors,Z.morphTargetsCount=D.morphTargetsCount,Z.numClippingPlanes=D.numClippingPlanes,Z.numIntersection=D.numClipIntersection,Z.vertexAlphas=D.vertexAlphas,Z.vertexTangents=D.vertexTangents,Z.toneMapping=D.toneMapping}function Ca(S,D,Z,W,H){D.isScene!==!0&&(D=ot),Ve.resetTextureUnits();let Se=D.fog,Ie=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?D.environment:null,xe=$===null?R.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:dt.workingColorSpace,Ee=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,He=E.get(W.envMap||Ie,Ee),Je=W.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,ht=!!Z.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ue=!!Z.morphAttributes.position,it=!!Z.morphAttributes.normal,Te=!!Z.morphAttributes.color,Le=ii;W.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Le=R.toneMapping);let We=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Mt=We!==void 0?We.length:0,_e=Ne.get(W),Bt=M.state.lights;if(de===!0&&(Re===!0||S!==ee)){let Tt=S===ee&&W.id===Y;ne.setState(W,S,Tt)}let rt=!1,rn=!1;W.version===_e.__version?_e.needsLights&&_e.lightsStateVersion!==Bt.state.version||H.isBatchedMesh&&_e.batching===!1||!H.isBatchedMesh&&_e.batching===!0||H.isBatchedMesh&&_e.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&_e.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&_e.instancing===!1||!H.isInstancedMesh&&_e.instancing===!0||H.isSkinnedMesh&&_e.skinning===!1||!H.isSkinnedMesh&&_e.skinning===!0||H.isInstancedMesh&&_e.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&_e.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&_e.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&_e.instancingMorph===!1&&H.morphTexture!==null||_e.envMap!==He||W.fog===!0&&_e.fog!==Se||_e.numClippingPlanes!==void 0&&(_e.numClippingPlanes!==ne.numPlanes||_e.numIntersection!==ne.numIntersection)||_e.vertexAlphas!==Je||_e.vertexTangents!==ht||_e.morphTargets!==Ue||_e.morphNormals!==it||_e.morphColors!==Te||_e.morphTargetsCount!==Mt||_e.numLightProbeGrids!==Pi(M.state.lightProbeGridArray)?rt=!0:(_e.outputColorSpace!==xe||_e.toneMapping!==Le)&&(rn=!0):(rt=!0,_e.__version=W.version);let Xt=_e.currentProgram;(rt===!0||rn===!0)&&(Xt=rn===!0?lr(W,D,H,xe,Le):Zi(W,D,H),O&&W.isNodeMaterial&&O.onUpdateProgram(W,Xt,_e));let ys=!1,Jn=!1,hi=!1,mt=Xt.getUniforms(),Vt=_e.uniforms;if(pe.useProgram(Xt.program)&&(ys=!0,Jn=!0,hi=!0),W.id!==Y&&(Y=W.id,Jn=!0),ys||ee!==S){pe.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),mt.setValue(L,"projectionMatrix",S.projectionMatrix),mt.setValue(L,"viewMatrix",S.matrixWorldInverse);let zt=mt.map.cameraPosition;zt!==void 0&&zt.setValue(L,qe.setFromMatrixPosition(S.matrixWorld)),yt.logarithmicDepthBuffer&&mt.setValue(L,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&mt.setValue(L,"isOrthographic",S.isOrthographicCamera===!0),ee!==S&&(ee=S,Jn=!0,hi=!0)}if(_e.needsLights&&(Bt.state.sunShadowMap.length>0&&mt.setValue(L,"sunShadowMap",Bt.state.sunShadowMap,Ve),Bt.state.directionalShadowMap.length>0&&mt.setValue(L,"directionalShadowMap",Bt.state.directionalShadowMap,Ve),Bt.state.spotShadowMap.length>0&&mt.setValue(L,"spotShadowMap",Bt.state.spotShadowMap,Ve),Bt.state.pointShadowMap.length>0&&mt.setValue(L,"pointShadowMap",Bt.state.pointShadowMap,Ve)),H.isSkinnedMesh){mt.setOptional(L,H,"bindMatrix"),mt.setOptional(L,H,"bindMatrixInverse");let Tt=H.skeleton;Tt&&(Tt.boneTexture===null&&Tt.computeBoneTexture(),mt.setValue(L,"boneTexture",Tt.boneTexture,Ve))}H.isBatchedMesh&&(mt.setOptional(L,H,"batchingTexture"),mt.setValue(L,"batchingTexture",H._matricesTexture,Ve),mt.setOptional(L,H,"batchingIdTexture"),mt.setValue(L,"batchingIdTexture",H._indirectTexture,Ve),mt.setOptional(L,H,"batchingColorTexture"),H._colorsTexture!==null&&mt.setValue(L,"batchingColorTexture",H._colorsTexture,Ve));let xn=Z.morphAttributes;if((xn.position!==void 0||xn.normal!==void 0||xn.color!==void 0)&&P.update(H,Z,Xt),(Jn||_e.receiveShadow!==H.receiveShadow)&&(_e.receiveShadow=H.receiveShadow,mt.setValue(L,"receiveShadow",H.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&D.environment!==null&&(Vt.envMapIntensity.value=D.environmentIntensity),Vt.dfgLUT!==void 0&&(Vt.dfgLUT.value=z_()),Jn){if(mt.setValue(L,"toneMappingExposure",R.toneMappingExposure),_e.needsLights&&nn(Vt,hi),Se&&W.fog===!0&&me.refreshFogUniforms(Vt,Se),me.refreshMaterialUniforms(Vt,W,Me,Ge,M.state.transmissionRenderTarget[S.id]),_e.needsLights&&_e.numLightProbeGrids>0){let Tt=A,zt=0;for(let Zn of M.state.lightProbeGridArray)Zn.texture!==null&&(Tt.textures[zt]=Zn.texture,Tt.min[zt]=Zn.boundingBox.min,Tt.max[zt]=Zn.boundingBox.max,Tt.resolution[zt]=Zn.resolution,Tt.intensity[zt]=Zn.intensity,zt++);for(let Zn in Tt)Tt[Zn].length=zt;Vt.probesSH.value=Tt.textures,Vt.probesMin.value=Tt.min,Vt.probesMax.value=Tt.max,Vt.probesResolution.value=Tt.resolution,Vt.probesIntensity.value=Tt.intensity}Qs.upload(L,Ea(_e),Vt,Ve)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Qs.upload(L,Ea(_e),Vt,Ve),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&mt.setValue(L,"center",H.center),mt.setValue(L,"modelViewMatrix",H.modelViewMatrix),mt.setValue(L,"normalMatrix",H.normalMatrix),mt.setValue(L,"modelMatrix",H.matrixWorld),W.uniformsGroups!==void 0){let Tt=W.uniformsGroups;for(let zt=0,Zn=Tt.length;zt<Zn;zt++){let Bu=Tt[zt];V.update(Bu,Xt),V.bind(Bu,Xt)}}return Xt}function nn(S,D){S.ambientLightColor.needsUpdate=D,S.sunLights.needsUpdate=D,S.sunLightShadows.needsUpdate=D,S.directionalLights.needsUpdate=D,S.directionalLightShadows.needsUpdate=D,S.pointLights.needsUpdate=D,S.pointLightShadows.needsUpdate=D,S.spotLights.needsUpdate=D,S.spotLightShadows.needsUpdate=D,S.rectAreaLights.needsUpdate=D,S.hemisphereLights.needsUpdate=D}function Ot(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(S,D,Z){let W=Ne.get(S);W.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Ne.get(S.texture).__webglTexture=D,Ne.get(S.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Z,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,D){let Z=Ne.get(S);Z.__webglFramebuffer=D,Z.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(S,D=0,Z=0){$=S,K=D,J=Z;let W=null,H=!1,Se=!1;if(S){let xe=Ne.get(S);if(xe.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(L.FRAMEBUFFER,xe.__webglFramebuffer),he.copy(S.viewport),Ce.copy(S.scissor),Qe=S.scissorTest,pe.viewport(he),pe.scissor(Ce),pe.setScissorTest(Qe),Y=-1;return}else if(xe.__webglFramebuffer===void 0)Ve.setupRenderTarget(S);else if(xe.__hasExternalTextures)Ve.rebindTextures(S,Ne.get(S.texture).__webglTexture,Ne.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Je=S.depthTexture;if(xe.__boundDepthTexture!==Je){if(Je!==null&&Ne.has(Je)&&(S.width!==Je.image.width||S.height!==Je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(S)}}let Ee=S.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(Se=!0);let He=Ne.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(He[D])?W=He[D][Z]:W=He[D],H=!0):S.samples>0&&Ve.useMultisampledRTT(S)===!1?W=Ne.get(S).__webglMultisampledFramebuffer:Array.isArray(He)?W=He[Z]:W=He,he.copy(S.viewport),Ce.copy(S.scissor),Qe=S.scissorTest}else he.copy(ze).multiplyScalar(Me).round(),Ce.copy(at).multiplyScalar(Me).round(),Qe=Oe;if(Z!==0&&(W=F),pe.bindFramebuffer(L.FRAMEBUFFER,W)&&pe.drawBuffers(S,W),pe.viewport(he),pe.scissor(Ce),pe.setScissorTest(Qe),H){let xe=Ne.get(S.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+D,xe.__webglTexture,Z)}else if(Se){let xe=D;for(let Ee=0;Ee<S.textures.length;Ee++){let He=Ne.get(S.textures[Ee]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ee,He.__webglTexture,Z,xe)}}else if(S!==null&&Z!==0){let xe=Ne.get(S.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,xe.__webglTexture,Z)}Y=-1};function sn(S){let D=Ne.get(S);return(D.__readFormat!==S.format||D.__readType!==S.type)&&(D.__readFormat=S.format,D.__readType=S.type,D.__formatReadable=yt.textureFormatReadable(S.format),D.__typeReadable=yt.textureTypeReadable(S.type)),D}this.readRenderTargetPixels=function(S,D,Z,W,H,Se,Ie,xe=0){if(!(S&&S.isWebGLRenderTarget)){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Ne.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ie!==void 0&&(Ee=Ee[Ie]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee){let He=pe.getBoundFramebuffer(L.READ_FRAMEBUFFER);pe.bindFramebuffer(L.READ_FRAMEBUFFER,Ee);try{let Je=S.textures[xe],ht=Je.format,Ue=Je.type;S.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+xe);let it=sn(Je);if(it.__formatReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(it.__typeReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=S.width-W&&Z>=0&&Z<=S.height-H&&L.readPixels(D,Z,W,H,T.convert(ht),T.convert(Ue),Se)}finally{pe.bindFramebuffer(L.READ_FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(S,D,Z,W,H,Se,Ie,xe=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Ne.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ie!==void 0&&(Ee=Ee[Ie]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee)if(D>=0&&D<=S.width-W&&Z>=0&&Z<=S.height-H){let He=pe.getBoundFramebuffer(L.READ_FRAMEBUFFER);pe.bindFramebuffer(L.READ_FRAMEBUFFER,Ee);let Je=S.textures[xe],ht=Je.format,Ue=Je.type;S.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+xe);let it=sn(Je);if(it.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(it.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Te=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Te),L.bufferData(L.PIXEL_PACK_BUFFER,Se.byteLength,L.STREAM_READ),L.readPixels(D,Z,W,H,T.convert(ht),T.convert(Ue),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),pe.bindFramebuffer(L.READ_FRAMEBUFFER,He);let Le=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await nd(L,Le,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Te),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Se),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(Te),L.deleteSync(Le),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,D=null,Z=0){let W=Math.pow(2,-Z),H=Math.floor(S.image.width*W),Se=Math.floor(S.image.height*W),Ie=D!==null?D.x:0,xe=D!==null?D.y:0;Ve.setTexture2D(S,0),pe.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,Z,0,0,Ie,xe,H,Se),pe.unbindTexture()},this.copyTextureToTexture=function(S,D,Z=null,W=null,H=0,Se=0){let Ie,xe,Ee,He,Je,ht,Ue,it,Te,Le=S.isCompressedTexture?S.mipmaps[Se]:S.image;if(Z!==null)Ie=Z.max.x-Z.min.x,xe=Z.max.y-Z.min.y,Ee=Z.isBox3?Z.max.z-Z.min.z:1,He=Z.min.x,Je=Z.min.y,ht=Z.isBox3?Z.min.z:0;else{let mt=Math.pow(2,-H);Ie=Math.floor(S.width*mt),xe=Math.floor(S.height*mt),S.isDataArrayTexture?Ee=Le.depth:S.isData3DTexture?Ee=Math.floor(Le.depth*mt):Ee=1,He=0,Je=0,ht=0}W!==null?(Ue=W.x,it=W.y,Te=W.z):(Ue=0,it=0,Te=0);let We=T.convert(D.format),Mt=T.convert(D.type),_e;D.isData3DTexture?(Ve.setTexture3D(D,0),_e=L.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Ve.setTexture2DArray(D,0),_e=L.TEXTURE_2D_ARRAY):(Ve.setTexture2D(D,0),_e=L.TEXTURE_2D),pe.activeTexture(L.TEXTURE0),pe.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,D.flipY),pe.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),pe.pixelStorei(L.UNPACK_ALIGNMENT,D.unpackAlignment);let Bt=pe.getParameter(L.UNPACK_ROW_LENGTH),rt=pe.getParameter(L.UNPACK_IMAGE_HEIGHT),rn=pe.getParameter(L.UNPACK_SKIP_PIXELS),Xt=pe.getParameter(L.UNPACK_SKIP_ROWS),ys=pe.getParameter(L.UNPACK_SKIP_IMAGES);pe.pixelStorei(L.UNPACK_ROW_LENGTH,Le.width),pe.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Le.height),pe.pixelStorei(L.UNPACK_SKIP_PIXELS,He),pe.pixelStorei(L.UNPACK_SKIP_ROWS,Je),pe.pixelStorei(L.UNPACK_SKIP_IMAGES,ht);let Jn=S.isDataArrayTexture||S.isData3DTexture,hi=D.isDataArrayTexture||D.isData3DTexture;if(S.isDepthTexture){let mt=Ne.get(S),Vt=Ne.get(D),xn=Ne.get(mt.__renderTarget),Tt=Ne.get(Vt.__renderTarget);pe.bindFramebuffer(L.READ_FRAMEBUFFER,xn.__webglFramebuffer),pe.bindFramebuffer(L.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let zt=0;zt<Ee;zt++)Jn&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ne.get(S).__webglTexture,H,ht+zt),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ne.get(D).__webglTexture,Se,Te+zt)),L.blitFramebuffer(He,Je,He+Ie,Je+xe,Ue,it,Ue+Ie,it+xe,L.DEPTH_BUFFER_BIT,L.NEAREST);pe.bindFramebuffer(L.READ_FRAMEBUFFER,null),pe.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(H!==0||S.isRenderTargetTexture||Ne.has(S)){let mt=Ne.get(S),Vt=Ne.get(D);pe.bindFramebuffer(L.READ_FRAMEBUFFER,G),pe.bindFramebuffer(L.DRAW_FRAMEBUFFER,q);for(let xn=0;xn<Ee;xn++)Jn?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,mt.__webglTexture,H,ht+xn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,mt.__webglTexture,H),hi?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Vt.__webglTexture,Se,Te+xn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Vt.__webglTexture,Se),H!==0?L.blitFramebuffer(He,Je,He+Ie,Je+xe,Ue,it,Ue+Ie,it+xe,L.COLOR_BUFFER_BIT,L.NEAREST):hi?L.copyTexSubImage3D(_e,Se,Ue,it,Te+xn,He,Je,Ie,xe):L.copyTexSubImage2D(_e,Se,Ue,it,He,Je,Ie,xe);pe.bindFramebuffer(L.READ_FRAMEBUFFER,null),pe.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else hi?S.isDataTexture||S.isData3DTexture?L.texSubImage3D(_e,Se,Ue,it,Te,Ie,xe,Ee,We,Mt,Le.data):D.isCompressedArrayTexture?L.compressedTexSubImage3D(_e,Se,Ue,it,Te,Le.width,Le.height,Ee,We,Le.data):L.texSubImage3D(_e,Se,Ue,it,Te,Ie,xe,Ee,We,Mt,Le):S.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Se,Ue,it,Ie,xe,We,Mt,Le.data):S.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Se,Ue,it,Le.width,Le.height,We,Le.data):L.texSubImage2D(L.TEXTURE_2D,Se,Ue,it,Ie,xe,We,Mt,Le);pe.pixelStorei(L.UNPACK_ROW_LENGTH,Bt),pe.pixelStorei(L.UNPACK_IMAGE_HEIGHT,rt),pe.pixelStorei(L.UNPACK_SKIP_PIXELS,rn),pe.pixelStorei(L.UNPACK_SKIP_ROWS,Xt),pe.pixelStorei(L.UNPACK_SKIP_IMAGES,ys),Se===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&L.generateMipmap(_e),pe.unbindTexture()},this.initRenderTarget=function(S){Ne.get(S).__webglFramebuffer===void 0&&Ve.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Ve.setTextureCube(S,0):S.isData3DTexture?Ve.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Ve.setTexture2DArray(S,0):Ve.setTexture2D(S,0),pe.unbindTexture()},this.resetState=function(){K=0,J=0,$=null,pe.reset(),k.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}};var ha=class i extends Lt{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,s=t.color!==void 0?new je(t.color):new je(8355711),r=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,l=t.shader||i.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,u=new Sn,d=new N,h=new N,f=new N,g=new ft,_=new N(0,0,-1),p=new bt,m=new N,v=new N,w=new bt,A=new ft,C=new cn(r,a,{samples:c,type:En}),M=new Zt({name:l.name!==void 0?l.name:"unspecified",uniforms:Cl.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});M.uniforms.tDiffuse.value=C.texture,M.uniforms.color.value=s,M.uniforms.textureMatrix.value=A,this.material=M,this.onBeforeRender=function(x,b,I){let R=this.getReflectionCamera(I);if(h.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(I.matrixWorld),g.extractRotation(n.matrixWorld),d.set(0,0,1),d.applyMatrix4(g),m.subVectors(h,f),m.dot(d)>0===!0&&this.forceUpdate===!1)return;m.reflect(d).negate(),m.add(h),g.extractRotation(I.matrixWorld),_.set(0,0,-1),_.applyMatrix4(g),_.add(f),v.subVectors(h,_),v.reflect(d).negate(),v.add(h),R.position.copy(m),R.up.set(0,1,0),R.up.applyMatrix4(g),R.up.reflect(d),R.lookAt(v),R.far=I.far,R.updateMatrixWorld(),R.projectionMatrix.copy(I.projectionMatrix),R.projectionMatrix.elements[8]*=-1,R.projectionMatrix.elements[12]*=-1,A.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),A.multiply(R.projectionMatrix),A.multiply(R.matrixWorldInverse),A.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(d,h),u.applyMatrix4(R.matrixWorldInverse),p.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let O=R.projectionMatrix;R.isOrthographicCamera?(w.x=(Math.sign(p.x)+O.elements[8])/O.elements[0],w.y=(Math.sign(p.y)+O.elements[9])/O.elements[5],w.z=-I.far,w.w=1):(w.x=(Math.sign(p.x)+O.elements[8])/O.elements[0],w.y=(Math.sign(p.y)+O.elements[9])/O.elements[5],w.z=-1,w.w=(1+O.elements[10])/O.elements[14]),p.multiplyScalar(2/p.dot(w)),O.elements[2]=p.x,O.elements[6]=p.y,R.isOrthographicCamera?(O.elements[10]=p.z-o,O.elements[14]=p.w-1):(O.elements[10]=p.z+1-o,O.elements[14]=p.w),n.visible=!1;let F=x.getRenderTarget(),G=x.xr.enabled,q=x.shadowMap.autoUpdate;x.xr.enabled=!1,x.shadowMap.autoUpdate=!1,x.setRenderTarget(C),x.state.buffers.depth.setMask(!0),x.autoClear===!1&&x.clear(),x.render(b,R),x.xr.enabled=G,x.shadowMap.autoUpdate=q,x.setRenderTarget(F);let K=I.viewport;K!==void 0&&x.state.viewport(K),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return C},this.dispose=()=>{super.dispose(),C.dispose(),n.material.dispose()},this.getReflectionCamera=function(x){let b=this._reflectionCameras.get(x);return b===void 0&&(b=x.clone(),this._reflectionCameras.set(x,b)),b}}};ha.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var da=new N;function Nn(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;da.copy(e),da[n]=0,da.normalize();let c=.5*a/(a+o),u=1-da.angleTo(i)/l;return Math.sign(da[t])===1?u*c:o/(a+o)+c+c*(1-u)}var Ul=class i extends vn{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new N,c=new N,u=new N(e,t,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,g=d.length/6,_=new N,p=.5/a;for(let m=0,v=0;m<d.length;m+=3,v+=2)switch(l.fromArray(d,m),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),d[m+0]=u.x*Math.sign(l.x)+c.x*r,d[m+1]=u.y*Math.sign(l.y)+c.y*r,d[m+2]=u.z*Math.sign(l.z)+c.z*r,h[m+0]=c.x,h[m+1]=c.y,h[m+2]=c.z,Math.floor(m/g)){case 0:_.set(1,0,0),f[v+0]=Nn(_,c,"z","y",r,n),f[v+1]=1-Nn(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),f[v+0]=1-Nn(_,c,"z","y",r,n),f[v+1]=1-Nn(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),f[v+0]=1-Nn(_,c,"x","z",r,e),f[v+1]=Nn(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),f[v+0]=1-Nn(_,c,"x","z",r,e),f[v+1]=1-Nn(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),f[v+0]=1-Nn(_,c,"x","y",r,e),f[v+1]=1-Nn(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),f[v+0]=Nn(_,c,"x","y",r,e),f[v+1]=1-Nn(_,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var hn=3.2,qt=1.8,qd=15073298,Xe=(i,e={})=>new Vi({color:i,roughness:.5,metalness:.1,...e}),_t=(i,e,t=0,n=0,s=0)=>{let r=new Lt(i,e);return r.position.set(t,n,s),r},wt=(i,e,t,n,s,r,a)=>_t(new vn(i,e,t),n,s,r,a),$t=(i,e,t,n,s,r,a,o,l=4)=>_t(new Ul(i,e,t,l,n),s,r,a,o),mn=(i,e,t,n,s,r)=>_t(new bn(i,e),t,n,s,r);function fa(i,e,t,n=Bi){let s=new n,r=-i/2,a=-e/2;return s.moveTo(r+t,a),s.lineTo(r+i-t,a),s.quadraticCurveTo(r+i,a,r+i,a+t),s.lineTo(r+i,a+e-t),s.quadraticCurveTo(r+i,a+e,r+i-t,a+e),s.lineTo(r+t,a+e),s.quadraticCurveTo(r,a+e,r,a+e-t),s.lineTo(r,a+t),s.quadraticCurveTo(r,a,r+t,a),s}function bu(i,e,t,n,s=.03,r=.008){let a=fa(i,e,s);return a.holes.push(fa(i-t*2,e-t*2,.008,Ui)),new Oi(a,{depth:n,bevelEnabled:r>0,bevelSize:r,bevelThickness:r,bevelSegments:2,curveSegments:6})}function tn(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e;let s=n.getContext("2d"),r=new Fr(n);return r.colorSpace=an,r.anisotropy=8,r.redraw=(...a)=>{s.clearRect(0,0,i,e),t(s,i,e,...a),r.needsUpdate=!0},r.redraw(),r}var k_='"Hanken Grotesk","Noto Sans TC","PingFang TC","Microsoft JhengHei",system-ui,sans-serif';function pa(i,e,t,n,s,r,{weight:a=750,align:o="center",stretch:l="expanded"}={}){i.textAlign=o,i.textBaseline="middle","fontStretch"in i&&(i.fontStretch=l);let c=d=>{i.font=`${a} ${d}px ${k_}`,"letterSpacing"in i&&(i.letterSpacing=`${(-d*.035).toFixed(1)}px`)};c(r);let u=i.measureText(e).width;return u>s&&(r*=s/u,c(r)),i.fillText(e,t,n),r}var W_,X_=()=>W_??=(()=>{let i=document.querySelector(".logo svg"),e=[...i.querySelectorAll("path")],t=i.getBBox();return{red:new Path2D(e[0].getAttribute("d")),dark:new Path2D(e[1].getAttribute("d")),x:t.x,y:t.y,w:t.width,h:t.height}})();function wi(i,e,t,n,s,r,{dark:a="#0b0b0c",red:o="#e60012",tall:l=1.55,...c}={}){if(e)return i.fillStyle=a,pa(i,e,t,n,s,r,c);let u=X_(),d=Math.min(s/u.w,r*l/u.h);i.save(),i.translate(t-u.w*d/2,n-u.h*d/2),i.scale(d,d),i.translate(-u.x,-u.y),i.fillStyle=o,i.fill(u.red,"evenodd"),i.fillStyle=a,i.fill(u.dark,"evenodd"),i.restore()}function Yd(i){return new Zt({toneMapped:!1,uniforms:{uT:{value:0},uMask:{value:i},uOn:{value:1},uHome:{value:0},uDim:{value:1},uPulse:{value:9},uPix:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`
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
      }`})}function Jd(i,e,t){let n=new St,s={},r=$=>{let Y=new St;return Y.userData.mats=[],n.add(Y),s[$]=Y,Y},a=($,Y)=>(Y.userData.c=Y.color.clone(),Y.userData.e=Y.emissiveIntensity??0,Y.userData.env=Y.envMapIntensity??1,$.userData.mats.push(Y),Y),o=r("frame"),l=a(o,Xe(1776415,{metalness:.9,roughness:.3}));o.add(_t(bu(hn+.036,qt+.036,.018,.036,.024,.005),l,0,0,0)),o.add($t(.56,.05,.034,.012,l,0,-qt/2-.034,.02));let c=a(o,new Ct({map:e,transparent:!0,toneMapped:!1}));o.add(mn(.448,.042,c,0,-qt/2-.036,.0375));let u=a(o,new Ct({color:qd,toneMapped:!1})),d=mn(.011,.011,u,.245,-qt/2-.036,.0375);d.rotation.z=Math.PI/4,o.add(d);let h=r("panel");h.add(mn(hn,qt,i,0,0,.012)),h.add(wt(hn+.01,qt+.01,.016,a(h,Xe(657933,{roughness:.3})),0,0,0));let f=a(h,new Ai({color:0,transparent:!0,opacity:.022,roughness:.08,metalness:0,clearcoat:1,envMapIntensity:1.1}));h.add(mn(hn,qt,f,0,0,.016));let g=r("diffuser"),_=a(g,new Vi({color:13225172,transparent:!0,opacity:.46,roughness:.75,emissive:16777215,emissiveIntensity:.1,side:fn,depthWrite:!1}));g.add(mn(hn-.02,qt-.02,_,0,0,0)),g.add(_t(bu(hn,qt,.012,.008,.02,0),a(g,Xe(12106955,{roughness:.4,metalness:.3})),0,0,0));let p=r("light");p.add(wt(hn,qt,.02,a(p,Xe(3816e3,{roughness:.8})),0,0,-.02)),p.add(_t(bu(hn+.02,qt+.02,.02,.06,.02,0),a(p,Xe(9475232,{metalness:.9,roughness:.35})),0,0,-.03));let m=12,v=6,w=m*v,A=a(p,new Vi({color:16777215,emissive:16777215,emissiveIntensity:5})),C=new ts(new ss(.026,12,8,0,6.3,0,1.6),A,w),M=new ft().makeRotationX(Math.PI/2),x=[];for(let $=0;$<w;$++){let Y=($%m-(m-1)/2)*.262,ee=(Math.floor($/m)-(v-1)/2)*.29;M.setPosition(Y,ee,-.005),C.setMatrixAt($,M),x.push(Y,ee,.02)}for(let $=0;$<v;$++)p.add(wt(hn-.1,.05,.006,a(p,Xe(11844044,{roughness:.6})),0,($-(v-1)/2)*.29,-.007));p.add(C);let b=new Gt;b.setAttribute("position",new pt(x,3));let I=a(p,new ks({size:.74,map:Y_(),transparent:!0,blending:as,depthWrite:!1,color:16777215,opacity:.85,toneMapped:!1}));p.add(new ns(b,I)),s.glowMat=I;let R=r("board"),U=a(R,Xe(10132643,{metalness:.85,roughness:.45}));R.add(wt(hn-.04,qt-.04,.02,U,0,0,0));for(let $ of[-.55,0,.55])R.add(wt(hn-.3,.03,.022,U,0,$,.004));q_(R,a);let O=r("sound"),F=a(O,Xe(921105,{roughness:.6})),G=a(O,Xe(3816006,{metalness:.5,roughness:.35}));s.cones=[];for(let $ of[-1,1]){O.add($t(.62,.2,.1,.03,F,$*1.12,-.76,0));for(let Y of[-.15,.15]){let ee=_t(new ss(.085,24,12,0,6.3,0,1.1),G,$*1.12+Y,-.76,-0);ee.rotation.x=Math.PI/2,ee.scale.set(1,.7,1),O.add(ee),s.cones.push(ee);let he=_t(new bi(.082,.008,8,32),G,$*1.12+Y,-.76,.052);O.add(he)}}let q=r("cover"),K=a(q,Xe(1315864,{roughness:.55,metalness:.25}));q.add($t(hn+.03,qt+.03,.03,.014,K,0,0,0)),q.add($t(hn-.7,.9,.11,.045,K,0,-.34,-.05));let J=a(q,Xe(328966,{roughness:.9}));for(let $=0;$<26;$++)q.add(wt(.05,.12,.01,J,-1.2+$*.096,.55,-.026));s.feet=new St,q.add(s.feet);{let $=a(q,Xe(2763568,{metalness:.95,roughness:.34})),Y=new Oi(fa(1.36,.5,.07),{depth:.012,bevelEnabled:!0,bevelSize:.004,bevelThickness:.004,bevelSegments:2,curveSegments:10}),ee=_t(Y,$,0,-qt/2-.285,.02);ee.rotation.x=-Math.PI/2,s.feet.add(ee),s.feet.add($t(.46,.42,.03,.012,$,0,-qt/2-.075,-.045))}return{group:n,L:s}}function q_(i,e){let t=tn(1024,640,(h,f,g)=>{h.fillStyle="#0c4634",h.fillRect(0,0,f,g),h.strokeStyle="rgba(120,205,160,.34)",h.lineWidth=2;let _=7,p=()=>(_=_*16807%2147483647)/2147483647;for(let m=0;m<150;m++){let v=p()*f,w=p()*g;h.beginPath(),h.moveTo(v,w);for(let A=0;A<4;A++){let C=20+p()*110,M=Math.floor(p()*8)*Math.PI/4;v+=Math.cos(M)*C,w+=Math.sin(M)*C,h.lineTo(v,w)}h.stroke(),h.fillStyle="rgba(222,190,110,.8)",h.beginPath(),h.arc(v,w,3.4,0,7),h.fill()}h.fillStyle="rgba(240,250,245,.75)",h.font="600 15px monospace",["HDMI1","HDMI2","HDMI3","USB1","USB2","CI+","LAN","TUNER","OPTICAL"].forEach((m,v)=>h.fillText(m,40+v*106,g-20));for(let m=0;m<130;m++)h.fillStyle=p()>.5?"#c9b48a":"#1d1d20",h.fillRect(p()*f,p()*g,9,5)}),n=new St;n.position.set(.52,-.12,.03),i.add(n),i.userData.main=n,n.add(wt(1.2,.75,.018,e(i,Xe(16777215,{map:t,roughness:.5})),0,0,0));let s=e(i,Xe(1118484,{roughness:.4})),r=e(i,Xe(13883620,{metalness:.55,roughness:.35})),a=e(i,Xe(13214810,{metalness:1,roughness:.3})),o=e(i,Xe(2371662,{roughness:.4,metalness:.3}));n.add(wt(.3,.3,.02,s,-.08,.08,.02));for(let h=0;h<9;h++)n.add(wt(.022,.27,.085,r,-.2+h*.03,.08,.07));n.add(wt(.13,.1,.02,s,.2,.16,.018)),n.add(wt(.13,.1,.02,s,.2,.02,.018)),n.add(wt(.2,.12,.03,r,-.42,.24,.02));let l=new St;n.add(l),i.userData.ports=l;let c=e(i,Xe(12830674,{metalness:1,roughness:.25,emissive:qd,emissiveIntensity:0}));i.userData.portMat=c,[.09,.09,.09,.08,.08,.14,.1,.1,.06].reduce((h,f,g)=>(l.add(wt(f,.1,g===7?.12:.07,g===8?a:c,h+f/2,-.33,.045)),h+f+.035),-.565);let u=new St;u.position.set(-.75,-.1,.03),i.add(u),u.add(wt(.85,.7,.018,e(i,Xe(12162910,{roughness:.7})),0,0,0));for(let[h,f,g]of[[-.25,.15,.06],[-.1,.17,.06],[-.28,-.05,.045],[.28,-.2,.04],[.18,-.2,.04]]){let _=_t(new Fn(g,g,.16,20),o,h,f,.085);_.rotation.x=Math.PI/2,u.add(_)}u.add(wt(.2,.2,.14,e(i,Xe(14726466,{roughness:.6})),.1,.08,.07)),u.add(wt(.03,.3,.12,r,.32,.12,.06)),u.add(wt(.03,.3,.12,r,-.02,-.18,.06));let d=e(i,Xe(15263982,{roughness:.6}));i.add(wt(.34,.06,.006,d,-.2,-.02,.05)),i.add(wt(.16,.5,.006,d,.45,.5,.03)),i.add(wt(1.1,.12,.018,e(i,Xe(16777215,{map:t})),.45,.74,.03))}var Bl;function Y_(){return Bl||(Bl=tn(128,128,i=>{let e=i.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.25,"rgba(255,255,255,.38)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.fillRect(0,0,128,128)}),Bl)}var Au=(i,e,t)=>{let n=new Wr(fa(i,e,t),12),s=n.attributes.position,r=n.attributes.uv;for(let a=0;a<s.count;a++)r.setXY(a,s.getX(a)/i+.5,s.getY(a)/e+.5);return n};function Zd(i){let e=new St,t=Xe(11843518,{metalness:1,roughness:.3}),n=new Oi(fa(2.5,1.61,.15),{depth:.056,bevelEnabled:!0,bevelSize:.008,bevelThickness:.008,bevelSegments:3,curveSegments:14});e.add(_t(n,t,0,0,-.028)),e.add(_t(Au(2.5,1.61,.15),new Ai({color:131587,roughness:.1,clearcoat:1}),0,0,.0365));let s=new Ct({map:i,toneMapped:!1});e.add(_t(Au(2.37,1.481,.09),s,0,0,.038)),e.add(_t(Au(2.37,1.481,.09),new Ai({color:0,transparent:!0,opacity:.02,roughness:.05,clearcoat:1}),0,0,.04));let r=_t(new Fn(.07,.07,.02,32),Xe(328967,{roughness:.1,metalness:.9}),1.04,.6,-.045);return r.rotation.x=Math.PI/2,e.add(r),{group:e,scr:s}}function $d(i){let e=new St,t=Xe(9277592,{metalness:1,roughness:.24}),n=Xe(1513243,{roughness:.72}),s=[[0,-.1],[.58,-.1],[.67,-.055],[.703,.01],[.7,.07],[.68,.103],[.662,.108],[.655,.1]].map(g=>new ue(...g)),r=_t(new qs(s,96),t);r.rotation.x=Math.PI/2,e.add(r),e.add(_t(new Mi(.66,96),new Ai({color:131587,roughness:.08,clearcoat:1}),0,0,.103));let a=new Ct({map:i,transparent:!0,toneMapped:!1});e.add(_t(new Mi(.64,96),a,0,0,.106));let o=_t(new Fn(.06,.06,.07,32),t,.725,0,0);o.rotation.z=Math.PI/2,e.add(o);let l=new Bi,c=new Ui,u=90,d=(g,_)=>{let p=Math.sin(g);return[Math.cos(g)*(.8-_),p*(.86-_)]};for(let g=0;g<=u;g++){let _=g/u*Math.PI*2,p=d(_,0),m=d(_,.075);g?l.lineTo(...p):l.moveTo(...p),g?c.lineTo(...m):c.moveTo(...m)}l.holes.push(c);let h=new Oi(l,{depth:.62,bevelEnabled:!0,bevelSize:.015,bevelThickness:.02,bevelSegments:2});h.translate(0,0,-.31);let f=h.attributes.position;for(let g=0;g<f.count;g++){let _=f.getX(g),p=wl.clamp((_+.8)/1.6,0,1),m=.7+.42*p;f.setZ(g,f.getZ(g)*m)}h.rotateY(-Math.PI/2),h.computeVertexNormals(),e.add(_t(h,n,0,0,-.74));for(let g of[-.34,-.2,.2,.34])e.add(wt(.075,.045,.03,Xe(263173),0,g,-1.535));return e.add(_t(new bi(0,0,3,3),t)),{group:e,scr:a}}function Kd(i,e,t){let n=new St,s=tn(512,64,(d,h,f)=>{d.fillStyle="#1a1a1f",d.fillRect(0,0,h,f),d.fillStyle="#060608";for(let g=0;g<f;g+=6)for(let _=g/6%2*3;_<h;_+=6)d.beginPath(),d.arc(_,g,1.9,0,7),d.fill()});s.wrapS=s.wrapT=Us,s.repeat.set(4,1);let r=Xe(16777215,{map:s,roughness:.65,metalness:.4}),a=Xe(657932,{roughness:.15,metalness:.5});n.add($t(3.5,.28,.3,.1,a,0,.16,0,8)),n.add($t(3.4,.17,.03,.014,r,0,.165,.139)),n.add(mn(.36,.12,new Ct({map:i,transparent:!0,toneMapped:!1}),0,.175,.158)),n.add(mn(.4,.1,new Ct({map:e,transparent:!0,toneMapped:!1}),1.36,.175,.158));let o=new St;o.position.set(-1.25,0,-1.15),n.add(o),o.add(mn(.44,.11,new Ct({map:e,transparent:!0,toneMapped:!1}),0,.235,.478));let l=Xe(1184278,{roughness:.8});o.add($t(.95,1.18,.95,.03,l,0,.71,0));for(let d of[-.36,.36])for(let h of[-.36,.36])o.add(_t(new Fn(.05,.04,.12,16),Xe(13159638,{metalness:1,roughness:.2}),d,.06,h));let c=_t(new ss(.3,40,16,0,6.3,0,1),Xe(2500141,{roughness:.35,metalness:.4}),0,.66,.36);c.rotation.x=Math.PI/2,c.scale.set(1.05,.55,1.05),o.add(c),o.add(_t(new bi(.325,.026,12,60),Xe(3816002,{metalness:1,roughness:.3}),0,.66,.478));let u=[15073298,15329774,9211028,1776415].map((d,h)=>{let f=new St,g=Xe(d,{metalness:.75,roughness:.34});return f.add($t(.5,.42,.5,.075,g,0,.22,0,6)),f.add($t(.44,.03,.44,.014,Xe(526346,{roughness:.8}),0,.43,0)),f.add(mn(.34,.085,new Ct({map:h===1?t:e,transparent:!0,toneMapped:!1}),0,.2,.2515)),f.position.set([.35,1,1.62,.98][h],0,[-.95,-1.25,-.9,-.6][h]),f.rotation.y=[.35,-.15,-.5,.2][h],n.add(f),f});return{group:n,sub:o,cone:c,cubes:u}}function Qd(i){let e=new St,t=Xe(855312,{roughness:.28,metalness:.35}),n=new Ai({color:15856115,roughness:.3,clearcoat:.6}),s=Xe(9278110,{metalness:1,roughness:.25}),r=[[0,.02],[.74,.02],[.79,.06],[.8,.2],[.78,.27],[.74,.3],[0,.3]].map(h=>new ue(...h));e.add(_t(new qs(r,96),t));let a=_t(new Mi(.735,90),n,0,.3015,0);a.rotation.x=-Math.PI/2,e.add(a);let o=_t(new bi(.742,.009,8,96),s,0,.3,0);o.rotation.x=Math.PI/2,e.add(o),e.add($t(.27,.012,.46,.006,Xe(1908002,{roughness:.4}),0,.305,-.42));let l=_t(new Fn(.075,.075,.02,40),s,0,.31,-.18);e.add(l);let c=mn(.66,.165,new Ct({map:i,transparent:!0,toneMapped:!1}),0,.304,.29);c.rotation.set(-Math.PI/2,0,Math.PI/2),e.add(c);let u=_t(new Mi(.018,20),new Ct({color:15073298,toneMapped:!1}),0,.3225,-.18);u.rotation.x=-Math.PI/2,e.add(u);let d=[-1,1].map(h=>{let f=new St;f.position.set(h*.52,.03,-.58);for(let g=0;g<3;g++){let _=new St;_.rotation.y=g*Math.PI*2/3,_.add(wt(.34,.008,.03,Xe(3947588),.17,0,0)),f.add(_)}return e.add(f),f});return{group:e,brushes:d}}function jd(i){let e=new St,t=Xe(13027794,{metalness:.72,roughness:.36}),n=Xe(1118484,{roughness:.4});e.add($t(.95,1.45,.95,.15,t,0,.8,0,8)),e.add($t(.97,.12,.97,.05,n,0,.06,0)),e.add($t(.99,.2,.99,.09,n,0,1.5,0,6)),e.add(mn(.62,.155,new Ct({map:i,transparent:!0,toneMapped:!1}),0,1.12,.4765));let s=wt(.7,.02,.7,Xe(0,{roughness:1}),0,1.602,0);e.add(s);let r=new St;r.position.set(0,1.61,-.4),r.add($t(.8,.05,.8,.025,Xe(3882052,{roughness:.35,metalness:.5}),0,.02,.4)),r.add($t(.3,.012,.12,.005,Xe(2763313,{roughness:.2}),0,.05,.66));let a=_t(new Mi(.02,16),new Ct({color:15073298,toneMapped:!1}),0,.058,.66);return a.rotation.x=-Math.PI/2,r.add(a),e.add(r),{group:e,lid:r}}function ef(i){let e=new St,t=Xe(15132910,{roughness:.42}),n=Xe(1052692,{roughness:.2}),s=tn(1024,256,(o,l,c)=>{o.fillStyle="#e6e8ee",o.fillRect(0,0,l,c),o.fillStyle="#55575f";for(let u=14;u<c-6;u+=13)for(let d=6;d<l;d+=13)o.beginPath(),o.arc(d,u,3.1,0,7),o.fill()});e.add(_t(new Fn(.56,.58,.82,64,1,!0),t,0,1.02,0)),e.add(_t(new Fn(.58,.57,.6,64,1,!0),Xe(16777215,{map:s,roughness:.5}),0,.33,0)),e.add(_t(new Fn(.53,.565,.07,64),n,0,1.46,0)),e.add($t(.3,1.42,.12,.05,n,0,.74,.54));let r=_t(new bi(.045,.008,8,30),new Ct({color:15073298,toneMapped:!1}),0,.3,.605);e.add(r);let a=mn(.5,.125,new Ct({map:i,transparent:!0,toneMapped:!1}),0,.86,.603);return a.rotation.z=Math.PI/2,e.add(a),{group:e}}var Un=3.6,dn=2.3,wn=.62;function tf(i,e,t){let n=Xe(12159577,{roughness:.92,metalness:0}),s=Xe(8149559,{roughness:1}),r=Xe(16777215,{map:i,roughness:.92,metalness:0}),a=Xe(16777215,{map:e,roughness:.92,metalness:0}),o=Xe(16777215,{map:t,roughness:.92,metalness:0}),l=new St,c=.012,u=(_,p,m,v,w,A,C)=>{let M=mn(_,p,m,v,w,A);M.rotation.y=C,l.add(M);let x=mn(_,p,s,v,w,A);x.rotation.y=C+Math.PI,x.position.x-=Math.sin(C)*c,x.position.z-=Math.cos(C)*c,l.add(x)};u(Un,dn,r,0,dn/2,wn/2,0),u(Un,dn,r,0,dn/2,-wn/2,Math.PI),u(wn,dn,a,Un/2,dn/2,0,Math.PI/2),u(wn,dn,a,-Un/2,dn/2,0,-Math.PI/2);let d=[],h=(_,p,m,v,w,A)=>{let C=new St,M=new St;C.position.set(m,dn,v),C.rotation.y=w,C.add(M),M.add(wt(_,.012,p,n,0,0,-p/2)),l.add(C),d.push({k:M,long:A})};h(wn,.4,Un/2,0,Math.PI/2,!1),h(wn,.4,-Un/2,0,-Math.PI/2,!1),h(Un,wn/2,0,wn/2,0,!0),h(Un,wn/2,0,-wn/2,Math.PI,!0);let f=wt(Un+.01,.004,.14,Xe(14268810,{roughness:.35}),0,dn+.012,0);return l.add(f),{group:l,flaps:d,tape:f,solid:[a,a,o,n,r,r],set(_){for(let p of d){let m=p.long?_:wl.clamp(_*1.7-0,0,1);p.k.rotation.x=m*2.35,p.k.position.y=p.long?.008:0}f.visible=_<.01}}}var Yt=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),tt=(i,e,t)=>{let n=Yt((t-i)/(e-i));return n*n*(3-2*n)},Ft=(i,e,t)=>i+(e-i)*t,Xn=(i,e)=>{if(i<=e[0][0])return e[0][1];for(let t=1;t<e.length;t++)if(i<e[t][0]){let[n,s]=e[t-1],[r,a]=e[t],o=tt(n,r,i);return Array.isArray(s)?s.map((l,c)=>Ft(l,a[c],o)):Ft(s,a,o)}return e[e.length-1][1]},fs=[18.5,21.5,24,25,32,40,43,50,55,58,65,70,75,82],Z_=["panel","light","board","ports","sound","cover"],ds=0,Tu=8.5,Eu=15.5,ma=23,Ol=32,Dt=46;function nf(i,{reduced:e=!1}={}){let t=Math.min(innerWidth,innerHeight)<600||matchMedia("(pointer:coarse)").matches,n=new Ll({canvas:i,antialias:!0,powerPreference:"high-performance"});n.toneMapping=Qr,n.toneMappingExposure=1.05;let s=new zs;s.background=new je(16777215),s.fog=new Er(16777215,14,30);let r=new jt(26,1,.1,260);{let T=new zs,k=(X,B,ae,ce,re,De,Ye)=>{let st=new Lt(new bn(X,B),new Ct({color:new je(De).multiplyScalar(Ye),side:fn}));st.position.set(ae,ce,re),st.lookAt(0,0,0),T.add(st)};T.background=new je(5592410),k(10,5,0,8,1,16777215,5),k(2.4,9,-8,2,3,16777215,6),k(2.4,9,8.5,2,1,16777215,5),k(14,3,0,3,-9,16777215,3),k(5,2,2,2.4,10,16777215,1.4),k(30,30,0,-9,0,16777215,.9);let V=new js(n);s.environment=V.fromScene(T,.035).texture,s.environmentIntensity=1,V.dispose()}let a=new Ys(16777215,1.7);a.position.set(-3,7,6),s.add(a,a.target);let o=new Ys(16777215,1);o.position.set(5,4,-6),s.add(o,o.target);let l=new ha(new bn(90,40),{textureWidth:t?384:900,textureHeight:t?512:560,clipBias:.002,multisample:t?0:4,shader:{name:"WetFloor",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},uF:{value:26},uK:{value:.26}},vertexShader:"uniform mat4 textureMatrix; varying vec4 vUv; varying vec3 vW; void main(){ vUv=textureMatrix*vec4(position,1.); vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`uniform sampler2D tDiffuse; uniform vec3 color; uniform float uK,uF; varying vec4 vUv; varying vec3 vW;
        void main(){ vec2 u=vUv.xy/vUv.w; vec3 c=vec3(0.); float s=0.;
          for(int i=-5;i<=5;i++){ float f=float(i), k=exp(-f*f*.09); c+=texture2D(tDiffuse,u+vec2(f*.0011,f*.0062)).rgb*k; c+=texture2D(tDiffuse,u+vec2(-f*.0024,f*.0030)).rgb*k; s+=2.*k; }
          c=min(c/s,1.); float d=length(vW-cameraPosition); c=mix(vec3(1.),c,uK*smoothstep(uF,uF*.42,d));
          gl_FragColor=vec4(c,1.);
          #include <colorspace_fragment>
        }`}});l.rotation.x=-Math.PI/2,l.position.set(22,0,0),s.add(l);let c="",u=tn(t?1600:2560,t?900:1440,(T,k,V,X="")=>{wi(T,X,k/2,V*.42,k*(X?.78:.62),V*.24,{weight:700,stretch:"ultra-expanded"})}),d=tn(1024,96,(T,k,V,X="")=>{wi(T,X,k/2,V*.54,k*.94,X?74:60,{dark:"#f1f1f4",red:"#ff2433",weight:700,stretch:"expanded"})}),h=tn(1280,800,(T,k,V,X="")=>{T.fillStyle="#fff",T.fillRect(0,0,k,V);for(let B=0;B<26;B++){let ae=B/25,ce=re=>V*(.7+.07*Math.sin(re*.0026+B*.1)+(ae-.5)*(-.1-.62*Math.pow(re/k,2.6)));T.beginPath(),T.moveTo(0,V);for(let re=0;re<=k;re+=16)T.lineTo(re,ce(re));T.lineTo(k,V),T.fillStyle=`rgba(${200+50*ae},${20*ae},${18+22*ae},.085)`,T.fill(),T.beginPath();for(let re=0;re<=k;re+=16)T.lineTo(re,ce(re));T.lineWidth=2,T.strokeStyle=`rgba(${200+40*ae},0,20,.4)`,T.stroke()}T.fillStyle="#0b0b0c",pa(T,"10:09",74,150,460,190,{weight:600,align:"left",stretch:"normal"}),wi(T,X,k-(X?350:300),152,X?560:440,X?110:120,{weight:700}),T.fillStyle="rgba(255,255,255,.7)",T.beginPath(),T.roundRect(k/2-440,V-196,880,164,50),T.fill(),["#0b0b0c","#e60012","#ffffff","#0b0b0c","#e60012","#ffffff"].forEach((B,ae)=>{let ce=k/2-402+ae*139,re=V-168,De=B==="#ffffff"?"#e60012":"#fff";T.fillStyle=B,T.beginPath(),T.roundRect(ce,re,108,108,30),T.fill(),T.fillStyle=De,T.beginPath(),ae%3===0?T.arc(ce+54,re+54,22,0,7):ae%3===1?(T.moveTo(ce+42,re+32),T.lineTo(ce+76,re+54),T.lineTo(ce+42,re+76)):T.roundRect(ce+32,re+32,44,44,10),T.fill()})}),f=tn(1024,1024,(T,k,V,X="")=>{T.save(),T.scale(k/640,V/640),T.fillStyle="#060607",T.beginPath(),T.arc(320,320,320,0,7),T.fill(),T.lineCap="round",T.lineWidth=22,[["#ff1a2c",.78,294],["#ffffff",.58,263],["#85858d",.86,232]].forEach(([ae,ce,re])=>{T.strokeStyle=ae+"33",T.beginPath(),T.arc(320,320,re,0,7),T.stroke(),T.strokeStyle=ae,T.beginPath(),T.arc(320,320,re,-Math.PI/2,-Math.PI/2+ce*Math.PI*2),T.stroke()}),T.fillStyle="#fff",pa(T,"10:09",320,286,340,150,{weight:600,stretch:"normal"}),wi(T,X,320,404,X?290:240,X?46:60,{dark:X?"#ff3b46":"#fff",red:"#ff2433",weight:650}),T.restore()}),g=tn(192,64,(T,k,V,X="bt")=>{T.fillStyle="#ff2a2a";let B=(ce,re)=>{let De=[[4,0,22,5],[24,4,5,22],[24,30,5,22],[4,51,22,5],[0,30,5,22],[0,4,5,22],[4,25,22,5]];re.split("").forEach((Ye,st)=>{Ye==="1"&&T.fillRect(ce+De[st][0],4+De[st][1],De[st][2],De[st][3])})},ae={b:"0011111",t:"0001111",4:"0110011",0:"1111110"," ":"0000000"};(" "+X+" ").slice(0,4).split("").forEach((ce,re)=>B(8+re*45,ae[ce]||ae[" "]))}),_=tn(768,192,(T,k,V,X="")=>{wi(T,X,k/2,V/2,k*.96,X?140:112,{dark:"#fff",red:"#fff",weight:700})}),p=tn(1024,256,(T,k,V,X="")=>{wi(T,X,k/2,V/2,k*.96,X?190:150,{weight:700})}),m=(T,k,V)=>{T.fillStyle="#b98a59",T.fillRect(0,0,k,V);let X=11;for(let B=0;B<2600;B++){X=X*16807%2147483647;let ae=X%k,ce=(X>>9)%V;T.fillStyle=B%2?"rgba(70,40,15,.10)":"rgba(255,230,190,.10)",T.fillRect(ae,ce,14,1.4)}},v="#1c130b",w=(T,k,V,X)=>{T.strokeStyle=T.fillStyle=v,T.lineWidth=X*.05;let B=ae=>k+ae*X*1.25;for(let ae=0;ae<3;ae++)T.strokeRect(B(ae),V,X,X);for(let ae of[.3,.7])T.beginPath(),T.moveTo(B(0)+X*ae,V+X*.14),T.lineTo(B(0)+X*(ae+.16),V+X*.4),T.lineTo(B(0)+X*(ae-.16),V+X*.4),T.fill(),T.fillRect(B(0)+X*(ae-.05),V+X*.38,X*.1,X*.36);T.fillRect(B(0)+X*.12,V+X*.8,X*.76,X*.06),T.beginPath(),T.moveTo(B(1)+X*.28,V+X*.14),T.lineTo(B(1)+X*.72,V+X*.14),T.quadraticCurveTo(B(1)+X*.72,V+X*.56,B(1)+X*.54,V+X*.58),T.lineTo(B(1)+X*.54,V+X*.8),T.lineTo(B(1)+X*.7,V+X*.86),T.lineTo(B(1)+X*.3,V+X*.86),T.lineTo(B(1)+X*.46,V+X*.8),T.lineTo(B(1)+X*.46,V+X*.58),T.quadraticCurveTo(B(1)+X*.28,V+X*.56,B(1)+X*.28,V+X*.14),T.fill(),T.beginPath(),T.arc(B(2)+X*.5,V+X*.5,X*.36,Math.PI,0),T.fill(),T.fillRect(B(2)+X*.47,V+X*.45,X*.06,X*.36)},A=tn(1440,920,(T,k,V,X="")=>{m(T,k,V),wi(T,X,k/2,V*.37,k*(X?.82:.74),250,{dark:v,weight:800,stretch:"ultra-expanded"}),T.fillStyle=v,T.fillRect(90,V*.66,k-180,5),pa(T,"55\u2033  4K UHD LED TV",90,V*.78,720,62,{weight:700,align:"left"}),T.font='500 28px "Hanken Grotesk",sans-serif',T.fillText("3840 x 2160   DVB-T2/C/S2   CI+",92,V*.865),w(T,k-470,V*.72,108)}),C=tn(256,920,(T,k,V,X="")=>{m(T,k,V),T.fillStyle=v,T.save(),T.translate(k*.5,V*.36),T.rotate(-Math.PI/2),wi(T,X,0,0,V*.56,110,{dark:v,weight:800,stretch:"expanded"}),T.restore(),T.fillStyle=v;let B=34,ae=5;for(;B<k-34;){ae=ae*16807%2147483647;let ce=2+ae%6;T.fillRect(B,V*.74,ce,150),B+=ce+2+(ae>>5)%5}}),M=tn(1440,256,(T,k,V)=>{m(T,k,V),T.fillStyle="rgba(224,192,146,.9)",T.fillRect(0,V/2-30,k,60),T.fillStyle="rgba(60,35,12,.6)",T.fillRect(0,V/2-1.5,k,3)}),x=[u,d,h,f,_,p,A,C],b=Yd(u),I=b.uniforms,R=Jd(b,d,t),U=R.L,O=qt/2+.36;s.add(R.group);let F=new St;R.group.children.slice().forEach(T=>F.add(T)),F.position.y=O,R.group.add(F);let G=new Lt(new bn(9,5.6),new Zt({transparent:!0,depthWrite:!1,blending:as,toneMapped:!1,uniforms:{uK:{value:0}},vertexShader:"varying vec2 u; void main(){u=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u; uniform float uK; void main(){ float d=length(u*vec2(1.,1.05)); float a=pow(clamp(1.-d,0.,1.),2.2); vec3 c=mix(vec3(.10,.09,.50),vec3(.42,.05,.30),smoothstep(-.6,.7,u.x)); gl_FragColor=vec4(c*a*uK,1.);} "}));G.visible=!1;let q=fs.map(T=>{let k=T/55,V=(hn+.07)*k,X=(qt+.07)*k,B=.011,ae=new Ct({color:0,transparent:!0,toneMapped:!1}),ce=new St,re=(De,Ye,st,Ut)=>{let Ri=new Lt(new bn(De,Ye),ae);Ri.position.set(st,Ut,0),ce.add(Ri)};return re(V,B,0,0),re(V,B,0,X),re(B,X,-V/2,X/2),re(B,X,V/2,X/2),ce.position.set(0,.3*k,-.12),ce.userData.m=ae,s.add(ce),ce}),K=Zd(h),J=$d(f),$=Kd(g,_,p),Y=Qd(p),ee=jd(p),he=ef(_);for(let T of[K,J,$,Y,ee,he])s.add(T.group);let Ce=tn(256,256,T=>{let k=T.createRadialGradient(128,128,0,128,128,128);for(let V=0;V<=10;V++)k.addColorStop(V/10,`rgba(0,0,0,${Math.pow(1-V/10,1.7)})`);T.fillStyle=k,T.fillRect(0,0,256,256)}),Qe=()=>{let T=new Lt(new bn(1,1),new Ct({map:Ce,transparent:!0,depthWrite:!1,toneMapped:!1,fog:!1}));return T.rotation.order="YXZ",T.rotation.x=-Math.PI/2,T.position.y=.004,T.renderOrder=1,s.add(T),T},Q=Object.fromEntries(["tv","tab","wat","bar","sub","vac","bin","pur","box"].map(T=>[T,Qe()])),be=[0,1,2,3].map(Qe),Ae=(T,k,V,X,B,ae,ce,re=0)=>{T.visible=k&&ce>.01,T.visible&&(T.position.x=V,T.position.z=X,T.scale.set(B,ae,1),T.rotation.y=re,T.material.opacity=ce)},Ge=19,Me=36.4,ke=-2.6,At=2.08,ze=t?.15:.115,at=[];for(let T=ke;T<=At;T+=ze)for(let k=Ge+(T/ze&1?ze/2:0);k<=Me;k+=ze)at.push(k+(Math.random()-.5)*.03,.012,T+(Math.random()-.5)*.03);let Oe={x0:29.6,x1:34.3,z0:1.5,dz:-1.22,n:3};Oe.len=Oe.x1-Oe.x0;let ie={uT:{value:0},uAmp:{value:0},uS:{value:-1},uK:{value:1},uPx:{value:1}},fe=new Gt;fe.setAttribute("position",new pt(at,3));let de=new ns(fe,new Zt({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:ie,vertexShader:`uniform float uT,uAmp,uS,uPx; varying float vA; varying vec3 vC;
      void main(){ vec3 p=position; vec2 d=p.xz-vec2(${ma.toFixed(1)}+.0,.0); float r=length(d*vec2(.72,1.)); float w=sin(r*7.-uT*6.5)*exp(-r*.32);
        float near=smoothstep(7.5,3.5,abs(p.x-${ma.toFixed(1)}-.3)); p.y+=max(w,0.)*.30*uAmp*near;
        vA=.46+.54*max(w,0.)*uAmp*near; vC=mix(vec3(.42),vec3(.90,.0,.07),smoothstep(.02,.45,max(w,0.)*uAmp*near));
        float row=floor((p.z-${Oe.z0.toFixed(2)})/(${Oe.dz.toFixed(2)})+.5); float inside=step(-.5,row)*step(row,${(Oe.n-1).toFixed(1)}+.5)*step(${(Oe.x0-.8).toFixed(2)},p.x)*step(p.x,40.);
        float dir=mod(row,2.); float s=row*${Oe.len.toFixed(2)}+(dir<.5? p.x-${Oe.x0.toFixed(2)} : ${Oe.x1.toFixed(2)}-p.x);
        if(row<.5) s=p.x-${Oe.x0.toFixed(2)};
        vA*=1.-step(abs(p.x-23.),1.95)*step(-1.85,p.z)*step(p.z,.42); vA*=1.-inside*smoothstep(s-.05,s+.25,uS);
        vA*=smoothstep(${Ge.toFixed(1)},${(Ge+2).toFixed(1)},p.x)*smoothstep(${Me.toFixed(1)},${(Me-1.6).toFixed(1)},p.x);
        vec4 m=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*m; gl_PointSize=uPx*(.038+.03*max(w,0.)*uAmp*near)/-m.z; }`,fragmentShader:"varying float vA; varying vec3 vC; uniform float uK; void main(){ vec2 q=abs(gl_PointCoord-.5); float d=q.x+q.y; if(d>.5) discard; gl_FragColor=vec4(vC,vA*uK); }"}));de.frustumCulled=!1,s.add(de);let Re=tf(A,C,M);s.add(Re.group);let ve=t?44:74,qe=new ts(new vn(Un,dn,wn),Re.solid,ve);qe.frustumCulled=!1,s.add(qe);let Fe=new St;{let T=new Ct({color:15073298,toneMapped:!1,transparent:!0});Fe.userData.m=T;let k=(V,X,B,ae)=>Fe.add(new Lt(new vn(V,X,.05),T).translateX(B).translateY(ae));k(.05,3.1,-1.05,1.55),k(.05,3.1,1.05,1.55),k(2.15,.05,0,3.1)}s.add(Fe);let ot=new Zr(16719920,0,5,1.6);s.add(ot);let ct=[[0,[ds,1.1,0,0,.05,3.35,2.6]],[1,[ds,1.2,0,0,.09,4,3]],[2,[ds,1.25,0,0,.15,4.6,3.3]],[3,[ds,1.25,0,0,.12,4.4,3.2]],[3.8,[ds,1.42,0,0,.035,5.5,3.5]],[5,[ds,1.42,0,0,.035,5.5,3.5]]],gt=[[-1,[0,0,0,0,.15,4.6,3.3]],[-.35,[0,.02,-.2,0,.2,5.3,3.5]],[.12,[0,.02,-.2,.02,.2,5.2,3.5]],[.55,[0,.05,.9,.06,.1,3.9,2.6]],[.9,[0,.05,.8,.06,.1,3.8,2.6]],[1.4,[0,.02,.1,.1,.12,3.8,2.6]],[1.9,[0,.02,.1,.06,.12,3.7,2.5]],[2.4,[.08,-.02,-.6,.06,.1,3,2.1]],[2.85,[.15,-.05,-.6,-.02,.08,2.6,1.9]],[3.3,[.55,-.42,-.5,-.34,.12,1.5,1]],[3.85,[.62,-.42,-.5,-.02,.14,1.45,.95]],[4.35,[0,-.42,-.6,.05,.03,3.4,1.9]],[4.85,[0,-.42,-.6,.16,.03,3.3,1.9]],[5.45,[.12,-.8,.05,.16,.05,1.35,.9]],[6.1,[.1,-.8,.05,-.02,.05,1.3,.86]],[7,[0,0,0,0,.12,4.4,3.2]]],L=[[0,[Tu,1.12,0,0,.09,3,2.3]],[.8,[Tu,1.12,0,-.08,.09,2.9,2.25]],[1.12,[Eu,1.18,-.3,0,.06,2.5,2.4]],[1.8,[Eu,1.18,-.3,.06,.06,2.4,2.3]],[2.12,[ma,.75,-.4,.14,.22,4.6,2.9]],[2.8,[ma,.75,-.4,-.12,.24,4.4,2.8]],[3.14,[Ol,.55,0,.1,.42,5.6,3.6]],[4,[Ol,.55,0,-.06,.4,5.6,3.6]]],It=[[-.6,[Dt+.1,1.05,0,0,.13,7,3.7]],[.55,[Dt+.1,1.05,0,0,.13,6.6,3.6]],[1.05,[Dt,1.2,0,0,.08,4.1,3]],[1.7,[Dt,1.2,0,.05,.08,4,2.9]],[2.05,[Dt,2,0,.3,.22,5,5]],[2.45,[Dt,1.9,0,.32,.26,5,5]],[2.95,[Dt,1.2,0,.22,.16,4.7,3.3]],[3.35,[Dt+1.2,1.1,0,-.85,.3,8.2,5.2]],[4.05,[Dt+.6,1.1,0,-.95,.28,7.4,4.8]],[4.8,[Dt+.4,1.2,0,-.8,.22,6.4,4.3]],[5.3,[Dt,2.6,0,-.34,.14,13,7.6]],[6,[Dt,3,0,-.16,.1,17,9.2]]],nt=0,yt=!1,pe=0,xt=1,Ne=1,Ve=[0,0,1,1],E=null,y=T=>{let k=getComputedStyle(document.documentElement),V=Ye=>parseFloat(k.getPropertyValue(Ye))||0,X=xt<Ne&&xt<=1100,B=E?E.length:0,ae=Math.min(Math.floor(Math.max(T,0)/2),B-1),ce=Math.min(ae+1,B-1),re=tt(2*ae+1,2*ae+2,T),De=Ye=>E[ae][Ye]+(E[ce][Ye]-E[ae][Ye])*re;if(X){let Ye=.07+Yt(V("--sat")/Ne,0,.15);Ve=[0,Ye,1,B?Yt(De(0)/Ne-Ye-.015,.15,.5):.5]}else if(xt>900){let Ye=Yt(80/Ne,.06,.16);Ve=[.36,Ye,.615,.97-Ye]}else{let Ye=B?Yt(De(1)/xt+.015,.4,.6):.44;Ve=[Ye,.13,1-Ye-V("--sar")/xt,.84]}},z=()=>{xt=i.clientWidth||innerWidth,Ne=i.clientHeight||innerHeight;let T=devicePixelRatio||1,k=Yt(T,1.5,2),V=T>1.4?1.35:1,X=yt&&nt?Math.max(V,k*[1,.82,.66][nt]):k;n.setPixelRatio(X),n.setSize(xt,Ne,!1),y(0),r.aspect=xt/Ne,ie.uPx.value=Ne*X/(2*Math.tan(r.fov*Math.PI/360))};z(),addEventListener("resize",z);let oe=l.onBeforeRender;l.onBeforeRender=(...T)=>{(!nt||!yt||pe++%2===0)&&oe.apply(l,T)};let se=T=>{let[k,V,X,B,ae,ce,re]=T,De=Math.tan(r.fov*Math.PI/360),Ye=Math.max(re/(2*De*Ve[3]),ce/(2*De*r.aspect*Ve[2]));r.position.set(k+Math.sin(B)*Math.cos(ae)*Ye,V+Math.sin(ae)*Ye,X+Math.cos(B)*Math.cos(ae)*Ye),r.position.y<.12&&(r.position.y=.12),r.lookAt(k,V,X);let st=Ve[0]+Ve[2]/2-.5,Ut=Ve[1]+Ve[3]/2-.5;r.setViewOffset(xt,Ne,-st*xt,-Ut*Ne,xt,Ne),r.updateMatrixWorld(),s.fog.near=Ye+5,s.fog.far=Ye+22,l.material.uniforms.uF.value=Ye*1.9,a.position.set(k-3,7,6),a.target.position.set(k,.8,0),o.position.set(k+5,4,-6),o.target.position.set(k,.8,0)},me=(T,k,V=k)=>{for(let X of T.userData.mats)X.color.copy(X.userData.c).multiplyScalar(k),X.envMapIntensity=X.userData.env*k,X.userData.e!==void 0&&X.emissive&&(X.emissiveIntensity=X.userData.e*V)},ye=-9,te=-1,ne=0,ge=new ft,Pe=new N,P=new Ln,j=new N(1,1,1),le={renderer:n,camera:r,scene:s,setBrand(T,k=!0){c=T,x.forEach(V=>V.redraw(c)),k&&(ye=ne)},powerOn(){te=ne},get level(){return nt},set level(T){nt=Yt(T,0,2),z()},motion(T){T!==yt&&(yt=T,nt&&z())},fit(T){E=T},frame(T,k){y(T),ne+=e?0:k;let V=ne;I.uT.value=V+4,I.uPulse.value=e?9:V-ye,I.uOn.value=e?1:te<0?0:Yt((V-te)*.9,0,3);let X=T<5?-1:T<6?Ft(-.9,0,T-5):Yt(T-6)*4,B=T<7?-1:T<8?Ft(-.95,0,T-7):Yt(T-8)*6,ae=T<=5?Xn(T,ct):null;if(T>5&&T<7){let Te=ct[ct.length-1][1],Le=Xn(Math.max(X,0),L),We=tt(5,5.95,T);ae=T<6?Te.map((Mt,_e)=>Ft(Mt,Le[_e],We)):Le}if(T>=7){let Te=Xn(B,It).slice();Ve[2]===1&&(Te[5]*=Ft(1.2,1,tt(.6,1,B)));let Le=L[L.length-1][1],We=tt(7,7.95,T);ae=T<8?Le.map((Mt,_e)=>Ft(Mt,Te[_e],We)):Te}let ce=T>6.4,re=Yt(T-2),De=(re-.13)/.125,Ye=Yt(De,0,6),st=tt(-.85,-.2,De)*(1-tt(4.85,5.4,De)),Ut=R.group;Ut.visible=T<6||ce,Ut.position.x=ce?Dt:ds;let Ri=T>3&&T<6.4?Xn(T,[[3,55],[3.75,18.5],[4.05,18.5],[4.9,82],[5,82]]):55,Ta=fs.length,Ji=Ri;if(T>4&&T<5){let Te=Yt((T-4.04)/.84)*(Ta-1),Le=Math.floor(Te),We=Te-Le;Ji=Ft(fs[Le],fs[Math.min(Le+1,Ta-1)],tt(.35,.95,We))}let _s=Ji/55;Ut.scale.setScalar(_s);let ci=B>0?Xn(B,[[1.6,0],[1.98,2.42],[2.08,2.42],[2.46,0]]):0,ar=ce?0:st*.12;Ut.position.y=ci+ar,Ut.rotation.y=ce?Xn(B,[[.6,0],[1.05,-.42],[1.6,.34],[1.92,0]]):Xn(T,[[0,-.44],[1,-.62],[2,-.8],[2.14,-.86],[2.21,-.52],[2.32,-.42],[2.5,-.3],[2.62,-.34],[2.72,-.26],[2.82,-.4],[2.88,-.44],[3,-.55],[3.7,0]]),T>2&&T<3&&(ae=Xn(De,gt),Pe.set(ae[0],ae[1]+O,ae[2]).applyAxisAngle(Jt.DEFAULT_UP,Ut.rotation.y),ae=[Pe.x+Ut.position.x,Pe.y+Ut.position.y,Pe.z,...ae.slice(3)],ae[3]+=Xn(De,[[-.35,0],[.55,-.12],[6.1,-.12],[7,0]])),se(ae);let Yn=Z_.map((Te,Le)=>tt(Le-.08,Le+.3,De)*(1-tt(Le+.85,Le+1.15,De))),ui={panel:Yn[0],light:Yn[1],board:Math.max(Yn[2],Yn[3]),sound:Yn[4],cover:Yn[5]},Rn=(Te,Le,We=0,Mt=0)=>{U[Te].position.set(Mt,We,Le)},or=1-tt(4.8,5.35,De),Pi=Te=>tt(Te,Te+.42,De)*or,Zi=1-.45*tt(.2,.6,De)*or;Rn("frame",st*1.5*Zi,Pi(.88)*4.2),Rn("panel",-.012+st*1.05,Pi(.95)*4),Rn("diffuser",-.03+st*.45,Pi(1.3)*3.6),Rn("light",-.045+st*-.02,Pi(1.92)*3.6),Rn("board",-.075+st*-.7,0),Rn("sound",-.075+st*Ft(-1.12,-.62,Pi(3.95)),0),Rn("cover",-.09+st*-1.62,0),U.board.scale.z=Ft(.1,1,st);for(let Te of["diffuser","light","board","sound"])U[Te].visible=st>.004;let lr=1-tt(.1,.5,De),Ea=1-.55*st*(1-lr*.75);for(let Te of["frame","diffuser","light","board","sound","cover"]){let Le=Te==="diffuser"?ui.light:Te==="frame"?ui.cover:ui[Te];me(U[Te],Ft(Ea,Te==="sound"?5.5:1.1,Le),Ft(st<.01?0:.16+.5*lr,1,Le))}U.glowMat.color.setHex(16777215).multiplyScalar(st*(.1+.4*lr+.8*ui.light)),U.board.userData.portMat.emissiveIntensity=Yn[3]*(.24+.12*Math.sin(V*5)),I.uDim.value=1,I.uPix.value=tt(.28,.5,De)*(1-tt(.78,.95,De)),U.board.userData.main.position.z=.03+ui.board*.1,U.feet.position.y=-st*0;let wa=Math.pow(Math.max(0,Math.sin(V*7.2)),3);U.cones.forEach((Te,Le)=>Te.scale.setY(.7+ui.sound*wa*.5)),I.uHome.value=0,G.material.uniforms.uK.value=(1-st*.8)*Yt(I.uOn.value*1.4)*(ce?Xn(B,[[1.6,1],[2.1,0]]):1);let Ca=tt(3.55,3.95,T)*(1-tt(4.98,5.25,T));q.forEach((Te,Le)=>{Te.visible=Ca>.01,Te.userData.m.opacity=Ca*(fs[Le]>Ji+.2?.3:0)});let nn=B>-.62,Ot=X,sn=K.group;if(sn.visible=T>5&&(Ot<1.7||nn),!nn){let Te=Yt((Ot+.55)/1.05);sn.position.set(Tu,1.12+Math.sin(V*.9)*.025,0),sn.scale.setScalar(1),sn.rotation.set(Ft(.55,-.06,tt(0,1,Te)),Ft(-3,-.42,tt(0,1,Te))+tt(.6,1.1,Ot)*.5,Ft(-.75,.06,tt(0,1,Te))),K.scr.color.setScalar(tt(.02,.3,Ot))}let S=J.group;if(S.visible=T>5.4&&(Ot>.3&&Ot<2.6||nn),!nn){let Te=Yt((Ot-.55)/.85);S.position.set(Eu,1.18+Math.sin(V*.8+1)*.025,0),S.scale.setScalar(1.18),S.rotation.set(Ft(-.5,.1,tt(0,1,Te)),Ft(2.35,-.5,tt(0,1,Te))+tt(1.55,2.1,Ot)*.4,Ft(.4,-.1,tt(0,1,Te))),J.scr.opacity=tt(.95,1.25,Ot)}let D=$.group,Z=tt(1.85,2.2,Ot)*(1-tt(2.75,3.05,Ot));D.visible=T>5.4&&Ot>1.2&&!nn||nn,nn||(D.position.set(ma,0,0),D.scale.setScalar(1));let W=Z*Math.pow(Math.max(0,Math.sin(V*6.5)),4);$.cone.scale.y=.55+W*.35,$.cubes.forEach((Te,Le)=>{let We=nn?0:Z*Math.pow(Math.max(0,Math.sin(V*6.5-Le*.9)),2);Te.position.y=We*.16,Te.scale.set(1-We*.03,1+We*.05,1-We*.03)}),de.visible=T>5.4&&T<7.7,ie.uT.value=V,ie.uAmp.value=Z,ie.uK.value=1-tt(7.2,7.6,T);let H=Y.group,Se=Oe.len*Oe.n,Ie=Xn(Ot,[[2.95,-3.2],[3.12,0],[3.95,Se-1.2],[4,Se]])+(T>7?(T-7)*14:0);if(!nn){let Te=Yt(Math.floor(Ie/Oe.len),0,Oe.n-1),Le=Ie-Te*Oe.len,We=Te%2,Mt=We?Oe.x1-Le:Oe.x0+Le,_e=Oe.z0+Te*Oe.dz,Bt=We?Math.PI/2:-Math.PI/2,rt=.42;if(Te<Oe.n-1&&Le>Oe.len-rt){let rn=(Le-Oe.len+rt)/(2*rt);_e+=Oe.dz*tt(0,1,rn),Bt+=(We?-1:1)*Math.PI*tt(0,1,rn)}if(Te>0&&Le<rt){let rn=.5+Le/(2*rt);_e-=Oe.dz*(1-tt(0,1,rn)),Bt-=(We?1:-1)*Math.PI*(1-tt(0,1,rn))*-1}H.position.set(Mt,0,_e),H.rotation.y=Bt,H.scale.setScalar(.82)}if(H.visible=T>5.8&&(Ot>2.4||nn),ie.uS.value=Ot>2.7?Ie:-5,Y.brushes.forEach((Te,Le)=>{Te.rotation.y=(Le?1:-1)*(Ie*4+V*3)}),ee.group.visible=he.group.visible=Ot>2.2&&T<7.8,ee.group.position.set(Ol+1.9,0,-2.75),he.group.position.set(Ol-.3,0,-2.85),he.group.scale.setScalar(.92),ee.group.scale.setScalar(.92),ee.lid.rotation.x=-1.25*tt(3.45,3.62,Ot)*(1-tt(3.86,3.98,Ot)),nn){let Te=tt(.62,1.05,B),Le=Te*Te,We=B<1.1;for(let Mt of[K,J,$,Y])Mt.group.visible=We;sn.position.set(Dt+2.55+Le*6,.52,1),sn.scale.setScalar(.62),sn.rotation.set(-.2,-.35,0),K.scr.color.setScalar(1),S.position.set(Dt+1.35+Le*7,.5,1.75),S.scale.setScalar(.46),S.rotation.set(-.12,-.25,0),J.scr.opacity=1,D.position.set(Dt-2.15-Le*7,0,.95),D.scale.setScalar(.62),H.position.set(Dt-.1-Le*8,0,2),H.scale.setScalar(.5),H.rotation.y=.6}let xe=Re.group,Ee=tt(1.55,1.98,B);if(xe.visible=B>1.5&&B<3.02,xe.position.set(Dt+(1-Ee)*9,0,0),Re.set(1-tt(2.52,2.86,B)),ce&&B>2.5&&(Ut.visible=!1),ce&&B>2.2?U.feet.visible=B<2.2:U.feet.visible=!0,qe.visible=B>2.98,qe.visible){let Te=(B-3)*2.2,Le=_e=>tt(0,1,Yt((B-4.75-_e%9*.035)/.62)),We=t?4:6,Mt=4;for(let _e=0;_e<ve;_e++){let Bt=Dt-Math.ceil(_e/2)*(_e%2?1:-1)*1.5*tt(3,3.45,B+(_e<1?1:0)),rt=Le(_e),rn=tt(3,3.4,B),Xt=_e%We,ys=Math.floor(_e/We)%Mt,Jn=Math.floor(_e/(We*Mt)),hi=Dt+(Xt-(We-1)/2)*(Un+.05),mt=dn/2+ys*(dn+.015),Vt=-Jn*(wn+.06)-.4,xn=Bt-Te%1.5*1,Tt=_e>0&&B<3.02?-50:0;Pe.set(Ft(xn,hi,rt),Ft(dn/2,mt,rt)+Math.sin(rt*Math.PI)*1.6,Ft(0,Vt,rt)+Tt),P.setFromAxisAngle(Jt.DEFAULT_UP,Ft(rn*Math.PI/2*-1,0,rt)),ge.compose(Pe,P,j),qe.setMatrixAt(_e,ge)}qe.instanceMatrix.needsUpdate=!0}let He=tt(3.85,4.15,B)*(1-tt(4.72,4.95,B));Fe.visible=He>.01,Fe.position.set(Dt+.2,0,0),Fe.scale.set(2.1,1,1),Fe.rotation.y=Math.PI/2,Fe.userData.m.opacity=He,ot.position.set(Dt+.2,1.6,1.4*Math.sin(V*2.4)),ot.intensity=He*26;let Je=Ut.position.x,ht=Ut.position.y,Ue=1/(1+ht*1.6),it=D.scale.x;return Ae(Q.tv,Ut.visible,Je,Ut.position.z,4.3*_s*(1+ht*.25),(1.1+st*3.4)*_s,(.42-st*.12)*Ue,Ut.rotation.y),Ae(Q.tab,sn.visible,sn.position.x,sn.position.z,3*sn.scale.x,1.2*sn.scale.x,nn?.34:.22,0),Ae(Q.wat,S.visible,S.position.x,S.position.z-.5*S.scale.x,2.1*S.scale.x,1.6*S.scale.x,nn?.32:.22,0),Ae(Q.bar,D.visible,D.position.x,D.position.z+.02,4.3*it,.85*it,.5),Ae(Q.sub,D.visible,D.position.x-1.25*it,D.position.z-1.15*it,1.75*it,1.75*it,.5),Ae(Q.vac,H.visible,H.position.x,H.position.z,2.15*H.scale.x,2.15*H.scale.x,.55),Ae(Q.bin,ee.group.visible,ee.group.position.x,ee.group.position.z,1.65,1.65,.5),Ae(Q.pur,he.group.visible,he.group.position.x,he.group.position.z,1.8,1.8,.45),Ae(Q.box,xe.visible,xe.position.x,0,4.9,1.7,.5),be.forEach((Te,Le)=>{let We=tt(5.1,5.7,B);Le===0?Ae(Te,qe.visible,Dt,-.5,30,3.4,.42*We):Ae(Te,!1)}),n.render(s,r),{sz:Ji,seg:Ye,ex:st,r:X,p:B}}};return x.forEach(T=>T.redraw(c)),le}var nr={en:{title:"Jaynics: electronics made under your brand",desc:"Jaynics sources and supplies TVs, tablets, wearables, audio and home appliances under your brand name. OEM and ODM from Taiwan since 2002.",skip:"Skip to the products",menu:"Menu",close:"Close","nav.parts":"TVs","nav.range":"Range","nav.process":"How it works","nav.company":"Company","nav.catalogue":"Catalogue","nav.quote":"Request a quote","hero.h":"Put your name on it.","hero.p":"We get TVs, tablets, wearables, audio and home appliances made for other brands. Type yours and watch it appear.","show.label":"Product highlights","show.pause":"Pause the moving banner","show.play":"Play the moving banner","show.0":"82 inches, 4K, streaming built in.","show.1":"Android on 10.1 inches, in black or white.","show.2":"Calls, sleep and heart rate on your wrist.","show.3":"A soundbar and a subwoofer, no cable between them.","show.4":"140 m\xB3 of clean air an hour.","hero.label":"Your brand name","hero.ph":"Your brand","hero.browse":"Browse {n} products","hero.hint":"Scroll to take the TV apart","parts.h":"Every part is a choice.","parts.p":"It carries your name, so you decide what goes inside.","parts.0.h":"Panel","parts.0.p":"14 sizes from 18.5 to 82 inches, in HD, Full HD or 4K UHD.","parts.1.h":"Backlight","parts.1.p":"LED backlight on every model, rated for 30,000 hours.","parts.2.h":"System","parts.2.p":"Android TV, VIDAA with Netflix and YouTube built in, or a plain TV with no smart system.","parts.3.h":"Tuner and ports","parts.3.p":"DVB-T2, C and S2 with a CI+ slot, plus HDMI and USB. Some models add a DVD player or 12 V power.","parts.4.h":"Sound","parts.4.p":"Two full-range speakers, up to 8 W each.","parts.5.h":"Frame and logo","parts.5.p":"Your logo goes here. The on-screen menu comes in seven languages.","sizes.h":"Fourteen sizes from one supplier.","sizes.p":"{n} TVs to start from. 4K UHD begins at 43 inches.","sizes.a":"See all {n} TVs","sizes.as":"Available as","range.0.h":"Tablets","range.0.p":"7 and 10.1 inch Android tablets with Wi-Fi, some with a 3G or 4G SIM slot.","range.0.a":"See {n} tablets","range.1.h":"Watches and trackers","range.1.p":"Heart rate, sleep and step tracking, with call and message alerts on the wrist.","range.1.a":"See {n} wearables","range.2.h":"Soundbars and speakers","range.2.p":"Soundbars with HDMI ARC or a wireless subwoofer, and small Bluetooth speakers that pair up for stereo.","range.2.a":"See {n} audio products","range.3.h":"Home appliances","range.3.p":"Robot vacuums, air purifiers with HEPA filters, bins that open on their own, and a double-blade mixer.","range.3.a":"See {n} appliances","proc.h":"From first message to your warehouse.","proc.0.h":"Sourcing","proc.0.p":"Tell us what you need and the price you have to hit. We have over 20 years of factory contacts to find it.","proc.1.h":"OEM and ODM","proc.1.p":"Put your brand on one of our models, or have a product made to your specification.","proc.2.h":"Your packaging","proc.2.p":"Our artwork team designs the gift box, carton, manual and warranty card, and gets the manual translated for your market.","proc.3.h":"Production tracking","proc.3.p":"We follow your order from the first material check to the finished goods, so problems show up before shipping.","proc.4.h":"Quality control","proc.4.p":"We can arrange inspections with accredited bodies such as VDE and SGS, whom we have worked with for decades.","proc.5.h":"Shipping","proc.5.p":"Our logistics team arranges delivery and deals with whatever comes up on the way.","co.h":"In this business since 2002.","co.p1":"Jaynics started as a purchasing office for a German customer. The job is still the same: find the right factory, agree the price, and stay with the order until it ships.","co.p2":"Buying from China gets hard when the time zone, the language and the way of working are all different. We sit in the same time zone as the factories, so your questions get asked while they are open.","co.you":"Your time","co.we":"Our time in New Taipei City","cat.h":"The catalogue","cat.search":"Search by size, name or model","cat.all":"All","cat.vidaa":"VIDAA TV","cat.android":"Android TV","cat.led":"LED TV","cat.tablet":"Tablets","cat.watch":"Smart watches","cat.band":"Fitness trackers","cat.speaker":"Audio","cat.home":"Home","cat.tv":"All TVs","cat.wear":"Wearables","cat.count":"{n} products","cat.count1":"1 product","cat.more":"Show all {n}","cat.add":"Add to quote","cat.added":"Added","cat.none":"Nothing matches \u201C{q}\u201D. Try a size such as 55, or ask us to source it.","cat.ask":"Ask us to source it","cat.open":"Specifications","q.h":"Tell us what you need.","q.p":"This writes an email to our sales team. You can check it before you send it.","q.name":"Your name","q.company":"Brand or company","q.mail":"Email","q.country":"Country","q.qty":"Quantity","q.qtyph":"e.g. 500 units","q.items":"Products","q.noitems":"None yet. Add some from the catalogue, or describe what you need below.","q.remove":"Remove {x}","q.cust":"What should carry your brand?","q.c0":"Product logo","q.c1":"Packaging","q.c2":"Manual and translation","q.msg":"Anything else","q.msgph":"Target price, certificates, delivery date","q.send":"Open as email","q.copy":"Copy the text","q.sent":"Your email app should now be open. If it is not, copy the text and send it to sales@jaynics.com.","q.copied":"Copied. Paste it into an email to sales@jaynics.com.","q.nocopy":"Copying is blocked in this browser. Please write to sales@jaynics.com.","q.err":"Please add your name and an email address so we can reply.","ft.phone":"Phone","ft.mail":"Email","ft.addr":"Address","ft.terms":"Terms","ft.disc":"Disclaimer","spec.note":""},zh:{title:"Jaynics\uFF1A\u639B\u4E0A\u60A8\u54C1\u724C\u7684\u6D88\u8CBB\u6027\u96FB\u5B50\u7522\u54C1",desc:"Jaynics \u4EE5\u60A8\u7684\u54C1\u724C\u4F9B\u61C9\u96FB\u8996\u3001\u5E73\u677F\u3001\u7A7F\u6234\u88DD\u7F6E\u3001\u97F3\u97FF\u8207\u5BB6\u96FB\u30022002 \u5E74\u8D77\u65BC\u53F0\u7063\u63D0\u4F9B OEM\uFF0FODM \u670D\u52D9\u3002",skip:"\u8DF3\u5230\u7522\u54C1",menu:"\u9078\u55AE",close:"\u95DC\u9589","nav.parts":"\u96FB\u8996","nav.range":"\u7522\u54C1\u7DDA","nav.process":"\u5408\u4F5C\u6D41\u7A0B","nav.company":"\u95DC\u65BC\u6211\u5011","nav.catalogue":"\u7522\u54C1\u578B\u9304","nav.quote":"\u7D22\u53D6\u5831\u50F9","hero.h":"\u639B\u4E0A\u60A8\u7684\u54C1\u724C\u3002","hero.p":"\u96FB\u8996\u3001\u5E73\u677F\u3001\u7A7F\u6234\u88DD\u7F6E\u3001\u97F3\u97FF\u3001\u5BB6\u96FB\uFF0C\u6211\u5011\u70BA\u5404\u5730\u54C1\u724C\u627E\u5DE5\u5EE0\u3001\u505A\u7522\u54C1\u3002\u8F38\u5165\u60A8\u7684\u54C1\u724C\uFF0C\u99AC\u4E0A\u770B\u898B\u6210\u54C1\u7684\u6A23\u5B50\u3002","show.label":"\u7522\u54C1\u7CBE\u9078","show.pause":"\u66AB\u505C\u8F2A\u64AD","show.play":"\u64AD\u653E\u8F2A\u64AD","show.0":"82 \u540B 4K\uFF0C\u5167\u5EFA\u4E32\u6D41\u5F71\u97F3\u3002","show.1":"10.1 \u540B Android \u5E73\u677F\uFF0C\u9ED1\u767D\u5169\u8272\u3002","show.2":"\u4F86\u96FB\u3001\u7761\u7720\u3001\u5FC3\u7387\uFF0C\u62AC\u8155\u5C31\u770B\u5F97\u5230\u3002","show.3":"\u8072\u9738\u52A0\u91CD\u4F4E\u97F3\u5587\u53ED\uFF0C\u4E2D\u9593\u4E0D\u7528\u63A5\u7DDA\u3002","show.4":"\u6BCF\u5C0F\u6642 140 \u7ACB\u65B9\u516C\u5C3A\u7684\u4E7E\u6DE8\u7A7A\u6C23\u3002","hero.label":"\u60A8\u7684\u54C1\u724C\u540D\u7A31","hero.ph":"\u60A8\u7684\u54C1\u724C","hero.browse":"\u700F\u89BD {n} \u6B3E\u7522\u54C1","hero.hint":"\u5F80\u4E0B\u6372\u52D5\uFF0C\u62C6\u958B\u9019\u53F0\u96FB\u8996","parts.h":"\u6BCF\u500B\u96F6\u4EF6\uFF0C\u90FD\u7531\u60A8\u6C7A\u5B9A\u3002","parts.p":"\u639B\u7684\u662F\u60A8\u7684\u540D\u5B57\uFF0C\u88E1\u9762\u7528\u4EC0\u9EBC\u7576\u7136\u7531\u60A8\u9078\u3002","parts.0.h":"\u9762\u677F","parts.0.p":"18.5 \u5230 82 \u540B\u5171 14 \u7A2E\u5C3A\u5BF8\uFF0CHD\u3001Full HD \u6216 4K UHD\u3002","parts.1.h":"\u80CC\u5149","parts.1.p":"\u5168\u7CFB\u5217\u63A1\u7528 LED \u80CC\u5149\uFF0C\u6A19\u793A\u58FD\u547D 30,000 \u5C0F\u6642\u3002","parts.2.h":"\u7CFB\u7D71","parts.2.p":"Android TV\u3001\u5167\u5EFA Netflix \u8207 YouTube \u7684 VIDAA\uFF0C\u6216\u4E0D\u542B\u667A\u6167\u7CFB\u7D71\u7684\u4E00\u822C\u96FB\u8996\u3002","parts.3.h":"\u8ABF\u8AE7\u5668\u8207\u9023\u63A5\u57E0","parts.3.p":"\u652F\u63F4 DVB-T2\u3001C\u3001S2 \u8207 CI+ \u63D2\u69FD\uFF0C\u53E6\u6709 HDMI \u8207 USB\u3002\u90E8\u5206\u6A5F\u578B\u9644 DVD \u64AD\u653E\u5668\u6216 12 V \u4F9B\u96FB\u3002","parts.4.h":"\u8072\u97F3","parts.4.p":"\u5169\u9846\u5168\u97F3\u57DF\u5587\u53ED\uFF0C\u6BCF\u9846\u6700\u9AD8 8 W\u3002","parts.5.h":"\u5916\u6846\u8207\u5546\u6A19","parts.5.p":"\u60A8\u7684\u5546\u6A19\u5C31\u5728\u9019\u88E1\u3002\u87A2\u5E55\u9078\u55AE\u63D0\u4F9B\u4E03\u7A2E\u8A9E\u8A00\u3002","sizes.h":"\u5341\u56DB\u7A2E\u5C3A\u5BF8\uFF0C\u4E00\u5BB6\u4F9B\u61C9\u5546\u3002","sizes.p":"{n} \u6B3E\u96FB\u8996\u53EF\u4F5C\u70BA\u8D77\u9EDE\uFF0C43 \u540B\u8D77\u6709 4K UHD\u3002","sizes.a":"\u67E5\u770B\u5168\u90E8 {n} \u6B3E\u96FB\u8996","sizes.as":"\u53EF\u9078","range.0.h":"\u5E73\u677F\u96FB\u8166","range.0.p":"7 \u540B\u8207 10.1 \u540B Android \u5E73\u677F\uFF0C\u652F\u63F4 Wi-Fi\uFF0C\u90E8\u5206\u6A5F\u578B\u53EF\u63D2 3G \u6216 4G SIM \u5361\u3002","range.0.a":"\u67E5\u770B {n} \u6B3E\u5E73\u677F","range.1.h":"\u667A\u6167\u624B\u9336\u8207\u624B\u74B0","range.1.p":"\u5FC3\u7387\u3001\u7761\u7720\u8207\u6B65\u6578\u8FFD\u8E64\uFF0C\u4F86\u96FB\u548C\u8A0A\u606F\u76F4\u63A5\u5728\u624B\u8155\u4E0A\u63D0\u9192\u3002","range.1.a":"\u67E5\u770B {n} \u6B3E\u7A7F\u6234\u88DD\u7F6E","range.2.h":"\u8072\u9738\u8207\u5587\u53ED","range.2.p":"\u6709 HDMI ARC \u6216\u642D\u914D\u7121\u7DDA\u91CD\u4F4E\u97F3\u7684\u8072\u9738\uFF0C\u4E5F\u6709\u53EF\u5169\u9846\u914D\u5C0D\u6210\u7ACB\u9AD4\u8072\u7684\u5C0F\u578B\u85CD\u7259\u5587\u53ED\u3002","range.2.a":"\u67E5\u770B {n} \u6B3E\u97F3\u97FF","range.3.h":"\u5BB6\u7528\u96FB\u5668","range.3.p":"\u6383\u5730\u6A5F\u5668\u4EBA\u3001HEPA \u6FFE\u7DB2\u7A7A\u6C23\u6E05\u6DE8\u6A5F\u3001\u81EA\u52D5\u611F\u61C9\u5783\u573E\u6876\uFF0C\u4EE5\u53CA\u96D9\u5200\u8ABF\u7406\u6A5F\u3002","range.3.a":"\u67E5\u770B {n} \u6B3E\u5BB6\u96FB","proc.h":"\u5F9E\u7B2C\u4E00\u5C01\u4FE1\uFF0C\u5230\u8CA8\u9032\u60A8\u7684\u5009\u5EAB\u3002","proc.0.h":"\u7522\u54C1\u63A1\u8CFC","proc.0.p":"\u544A\u8A34\u6211\u5011\u60A8\u8981\u4EC0\u9EBC\u3001\u76EE\u6A19\u50F9\u662F\u591A\u5C11\u3002\u6211\u5011\u6709\u4E8C\u5341\u591A\u5E74\u7684\u5DE5\u5EE0\u4EBA\u8108\uFF0C\u5E6B\u60A8\u627E\u5230\u3002","proc.1.h":"OEM \u8207 ODM","proc.1.p":"\u53EF\u5728\u73FE\u6709\u6A5F\u578B\u4E0A\u639B\u60A8\u7684\u54C1\u724C\uFF0C\u4E5F\u53EF\u4F9D\u60A8\u7684\u898F\u683C\u751F\u7522\u3002","proc.2.h":"\u5BA2\u88FD\u5305\u88DD","proc.2.p":"\u7F8E\u7DE8\u5718\u968A\u8CA0\u8CAC\u5F69\u76D2\u3001\u5916\u7BB1\u3001\u8AAA\u660E\u66F8\u8207\u4FDD\u56FA\u5361\u8A2D\u8A08\uFF0C\u4E26\u4F9D\u60A8\u7684\u5E02\u5834\u7FFB\u8B6F\u8AAA\u660E\u66F8\u3002","proc.3.h":"\u751F\u7522\u8FFD\u8E64","proc.3.p":"\u5F9E\u9032\u6599\u6AA2\u9A57\u4E00\u8DEF\u8DDF\u5230\u6210\u54C1\uFF0C\u554F\u984C\u5728\u51FA\u8CA8\u524D\u5C31\u6703\u88AB\u767C\u73FE\u3002","proc.4.h":"\u54C1\u8CEA\u7BA1\u63A7","proc.4.p":"\u53EF\u5B89\u6392 VDE\u3001SGS \u7B49\u8A8D\u8B49\u6A5F\u69CB\u9A57\u8CA8\uFF0C\u6211\u5011\u8207\u9019\u4E9B\u6A5F\u69CB\u5408\u4F5C\u5DF2\u6709\u6578\u5341\u5E74\u3002","proc.5.h":"\u7269\u6D41\u5B89\u6392","proc.5.p":"\u7269\u6D41\u5718\u968A\u5B89\u6392\u904B\u9001\uFF0C\u9014\u4E2D\u6709\u7A81\u767C\u72C0\u6CC1\u4E5F\u7531\u6211\u5011\u8655\u7406\u3002","co.h":"2002 \u5E74\u8D77\uFF0C\u5C08\u6CE8\u505A\u9019\u4EF6\u4E8B\u3002","co.p1":"Jaynics \u6700\u65E9\u662F\u4E00\u5BB6\u5FB7\u570B\u5BA2\u6236\u7684\u63A1\u8CFC\u4E2D\u5FC3\u3002\u4E8C\u5341\u591A\u5E74\u4F86\u5DE5\u4F5C\u6C92\u6709\u8B8A\uFF1A\u627E\u5C0D\u5DE5\u5EE0\u3001\u8AC7\u597D\u50F9\u683C\uFF0C\u4E00\u8DEF\u8DDF\u5230\u51FA\u8CA8\u3002","co.p2":"\u6642\u5340\u3001\u8A9E\u8A00\u548C\u505A\u4E8B\u65B9\u5F0F\u90FD\u4E0D\u540C\u6642\uFF0C\u5411\u4E2D\u570B\u63A1\u8CFC\u4E26\u4E0D\u5BB9\u6613\u3002\u6211\u5011\u548C\u5DE5\u5EE0\u5728\u540C\u4E00\u500B\u6642\u5340\uFF0C\u60A8\u7684\u554F\u984C\u80FD\u5728\u5DE5\u5EE0\u4E0A\u73ED\u6642\u9593\u5C31\u554F\u6E05\u695A\u3002","co.you":"\u60A8\u7684\u6642\u9593","co.we":"\u6211\u5011\u7684\u6642\u9593\uFF08\u65B0\u5317\u5E02\uFF09","cat.h":"\u7522\u54C1\u578B\u9304","cat.search":"\u641C\u5C0B\u5C3A\u5BF8\u3001\u540D\u7A31\u6216\u578B\u865F","cat.all":"\u5168\u90E8","cat.vidaa":"VIDAA \u96FB\u8996","cat.android":"Android \u96FB\u8996","cat.led":"LED \u96FB\u8996","cat.tablet":"\u5E73\u677F","cat.watch":"\u667A\u6167\u624B\u9336","cat.band":"\u904B\u52D5\u624B\u74B0","cat.speaker":"\u97F3\u97FF","cat.home":"\u5BB6\u96FB","cat.tv":"\u6240\u6709\u96FB\u8996","cat.wear":"\u7A7F\u6234\u88DD\u7F6E","cat.count":"{n} \u6B3E\u7522\u54C1","cat.count1":"1 \u6B3E\u7522\u54C1","cat.more":"\u986F\u793A\u5168\u90E8 {n} \u6B3E","cat.add":"\u52A0\u5165\u8A62\u50F9","cat.added":"\u5DF2\u52A0\u5165","cat.none":"\u627E\u4E0D\u5230\u300C{q}\u300D\u3002\u53EF\u4EE5\u8A66\u8A66\u5C3A\u5BF8\uFF0C\u4F8B\u5982 55\uFF0C\u6216\u76F4\u63A5\u8ACB\u6211\u5011\u5E6B\u60A8\u627E\u3002","cat.ask":"\u8ACB\u6211\u5011\u5E6B\u60A8\u627E","cat.open":"\u898F\u683C","q.h":"\u544A\u8A34\u6211\u5011\u60A8\u7684\u9700\u6C42\u3002","q.p":"\u7CFB\u7D71\u6703\u5E6B\u60A8\u5BEB\u597D\u4E00\u5C01\u7D66\u696D\u52D9\u5718\u968A\u7684\u4FE1\uFF0C\u5BC4\u51FA\u524D\u53EF\u4EE5\u518D\u78BA\u8A8D\u3002","q.name":"\u60A8\u7684\u59D3\u540D","q.company":"\u54C1\u724C\u6216\u516C\u53F8","q.mail":"\u96FB\u5B50\u90F5\u4EF6","q.country":"\u570B\u5BB6","q.qty":"\u6578\u91CF","q.qtyph":"\u4F8B\u5982 500 \u53F0","q.items":"\u7522\u54C1","q.noitems":"\u9084\u6C92\u6709\u9078\u64C7\u3002\u53EF\u5F9E\u578B\u9304\u52A0\u5165\uFF0C\u6216\u5728\u4E0B\u65B9\u63CF\u8FF0\u9700\u6C42\u3002","q.remove":"\u79FB\u9664 {x}","q.cust":"\u54EA\u4E9B\u5730\u65B9\u8981\u653E\u60A8\u7684\u54C1\u724C\uFF1F","q.c0":"\u7522\u54C1\u5546\u6A19","q.c1":"\u5305\u88DD","q.c2":"\u8AAA\u660E\u66F8\u8207\u7FFB\u8B6F","q.msg":"\u5176\u4ED6\u9700\u6C42","q.msgph":"\u76EE\u6A19\u50F9\u3001\u8A8D\u8B49\u3001\u4EA4\u671F","q.send":"\u7528\u96FB\u5B50\u90F5\u4EF6\u958B\u555F","q.copy":"\u8907\u88FD\u6587\u5B57","q.sent":"\u90F5\u4EF6\u7A0B\u5F0F\u61C9\u8A72\u5DF2\u7D93\u958B\u555F\u3002\u5982\u679C\u6C92\u6709\uFF0C\u8ACB\u8907\u88FD\u6587\u5B57\u4E26\u5BC4\u5230 sales@jaynics.com\u3002","q.copied":"\u5DF2\u8907\u88FD\uFF0C\u8ACB\u8CBC\u5230\u90F5\u4EF6\u4E26\u5BC4\u5230 sales@jaynics.com\u3002","q.nocopy":"\u6B64\u700F\u89BD\u5668\u7121\u6CD5\u8907\u88FD\uFF0C\u8ACB\u76F4\u63A5\u4F86\u4FE1 sales@jaynics.com\u3002","q.err":"\u8ACB\u586B\u5BEB\u59D3\u540D\u8207\u96FB\u5B50\u90F5\u4EF6\uFF0C\u6211\u5011\u624D\u80FD\u56DE\u8986\u60A8\u3002","ft.phone":"\u96FB\u8A71","ft.mail":"\u96FB\u5B50\u90F5\u4EF6","ft.addr":"\u5730\u5740","ft.terms":"\u4F7F\u7528\u689D\u6B3E","ft.disc":"\u514D\u8CAC\u8072\u660E","spec.note":"\u8A73\u7D30\u898F\u683C\u4EE5\u82F1\u6587\u63D0\u4F9B\u3002"},de:{title:"Jaynics: Elektronik unter Ihrer Marke",desc:"Jaynics liefert Fernseher, Tablets, Wearables, Audio und Haushaltsger\xE4te unter Ihrer Marke. OEM und ODM aus Taiwan seit 2002.",skip:"Zu den Produkten springen",menu:"Men\xFC",close:"Schlie\xDFen","nav.parts":"Fernseher","nav.range":"Sortiment","nav.process":"Ablauf","nav.company":"Unternehmen","nav.catalogue":"Katalog","nav.quote":"Angebot anfragen","hero.h":"Mit Ihrem Namen drauf.","hero.p":"Wir lassen Fernseher, Tablets, Wearables, Audio und Haushaltsger\xE4te f\xFCr andere Marken fertigen. Geben Sie Ihre ein und sehen Sie, wie es aussieht.","show.label":"Produkt-Highlights","show.pause":"Laufendes Banner anhalten","show.play":"Laufendes Banner starten","show.0":"82 Zoll, 4K, Streaming eingebaut.","show.1":"Android auf 10,1 Zoll, in Schwarz oder Wei\xDF.","show.2":"Anrufe, Schlaf und Puls am Handgelenk.","show.3":"Soundbar und Subwoofer, ohne Kabel dazwischen.","show.4":"140 m\xB3 saubere Luft pro Stunde.","hero.label":"Ihr Markenname","hero.ph":"Ihre Marke","hero.browse":"{n} Produkte ansehen","hero.hint":"Scrollen, um den Fernseher zu zerlegen","parts.h":"Jedes Teil ist Ihre Wahl.","parts.p":"Ihr Name steht drauf. Also entscheiden Sie, was drinsteckt.","parts.0.h":"Panel","parts.0.p":"14 Gr\xF6\xDFen von 18,5 bis 82 Zoll, in HD, Full HD oder 4K UHD.","parts.1.h":"Hintergrundbeleuchtung","parts.1.p":"LED bei allen Modellen, ausgelegt auf 30.000 Stunden.","parts.2.h":"System","parts.2.p":"Android TV, VIDAA mit Netflix und YouTube oder ein einfacher Fernseher ohne Smart-System.","parts.3.h":"Tuner und Anschl\xFCsse","parts.3.p":"DVB-T2, C und S2 mit CI+-Schacht, dazu HDMI und USB. Einige Modelle mit DVD-Player oder 12-V-Betrieb.","parts.4.h":"Ton","parts.4.p":"Zwei Breitbandlautsprecher mit bis zu je 8 W.","parts.5.h":"Rahmen und Logo","parts.5.p":"Hier sitzt Ihr Logo. Das Bildschirmmen\xFC gibt es in sieben Sprachen.","sizes.h":"Vierzehn Gr\xF6\xDFen von einem Lieferanten.","sizes.p":"{n} Fernseher als Ausgangspunkt. 4K UHD gibt es ab 43 Zoll.","sizes.a":"Alle {n} Fernseher ansehen","sizes.as":"Erh\xE4ltlich als","range.0.h":"Tablets","range.0.p":"Android-Tablets mit 7 und 10,1 Zoll und WLAN, teils mit 3G- oder 4G-SIM-Schacht.","range.0.a":"{n} Tablets ansehen","range.1.h":"Uhren und Tracker","range.1.p":"Puls, Schlaf und Schritte, dazu Anrufe und Nachrichten direkt am Handgelenk.","range.1.a":"{n} Wearables ansehen","range.2.h":"Soundbars und Lautsprecher","range.2.p":"Soundbars mit HDMI ARC oder kabellosem Subwoofer und kleine Bluetooth-Lautsprecher, die sich zum Stereopaar koppeln lassen.","range.2.a":"{n} Audioprodukte ansehen","range.3.h":"Haushaltsger\xE4te","range.3.p":"Saugroboter, Luftreiniger mit HEPA-Filter, Abfalleimer mit Sensor und ein Mixer mit Doppelklinge.","range.3.a":"{n} Ger\xE4te ansehen","proc.h":"Von der ersten Nachricht bis in Ihr Lager.","proc.0.h":"Beschaffung","proc.0.p":"Sagen Sie uns, was Sie brauchen und welchen Preis Sie erreichen m\xFCssen. Wir finden es, mit \xFCber 20 Jahren Fabrikkontakten.","proc.1.h":"OEM und ODM","proc.1.p":"Ihre Marke auf einem unserer Modelle oder ein Produkt nach Ihrer Spezifikation.","proc.2.h":"Ihre Verpackung","proc.2.p":"Unser Grafikteam gestaltet Geschenkbox, Karton, Anleitung und Garantiekarte und l\xE4sst die Anleitung f\xFCr Ihren Markt \xFCbersetzen.","proc.3.h":"Produktionsverfolgung","proc.3.p":"Wir begleiten Ihren Auftrag von der Wareneingangspr\xFCfung bis zum fertigen Produkt. So fallen Probleme vor dem Versand auf.","proc.4.h":"Qualit\xE4tskontrolle","proc.4.p":"Auf Wunsch organisieren wir Pr\xFCfungen durch akkreditierte Stellen wie VDE und SGS, mit denen wir seit Jahrzehnten arbeiten.","proc.5.h":"Versand","proc.5.p":"Unser Logistikteam organisiert die Lieferung und k\xFCmmert sich, wenn unterwegs etwas dazwischenkommt.","co.h":"Seit 2002 im Gesch\xE4ft.","co.p1":"Jaynics begann als Einkaufsb\xFCro f\xFCr einen deutschen Kunden. Die Aufgabe ist geblieben: die richtige Fabrik finden, den Preis verhandeln und den Auftrag bis zum Versand begleiten.","co.p2":"Einkaufen in China wird schwierig, wenn Zeitzone, Sprache und Arbeitsweise anders sind. Wir arbeiten in derselben Zeitzone wie die Fabriken und kl\xE4ren Ihre Fragen, solange dort jemand da ist.","co.you":"Ihre Uhrzeit","co.we":"Unsere Uhrzeit in Neu-Taipeh","cat.h":"Der Katalog","cat.search":"Gr\xF6\xDFe, Name oder Modell suchen","cat.all":"Alle","cat.vidaa":"VIDAA-TV","cat.android":"Android-TV","cat.led":"LED-TV","cat.tablet":"Tablets","cat.watch":"Smartwatches","cat.band":"Fitnesstracker","cat.speaker":"Audio","cat.home":"Haushalt","cat.tv":"Alle Fernseher","cat.wear":"Wearables","cat.count":"{n} Produkte","cat.count1":"1 Produkt","cat.more":"Alle {n} anzeigen","cat.add":"Zur Anfrage","cat.added":"Hinzugef\xFCgt","cat.none":"Keine Treffer f\xFCr \u201E{q}\u201C. Versuchen Sie eine Gr\xF6\xDFe wie 55 oder lassen Sie uns danach suchen.","cat.ask":"Suche beauftragen","cat.open":"Technische Daten","q.h":"Sagen Sie uns, was Sie brauchen.","q.p":"Hier entsteht eine E-Mail an unser Verkaufsteam. Sie k\xF6nnen sie vor dem Senden pr\xFCfen.","q.name":"Ihr Name","q.company":"Marke oder Firma","q.mail":"E-Mail","q.country":"Land","q.qty":"Menge","q.qtyph":"z. B. 500 St\xFCck","q.items":"Produkte","q.noitems":"Noch keine. F\xFCgen Sie welche aus dem Katalog hinzu oder beschreiben Sie unten Ihren Bedarf.","q.remove":"{x} entfernen","q.cust":"Was soll Ihre Marke tragen?","q.c0":"Logo am Produkt","q.c1":"Verpackung","q.c2":"Anleitung und \xDCbersetzung","q.msg":"Weitere Angaben","q.msgph":"Zielpreis, Zertifikate, Liefertermin","q.send":"Als E-Mail \xF6ffnen","q.copy":"Text kopieren","q.sent":"Ihr E-Mail-Programm sollte jetzt ge\xF6ffnet sein. Falls nicht, kopieren Sie den Text und senden Sie ihn an sales@jaynics.com.","q.copied":"Kopiert. F\xFCgen Sie den Text in eine E-Mail an sales@jaynics.com ein.","q.nocopy":"Kopieren ist in diesem Browser gesperrt. Bitte schreiben Sie an sales@jaynics.com.","q.err":"Bitte geben Sie Ihren Namen und eine E-Mail-Adresse an, damit wir antworten k\xF6nnen.","ft.phone":"Telefon","ft.mail":"E-Mail","ft.addr":"Adresse","ft.terms":"Nutzungsbedingungen","ft.disc":"Haftungsausschluss","spec.note":"Technische Daten auf Englisch."}},sf={Features:["\u7522\u54C1\u7279\u8272","Merkmale"],Specifications:["\u898F\u683C","Technische Daten"],Specification:["\u898F\u683C","Technische Daten"],"Features & specification":["\u7279\u8272\u8207\u898F\u683C","Merkmale und Daten"],Accessories:["\u914D\u4EF6","Zubeh\xF6r"],Display:["\u986F\u793A","Display"],"Atv system":["\u985E\u6BD4\u96FB\u8996","Analog-TV"],"Dtv system":["\u6578\u4F4D\u96FB\u8996","Digital-TV"],"Video input":["\u5F71\u50CF\u8F38\u5165","Videoeingang"],"Audio output":["\u97F3\u8A0A\u8F38\u51FA","Audioausgang"],"Smart tv":["\u667A\u6167\u96FB\u8996","Smart-TV"],Others:["\u5176\u4ED6","Sonstiges"],"Supported discs":["\u652F\u63F4\u5149\u789F","Unterst\xFCtzte Discs"],"The air is cleaned in four steps:":["\u56DB\u6B65\u9A5F\u6DE8\u5316\u7A7A\u6C23","So wird die Luft gereinigt"],Resolution:["\u89E3\u6790\u5EA6","Aufl\xF6sung"],"Contrast Ratio":["\u5C0D\u6BD4\u5EA6","Kontrast"],Luminance:["\u4EAE\u5EA6","Helligkeit"],"View Angle":["\u53EF\u8996\u89D2\u5EA6","Blickwinkel"],"Response Time":["\u53CD\u61C9\u6642\u9593","Reaktionszeit"],"Life Time":["\u58FD\u547D","Lebensdauer"],"Video System":["\u5F71\u50CF\u7CFB\u7D71","Videosystem"],"Sound System":["\u97F3\u8A0A\u7CFB\u7D71","Tonsystem"],"Basic Function":["\u57FA\u672C\u529F\u80FD","Grundfunktionen"],"AV Color System":["AV \u5F69\u8272\u7CFB\u7D71","AV-Farbsystem"],"HD-Input Format":["HD \u8F38\u5165\u683C\u5F0F","HD-Eingangsformate"],"Output Power":["\u8F38\u51FA\u529F\u7387","Ausgangsleistung"],"Speaker Unit":["\u5587\u53ED\u55AE\u9AD4","Lautsprecher"],Processor:["\u8655\u7406\u5668","Prozessor"],CPU:["\u8655\u7406\u5668","Prozessor"],RAM:["\u8A18\u61B6\u9AD4","Arbeitsspeicher"],"NAND Flash":["\u5132\u5B58\u7A7A\u9593","Speicher"],"Internal Memory":["\u5132\u5B58\u7A7A\u9593","Speicher"],"Internet Connection":["\u7DB2\u8DEF\u9023\u7DDA","Internetverbindung"],Connector:["\u9023\u63A5\u57E0","Anschl\xFCsse"],"OSD Languages":["\u9078\u55AE\u8A9E\u8A00","Men\xFCsprachen"],"Power Source":["\u96FB\u6E90","Stromversorgung"],"Power Supply":["\u96FB\u6E90","Stromversorgung"],"Power Saving":["\u5F85\u6A5F\u8017\u96FB","Standby-Verbrauch"],Dimension:["\u5C3A\u5BF8","Abmessungen"],Dimensions:["\u5C3A\u5BF8","Abmessungen"],"Dimension (mm)":["\u5C3A\u5BF8 (mm)","Abmessungen (mm)"],Weight:["\u91CD\u91CF","Gewicht"],Material:["\u6750\u8CEA","Material"],Battery:["\u96FB\u6C60","Akku"],Charging:["\u5145\u96FB\u65B9\u5F0F","Laden"],Waterproof:["\u9632\u6C34\u7B49\u7D1A","Schutzart"],"Operating System":["\u4F5C\u696D\u7CFB\u7D71","Betriebssystem"],"Display Size":["\u87A2\u5E55\u5C3A\u5BF8","Displaygr\xF6\xDFe"],"Display Type":["\u87A2\u5E55\u985E\u578B","Displaytyp"],"Display Resolution":["\u87A2\u5E55\u89E3\u6790\u5EA6","Displayaufl\xF6sung"],Camera:["\u76F8\u6A5F","Kamera"],Connectivity:["\u9023\u7DDA","Konnektivit\xE4t"],Adaptor:["\u8B8A\u58D3\u5668","Netzteil"],Connection:["\u9023\u63A5\u65B9\u5F0F","Anschluss"],"Free APP":["\u642D\u914D App","Kostenlose App"],"Heart rate chip":["\u5FC3\u7387\u6676\u7247","Pulssensor"],"Frequency Range":["\u983B\u7387\u7BC4\u570D","Frequenzbereich"],"Frequency Response":["\u983B\u7387\u97FF\u61C9","Frequenzgang"],"Signal to Noise Ratio":["\u8A0A\u566A\u6BD4","Signal-Rausch-Abstand"],"External Expansion":["\u64F4\u5145","Erweiterung"],"Built-in microphone":["\u5167\u5EFA\u9EA5\u514B\u98A8","Mikrofon"],"Built-in speaker":["\u5167\u5EFA\u5587\u53ED","Lautsprecher"],Output:["\u8F38\u51FA","Ausgang"],Housing:["\u5916\u6BBC","Geh\xE4use"]},wu=(i,e)=>e==="en"||!sf[i]?i.replace("Atv","ATV").replace("Dtv","DTV").replace("Smart tv","Smart TV"):sf[i][e==="zh"?0:1];var qi=[{id:108,name:'82" VIDAA 4K UHD TV',desc:"81.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / VIDAA, built-in Netflix, Disney+, YouTube, Prime Video, etc.",cat:"vidaa",size:82,n:1,secs:[["Display",[["Display","207 cm / 82-Inch (81.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL"]]],["Dtv system",[["Video System","MPEG-2, MPEG-4, H.265.Main@L5.1-4096*2160@75fps"],["Sound System","MPEG-1 layer 1/2,MPEG-2 layer 2/AC3/EAC3"],["Basic Function","EPG, Subtitle, LCN, TELETEXT"]]],["Video input",[["AV Color System","PAL, NTSC"],["HD-Input Format","480i, 480p, 720p, 1080i, 1080p, 2160P"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9602, ARM CA53*4-core"],["RAM","1.5 GB"],["NAND Flash","4 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n/ac, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Optical, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1833 (W) x 379 (D) x 1124 (H) (with Stand), 1833 (W) x 77 (D) x 1064 (H) (without Stand)"],["Weight","Approx. 41.1 kg (with Stand), Approx. 39.9 kg (without Stand)"]]]],g:["m",0]},{id:107,name:'75" VIDAA 4K UHD TV',desc:"74.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / VIDAA, built-in Netflix, Disney+, YouTube, Prime Video, etc.",cat:"vidaa",size:75,n:3,secs:[["Display",[["Display","189 cm / 75-Inch (74.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL"]]],["Dtv system",[["Video System","MPEG-2, MPEG-4, H.265.Main@L5.1-4096*2160@75fps"],["Sound System","MPEG-1 layer 1/2,MPEG-2 layer 2/AC3/EAC3"],["Basic Function","EPG, Subtitle, LCN, TELETEXT"]]],["Video input",[["AV Color System","PAL, NTSC"],["HD-Input Format","480i, 480p, 720p, 1080i, 1080p, 2160P"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9602, ARM CA53*4-core"],["RAM","1.5 GB"],["NAND Flash","4 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n/ac, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Optical, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1684 (W) x 289 (D) x 1028 (H) (with Stand), 1684 (W) x 85 (D) x 965 (H) (without Stand)"],["Weight","Approx. 31.4 kg (with Stand), Approx. 30.8 kg (without Stand)"]]]],g:["m",1,2]},{id:106,name:'70" VIDAA 4K UHD TV',desc:"69.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / VIDAA, built-in Netflix, Disney+, YouTube, Prime Video, etc.",cat:"vidaa",size:70,n:2,secs:[["Display",[["Display","178 cm / 70-Inch (69.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL"]]],["Dtv system",[["Video System","MPEG-2, MPEG-4, H.265.Main@L5.1-4096*2160@75fps"],["Sound System","MPEG-1 layer 1/2,MPEG-2 layer 2/AC3/EAC3"],["Basic Function","EPG, Subtitle, LCN, TELETEXT"]]],["Video input",[["AV Color System","PAL, NTSC"],["HD-Input Format","480i, 480p, 720p, 1080i, 1080p, 2160P"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9602, ARM CA53*4-core"],["RAM","1.5 GB"],["NAND Flash","4 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n/ac, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Optical, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1581 (W) x 254 (D) x 944 (H) (with Stand), 1581 (W) x 82 (D) x 882 (H) (without Stand)"],["Weight","Approx. 21.2 kg (with Stand), Approx. 21.0 kg (without Stand)"]]]],g:["m",0,1]},{id:82,name:'65" VIDAA 4K UHD TV',desc:"64.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / VIDAA, built-in Netflix, Disney+, YouTube, Prime Video, etc.",cat:"vidaa",size:65,n:4,secs:[["Display",[["Display","164 cm / 65-Inch (64.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL"]]],["Dtv system",[["Video System","MPEG-2, MPEG-4, H.265.Main@L5.1-4096*2160@75fps"],["Sound System","MPEG-1 layer 1/2,MPEG-2 layer 2/AC3/EAC3"],["Basic Function","EPG, Subtitle, LCN, TELETEXT"]]],["Video input",[["AV Color System","PAL, NTSC"],["HD-Input Format","480i, 480p, 720p, 1080i, 1080p, 2160P"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9602, ARM CA53*4-core"],["RAM","1.5 GB"],["NAND Flash","4 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n/ac, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Optical, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1461 (W) x 254 (D) x 905 (H) (with Stand), 1461 (W) x 81 (D) x 843 (H) (without Stand)"],["Weight","Approx. 16.8 kg (with Stand), Approx. 16.6 kg (without Stand)"]]]],g:["m",0,1,2,3]},{id:81,name:'55" VIDAA 4K UHD TV',desc:"54.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / VIDAA, built-in Netflix, Disney+, YouTube, Prime Video, etc.",cat:"vidaa",size:55,n:4,secs:[["Display",[["Display","139 cm / 55-Inch (54.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL"]]],["Dtv system",[["Video System","MPEG-2, MPEG-4, H.265.Main@L5.1-4096*2160@75fps"],["Sound System","MPEG-1 layer 1/2,MPEG-2 layer 2/AC3/EAC3"],["Basic Function","EPG, Subtitle, LCN, TELETEXT"]]],["Video input",[["AV Color System","PAL, NTSC"],["HD-Input Format","480i, 480p, 720p, 1080i, 1080p, 2160P"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9602, ARM CA53*4-core"],["RAM","1.5 GB"],["NAND Flash","4 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n/ac, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Optical, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1244 (W) x 243 (D) x 781 (H) (with Stand), 1244 (W) x 79 (D) x 723 (H) (without Stand)"],["Weight","Approx. 11.5 kg (with Stand), Approx. 11.4 kg (without Stand)"]]]],g:["m",0,1,2,3]},{id:80,name:'50" VIDAA 4K UHD TV',desc:"49.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / VIDAA, built-in Netflix, Disney+, YouTube, Prime Video, etc.",cat:"vidaa",size:50,n:4,secs:[["Display",[["Display","126 cm / 50-Inch (49.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL"]]],["Dtv system",[["Video System","MPEG-2, MPEG-4, H.265.Main@L5.1-4096*2160@75fps"],["Sound System","MPEG-1 layer 1/2,MPEG-2 layer 2/AC3/EAC3"],["Basic Function","EPG, Subtitle, LCN, TELETEXT"]]],["Video input",[["AV Color System","PAL, NTSC"],["HD-Input Format","480i, 480p, 720p, 1080i, 1080p, 2160P"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9602, ARM CA53*4-core"],["RAM","1.5 GB"],["NAND Flash","4 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n/ac, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Optical, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1130 (W) x 243 (D) x 718 (H) (with Stand), 1130 (W) x 79 (D) x 659 (H) (without Stand)"],["Weight","Approx. 8.8 kg (with Stand), Approx. 8.7 kg (without Stand)"]]]],g:["m",0,1,2,3]},{id:140,name:'43" VIDAA 4K UHD TV',desc:"42.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / VIDAA, built-in Netflix, Disney+, YouTube, Prime Video, etc.",cat:"vidaa",size:43,n:4,secs:[["Display",[["Display","108 cm / 43-Inch (42.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL"]]],["Dtv system",[["Video System","MPEG-2, MPEG-4, H.265.Main@L5.1-4096*2160@75fps"],["Sound System","MPEG-1 layer 1/2,MPEG-2 layer 2/AC3/EAC3"],["Basic Function","EPG, Subtitle, LCN, TELETEXT"]]],["Video input",[["AV Color System","PAL, NTSC"],["HD-Input Format","480i, 480p, 720p, 1080i, 1080p, 2160P"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9602, ARM CA53*4-core"],["RAM","1.5 GB"],["NAND Flash","4 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n/ac, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Optical, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","973 (W) x 207 (D) x 616 (H) (with Stand), 973 (W) x 83 (D) x 566 (H) (without Stand)"],["Weight","Approx. 6.80 kg (with Stand), Approx. 6.75 kg (without Stand)"]]]],g:["m",0,1,2,3]},{id:78,name:'40" VIDAA FHD TV',desc:"39.5-inch / 1920x1080 / HDMI / CI+ / DVB-T2, C, S2 / VIDAA, built-in Netflix, Disney+, YouTube, Prime Video, etc.",cat:"vidaa",size:40,n:4,secs:[["Display",[["Display","100 cm / 40-Inch (39.5\u201D) TFT panel with LED backlight"],["Resolution","1920 x 1080 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30.000 Hours"]]],["Atv system",[["Video System","PAL"]]],["Dtv system",[["Video System","MPEG-2, MPEG-4, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2/AC3/EAC3"],["Basic Function","EPG, Subtitle, LCN, TELETEXT"]]],["Video input",[["AV Color System","PAL, NTSC"],["HD-Input Format","480i, 480p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9602, ARM CA53*4-Core"],["RAM","1 GB"],["NAND Flash","4 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Optical, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","907 (W) x 207 (D) x 568 (H) (with Stand), 907 (W) x 81 (D) x 519 (H) (without Stand)"],["Weight","Approx. 5.5 kg (with Stand), Approx. 5.4 kg (without Stand)"]]]],g:["m",0,1,2,3]},{id:77,name:'32" VIDAA HD TV',desc:"31.5-inch / 1366x768 / HDMI / CI+ / DVB-T2, C, S2 / VIDAA, built-in Netflix, Disney+, YouTube, Prime Video, etc.",cat:"vidaa",size:32,n:4,secs:[["Display",[["Display","80 cm / 32-Inch (31.5\u201D) TFT panel with LED backlight"],["Resolution","1366 x 768 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30.000 Hours"]]],["Atv system",[["Video System","PAL"]]],["Dtv system",[["Video System","MPEG-2, MPEG-4, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2/AC3/EAC3"],["Basic Function","EPG, Subtitle, LCN, TELETEXT"]]],["Video input",[["AV Color System","PAL, NTSC"],["HD-Input Format","480i, 480p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9602, ARM CA53*4-Core"],["RAM","1 GB"],["NAND Flash","4 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Optical, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","732 (W) x 191 (D) x 481 (H) (with Stand), 732 (W) x 70 (D) x 434 (H) (without Stand)"],["Weight","Approx. 3.8 kg (with Stand), Approx. 3.7 kg (without Stand)"]]]],g:["m",0,1,2,3]},{id:76,name:'82" Android 4K UHD TV',desc:"81.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / Android",cat:"android",size:82,n:3,secs:[["Display",[["Display","207 cm / 82-Inch (81.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p, 2160p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9632, A53*4-core"],["RAM","1.5 GB"],["NAND Flash","8 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1833 (W) x 379 (D) x 1124 (H) (with Stand), 1833 (W) x 77 (D) x 1064 (H) (without Stand)"],["Weight","Approx. 41.1 kg (with Stand), Approx. 39.9 kg (without Stand)"]]]],g:["m",1,2]},{id:75,name:'75" Android 4K UHD TV',desc:"74.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / Android",cat:"android",size:75,n:4,secs:[["Display",[["Display","189 cm / 75-Inch (74.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p, 2160p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (12W/8\u03A9)"]]],["Smart tv",[["Processor","9632, A53*4-core"],["RAM","1.5 GB"],["NAND Flash","8 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1684 (W) x 289 (D) x 1028 (H) (with Stand), 1684 (W) x 85 (D) x 965 (H) (without Stand)"],["Weight","Approx. 31.4 kg (with Stand), Approx. 30.8 kg (without Stand)"]]]],g:["m",1,2,3]},{id:74,name:'70" Android 4K UHD TV',desc:"69.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / Android",cat:"android",size:70,n:4,secs:[["Display",[["Display","178 cm / 70-Inch (69.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p, 2160p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9632, A53*4-core"],["RAM","1.5 GB"],["NAND Flash","8 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1581 (W) x 254 (D) x 944 (H) (with Stand), 1581 (W) x 82 (D) x 882 (H) (without Stand)"],["Weight","Approx. 21.2 kg (with Stand), Approx. 21.0 kg (without Stand)"]]]],g:["m",1,2,3]},{id:73,name:'65" Android 4K UHD TV',desc:"64.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / Android",cat:"android",size:65,n:3,secs:[["Display",[["Display","164 cm / 65-Inch (64.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p, 2160p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9632, A53*4-core"],["RAM","1.5 GB"],["NAND Flash","8 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1461 (W) x 254 (D) x 905 (H) (with Stand), 1461 (W) x 81 (D) x 843 (H) (without Stand)"],["Weight","Approx. 17.3 kg (with Stand), Approx. 17.1 kg (without Stand)"]]]],g:["m",1,2]},{id:72,name:'58" Android 4K UHD TV',desc:"57.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / Android",cat:"android",size:58,n:3,secs:[["Display",[["Display","147 cm / 58-Inch (57.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p, 2160p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9632, A53*4-core"],["RAM","1.5 GB"],["NAND Flash","8 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1299 (W) x 243 (D) x 822 (H) (with Stand), 1299 (W) x 79 (D) x 759 (H) (without Stand)"],["Weight","Approx. 13.6 kg (with Stand), Approx. 13.5 kg (without Stand)"]]]],g:["m",1,2]},{id:71,name:'55" Android 4K UHD TV',desc:"54.6-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / Android",cat:"android",size:55,n:3,secs:[["Display",[["Display","139 cm / 55-Inch (54.6\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p, 2160p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9632, A53*4-core"],["RAM","1.5 GB"],["NAND Flash","8 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1244 (W) x 243 (D) x 782 (H) (with Stand), 1244 (W) x 79 (D) x 722 (H) (without Stand)"],["Weight","Approx. 11.1 kg (with Stand), Approx. 11.0 kg (without Stand)"]]]],g:["m",1,2]},{id:70,name:'50" Android 4K UHD TV',desc:"49.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / Android",cat:"android",size:50,n:4,secs:[["Display",[["Display","126 cm / 50-Inch (49.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p, 2160p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9632, A53*4-core"],["RAM","1.5 GB"],["NAND Flash","8 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1130 (W) x 243 (D) x 718 (H) (with Stand), 1130 (W) x 79 (D) x 659 (H) (without Stand)"],["Weight","Approx. 9.5 kg (with Stand), Approx. 9.4 kg (without Stand)"]]]],g:["m",1,2,3]},{id:69,name:'43" Android 4K UHD TV',desc:"42.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2 / Android",cat:"android",size:43,n:4,secs:[["Display",[["Display","108 cm / 43-Inch (42.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p, 2160p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","9632, A53*4-core"],["RAM","1.5 GB"],["NAND Flash","8 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","973 (W) x 207 (D) x 616 (H) (with Stand), 973 (W) x 83 (D) x 566 (H) (without Stand)"],["Weight","Approx. 6.9 kg (with Stand), Approx. 6.8 kg (without Stand)"]]]],g:["m",1,2,3]},{id:68,name:'40" Android FHD TV',desc:"39.5-inch / 1920x1080 / HDMI / CI+ / DVB-T2, C, S2 / Android",cat:"android",size:40,n:4,secs:[["Display",[["Display","100 cm / 40-Inch (39.5\u201D) TFT panel with LED backlight"],["Resolution","1920 x 1080 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","6681, A53*4-core"],["RAM","1 GB"],["NAND Flash","8 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, PC-RGB (VGA), A/V, LAN (RJ45), Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","907 (W) x 207 (D) x 568 (H) (with Stand), 907 (W) x 81 (D) x 519 (H) (without Stand)"],["Weight","Approx. 5.8 kg (with Stand), Approx. 5.7 kg (without Stand)"]]]],g:["m",1,2,3]},{id:67,name:'32" Android HD TV',desc:"31.5-inch / 1366x768 / HDMI / CI+ / DVB-T2, C, S2 / Android",cat:"android",size:32,n:4,secs:[["Display",[["Display","80 cm / 32-Inch (31.5\u201D) TFT panel with LED backlight"],["Resolution","1366 x 768 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Smart tv",[["Processor","6681, A53*4-core"],["RAM","1 GB"],["NAND Flash","8 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, PC-RGB (VGA), A/V, LAN (RJ45), Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","732 (W) x 191 (D) x 481 (H) (with Stand), 732 (W) x 70 (D) x 434 (H) (without Stand)"],["Weight","Approx. 3.8 kg (with Stand), Approx. 3.7 kg (without Stand)"]]]],g:["m",1,2,3]},{id:65,name:'24" Android HD TV',desc:"23.6-inch / 1366x768 / HDMI / CI+ / DVB-T2, C, S2 / Android",cat:"android",size:24,n:4,secs:[["Display",[["Display","60 cm / 24-Inch (23.6\u201D) TFT panel with LED backlight"],["Resolution","1366 x 768 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","3W x 2 @ 4\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (5W/4\u03A9)"]]],["Smart tv",[["Processor","6681, A53*4-core"],["RAM","1 GB"],["NAND Flash","8 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 2, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","557 (W) x 165 (D) x 369 (H) (with Stand), 557 (W) x 80 (D) x 333 (H) (without Stand)"],["Weight","Approx. 2.4 kg (with Stand), Approx. 2.3 kg (without Stand)"]]]],g:["m",1,2,3]},{id:66,name:'24" Android FHD TV',desc:"23.8-inch / 1920x1080 / HDMI / CI+ / DVB-T2, C, S2 / Android",cat:"android",size:24,n:4,secs:[["Display",[["Display","61cm / 24-Inch (23.8\u201D) TFT panel with LED backlight"],["Resolution","1920 x 1080 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","3W x 2 @ 4\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (5W/4\u03A9)"]]],["Smart tv",[["Processor","6681, A53*4-core"],["RAM","1 GB"],["NAND Flash","8 GB"],["Internet Connection","WLAN IEEE 802.11 b/g/n, LAN (RJ45)"]]],["Others",[["Connector","HD-Input x 2, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, LAN (RJ45), Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","557 (W) x 165 (D) x 367(H) (with Stand), 557 (W) x 79 (D) x 334 (H) (without Stand)"],["Weight","Approx. 2.4 kg (with Stand), Approx. 2.3 kg (without Stand)"]]]],g:["m",1,2,3]},{id:136,name:'82" 4K UHD LED TV',desc:"81.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2",cat:"led",size:82,n:1,secs:[["Display",[["Display","207 cm / 82-Inch (81.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p, 2160p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, SCART, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1833 (W) x 379 (D) x 1124 (H) (with Stand), 1833 (W) x 77 (D) x 1064 (H) (without Stand)"],["Weight","Approx. 41.1 kg (with Stand), Approx. 39.9 kg (without Stand)"]]]],g:["m"]},{id:135,name:'75" 4K UHD LED TV',desc:"74.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2",cat:"led",size:75,n:2,secs:[["Display",[["Display","189 cm / 75-Inch (74.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p, 2160p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, SCART, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1684 (W) x 289 (D) x 1028 (H) (with Stand), 1684 (W) x 85 (D) x 965 (H) (without Stand)"],["Weight","Approx. 31.4 kg (with Stand), Approx. 30.8 kg (without Stand)"]]]],g:["m",1]},{id:134,name:'70" 4K UHD LED TV',desc:"69.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2",cat:"led",size:70,n:2,secs:[["Display",[["Display","178 cm / 70-Inch (69.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p, 2160p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, SCART, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1581 (W) x 254 (D) x 944 (H) (with Stand), 1581 (W) x 82 (D) x 882 (H) (without Stand)"],["Weight","Approx. 21.2 kg (with Stand), Approx. 21.0 kg (without Stand)"]]]],g:["m",1]},{id:137,name:'65" 4K UHD LED TV',desc:"64.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2",cat:"led",size:65,n:2,secs:[["Display",[["Display","164 cm / 65-Inch (64.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p, 2160p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, SCART, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1461 (W) x 254 (D) x 905 (H) (with Stand), 1461 (W) x 81 (D) x 843 (H) (without Stand)"],["Weight","Approx. 17.3 kg (with Stand), Approx. 17.1 kg (without Stand)"]]]],g:["m",1]},{id:113,name:'55" 4K UHD LED TV',desc:"54.6-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2",cat:"led",size:55,n:2,secs:[["Display",[["Display","139 cm / 55-Inch (54.6\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p, 2160p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, SCART, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1244 (W) x 243 (D) x 782 (H) (with Stand), 1244 (W) x 79 (D) x 722 (H) (without Stand)"],["Weight","Approx. 11.1 kg (with Stand), Approx. 11.0 kg (without Stand)"]]]],g:["m",1]},{id:114,name:'50" 4K UHD LED TV',desc:"49.5-inch / 3840x2160 / HDMI / CI+ / DVB-T2, C, S2",cat:"led",size:50,n:4,secs:[["Display",[["Display","126 cm / 50-Inch (49.5\u201D) TFT panel with LED backlight"],["Resolution","3840 x 2160 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p, 2160p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, SCART, YPbPr, RF (TV), RF (Satellite TV), CI+, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","1130 (W) x 243 (D) x 718 (H) (with Stand), 1130 (W) x 79 (D) x 659 (H) (without Stand)"],["Weight","Approx. 9.50 kg (with Stand), Approx. 9.40 kg (without Stand)"]]]],g:["m",1,2,3]},{id:116,name:'43" FHD LED TV',desc:"42.5-inch / 1920x1080 / HDMI / CI+ / DVB-T2, C, S2",cat:"led",size:43,n:1,secs:[["Display",[["Display","108 cm / 43-Inch (42.5\u201D) TFT panel with LED backlight"],["Resolution","1920 x 1080 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Others",[["Connector","HD-Input x 3, USB x 2, SCART, YPbPr, RF (TV), RF (Satellite TV), CI+, PC-RGB (VGA), PC Audio, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","973 (W) x 207 (D) x 616 (H) (with Stand), 973 (W) x 83 (D) x 566 (H) (without Stand)"],["Weight","Approx. 6.80 kg (with Stand), Approx. 6.75 kg (without Stand)"]]]],g:["m"]},{id:117,name:'40" FHD LED TV + DVD',desc:"39.5-inch / 1920x1080 / HDMI / CI+ / DVB-T2, C, S2 / DVD",cat:"led",size:40,n:5,secs:[["Display",[["Display","100 cm / 40-Inch (39.5\u201D) TFT panel with LED backlight"],["Resolution","1920 x 1080 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Supported discs",[["(12 cm)","DVD / CD / CD-R / CD-RW / DVD-R / DVD+R / DVD-RW / DVD+RW / VCD, / SVCD"]]],["Others",[["Connector","HD-Input x 2, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, PC-RGB (VGA), PC Audio, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","911 (W) x 205 (D) x 567 (H) (with Stand), 911 (W) x 95 (D) x 522 (H) (without Stand)"],["Weight","Approx. 6.90 kg (with Stand), Approx. 6.80 kg (without Stand)"]]]],g:["m",0,1,2,3,4]},{id:118,name:'40" FHD LED TV',desc:"39.5-inch / 1920x1080 / HDMI / CI+ / DVB-T2, C, S2",cat:"led",size:40,n:4,secs:[["Display",[["Display","100 cm / 40-Inch (39.5\u201D) TFT panel with LED backlight"],["Resolution","1920 x 1080 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Others",[["Connector","HD-Input x 2, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, PC-RGB (VGA), PC Audio, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","907 (W) x 207 (D) x 568 (H) (with Stand), 907 (W) x 81 (D) x 519 (H) (without Stand)"],["Weight","Approx. 5.80 kg (with Stand), Approx. 5.70 kg (without Stand)"]]]],g:["m",1,2,3]},{id:119,name:'32" HD LED TV + DVD',desc:"31.5-inch / 1366x768 / HDMI / CI+ / DVB-T2, C, S2 / DVD",cat:"led",size:32,n:5,secs:[["Display",[["Display","80 cm / 32-Inch (31.5\u201D) TFT panel with LED backlight"],["Resolution","1366 x 768 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Supported discs",[["(12 cm)","DVD / CD / CD-R / CD-RW / DVD-R / DVD+R / DVD-RW / DVD+RW / VCD, / SVCD"]]],["Others",["HD-Input x 3, USB x 2, SCART, YPbPr, RF (TV),",["Connector","RF (Satellite TV), CI+, PC-RGB (VGA), PC Audio, A/V, Coaxial, Earphone, German, English, French, Italian, Spanish,"],["OSD Languages","Portuguese, Dutch, AC 100-240V, 50/60Hz"],["Power Source","< 0.5 W (in standby)"],["Power Saving","732 (W) x 191 (D) x 481 (H) (with Stand)"],["Dimension (mm)","732 (W) x 70 (D) x 434 (H) (without Stand), Approx. 4.20 kg (with Stand)"],["Weight","Approx. 4.10 kg (without Stand)"]]]],g:["m",0,1,2,3,4]},{id:120,name:'32" HD LED TV',desc:"31.5-inch / 1366x768 / HDMI / CI+ / DVB-T2, C, S2",cat:"led",size:32,n:4,secs:[["Display",[["Display","80 cm / 32-Inch (31.5\u201D) TFT panel with LED backlight"],["Resolution","1366 x 768 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","8W x 2 @ 8\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (10W/8\u03A9)"]]],["Others",[["Connector","HD-Input x 2, USB x 2, YPbPr, RF (TV), RF (Satellite TV), CI+, PC-RGB (VGA), PC Audio, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","732 (W) x 191 (D) x 481 (H) (with Stand), 732 (W) x 70 (D) x 434 (H) (without Stand)"],["Weight","Approx. 3.80 kg (with Stand), Approx. 3.70 kg (without Stand)"]]]],g:["m",1,2,3]},{id:121,name:'25" FHD LED TV + DVD',desc:"24.5-inch / 1920x1080 / HDMI / CI+ / DVB-T2, C, S2 / DVD",cat:"led",size:25,n:5,secs:[["Display",[["Display","62 cm / 25-Inch (24.5\u201D) TFT panel with LED backlight"],["Resolution","1920 x 1080 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","3W x 2 @ 4\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (5W/4\u03A9)"]]],["Supported discs",[["(12 cm)","DVD / CD / CD-R / CD-RW / DVD-R / DVD+R / DVD-RW / DVD+RW / VCD, / SVCD"]]],["Others",["HD-Input, USB x 2, SCART, YPbPr, RF (TV),",["Connector","RF (Satellite TV), CI+, PC-RGB (VGA), PC Audio, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","567 (W) x 165 (D) x 369 (H) (with Stand), 567 (W) x 85 (D) x 334 (H) (without Stand)"],["Weight","Approx. 2.80 kg (with Stand), Approx. 2.75 kg (without Stand)"]]]],g:["m",0,1,2,3,4]},{id:122,name:'25" FHD LED TV + DVD + 12V',desc:"24.5-inch / 1920x1080 / HDMI / CI+ / DVB-T2, C, S2 / DVD / DC 12V",cat:"led",size:25,n:5,secs:[["Display",[["Display","62 cm / 25-Inch (24.5\u201D) TFT panel with LED backlight"],["Resolution","1920 x 1080 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","3W x 2 @ 4\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (5W/4\u03A9)"]]],["Supported discs",[["(12 cm)","DVD / CD / CD-R / CD-RW / DVD-R / DVD+R / DVD-RW / DVD+RW / VCD, / SVCD"]]],["Others",[["Connector","HD-Input, USB x 2, SCART, YPbPr, RF (TV), RF (Satellite TV), CI+, PC-RGB (VGA), PC Audio, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz, DC 12V"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","567 (W) x 165 (D) x 369 (H) (with Stand), 567 (W) x 85 (D) x 334 (H) (without Stand)"],["Weight","Approx. 2.80 kg (with Stand), Approx. 2.75 kg (without Stand)"]]]],g:["m",0,1,2,3,4]},{id:123,name:'25" FHD LED TV',desc:"24.5-inch / 1920x1080 / HDMI / CI+ / DVB-T2, C, S2",cat:"led",size:25,n:4,secs:[["Display",[["Display","62 cm / 25-Inch (24.5\u201D) TFT panel with LED backlight"],["Resolution","1920 x 1080 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","3W x 2 @ 4\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (5W/4\u03A9)"]]],["Others",[["Connector","HD-Input, USB x 2, SCART, YPbPr, RF (TV), RF (Satellite TV), CI+, PC-RGB (VGA), PC Audio, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","567 (W) x 165 (D) x 369 (H) (with Stand), 567 (W) x 85 (D) x 334 (H) (without Stand)"],["Weight","Approx. 2.40 kg (with Stand), Approx. 2.30 kg (without Stand)"]]]],g:["m",1,2,3]},{id:124,name:'24" HD LED TV + DVD',desc:"23.6-inch / 1366x768 / HDMI / CI+ / DVB-T2, C, S2 / DVD",cat:"led",size:24,n:5,secs:[["Display",[["Display","60 cm / 24-Inch (23.6\u201D) TFT panel with LED backlight"],["Resolution","1366 x 768 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","3W x 2 @ 4\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (5W/4\u03A9)"]]],["Supported discs",[["(12 cm)","DVD / CD / CD-R / CD-RW / DVD-R / DVD+R / DVD-RW / DVD+RW / VCD, / SVCD"]]],["Others",[["Connector","HD-Input, USB x 2, SCART, YPbPr, RF (TV), RF (Satellite TV), CI+, PC-RGB (VGA), PC Audio, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","557 (W) x 165 (D) x 369 (H) (with Stand), 557 (W) x 86 (D) x 333 (H) (without Stand)"],["Weight","Approx. 2.60 kg (with Stand), Approx. 2.55 kg (without Stand)"]]]],g:["m",0,1,2,3,4]},{id:125,name:'24" HD LED TV',desc:"23.6-inch / 1366x768 / HDMI / CI+ / DVB-T2, C, S2",cat:"led",size:24,n:4,secs:[["Display",[["Display","60 cm / 24-Inch (23.6\u201D) TFT panel with LED backlight"],["Resolution","1366 x 768 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","3W x 2 @ 4\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (5W/4\u03A9)"]]],["Others",[["Connector","HD-Input, USB x 2, SCART, YPbPr, RF (TV), RF (Satellite TV), CI+, PC-RGB (VGA), PC Audio, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","557 (W) x 165 (D) x 369 (H) (with Stand), 557 (W) x 78 (D) x 333 (H) (without Stand)"],["Weight","Approx. 2.30 kg (with Stand), Approx. 2.20 kg (without Stand)"]]]],g:["m",1,2,3]},{id:126,name:'21.5" FHD LED TV',desc:"21.5-inch / 1920x1080 / HDMI / CI+ / DVB-T2, C, S2",cat:"led",size:21.5,n:4,secs:[["Display",[["Display","55 cm / 21.5-Inch (21.5\u201D) TFT panel with LED backlight"],["Resolution","1920 x 1080 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","3W x 2 @ 4\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (5W/4\u03A9)"]]],["Others",[["Connector","HD-Input, USB x 2, SCART, YPbPr, RF (TV), RF (Satellite TV), CI+, PC-RGB (VGA), PC Audio, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","509 (W) x 175 (D) x 335 (H) (with Stand), 509 (W) x 78 (D) x 307 (H) (without Stand)"],["Weight","Approx. 2.65 kg (with Stand), Approx. 2.10 kg (without Stand)"]]]],g:["m",1,2,3]},{id:127,name:'18.5" HD LED TV',desc:"18.5-inch / 1366x768 / HDMI / CI+ / DVB-T2, C, S2",cat:"led",size:18.5,n:1,secs:[["Display",[["Display","47 cm / 18.5-Inch (18.5\u201D) TFT panel with LED backlight"],["Resolution","1366 x 768 (16:9)"],["Contrast Ratio","\u2264 4000:1"],["Luminance","\u2264 250 cd/m\xB2"],["View Angle","170 (H) / 160 (V)"],["Response Time","\u2265 6 ms"],["Life Time","30,000 Hours"]]],["Atv system",[["Video System","PAL, SECAM"]]],["Dtv system",[["Video System","MPEG-2 MP@ML, MPEG-2 MP@HL, H.264, H.265"],["Sound System","MPEG-1 layer 1/2, MPEG-2 layer 2, DD, DD+"],["Basic Function","EPG, Subtitle, Teletext"]]],["Video input",[["AV Color System","PAL, NTSC, SECAM"],["HD-Input Format","480i, 480p, 576i, 576p, 720p, 1080i, 1080p"]]],["Audio output",[["Output Power","3W x 2 @ 4\u03A9 THD < 10%"],["Speaker Unit","2 x Full-Range Driver (5W/4\u03A9)"]]],["Others",[["Connector","HD-Input, USB x 2, SCART, YPbPr, RF (TV), RF (Satellite TV), CI+, PC-RGB (VGA), PC Audio, A/V, Coaxial, Earphone"],["OSD Languages","German, English, French, Italian, Spanish, Portuguese, Dutch"],["Power Source","AC 100-240V, 50/60Hz"],["Power Saving","< 0.5 W (in standby)"],["Dimension (mm)","443 (W) x 48.7 (D) x 276 (H) (with Stand), 443 (W) x 48.7 (D) x 276 (H) (without Stand)"],["Weight","Approx. 2.40 kg (with Stand), Approx. 2.40 kg (without Stand)"]]]],g:["m"]},{id:109,name:"TP-Y01-M701M",desc:'7" TFT / Android 6.0 / 4-Core / 1G+8G / 3G/GSM SIM',cat:"tablet",size:null,n:5,secs:[["Features",["Android 6.0","Cortex-A7 Quad-Core, 1.3 GHz CPU","17.8 cm (7 Inch) Capacitive TFT LCD 1024 x 600, 16:9","Dual 3G/2G SIM Card Slots","0.3 MP Front Camera","2.0 MP Rear Camera","Micro-USB Connection","1 GB DDR II RAM","8 GB Internal Memory","Internet via WLAN: 802.11 b/g/n","Built-in GPS (with A-GPS)","Built-in Microphone","Built-in Speaker","microSD Card Slot","3 Axis G-Sensor"]],["Specifications",[["Processor","ARM Cortex-A7 Quad-Core, 1.3 GHz"],["Operating System","Android 6.0"],["Display Size","17.8 cm (7 inch)"],["Display Type","Capacitive TFT"],["Display Resolution","1024 x 600"],["RAM","1 GB DDR II"],["Internal Memory","8 GB*"],["External Expansion","microSD Card, USB-Disk"],["Camera","Front 0.3 MP / Rear 2.0 MP"],["Connectivity","WLAN IEEE 802.11 b/g/n"],["2G / GSM / GPRS / EDGE","850/900/1800/1900 MHz"],["3G / UMTS / W-CDMA","2100 MHz"],["G-Sensor","Yes (3 axis)"],["GPS","Yes (with A-GPS)"],["Power Source","3.7 V 2500 mAh Li-Polymer Battery"],["Adaptor","100-240 V input, 5.0 V / 1.5 A output"],["Built-in Microphone","Yes"],["Built-in Speaker","Yes"],["Connector","Micro-USB, 3.5 mm stereo earphone jack"],["Dimension","Approx. 188.7 x 109.0 x 11.4 mm"],["Weight","Approx. 275 g"],"* Available storage is less due to system software."]],["Accessories",["USB Cable \u2022 OTG Cable","Power Adaptor \u2022 User\u2019s Manual"]]],g:["m",0,1,2,3,4]},{id:110,name:"TP-Y01-M701R (W)",desc:'7" TFT / Android 6.0.1 / 4-Core / 1G+8G / White',cat:"tablet",size:null,n:5,secs:[["Features",["Android 6.0.1","Quad-Core Cortex A7, 1.2 GHz","17.8 cm (7.0 inch) TFT LCD","Capacitive 1024 x 600, 16:9","8 GB Internal Memory","1 GB DDR III RAM","0.3 MP Front Camera","Internet via WLAN: 802.11 b/g/n","Micro USB Port","microSD Card Slot"]],["Specifications",[["Processor","Quad-Core Cortex A7, 1,2 GHz"],["Operating System","Android 6.0.1"],["Display Size","17.8 cm (7.0 inch)"],["Display Type","Capacitive LCD"],["Display Resolution","1024 x 600"],["RAM","1 GB DDR III"],["Internal Memory","8 GB*"],["External Expansion","microSD Card, USB-Disk"],["Camera","Front 0.3 Megapixel"],["Connectivity","WLAN IEEE 802.11 b/g/n"],["G-Sensor","Yes (3 axis)"],["Power Source","3.7 V 2500 mAh Li-Polymer Battery"],["Adaptor","100 - 240 V input, 5.0 V / 1.5 A output"],["Built-in microphone","Yes"],["Built-in speaker","Yes"],["Connector","Micro-USB, 3.5 mm stereo earphone jack, DC-In"],["Dimension","Approx. 192.0 x 117.1 x 11.2 mm"],["Weight","Approx. 305 g"],"* Available storage is less due to system software."]],["Accessories",["USB Cable \u2022 OTG Cable","Power Adaptor \u2022 User\u2019s Manual"]]],g:["m",0,1,2,3,4]},{id:111,name:"TP-Y01-M1001R (S)",desc:'10.1" IPS / Android 6.0.1 / 4-Core / 1G+8G / Silver',cat:"tablet",size:null,n:5,secs:[["Features",["Android 6.0.1 Operating System","A7 Quad-Core Processor, 1.2 GHz","25.6 cm (10.1-inch) LCD IPS 1280 x 800 Touch Screen","1 GB DDR III RAM","8 GB Internal Memory","0.3 MP Front Camera","microSD Card Slot","Micro USB Port","Internet via Wi-Fi: 802.11 b/g/n","Earphone Jack","Built-in Microphone","Built-in Speaker","3-Axis G-sensor"]],["Specifications",[["Processor","A7 Quad-Core, 1.2 GHz"],["Operating System","Android 6.0.1"],["Display Size","25.6 cm (10.1 inch), 16:9"],["Display Type","Capacitive IPS"],["Display Resolution","1280 x 800"],["RAM","1 GB DDR III"],["Internal Memory","8 GB*"],["External Expansion","microSD Card, USB-Disk"],["Camera","Front 0.3 Megapixel"],["Connectivity","WLAN IEEE 802.11 b/g/n"],["G-Sensor","Yes (3 axis)"],["Power Source","3.7 V 4000 mAh Li-Polymer Battery"],["Adaptor","100-240 V input, 5.0 V / 2.0 A output"],["Built-in microphone","Yes"],["Built-in speaker","Yes"],["Connector","Micro-USB, 3.5 mm stereo earphone jack"],["Dimension","Approx. 241.5 x 170.0 x 10.0 mm"],["Weight","Approx. 485 g"],"* Available storage is less due to system software."]],["Accessories",["USB Cable \u2022 OTG Cable","Power Adaptor \u2022 User\u2019s Manual"]]],g:["m",0,1,2,3,4]},{id:112,name:"TP-Y01-MID1001-S",desc:'10.1" IPS / Android 11 / 8-Core / 3G+16G / 4G LTE SIM',cat:"tablet",size:null,n:5,secs:[["Features",["Android 11","Cortex A55 8-Core Processor, 1.6 GHz 64-bit","25.6 cm (10.1-inch) LCD 800 x 1280 IPS Touch Screen","3 GB RAM","16 GB Internal Memory","0.3 MP Front Camera","2.0 MP Rear Camera","microSD Card Slot","USB Type-C\u2122 Port","Internet via Wi-Fi: 802.11 b/g/n","Earphone Jack","Built-in Microphone","Built-in Speaker","3-Axis G-sensor"]],["Specifications",[["Processor","Cortex A55 8-Core Processor, 1.6 GHz 64-bit"],["Operating System","Android 11"],["Display Size","25.6 cm (10.1 inch), 16:9"],["Display Type","Capacitive IPS"],["Display Resolution","800 x 1280"],["RAM","3 GB"],["Internal Memory","16 GB*"],["External Expansion","microSD Card, USB-Disk"],["Camera","Front 0.3 MP / Rear 2.0 MP"],["Connectivity","WLAN IEEE 802.11 b/g/n"],["2G / GSM / GPRS / EDGE","850/900/1800/1900 MHz"],["3G / UMTS / W-CDMA","900/2100 MHz"],["4G / LTE","B1 (2100) / B3 (1800) / B7 (2600) / B8 (900) / B20 (800)"],["G-Sensor","Yes (3 axis)"],["GPS","Yes (with A-GPS)"],["Power Source","3.7 V 5000 mAh Li-Polymer Battery"],["Adaptor","100-240 V input, 5.0 V / 2.0 A output"],["Built-in microphone","Yes"],["Built-in speaker","Yes"],["Connector","USB Type-C, 3.5 mm stereo earphone jack, MicroSIM"],["Dimension","Approx. 245.7 x 152.7 x 9.15 mm"],["Weight","Approx. 520 g"],"* Available storage is less due to system software."]],["Accessories",["USB Type-C Cable","Power Adaptor","User\u2019s Manual"]]],g:["m",0,1,2,3,4]},{id:128,name:"TP-Y01-M701R (K)",desc:'7" TFT / Android 6.0.1 / 4-Core / 1G+8G / Black',cat:"tablet",size:null,n:5,secs:[["Features",["Android 6.0.1","Quad-Core Cortex A7, 1.2 GHz","17.8 cm (7.0 inch) TFT LCD","Capacitive 1024 x 600, 16:9","8 GB Internal Memory","1 GB DDR III RAM","0.3 MP Front Camera","Internet via WLAN: 802.11 b/g/n","Micro USB Port","microSD Card Slot"]],["Specifications",[["Processor","Quad-Core Cortex A7, 1,2 GHz"],["Operating System","Android 6.0.1"],["Display Size","17.8 cm (7.0 inch)"],["Display Type","Capacitive LCD"],["Display Resolution","1024 x 600"],["RAM","1 GB DDR III"],["Internal Memory","8 GB*"],["External Expansion","microSD Card, USB-Disk"],["Camera","Front 0.3 Megapixel"],["Connectivity","WLAN IEEE 802.11 b/g/n"],["G-Sensor","Yes (3 axis)"],["Power Source","3.7 V 2500 mAh Li-Polymer Battery"],["Adaptor","100 - 240 V input, 5.0 V / 1.5 A output"],["Built-in microphone","Yes"],["Built-in speaker","Yes"],["Connector","Micro-USB, 3.5 mm stereo earphone jack, DC-In"],["Dimension","Approx. 192.0 x 117.1 x 11.2 mm"],["Weight","Approx. 305 g"],"* Available storage is less due to system software."]],["Accessories",["USB Cable \u2022 OTG Cable","Power Adaptor \u2022 User\u2019s Manual"]]],g:["m",0,1,2,3,4]},{id:129,name:"TP-Y01-M1001M",desc:'10.1" IPS / Android 6.0 / 4-Core / 1G+8G / Dual 3G/GSM SIM',cat:"tablet",size:null,n:5,secs:[["Features",["Android 6.0","Cortex-A7 Quad-Core, 1.3 GHz CPU","25.6 cm (10.1 Inch) Capacitive LCD IPS 1280 x 800, 16:9","Dual 3G/2G SIM Card Slots","2.0 MP Front Camera","5.0 MP Rear Camera","Micro-USB Connection","1 GB DDR II RAM","8 GB Internal Memory","Internet via WLAN: 802.11 b/g/n","Built-in GPS (with A-GPS)","Built-in Microphone","Built-in Speaker","microSD Card Slot","3 Axis G-Sensor"]],["Specifications",[["Processor","ARM Cortex-A7 Quad-Core, 1.3 GHz"],["Operating System","Android 6.0"],["Display Size","25.6 cm (10.1 inch)"],["Display Type","Capacitive IPS"],["Display Resolution","1280 x 800"],["RAM","1 GB DDR II"],["Internal Memory","8 GB*"],["External Expansion","microSD Card, USB-Disk"],["Camera","Front 2.0 MP / Rear 5.0 MP"],["Connectivity","WLAN IEEE 802.11 b/g/n"],["2G / GSM / GPRS / EDGE","850/900/1800/1900 MHz"],["3G / UMTS / W-CDMA","2100 MHz"],["G-Sensor","Yes (3 axis)"],["GPS","Yes (with A-GPS)"],["Power Source","3.8 V 5000 mAh Li-Polymer Battery"],["Adaptor","100-240 V input, 5.0 V / 2.0 A output"],["Built-in Microphone","Yes"],["Built-in Speaker","Yes"],["Connector","Micro-USB, 3.5 mm stereo earphone jack"],["Dimension","Approx. 244.5 x 166.0 x 11.0 mm"],["Weight","Approx. 487 g"],"* Available storage is less due to system software."]],["Accessories",["USB Cable \u2022 OTG Cable","Power Adaptor \u2022 User\u2019s Manual"]]],g:["m",0,1,2,3,4]},{id:130,name:"TP-Y01-M1001R (W)",desc:'10.1" IPS / Android 6.0.1 / 4-Core / 1G+8G / White',cat:"tablet",size:null,n:5,secs:[["Features",["Android 6.0.1 Operating System","A7 Quad-Core Processor, 1.2 GHz","25.6 cm (10.1-inch) LCD IPS 1280 x 800 Touch Screen","1 GB DDR III RAM","8 GB Internal Memory","0.3 MP Front Camera","microSD Card Slot","Micro USB Port","Internet via Wi-Fi: 802.11 b/g/n","Earphone Jack","Built-in Microphone","Built-in Speaker","3-Axis G-sensor"]],["Specifications",[["Processor","A7 Quad-Core, 1.2 GHz"],["Operating System","Android 6.0.1"],["Display Size","25.6 cm (10.1 inch), 16:9"],["Display Type","Capacitive IPS"],["Display Resolution","1280 x 800"],["RAM","1 GB DDR III"],["Internal Memory","8 GB*"],["External Expansion","microSD Card, USB-Disk"],["Camera","Front 0.3 Megapixel"],["Connectivity","WLAN IEEE 802.11 b/g/n"],["G-Sensor","Yes (3 axis)"],["Power Source","3.7 V 4000 mAh Li-Polymer Battery"],["Adaptor","100-240 V input, 5.0 V / 2.0 A output"],["Built-in microphone","Yes"],["Built-in speaker","Yes"],["Connector","Micro-USB, 3.5 mm stereo earphone jack"],["Dimension","Approx. 241.5 x 170.0 x 10.0 mm"],["Weight","Approx. 485 g"],"* Available storage is less due to system software."]],["Accessories",["USB Cable \u2022 OTG Cable","Power Adaptor \u2022 User\u2019s Manual"]]],g:["m",0,1,2,3,4]},{id:133,name:"TP-Y01-M1001R (K)",desc:'10.1" IPS / Android 6.0.1 / 4-Core / 1G+8G / Black',cat:"tablet",size:null,n:5,secs:[["Features",["Android 6.0.1 Operating System","A7 Quad-Core Processor, 1.2 GHz","25.6 cm (10.1-inch) LCD IPS 1280 x 800 Touch Screen","1 GB DDR III RAM","8 GB Internal Memory","0.3 MP Front Camera","microSD Card Slot","Micro USB Port","Internet via Wi-Fi: 802.11 b/g/n","Earphone Jack","Built-in Microphone","Built-in Speaker","3-Axis G-sensor"]],["Specifications",[["Processor","A7 Quad-Core, 1.2 GHz"],["Operating System","Android 6.0.1"],["Display Size","25.6 cm (10.1 inch), 16:9"],["Display Type","Capacitive IPS"],["Display Resolution","1280 x 800"],["RAM","1 GB DDR III"],["Internal Memory","8 GB*"],["External Expansion","microSD Card, USB-Disk"],["Camera","Front 0.3 Megapixel"],["Connectivity","WLAN IEEE 802.11 b/g/n"],["G-Sensor","Yes (3 axis)"],["Power Source","3.7 V 4000 mAh Li-Polymer Battery"],["Adaptor","100-240 V input, 5.0 V / 2.0 A output"],["Built-in microphone","Yes"],["Built-in speaker","Yes"],["Connector","Micro-USB, 3.5 mm stereo earphone jack"],["Dimension","Approx. 241.5 x 170.0 x 10.0 mm"],["Weight","Approx. 485 g"],"* Available storage is less due to system software."]],["Accessories",["USB Cable \u2022 OTG Cable","Power Adaptor \u2022 User\u2019s Manual"]]],g:["m",0,1,2,3,4]},{id:89,name:"SW-G02-GR1",desc:'1.28" IPS Smart Watch',cat:"watch",size:null,n:6,secs:[["Features",["COLOR IPS","Pedometer","Heart rate monitoring","Blood pressure monitoring","Calorie consumption","Sleep monitoring","Call notification","Message notification"]],["Specifications",[["Display","1.28\u201C (3.25cm) TFT (240 x 240)"],["CPU","Hs6621"],["Heart rate chip","SC7R30"],["Waterproof","IP67"],["G-Sensor","3-Axis"],["Battery","3.7V / 200 mAh Li-Polymer Battery"],["Charging","Magnetic charging"],["Free APP","Wearfit Pro"],["Material","Zinc alloy body + PC bottom shell case, 316Stainless steel Strap"],["Dimension","Case: approx. 51.5 x 48.7 x 10.8 mm, Strap: approx. 260 x 20 x 3.7 mm"],["Weight","Approx. 107 g"]]],["Accessories",["USB Magnetic charging, Bracelet disassembler"]]]},{id:91,name:"SW-M01-S8T",desc:'1.05" IPS Smart Watch',cat:"watch",size:null,n:6,secs:[["Features",["Body temperature","COLOR Display","Pedometer","Heart rate monitoring","Blood pressure monitoring","Blood oxygen monitoring","Calorie consumption","Sleep monitoring","Call notification","Message notification","Weather"]],["Specifications",[["Display","1.05\u201C (2.67cm) IPS (240 x 240)"],["CPU","RTL8762C"],["Heart rate chip","V31"],["Waterproof","IP67"],["G-Sensor","3-Axis"],["Battery","3.7V / 180 mAh Li-Polymer Battery"],["Charging","Magnetic charging"],["Free APP","GloryFit"],["Material","Aluminum alloy Front case, ABS+PC Back case, Liquid silicone Strap"],["Dimension","Case: approx. \xF846.2 mm x 11.58 mm, Strap: approx. 265.6 x 22 x 2.64 mm"],["Weight","Approx. 50 g"]]],["Accessories",["USB Magnetic charging"]]]},{id:92,name:"SW-M01-S11",desc:'1.28" IPS Smart Watch',cat:"watch",size:null,n:6,secs:[["Features",["COLOR IPS","Pedometer","Heart rate monitoring","Blood pressure monitoring","Calorie consumption","Sleep monitoring","Call notification","Message notification"]],["Specifications",[["Display","1.28\u201C (3.25cm) IPS (240 x 240)"],["CPU","RTL8762C"],["Heart rate chip","VC31"],["Waterproof","IP67"],["G-Sensor","STK8321"],["Battery","3.7V / 200 mAh Li-Polymer Battery"],["Charging","Magnetic charging"],["Free APP","GloryFit"],["Material","Zinc-alloy Front case, ABS+PC Back case, Liquid silicone Strap"],["Dimension","Case: approx. \xF846 mm x 12.9 mm, Strap: approx. 265 x 22 x 3.3 mm"],["Weight","Approx. 55 g"]]],["Accessories",["USB Magnetic charging"]]]},{id:93,name:"SW-M01-S22T",desc:'1.09" IPS Smart Watch',cat:"watch",size:null,n:6,secs:[["Features",["Body temperature","COLOR Display","Pedometer","Heart rate monitoring","Blood pressure monitoring","Blood oxygen monitoring","Calorie consumption","Sleep monitoring","Call notification","Message notification","Weather"]],["Specifications",[["Display","1.09\u201C (2.8cm) IPS (240 x 240)"],["CPU","RTL8762C"],["Heart rate chip","HRS3300 + Thermometer"],["Waterproof","IP67"],["G-Sensor","3-Axis"],["Battery","3.7V / 160 mAh Li-Polymer Battery"],["Charging","Magnetic charging"],["Free APP","Da Fit"],["Material","Zinc-alloy Front case, ABS+PC Back case, Liquid silicone Strap"],["Dimension","Case: approx. \xF841.6 mm x 11.7 mm, Strap: approx. 228.8 x 20 x 3.38 mm"],["Weight","Approx. 32 g"]]],["Accessories",["USB Magnetic charging"]]]},{id:95,name:"SW-M01-Y27",desc:'1.54" IPS Smart Watch',cat:"watch",size:null,n:5,secs:[["Features",["SOS","COLOR IPS","Pedometer","Heart rate monitoring","Blood pressure monitoring","Calorie consumption","Sleep monitoring","Call notification","GPS","Message notification","Body temperature"]],["Specifications",[["Display","1.54\u201C (3.95cm) IPS (240 x 240)"],["CPU","ASR3603S"],["Network","FDD (4G) / WCDMA (3G) / GSM (2G)"],["GPS","GPS: 5-50 M / Wi-Fi: 50-200 M / LBS: 200-1000 M"],["G-Sensor","3-Axis"],["Battery","3.7V / 800 mAh Li-Polymer Battery"],["Charging","Magnetic charging"],["Free APP","SeTracker"],["Material","ABS case, Silicone Strap"],["Dimension","Case: approx. 43 x 47 x 18.8 mm, Strap: approx. 249 x 20 x 3.0 mm"],["Weight","Approx. 58 g"]]],["Accessories",["USB Magnetic charging"]]]},{id:96,name:"SW-Y03-Y58",desc:'1.69" IPS Smart Watch',cat:"watch",size:null,n:3,secs:[["Features",["SOS","COLOR Display","Pedometer","Heart rate monitoring","Blood pressure monitoring","Blood oxygen monitoring","Calorie consumption","Sleep monitoring","Call notification","GPS","Message notification","Weather synchronization"]],["Specifications",[["Display","1.69\u201C (4.29cm) IPS (240 x 280)"],["CPU","IS2806"],["G-Sensor","3-Axis"],["Battery","3.7V / 200 mAh Li-Polymer Battery"],["Charging","Magnetic charging"],["Free APP","V Band"],["Material","Zinc alloy case, TPU Strap"],["Dimension","Case: approx. 44 x 38 x 10.4 mm, Strap: approx. 254 x 22 x 2.5 mm"],["Weight","Approx. 35 g"]]],["Accessories",["USB Magnetic charging"]]]},{id:87,name:"FT-G02-D18S",desc:'1.44" TFT Smart Watch',cat:"band",size:null,n:4,secs:[["Features",["Pedometer","Heart rate monitoring","Blood pressure monitoring","Blood oxygen monitoring","Calorie consumption","Sleep monitoring","Call notification","Message notification"]],["Specifications",[["Display","1.44\u201C (3.66cm) (128 x 128)"],["CPU","TLSR8232"],["G-Sensor","3-Axis"],["Battery","3.7V / 90 mAh Li-Polymer Battery"],["Charging","USB Port"],["Free APP","FitPro"],["Material","ABS Case, TPU Strap"],["Dimension","Case: approx. \xF847 mm x 12.75 mm, Strap: approx. 252.5 x 22 x 2 mm"],["Weight","Approx. 29 g"]]]]},{id:88,name:"FT-G02-GM9",desc:'0.96" TFT Fitness Tracker',cat:"band",size:null,n:4,secs:[["Features",["Body temperature","Pedometer","Heart rate monitoring","Blood pressure monitoring","Blood oxygen monitoring","Calorie consumption","Sleep monitoring","Call notification","Message notification"]],["Specifications",[["Single Touch Display","0.96\u201C (2.4cm) TFT (80 x 160)"],["CPU","DIALOG 14585"],["Heart rate chip","HRS3300"],["Waterproof","IP67"],["G-Sensor","3-Axis"],["Battery","3.7V / 90 mAh Li-Polymer Battery"],["Charging","USB port charging directly"],["Free APP","JyouPro"],["Material","ABS case, TPU Strap"],["Dimension","Case: approx. 41 x 20 x 12 mm, Strap: approx. 280 x 20 x 2 mm"],["Weight","Approx. 22 g"]]]]},{id:90,name:"FT-G02-GTS",desc:'1.14" TFT Fitness Tracker',cat:"band",size:null,n:4,secs:[["Features",["Body temperature","Pedometer","Heart rate monitoring","Blood pressure monitoring","Blood oxygen monitoring","Calorie consumption","Sleep monitoring","Call notification","Message notification","Weather"]],["Specifications",[["Single Touch Display","1.14\u201C (2.9cm) TFT (135 x 240)"],["CPU","Hs6620D"],["Heart rate chip","SC7R30"],["G-Sensor","3-Axis"],["Battery","3.7V / 105 mAh Li-Polymer Battery"],["Charging","USB port charging directly"],["Free APP","Wearfit 2.0"],["Material","Plastic + Stainless steel case, silicone Strap"],["Dimension","Case: approx. 41.7 x 22.7 x 12 mm, Strap: approx. 257 x 20 x 2.5 mm"],["Weight","Approx. 27 g"]]]]},{id:94,name:"FT-Y03-Y6",desc:'0.96" TFT Fitness Tracker',cat:"band",size:null,n:3,secs:[["Features",["Pedometer","Heart rate monitoring","Blood pressure monitoring","Blood oxygen monitoring","Calorie consumption","Sleep monitoring","Call notification","Message notification","Weather synchronization"]],["Specifications",[["Single touch Display","0.96\u201C (2.4cm) (80 x 160)"],["CPU","HS6620D"],["G-Sensor","3-Axis"],["Battery","3.7V / 90 mAh Li-ion Battery"],["Charging","Clip charging"],["Free APP","Fitpro"],["Material","Plastic case, TPU Strap"],["Dimension","Case: approx. 46.5x 18 x 11.5 mm, Strap: approx. 255 x 15 x 2 mm"],["Weight","Approx. 15 g"]]],["Accessories",["USB charging station"]]]},{id:131,name:"FT-G02-M4",desc:'0.96" TFT Fitness Tracker',cat:"band",size:null,n:3,secs:[["Features",["Pedometer","Heart rate monitoring","Blood pressure monitoring","Blood oxygen monitoring","Calorie consumption","Sleep monitoring","Call notification","Message notification","Weather synchronization"]],["Specifications",[["Single touch Display","0.96\u201C (2.4cm) (80 x 160)"],["CPU","Hs6620D"],["Waterproof","IP67"],["G-Sensor","3-Axis"],["Battery","3.7V / 90 mAh Li-ion Battery"],["Charging","Clip charging"],["Free APP","Wearfit"],["Material","ABS+ PC, TPU Strap"],["Dimension","Case: approx. 46.8 x 18 x 12 mm, Strap: approx. 245 x 15 x 2.5 mm"],["Weight","Approx. 20 g"]]],["Accessories",["USB charging station"]]]},{id:84,name:"SP-E01-BT-DF6",desc:"LED Light Bluetooth Speaker",cat:"speaker",size:null,n:3,secs:[["Features",["Loudspeaker: 5 Watts","Stereo sound (TWS)","Bluetooth V5.0","Bluetooth distance up to 10 meters","LED light with flame effect","IP65 waterproof","Integrated: 3.7V / 1500 mAh battery","Charging time: approx. 4-5 hours","Music playback time: about 4-5 hours","Up to 13-15 hours of LED light without music"]],["Specifications",[["Output","5 W"],["Frequency Range","20-20 K"],["Signal to Noise Ratio","> 75 dB"],["Power Supply","Built-in 1,500 mAh Li-ion battery"],["Bluetooth","5.0 (Supports Stereo Bluetooth Function with 2 x BT-DF6)"],["Connection","Micro-USB"],["Dimension","\u03C6 100 x 165 mm"],["Weight","Approx. 300 g"]]],["Accessories",["USB Cable, User\u2019s Manual"]]]},{id:102,name:"SB-E02-1830",desc:"Bluetooth Soundbar + HDMI (ARC)",cat:"speaker",size:null,n:6,secs:[["Features",["2.0 Channel soundbar","Output power: Max. 40 Watt PMPO (Full range speaker + bass extension)","Audio Input: HD-Input (ARC) / AUX-in / USB / BT / Optical input","LED indicator light","Remote control"]],["Specification",[["Power supply","DC 19V / 1.5A"],["Frequency response","60 Hz - 16 kHz"],["Signal-to-noise ratio","\u2265 80 dB"],["Dimensions","80.0 x 6.0 x 6.0 cm"],["Weight","Approx. 1.1 kg"],["Material","PVC"],["Color","Black"]]],["Accessories",["AUX-in Cable","AC Adaptor","Remote Control"]]]},{id:103,name:"SB-G01-SB201L",desc:"40W Bluetooth Soundbar + HDMI (ARC)",cat:"speaker",size:null,n:6,secs:[["Features",["Audio Input: AUX IN / USB / HDMI ARC","Output: 4 x 10 Watt (40W)","Speaker Units: 4 X 2.0\u201D Full Range","2.0-Channel speaker with metal grill","LED Digital Display","Remote Control"]],["Specifications",[["Output Power","4 x 10 Watt (40W)"],["Signal to Noise Ratio","\u2265 78dB"],["THD","\u2264 10%"],["Frequency Response","90 Hz - 15 kHz"],["USB Port","Yes (Up to 128 GB)"],["Power Supply","DC 18 V / 1.3 A"],["Dimension","75.0 x 5.8 x 6.0 cm"],["Weight","Approx. 1.35 kg"]]],["Accessories",["3.5 mm AUX Cable","3.5 mm Stereo to RCA Audio Cable","AC Adaptor","Remote Control","User\u2019s Manual"]]]},{id:104,name:"SB-G01-SB202C",desc:"Bluetooth Soundbar w/ Wireless Subwoofer",cat:"speaker",size:null,n:6,secs:[["Features",["2.1-channel soundbar + wireless subwoofer","Output power: 4 x 10 watts (40W)","Audio input: AUX / USB / Optical input",'Loudspeakers: 4 X 2" full range + 5" Subwoofer',"Connection to the subwoofer: Wireless","LED display: Red 4-digit display","Remote control"]],["Specifications",[["Output Power","40 W"],["Signal to Noise Ratio","\u2265 78 dB"],["THD","< 13%"],["Frequency Response","70 Hz - 15 kHz"],["USB Port","Yes (Up to 128 GB)"],["Power Supply","DC 12 V / 1 A"],["Soundbar Dimension","75.0 x 6.1 x 6.0 cm"],["Soundbar Weight","Approx. 1.34 kg"],["Subwoofer Dimension","20.0 x 20.0 x 25.0 cm"],["Subwoofer Weight","Approx. 2.04 kg"]]],["Accessories",["RCA Cable","Line-in Cable","2 x AC Adaptor","Remote Control + Battery","User\u2019s Manual"]]]},{id:132,name:"SP-G03-A20",desc:"Bluetooth Speaker",cat:"speaker",size:null,n:3,secs:[["Specifications",[["Housing","Aluminum"],["Memory Card Slot","For microSD card up to 32 GB"],["Output","Max. 3 Watt (4 \u03A9)"],["Frequency Range","150 - 18,000 Hz"],["Signal to Noise Ratio","\u2265 78 dB"],["Power Supply","Built-in 300 mAh Li-ion battery"],["Bluetooth","5.0 (Supports Stereo Bluetooth Function with 2 x Speaker)"],["Connection","Micro-USB, AUX-IN (3.5 mm)"],["Dimension","68 x 68 x 54.2 mm (L x W x H)"],["Weight","Approx. 200 g"]]],["Accessories",["USB Cable, AUX-IN Cable, Wrist Strap, User\u2019s Manual"]]]},{id:83,name:"HA-K03-FP119",desc:"Stand Mixer, Double Blade",cat:"home",size:null,n:5,secs:[["Features",["All-in-one","Chop, mix, puree","Make breadcrumbs, ice crush, smoothie yourself","One-touch operation","Double blades"]],["Features",["300 watts of power","One-Touch operation for precise control","Stainless steel double blades","Splash guard","Non-slip base","Easy cleaning","Dimensions: 11.7 x 11.7 x 25.3 cm","Weight: Approx. 1.06 kg"]],["Accessories",["700 ml plastic container, stainless steel blade set"]]]},{id:85,name:"HA-F01-R210",desc:"Robot Vacuum Cleaner",cat:"home",size:null,n:6,secs:[["Specifications",["Obstacle detection through anti-collision sensors","Safety technology through anti-fall sensors","Independent charging function","Operating time up to 120 minutes","2000 Pa output","Sweeping function with a main brush + 2 three-armed side brushes","Random cleaning mode with an irregular path","Large 600 ml dust container","Infrared sensors: Anti-collision / Anti-fall","Automatic climbing up to 15 mm","2500 mAh lithium battery with floor charging station - Automatic return","Suitable for smooth floors and carpets","Very quiet: Noise less than 65dB","Flat and slim with the dimensions \xF8 33 cm x 7.6 cm (including wheels)"]],["Accessories",["Charging Station + AC Adaptor","Remote Control","1 Set x Side Brushes","1 x HEPA Filter","Cleaning Brush"]]]},{id:86,name:"HA-F01-R330",desc:"Smart Robot Vacuum Cleaner + Mopping",cat:"home",size:null,n:6,secs:[["Specifications",["In just a few steps, the vacuum robot turns into a mopping robot that independently wipes and mops the floor throughout the room with water and a microfiber cloth.","Level safety technology","Obstacle detection","Gyro navigation measures the rotary movements from the charging station","Operating time up to 120 minutes","2000 Pa output","Sweeping function with a main brush + 2 three-armed side brushes","4 cleaning modes: Zigzag (driving in straight paths), Spot (spots), Corners, One-room mode","WLAN mode + Smart Control app with free Tuya Smart app","Intelligent navigation in space thanks to modern gyroscope technology","Large 600 ml dust container / 350 ml water tank","Sensors: Anti-fall / Gyroscope / Anti-collision (2 mechanical + 9 infrared) / Distance sensor / Dirt container sensor / Sensor for virtual wall / 4 sets of infrared sensors","HEPA filter technology","Automatic climbing up to 15 mm","2500 mAh lithium battery with floor charging station - Automatic return","Suitable for smooth floors and carpets","Very quiet: Noise less than 65 dB","Flat and slim with the dimensions \xF8 33 cm x 7.6 cm (including wheels)"]],["Accessories",["350ml Water Tank","2 x Mopping Pad","Charging Station + AC Adaptor","Remote Control","2 Set x Side Brushes","2 x HEPA Filter","Cleaning Brush"]]]},{id:97,name:"HA-B01-BKJ-5",desc:"Air Purifiers (CADR 40 m3/h, 17W)",cat:"home",size:null,n:4,secs:[["Features & specification",["Filter types: Prefilter, HEPA filter, activated carbon filter","HEPA filter type: H14 (99.9% filtration of viruses, pollen & all microorganisms)","Ionization function","Aroma therapy function","Touch control panel","3 fan speeds","Filter change display","CADR: 40 m3/h","Power: 17 Watt","Noise level: \u2264 55 dB","Electric voltage: 220 V - 240 V","Dimensions: Approx. \xF8 170 mm x 230 mm"]],["The air is cleaned in four steps:",["A pre-filter binds and removes large particles and dirt. The active charcoal filter absorbs odors and volatile organic compounds.","The ionization system electrically charges harmful particles. As a result, they combine, become heavier and can be absorbed more quickly.","Viruses, bacteria, pollen, dust particles, mold spores, smoke particles and animal hair, all of these air pollutants can cause breathing difficulties and other upsets, especially in children and the elderly."]]]},{id:98,name:"HA-B01-BKJ-15A",desc:"Air Purifiers (CADR 140 m3/h, 25W)",cat:"home",size:null,n:5,secs:[["Features & specification",["Filter types: Prefilter, HEPA filter, activated carbon filter","HEPA filter type: H14 (99.9% filtration of viruses, pollen & all microorganisms)","Ionization function","Touch control panel","3 fan speeds","Filter change display","CADR: 140 m3/h","Power: 25 Watt","Noise level: \u2264 60 dB","Electric voltage: 220 V - 240 V","Dimensions: Approx. \xF8 213 mm x 282 mm"]],["The air is cleaned in four steps:",["A pre-filter binds and removes large particles and dirt. The active charcoal filter absorbs odors and volatile organic compounds.","The ionization system electrically charges harmful particles. As a result, they combine, become heavier and can be absorbed more quickly.","Viruses, bacteria, pollen, dust particles, mold spores, smoke particles and animal hair, all of these air pollutants can cause breathing difficulties and other upsets, especially in children and the elderly."]]]},{id:99,name:"HA-H01-JAH6310",desc:"7L Stainless Automatic Sensor Trash Bin",cat:"home",size:null,n:3,secs:[["Features & specification",["Sensor-controlled lid opening without contact","Kick-to-open function","Plastic inner bucket with a capacity of 7 liters","Stainless steel case","Practical and hygienic waste disposal","Automatic closing after 5 seconds","Power switch on the back of the lid","Induction zone and screen","Battery compartment","Non-slip design in the base","Dimensions: Approx. 250 (L) x 250 (W) x 328 (H) mm","Weight: Approx. 2.15 Kg"]]]},{id:100,name:"HA-H01-JAH6311",desc:"20L Stainless Automatic Sensor Trash Bin",cat:"home",size:null,n:6,secs:[["Features & specification",["Sensor-controlled lid opening without contact","Kick-to-open function","Plastic trash bag holder","Capacity of 20 liters","Stainless steel case","Practical and hygienic waste disposal","Automatic closing after 5 seconds","Power switch on the back of the lid","Induction zone and screen","Battery compartment","Non-slip design in the base","Dimensions: Approx. 250 (L) x 250 (W) x 428 (H) mm","Weight: Approx. 2.54 Kg"]]]},{id:101,name:"HA-H01-JAH6313",desc:"25L Stainless Automatic Sensor Trash Bin",cat:"home",size:null,n:6,secs:[["Features & specification",["Sensor-controlled lid opening without contact","Kick-to-open function","Plastic trash bag holder","Capacity of 25 liters","Stainless steel case","Practical and hygienic waste disposal","Automatic closing after 5 seconds","Power switch on the back of the lid","Induction zone and screen","Battery compartment","Non-slip design in the base","Dimensions: Approx. 250 (L) x 250 (W) x 498 (H) mm","Weight: Approx. 2.6 Kg"]]]}];var Be=i=>document.querySelector(i),qn=i=>[...document.querySelectorAll(i)],oi=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Ke=(i,e={},...t)=>{let n=document.createElement(i);for(let[s,r]of Object.entries(e))s in n&&s!=="list"?n[s]=r:n.setAttribute(s,r);return n.append(...t),n},df=!!window.__IMG,Sa=(i,e)=>window.__IMG?.[`${i}-${e}`]||`img/${i}-${e}.webp`,ff=(i,e)=>df?Sa(i,e):`img/hd/${i}-${e}.webp`,zl=i=>i.g||[...Array(i.n).keys()],Iu=(i,e,t)=>({...df?{}:{srcset:`${Sa(i,e)} 620w, ${ff(i,e)} 1240w`,sizes:t},src:Sa(i,e),alt:"",loading:"lazy",width:620,height:620}),rr=matchMedia("(prefers-reduced-motion: reduce)").matches,K_={tv:["vidaa","android","led"],wear:["watch","band"]},pf=(i,e)=>e==="all"||i.cat===e||K_[e]?.includes(i.cat),ps=i=>qi.filter(e=>pf(e,i)).length,rf={"hero.browse":ps("all"),"sizes.p":ps("tv"),"sizes.a":ps("tv"),"range.0.a":ps("tablet"),"range.1.a":ps("wear"),"range.2.a":ps("speaker"),"range.3.a":ps("home")},Yi="en",Nt=(i,e={})=>{let t=nr[Yi][i]??nr.en[i]??i;i in rf&&(t=t.replace("{n}",rf[i]));for(let[n,s]of Object.entries(e))t=t.replace(`{${n}}`,s);return t};qn("[data-steps]").forEach(i=>{let e=i.dataset.steps;for(let t=0;t<+i.dataset.n;t++)i.append(Ke("li",{},Ke("button",{type:"button"},Ke("i",{"aria-hidden":"true"}),Ke("span",{"data-t":`${e}.${t}.h`})),Ke("div",{},Ke("p",{"data-t":`${e}.${t}.p`}))))});["tablet","wear","speaker","home"].forEach((i,e)=>Be("#rangeStack").append(Ke("div",{},Ke("h2",{"data-t":`range.${e}.h`}),Ke("p",{"data-t":`range.${e}.p`}),Ke("a",{className:"link",href:"#catalogue","data-cat":i,"data-t":`range.${e}.a`}))));function mf(i){Yi=i,document.documentElement.lang=i==="zh"?"zh-Hant":i,document.title=Nt("title"),Be("meta[name=description]").content=Nt("desc"),qn("[data-t]").forEach(e=>{e.textContent=Nt(e.dataset.t)}),qn("[data-ph]").forEach(e=>{e.placeholder=Nt(e.dataset.ph)}),qn("[data-lang]").forEach(e=>e.setAttribute("aria-pressed",e.dataset.lang===i)),Be("#shX").setAttribute("aria-label",Nt("close")),Be("#status").textContent="",Lu(),gs(),Nu(),Du=0,Sf(),Wl()}qn("[data-lang]").forEach(i=>i.onclick=()=>{try{localStorage.jaynicsLang=i.dataset.lang}catch{}mf(i.dataset.lang)});var Q_=["all","tv","vidaa","android","led","tablet","watch","band","speaker","home"],ms=new Set,xa="all",kl="",Ma=!1,va=i=>i.cat==="led"||i.size?i.name:`${i.desc}`,gf=i=>i.size?i.desc:i.name;function Lu(){Be("#chips").replaceChildren(...[...Q_,...xa==="wear"?["wear"]:[]].map(i=>{let e=Ke("button",{type:"button",textContent:Nt("cat."+i),"aria-pressed":i===xa});return e.onclick=()=>{xa=i,Ma=!1,Lu(),gs()},e}))}function j_(){let i=kl.toLowerCase().replace(/["”″]|inch|zoll|吋/g,"").trim().split(/\s+/).filter(Boolean);return qi.filter(e=>{if(!pf(e,xa))return!1;let t=`${e.name} ${e.desc} ${Nt("cat."+e.cat)} ${nr.en["cat."+e.cat]}`.toLowerCase();return i.every(n=>/^\d+([.,]\d+)?$/.test(n)&&e.size?String(e.size).startsWith(n.replace(",","."))||n.length>2&&t.includes(n):t.includes(n))})}function xf(i,e="add"){let t=Ke("button",{type:"button",className:e}),n=()=>{let s=ms.has(i.id);t.textContent=Nt(s?"cat.added":"cat.add"),t.setAttribute("aria-pressed",s)};return n(),t.setAttribute("aria-describedby","p"+i.id),t.onclick=()=>{ms.has(i.id)?ms.delete(i.id):ms.add(i.id),n(),Nu()},t}function gs(){let i=j_(),e=Ma||i.length<=24?i:i.slice(0,20);Be("#grid").replaceChildren(...e.map(t=>{let n=Ke("button",{type:"button",className:"tile"},Ke("span",{className:t.g?"lit":"lit sign"},Ke("img",Iu(t.id,zl(t)[0],"(max-width:560px) 46vw, (max-width:1080px) 31vw, 340px"))),Ke("strong",{textContent:va(t),id:"p"+t.id}));return n.onclick=()=>Fu(t),Ke("li",{},n,Ke("p",{textContent:gf(t)}),xf(t))})),Be("#count").textContent=i.length===1?Nt("cat.count1"):Nt("cat.count",{n:i.length}),Be("#none").hidden=i.length>0,Be("#none span").textContent=Nt("cat.none",{q:kl}),Be("#more").hidden=e.length===i.length,Be("#more").textContent=Nt("cat.more",{n:i.length})}Be("#q").oninput=i=>{kl=i.target.value,Ma=!1,gs()};Be("#more").onclick=()=>{Ma=!0,gs()};document.addEventListener("click",i=>{let e=i.target.closest("[data-cat]");e&&(xa=e.dataset.cat,kl=Be("#q").value="",Ma=!1,Lu(),gs())});var ir=Be("#sheet");function Fu(i){Be("#shName").textContent=va(i),Be("#shDesc").textContent=gf(i);let e=zl(i),t=s=>{Be("#shImg").src=ff(i.id,e[s]),Be("#shImg").alt=va(i),Be(".shot").classList.toggle("sign",e[s]!=="m"),[...Be("#shThumbs").children].forEach((r,a)=>r.setAttribute("aria-pressed",s===a))};Be("#shThumbs").replaceChildren(...e.length>1?e.map((s,r)=>{let a=Ke("button",{type:"button","aria-label":`${r+1} / ${e.length}`},Ke("img",{src:Sa(i.id,s),alt:""}));return a.onclick=()=>t(r),a}):[]),t(0);let n=xf(i,"btn");n.id="shAdd",Be("#shAdd").replaceWith(n),n.addEventListener("click",gs),Be("#shSpecs").replaceChildren(...i.secs.flatMap(([s,r])=>{let a=r.filter(Array.isArray),o=r.filter(c=>!Array.isArray(c)),l=[Ke("h4",{textContent:wu(s,Yi)})];return o.length&&l.push(Ke("ul",{},...o.map(c=>Ke("li",{textContent:c})))),a.length&&l.push(Ke("table",{},Ke("tbody",{},...a.map(([c,u])=>Ke("tr",{},Ke("th",{scope:"row",textContent:wu(c,Yi)}),Ke("td",{textContent:u})))))),l})),ir.showModal(),ir.firstElementChild.scrollTop=0,Be("#shName").focus()}Be("#shX").onclick=()=>ir.close();ir.onclick=i=>{i.target===ir&&ir.close()};var ba=Be("#form");function Nu(){let i=qi.filter(e=>ms.has(e.id));Be("#noitems").hidden=i.length>0,Be("#qcount").hidden=!i.length,Be("#qcount").textContent=i.length,Be("#items").replaceChildren(...i.map(e=>{let t=Ke("button",{type:"button","aria-label":Nt("q.remove",{x:va(e)})},va(e),Ke("span",{"aria-hidden":"true",textContent:"\xD7"}));return t.onclick=()=>{ms.delete(e.id),Nu(),gs()},Ke("li",{},t)}))}function _f(){let i=new FormData(ba),e=s=>(i.get(s)||"").trim(),t=qi.filter(s=>ms.has(s.id)),n=[];return n.push("Hello Jaynics team,","","I would like a quote.","",`Name: ${e("name")}`),e("company")&&n.push(`Brand or company: ${e("company")}`),n.push(`Email: ${e("email")}`),e("country")&&n.push(`Country: ${e("country")}`),e("qty")&&n.push(`Quantity: ${e("qty")}`),t.length&&n.push("","Products:",...t.map(s=>`- ${s.name}${s.size?"":` (${s.desc})`}`)),i.getAll("c").length&&n.push("",`With our brand on: ${i.getAll("c").join(", ")}`),e("msg")&&n.push("",e("msg")),{subject:`Quote request${e("company")?" from "+e("company"):""}`,body:n.join(`
`)}}function yf(){let i=null;for(let e of["name","email"]){let t=ba.elements[e],n=!t.value.trim()||!t.checkValidity();t.setAttribute("aria-invalid",n),n&&!i&&(i=t)}return i&&(Be("#status").textContent=Nt("q.err"),i.focus()),!i}ba.onsubmit=i=>{if(i.preventDefault(),!yf())return;let e=_f();location.href=`mailto:sales@jaynics.com?subject=${encodeURIComponent(e.subject)}&body=${encodeURIComponent(e.body)}`,Be("#status").textContent=Nt("q.sent")};Be("#copy").onclick=async()=>{if(!yf())return;let i=_f(),e=`${i.subject}

${i.body}`;try{await navigator.clipboard.writeText(e),Be("#status").textContent=Nt("q.copied")}catch{let t=Ke("textarea",{value:e});document.body.append(t),t.select();let n=document.execCommand("copy");t.remove(),Be("#status").textContent=Nt(n?"q.copied":"q.nocopy")}};ba.addEventListener("input",i=>{i.target.getAttribute("aria-invalid")==="true"&&i.target.checkValidity()&&(i.target.removeAttribute("aria-invalid"),Be("#status").textContent="")});{let i=["cat.led","cat.android","cat.vidaa","cat.tablet","logo","cat.watch","cat.band","cat.speaker","proc.1.h","logo"],e=()=>Ke("div",{},...[...i,...i].map(t=>t==="logo"?Be(".logo svg").cloneNode(!0):Ke("span",{"data-t":t})));Be("#tick").append(e(),e())}var Hl=[["tv",108],["tablet",133],["wear",93],["speaker",104],["home",98]],li=Be("#slides"),ga=Be("#tabs"),Pu=Be("#hold"),_a=Hl.length,ey=([i,e],t)=>{let n=qi.find(a=>a.id===e),s=Ke("button",{type:"button",className:"btn","data-t":"cat.open"}),r=t===_a;return s.onclick=()=>Fu(n),Ke("li",{className:"s-"+i,...r?{"aria-hidden":"true",inert:!0}:{}},Ke("div",{className:"say"},Ke("h2",{"data-t":"show."+t%_a}),Ke("div",{className:"row"},s,Ke("a",{className:"btn ghost",href:"#catalogue","data-cat":i,"data-t":i==="tv"?"sizes.a":`range.${t%_a-1}.a`}))),Ke("div",{className:"pic"},Ke("img",Iu(e,zl(n)[0],"(max-width:900px) 80vw, 52vw"))))};li.append(...[...Hl,Hl[0]].map(ey));ga.append(...Hl.map(([i],e)=>{let t=Ke("button",{type:"button"},Ke("span",{"data-t":"cat."+i}),Ke("i"));return t.onclick=()=>{Ci.k=0,Ci.go(e)},t}));var af=()=>li.children[1].offsetLeft-li.children[0].offsetLeft||1,Ci={k:0,at:0,paused:rr,over:!1,seen:!1,quiet:0,go(i){li.scrollTo({left:i*af(),behavior:rr?"auto":"smooth"})},step(i){if(!this.seen)return;let e=li.scrollLeft/af();this.quiet=Math.abs(e-this.last)<.001?this.quiet+i:0,this.last=e,this.quiet>.12&&e>_a-.02&&(li.style.scrollSnapType="none",li.scrollLeft=0,li.style.scrollSnapType="",this.last=0);let t=Math.round(e)%_a;if(t!==this.at){this.at=t,this.k=0;let n=ga.children[t];ga.scrollTo({left:n.offsetLeft-(ga.clientWidth-n.offsetWidth)/2,behavior:"smooth"})}[...ga.children].forEach((n,s)=>{n.toggleAttribute("aria-current",s===t),n.lastChild.style.transform=`scaleX(${s===t?this.paused?1:this.k:0})`}),[...li.children].forEach((n,s)=>n.style.setProperty("--p",oi(s-e,-1,1).toFixed(3))),!this.paused&&!this.over&&this.quiet>.1&&(this.k+=i/5.2)>=1&&(this.k=0,this.go(this.at+1))}},Sf=()=>{Pu.setAttribute("aria-label",Nt(Ci.paused?"show.play":"show.pause")),Pu.classList.toggle("off",Ci.paused),Be("#show").setAttribute("aria-label",Nt("show.label"))};Pu.onclick=()=>{Ci.paused=!Ci.paused,Sf()};for(let[i,e]of[["pointerenter",!0],["pointerleave",!1],["focusin",!0],["focusout",!1]])li.addEventListener(i,t=>{t.pointerType!=="touch"&&(Ci.over=e)});new IntersectionObserver(([i])=>{Ci.seen=i.isIntersecting},{rootMargin:"80px"}).observe(Be("#show"));var xs=Be("#drift"),vf=3,Mf=[...xs.children].map((i,e)=>{let t=[[108,92,100,110,103,88,86,73,83],[90,104,97,111,84,81,94,85,101]][e];for(let n=0;n<vf;n++)i.append(...t.map(s=>{let r=qi.find(o=>o.id===s),a=Ke("button",{type:"button","aria-label":r.name,tabIndex:n?-1:0},Ke("img",Iu(s,zl(r)[0],"(max-width:800px) 160px, 300px")));return a.onclick=()=>Fu(r),Ke("li",n?{"aria-hidden":"true"}:{},a)}));return{ul:i,x:0}});rr&&(xs.style.overflowX="auto");var Aa=!1,of=scrollY,Cu=0;xs.addEventListener("pointerover",i=>{i.pointerType==="mouse"&&(Aa=!!i.target.closest("button"))});xs.addEventListener("pointerleave",()=>{Aa=!1});xs.addEventListener("focusin",i=>{if(!i.target.matches(":focus-visible"))return;Aa=!0;let e=Mf.find(t=>t.ul.contains(i.target));e&&(e.x=i.target.parentNode.offsetLeft-innerWidth*.2)});xs.addEventListener("focusout",()=>{Aa=!1});function ty(i){let e=scrollY-of;if(of=scrollY,rr)return;let t=xs.getBoundingClientRect();t.bottom<-100||t.top>innerHeight+100||(Cu+=(oi(e,-60,60)*14-Cu)*(1-Math.exp(-i*6)),Mf.forEach((n,s)=>{let r=n.ul.scrollWidth/vf;n.x+=(s?-1:1)*((Aa?0:42)+Math.abs(Cu))*i,n.x=(n.x%r+r)%r,n.ul.style.transform=`translate3d(${(-n.x).toFixed(1)}px,0,0)`}))}var lf=0;(function i(e){requestAnimationFrame(i);let t=Math.min(((e||0)-lf)/1e3,.05);lf=e||0,t>0&&(ty(t),Ci.step(t))})();var bf=()=>{let i={hour:"2-digit",minute:"2-digit",hour12:!1},e=new Date;Be("#tYou").textContent=e.toLocaleTimeString("en-GB",i),Be("#tWe").textContent=e.toLocaleTimeString("en-GB",{...i,timeZone:"Asia/Taipei"})};bf();setInterval(bf,1e4);Be("#yr").textContent=new Date().getFullYear();var Gl=Be(".menu"),Uu=i=>{Be("#top").classList.toggle("open",i),Gl.setAttribute("aria-expanded",i),Gl.textContent=Nt(i?"close":"menu")};Gl.onclick=()=>Uu(Gl.getAttribute("aria-expanded")!=="true");Be("#nav").onclick=i=>{i.target.closest("a")&&Uu(!1)};addEventListener("keydown",i=>{i.key==="Escape"&&Uu(!1)});var ny=["hero","parts","sizes","range","process"].map(i=>Be("#"+i)),ya=[],Af=1;function iy(i){let e=i.querySelector(".copy"),t=e.querySelector(".steps"),n=e.offsetTop;if(t){let r=[...t.children],a=r.reduce((o,l)=>o+l.querySelector("button").offsetHeight,0)+Math.max(...r.map(o=>o.querySelector("p").scrollHeight));n-=Math.max(0,Math.max(a,parseFloat(getComputedStyle(t).minHeight)||0)-t.offsetHeight)}let s=e.offsetLeft+e.offsetWidth;return i.style.setProperty("--ct",n+"px"),i.style.setProperty("--cr",s+"px"),[n,s]}function Wl(){Af=innerHeight;let i=qn(".scene .pin").map(iy);Cn?.fit(i),ya=ny.map(e=>{let t=e.offsetTop;return[t,Math.max(t+1,t+e.offsetHeight-Be(".pin").offsetHeight)]})}function Tf(i){for(let e=0;e<ya.length;e++){let[t,n]=ya[e],s=ya[e+1]?.[0]??n+Af;if(i<t)return 0;if(i<=n)return 2*e+(i-t)/(n-t);if(i<s)return 2*e+1+(i-n)/(s-n)}return 10}var Ef=(i,e)=>{let[t,n]=ya[i];scrollTo({top:t+(n-t)*e})};qn("#parts .steps button").forEach((i,e)=>i.onclick=()=>Ef(1,.13+(e+.55)*.125));qn("#process .steps button").forEach((i,e)=>i.onclick=()=>Ef(4,(e+.5)/6));var sy=qn("#parts .steps li"),ry=qn("#process .steps li"),ay=[...Be("#rangeStack").children],cf={},Du=0,Ru=(i,e,t)=>{cf[i]!==t&&(cf[i]=t,e.forEach((n,s)=>{n.classList.toggle("on",s===t);let r=n.querySelector("button");r&&(s===t?r.setAttribute("aria-current","step"):r.removeAttribute("aria-current"))}))},oy={HD:"HD",FHD:"Full HD",UHD:"4K UHD"},ly=qn(".scene .pin");function cy(i,e){if(ly.forEach((t,n)=>t.style.setProperty("--out",oi(1-(i-2*n-1)/.13).toFixed(3))),Ru("parts",sy,i<2.13?-1:oi(Math.floor(e.seg),0,5)),Ru("range",ay,i<5.7?-1:oi(Math.floor(oi(i-6)*4+.02),0,3)),Ru("proc",ry,i<7.9?-1:oi(Math.floor(oi(i-8)*6+.02),0,5)),Be(".hint").classList.toggle("off",i>.3),i>3&&i<6){let t=fs.reduce((s,r)=>Math.abs(r-e.sz)<Math.abs(s-e.sz)?r:s),n=Be("#inch");if(n.style.setProperty("--k",oi((e.sz-18.5)/63.5).toFixed(3)),t!==Du){Du=t,n.textContent=(Yi==="de"?String(t).replace(".",","):t)+'"';let s=qi.filter(o=>o.size===t),r=[...new Set(s.map(o=>oy[o.name.match(/(UHD|FHD|HD)/)[1]]))].sort(),a=["led","android","vidaa"].filter(o=>s.some(l=>l.cat===o)).map(o=>uy(o));Be("#as").textContent=`${r.join(Yi==="zh"?"\u3001":", ")}. ${Nt("sizes.as")} ${a.join(Yi==="zh"?"\u3001":", ")}${Yi==="zh"?"\u3002":"."}`.replace(/\. (?=可選)/,"\uFF0C")}}}var uy=i=>Nt("cat."+i),Cn=null,wf=Be("#stage");try{if(location.search.includes("no3d"))throw 0;Cn=nf(wf,{reduced:rr})}catch{document.documentElement.classList.add("no3d");for(let[e,t]of[["hero","82-m"],["range","133-m"],["process","104-0"]])Be(`#${e} .pin`).append(Ke("span",{className:"lit still"},Ke("img",{src:Sa(...t.split("-")),alt:""})))}Be("#brand").oninput=i=>{let e=i.target.value.trim();Cn?.setBrand(e),ba.elements.company.value=e};Be("#brand").onkeydown=i=>{i.key==="Enter"&&i.target.blur()};var gn=null,uf=0,Vl=0,Bn={n:0,sum:0,before:0,settled:!1};function hy(i,e){if(Bn.settled||!e||i>.25||(++Bn.n>6&&(Bn.sum+=i),Bn.n<46))return;let t=Bn.sum/40;Bn.n=Bn.sum=0,Bn.before&&t>Bn.before*.88?(Cn.level--,Bn.settled=!0):t>.024&&Cn.level<2?(Bn.before=t,Cn.level++):Bn.settled=Cn.level>0}function Cf(i){requestAnimationFrame(Cf);let e=(i-uf)/1e3;uf=i;let t=Math.min(e,.05),n=Tf(scrollY);if(n>=9.98&&gn>9.95){gn=n;return}gn=gn===null||rr||Math.abs(n-gn)>1.6?n:gn+(n-gn)*(1-Math.exp(-t*7)),Math.abs(n-gn)<1e-4&&(gn=n),Vl=Math.abs(n-gn)>2e-4?0:Vl+e,Cn.motion(Vl<.15),hy(e,Vl===0),cy(gn,Cn.frame(gn,t)),wf.style.opacity=1-oi((gn-9.1)/.7)}addEventListener("resize",Wl);var sr="en";try{sr=localStorage.jaynicsLang||sr}catch{}var hf=new URLSearchParams(location.search).get("lang");nr[hf]?sr=hf:nr[sr]||(sr="en");mf(sr);if(Cn){let i=document.fonts,e=()=>Cn.setBrand(Be("#brand").value.trim(),!1);Promise.race([Promise.all([i.load('700 40px "Hanken Grotesk"')]),new Promise(t=>setTimeout(t,1500))]).then(()=>{e(),Wl(),setTimeout(()=>Cn.powerOn(),250),requestAnimationFrame(Cf)}),window.__jaynics={scene:Cn,timeline:Tf,set:t=>{gn=t}}}addEventListener("load",Wl);})();
