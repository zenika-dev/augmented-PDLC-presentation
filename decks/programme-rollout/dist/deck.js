(()=>{var gd=0,zu=1,md=2;var No=1,Ed=2,Ps=3,wr=0,Hn=1,sn=2,Bi=0,Us=1,qu=2,Wu=3,Yu=4,yd=5;var is=100,Id=101,Cd=102,xd=103,_d=104,bd=200,vd=201,Vd=202,Md=203,Ju=204,Xu=205,Sd=206,wd=207,Bd=208,Td=209,Rd=210,Dd=211,Ld=212,Qd=213,Nd=214,Fa=0,Pa=1,Ua=2,Bs=3,ka=4,Oa=5,Ga=6,Ha=7,Ku=0,Fd=1,Pd=2,Ti=0,Zu=1,$u=2,ju=3,eA=4,tA=5,nA=6,iA=7;var rA=300,rs=301,ks=302,xl=303,_l=304,za=1e3,Mi=1001,qa=1002,_n=1003,Ud=1004;var Fo=1005;var On=1006,bl=1007;var Ki=1008;var Qn=1009,sA=1010,oA=1011,Os=1012,vl=1013,Ii=1014,ni=1015,Ci=1016,Vl=1017,Ml=1018,ss=1020,aA=35902,lA=35899,cA=1021,uA=1022,xi=1023,Ji=1026,Zi=1027,AA=1028,Sl=1029,Br=1030,wl=1031;var Bl=1033,Po=33776,Uo=33777,ko=33778,Oo=33779,Tl=35840,Rl=35841,Dl=35842,Ll=35843,Ql=36196,Nl=37492,Fl=37496,Pl=37488,Ul=37489,Go=37490,kl=37491,Ol=37808,Gl=37809,Hl=37810,zl=37811,ql=37812,Wl=37813,Yl=37814,Jl=37815,Xl=37816,Kl=37817,Zl=37818,$l=37819,jl=37820,ec=37821,tc=36492,nc=36494,ic=36495,rc=36283,sc=36284,Ho=36285,oc=36286;var po=2300,Wa=2301,Qa=2302,Qu=2303,Nu=2400,Fu=2401,Pu=2402;var kd=3200;var hA=0,Od=1,$i="",Un="srgb",go="srgb-linear",mo="linear",Lt="srgb";var Na=7680;var Gd=519,Hd=512,zd=513,qd=514,dA=515,Wd=516,Yd=517,fA=518,pA=519,Jd=35044;var zo="300 es",si=2e3,Eo=2001;function Qm(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Nm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function yo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Xd(){let n=yo("canvas");return n.style.display="block",n}var Hh={},Ts=null;function gA(...n){let e="THREE."+n.shift();Ts?Ts("log",e,...n):console.log(e,...n)}function Kd(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function rt(...n){n=Kd(n);let e="THREE."+n.shift();if(Ts)Ts("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function lt(...n){n=Kd(n);let e="THREE."+n.shift();if(Ts)Ts("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Ao(...n){let e=n.join(" ");e in Hh||(Hh[e]=!0,rt(...n))}function Zd(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var $d={[Fa]:Fa,[Ua]:Ga,[ka]:ka,[Bs]:Oa,[Pa]:Pa,[Ga]:Ua,[Ha]:Ha,[Oa]:Bs},Si=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Au=Math.PI/180,Ya=180/Math.PI;function Gs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Bn[n&255]+Bn[n>>8&255]+Bn[n>>16&255]+Bn[n>>24&255]+"-"+Bn[e&255]+Bn[e>>8&255]+"-"+Bn[e>>16&15|64]+Bn[e>>24&255]+"-"+Bn[t&63|128]+Bn[t>>8&255]+"-"+Bn[t>>16&255]+Bn[t>>24&255]+Bn[i&255]+Bn[i>>8&255]+Bn[i>>16&255]+Bn[i>>24&255]).toLowerCase()}function Ct(n,e,t){return Math.max(e,Math.min(t,n))}function Fm(n,e){return(n%e+e)%e}function hu(n,e,t){return(1-t)*n+t*e}function jd(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function mA(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Pm(n,e){if(e.constructor===Float32Array)return n;let t=mA(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Um(n,e){if(e.constructor===Float32Array)return n;let t=mA(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var _A=class _A{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};_A.prototype.isVector2=!0;var pe=_A,Rn=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],d=i[r+3],g=s[o+0],A=s[o+1],f=s[o+2],E=s[o+3];if(d!==E||l!==g||c!==A||u!==f){let p=l*g+c*A+u*f+d*E;p<0&&(g=-g,A=-A,f=-f,E=-E,p=-p);let h=1-a;if(p<.9995){let I=Math.acos(p),C=Math.sin(I);h=Math.sin(h*I)/C,a=Math.sin(a*I)/C,l=l*h+g*a,c=c*h+A*a,u=u*h+f*a,d=d*h+E*a}else{l=l*h+g*a,c=c*h+A*a,u=u*h+f*a,d=d*h+E*a;let I=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=I,c*=I,u*=I,d*=I}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],d=s[o],g=s[o+1],A=s[o+2],f=s[o+3];return e[t]=a*f+u*d+l*A-c*g,e[t+1]=l*f+u*g+c*d-a*A,e[t+2]=c*f+u*A+a*g-l*d,e[t+3]=u*f-a*d-l*g-c*A,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),d=a(s/2),g=l(i/2),A=l(r/2),f=l(s/2);switch(o){case"XYZ":this._x=g*u*d+c*A*f,this._y=c*A*d-g*u*f,this._z=c*u*f+g*A*d,this._w=c*u*d-g*A*f;break;case"YXZ":this._x=g*u*d+c*A*f,this._y=c*A*d-g*u*f,this._z=c*u*f-g*A*d,this._w=c*u*d+g*A*f;break;case"ZXY":this._x=g*u*d-c*A*f,this._y=c*A*d+g*u*f,this._z=c*u*f+g*A*d,this._w=c*u*d-g*A*f;break;case"ZYX":this._x=g*u*d-c*A*f,this._y=c*A*d+g*u*f,this._z=c*u*f-g*A*d,this._w=c*u*d+g*A*f;break;case"YZX":this._x=g*u*d+c*A*f,this._y=c*A*d+g*u*f,this._z=c*u*f-g*A*d,this._w=c*u*d-g*A*f;break;case"XZY":this._x=g*u*d-c*A*f,this._y=c*A*d-g*u*f,this._z=c*u*f+g*A*d,this._w=c*u*d+g*A*f;break;default:rt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],g=i+a+d;if(g>0){let A=.5/Math.sqrt(g+1);this._w=.25/A,this._x=(u-l)*A,this._y=(s-c)*A,this._z=(o-r)*A}else if(i>a&&i>d){let A=2*Math.sqrt(1+i-a-d);this._w=(u-l)/A,this._x=.25*A,this._y=(r+o)/A,this._z=(s+c)/A}else if(a>d){let A=2*Math.sqrt(1+a-i-d);this._w=(s-c)/A,this._x=(r+o)/A,this._y=.25*A,this._z=(l+u)/A}else{let A=2*Math.sqrt(1+d-i-a);this._w=(o-r)/A,this._x=(s+c)/A,this._y=(l+u)/A,this._z=.25*A}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ct(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},bA=class bA{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),d=2*(s*i-o*t);return this.x=t+l*c+o*d-a*u,this.y=i+l*u+a*c-s*d,this.z=r+l*d+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return du.copy(this).projectOnVector(e),this.sub(du)}reflect(e){return this.sub(du.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};bA.prototype.isVector3=!0;var P=bA,du=new P,zh=new Rn,vA=class vA{constructor(e,t,i,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],d=i[7],g=i[2],A=i[5],f=i[8],E=r[0],p=r[3],h=r[6],I=r[1],C=r[4],x=r[7],b=r[2],m=r[5],y=r[8];return s[0]=o*E+a*I+l*b,s[3]=o*p+a*C+l*m,s[6]=o*h+a*x+l*y,s[1]=c*E+u*I+d*b,s[4]=c*p+u*C+d*m,s[7]=c*h+u*x+d*y,s[2]=g*E+A*I+f*b,s[5]=g*p+A*C+f*m,s[8]=g*h+A*x+f*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,g=a*l-u*s,A=c*s-o*l,f=t*d+i*g+r*A;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let E=1/f;return e[0]=d*E,e[1]=(r*c-u*i)*E,e[2]=(a*i-r*o)*E,e[3]=g*E,e[4]=(u*t-r*l)*E,e[5]=(r*s-a*t)*E,e[6]=A*E,e[7]=(i*l-c*t)*E,e[8]=(o*t-i*s)*E,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Ao("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(fu.makeScale(e,t)),this}rotate(e){return Ao("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(fu.makeRotation(-e)),this}translate(e,t){return Ao("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(fu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};vA.prototype.isMatrix3=!0;var At=vA,fu=new At,qh=new At().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wh=new At().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function km(){let n={enabled:!0,workingColorSpace:go,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Lt&&(r.r=Yi(r.r),r.g=Yi(r.g),r.b=Yi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Lt&&(r.r=ws(r.r),r.g=ws(r.g),r.b=ws(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===$i?mo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[go]:{primaries:e,whitePoint:i,transfer:mo,toXYZ:qh,fromXYZ:Wh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Un},outputColorSpaceConfig:{drawingBufferColorSpace:Un}},[Un]:{primaries:e,whitePoint:i,transfer:Lt,toXYZ:qh,fromXYZ:Wh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Un}}}),n}var Vt=km();function Yi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ws(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var gs,Ja=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{gs===void 0&&(gs=yo("canvas")),gs.width=e.width,gs.height=e.height;let r=gs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=gs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=yo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Yi(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Yi(t[i]/255)*255):t[i]=Yi(t[i]);return{data:t,width:e.width,height:e.height}}else return rt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Om=0,Rs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=Gs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(pu(r[o].image)):s.push(pu(r[o]))}else s=pu(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function pu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ja.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(rt("Texture: Unable to serialize Texture."),{})}var Gm=0,gu=new P,Jn=class n extends Si{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Mi,r=Mi,s=On,o=Ki,a=xi,l=Qn,c=n.DEFAULT_ANISOTROPY,u=$i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=Gs(),this.name="",this.source=new Rs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new At,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(gu).x}get height(){return this.source.getSize(gu).y}get depth(){return this.source.getSize(gu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){rt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){rt(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==rA)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case za:e.x=e.x-Math.floor(e.x);break;case Mi:e.x=e.x<0?0:1;break;case qa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case za:e.y=e.y-Math.floor(e.y);break;case Mi:e.y=e.y<0?0:1;break;case qa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Jn.DEFAULT_IMAGE=null;Jn.DEFAULT_MAPPING=rA;Jn.DEFAULT_ANISOTROPY=1;var VA=class VA{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],u=l[4],d=l[8],g=l[1],A=l[5],f=l[9],E=l[2],p=l[6],h=l[10];if(Math.abs(u-g)<.01&&Math.abs(d-E)<.01&&Math.abs(f-p)<.01){if(Math.abs(u+g)<.1&&Math.abs(d+E)<.1&&Math.abs(f+p)<.1&&Math.abs(c+A+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let C=(c+1)/2,x=(A+1)/2,b=(h+1)/2,m=(u+g)/4,y=(d+E)/4,_=(f+p)/4;return C>x&&C>b?C<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(C),r=m/i,s=y/i):x>b?x<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),i=m/r,s=_/r):b<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(b),i=y/s,r=_/s),this.set(i,r,s,t),this}let I=Math.sqrt((p-f)*(p-f)+(d-E)*(d-E)+(g-u)*(g-u));return Math.abs(I)<.001&&(I=1),this.x=(p-f)/I,this.y=(d-E)/I,this.z=(g-u)/I,this.w=Math.acos((c+A+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this.w=Ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this.w=Ct(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};VA.prototype.isVector4=!0;var tn=VA,Xa=class extends Si{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:On,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new tn(0,0,e,t),this.scissorTest=!1,this.viewport=new tn(0,0,e,t),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Jn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:On,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Rs(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dn=class extends Xa{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Io=class extends Jn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=_n,this.minFilter=_n,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ka=class extends Jn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=_n,this.minFilter=_n,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Cl=class Cl{constructor(e,t,i,r,s,o,a,l,c,u,d,g,A,f,E,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,d,g,A,f,E,p)}set(e,t,i,r,s,o,a,l,c,u,d,g,A,f,E,p){let h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=r,h[1]=s,h[5]=o,h[9]=a,h[13]=l,h[2]=c,h[6]=u,h[10]=d,h[14]=g,h[3]=A,h[7]=f,h[11]=E,h[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Cl().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/ms.setFromMatrixColumn(e,0).length(),s=1/ms.setFromMatrixColumn(e,1).length(),o=1/ms.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let g=o*u,A=o*d,f=a*u,E=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=A+f*c,t[5]=g-E*c,t[9]=-a*l,t[2]=E-g*c,t[6]=f+A*c,t[10]=o*l}else if(e.order==="YXZ"){let g=l*u,A=l*d,f=c*u,E=c*d;t[0]=g+E*a,t[4]=f*a-A,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=A*a-f,t[6]=E+g*a,t[10]=o*l}else if(e.order==="ZXY"){let g=l*u,A=l*d,f=c*u,E=c*d;t[0]=g-E*a,t[4]=-o*d,t[8]=f+A*a,t[1]=A+f*a,t[5]=o*u,t[9]=E-g*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let g=o*u,A=o*d,f=a*u,E=a*d;t[0]=l*u,t[4]=f*c-A,t[8]=g*c+E,t[1]=l*d,t[5]=E*c+g,t[9]=A*c-f,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let g=o*l,A=o*c,f=a*l,E=a*c;t[0]=l*u,t[4]=E-g*d,t[8]=f*d+A,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=A*d+f,t[10]=g-E*d}else if(e.order==="XZY"){let g=o*l,A=o*c,f=a*l,E=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=g*d+E,t[5]=o*u,t[9]=A*d-f,t[2]=f*d-A,t[6]=a*u,t[10]=E*d+g}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Hm,e,zm)}lookAt(e,t,i){let r=this.elements;return $n.subVectors(e,t),$n.lengthSq()===0&&($n.z=1),$n.normalize(),gr.crossVectors(i,$n),gr.lengthSq()===0&&(Math.abs(i.z)===1?$n.x+=1e-4:$n.z+=1e-4,$n.normalize(),gr.crossVectors(i,$n)),gr.normalize(),da.crossVectors($n,gr),r[0]=gr.x,r[4]=da.x,r[8]=$n.x,r[1]=gr.y,r[5]=da.y,r[9]=$n.y,r[2]=gr.z,r[6]=da.z,r[10]=$n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],d=i[5],g=i[9],A=i[13],f=i[2],E=i[6],p=i[10],h=i[14],I=i[3],C=i[7],x=i[11],b=i[15],m=r[0],y=r[4],_=r[8],w=r[12],S=r[1],B=r[5],U=r[9],N=r[13],R=r[2],Q=r[6],V=r[10],L=r[14],z=r[3],H=r[7],X=r[11],K=r[15];return s[0]=o*m+a*S+l*R+c*z,s[4]=o*y+a*B+l*Q+c*H,s[8]=o*_+a*U+l*V+c*X,s[12]=o*w+a*N+l*L+c*K,s[1]=u*m+d*S+g*R+A*z,s[5]=u*y+d*B+g*Q+A*H,s[9]=u*_+d*U+g*V+A*X,s[13]=u*w+d*N+g*L+A*K,s[2]=f*m+E*S+p*R+h*z,s[6]=f*y+E*B+p*Q+h*H,s[10]=f*_+E*U+p*V+h*X,s[14]=f*w+E*N+p*L+h*K,s[3]=I*m+C*S+x*R+b*z,s[7]=I*y+C*B+x*Q+b*H,s[11]=I*_+C*U+x*V+b*X,s[15]=I*w+C*N+x*L+b*K,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],g=e[10],A=e[14],f=e[3],E=e[7],p=e[11],h=e[15],I=l*A-c*g,C=a*A-c*d,x=a*g-l*d,b=o*A-c*u,m=o*g-l*u,y=o*d-a*u;return t*(E*I-p*C+h*x)-i*(f*I-p*b+h*m)+r*(f*C-E*b+h*y)-s*(f*x-E*m+p*y)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-i*(s*u-a*l)+r*(s*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],g=e[10],A=e[11],f=e[12],E=e[13],p=e[14],h=e[15],I=t*a-i*o,C=t*l-r*o,x=t*c-s*o,b=i*l-r*a,m=i*c-s*a,y=r*c-s*l,_=u*E-d*f,w=u*p-g*f,S=u*h-A*f,B=d*p-g*E,U=d*h-A*E,N=g*h-A*p,R=I*N-C*U+x*B+b*S-m*w+y*_;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Q=1/R;return e[0]=(a*N-l*U+c*B)*Q,e[1]=(r*U-i*N-s*B)*Q,e[2]=(E*y-p*m+h*b)*Q,e[3]=(g*m-d*y-A*b)*Q,e[4]=(l*S-o*N-c*w)*Q,e[5]=(t*N-r*S+s*w)*Q,e[6]=(p*x-f*y-h*C)*Q,e[7]=(u*y-g*x+A*C)*Q,e[8]=(o*U-a*S+c*_)*Q,e[9]=(i*S-t*U-s*_)*Q,e[10]=(f*m-E*x+h*I)*Q,e[11]=(d*x-u*m-A*I)*Q,e[12]=(a*w-o*B-l*_)*Q,e[13]=(t*B-i*w+r*_)*Q,e[14]=(E*C-f*b-p*I)*Q,e[15]=(u*b-d*C+g*I)*Q,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,d=a+a,g=s*c,A=s*u,f=s*d,E=o*u,p=o*d,h=a*d,I=l*c,C=l*u,x=l*d,b=i.x,m=i.y,y=i.z;return r[0]=(1-(E+h))*b,r[1]=(A+x)*b,r[2]=(f-C)*b,r[3]=0,r[4]=(A-x)*m,r[5]=(1-(g+h))*m,r[6]=(p+I)*m,r[7]=0,r[8]=(f+C)*y,r[9]=(p-I)*y,r[10]=(1-(g+E))*y,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=ms.set(r[0],r[1],r[2]).length(),a=ms.set(r[4],r[5],r[6]).length(),l=ms.set(r[8],r[9],r[10]).length();s<0&&(o=-o),fi.copy(this);let c=1/o,u=1/a,d=1/l;return fi.elements[0]*=c,fi.elements[1]*=c,fi.elements[2]*=c,fi.elements[4]*=u,fi.elements[5]*=u,fi.elements[6]*=u,fi.elements[8]*=d,fi.elements[9]*=d,fi.elements[10]*=d,t.setFromRotationMatrix(fi),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=si,l=!1){let c=this.elements,u=2*s/(t-e),d=2*s/(i-r),g=(t+e)/(t-e),A=(i+r)/(i-r),f,E;if(l)f=s/(o-s),E=o*s/(o-s);else if(a===si)f=-(o+s)/(o-s),E=-2*o*s/(o-s);else if(a===Eo)f=-o/(o-s),E=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=g,c[12]=0,c[1]=0,c[5]=d,c[9]=A,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=E,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=si,l=!1){let c=this.elements,u=2/(t-e),d=2/(i-r),g=-(t+e)/(t-e),A=-(i+r)/(i-r),f,E;if(l)f=1/(o-s),E=o/(o-s);else if(a===si)f=-2/(o-s),E=-(o+s)/(o-s);else if(a===Eo)f=-1/(o-s),E=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=g,c[1]=0,c[5]=d,c[9]=0,c[13]=A,c[2]=0,c[6]=0,c[10]=f,c[14]=E,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Cl.prototype.isMatrix4=!0;var Qt=Cl,ms=new P,fi=new Qt,Hm=new P(0,0,0),zm=new P(1,1,1),gr=new P,da=new P,$n=new P,Yh=new Qt,Jh=new Rn,xr=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],d=r[2],g=r[6],A=r[10];switch(t){case"XYZ":this._y=Math.asin(Ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,A),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(g,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,A),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ct(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-d,A),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ct(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(g,A),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,A));break;case"XZY":this._z=Math.asin(-Ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(g,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,A),this._y=0);break;default:rt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Yh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Jh.setFromEuler(this),this.setFromQuaternion(Jh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xr.DEFAULT_ORDER="XYZ";var Co=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},qm=0,Xh=new P,Es=new Rn,Gi=new Qt,fa=new P,oo=new P,Wm=new P,Ym=new Rn,Kh=new P(1,0,0),Zh=new P(0,1,0),$h=new P(0,0,1),jh={type:"added"},Jm={type:"removed"},ys={type:"childadded",child:null},mu={type:"childremoved",child:null},ln=class n extends Si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qm++}),this.uuid=Gs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new P,t=new xr,i=new Rn,r=new P(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Qt},normalMatrix:{value:new At}}),this.matrix=new Qt,this.matrixWorld=new Qt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Co,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Es.setFromAxisAngle(e,t),this.quaternion.multiply(Es),this}rotateOnWorldAxis(e,t){return Es.setFromAxisAngle(e,t),this.quaternion.premultiply(Es),this}rotateX(e){return this.rotateOnAxis(Kh,e)}rotateY(e){return this.rotateOnAxis(Zh,e)}rotateZ(e){return this.rotateOnAxis($h,e)}translateOnAxis(e,t){return Xh.copy(e).applyQuaternion(this.quaternion),this.position.add(Xh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Kh,e)}translateY(e){return this.translateOnAxis(Zh,e)}translateZ(e){return this.translateOnAxis($h,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?fa.copy(e):fa.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),oo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gi.lookAt(oo,fa,this.up):Gi.lookAt(fa,oo,this.up),this.quaternion.setFromRotationMatrix(Gi),r&&(Gi.extractRotation(r.matrixWorld),Es.setFromRotationMatrix(Gi),this.quaternion.premultiply(Es.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(lt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jh),ys.child=e,this.dispatchEvent(ys),ys.child=null):lt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Jm),mu.child=e,this.dispatchEvent(mu),mu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jh),ys.child=e,this.dispatchEvent(ys),ys.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,e,Wm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,Ym,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),g=o(e.skeletons),A=o(e.animations),f=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),g.length>0&&(i.skeletons=g),A.length>0&&(i.animations=A),f.length>0&&(i.nodes=f)}return i.object=r,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ln.DEFAULT_UP=new P(0,1,0);ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ce=class extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xm={type:"move"},Ds=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let E of e.hand.values()){let p=t.getJointPose(E,i),h=this._getHandJoint(c,E);p!==null&&(h.matrix.fromArray(p.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=p.radius),h.visible=p!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],g=u.position.distanceTo(d.position),A=.02,f=.005;c.inputState.pinching&&g>A+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&g<=A-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Xm)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ce;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},ef={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mr={h:0,s:0,l:0},pa={h:0,s:0,l:0};function Eu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var xt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Un){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Vt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Vt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Vt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Vt.workingColorSpace){if(e=Fm(e,1),t=Ct(t,0,1),i=Ct(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Eu(o,s,e+1/3),this.g=Eu(o,s,e),this.b=Eu(o,s,e-1/3)}return Vt.colorSpaceToWorking(this,r),this}setStyle(e,t=Un){function i(s){s!==void 0&&parseFloat(s)<1&&rt("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:rt("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);rt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Un){let i=ef[e.toLowerCase()];return i!==void 0?this.setHex(i,t):rt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yi(e.r),this.g=Yi(e.g),this.b=Yi(e.b),this}copyLinearToSRGB(e){return this.r=ws(e.r),this.g=ws(e.g),this.b=ws(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Un){return Vt.workingToColorSpace(Tn.copy(this),e),Math.round(Ct(Tn.r*255,0,255))*65536+Math.round(Ct(Tn.g*255,0,255))*256+Math.round(Ct(Tn.b*255,0,255))}getHexString(e=Un){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Vt.workingColorSpace){Vt.workingToColorSpace(Tn.copy(this),t);let i=Tn.r,r=Tn.g,s=Tn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Vt.workingColorSpace){return Vt.workingToColorSpace(Tn.copy(this),t),e.r=Tn.r,e.g=Tn.g,e.b=Tn.b,e}getStyle(e=Un){Vt.workingToColorSpace(Tn.copy(this),e);let t=Tn.r,i=Tn.g,r=Tn.b;return e!==Un?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(mr),this.setHSL(mr.h+e,mr.s+t,mr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(mr),e.getHSL(pa);let i=hu(mr.h,pa.h,t),r=hu(mr.s,pa.s,t),s=hu(mr.l,pa.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new xt;xt.NAMES=ef;var Xr=class extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xr,this.environmentIntensity=1,this.environmentRotation=new xr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},pi=new P,Hi=new P,yu=new P,zi=new P,Is=new P,Cs=new P,ed=new P,Iu=new P,Cu=new P,xu=new P,_u=new tn,bu=new tn,vu=new tn,Cr=class n{constructor(e=new P,t=new P,i=new P){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),pi.subVectors(e,t),r.cross(pi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){pi.subVectors(r,t),Hi.subVectors(i,t),yu.subVectors(e,t);let o=pi.dot(pi),a=pi.dot(Hi),l=pi.dot(yu),c=Hi.dot(Hi),u=Hi.dot(yu),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;let g=1/d,A=(c*l-a*u)*g,f=(o*u-a*l)*g;return s.set(1-A-f,f,A)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,zi)===null?!1:zi.x>=0&&zi.y>=0&&zi.x+zi.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,zi.x),l.addScaledVector(o,zi.y),l.addScaledVector(a,zi.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return _u.setScalar(0),bu.setScalar(0),vu.setScalar(0),_u.fromBufferAttribute(e,t),bu.fromBufferAttribute(e,i),vu.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(_u,s.x),o.addScaledVector(bu,s.y),o.addScaledVector(vu,s.z),o}static isFrontFacing(e,t,i,r){return pi.subVectors(i,t),Hi.subVectors(e,t),pi.cross(Hi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pi.subVectors(this.c,this.b),Hi.subVectors(this.a,this.b),pi.cross(Hi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;Is.subVectors(r,i),Cs.subVectors(s,i),Iu.subVectors(e,i);let l=Is.dot(Iu),c=Cs.dot(Iu);if(l<=0&&c<=0)return t.copy(i);Cu.subVectors(e,r);let u=Is.dot(Cu),d=Cs.dot(Cu);if(u>=0&&d<=u)return t.copy(r);let g=l*d-u*c;if(g<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(i).addScaledVector(Is,o);xu.subVectors(e,s);let A=Is.dot(xu),f=Cs.dot(xu);if(f>=0&&A<=f)return t.copy(s);let E=A*c-l*f;if(E<=0&&c>=0&&f<=0)return a=c/(c-f),t.copy(i).addScaledVector(Cs,a);let p=u*f-A*d;if(p<=0&&d-u>=0&&A-f>=0)return ed.subVectors(s,r),a=(d-u)/(d-u+(A-f)),t.copy(r).addScaledVector(ed,a);let h=1/(p+E+g);return o=E*h,a=g*h,t.copy(i).addScaledVector(Is,o).addScaledVector(Cs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},_r=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,gi):gi.fromBufferAttribute(s,o),gi.applyMatrix4(e.matrixWorld),this.expandByPoint(gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ga.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ga.copy(i.boundingBox)),ga.applyMatrix4(e.matrixWorld),this.union(ga)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,gi),gi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ao),ma.subVectors(this.max,ao),xs.subVectors(e.a,ao),_s.subVectors(e.b,ao),bs.subVectors(e.c,ao),Er.subVectors(_s,xs),yr.subVectors(bs,_s),zr.subVectors(xs,bs);let t=[0,-Er.z,Er.y,0,-yr.z,yr.y,0,-zr.z,zr.y,Er.z,0,-Er.x,yr.z,0,-yr.x,zr.z,0,-zr.x,-Er.y,Er.x,0,-yr.y,yr.x,0,-zr.y,zr.x,0];return!Vu(t,xs,_s,bs,ma)||(t=[1,0,0,0,1,0,0,0,1],!Vu(t,xs,_s,bs,ma))?!1:(Ea.crossVectors(Er,yr),t=[Ea.x,Ea.y,Ea.z],Vu(t,xs,_s,bs,ma))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},qi=[new P,new P,new P,new P,new P,new P,new P,new P],gi=new P,ga=new _r,xs=new P,_s=new P,bs=new P,Er=new P,yr=new P,zr=new P,ao=new P,ma=new P,Ea=new P,qr=new P;function Vu(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){qr.fromArray(n,s);let a=r.x*Math.abs(qr.x)+r.y*Math.abs(qr.y)+r.z*Math.abs(qr.z),l=e.dot(qr),c=t.dot(qr),u=i.dot(qr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var An=new P,ya=new pe,Km=0,oi=class extends Si{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Km++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Jd,this.updateRanges=[],this.gpuType=ni,this.version=0,this._normalizationScale=e!==void 0?mA(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ya.fromBufferAttribute(this,t),ya.applyMatrix3(e),this.setXY(t,ya.x,ya.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)An.fromBufferAttribute(this,t),An.applyMatrix3(e),this.setXYZ(t,An.x,An.y,An.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)An.fromBufferAttribute(this,t),An.applyMatrix4(e),this.setXYZ(t,An.x,An.y,An.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)An.fromBufferAttribute(this,t),An.applyNormalMatrix(e),this.setXYZ(t,An.x,An.y,An.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)An.fromBufferAttribute(this,t),An.transformDirection(e),this.setXYZ(t,An.x,An.y,An.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Pm(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Um(e,this.array)}};var xo=class extends oi{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var _o=class extends oi{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var wt=class extends oi{constructor(e,t,i){super(new Float32Array(e),t,i)}},Zm=new _r,lo=new P,Mu=new P,Ls=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Zm.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;lo.subVectors(e,this.center);let t=lo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(lo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Mu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(lo.copy(e.center).add(Mu)),this.expandByPoint(lo.copy(e.center).sub(Mu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},$m=0,ri=new Qt,Su=new ln,vs=new P,jn=new _r,co=new _r,xn=new P,pn=class n extends Si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=Gs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Qm(e)?_o:xo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new At().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ri.makeRotationFromQuaternion(e),this.applyMatrix4(ri),this}rotateX(e){return ri.makeRotationX(e),this.applyMatrix4(ri),this}rotateY(e){return ri.makeRotationY(e),this.applyMatrix4(ri),this}rotateZ(e){return ri.makeRotationZ(e),this.applyMatrix4(ri),this}translate(e,t,i){return ri.makeTranslation(e,t,i),this.applyMatrix4(ri),this}scale(e,t,i){return ri.makeScale(e,t,i),this.applyMatrix4(ri),this}lookAt(e){return Su.lookAt(e),Su.updateMatrix(),this.applyMatrix4(Su.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vs).negate(),this.translate(vs.x,vs.y,vs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new wt(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&rt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _r);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];jn.setFromBufferAttribute(s),this.morphTargetsRelative?(xn.addVectors(this.boundingBox.min,jn.min),this.boundingBox.expandByPoint(xn),xn.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(xn)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&lt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ls);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let i=this.boundingSphere.center;if(jn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];co.setFromBufferAttribute(a),this.morphTargetsRelative?(xn.addVectors(jn.min,co.min),jn.expandByPoint(xn),xn.addVectors(jn.max,co.max),jn.expandByPoint(xn)):(jn.expandByPoint(co.min),jn.expandByPoint(co.max))}jn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)xn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(xn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)xn.fromBufferAttribute(a,c),l&&(vs.fromBufferAttribute(e,c),xn.add(vs)),r=Math.max(r,i.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&lt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){lt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new oi(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let w=0;w<i.count;w++)a[w]=new P,l[w]=new P;let u=new P,d=new P,g=new P,A=new pe,f=new pe,E=new pe,p=new P,h=new P;function I(w,S,B){c[w]=c[S]=c[B]=1,u.fromBufferAttribute(i,w),d.fromBufferAttribute(i,S),g.fromBufferAttribute(i,B),A.fromBufferAttribute(s,w),f.fromBufferAttribute(s,S),E.fromBufferAttribute(s,B),d.sub(u),g.sub(u),f.sub(A),E.sub(A);let U=1/(f.x*E.y-E.x*f.y);isFinite(U)&&(p.copy(d).multiplyScalar(E.y).addScaledVector(g,-f.y).multiplyScalar(U),h.copy(g).multiplyScalar(f.x).addScaledVector(d,-E.x).multiplyScalar(U),a[w].add(p),a[S].add(p),a[B].add(p),l[w].add(h),l[S].add(h),l[B].add(h))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let w=0,S=C.length;w<S;++w){let B=C[w],U=B.start,N=B.count;for(let R=U,Q=U+N;R<Q;R+=3)I(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let x=new P,b=new P,m=new P,y=new P;function _(w){m.fromBufferAttribute(r,w),y.copy(m);let S=a[w];x.copy(S),x.sub(m.multiplyScalar(m.dot(S))).normalize(),b.crossVectors(y,S);let U=b.dot(l[w])<0?-1:1;o.setXYZW(w,x.x,x.y,x.z,U)}for(let w=0,S=i.count;w<S;++w)c[w]&&_(w);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new oi(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let g=0,A=i.count;g<A;g++)i.setXYZ(g,0,0,0);let r=new P,s=new P,o=new P,a=new P,l=new P,c=new P,u=new P,d=new P;if(e)for(let g=0,A=e.count;g<A;g+=3){let f=e.getX(g+0),E=e.getX(g+1),p=e.getX(g+2);r.fromBufferAttribute(t,f),s.fromBufferAttribute(t,E),o.fromBufferAttribute(t,p),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),a.fromBufferAttribute(i,f),l.fromBufferAttribute(i,E),c.fromBufferAttribute(i,p),a.add(u),l.add(u),c.add(u),i.setXYZ(f,a.x,a.y,a.z),i.setXYZ(E,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let g=0,A=t.count;g<A;g+=3)r.fromBufferAttribute(t,g+0),s.fromBufferAttribute(t,g+1),o.fromBufferAttribute(t,g+2),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),i.setXYZ(g+0,u.x,u.y,u.z),i.setXYZ(g+1,u.x,u.y,u.z),i.setXYZ(g+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)xn.fromBufferAttribute(e,t),xn.normalize(),e.setXYZ(t,xn.x,xn.y,xn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,d=a.normalized,g=new c.constructor(l.length*u),A=0,f=0;for(let E=0,p=l.length;E<p;E++){a.isInterleavedBufferAttribute?A=l[E]*a.data.stride+a.offset:A=l[E]*u;for(let h=0;h<u;h++)g[f++]=c[A++]}return new oi(g,u,d)}if(this.index===null)return rt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,i);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,d=c.length;u<d;u++){let g=c[u],A=e(g,i);l.push(A)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,g=c.length;d<g;d++){let A=c[d];u.push(A.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],d=s[c];for(let g=0,A=d.length;g<A;g++)u.push(d[g].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var wu=new P,jm=new P,e0=new At,mi=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=wu.subVectors(i,t).cross(jm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(wu),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||e0.getNormalMatrix(e),r=this.coplanarPoint(wu).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},t0=0,Kr=class extends Si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=Gs(),this.name="",this.type="Material",this.blending=Us,this.side=wr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ju,this.blendDst=Xu,this.blendEquation=is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xt(0,0,0),this.blendAlpha=0,this.depthFunc=Bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Na,this.stencilZFail=Na,this.stencilZPass=Na,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){rt(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){rt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new xt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new mi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new pe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Wi=new P,Bu=new P,Ia=new P,Ca=new P,Za=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wi.copy(this.origin).addScaledVector(this.direction,t),Wi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Bu.copy(e).add(t).multiplyScalar(.5),Ia.copy(t).sub(e).normalize(),Ca.copy(this.origin).sub(Bu);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Ia),a=Ca.dot(this.direction),l=-Ca.dot(Ia),c=Ca.lengthSq(),u=Math.abs(1-o*o),d,g,A,f;if(u>0)if(d=o*l-a,g=o*a-l,f=s*u,d>=0)if(g>=-f)if(g<=f){let E=1/u;d*=E,g*=E,A=d*(d+o*g+2*a)+g*(o*d+g+2*l)+c}else g=s,d=Math.max(0,-(o*g+a)),A=-d*d+g*(g+2*l)+c;else g=-s,d=Math.max(0,-(o*g+a)),A=-d*d+g*(g+2*l)+c;else g<=-f?(d=Math.max(0,-(-o*s+a)),g=d>0?-s:Math.min(Math.max(-s,-l),s),A=-d*d+g*(g+2*l)+c):g<=f?(d=0,g=Math.min(Math.max(-s,-l),s),A=g*(g+2*l)+c):(d=Math.max(0,-(o*s+a)),g=d>0?s:Math.min(Math.max(-s,-l),s),A=-d*d+g*(g+2*l)+c);else g=o>0?-s:s,d=Math.max(0,-(o*g+a)),A=-d*d+g*(g+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Bu).addScaledVector(Ia,g),A}intersectSphere(e,t){if(e.radius<0)return null;Wi.subVectors(e.center,this.origin);let i=Wi.dot(this.direction),r=Wi.dot(Wi)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,g=this.origin;return c>=0?(i=(e.min.x-g.x)*c,r=(e.max.x-g.x)*c):(i=(e.max.x-g.x)*c,r=(e.min.x-g.x)*c),u>=0?(s=(e.min.y-g.y)*u,o=(e.max.y-g.y)*u):(s=(e.max.y-g.y)*u,o=(e.min.y-g.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-g.z)*d,l=(e.max.z-g.z)*d):(a=(e.max.z-g.z)*d,l=(e.min.z-g.z)*d),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Wi)!==null}intersectTriangle(e,t,i,r,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,d=e.x-o.x,g=e.y-o.y,A=e.z-o.z,f=t.x-o.x,E=t.y-o.y,p=t.z-o.z,h=i.x-o.x,I=i.y-o.y,C=i.z-o.z,x=Math.abs(l),b=Math.abs(c),m=Math.abs(u),y,_,w,S,B,U,N,R,Q,V,L,z;if(x>=b&&x>=m?(w=l,U=d,Q=f,z=h,l>=0?(y=c,_=u,S=g,B=A,N=E,R=p,V=I,L=C):(y=u,_=c,S=A,B=g,N=p,R=E,V=C,L=I)):b>=m?(w=c,U=g,Q=E,z=I,c>=0?(y=u,_=l,S=A,B=d,N=p,R=f,V=C,L=h):(y=l,_=u,S=d,B=A,N=f,R=p,V=h,L=C)):(w=u,U=A,Q=p,z=C,u>=0?(y=l,_=c,S=d,B=g,N=f,R=E,V=h,L=I):(y=c,_=l,S=g,B=d,N=E,R=f,V=I,L=h)),w===0)return null;let H=y/w,X=_/w,K=1/w,Ae=S-H*U,ve=B-X*U,Y=N-H*Q,ge=R-X*Q,Te=V-H*z,Fe=L-X*z,_e=Te*ge-Fe*Y,qe=Ae*Fe-ve*Te,gt=Y*ve-ge*Ae;if(r){if(_e<0||qe<0||gt<0)return null}else if((_e<0||qe<0||gt<0)&&(_e>0||qe>0||gt>0))return null;let We=_e+qe+gt;if(We===0)return null;let et=K*(_e*U+qe*Q+gt*z);return(We>0?et<0:et>0)?null:this.at(et/We,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$a=class extends Kr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xr,this.combine=Ku,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},td=new Qt,Wr=new Za,xa=new Ls,nd=new P,_a=new P,ba=new P,va=new P,Tu=new P,Va=new P,id=new P,Ma=new P,Ln=class extends ln{constructor(e=new pn,t=new $a){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Va.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],d=s[l];u!==0&&(Tu.fromBufferAttribute(d,e),o?Va.addScaledVector(Tu,u):Va.addScaledVector(Tu.sub(t),u))}t.add(Va)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),xa.copy(i.boundingSphere),xa.applyMatrix4(s),Wr.copy(e.ray).recast(e.near),!(xa.containsPoint(Wr.origin)===!1&&(Wr.intersectSphere(xa,nd)===null||Wr.origin.distanceToSquared(nd)>(e.far-e.near)**2))&&(td.copy(s).invert(),Wr.copy(e.ray).applyMatrix4(td),!(i.boundingBox!==null&&Wr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Wr)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,g=s.groups,A=s.drawRange;if(a!==null)if(Array.isArray(o))for(let f=0,E=g.length;f<E;f++){let p=g[f],h=o[p.materialIndex],I=Math.max(p.start,A.start),C=Math.min(a.count,Math.min(p.start+p.count,A.start+A.count));for(let x=I,b=C;x<b;x+=3){let m=a.getX(x),y=a.getX(x+1),_=a.getX(x+2);r=Sa(this,h,e,i,c,u,d,m,y,_),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let f=Math.max(0,A.start),E=Math.min(a.count,A.start+A.count);for(let p=f,h=E;p<h;p+=3){let I=a.getX(p),C=a.getX(p+1),x=a.getX(p+2);r=Sa(this,o,e,i,c,u,d,I,C,x),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let f=0,E=g.length;f<E;f++){let p=g[f],h=o[p.materialIndex],I=Math.max(p.start,A.start),C=Math.min(l.count,Math.min(p.start+p.count,A.start+A.count));for(let x=I,b=C;x<b;x+=3){let m=x,y=x+1,_=x+2;r=Sa(this,h,e,i,c,u,d,m,y,_),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let f=Math.max(0,A.start),E=Math.min(l.count,A.start+A.count);for(let p=f,h=E;p<h;p+=3){let I=p,C=p+1,x=p+2;r=Sa(this,o,e,i,c,u,d,I,C,x),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}};function n0(n,e,t,i,r,s,o,a){let l;if(e.side===Hn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===wr,a),l===null)return null;Ma.copy(a),Ma.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Ma);return c<t.near||c>t.far?null:{distance:c,point:Ma.clone(),object:n}}function Sa(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,_a),n.getVertexPosition(l,ba),n.getVertexPosition(c,va);let u=n0(n,e,t,i,_a,ba,va,id);if(u){let d=new P;Cr.getBarycoord(id,_a,ba,va,d),r&&(u.uv=Cr.getInterpolatedAttribute(r,a,l,c,d,new pe)),s&&(u.uv1=Cr.getInterpolatedAttribute(s,a,l,c,d,new pe)),o&&(u.normal=Cr.getInterpolatedAttribute(o,a,l,c,d,new P),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let g={a,b:l,c,normal:new P,materialIndex:0};Cr.getNormal(_a,ba,va,g.normal),u.face=g,u.barycoord=d}return u}var ja=class extends Jn{constructor(e=null,t=1,i=1,r,s,o,a,l,c=_n,u=_n,d,g){super(null,o,a,l,c,u,r,s,d,g),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yr=new Ls,i0=new pe(.5,.5),wa=new P,Zr=class{constructor(e=new mi,t=new mi,i=new mi,r=new mi,s=new mi,o=new mi){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=si,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],d=s[5],g=s[6],A=s[7],f=s[8],E=s[9],p=s[10],h=s[11],I=s[12],C=s[13],x=s[14],b=s[15];if(r[0].setComponents(c-o,A-u,h-f,b-I).normalize(),r[1].setComponents(c+o,A+u,h+f,b+I).normalize(),r[2].setComponents(c+a,A+d,h+E,b+C).normalize(),r[3].setComponents(c-a,A-d,h-E,b-C).normalize(),i)r[4].setComponents(l,g,p,x).normalize(),r[5].setComponents(c-l,A-g,h-p,b-x).normalize();else if(r[4].setComponents(c-l,A-g,h-p,b-x).normalize(),t===si)r[5].setComponents(c+l,A+g,h+p,b+x).normalize();else if(t===Eo)r[5].setComponents(l,g,p,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Yr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Yr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Yr)}intersectsSprite(e){Yr.center.set(0,0,0);let t=i0.distanceTo(e.center);return Yr.radius=.7071067811865476+t,Yr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Yr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(wa.x=r.normal.x>0?e.max.x:e.min.x,wa.y=r.normal.y>0?e.max.y:e.min.y,wa.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(wa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},rd=new Qt,el=class n{constructor(){this.coordinateSystem=si,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];rd.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Zr),i[r].setFromProjectionMatrix(rd,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Zr),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}};var bo=class extends Jn{constructor(e=[],t=rs,i,r,s,o,a,l,c,u){super(e,t,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Ei=class extends Jn{constructor(e,t,i=Ii,r,s,o,a=_n,l=_n,c,u=Ji,d=1){if(u!==Ji&&u!==Zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let g={width:e,height:t,depth:d};super(g,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Rs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},vo=class extends Ei{constructor(e,t=Ii,i=rs,r,s,o=_n,a=_n,l,c=Ji){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,i,r,s,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Vo=class extends Jn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},bn=class n extends pn{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],d=[],g=0,A=0;f("z","y","x",-1,-1,i,t,e,o,s,0),f("z","y","x",1,-1,i,t,-e,o,s,1),f("x","z","y",1,1,e,i,t,r,o,2),f("x","z","y",1,-1,e,i,-t,r,o,3),f("x","y","z",1,-1,e,t,i,r,s,4),f("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new wt(c,3)),this.setAttribute("normal",new wt(u,3)),this.setAttribute("uv",new wt(d,2));function f(E,p,h,I,C,x,b,m,y,_,w){let S=x/y,B=b/_,U=x/2,N=b/2,R=m/2,Q=y+1,V=_+1,L=0,z=0,H=new P;for(let X=0;X<V;X++){let K=X*B-N;for(let Ae=0;Ae<Q;Ae++){let ve=Ae*S-U;H[E]=ve*I,H[p]=K*C,H[h]=R,c.push(H.x,H.y,H.z),H[E]=0,H[p]=0,H[h]=m>0?1:-1,u.push(H.x,H.y,H.z),d.push(Ae/y),d.push(1-X/_),L+=1}}for(let X=0;X<_;X++)for(let K=0;K<y;K++){let Ae=g+K+Q*X,ve=g+K+Q*(X+1),Y=g+(K+1)+Q*(X+1),ge=g+(K+1)+Q*X;l.push(Ae,ve,ge),l.push(ve,Y,ge),z+=6}a.addGroup(A,z,w),A+=z,g+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Et=class n extends pn{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],d=[],g=[],A=[],f=0,E=[],p=i/2,h=0;I(),o===!1&&(e>0&&C(!0),t>0&&C(!1)),this.setIndex(u),this.setAttribute("position",new wt(d,3)),this.setAttribute("normal",new wt(g,3)),this.setAttribute("uv",new wt(A,2));function I(){let x=new P,b=new P,m=0,y=(t-e)/i;for(let _=0;_<=s;_++){let w=[],S=_/s,B=S*(t-e)+e;for(let U=0;U<=r;U++){let N=U/r,R=N*l+a,Q=Math.sin(R),V=Math.cos(R);b.x=B*Q,b.y=-S*i+p,b.z=B*V,d.push(b.x,b.y,b.z),x.set(Q,y,V).normalize(),g.push(x.x,x.y,x.z),A.push(N,1-S),w.push(f++)}E.push(w)}for(let _=0;_<r;_++)for(let w=0;w<s;w++){let S=E[w][_],B=E[w+1][_],U=E[w+1][_+1],N=E[w][_+1];(e>0||w!==0)&&(u.push(S,B,N),m+=3),(t>0||w!==s-1)&&(u.push(B,U,N),m+=3)}c.addGroup(h,m,0),h+=m}function C(x){let b=f,m=new pe,y=new P,_=0,w=x===!0?e:t,S=x===!0?1:-1;for(let U=1;U<=r;U++)d.push(0,p*S,0),g.push(0,S,0),A.push(.5,.5),f++;let B=f;for(let U=0;U<=r;U++){let R=U/r*l+a,Q=Math.cos(R),V=Math.sin(R);y.x=w*V,y.y=p*S,y.z=w*Q,d.push(y.x,y.y,y.z),g.push(0,S,0),m.x=Q*.5+.5,m.y=V*.5*S+.5,A.push(m.x,m.y),f++}for(let U=0;U<r;U++){let N=b+U,R=B+U;x===!0?u.push(R,R+1,N):u.push(R+1,R,N),_+=3}c.addGroup(h,_,x===!0?1:2),h+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},br=class n extends Et{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ei=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){rt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);let u=i[r],g=i[r+1]-u,A=(o-u)/g;return(r+A)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new pe:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new P,r=[],s=[],o=[],a=new P,l=new Qt;for(let A=0;A<=e;A++){let f=A/e;r[A]=this.getTangentAt(f,new P)}s[0]=new P,o[0]=new P;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),d=Math.abs(r[0].y),g=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),g<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let A=1;A<=e;A++){if(s[A]=s[A-1].clone(),o[A]=o[A-1].clone(),a.crossVectors(r[A-1],r[A]),a.length()>Number.EPSILON){a.normalize();let f=Math.acos(Ct(r[A-1].dot(r[A]),-1,1));s[A].applyMatrix4(l.makeRotationAxis(a,f))}o[A].crossVectors(r[A],s[A])}if(t===!0){let A=Math.acos(Ct(s[0].dot(s[e]),-1,1));A/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(A=-A);for(let f=1;f<=e;f++)s[f].applyMatrix4(l.makeRotationAxis(r[f],A*f)),o[f].crossVectors(r[f],s[f])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Qs=class extends ei{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new pe){let i=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),g=l-this.aX,A=c-this.aY;l=g*u-A*d+this.aX,c=g*d+A*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},tl=class extends Qs{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function EA(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,d){let g=(o-s)/c-(a-s)/(c+u)+(a-o)/u,A=(a-o)/u-(l-o)/(u+d)+(l-a)/d;g*=u,A*=u,r(o,a,g,A)},calc:function(s){let o=s*s,a=o*s;return n+e*s+t*o+i*a}}}var sd=new P,od=new P,Ru=new EA,Du=new EA,Lu=new EA,Xi=class extends ei{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new P){let i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(od.subVectors(r[0],r[1]).add(r[0]),c=od);let d=r[a%s],g=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(sd.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=sd),this.curveType==="centripetal"||this.curveType==="chordal"){let A=this.curveType==="chordal"?.5:.25,f=Math.pow(c.distanceToSquared(d),A),E=Math.pow(d.distanceToSquared(g),A),p=Math.pow(g.distanceToSquared(u),A);E<1e-4&&(E=1),f<1e-4&&(f=E),p<1e-4&&(p=E),Ru.initNonuniformCatmullRom(c.x,d.x,g.x,u.x,f,E,p),Du.initNonuniformCatmullRom(c.y,d.y,g.y,u.y,f,E,p),Lu.initNonuniformCatmullRom(c.z,d.z,g.z,u.z,f,E,p)}else this.curveType==="catmullrom"&&(Ru.initCatmullRom(c.x,d.x,g.x,u.x,this.tension),Du.initCatmullRom(c.y,d.y,g.y,u.y,this.tension),Lu.initCatmullRom(c.z,d.z,g.z,u.z,this.tension));return i.set(Ru.calc(l),Du.calc(l),Lu.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new P().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ad(n,e,t,i,r){let s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function r0(n,e){let t=1-n;return t*t*e}function s0(n,e){return 2*(1-n)*n*e}function o0(n,e){return n*n*e}function ho(n,e,t,i){return r0(n,e)+s0(n,t)+o0(n,i)}function a0(n,e){let t=1-n;return t*t*t*e}function l0(n,e){let t=1-n;return 3*t*t*n*e}function c0(n,e){return 3*(1-n)*n*n*e}function u0(n,e){return n*n*n*e}function fo(n,e,t,i,r){return a0(n,e)+l0(n,t)+c0(n,i)+u0(n,r)}var Mo=class extends ei{constructor(e=new pe,t=new pe,i=new pe,r=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new pe){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(fo(e,r.x,s.x,o.x,a.x),fo(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},nl=class extends ei{constructor(e=new P,t=new P,i=new P,r=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new P){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(fo(e,r.x,s.x,o.x,a.x),fo(e,r.y,s.y,o.y,a.y),fo(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},So=class extends ei{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},il=class extends ei{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wo=class extends ei{constructor(e=new pe,t=new pe,i=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new pe){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(ho(e,r.x,s.x,o.x),ho(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$r=class extends ei{constructor(e=new P,t=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new P){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(ho(e,r.x,s.x,o.x),ho(e,r.y,s.y,o.y),ho(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bo=class extends ei{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){let i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],d=r[o>r.length-3?r.length-1:o+2];return i.set(ad(a,l.x,c.x,u.x,d.x),ad(a,l.y,c.y,u.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new pe().fromArray(r))}return this}},rl=Object.freeze({__proto__:null,ArcCurve:tl,CatmullRomCurve3:Xi,CubicBezierCurve:Mo,CubicBezierCurve3:nl,EllipseCurve:Qs,LineCurve:So,LineCurve3:il,QuadraticBezierCurve:wo,QuadraticBezierCurve3:$r,SplineCurve:Bo}),sl=class extends ei{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new rl[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let o=r[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new rl[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},yi=class extends sl{constructor(e){super(),this.type="Path",this.currentPoint=new pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new So(this.currentPoint.clone(),new pe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let s=new wo(this.currentPoint.clone(),new pe(e,t),new pe(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){let a=new Mo(this.currentPoint.clone(),new pe(e,t),new pe(i,r),new pe(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Bo(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,r,s,o,a,l),this}absellipse(e,t,i,r,s,o,a,l){let c=new Qs(e,t,i,r,s,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Gn=class extends yi{constructor(e){super(e),this.uuid=Gs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new yi().fromJSON(r))}return this}};function A0(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=tf(n,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(i&&(s=g0(n,e,s,t)),n.length>80*t){a=n[0],l=n[1];let u=a,d=l;for(let g=t;g<r;g+=t){let A=n[g],f=n[g+1];A<a&&(a=A),f<l&&(l=f),A>u&&(u=A),f>d&&(d=f)}c=Math.max(u-a,d-l),c=c!==0?32767/c:0}return To(s,o,t,a,l,c,0),o}function tf(n,e,t,i,r){let s;if(r===M0(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=ld(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=ld(o/i|0,n[o],n[o+1],s);return s&&Ns(s,s.next)&&(Do(s),s=s.next),s}function jr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Ns(t,t.next)||en(t.prev,t,t.next)===0)){if(Do(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function To(n,e,t,i,r,s,o){if(!n)return;!o&&s&&C0(n,i,r,s);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(s?d0(n,i,r,s):h0(n)){e.push(l.i,n.i,c.i),Do(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=f0(jr(n),e),To(n,e,t,i,r,s,2)):o===2&&p0(n,e,t,i,r,s):To(jr(n),e,t,i,r,s,1);break}}}function h0(n){let e=n.prev,t=n,i=n.next;if(en(e,t,i)>=0)return!1;let r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,c=i.y,u=Math.min(r,s,o),d=Math.min(a,l,c),g=Math.max(r,s,o),A=Math.max(a,l,c),f=i.next;for(;f!==e;){if(f.x>=u&&f.x<=g&&f.y>=d&&f.y<=A&&uo(r,a,s,l,o,c,f.x,f.y)&&en(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function d0(n,e,t,i){let r=n.prev,s=n,o=n.next;if(en(r,s,o)>=0)return!1;let a=r.x,l=s.x,c=o.x,u=r.y,d=s.y,g=o.y,A=Math.min(a,l,c),f=Math.min(u,d,g),E=Math.max(a,l,c),p=Math.max(u,d,g),h=Uu(A,f,e,t,i),I=Uu(E,p,e,t,i),C=n.prevZ,x=n.nextZ;for(;C&&C.z>=h&&x&&x.z<=I;){if(C.x>=A&&C.x<=E&&C.y>=f&&C.y<=p&&C!==r&&C!==o&&uo(a,u,l,d,c,g,C.x,C.y)&&en(C.prev,C,C.next)>=0||(C=C.prevZ,x.x>=A&&x.x<=E&&x.y>=f&&x.y<=p&&x!==r&&x!==o&&uo(a,u,l,d,c,g,x.x,x.y)&&en(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;C&&C.z>=h;){if(C.x>=A&&C.x<=E&&C.y>=f&&C.y<=p&&C!==r&&C!==o&&uo(a,u,l,d,c,g,C.x,C.y)&&en(C.prev,C,C.next)>=0)return!1;C=C.prevZ}for(;x&&x.z<=I;){if(x.x>=A&&x.x<=E&&x.y>=f&&x.y<=p&&x!==r&&x!==o&&uo(a,u,l,d,c,g,x.x,x.y)&&en(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function f0(n,e){let t=n;do{let i=t.prev,r=t.next.next;!Ns(i,r)&&rf(i,t,t.next,r)&&Ro(i,r)&&Ro(r,i)&&(e.push(i.i,t.i,r.i),Do(t),Do(t.next),t=n=r),t=t.next}while(t!==n);return jr(t)}function p0(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&b0(o,a)){let l=sf(o,a);o=jr(o,o.next),l=jr(l,l.next),To(o,e,t,i,r,s,0),To(l,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function g0(n,e,t,i){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*i,l=s<o-1?e[s+1]*i:n.length,c=tf(n,a,l,i,!1);c===c.next&&(c.steiner=!0),r.push(_0(c))}r.sort(m0);for(let s=0;s<r.length;s++)t=E0(r[s],t);return t}function m0(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function E0(n,e){let t=y0(n,e);if(!t)return e;let i=sf(t,n);return jr(i,i.next),jr(t,t.next)}function y0(n,e){let t=e,i=n.x,r=n.y,s=-1/0,o;if(Ns(n,t))return t;do{if(Ns(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let d=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>s&&(s=d,o=t.x<t.next.x?t:t.next,d===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&nf(r<c?i:s,r,l,c,r<c?s:i,r,t.x,t.y)){let d=Math.abs(r-t.y)/(i-t.x);Ro(t,n)&&(d<u||d===u&&(t.x>o.x||t.x===o.x&&I0(o,t)))&&(o=t,u=d)}t=t.next}while(t!==a);return o}function I0(n,e){return en(n.prev,n,e.prev)<0&&en(e.next,n,n.next)<0}function C0(n,e,t,i){let r=n;do r.z===0&&(r.z=Uu(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,x0(r)}function x0(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function Uu(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function _0(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function nf(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function uo(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&nf(n,e,t,i,r,s,o,a)}function b0(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!v0(n,e)&&(Ro(n,e)&&Ro(e,n)&&V0(n,e)&&(en(n.prev,n,e.prev)||en(n,e.prev,e))||Ns(n,e)&&en(n.prev,n,n.next)>0&&en(e.prev,e,e.next)>0)}function en(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Ns(n,e){return n.x===e.x&&n.y===e.y}function rf(n,e,t,i){let r=Ta(en(n,e,t)),s=Ta(en(n,e,i)),o=Ta(en(t,i,n)),a=Ta(en(t,i,e));return!!(r!==s&&o!==a||r===0&&Ba(n,t,e)||s===0&&Ba(n,i,e)||o===0&&Ba(t,n,i)||a===0&&Ba(t,e,i))}function Ba(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Ta(n){return n>0?1:n<0?-1:0}function v0(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&rf(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Ro(n,e){return en(n.prev,n,n.next)<0?en(n,e,n.next)>=0&&en(n,n.prev,e)>=0:en(n,e,n.prev)<0||en(n,n.next,e)<0}function V0(n,e){let t=n,i=!1,r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function sf(n,e){let t=ku(n.i,n.x,n.y),i=ku(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function ld(n,e,t,i){let r=ku(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Do(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function ku(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function M0(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}var Ou=class{static triangulate(e,t,i=2){return A0(e,t,i)}},Jr=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];cd(e),ud(i,e);let o=e.length;t.forEach(cd);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,ud(i,t[l]);let a=Ou.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function cd(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function ud(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var es=class n extends pn{constructor(e=new Gn([new pe(.5,.5),new pe(-.5,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new wt(r,3)),this.setAttribute("uv",new wt(s,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,g=t.bevelEnabled!==void 0?t.bevelEnabled:!0,A=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:A-.1,E=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,h=t.extrudePath,I=t.UVGenerator!==void 0?t.UVGenerator:S0,C,x=!1,b,m,y,_;if(h){C=h.getSpacedPoints(u),x=!0,g=!1;let re=h.isCatmullRomCurve3?h.closed:!1;b=h.computeFrenetFrames(u,re),m=new P,y=new P,_=new P}g||(p=0,A=0,f=0,E=0);let w=a.extractPoints(c),S=w.shape,B=w.holes;if(!Jr.isClockWise(S)){S=S.reverse();for(let re=0,me=B.length;re<me;re++){let ye=B[re];Jr.isClockWise(ye)&&(B[re]=ye.reverse())}}function N(re){let ye=10000000000000001e-36,Pe=re[0];for(let we=1;we<=re.length;we++){let tt=we%re.length,Ye=re[tt],at=Ye.x-Pe.x,ut=Ye.y-Pe.y,Z=at*at+ut*ut,T=Math.max(Math.abs(Ye.x),Math.abs(Ye.y),Math.abs(Pe.x),Math.abs(Pe.y)),Le=ye*T*T;if(Z<=Le){re.splice(tt,1),we--;continue}Pe=Ye}}N(S),B.forEach(N);let R=B.length,Q=S;for(let re=0;re<R;re++){let me=B[re];S=S.concat(me)}function V(re,me,ye){return me||lt("ExtrudeGeometry: vec does not exist"),re.clone().addScaledVector(me,ye)}let L=S.length;function z(re,me,ye){let Pe,we,tt,Ye=re.x-me.x,at=re.y-me.y,ut=ye.x-re.x,Z=ye.y-re.y,T=Ye*Ye+at*at,Le=Ye*Z-at*ut;if(Math.abs(Le)>Number.EPSILON){let he=Math.sqrt(T),Ge=Math.sqrt(ut*ut+Z*Z),se=me.x-at/he,nt=me.y+Ye/he,Se=ye.x-Z/Ge,Je=ye.y+ut/Ge,D=((Se-se)*Z-(Je-nt)*ut)/(Ye*Z-at*ut);Pe=se+Ye*D-re.x,we=nt+at*D-re.y;let v=Pe*Pe+we*we;if(v<=2)return new pe(Pe,we);tt=Math.sqrt(v/2)}else{let he=!1;Ye>Number.EPSILON?ut>Number.EPSILON&&(he=!0):Ye<-Number.EPSILON?ut<-Number.EPSILON&&(he=!0):Math.sign(at)===Math.sign(Z)&&(he=!0),he?(Pe=-at,we=Ye,tt=Math.sqrt(T)):(Pe=Ye,we=at,tt=Math.sqrt(T/2))}return new pe(Pe/tt,we/tt)}let H=[];for(let re=0,me=Q.length,ye=me-1,Pe=re+1;re<me;re++,ye++,Pe++)ye===me&&(ye=0),Pe===me&&(Pe=0),H[re]=z(Q[re],Q[ye],Q[Pe]);let X=[],K,Ae=H.concat();for(let re=0,me=R;re<me;re++){let ye=B[re];K=[];for(let Pe=0,we=ye.length,tt=we-1,Ye=Pe+1;Pe<we;Pe++,tt++,Ye++)tt===we&&(tt=0),Ye===we&&(Ye=0),K[Pe]=z(ye[Pe],ye[tt],ye[Ye]);X.push(K),Ae=Ae.concat(K)}let ve;if(p===0)ve=Jr.triangulateShape(Q,B);else{let re=[],me=[];for(let ye=0;ye<p;ye++){let Pe=ye/p,we=A*Math.cos(Pe*Math.PI/2),tt=f*Math.sin(Pe*Math.PI/2)+E;for(let Ye=0,at=Q.length;Ye<at;Ye++){let ut=V(Q[Ye],H[Ye],tt);qe(ut.x,ut.y,-we),Pe===0&&re.push(ut)}for(let Ye=0,at=R;Ye<at;Ye++){let ut=B[Ye];K=X[Ye];let Z=[];for(let T=0,Le=ut.length;T<Le;T++){let he=V(ut[T],K[T],tt);qe(he.x,he.y,-we),Pe===0&&Z.push(he)}Pe===0&&me.push(Z)}}ve=Jr.triangulateShape(re,me)}let Y=ve.length,ge=f+E;for(let re=0;re<L;re++){let me=g?V(S[re],Ae[re],ge):S[re];x?(y.copy(b.normals[0]).multiplyScalar(me.x),m.copy(b.binormals[0]).multiplyScalar(me.y),_.copy(C[0]).add(y).add(m),qe(_.x,_.y,_.z)):qe(me.x,me.y,0)}for(let re=1;re<=u;re++)for(let me=0;me<L;me++){let ye=g?V(S[me],Ae[me],ge):S[me];x?(y.copy(b.normals[re]).multiplyScalar(ye.x),m.copy(b.binormals[re]).multiplyScalar(ye.y),_.copy(C[re]).add(y).add(m),qe(_.x,_.y,_.z)):qe(ye.x,ye.y,d/u*re)}for(let re=p-1;re>=0;re--){let me=re/p,ye=A*Math.cos(me*Math.PI/2),Pe=f*Math.sin(me*Math.PI/2)+E;for(let we=0,tt=Q.length;we<tt;we++){let Ye=V(Q[we],H[we],Pe);qe(Ye.x,Ye.y,d+ye)}for(let we=0,tt=B.length;we<tt;we++){let Ye=B[we];K=X[we];for(let at=0,ut=Ye.length;at<ut;at++){let Z=V(Ye[at],K[at],Pe);x?qe(Z.x,Z.y+C[u-1].y,C[u-1].x+ye):qe(Z.x,Z.y,d+ye)}}}Te(),Fe();function Te(){let re=r.length/3;if(g){let me=0,ye=L*me;for(let Pe=0;Pe<Y;Pe++){let we=ve[Pe];gt(we[2]+ye,we[1]+ye,we[0]+ye)}me=u+p*2,ye=L*me;for(let Pe=0;Pe<Y;Pe++){let we=ve[Pe];gt(we[0]+ye,we[1]+ye,we[2]+ye)}}else{for(let me=0;me<Y;me++){let ye=ve[me];gt(ye[2],ye[1],ye[0])}for(let me=0;me<Y;me++){let ye=ve[me];gt(ye[0]+L*u,ye[1]+L*u,ye[2]+L*u)}}i.addGroup(re,r.length/3-re,0)}function Fe(){let re=r.length/3,me=0;_e(Q,me),me+=Q.length;for(let ye=0,Pe=B.length;ye<Pe;ye++){let we=B[ye];_e(we,me),me+=we.length}i.addGroup(re,r.length/3-re,1)}function _e(re,me){let ye=re.length;for(;--ye>=0;){let Pe=ye,we=ye-1;we<0&&(we=re.length-1);for(let tt=0,Ye=u+p*2;tt<Ye;tt++){let at=L*tt,ut=L*(tt+1),Z=me+Pe+at,T=me+we+at,Le=me+we+ut,he=me+Pe+ut;We(Z,T,Le,he)}}}function qe(re,me,ye){l.push(re),l.push(me),l.push(ye)}function gt(re,me,ye){et(re),et(me),et(ye);let Pe=r.length/3,we=I.generateTopUV(i,r,Pe-3,Pe-2,Pe-1);st(we[0]),st(we[1]),st(we[2])}function We(re,me,ye,Pe){et(re),et(me),et(Pe),et(me),et(ye),et(Pe);let we=r.length/3,tt=I.generateSideWallUV(i,r,we-6,we-3,we-2,we-1);st(tt[0]),st(tt[1]),st(tt[3]),st(tt[1]),st(tt[2]),st(tt[3])}function et(re){r.push(l[re*3+0]),r.push(l[re*3+1]),r.push(l[re*3+2])}function st(re){s.push(re.x),s.push(re.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return w0(t,i,e)}static fromJSON(e,t){let i=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];i.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new rl[r.type]().fromJSON(r)),new n(i,e.options)}},S0={generateTopUV:function(n,e,t,i,r){let s=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[r*3],u=e[r*3+1];return[new pe(s,o),new pe(a,l),new pe(c,u)]},generateSideWallUV:function(n,e,t,i,r,s){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],d=e[i*3+2],g=e[r*3],A=e[r*3+1],f=e[r*3+2],E=e[s*3],p=e[s*3+1],h=e[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new pe(o,1-l),new pe(c,1-d),new pe(g,1-f),new pe(E,1-h)]:[new pe(a,1-l),new pe(u,1-d),new pe(A,1-f),new pe(p,1-h)]}};function w0(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var wi=class n extends pn{constructor(e=[new pe(0,-.5),new pe(.5,0),new pe(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=Ct(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],u=1/t,d=new P,g=new pe,A=new P,f=new P,E=new P,p=0,h=0;for(let I=0;I<=e.length-1;I++)switch(I){case 0:p=e[I+1].x-e[I].x,h=e[I+1].y-e[I].y,A.x=h*1,A.y=-p,A.z=h*0,E.copy(A),A.normalize(),l.push(A.x,A.y,A.z);break;case e.length-1:E.normalize(),l.push(E.x,E.y,E.z);break;default:p=e[I+1].x-e[I].x,h=e[I+1].y-e[I].y,A.x=h*1,A.y=-p,A.z=h*0,f.copy(A),A.x+=E.x,A.y+=E.y,A.z+=E.z,A.normalize(),l.push(A.x,A.y,A.z),E.copy(f)}for(let I=0;I<=t;I++){let C=i+I*u*r,x=Math.sin(C),b=Math.cos(C);for(let m=0;m<=e.length-1;m++){d.x=e[m].x*x,d.y=e[m].y,d.z=e[m].x*b,o.push(d.x,d.y,d.z),g.x=I/t,g.y=m/(e.length-1),a.push(g.x,g.y);let y=l[3*m+0]*x,_=l[3*m+1],w=l[3*m+0]*b;c.push(y,_,w)}}for(let I=0;I<t;I++)for(let C=0;C<e.length-1;C++){let x=C+I*e.length,b=x,m=x+e.length,y=x+e.length+1,_=x+1;s.push(b,m,_),s.push(y,_,m)}this.setIndex(s),this.setAttribute("position",new wt(o,3)),this.setAttribute("uv",new wt(a,2)),this.setAttribute("normal",new wt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var ts=class n extends pn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,d=e/a,g=t/l,A=[],f=[],E=[],p=[];for(let h=0;h<u;h++){let I=h*g-o;for(let C=0;C<c;C++){let x=C*d-s;f.push(x,-I,0),E.push(0,0,1),p.push(C/a),p.push(1-h/l)}}for(let h=0;h<l;h++)for(let I=0;I<a;I++){let C=I+c*h,x=I+c*(h+1),b=I+1+c*(h+1),m=I+1+c*h;A.push(C,x,m),A.push(x,b,m)}this.setIndex(A),this.setAttribute("position",new wt(f,3)),this.setAttribute("normal",new wt(E,3)),this.setAttribute("uv",new wt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Lo=class n extends pn{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);let a=[],l=[],c=[],u=[],d=e,g=(t-e)/r,A=new P,f=new pe;for(let E=0;E<=r;E++){for(let p=0;p<=i;p++){let h=s+p/i*o;A.x=d*Math.cos(h),A.y=d*Math.sin(h),l.push(A.x,A.y,A.z),c.push(0,0,1),f.x=(A.x/t+1)/2,f.y=(A.y/t+1)/2,u.push(f.x,f.y)}d+=g}for(let E=0;E<r;E++){let p=E*(i+1);for(let h=0;h<i;h++){let I=h+p,C=I,x=I+i+1,b=I+i+2,m=I+1;a.push(C,x,m),a.push(x,b,m)}}this.setIndex(a),this.setAttribute("position",new wt(l,3)),this.setAttribute("normal",new wt(c,3)),this.setAttribute("uv",new wt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var vn=class n extends pn{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],d=new P,g=new P,A=[],f=[],E=[],p=[];for(let h=0;h<=i;h++){let I=[],C=h/i,x=o+C*a,b=e*Math.cos(x),m=Math.sqrt(e*e-b*b),y=0;h===0&&o===0?y=.5/t:h===i&&l===Math.PI&&(y=-.5/t);for(let _=0;_<=t;_++){let w=_/t,S=r+w*s;d.x=-m*Math.cos(S),d.y=b,d.z=m*Math.sin(S),f.push(d.x,d.y,d.z),g.copy(d).normalize(),E.push(g.x,g.y,g.z),p.push(w+y,1-C),I.push(c++)}u.push(I)}for(let h=0;h<i;h++)for(let I=0;I<t;I++){let C=u[h][I+1],x=u[h][I],b=u[h+1][I],m=u[h+1][I+1];(h!==0||o>0)&&A.push(C,x,m),(h!==i-1||l<Math.PI)&&A.push(x,b,m)}this.setIndex(A),this.setAttribute("position",new wt(f,3)),this.setAttribute("normal",new wt(E,3)),this.setAttribute("uv",new wt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Nt=class n extends pn{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);let l=[],c=[],u=[],d=[],g=new P,A=new P,f=new P;for(let E=0;E<=i;E++){let p=o+E/i*a;for(let h=0;h<=r;h++){let I=h/r*s;A.x=(e+t*Math.cos(p))*Math.cos(I),A.y=(e+t*Math.cos(p))*Math.sin(I),A.z=t*Math.sin(p),c.push(A.x,A.y,A.z),g.x=e*Math.cos(I),g.y=e*Math.sin(I),f.subVectors(A,g).normalize(),u.push(f.x,f.y,f.z),d.push(h/r),d.push(E/i)}}for(let E=1;E<=i;E++)for(let p=1;p<=r;p++){let h=(r+1)*E+p-1,I=(r+1)*(E-1)+p-1,C=(r+1)*(E-1)+p,x=(r+1)*E+p;l.push(h,I,x),l.push(I,C,x)}this.setIndex(l),this.setAttribute("position",new wt(c,3)),this.setAttribute("normal",new wt(u,3)),this.setAttribute("uv",new wt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var vr=class n extends pn{constructor(e=new $r(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new P,l=new P,c=new pe,u=new P,d=[],g=[],A=[],f=[];E(),this.setIndex(f),this.setAttribute("position",new wt(d,3)),this.setAttribute("normal",new wt(g,3)),this.setAttribute("uv",new wt(A,2));function E(){for(let C=0;C<t;C++)p(C);p(s===!1?t:0),I(),h()}function p(C){u=e.getPointAt(C/t,u);let x=o.normals[C],b=o.binormals[C];for(let m=0;m<=r;m++){let y=m/r*Math.PI*2,_=Math.sin(y),w=-Math.cos(y);l.x=w*x.x+_*b.x,l.y=w*x.y+_*b.y,l.z=w*x.z+_*b.z,l.normalize(),g.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,d.push(a.x,a.y,a.z)}}function h(){for(let C=1;C<=t;C++)for(let x=1;x<=r;x++){let b=(r+1)*(C-1)+(x-1),m=(r+1)*C+(x-1),y=(r+1)*C+x,_=(r+1)*(C-1)+x;f.push(b,m,_),f.push(m,y,_)}}function I(){for(let C=0;C<=t;C++)for(let x=0;x<=r;x++)c.x=C/t,c.y=x/r,A.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new rl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function os(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(Ad(r))r.isRenderTargetTexture?(rt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Ad(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Nn(n){let e={};for(let t=0;t<n.length;t++){let i=os(n[t]);for(let r in i)e[r]=i[r]}return e}function Ad(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function B0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function yA(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Vt.workingColorSpace}var of={clone:os,merge:Nn},T0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,R0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xn=class extends Kr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=T0,this.fragmentShader=R0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=os(e.uniforms),this.uniformsGroups=B0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new xt().setHex(r.value);break;case"v2":this.uniforms[i].value=new pe().fromArray(r.value);break;case"v3":this.uniforms[i].value=new P().fromArray(r.value);break;case"v4":this.uniforms[i].value=new tn().fromArray(r.value);break;case"m3":this.uniforms[i].value=new At().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Qt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ol=class extends Xn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var al=class extends Kr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ll=class extends Kr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Vs(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Ra(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Vr=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},cl=class extends Vr{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nu,endingEnd:Nu}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Fu:s=e,a=2*t-i;break;case Pu:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Fu:o=e,l=2*i-t;break;case Pu:o=1,l=i+r[1]-r[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,g=this._weightPrev,A=this._weightNext,f=(i-t)/(r-t),E=f*f,p=E*f,h=-g*p+2*g*E-g*f,I=(1+g)*p+(-1.5-2*g)*E+(-.5+g)*f+1,C=(-1-A)*p+(1.5+A)*E+.5*f,x=A*p-A*E;for(let b=0;b!==a;++b)s[b]=h*o[u+b]+I*o[c+b]+C*o[l+b]+x*o[d+b];return s}},ul=class extends Vr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(r-t),d=1-u;for(let g=0;g!==a;++g)s[g]=o[c+g]*d+o[l+g]*u;return s}},Al=class extends Vr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},hl=class extends Vr{interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,d=this.outTangents;if(!u||!d){let f=(i-t)/(r-t),E=1-f;for(let p=0;p!==a;++p)s[p]=o[c+p]*E+o[l+p]*f;return s}let g=a*2,A=e-1;for(let f=0;f!==a;++f){let E=o[c+f],p=o[l+f],h=A*g+f*2,I=d[h],C=d[h+1],x=e*g+f*2,b=u[x],m=u[x+1],y=L0(i,t,I,b,r);s[f]=af(y,E,C,m,p)}return s}};function af(n,e,t,i,r){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*r}function D0(n,e,t,i,r){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(r-i)}function L0(n,e,t,i,r){let s=(n-e)/(r-e);for(let o=0;o<8;o++){let a=af(s,e,t,i,r)-n;if(Math.abs(a)<1e-10)break;let l=D0(s,e,t,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var ti=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Vs(t,this.TimeBufferType),this.values=Vs(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Vs(e.times,Array),values:Vs(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),Ra(e.settings)&&(i.settings={inTangents:Vs(e.settings.inTangents,Array),outTangents:Vs(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ul(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new hl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case po:t=this.InterpolantFactoryMethodDiscrete;break;case Wa:t=this.InterpolantFactoryMethodLinear;break;case Qa:t=this.InterpolantFactoryMethodSmooth;break;case Qu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return rt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return po;case this.InterpolantFactoryMethodLinear:return Wa;case this.InterpolantFactoryMethodSmooth:return Qa;case this.InterpolantFactoryMethodBezier:return Qu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;Ra(this.settings)&&(hd(this.settings.inTangents,e),hd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;Ra(this.settings)&&(dd(this.settings.inTangents,e),dd(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(lt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(lt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){lt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){lt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&Nm(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){lt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Qa,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let d=a*i,g=d-i,A=d+i;for(let f=0;f!==i;++f){let E=t[d+f];if(E!==t[g+f]||E!==t[A+f]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*i,g=o*i;for(let A=0;A!==i;++A)t[g+A]=t[d+A]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,Ra(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function hd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function dd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}ti.prototype.ValueTypeName="";ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=Wa;var Mr=class extends ti{constructor(e,t,i){super(e,t,i)}};Mr.prototype.ValueTypeName="bool";Mr.prototype.ValueBufferType=Array;Mr.prototype.DefaultInterpolation=po;Mr.prototype.InterpolantFactoryMethodLinear=void 0;Mr.prototype.InterpolantFactoryMethodSmooth=void 0;var dl=class extends ti{constructor(e,t,i,r){super(e,t,i,r)}};dl.prototype.ValueTypeName="color";var fl=class extends ti{constructor(e,t,i,r){super(e,t,i,r)}};fl.prototype.ValueTypeName="number";var pl=class extends Vr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)Rn.slerpFlat(s,0,o,c-a,o,c,l);return s}},Qo=class extends ti{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new pl(this.times,this.values,this.getValueSize(),e)}};Qo.prototype.ValueTypeName="quaternion";Qo.prototype.InterpolantFactoryMethodSmooth=void 0;var Sr=class extends ti{constructor(e,t,i){super(e,t,i)}};Sr.prototype.ValueTypeName="string";Sr.prototype.ValueBufferType=Array;Sr.prototype.DefaultInterpolation=po;Sr.prototype.InterpolantFactoryMethodLinear=void 0;Sr.prototype.InterpolantFactoryMethodSmooth=void 0;var gl=class extends ti{constructor(e,t,i,r){super(e,t,i,r)}};gl.prototype.ValueTypeName="vector";var ml=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,g=c.length;d<g;d+=2){let A=c[d],f=c[d+1];if(A.global&&(A.lastIndex=0),A.test(u))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},lf=new ml,El=class{constructor(e){this.manager=e!==void 0?e:lf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};El.DEFAULT_MATERIAL_NAME="__DEFAULT";var Da=new P,La=new Rn,Vi=new P,ns=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qt,this.projectionMatrix=new Qt,this.projectionMatrixInverse=new Qt,this.coordinateSystem=si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Da,La,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Da,La,Vi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Da,La,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Da,La,Vi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ir=new P,fd=new pe,pd=new pe,kn=class extends ns{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ya*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Au*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ya*2*Math.atan(Math.tan(Au*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ir.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ir.x,Ir.y).multiplyScalar(-e/Ir.z),Ir.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ir.x,Ir.y).multiplyScalar(-e/Ir.z)}getViewSize(e,t){return this.getViewBounds(e,fd,pd),t.subVectors(pd,fd)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Au*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var yl=class extends ns{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Ms=-90,Ss=1,Fs=class extends ln{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new kn(Ms,Ss,e,t);r.layers=this.layers,this.add(r);let s=new kn(Ms,Ss,e,t);s.layers=this.layers,this.add(s);let o=new kn(Ms,Ss,e,t);o.layers=this.layers,this.add(o);let a=new kn(Ms,Ss,e,t);a.layers=this.layers,this.add(a);let l=new kn(Ms,Ss,e,t);l.layers=this.layers,this.add(l);let c=new kn(Ms,Ss,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===si)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Eo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,d=e.getRenderTarget(),g=e.getActiveCubeFace(),A=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let E=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=E,e.setRenderTarget(i,5,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,g,A),e.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},Il=class extends kn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var IA="\\[\\]\\.:\\/",Q0=new RegExp("["+IA+"]","g"),CA="[^"+IA+"]",N0="[^"+IA.replace("\\.","")+"]",F0=/((?:WC+[\/:])*)/.source.replace("WC",CA),P0=/(WCOD+)?/.source.replace("WCOD",N0),U0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",CA),k0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",CA),O0=new RegExp("^"+F0+P0+U0+k0+"$"),G0=["material","materials","bones","map"],Gu=class{constructor(e,t,i){let r=i||qt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},qt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Q0,"")}static parseTrackName(e){let t=O0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);G0.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){rt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){lt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){lt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){lt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){lt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){lt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;lt("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};qt.Composite=Gu;qt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};qt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};qt.prototype.GetterByBindingType=[qt.prototype._getValue_direct,qt.prototype._getValue_array,qt.prototype._getValue_arrayElement,qt.prototype._getValue_toArray];qt.prototype.SetterByBindingTypeAndVersioning=[[qt.prototype._setValue_direct,qt.prototype._setValue_direct_setNeedsUpdate,qt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_array,qt.prototype._setValue_array_setNeedsUpdate,qt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_arrayElement,qt.prototype._setValue_arrayElement_setNeedsUpdate,qt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_fromArray,qt.prototype._setValue_fromArray_setNeedsUpdate,qt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Bv=new Float32Array(1);var MA=class MA{constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};MA.prototype.isMatrix2=!0;var Hu=MA;function xA(n,e,t,i){let r=H0(i);switch(t){case cA:return n*e;case AA:return n*e/r.components*r.byteLength;case Sl:return n*e/r.components*r.byteLength;case Br:return n*e*2/r.components*r.byteLength;case wl:return n*e*2/r.components*r.byteLength;case uA:return n*e*3/r.components*r.byteLength;case xi:return n*e*4/r.components*r.byteLength;case Bl:return n*e*4/r.components*r.byteLength;case Po:case Uo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ko:case Oo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Rl:case Ll:return Math.max(n,16)*Math.max(e,8)/4;case Tl:case Dl:return Math.max(n,8)*Math.max(e,8)/2;case Ql:case Nl:case Pl:case Ul:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Fl:case Go:case kl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ol:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Gl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Hl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case zl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ql:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Wl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Yl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Jl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Xl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Kl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Zl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case $l:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case jl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ec:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case tc:case nc:case ic:return Math.ceil(n/4)*Math.ceil(e/4)*16;case rc:case sc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ho:case oc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function H0(n){switch(n){case Qn:case sA:return{byteLength:1,components:1};case Os:case oA:case Ci:return{byteLength:2,components:1};case Vl:case Ml:return{byteLength:2,components:4};case Ii:case vl:case ni:return{byteLength:4,components:1};case aA:case lA:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?rt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Bf(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function $0(n){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,d=c.byteLength,g=n.createBuffer();n.bindBuffer(l,g),n.bufferData(l,c,u),a.onUploadCallback();let A;if(c instanceof Float32Array)A=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)A=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?A=n.HALF_FLOAT:A=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)A=n.SHORT;else if(c instanceof Uint32Array)A=n.UNSIGNED_INT;else if(c instanceof Int32Array)A=n.INT;else if(c instanceof Int8Array)A=n.BYTE;else if(c instanceof Uint8Array)A=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)A=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:g,type:A,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){let u=l.array,d=l.updateRanges;if(n.bindBuffer(c,a),d.length===0)n.bufferSubData(c,0,u);else{d.sort((A,f)=>A.start-f.start);let g=0;for(let A=1;A<d.length;A++){let f=d[g],E=d[A];E.start<=f.start+f.count+1?f.count=Math.max(f.count,E.start+E.count-f.start):(++g,d[g]=E)}d.length=g+1;for(let A=0,f=d.length;A<f;A++){let E=d[A];n.bufferSubData(c,E.start*u.BYTES_PER_ELEMENT,u,E.start,E.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var j0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,eE=`#ifdef USE_ALPHAHASH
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
#endif`,tE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,iE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sE=`#ifdef USE_AOMAP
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
#endif`,oE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,aE=`#ifdef USE_BATCHING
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
#endif`,lE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,uE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,AE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hE=`#ifdef USE_IRIDESCENCE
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
#endif`,dE=`#ifdef USE_BUMPMAP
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
#endif`,fE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,EE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,yE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,IE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,CE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,xE=`#define PI 3.141592653589793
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
} // validated`,_E=`vec3 transformedNormal = objectNormal;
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
#endif`,bE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,VE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ME=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,SE="gl_FragColor = linearToOutputTexel( gl_FragColor );",wE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,BE=`#ifdef USE_ENVMAP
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
#endif`,TE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,RE=`#ifdef USE_ENVMAP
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
#endif`,DE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,LE=`#ifdef USE_ENVMAP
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
#endif`,QE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,NE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,FE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,PE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,UE=`#ifdef USE_GRADIENTMAP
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
}`,kE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,OE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,GE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,HE=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,zE=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,qE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,WE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,YE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,JE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,XE=`PhysicalMaterial material;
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
#endif`,KE=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
}`,ZE=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,$E=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,jE=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ey=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,ty=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ny=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,iy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ry=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,oy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ay=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ly=`#if defined( USE_POINTS_UV )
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
#endif`,cy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,uy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ay=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hy=`#if defined( USE_MORPHCOLORS )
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
#endif`,dy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fy=`#ifdef USE_MORPHTARGETS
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
#endif`,py=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,my=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ey=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Iy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Cy=`#ifdef USE_NORMALMAP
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
#endif`,xy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_y=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,by=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,My=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Sy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,By=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ty=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ry=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Dy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ly=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ny=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fy=`float getShadowMask() {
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
}`,Py=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Uy=`#ifdef USE_SKINNING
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
#endif`,ky=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Oy=`#ifdef USE_SKINNING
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
#endif`,Gy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wy=`#ifdef USE_TRANSMISSION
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
#endif`,Yy=`#ifdef USE_TRANSMISSION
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
#endif`,Jy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ky=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$y=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jy=`uniform sampler2D t2D;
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
}`,e1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t1=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r1=`#include <common>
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
}`,s1=`#if DEPTH_PACKING == 3200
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
}`,o1=`#define DISTANCE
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
}`,a1=`#define DISTANCE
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
}`,l1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,c1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u1=`uniform float scale;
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
}`,A1=`uniform vec3 diffuse;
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
}`,h1=`#include <common>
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
}`,d1=`uniform vec3 diffuse;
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
}`,f1=`#define LAMBERT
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
}`,p1=`#define LAMBERT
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
}`,g1=`#define MATCAP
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
}`,m1=`#define MATCAP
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
}`,E1=`#define NORMAL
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
}`,y1=`#define NORMAL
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
}`,I1=`#define PHONG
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
}`,C1=`#define PHONG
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
}`,x1=`#define STANDARD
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
}`,_1=`#define STANDARD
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
}`,b1=`#define TOON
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
}`,v1=`#define TOON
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
}`,V1=`uniform float size;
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
}`,M1=`uniform vec3 diffuse;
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
}`,S1=`#include <common>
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
}`,w1=`uniform vec3 color;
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
}`,B1=`uniform float rotation;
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
}`,T1=`uniform vec3 diffuse;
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
}`,yt={alphahash_fragment:j0,alphahash_pars_fragment:eE,alphamap_fragment:tE,alphamap_pars_fragment:nE,alphatest_fragment:iE,alphatest_pars_fragment:rE,aomap_fragment:sE,aomap_pars_fragment:oE,batching_pars_vertex:aE,batching_vertex:lE,begin_vertex:cE,beginnormal_vertex:uE,bsdfs:AE,iridescence_fragment:hE,bumpmap_pars_fragment:dE,clipping_planes_fragment:fE,clipping_planes_pars_fragment:pE,clipping_planes_pars_vertex:gE,clipping_planes_vertex:mE,color_fragment:EE,color_pars_fragment:yE,color_pars_vertex:IE,color_vertex:CE,common:xE,defaultnormal_vertex:_E,displacementmap_pars_vertex:bE,displacementmap_vertex:vE,emissivemap_fragment:VE,emissivemap_pars_fragment:ME,colorspace_fragment:SE,colorspace_pars_fragment:wE,envmap_fragment:BE,envmap_common_pars_fragment:TE,envmap_pars_fragment:RE,envmap_pars_vertex:DE,envmap_physical_pars_fragment:zE,envmap_vertex:LE,fog_vertex:QE,fog_pars_vertex:NE,fog_fragment:FE,fog_pars_fragment:PE,gradientmap_pars_fragment:UE,lightmap_pars_fragment:kE,lights_lambert_fragment:OE,lights_lambert_pars_fragment:GE,lights_pars_begin:HE,lights_toon_fragment:qE,lights_toon_pars_fragment:WE,lights_phong_fragment:YE,lights_phong_pars_fragment:JE,lights_physical_fragment:XE,lights_physical_pars_fragment:KE,lights_fragment_begin:ZE,lights_fragment_maps:$E,lights_fragment_end:jE,lightprobes_pars_fragment:ey,logdepthbuf_fragment:ty,logdepthbuf_pars_fragment:ny,logdepthbuf_pars_vertex:iy,logdepthbuf_vertex:ry,map_fragment:sy,map_pars_fragment:oy,map_particle_fragment:ay,map_particle_pars_fragment:ly,metalnessmap_fragment:cy,metalnessmap_pars_fragment:uy,morphinstance_vertex:Ay,morphcolor_vertex:hy,morphnormal_vertex:dy,morphtarget_pars_vertex:fy,morphtarget_vertex:py,normal_fragment_begin:gy,normal_fragment_maps:my,normal_pars_fragment:Ey,normal_pars_vertex:yy,normal_vertex:Iy,normalmap_pars_fragment:Cy,clearcoat_normal_fragment_begin:xy,clearcoat_normal_fragment_maps:_y,clearcoat_pars_fragment:by,iridescence_pars_fragment:vy,opaque_fragment:Vy,packing:My,premultiplied_alpha_fragment:Sy,project_vertex:wy,dithering_fragment:By,dithering_pars_fragment:Ty,roughnessmap_fragment:Ry,roughnessmap_pars_fragment:Dy,shadowmap_pars_fragment:Ly,shadowmap_pars_vertex:Qy,shadowmap_vertex:Ny,shadowmask_pars_fragment:Fy,skinbase_vertex:Py,skinning_pars_vertex:Uy,skinning_vertex:ky,skinnormal_vertex:Oy,specularmap_fragment:Gy,specularmap_pars_fragment:Hy,tonemapping_fragment:zy,tonemapping_pars_fragment:qy,transmission_fragment:Wy,transmission_pars_fragment:Yy,uv_pars_fragment:Jy,uv_pars_vertex:Xy,uv_vertex:Ky,worldpos_vertex:Zy,background_vert:$y,background_frag:jy,backgroundCube_vert:e1,backgroundCube_frag:t1,cube_vert:n1,cube_frag:i1,depth_vert:r1,depth_frag:s1,distance_vert:o1,distance_frag:a1,equirect_vert:l1,equirect_frag:c1,linedashed_vert:u1,linedashed_frag:A1,meshbasic_vert:h1,meshbasic_frag:d1,meshlambert_vert:f1,meshlambert_frag:p1,meshmatcap_vert:g1,meshmatcap_frag:m1,meshnormal_vert:E1,meshnormal_frag:y1,meshphong_vert:I1,meshphong_frag:C1,meshphysical_vert:x1,meshphysical_frag:_1,meshtoon_vert:b1,meshtoon_frag:v1,points_vert:V1,points_frag:M1,shadow_vert:S1,shadow_frag:w1,sprite_vert:B1,sprite_frag:T1},ke={common:{diffuse:{value:new xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new At},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new At}},envmap:{envMap:{value:null},envMapRotation:{value:new At},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new At}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new At}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new At},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new At},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new At},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new At}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new At}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new At}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0},uvTransform:{value:new At}},sprite:{diffuse:{value:new xt(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new At},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0}}},Di={basic:{uniforms:Nn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:yt.meshbasic_vert,fragmentShader:yt.meshbasic_frag},lambert:{uniforms:Nn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new xt(0)},envMapIntensity:{value:1}}]),vertexShader:yt.meshlambert_vert,fragmentShader:yt.meshlambert_frag},phong:{uniforms:Nn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new xt(0)},specular:{value:new xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:yt.meshphong_vert,fragmentShader:yt.meshphong_frag},standard:{uniforms:Nn([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag},toon:{uniforms:Nn([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new xt(0)}}]),vertexShader:yt.meshtoon_vert,fragmentShader:yt.meshtoon_frag},matcap:{uniforms:Nn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:yt.meshmatcap_vert,fragmentShader:yt.meshmatcap_frag},points:{uniforms:Nn([ke.points,ke.fog]),vertexShader:yt.points_vert,fragmentShader:yt.points_frag},dashed:{uniforms:Nn([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:yt.linedashed_vert,fragmentShader:yt.linedashed_frag},depth:{uniforms:Nn([ke.common,ke.displacementmap]),vertexShader:yt.depth_vert,fragmentShader:yt.depth_frag},normal:{uniforms:Nn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:yt.meshnormal_vert,fragmentShader:yt.meshnormal_frag},sprite:{uniforms:Nn([ke.sprite,ke.fog]),vertexShader:yt.sprite_vert,fragmentShader:yt.sprite_frag},background:{uniforms:{uvTransform:{value:new At},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:yt.background_vert,fragmentShader:yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new At}},vertexShader:yt.backgroundCube_vert,fragmentShader:yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:yt.cube_vert,fragmentShader:yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:yt.equirect_vert,fragmentShader:yt.equirect_frag},distance:{uniforms:Nn([ke.common,ke.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:yt.distance_vert,fragmentShader:yt.distance_frag},shadow:{uniforms:Nn([ke.lights,ke.fog,{color:{value:new xt(0)},opacity:{value:1}}]),vertexShader:yt.shadow_vert,fragmentShader:yt.shadow_frag}};Di.physical={uniforms:Nn([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new At},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new At},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new At},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new At},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new At},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new At},sheen:{value:0},sheenColor:{value:new xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new At},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new At},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new At},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new At},attenuationDistance:{value:0},attenuationColor:{value:new xt(0)},specularColor:{value:new xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new At},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new At},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new At}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag};var ac={r:0,b:0,g:0},R1=new Qt,Tf=new At;Tf.set(-1,0,0,0,1,0,0,0,1);function D1(n,e,t,i,r,s){let o=new xt(0),a=r===!0?0:1,l,c,u=null,d=0,g=null;function A(I){let C=I.isScene===!0?I.background:null;if(C&&C.isTexture){let x=I.backgroundBlurriness>0;C=e.get(C,x)}return C}function f(I){let C=!1,x=A(I);x===null?p(o,a):x&&x.isColor&&(p(x,1),C=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,s):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||C)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function E(I,C){let x=A(C);x&&x.isCubeTexture?(c===void 0&&(c=new Ln(new bn(1,1,1),new Xn({name:"BackgroundCubeMaterial",uniforms:os(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,m,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(R1.makeRotationFromEuler(C.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Tf),c.material.toneMapped=Vt.getTransfer(x.colorSpace)!==Lt,(u!==x||d!==x.version||g!==n.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,g=n.toneMapping),c.layers.enableAll(),I.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Ln(new ts(2,2),new Xn({name:"BackgroundMaterial",uniforms:os(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:wr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,l.material.toneMapped=Vt.getTransfer(x.colorSpace)!==Lt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||g!==n.toneMapping)&&(l.material.needsUpdate=!0,u=x,d=x.version,g=n.toneMapping),l.layers.enableAll(),I.unshift(l,l.geometry,l.material,0,0,null))}function p(I,C){I.getRGB(ac,yA(n)),t.buffers.color.setClear(ac.r,ac.g,ac.b,C,s)}function h(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(I,C=1){o.set(I),a=C,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(I){a=I,p(o,a)},render:f,addToRenderList:E,dispose:h}}function L1(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=g(null),s=r,o=!1;function a(B,U,N,R,Q){let V=!1,L=d(B,R,N,U);s!==L&&(s=L,c(s.object)),V=A(B,R,N,Q),V&&f(B,R,N,Q),Q!==null&&e.update(Q,n.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,x(B,U,N,R),Q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(Q).buffer))}function l(){return n.createVertexArray()}function c(B){return n.bindVertexArray(B)}function u(B){return n.deleteVertexArray(B)}function d(B,U,N,R){let Q=R.wireframe===!0,V=i[U.id];V===void 0&&(V={},i[U.id]=V);let L=B.isInstancedMesh===!0?B.id:0,z=V[L];z===void 0&&(z={},V[L]=z);let H=z[N.id];H===void 0&&(H={},z[N.id]=H);let X=H[Q];return X===void 0&&(X=g(l()),H[Q]=X),X}function g(B){let U=[],N=[],R=[];for(let Q=0;Q<t;Q++)U[Q]=0,N[Q]=0,R[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:N,attributeDivisors:R,object:B,attributes:{},index:null}}function A(B,U,N,R){let Q=s.attributes,V=U.attributes,L=0,z=N.getAttributes();for(let H in z)if(z[H].location>=0){let K=Q[H],Ae=V[H];if(Ae===void 0&&(H==="instanceMatrix"&&B.instanceMatrix&&(Ae=B.instanceMatrix),H==="instanceColor"&&B.instanceColor&&(Ae=B.instanceColor)),K===void 0||K.attribute!==Ae||Ae&&K.data!==Ae.data)return!0;L++}return s.attributesNum!==L||s.index!==R}function f(B,U,N,R){let Q={},V=U.attributes,L=0,z=N.getAttributes();for(let H in z)if(z[H].location>=0){let K=V[H];K===void 0&&(H==="instanceMatrix"&&B.instanceMatrix&&(K=B.instanceMatrix),H==="instanceColor"&&B.instanceColor&&(K=B.instanceColor));let Ae={};Ae.attribute=K,K&&K.data&&(Ae.data=K.data),Q[H]=Ae,L++}s.attributes=Q,s.attributesNum=L,s.index=R}function E(){let B=s.newAttributes;for(let U=0,N=B.length;U<N;U++)B[U]=0}function p(B){h(B,0)}function h(B,U){let N=s.newAttributes,R=s.enabledAttributes,Q=s.attributeDivisors;N[B]=1,R[B]===0&&(n.enableVertexAttribArray(B),R[B]=1),Q[B]!==U&&(n.vertexAttribDivisor(B,U),Q[B]=U)}function I(){let B=s.newAttributes,U=s.enabledAttributes;for(let N=0,R=U.length;N<R;N++)U[N]!==B[N]&&(n.disableVertexAttribArray(N),U[N]=0)}function C(B,U,N,R,Q,V,L){L===!0?n.vertexAttribIPointer(B,U,N,Q,V):n.vertexAttribPointer(B,U,N,R,Q,V)}function x(B,U,N,R){E();let Q=R.attributes,V=N.getAttributes(),L=U.defaultAttributeValues;for(let z in V){let H=V[z];if(H.location>=0){let X=Q[z];if(X===void 0&&(z==="instanceMatrix"&&B.instanceMatrix&&(X=B.instanceMatrix),z==="instanceColor"&&B.instanceColor&&(X=B.instanceColor)),X!==void 0){let K=X.normalized,Ae=X.itemSize,ve=e.get(X);if(ve===void 0)continue;let Y=ve.buffer,ge=ve.type,Te=ve.bytesPerElement,Fe=ge===n.INT||ge===n.UNSIGNED_INT||X.gpuType===vl;if(X.isInterleavedBufferAttribute){let _e=X.data,qe=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,gt=X.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let We=0;We<H.locationSize;We++)h(H.location+We,_e.meshPerAttribute);B.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let We=0;We<H.locationSize;We++)p(H.location+We);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let We=0;We<H.locationSize;We++)C(H.location+We,Ae/H.locationSize,ge,K,qe*Te,(gt+Ae/H.locationSize*We)*Te,Fe)}else{if(X.isInstancedBufferAttribute){for(let _e=0;_e<H.locationSize;_e++)h(H.location+_e,X.meshPerAttribute);B.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let _e=0;_e<H.locationSize;_e++)p(H.location+_e);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let _e=0;_e<H.locationSize;_e++)C(H.location+_e,Ae/H.locationSize,ge,K,Ae*Te,Ae/H.locationSize*_e*Te,Fe)}}else if(L!==void 0){let K=L[z];if(K!==void 0)switch(K.length){case 2:n.vertexAttrib2fv(H.location,K);break;case 3:n.vertexAttrib3fv(H.location,K);break;case 4:n.vertexAttrib4fv(H.location,K);break;default:n.vertexAttrib1fv(H.location,K)}}}}I()}function b(){w();for(let B in i){let U=i[B];for(let N in U){let R=U[N];for(let Q in R){let V=R[Q];for(let L in V)u(V[L].object),delete V[L];delete R[Q]}}delete i[B]}}function m(B){if(i[B.id]===void 0)return;let U=i[B.id];for(let N in U){let R=U[N];for(let Q in R){let V=R[Q];for(let L in V)u(V[L].object),delete V[L];delete R[Q]}}delete i[B.id]}function y(B){for(let U in i){let N=i[U];for(let R in N){let Q=N[R];if(Q[B.id]===void 0)continue;let V=Q[B.id];for(let L in V)u(V[L].object),delete V[L];delete Q[B.id]}}}function _(B){for(let U in i){let N=i[U],R=B.isInstancedMesh===!0?B.id:0,Q=N[R];if(Q!==void 0){for(let V in Q){let L=Q[V];for(let z in L)u(L[z].object),delete L[z];delete Q[V]}delete N[R],Object.keys(N).length===0&&delete i[U]}}}function w(){S(),o=!0,s!==r&&(s=r,c(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:w,resetDefaultState:S,dispose:b,releaseStatesOfGeometry:m,releaseStatesOfObject:_,releaseStatesOfProgram:y,initAttributes:E,enableAttribute:p,disableUnusedAttributes:I}}function Q1(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let g=0;for(let A=0;A<u;A++)g+=c[A];t.update(g,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function N1(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(y){return!(y!==xi&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let _=y===Ci&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Qn&&y!==ni&&!_&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(rt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),g=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&rt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&rt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let A=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),I=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),C=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=n.getParameter(n.MAX_SAMPLES),m=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:g,reversedDepthBuffer:d,maxTextures:A,maxVertexTextures:f,maxTextureSize:E,maxCubemapSize:p,maxAttributes:h,maxVertexUniforms:I,maxVaryings:C,maxFragmentUniforms:x,maxSamples:b,samples:m}}function F1(n){let e=this,t=null,i=0,r=!1,s=!1,o=new mi,a=new At,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,g){let A=d.length!==0||g||i!==0||r;return r=g,i=d.length,A},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,g){t=u(d,g,0)},this.setState=function(d,g,A){let f=d.clippingPlanes,E=d.clipIntersection,p=d.clipShadows,h=n.get(d);if(!r||f===null||f.length===0||s&&!p)s?u(null):c();else{let I=s?0:i,C=I*4,x=h.clippingState||null;l.value=x,x=u(f,g,C,A);for(let b=0;b!==C;++b)x[b]=t[b];h.clippingState=x,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=I}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,g,A,f){let E=d!==null?d.length:0,p=null;if(E!==0){if(p=l.value,f!==!0||p===null){let h=A+E*4,I=g.matrixWorldInverse;a.getNormalMatrix(I),(p===null||p.length<h)&&(p=new Float32Array(h));for(let C=0,x=A;C!==E;++C,x+=4)o.copy(d[C]).applyMatrix4(I,a),o.normal.toArray(p,x),p[x+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=E,e.numIntersection=0,p}}var Yo=class extends Dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new bo(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new bn(5,5,5),s=new Xn({name:"CubemapFromEquirect",uniforms:os(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Hn,blending:Bi});s.uniforms.tEquirect.value=t;let o=new Ln(r,s),a=t.minFilter;return t.minFilter===Ki&&(t.minFilter=On),new Fs(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},cf=256,P1=3,U1=20,Rf=256,Df=16,k1=3,O1=new P,G1=new xt,cc=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Fs(1,10,null),this._boxMesh=new Ln(new bn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=O1}=s,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,g=l.autoClearColor,A=l.autoClearDepth,f=l.autoClearStencil,E=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,E===null&&(e.background=l.getClearColor(G1));let p=new Fs(i,r,u);return p.position.copy(a),p.update(l,e),l.autoClear=d,l.autoClearColor=g,l.autoClearDepth=A,l.autoClearStencil=f,e.background=E,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Af(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(cf,jd(e))}_fromTexture(e,t){e.mapping===rs||e.mapping===ks?this._setSize(e.image.length===0?cf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=uf(e,!1,!1),i=Math.log2(e)-P1;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=uf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===rs||e.mapping===ks?(this._cubemapMaterial===null&&(this._cubemapMaterial=hf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Af()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=H1(),this._integrationMaterial=z1());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Df);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-k1)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Rf*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=q1());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}};function uf(n,e,t){return new Yo(n,{minFilter:Ki,generateMipmaps:e,type:Ci,colorSpace:go,depthBuffer:t})}function Jo(n,e,t){return new Xn({name:n,uniforms:e,vertexShader:yt.cube_vert,fragmentShader:t,side:Hn,blending:Bi,depthTest:!1,depthWrite:!1})}function H1(){return Jo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Rf}u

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
	`)}function z1(){return Jo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Df}},`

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
	`)}function q1(){return Jo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${U1}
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
	`)}function Af(){return Jo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function hf(){return Jo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function W1(n){let e=new WeakMap,t=new WeakMap,i=null;function r(g,A=!1){return g==null?null:A?o(g):s(g)}function s(g){if(g&&g.isTexture){let A=g.mapping;if(A===xl||A===_l)if(e.has(g)){let f=e.get(g).texture;return a(f,g.mapping)}else{let f=g.image;if(f&&f.height>0){let E=new Yo(f.height);return E.fromEquirectangularTexture(n,g),e.set(g,E),g.addEventListener("dispose",c),a(E.texture,g.mapping)}else return null}}return g}function o(g){if(g&&g.isTexture&&g.isPMREMTexture!==!0){let A=g.mapping,f=A===xl||A===_l,E=A===rs||A===ks;if(f||E){let p=t.get(g),h=p!==void 0?p.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==h)return i===null&&(i=new cc(n)),p=f?i.fromEquirectangular(g,p):i.fromCubemap(g,p),p.texture.pmremVersion=g.pmremVersion,t.set(g,p),p.texture;if(p!==void 0)return p.texture;{let I=g.image;return f&&I&&I.height>0||E&&I&&l(I)?(i===null&&(i=new cc(n)),p=f?i.fromEquirectangular(g):i.fromCubemap(g),p.texture.pmremVersion=g.pmremVersion,t.set(g,p),g.addEventListener("dispose",u),p.texture):null}}}return g}function a(g,A){return A===xl?g.mapping=rs:A===_l&&(g.mapping=ks),g}function l(g){let A=0,f=6;for(let E=0;E<f;E++)g[E]!==void 0&&A++;return A===f}function c(g){let A=g.target;A.removeEventListener("dispose",c);let f=e.get(A);f!==void 0&&(e.delete(A),f.dispose())}function u(g){let A=g.target;A.removeEventListener("dispose",u);let f=t.get(A);f!==void 0&&(t.delete(A),f.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function Y1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Ao("WebGLRenderer: "+i+" extension not supported."),r}}}function J1(n,e,t,i){let r={},s=new WeakMap,o=new FinalizationRegistry(f=>delete r[f]);function a(f){l(f.target)}function l(f){f.index!==null&&e.remove(f.index);for(let p in f.attributes)e.remove(f.attributes[p]);f.removeEventListener("dispose",a),delete r[f.id],o.unregister(f);let E=s.get(f);E&&(e.remove(E),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function c(f,E){return r[E.id]!==void 0||(E.addEventListener("dispose",a),r[E.id]=new WeakRef(E),o.register(E,E.id,E),t.memory.geometries++),E}function u(f){let E=f.attributes;for(let p in E)e.update(E[p],n.ARRAY_BUFFER)}function d(f){let E=f.index,p=f.attributes.position,h=0;if(p===void 0)return;let I=E!==null?E.array.length:p.array.length/3-1,C=p.count>=65535?_o:xo,x=new C(Math.ceil(I/3)*6,1),b=x.array;if(E!==null){let y=E.array;h=E.version;for(let _=0,w=0;_<I;_+=3){let S=y[_+0],B=y[_+1],U=y[_+2];b[w++]=S,b[w++]=B,b[w++]=B,b[w++]=U,b[w++]=U,b[w++]=S}}else{h=p.version;for(let y=0,_=0;y<I;y+=3){let w=y+0,S=y+1,B=y+2;b[_++]=w,b[_++]=S,b[_++]=S,b[_++]=B,b[_++]=B,b[_++]=w}}x.version=h;let m=s.get(f);m&&e.remove(m),s.set(f,x)}function g(f){let E=s.get(f);if(E){let p=f.index;p!==null&&E.version<p.version&&d(f)}else d(f);return s.get(f)}function A(){for(let f in r){let E=r[f].deref();E!==void 0&&l(E)}}return{get:c,update:u,getWireframeAttribute:g,dispose:A}}function X1(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,g){n.drawElements(i,g,s,d*o),t.update(g,i,1)}function c(d,g,A){A!==0&&(n.drawElementsInstanced(i,g,s,d*o,A),t.update(g,i,A))}function u(d,g,A){if(A===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,g,0,s,d,0,A);let E=0;for(let p=0;p<A;p++)E+=g[p];t.update(E,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function K1(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:lt("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Z1(n,e,t){let i=new WeakMap,r=new tn;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,g=i.get(a);if(g===void 0||g.count!==d){let w=function(){y.dispose(),i.delete(a),a.removeEventListener("dispose",w)};g!==void 0&&g.texture.dispose();let A=a.morphAttributes.position!==void 0,f=a.morphAttributes.normal!==void 0,E=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],I=a.morphAttributes.color||[],C=0;A===!0&&(C=1),f===!0&&(C=2),E===!0&&(C=3);let x=a.attributes.position.count*C,b=1;x>e.maxTextureSize&&(b=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let m=new Float32Array(x*b*4*d),y=new Io(m,x,b,d);y.type=ni,y.needsUpdate=!0;let _=C*4;for(let S=0;S<d;S++){let B=p[S],U=h[S],N=I[S],R=x*b*4*S;for(let Q=0;Q<B.count;Q++){let V=Q*_;A===!0&&(r.fromBufferAttribute(B,Q),m[R+V+0]=r.x,m[R+V+1]=r.y,m[R+V+2]=r.z,m[R+V+3]=0),f===!0&&(r.fromBufferAttribute(U,Q),m[R+V+4]=r.x,m[R+V+5]=r.y,m[R+V+6]=r.z,m[R+V+7]=0),E===!0&&(r.fromBufferAttribute(N,Q),m[R+V+8]=r.x,m[R+V+9]=r.y,m[R+V+10]=r.z,m[R+V+11]=N.itemSize===4?r.w:1)}}g={count:d,texture:y,size:new pe(x,b)},i.set(a,g),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let A=0;for(let E=0;E<c.length;E++)A+=c[E];let f=a.morphTargetsRelative?1:1-A;l.getUniforms().setValue(n,"morphTargetBaseInfluence",f),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",g.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",g.size)}return{update:s}}function $1(n,e,t,i,r){let s=new WeakMap;function o(c){let u=r.render.frame,d=c.geometry,g=e.get(c,d);if(s.get(g)!==u&&(e.update(g),s.set(g,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let A=c.skeleton;s.get(A)!==u&&(A.update(),s.set(A,u))}return g}function a(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var j1={[Zu]:"LINEAR_TONE_MAPPING",[$u]:"REINHARD_TONE_MAPPING",[ju]:"CINEON_TONE_MAPPING",[eA]:"ACES_FILMIC_TONE_MAPPING",[nA]:"AGX_TONE_MAPPING",[iA]:"NEUTRAL_TONE_MAPPING",[tA]:"CUSTOM_TONE_MAPPING"};function eI(n,e,t,i,r,s){let o=new Dn(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new pn;u.setAttribute("position",new wt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new wt([0,2,0,0,2,0],2));let d=new ol({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),g=new Ln(u,d),A=new yl(-1,1,1,-1,0,1),f=null,E=null,p=!1,h,I=null,C=[],x=!1;this.setSize=function(b,m){o.setSize(b,m),a!==null&&a.setSize(b,m),l!==null&&l.setSize(b,m);for(let y=0;y<C.length;y++){let _=C[y];_.setSize&&_.setSize(b,m)}},this.setEffects=function(b){C=b,x=C.length>0&&C[0].isRenderPass===!0;let m=o.width,y=o.height;C.length>0&&a===null&&(a=new Dn(m,y,{type:Ci,depthBuffer:!1,stencilBuffer:!1}),l=new Dn(m,y,{type:Ci,depthBuffer:!1,stencilBuffer:!1}));let _=r===!0&&C.some(w=>w.needsDepthTexture===!0);_!==(o.depthTexture!==null)&&(_===!0&&c===null&&(c=new Ei(m,y),s===!0&&(c.format=Zi,c.type=ss)),o.dispose(),o.depthTexture=_?c:null,o.resolveDepthBuffer=_,o.storeMultisampledDepthBuffer=_);for(let w=0;w<C.length;w++){let S=C[w];S.setSize&&S.setSize(m,y),_&&S.needsDepthTexture===!0&&S.setDepthTexture&&S.setDepthTexture(c)}},this.begin=function(b,m){if(p||b.toneMapping===Ti&&C.length===0)return!1;if(I=m,m!==null){let y=m.width,_=m.height;(o.width!==y||o.height!==_)&&this.setSize(y,_)}return x===!1&&b.setRenderTarget(o),h=b.toneMapping,b.toneMapping=Ti,!0},this.hasRenderPass=function(){return x},this.end=function(b,m){b.toneMapping=h,p=!0;let y=o,_=a;for(let w=0;w<C.length;w++){let S=C[w];S.enabled!==!1&&(S.render(b,_,y,m),S.needsSwap!==!1&&(y=_,_=_===a?l:a))}if(f!==b.outputColorSpace||E!==b.toneMapping){f=b.outputColorSpace,E=b.toneMapping,d.defines={},Vt.getTransfer(f)===Lt&&(d.defines.SRGB_TRANSFER="");let w=j1[E];w&&(d.defines[w]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=y.texture,b.setRenderTarget(I),b.render(g,A),I=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var Lf=new Jn,Qf=new Ei(1,1),Nf=new vo(1),Ff=new Io,Pf=new Ka,Uf=new bo,df=[],ff=[],pf=new Float32Array(16),gf=new Float32Array(9),mf=new Float32Array(4);function zs(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=df[r];if(s===void 0&&(s=new Float32Array(r),df[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function gn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function mn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ac(n,e){let t=ff[e];t===void 0&&(t=new Int32Array(e),ff[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function tI(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function nI(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;n.uniform2fv(this.addr,e),mn(t,e)}}function iI(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(gn(t,e))return;n.uniform3fv(this.addr,e),mn(t,e)}}function rI(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;n.uniform4fv(this.addr,e),mn(t,e)}}function sI(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(gn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),mn(t,e)}else{if(gn(t,i))return;mf.set(i),n.uniformMatrix2fv(this.addr,!1,mf),mn(t,i)}}function oI(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(gn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),mn(t,e)}else{if(gn(t,i))return;gf.set(i),n.uniformMatrix3fv(this.addr,!1,gf),mn(t,i)}}function aI(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(gn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),mn(t,e)}else{if(gn(t,i))return;pf.set(i),n.uniformMatrix4fv(this.addr,!1,pf),mn(t,i)}}function lI(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function cI(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;n.uniform2iv(this.addr,e),mn(t,e)}}function uI(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;n.uniform3iv(this.addr,e),mn(t,e)}}function AI(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;n.uniform4iv(this.addr,e),mn(t,e)}}function hI(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function dI(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;n.uniform2uiv(this.addr,e),mn(t,e)}}function fI(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;n.uniform3uiv(this.addr,e),mn(t,e)}}function pI(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;n.uniform4uiv(this.addr,e),mn(t,e)}}function hc(n){return n.version===0&&(n.compareFunction=pA,n.needsUpdate=!0),n}function gI(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=hc(Qf):s=Lf,t.setTexture2D(e||s,r)}function mI(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Pf,r)}function EI(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=hc(Nf):s=Uf,t.setTextureCube(e||s,r)}function yI(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Ff,r)}function II(n){switch(n){case 5126:return tI;case 35664:return nI;case 35665:return iI;case 35666:return rI;case 35674:return sI;case 35675:return oI;case 35676:return aI;case 5124:case 35670:return lI;case 35667:case 35671:return cI;case 35668:case 35672:return uI;case 35669:case 35673:return AI;case 5125:return hI;case 36294:return dI;case 36295:return fI;case 36296:return pI;case 35678:case 36198:case 36298:case 36306:case 35682:return gI;case 35679:case 36299:case 36307:return mI;case 35680:case 36300:case 36308:case 36293:return EI;case 36289:case 36303:case 36311:case 36292:return yI}}function CI(n,e){n.uniform1fv(this.addr,e)}function xI(n,e){let t=zs(e,this.size,2);n.uniform2fv(this.addr,t)}function _I(n,e){let t=zs(e,this.size,3);n.uniform3fv(this.addr,t)}function bI(n,e){let t=zs(e,this.size,4);n.uniform4fv(this.addr,t)}function vI(n,e){let t=zs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function VI(n,e){let t=zs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function MI(n,e){let t=zs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function SI(n,e){n.uniform1iv(this.addr,e)}function wI(n,e){n.uniform2iv(this.addr,e)}function BI(n,e){n.uniform3iv(this.addr,e)}function TI(n,e){n.uniform4iv(this.addr,e)}function RI(n,e){n.uniform1uiv(this.addr,e)}function DI(n,e){n.uniform2uiv(this.addr,e)}function LI(n,e){n.uniform3uiv(this.addr,e)}function QI(n,e){n.uniform4uiv(this.addr,e)}function NI(n,e,t){let i=this.cache,r=e.length,s=Ac(t,r);gn(i,s)||(n.uniform1iv(this.addr,s),mn(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=hc(Qf):o=Lf;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function FI(n,e,t){let i=this.cache,r=e.length,s=Ac(t,r);gn(i,s)||(n.uniform1iv(this.addr,s),mn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Pf,s[o])}function PI(n,e,t){let i=this.cache,r=e.length,s=Ac(t,r);gn(i,s)||(n.uniform1iv(this.addr,s),mn(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=hc(Nf):o=Uf;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function UI(n,e,t){let i=this.cache,r=e.length,s=Ac(t,r);gn(i,s)||(n.uniform1iv(this.addr,s),mn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Ff,s[o])}function kI(n){switch(n){case 5126:return CI;case 35664:return xI;case 35665:return _I;case 35666:return bI;case 35674:return vI;case 35675:return VI;case 35676:return MI;case 5124:case 35670:return SI;case 35667:case 35671:return wI;case 35668:case 35672:return BI;case 35669:case 35673:return TI;case 5125:return RI;case 36294:return DI;case 36295:return LI;case 36296:return QI;case 35678:case 36198:case 36298:case 36306:case 35682:return NI;case 35679:case 36299:case 36307:return FI;case 35680:case 36300:case 36308:case 36293:return PI;case 36289:case 36303:case 36311:case 36292:return UI}}var BA=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=II(t.type)}},TA=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=kI(t.type)}},RA=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},SA=/(\w+)(\])?(\[|\.)?/g;function Ef(n,e){n.seq.push(e),n.map[e.id]=e}function OI(n,e,t){let i=n.name,r=i.length;for(SA.lastIndex=0;;){let s=SA.exec(i),o=SA.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Ef(t,c===void 0?new BA(a,n,e):new TA(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new RA(a),Ef(t,d)),t=d}}}var Hs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);OI(a,l,this)}let r=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function yf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var GI=37297,HI=0;function zI(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var If=new At;function qI(n){Vt._getMatrix(If,Vt.workingColorSpace,n);let e=`mat3( ${If.elements.map(t=>t.toFixed(4))} )`;switch(Vt.getTransfer(n)){case mo:return[e,"LinearTransferOETF"];case Lt:return[e,"sRGBTransferOETF"];default:return rt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Cf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+zI(n.getShaderSource(e),a)}else return s}function WI(n,e){let t=qI(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var YI={[Zu]:"Linear",[$u]:"Reinhard",[ju]:"Cineon",[eA]:"ACESFilmic",[nA]:"AgX",[iA]:"Neutral",[tA]:"Custom"};function JI(n,e){let t=YI[e];return t===void 0?(rt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var lc=new P;function XI(){Vt.getLuminanceCoefficients(lc);let n=lc.x.toFixed(4),e=lc.y.toFixed(4),t=lc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function KI(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wo).join(`
`)}function ZI(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function $I(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Wo(n){return n!==""}function xf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function _f(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var jI=/^[ \t]*#include +<([\w\d./]+)>/gm;function DA(n){return n.replace(jI,eC)}function eC(n,e){let t=yt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return DA(t)}var tC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bf(n){return n.replace(tC,nC)}function nC(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function vf(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var iC={[No]:"SHADOWMAP_TYPE_PCF",[Ps]:"SHADOWMAP_TYPE_VSM"};function rC(n){return iC[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var sC={[ks]:"ENVMAP_MODE_REFRACTION"};function oC(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":sC[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var aC={[Ku]:"ENVMAP_BLENDING_MULTIPLY",[Fd]:"ENVMAP_BLENDING_MIX",[Pd]:"ENVMAP_BLENDING_ADD"};function lC(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":aC[n.combine]||"ENVMAP_BLENDING_NONE"}function cC(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=rC(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=oC(t),d=lC(t),g=KI(t),A=ZI(s),f=r.createProgram(),E,p,h=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(E=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A].filter(Wo).join(`
`),E.length>0&&(E+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A].filter(Wo).join(`
`),p.length>0&&(p+=`
`)):(E=[vf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wo).join(`
`),p=[vf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ti?"#define TONE_MAPPING":"",t.toneMapping!==Ti?yt.tonemapping_pars_fragment:"",t.toneMapping!==Ti?JI("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",yt.colorspace_pars_fragment,WI("linearToOutputTexel",t.outputColorSpace),XI(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Wo).join(`
`)),o=DA(o),o=xf(o,t),o=_f(o,t),a=DA(a),a=xf(a,t),a=_f(a,t),o=bf(o),a=bf(a),t.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,E=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+E,p=["#define varying in",t.glslVersion===zo?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===zo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let I=h+E+o,C=h+p+a,x=yf(r,r.VERTEX_SHADER,I),b=yf(r,r.FRAGMENT_SHADER,C);r.attachShader(f,x),r.attachShader(f,b),t.index0AttributeName!==void 0?r.bindAttribLocation(f,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(f,0,"position"),r.linkProgram(f);function m(S){if(n.debug.checkShaderErrors){let B=r.getProgramInfoLog(f)||"",U=r.getShaderInfoLog(x)||"",N=r.getShaderInfoLog(b)||"",R=B.trim(),Q=U.trim(),V=N.trim(),L=!0,z=!0;if(r.getProgramParameter(f,r.LINK_STATUS)===!1)if(L=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,f,x,b);else{let H=Cf(r,x,"vertex"),X=Cf(r,b,"fragment");lt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(f,r.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+R+`
`+H+`
`+X)}else R!==""?rt("WebGLProgram: Program Info Log:",R):(Q===""||V==="")&&(z=!1);z&&(S.diagnostics={runnable:L,programLog:R,vertexShader:{log:Q,prefix:E},fragmentShader:{log:V,prefix:p}})}r.deleteShader(x),r.deleteShader(b),y=new Hs(r,f),_=$I(r,f)}let y;this.getUniforms=function(){return y===void 0&&m(this),y};let _;this.getAttributes=function(){return _===void 0&&m(this),_};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=r.getProgramParameter(f,GI)),w},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(f),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=HI++,this.cacheKey=e,this.usedTimes=1,this.program=f,this.vertexShader=x,this.fragmentShader=b,this}var uC=0,LA=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new QA(e),t.set(e,i)),i}},QA=class{constructor(e){this.id=uC++,this.code=e,this.usedTimes=0}};function AC(n){return n===Br||n===Go||n===Ho}function hC(n,e,t,i,r,s){let o=new Co,a=new LA,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(y){return l.add(y),y===0?"uv":`uv${y}`}function f(y,_,w,S,B,U){let N=S.fog,R=B.geometry,Q=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?S.environment:null,V=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,L=e.get(y.envMap||Q,V),z=g[y.type],H=i.precision;y.precision!==null&&(H=i.getMaxPrecision(y.precision),H!==y.precision&&rt("WebGLProgram.getParameters:",y.precision,"not supported, using",H,"instead."));let X=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,K=X!==void 0?X.length:0,Ae=0;R.morphAttributes.position!==void 0&&(Ae=1),R.morphAttributes.normal!==void 0&&(Ae=2),R.morphAttributes.color!==void 0&&(Ae=3);let ve,Y,ge,Te;if(z){let Re=Di[z];ve=Re.vertexShader,Y=Re.fragmentShader}else{ve=y.vertexShader,Y=y.fragmentShader;let Re=a.getVertexShaderStage(y),Mt=a.getFragmentShaderStage(y);a.update(y,Re,Mt),ge=Re.id,Te=Mt.id}let Fe=n.getRenderTarget(),_e=n.state.buffers.depth.getReversed(),qe=B.isInstancedMesh===!0,gt=B.isBatchedMesh===!0,We=!!y.map,et=!!y.matcap,st=!!L,re=st&&L.isPMREMTexture===!0,me=!!y.aoMap,ye=!!y.lightMap,Pe=!!y.bumpMap&&y.wireframe===!1,we=!!y.normalMap,tt=!!y.displacementMap,Ye=!!y.emissiveMap,at=!!y.metalnessMap,ut=!!y.roughnessMap,Z=y.anisotropy>0,T=y.clearcoat>0,Le=y.diffuseRoughness>0,he=y.dispersion>0,Ge=y.retroreflectivity>0,se=y.iridescence>0,nt=y.sheen>0,Se=y.transmission>0,Je=Z&&!!y.anisotropyMap,D=T&&!!y.clearcoatMap,v=T&&!!y.clearcoatNormalMap,G=T&&!!y.clearcoatRoughnessMap,te=Le&&!!y.diffuseRoughnessMap,j=se&&!!y.iridescenceMap,oe=se&&!!y.iridescenceThicknessMap,de=nt&&!!y.sheenColorMap,$=nt&&!!y.sheenRoughnessMap,W=!!y.specularMap,fe=!!y.specularColorMap,F=!!y.specularIntensityMap,ie=Se&&!!y.transmissionMap,ne=Se&&!!y.thicknessMap,be=!!y.gradientMap,xe=!!y.alphaMap,Ve=y.alphaTest>0,He=!!y.alphaHash,ot=!!y.extensions,Ee=Ti;y.toneMapped&&(Fe===null||Fe.isXRRenderTarget===!0)&&(Ee=n.toneMapping);let Ue=re?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,it={shaderID:z,shaderType:y.type,shaderName:y.name,vertexShader:ve,fragmentShader:Y,defines:y.defines,customVertexShaderID:ge,customFragmentShaderID:Te,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:H,batching:gt,batchingColor:gt&&B._colorsTexture!==null,instancing:qe,instancingColor:qe&&B.instanceColor!==null,instancingMorph:qe&&B.morphTexture!==null,outputColorSpace:Fe===null?n.outputColorSpace:Fe.isXRRenderTarget===!0?Fe.texture.colorSpace:Vt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:We,matcap:et,envMap:st,envMapMode:st&&L.mapping,envMapPMREM:re,envMapMaxLod:re?Ue.length-1:null,envMapSize:re?Ue[0].width:null,aoMap:me,lightMap:ye,bumpMap:Pe,normalMap:we,displacementMap:tt,emissiveMap:Ye,normalMapObjectSpace:we&&y.normalMapType===Od,normalMapTangentSpace:we&&y.normalMapType===hA,packedNormalMap:we&&y.normalMapType===hA&&AC(y.normalMap.format),metalnessMap:at,roughnessMap:ut,anisotropy:Z,anisotropyMap:Je,clearcoat:T,clearcoatMap:D,clearcoatNormalMap:v,clearcoatRoughnessMap:G,diffuseRoughness:Le,diffuseRoughnessMap:te,dispersion:he,retroreflection:Ge,iridescence:se,iridescenceMap:j,iridescenceThicknessMap:oe,sheen:nt,sheenColorMap:de,sheenRoughnessMap:$,specularMap:W,specularColorMap:fe,specularIntensityMap:F,transmission:Se,transmissionMap:ie,thicknessMap:ne,gradientMap:be,opaque:y.transparent===!1&&y.blending===Us&&y.alphaToCoverage===!1,alphaMap:xe,alphaTest:Ve,alphaHash:He,combine:y.combine,mapUv:We&&A(y.map.channel),aoMapUv:me&&A(y.aoMap.channel),lightMapUv:ye&&A(y.lightMap.channel),bumpMapUv:Pe&&A(y.bumpMap.channel),normalMapUv:we&&A(y.normalMap.channel),displacementMapUv:tt&&A(y.displacementMap.channel),emissiveMapUv:Ye&&A(y.emissiveMap.channel),metalnessMapUv:at&&A(y.metalnessMap.channel),roughnessMapUv:ut&&A(y.roughnessMap.channel),anisotropyMapUv:Je&&A(y.anisotropyMap.channel),clearcoatMapUv:D&&A(y.clearcoatMap.channel),clearcoatNormalMapUv:v&&A(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&A(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&A(y.diffuseRoughnessMap.channel),iridescenceMapUv:j&&A(y.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&A(y.iridescenceThicknessMap.channel),sheenColorMapUv:de&&A(y.sheenColorMap.channel),sheenRoughnessMapUv:$&&A(y.sheenRoughnessMap.channel),specularMapUv:W&&A(y.specularMap.channel),specularColorMapUv:fe&&A(y.specularColorMap.channel),specularIntensityMapUv:F&&A(y.specularIntensityMap.channel),transmissionMapUv:ie&&A(y.transmissionMap.channel),thicknessMapUv:ne&&A(y.thicknessMap.channel),alphaMapUv:xe&&A(y.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(we||Z),vertexNormals:!!R.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!R.attributes.uv&&(We||xe),fog:!!N,useFog:y.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||R.attributes.normal===void 0&&we===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:_e,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:Ae,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numLightProbeGrids:U.filter(Re=>Re.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&w.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ee,decodeVideoTexture:We&&y.map.isVideoTexture===!0&&Vt.getTransfer(y.map.colorSpace)===Lt,decodeVideoTextureEmissive:Ye&&y.emissiveMap.isVideoTexture===!0&&Vt.getTransfer(y.emissiveMap.colorSpace)===Lt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===sn,flipSided:y.side===Hn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ot&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ot&&y.extensions.multiDraw===!0||gt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return it.vertexUv1s=l.has(1),it.vertexUv2s=l.has(2),it.vertexUv3s=l.has(3),l.clear(),it}function E(y){let _=[];if(y.shaderID?_.push(y.shaderID):(_.push(y.customVertexShaderID),_.push(y.customFragmentShaderID)),y.defines!==void 0)for(let w in y.defines)_.push(w),_.push(y.defines[w]);return y.isRawShaderMaterial===!1&&(p(_,y),h(_,y),_.push(n.outputColorSpace)),_.push(y.customProgramCacheKey),_.join()}function p(y,_){y.push(_.precision),y.push(_.outputColorSpace),y.push(_.envMapMode),y.push(_.envMapPMREM),y.push(_.envMapMaxLod),y.push(_.envMapSize),y.push(_.mapUv),y.push(_.alphaMapUv),y.push(_.lightMapUv),y.push(_.aoMapUv),y.push(_.bumpMapUv),y.push(_.normalMapUv),y.push(_.displacementMapUv),y.push(_.emissiveMapUv),y.push(_.metalnessMapUv),y.push(_.roughnessMapUv),y.push(_.anisotropyMapUv),y.push(_.clearcoatMapUv),y.push(_.clearcoatNormalMapUv),y.push(_.clearcoatRoughnessMapUv),y.push(_.diffuseRoughnessMapUv),y.push(_.iridescenceMapUv),y.push(_.iridescenceThicknessMapUv),y.push(_.sheenColorMapUv),y.push(_.sheenRoughnessMapUv),y.push(_.specularMapUv),y.push(_.specularColorMapUv),y.push(_.specularIntensityMapUv),y.push(_.transmissionMapUv),y.push(_.thicknessMapUv),y.push(_.combine),y.push(_.fogExp2),y.push(_.sizeAttenuation),y.push(_.morphTargetsCount),y.push(_.numSunLights),y.push(_.numDirLights),y.push(_.numPointLights),y.push(_.numSpotLights),y.push(_.numSpotLightMaps),y.push(_.numHemiLights),y.push(_.numRectAreaLights),y.push(_.numSunLightShadows),y.push(_.numDirLightShadows),y.push(_.numPointLightShadows),y.push(_.numSpotLightShadows),y.push(_.numSpotLightShadowsWithMaps),y.push(_.numLightProbes),y.push(_.numLightProbeGrids),y.push(_.shadowMapType),y.push(_.toneMapping),y.push(_.numClippingPlanes),y.push(_.numClipIntersection),y.push(_.depthPacking)}function h(y,_){o.disableAll(),_.instancing&&o.enable(0),_.instancingColor&&o.enable(1),_.instancingMorph&&o.enable(2),_.matcap&&o.enable(3),_.envMap&&o.enable(4),_.normalMapObjectSpace&&o.enable(5),_.normalMapTangentSpace&&o.enable(6),_.clearcoat&&o.enable(7),_.iridescence&&o.enable(8),_.alphaTest&&o.enable(9),_.vertexColors&&o.enable(10),_.vertexAlphas&&o.enable(11),_.vertexUv1s&&o.enable(12),_.vertexUv2s&&o.enable(13),_.vertexUv3s&&o.enable(14),_.vertexTangents&&o.enable(15),_.anisotropy&&o.enable(16),_.alphaHash&&o.enable(17),_.batching&&o.enable(18),_.dispersion&&o.enable(19),_.retroreflection&&o.enable(24),_.diffuseRoughness&&o.enable(25),_.batchingColor&&o.enable(20),_.gradientMap&&o.enable(21),_.packedNormalMap&&o.enable(22),_.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),_.numLightProbeGrids>0&&o.enable(22),_.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function I(y){let _=g[y.type],w;if(_){let S=Di[_];w=of.clone(S.uniforms)}else w=y.uniforms;return w}function C(y,_){let w=u.get(_);return w!==void 0?++w.usedTimes:(w=new cC(n,_,y,r),c.push(w),u.set(_,w)),w}function x(y){if(--y.usedTimes===0){let _=c.indexOf(y);c[_]=c[c.length-1],c.pop(),u.delete(y.cacheKey),y.destroy()}}function b(y){a.remove(y)}function m(){a.dispose()}return{getParameters:f,getProgramCacheKey:E,getUniforms:I,acquireProgram:C,releaseProgram:x,releaseShaderCache:b,programs:c,dispose:m}}function dC(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function fC(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Vf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Mf(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(g){let A=0;return g.isInstancedMesh&&(A+=2),g.isSkinnedMesh&&(A+=1),A}function a(g,A,f,E,p,h){let I=n[e];return I===void 0?(I={id:g.id,object:g,geometry:A,material:f,materialVariant:o(g),groupOrder:E,renderOrder:g.renderOrder,z:p,group:h},n[e]=I):(I.id=g.id,I.object=g,I.geometry=A,I.material=f,I.materialVariant=o(g),I.groupOrder=E,I.renderOrder=g.renderOrder,I.z=p,I.group=h),e++,I}function l(g,A,f,E,p,h,I){I.reversedDepth===!0&&(p=-p);let C=a(g,A,f,E,p,h);f.transmission>0?i.push(C):f.transparent===!0?r.push(C):t.push(C)}function c(g,A,f,E,p,h){let I=a(g,A,f,E,p,h);f.transmission>0?i.unshift(I):f.transparent===!0?r.unshift(I):t.unshift(I)}function u(g,A){t.length>1&&t.sort(g||fC),i.length>1&&i.sort(A||Vf),r.length>1&&r.sort(A||Vf)}function d(){for(let g=e,A=n.length;g<A;g++){let f=n[g];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:d,sort:u}}function pC(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new Mf,n.set(i,[o])):r>=s.length?(o=new Mf,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function gC(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new P,color:new xt};break;case"SpotLight":t={position:new P,direction:new P,color:new xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new xt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new xt,groundColor:new xt};break;case"RectAreaLight":t={color:new xt,position:new P,halfWidth:new P,halfHeight:new P};break}return n[e.id]=t,t}}}function mC(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var EC=0;function yC(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function IC(n){let e=new gC,t=mC(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new P);let r=new P,s=new Qt,o=new Qt;function a(c){let u=0,d=0,g=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let A=0,f=0,E=0,p=0,h=0,I=0,C=0,x=0,b=0,m=0,y=0,_=0,w=0,S=0;c.sort(yC);for(let U=0,N=c.length;U<N;U++){let R=c[U],Q=R.color,V=R.intensity,L=R.distance,z=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Br?z=R.shadow.map.texture:z=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)u+=Q.r*V,d+=Q.g*V,g+=Q.b*V;else if(R.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(R.sh.coefficients[H],V);S++}else if(R.isSunLight){let H=e.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let X=R.shadow,K=t.get(R);K.shadowIntensity=X.intensity,K.shadowBias=X.bias,K.shadowNormalBias=X.normalBias,K.shadowRadius=X.radius,K.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[f]=K,i.sunShadowMap[f]=z;let Ae=X.getViewportCount();for(let ve=0;ve<Ae;ve++)i.sunShadowMatrix[E+ve]=X.getMatrix(ve),i.sunShadowCascade[E+ve]=X._cascadeData[ve];E+=Ae,f++}i.sun[A]=H,A++}else if(R.isDirectionalLight){let H=e.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let X=R.shadow,K=t.get(R);K.shadowIntensity=X.intensity,K.shadowBias=X.bias,K.shadowNormalBias=X.normalBias,K.shadowRadius=X.radius,K.shadowMapSize=X.mapSize,i.directionalShadow[p]=K,i.directionalShadowMap[p]=z,i.directionalShadowMatrix[p]=R.shadow.matrix,b++}i.directional[p]=H,p++}else if(R.isSpotLight){let H=e.get(R);H.position.setFromMatrixPosition(R.matrixWorld),H.color.copy(Q).multiplyScalar(V),H.distance=L,H.coneCos=Math.cos(R.angle),H.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),H.decay=R.decay,i.spot[I]=H;let X=R.shadow;if(R.map&&(i.spotLightMap[_]=R.map,_++,X.updateMatrices(R),R.castShadow&&w++),i.spotLightMatrix[I]=X.matrix,R.castShadow){let K=t.get(R);K.shadowIntensity=X.intensity,K.shadowBias=X.bias,K.shadowNormalBias=X.normalBias,K.shadowRadius=X.radius,K.shadowMapSize=X.mapSize,i.spotShadow[I]=K,i.spotShadowMap[I]=z,y++}I++}else if(R.isRectAreaLight){let H=e.get(R);H.color.copy(Q).multiplyScalar(V),H.halfWidth.set(R.width*.5,0,0),H.halfHeight.set(0,R.height*.5,0),i.rectArea[C]=H,C++}else if(R.isPointLight){let H=e.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),H.distance=R.distance,H.decay=R.decay,R.castShadow){let X=R.shadow,K=t.get(R);K.shadowIntensity=X.intensity,K.shadowBias=X.bias,K.shadowNormalBias=X.normalBias,K.shadowRadius=X.radius,K.shadowMapSize=X.mapSize,K.shadowCameraNear=X.camera.near,K.shadowCameraFar=X.camera.far,i.pointShadow[h]=K,i.pointShadowMap[h]=z,i.pointShadowMatrix[h]=R.shadow.matrix,m++}i.point[h]=H,h++}else if(R.isHemisphereLight){let H=e.get(R);H.skyColor.copy(R.color).multiplyScalar(V),H.groundColor.copy(R.groundColor).multiplyScalar(V),i.hemi[x]=H,x++}}C>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ke.LTC_FLOAT_1,i.rectAreaLTC2=ke.LTC_FLOAT_2):(i.rectAreaLTC1=ke.LTC_HALF_1,i.rectAreaLTC2=ke.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=g;let B=i.hash;(B.sunLength!==A||B.directionalLength!==p||B.pointLength!==h||B.spotLength!==I||B.rectAreaLength!==C||B.hemiLength!==x||B.numSunShadows!==f||B.numDirectionalShadows!==b||B.numPointShadows!==m||B.numSpotShadows!==y||B.numSpotMaps!==_||B.numLightProbes!==S)&&(i.sun.length=A,i.directional.length=p,i.spot.length=I,i.rectArea.length=C,i.point.length=h,i.hemi.length=x,i.sunShadow.length=f,i.sunShadowMap.length=f,i.sunShadowMatrix.length=E,i.sunShadowCascade.length=E,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=m,i.pointShadowMap.length=m,i.pointShadowMatrix.length=m,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+_-w,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=S,B.sunLength=A,B.directionalLength=p,B.pointLength=h,B.spotLength=I,B.rectAreaLength=C,B.hemiLength=x,B.numSunShadows=f,B.numDirectionalShadows=b,B.numPointShadows=m,B.numSpotShadows=y,B.numSpotMaps=_,B.numLightProbes=S,i.version=EC++)}function l(c,u){let d=0,g=0,A=0,f=0,E=0,p=0,h=u.matrixWorldInverse;for(let I=0,C=c.length;I<C;I++){let x=c[I];if(x.isSunLight){let b=i.sun[d];b.direction.setFromMatrixPosition(x.matrixWorld),b.direction.transformDirection(h),d++}else if(x.isDirectionalLight){let b=i.directional[g];b.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(h),g++}else if(x.isSpotLight){let b=i.spot[f];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(h),b.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(h),f++}else if(x.isRectAreaLight){let b=i.rectArea[E];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(h),o.identity(),s.copy(x.matrixWorld),s.premultiply(h),o.extractRotation(s),b.halfWidth.set(x.width*.5,0,0),b.halfHeight.set(0,x.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),E++}else if(x.isPointLight){let b=i.point[A];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(h),A++}else if(x.isHemisphereLight){let b=i.hemi[p];b.direction.setFromMatrixPosition(x.matrixWorld),b.direction.transformDirection(h),p++}}}return{setup:a,setupView:l,state:i}}function Sf(n){let e=new IC(n),t=[],i=[],r=[];function s(d){u.camera=d,t.length=0,i.length=0,r.length=0}function o(d){d.isLightProbeGrid?r.push(d):t.push(d)}function a(d){i.push(d)}function l(){e.setup(t),r.sort((d,g)=>d.priority-g.priority||d.id-g.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function CC(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Sf(n),e.set(r,[a])):s>=o.length?(a=new Sf(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var xC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_C=`uniform sampler2D shadow_pass;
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
}`,bC=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],vC=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],wf=new Qt,qo=new P,wA=new P;function VC(n,e,t){let i=new Zr,r=new pe,s=new pe,o=new tn,a=new al,l=new ll,c={},u=t.maxTextureSize,d={[wr]:Hn,[Hn]:wr,[sn]:sn},g=new Xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:xC,fragmentShader:_C}),A=g.clone();A.defines.HORIZONTAL_PASS=1;let f=new pn;f.setAttribute("position",new oi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let E=new Ln(f,g),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=No;let h=this.type;this.render=function(m,y,_){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||m.length===0)return;this.type===Ed&&(rt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=No);let w=n.getRenderTarget(),S=n.getActiveCubeFace(),B=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Bi),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let N=h!==this.type;N&&y.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(Q=>Q.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,Q=m.length;R<Q;R++){let V=m[R],L=V.shadow;if(L===void 0){rt("WebGLShadowMap:",V,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;r.copy(L.mapSize);let z=L.getFrameExtents();r.multiply(z),s.copy(L.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/z.x),r.x=s.x*z.x,L.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/z.y),r.y=s.y*z.y,L.mapSize.y=s.y));let H=n.state.buffers.depth.getReversed();if(L.camera._reversedDepth=H,L.map===null||N===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===Ps){if(V.isPointLight){rt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new Dn(r.x,r.y,{format:Br,type:Ci,minFilter:On,magFilter:On,generateMipmaps:!1}),L.map.texture.name=V.name+".shadowMap",L.map.depthTexture=new Ei(r.x,r.y,ni),L.map.depthTexture.name=V.name+".shadowMapDepth",L.map.depthTexture.format=Ji,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=_n,L.map.depthTexture.magFilter=_n}else V.isPointLight?(L.map=new Yo(r.x),L.map.depthTexture=new vo(r.x,Ii)):(L.map=new Dn(r.x,r.y),L.map.depthTexture=new Ei(r.x,r.y,Ii)),L.map.depthTexture.name=V.name+".shadowMap",L.map.depthTexture.format=Ji,this.type===No?(L.map.depthTexture.compareFunction=H?fA:dA,L.map.depthTexture.minFilter=On,L.map.depthTexture.magFilter=On):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=_n,L.map.depthTexture.magFilter=_n);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==r.x||L.map.height!==r.y)&&L.map.setSize(r.x,r.y);let X=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();V.isPointLight!==!0&&L.updateMatrices(V,_);let K=(L.camera.layers.mask&4294967294)!==0?L.camera.layers:_.layers;for(let Ae=0;Ae<X;Ae++){let ve=L.getCamera(Ae);if(V.isPointLight){let Y=L.camera,ge=L.matrix,Te=V.distance||Y.far;Te!==Y.far&&(Y.far=Te,Y.updateProjectionMatrix()),qo.setFromMatrixPosition(V.matrixWorld),Y.position.copy(qo),wA.copy(Y.position),wA.add(bC[Ae]),Y.up.copy(vC[Ae]),Y.lookAt(wA),Y.updateMatrixWorld(),ge.makeTranslation(-qo.x,-qo.y,-qo.z),wf.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),L._frustum.setFromProjectionMatrix(wf,Y.coordinateSystem,Y.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)n.setRenderTarget(L.map,Ae),n.clear();else{Ae===0&&(n.setRenderTarget(L.map),n.clear());let Y=L.getViewport(Ae);o.set(s.x*Y.x,s.y*Y.y,s.x*Y.z,s.y*Y.w),U.viewport(o)}i=L.getFrustum(Ae),x(y,_,ve,V,K,this.type)}L.isPointLightShadow!==!0&&this.type===Ps&&I(L,_),L.needsUpdate=!1}h=this.type,p.needsUpdate=!1,n.setRenderTarget(w,S,B)};function I(m,y){let _=e.update(E);g.defines.VSM_SAMPLES!==m.blurSamples&&(g.defines.VSM_SAMPLES=m.blurSamples,A.defines.VSM_SAMPLES=m.blurSamples,g.needsUpdate=!0,A.needsUpdate=!0),m.mapPass===null?m.mapPass=new Dn(r.x,r.y,{format:Br,type:Ci}):(m.mapPass.width!==m.map.width||m.mapPass.height!==m.map.height)&&m.mapPass.setSize(m.map.width,m.map.height),g.uniforms.shadow_pass.value=m.map.depthTexture,g.uniforms.resolution.value.set(m.map.width,m.map.height),g.uniforms.radius.value=m.radius,n.setRenderTarget(m.mapPass),n.clear(),n.renderBufferDirect(y,null,_,g,E,null),A.uniforms.shadow_pass.value=m.mapPass.texture,A.uniforms.resolution.value.set(m.map.width,m.map.height),A.uniforms.radius.value=m.radius,n.setRenderTarget(m.map),n.clear(),n.renderBufferDirect(y,null,_,A,E,null)}function C(m,y,_,w){let S=null,B=_.isPointLight===!0?m.customDistanceMaterial:m.customDepthMaterial;if(B!==void 0)S=B;else if(S=_.isPointLight===!0?l:a,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let U=S.uuid,N=y.uuid,R=c[U];R===void 0&&(R={},c[U]=R);let Q=R[N];Q===void 0&&(Q=S.clone(),R[N]=Q,y.addEventListener("dispose",b)),S=Q}if(S.visible=y.visible,S.wireframe=y.wireframe,w===Ps?S.side=y.shadowSide!==null?y.shadowSide:y.side:S.side=y.shadowSide!==null?y.shadowSide:d[y.side],S.alphaMap=y.alphaMap,S.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,S.map=y.map,S.clipShadows=y.clipShadows,S.clippingPlanes=y.clippingPlanes,S.clipIntersection=y.clipIntersection,S.displacementMap=y.displacementMap,S.displacementScale=y.displacementScale,S.displacementBias=y.displacementBias,S.wireframeLinewidth=y.wireframeLinewidth,S.linewidth=y.linewidth,_.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let U=n.properties.get(S);U.light=_}return S}function x(m,y,_,w,S,B){if(m.visible===!1)return;if(m.layers.test(S)&&(m.isMesh||m.isLine||m.isPoints)&&(m.castShadow||m.receiveShadow&&B===Ps)&&(!m.frustumCulled||m.intersectsFrustum(i))){m.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,m.matrixWorld);let R=e.update(m),Q=m.material;if(Array.isArray(Q)){let V=R.groups;for(let L=0,z=V.length;L<z;L++){let H=V[L],X=Q[H.materialIndex];if(X&&X.visible){let K=C(m,X,w,B);m.onBeforeShadow(n,m,y,_,R,K,H),n.renderBufferDirect(_,null,R,K,m,H),m.onAfterShadow(n,m,y,_,R,K,H)}}}else if(Q.visible){let V=C(m,Q,w,B);m.onBeforeShadow(n,m,y,_,R,V,null),n.renderBufferDirect(_,null,R,V,m,null),m.onAfterShadow(n,m,y,_,R,V,null)}}let N=m.children;for(let R=0,Q=N.length;R<Q;R++)x(N[R],y,_,w,S,B)}function b(m){m.target.removeEventListener("dispose",b);for(let _ in c){let w=c[_],S=m.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}function MC(n,e){function t(){let F=!1,ie=new tn,ne=null,be=new tn(0,0,0,0);return{setMask:function(xe){ne!==xe&&!F&&(n.colorMask(xe,xe,xe,xe),ne=xe)},setLocked:function(xe){F=xe},setClear:function(xe,Ve,He,ot,Ee){Ee===!0&&(xe*=ot,Ve*=ot,He*=ot),ie.set(xe,Ve,He,ot),be.equals(ie)===!1&&(n.clearColor(xe,Ve,He,ot),be.copy(ie))},reset:function(){F=!1,ne=null,be.set(-1,0,0,0)}}}function i(){let F=!1,ie=!1,ne=null,be=null,xe=null;return{setReversed:function(Ve){if(ie!==Ve){let He=e.get("EXT_clip_control");Ve?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),ie=Ve;let ot=xe;xe=null,this.setClear(ot)}},getReversed:function(){return ie},setTest:function(Ve){Ve?_e(n.DEPTH_TEST):qe(n.DEPTH_TEST)},setMask:function(Ve){ne!==Ve&&!F&&(n.depthMask(Ve),ne=Ve)},setFunc:function(Ve){if(ie&&(Ve=$d[Ve]),be!==Ve){switch(Ve){case Fa:n.depthFunc(n.NEVER);break;case Pa:n.depthFunc(n.ALWAYS);break;case Ua:n.depthFunc(n.LESS);break;case Bs:n.depthFunc(n.LEQUAL);break;case ka:n.depthFunc(n.EQUAL);break;case Oa:n.depthFunc(n.GEQUAL);break;case Ga:n.depthFunc(n.GREATER);break;case Ha:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}be=Ve}},setLocked:function(Ve){F=Ve},setClear:function(Ve){xe!==Ve&&(xe=Ve,ie&&(Ve=1-Ve),n.clearDepth(Ve))},reset:function(){F=!1,ne=null,be=null,xe=null,ie=!1}}}function r(){let F=!1,ie=null,ne=null,be=null,xe=null,Ve=null,He=null,ot=null,Ee=null;return{setTest:function(Ue){F||(Ue?_e(n.STENCIL_TEST):qe(n.STENCIL_TEST))},setMask:function(Ue){ie!==Ue&&!F&&(n.stencilMask(Ue),ie=Ue)},setFunc:function(Ue,it,Re){(ne!==Ue||be!==it||xe!==Re)&&(n.stencilFunc(Ue,it,Re),ne=Ue,be=it,xe=Re)},setOp:function(Ue,it,Re){(Ve!==Ue||He!==it||ot!==Re)&&(n.stencilOp(Ue,it,Re),Ve=Ue,He=it,ot=Re)},setLocked:function(Ue){F=Ue},setClear:function(Ue){Ee!==Ue&&(n.clearStencil(Ue),Ee=Ue)},reset:function(){F=!1,ie=null,ne=null,be=null,xe=null,Ve=null,He=null,ot=null,Ee=null}}}let s=new t,o=new i,a=new r,l={},c=new WeakMap,u={},d={},g={},A=new WeakMap,f=[],E=null,p=!1,h=null,I=null,C=null,x=null,b=null,m=null,y=null,_=new xt(0,0,0),w=0,S=!1,B=null,U=null,N=null,R=null,Q=null,V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,z=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(H)[1]),L=z>=1):H.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),L=z>=2);let X=null,K={},Ae=n.getParameter(n.SCISSOR_BOX),ve=n.getParameter(n.VIEWPORT),Y=new tn().fromArray(Ae),ge=new tn().fromArray(ve);function Te(F,ie,ne,be){let xe=new Uint8Array(4),Ve=n.createTexture();n.bindTexture(F,Ve),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let He=0;He<ne;He++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(ie,0,n.RGBA,1,1,be,0,n.RGBA,n.UNSIGNED_BYTE,xe):n.texImage2D(ie+He,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,xe);return Ve}let Fe={};Fe[n.TEXTURE_2D]=Te(n.TEXTURE_2D,n.TEXTURE_2D,1),Fe[n.TEXTURE_CUBE_MAP]=Te(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Fe[n.TEXTURE_2D_ARRAY]=Te(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Fe[n.TEXTURE_3D]=Te(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),_e(n.DEPTH_TEST),o.setFunc(Bs),Pe(!1),we(zu),_e(n.CULL_FACE),me(Bi);function _e(F){u[F]!==!0&&(n.enable(F),u[F]=!0)}function qe(F){u[F]!==!1&&(n.disable(F),u[F]=!1)}function gt(F,ie){return g[F]!==ie?(n.bindFramebuffer(F,ie),g[F]=ie,F===n.DRAW_FRAMEBUFFER&&(g[n.FRAMEBUFFER]=ie),F===n.FRAMEBUFFER&&(g[n.DRAW_FRAMEBUFFER]=ie),!0):!1}function We(F,ie){let ne=f,be=!1;if(F){ne=A.get(ie),ne===void 0&&(ne=[],A.set(ie,ne));let xe=F.textures;if(ne.length!==xe.length||ne[0]!==n.COLOR_ATTACHMENT0){for(let Ve=0,He=xe.length;Ve<He;Ve++)ne[Ve]=n.COLOR_ATTACHMENT0+Ve;ne.length=xe.length,be=!0}}else ne[0]!==n.BACK&&(ne[0]=n.BACK,be=!0);be&&n.drawBuffers(ne)}function et(F){return E!==F?(n.useProgram(F),E=F,!0):!1}let st={[is]:n.FUNC_ADD,[Id]:n.FUNC_SUBTRACT,[Cd]:n.FUNC_REVERSE_SUBTRACT};st[xd]=n.MIN,st[_d]=n.MAX;let re={[bd]:n.ZERO,[vd]:n.ONE,[Vd]:n.SRC_COLOR,[Ju]:n.SRC_ALPHA,[Rd]:n.SRC_ALPHA_SATURATE,[Bd]:n.DST_COLOR,[Sd]:n.DST_ALPHA,[Md]:n.ONE_MINUS_SRC_COLOR,[Xu]:n.ONE_MINUS_SRC_ALPHA,[Td]:n.ONE_MINUS_DST_COLOR,[wd]:n.ONE_MINUS_DST_ALPHA,[Dd]:n.CONSTANT_COLOR,[Ld]:n.ONE_MINUS_CONSTANT_COLOR,[Qd]:n.CONSTANT_ALPHA,[Nd]:n.ONE_MINUS_CONSTANT_ALPHA};function me(F,ie,ne,be,xe,Ve,He,ot,Ee,Ue){if(F===Bi){p===!0&&(qe(n.BLEND),p=!1);return}if(p===!1&&(_e(n.BLEND),p=!0),F!==yd){if(F!==h||Ue!==S){if((I!==is||b!==is)&&(n.blendEquation(n.FUNC_ADD),I=is,b=is),Ue)switch(F){case Us:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case qu:n.blendFunc(n.ONE,n.ONE);break;case Wu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Yu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:lt("WebGLState: Invalid blending: ",F);break}else switch(F){case Us:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case qu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Wu:lt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yu:lt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:lt("WebGLState: Invalid blending: ",F);break}C=null,x=null,m=null,y=null,_.set(0,0,0),w=0,h=F,S=Ue}return}xe=xe||ie,Ve=Ve||ne,He=He||be,(ie!==I||xe!==b)&&(n.blendEquationSeparate(st[ie],st[xe]),I=ie,b=xe),(ne!==C||be!==x||Ve!==m||He!==y)&&(n.blendFuncSeparate(re[ne],re[be],re[Ve],re[He]),C=ne,x=be,m=Ve,y=He),(ot.equals(_)===!1||Ee!==w)&&(n.blendColor(ot.r,ot.g,ot.b,Ee),_.copy(ot),w=Ee),h=F,S=!1}function ye(F,ie){F.side===sn?qe(n.CULL_FACE):_e(n.CULL_FACE);let ne=F.side===Hn;ie&&(ne=!ne),Pe(ne),F.blending===Us&&F.transparent===!1?me(Bi):me(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),s.setMask(F.colorWrite);let be=F.stencilWrite;a.setTest(be),be&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Ye(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?_e(n.SAMPLE_ALPHA_TO_COVERAGE):qe(n.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(F){B!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),B=F)}function we(F){F!==gd?(_e(n.CULL_FACE),F!==U&&(F===zu?n.cullFace(n.BACK):F===md?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):qe(n.CULL_FACE),U=F}function tt(F){F!==N&&(L&&n.lineWidth(F),N=F)}function Ye(F,ie,ne){F?(_e(n.POLYGON_OFFSET_FILL),(R!==ie||Q!==ne)&&(R=ie,Q=ne,o.getReversed()&&(ie=-ie,ne=-ne),n.polygonOffset(ie,ne))):qe(n.POLYGON_OFFSET_FILL)}function at(F){F?_e(n.SCISSOR_TEST):qe(n.SCISSOR_TEST)}function ut(F){F===void 0&&(F=n.TEXTURE0+V-1),X!==F&&(n.activeTexture(F),X=F)}function Z(F,ie,ne){ne===void 0&&(X===null?ne=n.TEXTURE0+V-1:ne=X);let be=K[ne];be===void 0&&(be={type:void 0,texture:void 0},K[ne]=be),(be.type!==F||be.texture!==ie)&&(X!==ne&&(n.activeTexture(ne),X=ne),n.bindTexture(F,ie||Fe[F]),be.type=F,be.texture=ie)}function T(){let F=K[X];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Le(){try{n.compressedTexImage2D(...arguments)}catch(F){lt("WebGLState:",F)}}function he(){try{n.compressedTexImage3D(...arguments)}catch(F){lt("WebGLState:",F)}}function Ge(){try{n.texSubImage2D(...arguments)}catch(F){lt("WebGLState:",F)}}function se(){try{n.texSubImage3D(...arguments)}catch(F){lt("WebGLState:",F)}}function nt(){try{n.compressedTexSubImage2D(...arguments)}catch(F){lt("WebGLState:",F)}}function Se(){try{n.compressedTexSubImage3D(...arguments)}catch(F){lt("WebGLState:",F)}}function Je(){try{n.texStorage2D(...arguments)}catch(F){lt("WebGLState:",F)}}function D(){try{n.texStorage3D(...arguments)}catch(F){lt("WebGLState:",F)}}function v(){try{n.texImage2D(...arguments)}catch(F){lt("WebGLState:",F)}}function G(){try{n.texImage3D(...arguments)}catch(F){lt("WebGLState:",F)}}function te(F){return d[F]!==void 0?d[F]:n.getParameter(F)}function j(F,ie){d[F]!==ie&&(n.pixelStorei(F,ie),d[F]=ie)}function oe(F){Y.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),Y.copy(F))}function de(F){ge.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),ge.copy(F))}function $(F,ie){let ne=c.get(ie);ne===void 0&&(ne=new WeakMap,c.set(ie,ne));let be=ne.get(F);be===void 0&&(be=n.getUniformBlockIndex(ie,F.name),n.uniformBlockBinding(ie,be,be),ne.set(F,be))}function W(F,ie,ne){let xe=c.get(ie).get(F);l[xe]!==ne&&(n.bindBufferBase(n.UNIFORM_BUFFER,xe,ne),l[xe]=ne)}function fe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},X=null,K={},g={},l={},A=new WeakMap,f=[],E=null,p=!1,h=null,I=null,C=null,x=null,b=null,m=null,y=null,_=new xt(0,0,0),w=0,S=!1,B=null,U=null,N=null,R=null,Q=null,Y.set(0,0,n.canvas.width,n.canvas.height),ge.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:_e,disable:qe,bindFramebuffer:gt,drawBuffers:We,useProgram:et,setBlending:me,setMaterial:ye,setFlipSided:Pe,setCullFace:we,setLineWidth:tt,setPolygonOffset:Ye,setScissorTest:at,activeTexture:ut,bindTexture:Z,unbindTexture:T,compressedTexImage2D:Le,compressedTexImage3D:he,texImage2D:v,texImage3D:G,pixelStorei:j,getParameter:te,updateUBOMapping:$,uniformBlockBinding:W,texStorage2D:Je,texStorage3D:D,texSubImage2D:Ge,texSubImage3D:se,compressedTexSubImage2D:nt,compressedTexSubImage3D:Se,scissor:oe,viewport:de,reset:fe}}function SC(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pe,u=new WeakMap,d=new Set,g,A=new WeakMap,f=new Set,E=new FinalizationRegistry(D=>f.delete(D)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(D,v){return p?new OffscreenCanvas(D,v):yo("canvas")}function I(D,v,G){let te=1,j=Je(D);if((j.width>G||j.height>G)&&(te=G/Math.max(j.width,j.height)),te<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let oe=Math.floor(te*j.width),de=Math.floor(te*j.height);g===void 0&&(g=h(oe,de));let $=v?h(oe,de):g;return $.width=oe,$.height=de,$.getContext("2d").drawImage(D,0,0,oe,de),rt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+oe+"x"+de+")."),$}else return"data"in D&&rt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),D;return D}function C(D){return D.generateMipmaps}function x(D){n.generateMipmap(D)}function b(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function m(D,v,G,te,j,oe=!1){if(D!==null){if(n[D]!==void 0)return n[D];rt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let de;te&&(de=e.get("EXT_texture_norm16"),de||rt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=v;if(v===n.RED&&(G===n.FLOAT&&($=n.R32F),G===n.HALF_FLOAT&&($=n.R16F),G===n.UNSIGNED_BYTE&&($=n.R8),G===n.UNSIGNED_SHORT&&de&&($=de.R16_EXT),G===n.SHORT&&de&&($=de.R16_SNORM_EXT)),v===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&($=n.R8UI),G===n.UNSIGNED_SHORT&&($=n.R16UI),G===n.UNSIGNED_INT&&($=n.R32UI),G===n.BYTE&&($=n.R8I),G===n.SHORT&&($=n.R16I),G===n.INT&&($=n.R32I)),v===n.RG&&(G===n.FLOAT&&($=n.RG32F),G===n.HALF_FLOAT&&($=n.RG16F),G===n.UNSIGNED_BYTE&&($=n.RG8),G===n.UNSIGNED_SHORT&&de&&($=de.RG16_EXT),G===n.SHORT&&de&&($=de.RG16_SNORM_EXT)),v===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&($=n.RG8UI),G===n.UNSIGNED_SHORT&&($=n.RG16UI),G===n.UNSIGNED_INT&&($=n.RG32UI),G===n.BYTE&&($=n.RG8I),G===n.SHORT&&($=n.RG16I),G===n.INT&&($=n.RG32I)),v===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&($=n.RGB8UI),G===n.UNSIGNED_SHORT&&($=n.RGB16UI),G===n.UNSIGNED_INT&&($=n.RGB32UI),G===n.BYTE&&($=n.RGB8I),G===n.SHORT&&($=n.RGB16I),G===n.INT&&($=n.RGB32I)),v===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&($=n.RGBA8UI),G===n.UNSIGNED_SHORT&&($=n.RGBA16UI),G===n.UNSIGNED_INT&&($=n.RGBA32UI),G===n.BYTE&&($=n.RGBA8I),G===n.SHORT&&($=n.RGBA16I),G===n.INT&&($=n.RGBA32I)),v===n.RGB&&(G===n.UNSIGNED_SHORT&&de&&($=de.RGB16_EXT),G===n.SHORT&&de&&($=de.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),v===n.RGBA){let W=oe?mo:Vt.getTransfer(j);G===n.FLOAT&&($=n.RGBA32F),G===n.HALF_FLOAT&&($=n.RGBA16F),G===n.UNSIGNED_BYTE&&($=W===Lt?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&de&&($=de.RGBA16_EXT),G===n.SHORT&&de&&($=de.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function y(D,v){let G;return D?v===null||v===Ii||v===ss?G=n.DEPTH24_STENCIL8:v===ni?G=n.DEPTH32F_STENCIL8:v===Os&&(G=n.DEPTH24_STENCIL8,rt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Ii||v===ss?G=n.DEPTH_COMPONENT24:v===ni?G=n.DEPTH_COMPONENT32F:v===Os&&(G=n.DEPTH_COMPONENT16),G}function _(D,v){return C(D)===!0||D.isFramebufferTexture&&D.minFilter!==_n&&D.minFilter!==On?Math.log2(Math.max(v.width,v.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?v.mipmaps.length:1}function w(D){let v=new WeakRef(D);i.get(D).__ref=v,f.add(v),E.register(D,v,v)}function S(D){let v=i.get(D).__ref;v!==void 0&&(f.delete(v),E.unregister(v))}function B(D){N(D.target)}function U(D){R(D.target)}function N(D){D.removeEventListener("dispose",B),S(D),V(D),D.isVideoTexture&&u.delete(D),D.isHTMLTexture&&d.delete(D)}function R(D){D.removeEventListener("dispose",U),S(D),z(D)}function Q(){for(let D of f){let v=D.deref();v!==void 0&&(v.isRenderTarget===!0?R(v):N(v))}f.clear(),d.clear()}function V(D){let v=i.get(D);if(v.__webglInit===void 0)return;let G=D.source,te=A.get(G);if(te){let j=te[v.__cacheKey];j.usedTimes--,j.usedTimes===0&&L(D),Object.keys(te).length===0&&A.delete(G)}i.remove(D)}function L(D){let v=i.get(D);n.deleteTexture(v.__webglTexture);let G=D.source,te=A.get(G);delete te[v.__cacheKey],o.memory.textures--}function z(D){let v=i.get(D);v.__depthDisposeCallback&&v.__depthDisposeCallback();let G=D.depthTexture;if(G&&G.renderTarget===D&&N(G),D.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(v.__webglFramebuffer[j]))for(let oe=0;oe<v.__webglFramebuffer[j].length;oe++)n.deleteFramebuffer(v.__webglFramebuffer[j][oe]);else n.deleteFramebuffer(v.__webglFramebuffer[j]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[j])}else{if(Array.isArray(v.__webglFramebuffer))for(let j=0;j<v.__webglFramebuffer.length;j++)n.deleteFramebuffer(v.__webglFramebuffer[j]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let j=0;j<v.__webglColorRenderbuffer.length;j++)v.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[j]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let te=D.textures;for(let j=0,oe=te.length;j<oe;j++){let de=i.get(te[j]);de.__webglTexture&&(n.deleteTexture(de.__webglTexture),o.memory.textures--),i.remove(te[j])}i.remove(D)}let H=0;function X(){H=0}function K(){return H}function Ae(D){H=D}function ve(){let D=H;return D>=r.maxTextures&&rt("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+r.maxTextures),H+=1,D}function Y(D){let v=[];return v.push(D.wrapS),v.push(D.wrapT),v.push(D.wrapR||0),v.push(D.magFilter),v.push(D.minFilter),v.push(D.anisotropy),v.push(D.internalFormat),v.push(D.format),v.push(D.type),v.push(D.generateMipmaps),v.push(D.mipmapsAutoUpdate),v.push(D.premultiplyAlpha),v.push(D.flipY),v.push(D.unpackAlignment),v.push(D.colorSpace),v.join()}function ge(D,v){let G=i.get(D);if(D.isVideoTexture&&nt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&G.__version!==D.version){let te=D.image;if(te===null)rt("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)rt("WebGLRenderer: Texture marked for update but image is incomplete");else{ye(G,D,v);return}}else D.isExternalTexture&&(G.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+v)}function Te(D,v){let G=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&G.__version!==D.version){ye(G,D,v);return}else D.isExternalTexture&&(G.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+v)}function Fe(D,v){let G=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&G.__version!==D.version){ye(G,D,v);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+v)}function _e(D,v){let G=i.get(D);if(D.version>0&&G.__version!==D.version){Pe(G,D,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+v)}let qe={[za]:n.REPEAT,[Mi]:n.CLAMP_TO_EDGE,[qa]:n.MIRRORED_REPEAT},gt={[_n]:n.NEAREST,[Ud]:n.NEAREST_MIPMAP_NEAREST,[Fo]:n.NEAREST_MIPMAP_LINEAR,[On]:n.LINEAR,[bl]:n.LINEAR_MIPMAP_NEAREST,[Ki]:n.LINEAR_MIPMAP_LINEAR},We={[Hd]:n.NEVER,[pA]:n.ALWAYS,[zd]:n.LESS,[dA]:n.LEQUAL,[qd]:n.EQUAL,[fA]:n.GEQUAL,[Wd]:n.GREATER,[Yd]:n.NOTEQUAL};function et(D,v){if(v.type===ni&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===On||v.magFilter===bl||v.magFilter===Fo||v.magFilter===Ki||v.minFilter===On||v.minFilter===bl||v.minFilter===Fo||v.minFilter===Ki)&&rt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,qe[v.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,qe[v.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,qe[v.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,gt[v.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,gt[v.minFilter]),v.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,We[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===_n||v.minFilter!==Fo&&v.minFilter!==Ki||v.type===ni&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");n.texParameterf(D,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,r.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function st(D,v){let G=!1;D.__webglInit===void 0&&(D.__webglInit=!0,v.addEventListener("dispose",B),w(v));let te=v.source,j=A.get(te);j===void 0&&(j={},A.set(te,j));let oe=Y(v);if(oe!==D.__cacheKey){j[oe]===void 0&&(j[oe]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),j[oe].usedTimes++;let de=j[D.__cacheKey];de!==void 0&&(j[D.__cacheKey].usedTimes--,de.usedTimes===0&&L(v)),D.__cacheKey=oe,D.__webglTexture=j[oe].texture}return G}function re(D,v,G){return Math.floor(Math.floor(D/G)/v)}function me(D,v,G,te){let oe=D.updateRanges;if(oe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,G,te,v.data);else{oe.sort((F,ie)=>F.start-ie.start);let de=0;for(let F=1;F<oe.length;F++){let ie=oe[de],ne=oe[F],be=ie.start+ie.count,xe=re(ne.start,v.width,4),Ve=re(ie.start,v.width,4);ne.start<=be+1&&xe===Ve&&re(ne.start+ne.count-1,v.width,4)===xe?ie.count=Math.max(ie.count,ne.start+ne.count-ie.start):(++de,oe[de]=ne)}oe.length=de+1;let $=t.getParameter(n.UNPACK_ROW_LENGTH),W=t.getParameter(n.UNPACK_SKIP_PIXELS),fe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let F=0,ie=oe.length;F<ie;F++){let ne=oe[F],be=Math.floor(ne.start/4),xe=Math.ceil(ne.count/4),Ve=be%v.width,He=Math.floor(be/v.width),ot=xe,Ee=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ve),t.pixelStorei(n.UNPACK_SKIP_ROWS,He),t.texSubImage2D(n.TEXTURE_2D,0,Ve,He,ot,Ee,G,te,v.data)}D.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,$),t.pixelStorei(n.UNPACK_SKIP_PIXELS,W),t.pixelStorei(n.UNPACK_SKIP_ROWS,fe)}}function ye(D,v,G){let te=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(te=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(te=n.TEXTURE_3D);let j=st(D,v),oe=v.source;t.bindTexture(te,D.__webglTexture,n.TEXTURE0+G);let de=i.get(oe);if(oe.version!==de.__version||j===!0){if(t.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let Ee=Vt.getPrimaries(Vt.workingColorSpace),Ue=v.colorSpace===$i?null:Vt.getPrimaries(v.colorSpace),it=v.colorSpace===$i||Ee===Ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,it)}t.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment);let W=I(v.image,!1,r.maxTextureSize);W=Se(v,W);let fe=s.convert(v.format,v.colorSpace),F=s.convert(v.type),ie=m(v.internalFormat,fe,F,v.normalized,v.colorSpace,v.isVideoTexture);et(te,v);let ne,be=v.mipmaps,xe=v.isVideoTexture!==!0,Ve=de.__version===void 0||j===!0,He=oe.dataReady,ot=_(v,W);if(v.isDepthTexture)ie=y(v.format===Zi,v.type),Ve&&(xe?t.texStorage2D(n.TEXTURE_2D,1,ie,W.width,W.height):t.texImage2D(n.TEXTURE_2D,0,ie,W.width,W.height,0,fe,F,null));else if(v.isDataTexture)if(be.length>0){xe&&Ve&&t.texStorage2D(n.TEXTURE_2D,ot,ie,be[0].width,be[0].height);for(let Ee=0,Ue=be.length;Ee<Ue;Ee++)ne=be[Ee],xe?He&&t.texSubImage2D(n.TEXTURE_2D,Ee,0,0,ne.width,ne.height,fe,F,ne.data):t.texImage2D(n.TEXTURE_2D,Ee,ie,ne.width,ne.height,0,fe,F,ne.data);v.generateMipmaps=!1}else xe?(Ve&&t.texStorage2D(n.TEXTURE_2D,ot,ie,W.width,W.height),He&&me(v,W,fe,F)):t.texImage2D(n.TEXTURE_2D,0,ie,W.width,W.height,0,fe,F,W.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){xe&&Ve&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ot,ie,be[0].width,be[0].height,W.depth);for(let Ee=0,Ue=be.length;Ee<Ue;Ee++)if(ne=be[Ee],v.format!==xi)if(fe!==null)if(xe){if(He)if(v.layerUpdates.size>0){let it=xA(ne.width,ne.height,v.format,v.type);for(let Re of v.layerUpdates){let Mt=ne.data.subarray(Re*it/ne.data.BYTES_PER_ELEMENT,(Re+1)*it/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ee,0,0,Re,ne.width,ne.height,1,fe,Mt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ee,0,0,0,ne.width,ne.height,W.depth,fe,ne.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Ee,ie,ne.width,ne.height,W.depth,0,ne.data,0,0);else rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xe?He&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Ee,0,0,0,ne.width,ne.height,W.depth,fe,F,ne.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Ee,ie,ne.width,ne.height,W.depth,0,fe,F,ne.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{xe&&Ve&&t.texStorage2D(n.TEXTURE_2D,ot,ie,be[0].width,be[0].height);for(let Ee=0,Ue=be.length;Ee<Ue;Ee++)ne=be[Ee],v.format!==xi?fe!==null?xe?He&&t.compressedTexSubImage2D(n.TEXTURE_2D,Ee,0,0,ne.width,ne.height,fe,ne.data):t.compressedTexImage2D(n.TEXTURE_2D,Ee,ie,ne.width,ne.height,0,ne.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?He&&t.texSubImage2D(n.TEXTURE_2D,Ee,0,0,ne.width,ne.height,fe,F,ne.data):t.texImage2D(n.TEXTURE_2D,Ee,ie,ne.width,ne.height,0,fe,F,ne.data)}else if(v.isDataArrayTexture)if(xe){if(Ve&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ot,ie,W.width,W.height,W.depth),He)if(v.layerUpdates.size>0){let Ee=xA(W.width,W.height,v.format,v.type);for(let Ue of v.layerUpdates){let it=W.data.subarray(Ue*Ee/W.data.BYTES_PER_ELEMENT,(Ue+1)*Ee/W.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ue,W.width,W.height,1,fe,F,it)}v.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,W.width,W.height,W.depth,fe,F,W.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ie,W.width,W.height,W.depth,0,fe,F,W.data);else if(v.isData3DTexture)xe?(Ve&&t.texStorage3D(n.TEXTURE_3D,ot,ie,W.width,W.height,W.depth),He&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,W.width,W.height,W.depth,fe,F,W.data)):t.texImage3D(n.TEXTURE_3D,0,ie,W.width,W.height,W.depth,0,fe,F,W.data);else if(v.isFramebufferTexture){if(Ve)if(xe)t.texStorage2D(n.TEXTURE_2D,ot,ie,W.width,W.height);else{let Ee=W.width,Ue=W.height;for(let it=0;it<ot;it++)t.texImage2D(n.TEXTURE_2D,it,ie,Ee,Ue,0,fe,F,null),Ee>>=1,Ue>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in n){let Ee=n.canvas;if(Ee.hasAttribute("layoutsubtree")||Ee.setAttribute("layoutsubtree","true"),W.parentNode!==Ee){Ee.appendChild(W),d.add(v),Ee.onpaint=Ue=>{let it=Ue.changedElements;for(let Re of d)it.includes(Re.image)&&(Re.needsUpdate=!0)},Ee.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,W);else{let it=n.RGBA,Re=n.RGBA,Mt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,it,Re,Mt,W)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(be.length>0){if(xe&&Ve){let Ee=Je(be[0]);t.texStorage2D(n.TEXTURE_2D,ot,ie,Ee.width,Ee.height)}for(let Ee=0,Ue=be.length;Ee<Ue;Ee++)ne=be[Ee],xe?He&&t.texSubImage2D(n.TEXTURE_2D,Ee,0,0,fe,F,ne):t.texImage2D(n.TEXTURE_2D,Ee,ie,fe,F,ne);v.generateMipmaps=!1}else if(xe){if(Ve){let Ee=Je(W);t.texStorage2D(n.TEXTURE_2D,ot,ie,Ee.width,Ee.height)}He&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,fe,F,W)}else t.texImage2D(n.TEXTURE_2D,0,ie,fe,F,W);C(v)&&v.mipmapsAutoUpdate===!0&&x(te),de.__version=oe.version,v.onUpdate&&v.onUpdate(v)}D.__version=v.version}function Pe(D,v,G){if(v.image.length!==6)return;let te=st(D,v),j=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+G);let oe=i.get(j);if(j.version!==oe.__version||te===!0){t.activeTexture(n.TEXTURE0+G);let de=Vt.getPrimaries(Vt.workingColorSpace),$=v.colorSpace===$i?null:Vt.getPrimaries(v.colorSpace),W=v.colorSpace===$i||de===$?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,W);let fe=v.isCompressedTexture||v.image[0].isCompressedTexture,F=v.image[0]&&v.image[0].isDataTexture,ie=[];for(let Re=0;Re<6;Re++)!fe&&!F?ie[Re]=I(v.image[Re],!0,r.maxCubemapSize):ie[Re]=F?v.image[Re].image:v.image[Re],ie[Re]=Se(v,ie[Re]);let ne=ie[0],be=s.convert(v.format,v.colorSpace),xe=s.convert(v.type),Ve=m(v.internalFormat,be,xe,v.normalized,v.colorSpace),He=v.isVideoTexture!==!0,ot=oe.__version===void 0||te===!0,Ee=j.dataReady,Ue=_(v,ne);et(n.TEXTURE_CUBE_MAP,v);let it;if(v.isDepthTexture){if(Ve=y(v.format===Zi,v.type),ot)if(He)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ve,ne.width,ne.height);else for(let Re=0;Re<6;Re++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Ve,ne.width,ne.height,0,be,xe,null)}else if(fe){He&&ot&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ue,Ve,ne.width,ne.height);for(let Re=0;Re<6;Re++){it=ie[Re].mipmaps;for(let Mt=0;Mt<it.length;Mt++){let kt=it[Mt];v.format!==xi?be!==null?He?Ee&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Mt,0,0,kt.width,kt.height,be,kt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Mt,Ve,kt.width,kt.height,0,kt.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):He?Ee&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Mt,0,0,kt.width,kt.height,be,xe,kt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Mt,Ve,kt.width,kt.height,0,be,xe,kt.data)}}}else{if(it=v.mipmaps,He&&ot){it.length>0&&Ue++;let Re=Je(ie[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ue,Ve,Re.width,Re.height)}for(let Re=0;Re<6;Re++)if(F){He?Ee&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,ie[Re].width,ie[Re].height,be,xe,ie[Re].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Ve,ie[Re].width,ie[Re].height,0,be,xe,ie[Re].data);for(let Mt=0;Mt<it.length;Mt++){let Zn=it[Mt].image[Re].image;He?Ee&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Mt+1,0,0,Zn.width,Zn.height,be,xe,Zn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Mt+1,Ve,Zn.width,Zn.height,0,be,xe,Zn.data)}}else{He?Ee&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,be,xe,ie[Re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Ve,be,xe,ie[Re]);for(let Mt=0;Mt<it.length;Mt++){let kt=it[Mt];He?Ee&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Mt+1,0,0,be,xe,kt.image[Re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Mt+1,Ve,be,xe,kt.image[Re])}}}C(v)&&v.mipmapsAutoUpdate===!0&&x(n.TEXTURE_CUBE_MAP),oe.__version=j.version,v.onUpdate&&v.onUpdate(v)}D.__version=v.version}function we(D,v,G,te,j,oe){let de=s.convert(G.format,G.colorSpace),$=s.convert(G.type),W=m(G.internalFormat,de,$,G.normalized,G.colorSpace),fe=i.get(v),F=i.get(G);if(F.__renderTarget=v,!fe.__hasExternalTextures){let ie=Math.max(1,v.width>>oe),ne=Math.max(1,v.height>>oe);j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?t.texImage3D(j,oe,W,ie,ne,v.depth,0,de,$,null):t.texImage2D(j,oe,W,ie,ne,0,de,$,null)}t.bindFramebuffer(n.FRAMEBUFFER,D),se(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,te,j,F.__webglTexture,0,Ge(v)):(j===n.TEXTURE_2D||j>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,te,j,F.__webglTexture,oe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function tt(D,v,G){if(n.bindRenderbuffer(n.RENDERBUFFER,D),v.depthBuffer){let te=v.depthTexture,j=te&&te.isDepthTexture?te.type:null,oe=y(v.stencilBuffer,j),de=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;se(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ge(v),oe,v.width,v.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ge(v),oe,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,oe,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,de,n.RENDERBUFFER,D)}else{let te=v.textures;for(let j=0;j<te.length;j++){let oe=te[j],de=s.convert(oe.format,oe.colorSpace),$=s.convert(oe.type),W=m(oe.internalFormat,de,$,oe.normalized,oe.colorSpace);se(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ge(v),W,v.width,v.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ge(v),W,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,W,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ye(D,v,G){let te=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,D),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=i.get(v.depthTexture);j.__renderTarget=v;let oe=te?v.depthTexture.image[0]:v.depthTexture.image;(!j.__webglTexture||oe.width!==v.width||oe.height!==v.height)&&(oe.width=v.width,oe.height=v.height,v.depthTexture.needsUpdate=!0),te?_e(v.depthTexture,0):ge(v.depthTexture,0);let de=j.__webglTexture,$=Ge(v),W=te?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,fe=v.depthTexture.format===Zi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(v.depthTexture.format===Ji)se(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,W,de,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,fe,W,de,0);else if(v.depthTexture.format===Zi)se(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,W,de,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,fe,W,de,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function at(D){let v=i.get(D),G=D.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==D.depthTexture){let te=D.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),te){let j=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,te.removeEventListener("dispose",j)};te.addEventListener("dispose",j),v.__depthDisposeCallback=j}v.__boundDepthTexture=te}if(D.depthTexture&&!v.__autoAllocateDepthBuffer)if(G)for(let te=0;te<6;te++)Ye(v.__webglFramebuffer[te],D,te);else D.texture.mipmaps.length>0?Ye(v.__webglFramebuffer[0],D,0):Ye(v.__webglFramebuffer,D,0);else if(G){v.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[te]),v.__webglDepthbuffer[te]===void 0)v.__webglDepthbuffer[te]=n.createRenderbuffer(),tt(v.__webglDepthbuffer[te],D,!1);else{let j=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=v.__webglDepthbuffer[te];n.bindRenderbuffer(n.RENDERBUFFER,oe),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,oe)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),tt(v.__webglDepthbuffer,D,!1);else{let j=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,oe),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,oe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ut(D,v,G){let te=i.get(D);v!==void 0&&we(te.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&at(D)}function Z(D){let v=D.texture,G=i.get(D),te=i.get(v);D.addEventListener("dispose",U),w(D);let j=D.textures,oe=D.isWebGLCubeRenderTarget===!0,de=j.length>1;if(de||(te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture()),te.__version=v.version,o.memory.textures++),oe){G.__webglFramebuffer=[];for(let $=0;$<6;$++)if(v.mipmaps.length>0){G.__webglFramebuffer[$]=[];for(let W=0;W<v.mipmaps.length;W++)G.__webglFramebuffer[$][W]=n.createFramebuffer()}else G.__webglFramebuffer[$]=n.createFramebuffer()}else{if(v.mipmaps.length>0){G.__webglFramebuffer=[];for(let $=0;$<v.mipmaps.length;$++)G.__webglFramebuffer[$]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(de)for(let $=0,W=j.length;$<W;$++){let fe=i.get(j[$]);fe.__webglTexture===void 0&&(fe.__webglTexture=n.createTexture(),o.memory.textures++)}if(D.samples>0&&se(D)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let $=0;$<j.length;$++){let W=j[$];G.__webglColorRenderbuffer[$]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[$]);let fe=s.convert(W.format,W.colorSpace),F=s.convert(W.type),ie=m(W.internalFormat,fe,F,W.normalized,W.colorSpace,D.isXRRenderTarget===!0),ne=Ge(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,ne,ie,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.RENDERBUFFER,G.__webglColorRenderbuffer[$])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),tt(G.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(oe){t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture),et(n.TEXTURE_CUBE_MAP,v);for(let $=0;$<6;$++)if(v.mipmaps.length>0)for(let W=0;W<v.mipmaps.length;W++)we(G.__webglFramebuffer[$][W],D,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,W);else we(G.__webglFramebuffer[$],D,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);C(v)?x(n.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(de){for(let $=0,W=j.length;$<W;$++){let fe=j[$],F=i.get(fe),ie=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ie=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ie,F.__webglTexture),et(ie,fe),we(G.__webglFramebuffer,D,fe,n.COLOR_ATTACHMENT0+$,ie,0),C(fe)&&x(ie)}t.unbindTexture()}else{let $=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&($=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture($,te.__webglTexture),et($,v),v.mipmaps.length>0)for(let W=0;W<v.mipmaps.length;W++)we(G.__webglFramebuffer[W],D,v,n.COLOR_ATTACHMENT0,$,W);else we(G.__webglFramebuffer,D,v,n.COLOR_ATTACHMENT0,$,0);C(v)?x($):v.mipmaps.length>0&&n.texParameteri($,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&at(D)}function T(D){let v=D.textures;for(let G=0,te=v.length;G<te;G++){let j=v[G];if(C(j)&&j.mipmapsAutoUpdate===!0){let oe=b(D),de=i.get(j).__webglTexture;t.bindTexture(oe,de),x(oe),t.unbindTexture()}}}let Le=[];function he(D){if(D.samples>0){if(se(D)===!1){let v=D.textures,G=D.width,te=D.height,j=n.COLOR_BUFFER_BIT,oe=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=i.get(D),$=v.length>1;if($)for(let fe=0;fe<v.length;fe++)t.bindFramebuffer(n.FRAMEBUFFER,de.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,de.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let fe=0;fe<v.length;fe++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(j|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(j|=n.STENCIL_BUFFER_BIT)),$){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,de.__webglColorRenderbuffer[fe]);let F=i.get(v[fe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,F,0)}n.blitFramebuffer(0,0,G,te,0,0,G,te,j,n.NEAREST),l===!0&&(Le.length=0,Le.push(n.COLOR_ATTACHMENT0+fe),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Le.push(oe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Le))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),$)for(let fe=0;fe<v.length;fe++){t.bindFramebuffer(n.FRAMEBUFFER,de.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,de.__webglColorRenderbuffer[fe]);let F=i.get(v[fe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,de.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,F,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let v=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function Ge(D){return Math.min(r.maxSamples,D.samples)}function se(D){let v=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function nt(D){let v=o.render.frame;u.get(D)!==v&&(u.set(D,v),D.update())}function Se(D,v){let G=D.colorSpace,te=D.format,j=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||G!==go&&G!==$i&&(Vt.getTransfer(G)===Lt?(te!==xi||j!==Qn)&&rt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):lt("WebGLTextures: Unsupported texture color space:",G)),v}function Je(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=ve,this.resetTextureUnits=X,this.getTextureUnits=K,this.setTextureUnits=Ae,this.setTexture2D=ge,this.setTexture2DArray=Te,this.setTexture3D=Fe,this.setTextureCube=_e,this.rebindTextures=ut,this.setupRenderTarget=Z,this.updateRenderTargetMipmap=T,this.updateMultisampleRenderTarget=he,this.setupDepthRenderbuffer=at,this.setupFrameBufferTexture=we,this.useMultisampledRTT=se,this.dispose=Q}function wC(n,e){function t(i,r=$i){let s,o=Vt.getTransfer(r);if(i===Qn)return n.UNSIGNED_BYTE;if(i===Vl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ml)return n.UNSIGNED_SHORT_5_5_5_1;if(i===aA)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===lA)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===sA)return n.BYTE;if(i===oA)return n.SHORT;if(i===Os)return n.UNSIGNED_SHORT;if(i===vl)return n.INT;if(i===Ii)return n.UNSIGNED_INT;if(i===ni)return n.FLOAT;if(i===Ci)return n.HALF_FLOAT;if(i===cA)return n.ALPHA;if(i===uA)return n.RGB;if(i===xi)return n.RGBA;if(i===Ji)return n.DEPTH_COMPONENT;if(i===Zi)return n.DEPTH_STENCIL;if(i===AA)return n.RED;if(i===Sl)return n.RED_INTEGER;if(i===Br)return n.RG;if(i===wl)return n.RG_INTEGER;if(i===Bl)return n.RGBA_INTEGER;if(i===Po||i===Uo||i===ko||i===Oo)if(o===Lt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Po)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Uo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ko)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Oo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Po)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Uo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ko)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Oo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Tl||i===Rl||i===Dl||i===Ll)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Tl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Rl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Dl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ll)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ql||i===Nl||i===Fl||i===Pl||i===Ul||i===Go||i===kl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ql||i===Nl)return o===Lt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Fl)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Pl)return s.COMPRESSED_R11_EAC;if(i===Ul)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Go)return s.COMPRESSED_RG11_EAC;if(i===kl)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ol||i===Gl||i===Hl||i===zl||i===ql||i===Wl||i===Yl||i===Jl||i===Xl||i===Kl||i===Zl||i===$l||i===jl||i===ec)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Ol)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Gl)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Hl)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===zl)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ql)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Wl)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Yl)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Jl)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Xl)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Kl)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Zl)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===$l)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===jl)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ec)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===tc||i===nc||i===ic)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===tc)return o===Lt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===nc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ic)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===rc||i===sc||i===Ho||i===oc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===rc)return s.COMPRESSED_RED_RGTC1_EXT;if(i===sc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ho)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===oc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ss?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var BC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,TC=`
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

}`,NA=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Vo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Xn({vertexShader:BC,fragmentShader:TC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ln(new ts(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},FA=class extends Si{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,g=null,A=null,f=null,E=typeof XRWebGLBinding<"u",p=new NA,h={},I=t.getContextAttributes(),C=null,x=null,b=[],m=[],y=new pe,_=null,w=null,S=new kn;S.viewport=new tn;let B=new kn;B.viewport=new tn;let U=[S,B],N=new Il,R=null,Q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ge=b[Y];return ge===void 0&&(ge=new Ds,b[Y]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(Y){let ge=b[Y];return ge===void 0&&(ge=new Ds,b[Y]=ge),ge.getGripSpace()},this.getHand=function(Y){let ge=b[Y];return ge===void 0&&(ge=new Ds,b[Y]=ge),ge.getHandSpace()};function V(Y){let ge=m.indexOf(Y.inputSource);if(ge===-1)return;let Te=b[ge];Te!==void 0&&(Te.update(Y.inputSource,Y.frame,c||o),Te.dispatchEvent({type:Y.type,data:Y.inputSource}))}function L(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",L),r.removeEventListener("inputsourceschange",z);for(let Y=0;Y<b.length;Y++){let ge=m[Y];ge!==null&&(m[Y]=null,b[Y].disconnect(ge))}R=null,Q=null,p.reset();for(let Y in h)delete h[Y];if(e.setRenderTarget(C),A=null,g=null,d=null,r=null,x=null,ve.stop(),i.isPresenting=!1,e.setPixelRatio(_),e.setSize(y.width,y.height,!1),w!==null){let Y=w.camera;Y.fov=w.fov,Y.zoom=w.zoom,Y.updateProjectionMatrix(),w=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,i.isPresenting===!0&&rt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&rt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return g!==null?g:A},this.getBinding=function(){return d===null&&E&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return f},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(C=e.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",L),r.addEventListener("inputsourceschange",z),I.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(y),E&&"createProjectionLayer"in XRWebGLBinding.prototype){let Te=null,Fe=null,_e=null;I.depth&&(_e=I.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Te=I.stencil?Zi:Ji,Fe=I.stencil?ss:Ii);let qe={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:s};d=this.getBinding(),g=d.createProjectionLayer(qe),r.updateRenderState({layers:[g]}),e.setPixelRatio(1),e.setSize(g.textureWidth,g.textureHeight,!1),x=new Dn(g.textureWidth,g.textureHeight,{format:xi,type:Qn,depthTexture:new Ei(g.textureWidth,g.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,Te),stencilBuffer:I.stencil,colorSpace:e.outputColorSpace,samples:I.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}else{let Te={antialias:I.antialias,alpha:!0,depth:I.depth,stencil:I.stencil,framebufferScaleFactor:s};A=new XRWebGLLayer(r,t,Te),r.updateRenderState({baseLayer:A}),e.setPixelRatio(1),e.setSize(A.framebufferWidth,A.framebufferHeight,!1),x=new Dn(A.framebufferWidth,A.framebufferHeight,{format:xi,type:Qn,colorSpace:e.outputColorSpace,stencilBuffer:I.stencil,resolveDepthBuffer:A.ignoreDepthValues===!1,resolveStencilBuffer:A.ignoreDepthValues===!1,storeMultisampledDepthBuffer:A.ignoreDepthValues===!1,storeMultisampledStencilBuffer:A.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),ve.setContext(r),ve.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function z(Y){for(let ge=0;ge<Y.removed.length;ge++){let Te=Y.removed[ge],Fe=m.indexOf(Te);Fe>=0&&(m[Fe]=null,b[Fe].disconnect(Te))}for(let ge=0;ge<Y.added.length;ge++){let Te=Y.added[ge],Fe=m.indexOf(Te);if(Fe===-1){for(let qe=0;qe<b.length;qe++)if(qe>=m.length){m.push(Te),Fe=qe;break}else if(m[qe]===null){m[qe]=Te,Fe=qe;break}if(Fe===-1)break}let _e=b[Fe];_e&&_e.connect(Te)}}function H(Y,ge){ge===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ge.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let ge=Y.near,Te=Y.far;p.texture!==null&&(p.depthNear>0&&(ge=p.depthNear),p.depthFar>0&&(Te=p.depthFar)),N.near=B.near=S.near=ge,N.far=B.far=S.far=Te,(R!==N.near||Q!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),R=N.near,Q=N.far),N.layers.mask=Y.layers.mask|6,S.layers.mask=N.layers.mask&-5,B.layers.mask=N.layers.mask&-3;let Fe=Y.parent,_e=N.cameras;H(N,Fe);for(let qe=0;qe<_e.length;qe++)H(_e[qe],Fe);N.projectionMatrix.copy(S.projectionMatrix),N.projectionMatrixInverse.copy(S.projectionMatrixInverse),w===null&&Y.isPerspectiveCamera&&(w={camera:Y,fov:Y.fov,zoom:Y.zoom}),X(Y,N,Fe)};function X(Y,ge,Te){Te===null?Y.matrix.copy(ge.matrixWorld):(Y.matrix.copy(Te.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ge.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ge.projectionMatrix),Y.projectionMatrixInverse.copy(ge.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ya*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(g===null&&A===null))return l},this.setFoveation=function(Y){l=Y,g!==null&&(g.fixedFoveation=Y),A!==null&&A.fixedFoveation!==void 0&&(A.fixedFoveation=Y)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(N)},this.getCameraTexture=function(Y){return h[Y]};let K=null;function Ae(Y,ge){if(u=ge.getViewerPose(c||o),f=ge,u!==null){let Te=u.views;A!==null&&(e.setRenderTargetFramebuffer(x,A.framebuffer),e.setRenderTarget(x));let Fe=!1;Te.length!==N.cameras.length&&(N.cameras.length=0,Fe=!0);for(let We=0;We<Te.length;We++){let et=Te[We],st=null;if(A!==null)st=A.getViewport(et);else{let me=d.getViewSubImage(g,et);st=me.viewport,We===0&&(e.setRenderTargetTextures(x,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(x))}let re=U[We];re===void 0&&(re=new kn,re.layers.enable(We),re.viewport=new tn,U[We]=re),re.matrix.fromArray(et.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(et.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(st.x,st.y,st.width,st.height),We===0&&(N.matrix.copy(re.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Fe===!0&&N.cameras.push(re)}let _e=r.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&E){d=i.getBinding();let We=d.getDepthInformation(Te[0]);We&&We.isValid&&We.texture&&p.init(We,r.renderState)}if(_e&&_e.includes("camera-access")&&E){e.state.unbindTexture(),d=i.getBinding();for(let We=0;We<Te.length;We++){let et=Te[We].camera;if(et){let st=h[et];st||(st=new Vo,h[et]=st);let re=d.getCameraImage(et);st.sourceTexture=re}}}}for(let Te=0;Te<b.length;Te++){let Fe=m[Te],_e=b[Te];Fe!==null&&_e!==void 0&&_e.update(Fe,ge,c||o)}K&&K(Y,ge),ge.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ge}),f=null}let ve=new Bf;ve.setAnimationLoop(Ae),this.setAnimationLoop=function(Y){K=Y},this.dispose=function(){}}},RC=new Qt,kf=new At;kf.set(-1,0,0,0,1,0,0,0,1);function DC(n,e){function t(p,h){p.matrixAutoUpdate===!0&&p.updateMatrix(),h.value.copy(p.matrix)}function i(p,h){h.color.getRGB(p.fogColor.value,yA(n)),h.isFog?(p.fogNear.value=h.near,p.fogFar.value=h.far):h.isFogExp2&&(p.fogDensity.value=h.density)}function r(p,h,I,C,x){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?s(p,h):h.isMeshLambertMaterial?(s(p,h),h.envMap&&(p.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(s(p,h),d(p,h)):h.isMeshPhongMaterial?(s(p,h),u(p,h),h.envMap&&(p.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(s(p,h),g(p,h),h.isMeshPhysicalMaterial&&A(p,h,x)):h.isMeshMatcapMaterial?(s(p,h),f(p,h)):h.isMeshDepthMaterial?s(p,h):h.isMeshDistanceMaterial?(s(p,h),E(p,h)):h.isMeshNormalMaterial?s(p,h):h.isLineBasicMaterial?(o(p,h),h.isLineDashedMaterial&&a(p,h)):h.isPointsMaterial?l(p,h,I,C):h.isSpriteMaterial?c(p,h):h.isShadowMaterial?(p.color.value.copy(h.color),p.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(p,h){p.opacity.value=h.opacity,h.color&&p.diffuse.value.copy(h.color),h.emissive&&p.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(p.map.value=h.map,t(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.bumpMap&&(p.bumpMap.value=h.bumpMap,t(h.bumpMap,p.bumpMapTransform),p.bumpScale.value=h.bumpScale,h.side===Hn&&(p.bumpScale.value*=-1)),h.normalMap&&(p.normalMap.value=h.normalMap,t(h.normalMap,p.normalMapTransform),p.normalScale.value.copy(h.normalScale),h.side===Hn&&p.normalScale.value.negate()),h.displacementMap&&(p.displacementMap.value=h.displacementMap,t(h.displacementMap,p.displacementMapTransform),p.displacementScale.value=h.displacementScale,p.displacementBias.value=h.displacementBias),h.emissiveMap&&(p.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,p.emissiveMapTransform)),h.specularMap&&(p.specularMap.value=h.specularMap,t(h.specularMap,p.specularMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest);let I=e.get(h),C=I.envMap,x=I.envMapRotation;C&&(p.envMap.value=C,p.envMapRotation.value.setFromMatrix4(RC.makeRotationFromEuler(x)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(kf),p.reflectivity.value=h.reflectivity,p.ior.value=h.ior,p.refractionRatio.value=h.refractionRatio),h.lightMap&&(p.lightMap.value=h.lightMap,p.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,p.lightMapTransform)),h.aoMap&&(p.aoMap.value=h.aoMap,p.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,p.aoMapTransform))}function o(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,h.map&&(p.map.value=h.map,t(h.map,p.mapTransform))}function a(p,h){p.dashSize.value=h.dashSize,p.totalSize.value=h.dashSize+h.gapSize,p.scale.value=h.scale}function l(p,h,I,C){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.size.value=h.size*I,p.scale.value=C*.5,h.map&&(p.map.value=h.map,t(h.map,p.uvTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function c(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.rotation.value=h.rotation,h.map&&(p.map.value=h.map,t(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function u(p,h){p.specular.value.copy(h.specular),p.shininess.value=Math.max(h.shininess,1e-4)}function d(p,h){h.gradientMap&&(p.gradientMap.value=h.gradientMap)}function g(p,h){p.metalness.value=h.metalness,h.metalnessMap&&(p.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,p.metalnessMapTransform)),p.roughness.value=h.roughness,h.roughnessMap&&(p.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,p.roughnessMapTransform)),h.envMap&&(p.envMapIntensity.value=h.envMapIntensity)}function A(p,h,I){p.ior.value=h.ior,h.diffuseRoughness>0&&(p.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=h.diffuseRoughnessMap,t(h.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),h.sheen>0&&(p.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),p.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(p.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,p.sheenColorMapTransform)),h.sheenRoughnessMap&&(p.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,p.sheenRoughnessMapTransform))),h.clearcoat>0&&(p.clearcoat.value=h.clearcoat,p.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(p.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,p.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(p.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Hn&&p.clearcoatNormalScale.value.negate())),h.dispersion>0&&(p.dispersion.value=h.dispersion),h.retroreflectivity>0&&(p.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(p.iridescence.value=h.iridescence,p.iridescenceIOR.value=h.iridescenceIOR,p.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(p.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,p.iridescenceMapTransform)),h.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),h.transmission>0&&(p.transmission.value=h.transmission,p.transmissionSamplerMap.value=I.texture,p.transmissionSamplerSize.value.set(I.width,I.height),h.transmissionMap&&(p.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,p.transmissionMapTransform)),p.thickness.value=h.thickness,h.thicknessMap&&(p.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=h.attenuationDistance,p.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(p.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(p.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=h.specularIntensity,p.specularColor.value.copy(h.specularColor),h.specularColorMap&&(p.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,p.specularColorMapTransform)),h.specularIntensityMap&&(p.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,p.specularIntensityMapTransform))}function f(p,h){h.matcap&&(p.matcap.value=h.matcap)}function E(p,h){let I=e.get(h).light;p.referencePosition.value.setFromMatrixPosition(I.matrixWorld),p.nearDistance.value=I.shadow.camera.near,p.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function LC(n,e,t,i){let r={},s={};function o(I,C){let x=C.program;i.uniformBlockBinding(I,x,r[I.id])}function a(I,C){let x=r[I.id];x===void 0&&(f(I),x=l(I),r[I.id]=x,I.addEventListener("dispose",p));let b=C.program;i.updateUBOMapping(I,b);let m=e.render.frame;s[I.id]!==m&&(c(I),s[I.id]=m)}function l(I){let C=n.createBuffer(),x=I.__size,b=I.usage;return n.bindBuffer(n.UNIFORM_BUFFER,C),n.bufferData(n.UNIFORM_BUFFER,x,b),n.bindBuffer(n.UNIFORM_BUFFER,null),C}function c(I){let C=r[I.id],x=I.uniforms,b=I.__cache;n.bindBuffer(n.UNIFORM_BUFFER,C);for(let m=0,y=x.length;m<y;m++){let _=x[m];if(Array.isArray(_))for(let w=0,S=_.length;w<S;w++)u(_[w],m,w,b);else u(_,m,0,b)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(I,C,x,b){if(g(I,C,x,b)===!0){let m=I.__offset,y=I.value;if(Array.isArray(y)){let _=0;for(let w=0;w<y.length;w++){let S=y[w],B=E(S,!0);d(S,I.__data,_),_+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else d(y,I.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,m,I.__data)}}function d(I,C,x){typeof I=="number"||typeof I=="boolean"?C[x]=I:I.isMatrix3?(C[x]=I.elements[0],C[x+1]=I.elements[1],C[x+2]=I.elements[2],C[x+3]=0,C[x+4]=I.elements[3],C[x+5]=I.elements[4],C[x+6]=I.elements[5],C[x+7]=0,C[x+8]=I.elements[6],C[x+9]=I.elements[7],C[x+10]=I.elements[8],C[x+11]=0):ArrayBuffer.isView(I)?C.set(I.subarray(0,C.length-x),x):I.toArray(C,x)}function g(I,C,x,b){let m=I.value,y=C+"_"+x;if(Array.isArray(m)){b[y]===void 0&&(b[y]=[]);let _=b[y],w=!1;for(let S=0;S<m.length;S++)A(m[S],_,S)===!0&&(w=!0);return w}return A(m,b,y)}function A(I,C,x){if(C[x]===void 0)return typeof I=="number"||typeof I=="boolean"?C[x]=I:ArrayBuffer.isView(I)?C[x]=I.slice():C[x]=I.clone(),!0;{let b=C[x];if(typeof I=="number"||typeof I=="boolean"){if(b!==I)return C[x]=I,!0}else{if(ArrayBuffer.isView(I))return!0;if(b.equals(I)===!1)return b.copy(I),!0}}return!1}function f(I){let C=I.uniforms,x=0,b=16;for(let y=0,_=C.length;y<_;y++){let w=Array.isArray(C[y])?C[y]:[C[y]];for(let S=0,B=w.length;S<B;S++){let U=w[S],N=Array.isArray(U.value)?U.value:[U.value],R=Array.isArray(C[y])||Array.isArray(U.value),Q=x;for(let L=0,z=N.length;L<z;L++){let H=N[L],X=E(H,R),K=x%b,Ae=K%X.boundary,ve=K+Ae;x+=Ae,ve!==0&&b-ve<X.storage&&(x+=b-ve),L===0&&(Q=x),x+=X.storage}let V=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new V((x-Q)/Float32Array.BYTES_PER_ELEMENT),U.__offset=Q}}let m=x%b;return m>0&&(x+=b-m),I.__size=x,I.__cache={},this}function E(I,C){let x={boundary:0,storage:0};return typeof I=="number"||typeof I=="boolean"?(x.boundary=4,x.storage=4):I.isVector2?(x.boundary=8,x.storage=8):I.isVector3||I.isColor?(x.boundary=16,x.storage=12):I.isVector4?(x.boundary=16,x.storage=16):I.isMatrix3?(x.boundary=16,x.storage=48):I.isMatrix4?(x.boundary=16,x.storage=64):I.isTexture?rt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(I)?(x.boundary=16,x.storage=I.byteLength):rt("WebGLRenderer: Unsupported uniform value type.",I),C===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function p(I){let C=I.target;C.removeEventListener("dispose",p),n.deleteBuffer(r[C.id]),delete r[C.id],delete s[C.id]}function h(){for(let I in r)n.deleteBuffer(r[I]);r={},s={}}return{bind:o,update:a,dispose:h}}var QC=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ri=null;function NC(){return Ri===null&&(Ri=new ja(QC,16,16,Br,Ci),Ri.name="DFG_LUT",Ri.minFilter=On,Ri.magFilter=On,Ri.wrapS=Mi,Ri.wrapT=Mi,Ri.generateMipmaps=!1,Ri.needsUpdate=!0),Ri}var uc=class{constructor(e={}){let{canvas:t=Xd(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:g=!1,outputBufferType:A=Qn}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let E=A,p=new Set([Bl,wl,Sl]),h=new Set([Qn,Ii,Os,ss,Vl,Ml]),I=new Uint32Array(4),C=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},b=null,m=null,y=[],_=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,B=!1,U=null,N=null,R=null,Q=null;this._outputColorSpace=Un;let V=0,L=0,z=null,H=-1,X=null,K=new tn,Ae=new tn,ve=null,Y=new xt(0),ge=0,Te=t.width,Fe=t.height,_e=1,qe=null,gt=null,We=new tn(0,0,Te,Fe),et=new tn(0,0,Te,Fe),st=!1,re=new Zr,me=new el,ye=!1,Pe=!1,we=new Qt,tt=new P,Ye=new tn,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ut=!1;function Z(){return z===null?_e:1}let T=i;function Le(M,O){return t.getContext(M,O)}let he,Ge,se,nt,Se,Je,D,v,G,te,j,oe,de,$,W,fe,F,ie,ne,be,xe,Ve,He;try{let M={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ue,!1),t.addEventListener("webglcontextrestored",it,!1),t.addEventListener("webglcontextcreationerror",Re,!1),T===null){let O="webgl2";if(T=Le(O,M),T===null)throw Le(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ot()}catch(M){throw t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),lt("WebGLRenderer: "+M.message),M}function ot(){he=new Y1(T),he.init(),xe=new wC(T,he),Ge=new N1(T,he,e,xe),se=new MC(T,he),Ge.reversedDepthBuffer&&g&&se.buffers.depth.setReversed(!0),N=T.createFramebuffer(),R=T.createFramebuffer(),Q=T.createFramebuffer(),nt=new K1(T),Se=new dC,Je=new SC(T,he,se,Se,Ge,xe,nt),D=new W1(S),v=new $0(T),Ve=new L1(T,v),G=new J1(T,v,nt,Ve),te=new $1(T,G,v,Ve,nt),ie=new Z1(T,Ge,Je),W=new F1(Se),j=new hC(S,D,he,Ge,Ve,W),oe=new DC(S,Se),de=new pC,$=new CC(he),F=new D1(S,D,se,te,f,l),fe=new VC(S,te,Ge),He=new LC(T,nt,Ge,se),ne=new Q1(T,he,nt),be=new X1(T,he,nt),nt.programs=j.programs,S.capabilities=Ge,S.extensions=he,S.properties=Se,S.renderLists=de,S.shadowMap=fe,S.state=se,S.info=nt}E!==Qn&&(w=new eI(E,t.width,t.height,a,r,s));let Ee=new FA(S,T);this.xr=Ee,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){let M=he.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=he.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(M){M!==void 0&&(_e=M,this.setSize(Te,Fe,!1))},this.getSize=function(M){return M.set(Te,Fe)},this.setSize=function(M,O,ee=!0){if(Ee.isPresenting){rt("WebGLRenderer: Can't change size while VR device is presenting.");return}Te=M,Fe=O,t.width=Math.floor(M*_e),t.height=Math.floor(O*_e),ee===!0&&(t.style.width=M+"px",t.style.height=O+"px"),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,M,O)},this.getDrawingBufferSize=function(M){return M.set(Te*_e,Fe*_e).floor()},this.setDrawingBufferSize=function(M,O,ee){Te=M,Fe=O,_e=ee,t.width=Math.floor(M*ee),t.height=Math.floor(O*ee),this.setViewport(0,0,M,O)},this.setEffects=function(M){if(E===Qn){lt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let O=0;O<M.length;O++)if(M[O].isOutputPass===!0){rt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(K)},this.getViewport=function(M){return M.copy(We)},this.setViewport=function(M,O,ee,q){M.isVector4?We.set(M.x,M.y,M.z,M.w):We.set(M,O,ee,q),se.viewport(K.copy(We).multiplyScalar(Z()).round())},this.getScissor=function(M){return M.copy(et)},this.setScissor=function(M,O,ee,q){M.isVector4?et.set(M.x,M.y,M.z,M.w):et.set(M,O,ee,q),se.scissor(Ae.copy(et).multiplyScalar(Z()).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(M){se.setScissorTest(st=M)},this.setOpaqueSort=function(M){qe=M},this.setTransparentSort=function(M){gt=M},this.getClearColor=function(M){return M.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(M=!0,O=!0,ee=!0){let q=0;if(M){let J=!1;if(z!==null){let Ne=z.texture.format;J=p.has(Ne)}if(J){let Ne=z.texture.type,Xe=h.has(Ne),De=F.getClearColor(),Oe=F.getClearAlpha(),je=De.r,ft=De.g,bt=De.b;Xe?(I[0]=je,I[1]=ft,I[2]=bt,I[3]=Oe,T.clearBufferuiv(T.COLOR,0,I)):(C[0]=je,C[1]=ft,C[2]=bt,C[3]=Oe,T.clearBufferiv(T.COLOR,0,C))}else q|=T.COLOR_BUFFER_BIT}O&&(q|=T.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&(q|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&T.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),U=M},this.dispose=function(){t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),F.dispose(),de.dispose(),$.dispose(),Je.dispose(),Se.dispose(),D.dispose(),te.dispose(),G.dispose(),Ve.dispose(),He.dispose(),j.dispose(),Ee.dispose(),Ee.removeEventListener("sessionstart",ki),Ee.removeEventListener("sessionend",k),Me.stop()};function Ue(M){M.preventDefault(),gA("WebGLRenderer: Context Lost."),B=!0}function it(){gA("WebGLRenderer: Context Restored."),B=!1;let M=nt.autoReset,O=fe.enabled,ee=fe.autoUpdate,q=fe.needsUpdate,J=fe.type;ot(),nt.autoReset=M,fe.enabled=O,fe.autoUpdate=ee,fe.needsUpdate=q,fe.type=J}function Re(M){lt("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Mt(M){let O=M.target;O.removeEventListener("dispose",Mt),kt(O)}function kt(M){Zn(M),Se.remove(M)}function Zn(M){let O=Se.get(M).programs;O!==void 0&&(O.forEach(function(ee){j.releaseProgram(ee)}),M.isShaderMaterial&&j.releaseShaderCache(M))}this.renderBufferDirect=function(M,O,ee,q,J,Ne){O===null&&(O=at);let Xe=J.isMesh&&J.matrixWorld.determinantAffine()<0,De=fn(M,O,ee,q,J);se.setMaterial(q,Xe);let Oe=ee.index,je=1;if(q.wireframe===!0){if(Oe=G.getWireframeAttribute(ee),Oe===void 0)return;je=2}let ft=ee.drawRange,bt=ee.attributes.position,Ke=ft.start*je,vt=(ft.start+ft.count)*je;Ne!==null&&(Ke=Math.max(Ke,Ne.start*je),vt=Math.min(vt,(Ne.start+Ne.count)*je)),Oe!==null?(Ke=Math.max(Ke,0),vt=Math.min(vt,Oe.count)):bt!=null&&(Ke=Math.max(Ke,0),vt=Math.min(vt,bt.count));let un=vt-Ke;if(un<0||un===1/0)return;Ve.setup(J,q,De,ee,Oe);let Ht,Ot=ne;if(Oe!==null&&(Ht=v.get(Oe),Ot=be,Ot.setIndex(Ht)),J.isMesh)q.wireframe===!0?(se.setLineWidth(q.wireframeLinewidth*Z()),Ot.setMode(T.LINES)):Ot.setMode(T.TRIANGLES);else if(J.isLine){let Sn=q.linewidth;Sn===void 0&&(Sn=1),se.setLineWidth(Sn*Z()),J.isLineSegments?Ot.setMode(T.LINES):J.isLineLoop?Ot.setMode(T.LINE_LOOP):Ot.setMode(T.LINE_STRIP)}else J.isPoints?Ot.setMode(T.POINTS):J.isSprite&&Ot.setMode(T.TRIANGLES);if(J.isBatchedMesh)if(he.get("WEBGL_multi_draw"))Ot.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Sn=J._multiDrawStarts,Ze=J._multiDrawCounts,Pn=J._multiDrawCount,Tt=Oe?v.get(Oe).bytesPerElement:1,Gr=Se.get(q).currentProgram.getUniforms();for(let wn=0;wn<Pn;wn++)Gr.setValue(T,"_gl_DrawID",wn),Ot.render(Sn[wn]/Tt,Ze[wn])}else if(J.isInstancedMesh)Ot.renderInstances(Ke,un,J.count);else if(ee.isInstancedBufferGeometry){let Sn=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,Ze=Math.min(ee.instanceCount,Sn);Ot.renderInstances(Ke,un,Ze)}else Ot.render(Ke,un)};function kr(M,O,ee,q){U!==null&&M.isNodeMaterial&&U.setObject(q,M),ye===!0&&W.setState(M,ee,!1),M.transparent===!0&&M.side===sn&&M.forceSinglePass===!1?(M.side=Hn,M.needsUpdate=!0,fr(M,O,q),M.side=wr,M.needsUpdate=!0,fr(M,O,q),M.side=sn):fr(M,O,q)}this.compile=function(M,O,ee=null){ee===null&&(ee=M),U!==null&&U.renderStart(M,O,ee),m=$.get(ee),m.init(O),_.push(m),ee.traverseVisible(function(J){J.isLight&&J.layers.test(O.layers)&&(m.pushLight(J),J.castShadow&&m.pushShadow(J))}),M!==ee&&M.traverseVisible(function(J){J.isLight&&J.layers.test(O.layers)&&(m.pushLight(J),J.castShadow&&m.pushShadow(J))}),m.setupLights(),U!==null&&U.updateLights(m.state.lightsArray),Pe=this.localClippingEnabled,ye=W.init(this.clippingPlanes,Pe),ye===!0&&W.setGlobalState(this.clippingPlanes,O),U!==null&&fe.render(m.state.shadowsArray,ee,O);let q=new Set;return M.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Ne=J.material;if(Ne)if(Array.isArray(Ne))for(let Xe=0;Xe<Ne.length;Xe++){let De=Ne[Xe];kr(De,ee,O,J),q.add(De)}else kr(Ne,ee,O,J),q.add(Ne)}),m=_.pop(),U!==null&&U.renderEnd(),q},this.compileAsync=function(M,O,ee=null){let q=this.compile(M,O,ee);return new Promise(J=>{function Ne(){if(q.forEach(function(Xe){let Oe=Se.get(Xe).currentProgram;(Oe===void 0||Oe.isReady())&&q.delete(Xe)}),q.size===0){J(M);return}setTimeout(Ne,10)}he.get("KHR_parallel_shader_compile")!==null?Ne():setTimeout(Ne,10)})};let dr=null;function Ui(M){dr&&dr(M)}function ki(){Me.stop()}function k(){Me.start()}let Me=new Bf;Me.setAnimationLoop(Ui),typeof self<"u"&&Me.setContext(self),this.setAnimationLoop=function(M){dr=M,Ee.setAnimationLoop(M),M===null?Me.stop():Me.start()},Ee.addEventListener("sessionstart",ki),Ee.addEventListener("sessionend",k),this.render=function(M,O){if(O!==void 0&&O.isCamera!==!0){lt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;U!==null&&U.renderStart(M,O);let ee=Ee.enabled===!0&&Ee.isPresenting===!0,q=w!==null&&(z===null||ee)&&w.begin(S,z);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Ee.enabled===!0&&Ee.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(Ee.cameraAutoUpdate===!0&&Ee.updateCamera(O),O=Ee.getCamera()),M.isScene===!0&&M.onBeforeRender(S,M,O,z),m=$.get(M,_.length),m.init(O),m.state.textureUnits=Je.getTextureUnits(),_.push(m),we.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?me.setFromArrayCamera(O):re.setFromProjectionMatrix(we,si,O.reversedDepth),Pe=this.localClippingEnabled,ye=W.init(this.clippingPlanes,Pe),b=de.get(M,y.length),b.init(),y.push(b),this.info.render.frame++,Ee.enabled===!0&&Ee.isPresenting===!0){let Xe=S.xr.getDepthSensingMesh();Xe!==null&&Ie(Xe,O,-1/0,S.sortObjects)}Ie(M,O,0,S.sortObjects),b.finish(),U!==null&&U.updateLights(m.state.lightsArray),S.sortObjects===!0&&b.sort(qe,gt),ut=Ee.enabled===!1||Ee.isPresenting===!1||Ee.hasDepthSensing()===!1,ut&&F.addToRenderList(b,M),this.info.autoReset===!0&&this.info.reset(),ye===!0&&W.beginShadows();let J=m.state.shadowsArray;if(fe.render(J,M,O),ye===!0&&W.endShadows(),(q&&w.hasRenderPass())===!1){let Xe=b.opaque,De=b.transmissive;if(m.setupLights(),O.isArrayCamera){let Oe=O.cameras;if(De.length>0)for(let je=0,ft=Oe.length;je<ft;je++){let bt=Oe[je];$e(Xe,De,M,bt)}ut&&F.render(M);for(let je=0,ft=Oe.length;je<ft;je++){let bt=Oe[je];Qe(b,M,bt,bt.viewport)}}else De.length>0&&$e(Xe,De,M,O),ut&&F.render(M),Qe(b,M,O)}z!==null&&L===0&&(Je.updateMultisampleRenderTarget(z),Je.updateRenderTargetMipmap(z)),q&&w.end(S),M.isScene===!0&&M.onAfterRender(S,M,O),Ve.resetDefaultState(),H=-1,X=null,_.pop(),_.length>0?(m=_[_.length-1],Je.setTextureUnits(m.state.textureUnits),ye===!0&&W.setGlobalState(S.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?b=y[y.length-1]:b=null,U!==null&&U.renderEnd()};function Ie(M,O,ee,q){if(M.visible===!1)return;if(M.layers.test(O.layers)){if(M.isGroup)ee=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(O);else if(M.isLight)m.pushLight(M),M.castShadow&&m.pushShadow(M);else if(M.isSprite){let Xe=O.isArrayCamera?me:re;if(!M.frustumCulled||M.intersectsFrustum(Xe)){q&&Ye.setFromMatrixPosition(M.matrixWorld).applyMatrix4(we);let De=te.update(M),Oe=M.material;Oe.visible&&b.push(M,De,Oe,ee,Ye.z,null,O)}}else if(M.isMesh||M.isLine||M.isPoints){let Xe=O.isArrayCamera?me:re;if(!M.frustumCulled||M.intersectsFrustum(Xe)){let De=te.update(M),Oe=M.material;if(q&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Ye.copy(M.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),Ye.copy(De.boundingSphere.center)),Ye.applyMatrix4(M.matrixWorld).applyMatrix4(we)),Array.isArray(Oe)){let je=De.groups;for(let ft=0,bt=je.length;ft<bt;ft++){let Ke=je[ft],vt=Oe[Ke.materialIndex];vt&&vt.visible&&b.push(M,De,vt,ee,Ye.z,Ke,O)}}else Oe.visible&&b.push(M,De,Oe,ee,Ye.z,null,O)}}}let Ne=M.children;for(let Xe=0,De=Ne.length;Xe<De;Xe++)Ie(Ne[Xe],O,ee,q)}function Qe(M,O,ee,q){let{opaque:J,transmissive:Ne,transparent:Xe}=M;m.setupLightsView(ee),ye===!0&&W.setGlobalState(S.clippingPlanes,ee),q&&se.viewport(K.copy(q)),J.length>0&&Zt(J,O,ee),Ne.length>0&&Zt(Ne,O,ee),Xe.length>0&&Zt(Xe,O,ee),se.buffers.depth.setTest(!0),se.buffers.depth.setMask(!0),se.buffers.color.setMask(!0),se.setPolygonOffset(!1)}function $e(M,O,ee,q){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(m.state.transmissionRenderTarget[q.id]===void 0){let Ke=he.has("EXT_color_buffer_half_float")||he.has("EXT_color_buffer_float");m.state.transmissionRenderTarget[q.id]=new Dn(1,1,{generateMipmaps:!0,type:Ke?Ci:Qn,minFilter:Ki,samples:Math.max(4,Ge.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Vt.workingColorSpace})}let Ne=m.state.transmissionRenderTarget[q.id],Xe=q.viewport||K;Ne.setSize(Xe.z*S.transmissionResolutionScale,Xe.w*S.transmissionResolutionScale);let De=S.getRenderTarget(),Oe=S.getActiveCubeFace(),je=S.getActiveMipmapLevel();S.setRenderTarget(Ne),S.getClearColor(Y),ge=S.getClearAlpha(),ge<1&&S.setClearColor(16777215,.5),S.clear(),ut&&F.render(ee);let ft=S.toneMapping;S.toneMapping=Ti;let bt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),m.setupLightsView(q),ye===!0&&W.setGlobalState(S.clippingPlanes,q),Zt(M,ee,q),Je.updateMultisampleRenderTarget(Ne),Je.updateRenderTargetMipmap(Ne),he.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let vt=0,un=O.length;vt<un;vt++){let Ht=O[vt],{object:Ot,geometry:Sn,material:Ze,group:Pn}=Ht;if(Ze.side===sn&&Ot.layers.test(q.layers)){let Tt=Ze.side;Ze.side=Hn,Ze.needsUpdate=!0,dn(Ot,ee,q,Sn,Ze,Pn),Ze.side=Tt,Ze.needsUpdate=!0,Ke=!0}}Ke===!0&&(Je.updateMultisampleRenderTarget(Ne),Je.updateRenderTargetMipmap(Ne))}S.setRenderTarget(De,Oe,je),S.setClearColor(Y,ge),bt!==void 0&&(q.viewport=bt),S.toneMapping=ft}function Zt(M,O,ee){let q=O.isScene===!0?O.overrideMaterial:null;for(let J=0,Ne=M.length;J<Ne;J++){let Xe=M[J],{object:De,geometry:Oe,group:je}=Xe,ft=Xe.material;ft.allowOverride===!0&&q!==null&&(ft=q),De.layers.test(ee.layers)&&dn(De,O,ee,Oe,ft,je)}}function dn(M,O,ee,q,J,Ne){U!==null&&J.isNodeMaterial&&U.setObject(M,J),M.onBeforeRender(S,O,ee,q,J,Ne),M.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),J.onBeforeRender(S,O,ee,q,M,Ne),J.transparent===!0&&J.side===sn&&J.forceSinglePass===!1?(J.side=Hn,J.needsUpdate=!0,S.renderBufferDirect(ee,O,q,J,M,Ne),J.side=wr,J.needsUpdate=!0,S.renderBufferDirect(ee,O,q,J,M,Ne),J.side=sn):S.renderBufferDirect(ee,O,q,J,M,Ne),M.onAfterRender(S,O,ee,q,J,Ne)}function Mn(M){let O=0;for(let ee of M)ee.texture!==null&&O++;return O}function fr(M,O,ee){O.isScene!==!0&&(O=at);let q=Se.get(M),J=m.state.lights,Ne=m.state.shadowsArray,Xe=J.state.version,De=j.getParameters(M,J.state,Ne,O,ee,m.state.lightProbeGridArray),Oe=j.getProgramCacheKey(De),je=q.programs;q.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?O.environment:null,q.fog=O.fog;let ft=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;q.envMap=D.get(M.envMap||q.environment,ft),q.envMapRotation=q.environment!==null&&M.envMap===null?O.environmentRotation:M.envMapRotation,je===void 0&&(M.addEventListener("dispose",Mt),je=new Map,q.programs=je,q.programVariants=new Map);let bt=je.get(Oe);if(bt!==void 0){if(q.currentProgram===bt&&q.lightsStateVersion===Xe)return Pt(M,De),bt}else De.uniforms=j.getUniforms(M),U!==null&&M.isNodeMaterial&&U.build(M,ee,De),M.onBeforeCompile(De,S),bt=j.acquireProgram(De,Oe),je.set(Oe,bt),q.uniforms=De.uniforms;let Ke=q.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Ke.clippingPlanes=W.uniform),Pt(M,De),q.needsLights=hi(M),q.lightsStateVersion=Xe,q.needsLights&&(Ke.ambientLightColor.value=J.state.ambient,Ke.lightProbe.value=J.state.probe,Ke.sunLights.value=J.state.sun,Ke.sunLightShadows.value=J.state.sunShadow,Ke.directionalLights.value=J.state.directional,Ke.directionalLightShadows.value=J.state.directionalShadow,Ke.spotLights.value=J.state.spot,Ke.spotLightShadows.value=J.state.spotShadow,Ke.rectAreaLights.value=J.state.rectArea,Ke.ltc_1.value=J.state.rectAreaLTC1,Ke.ltc_2.value=J.state.rectAreaLTC2,Ke.pointLights.value=J.state.point,Ke.pointLightShadows.value=J.state.pointShadow,Ke.hemisphereLights.value=J.state.hemi,Ke.sunShadowMatrix.value=J.state.sunShadowMatrix,Ke.sunShadowCascade.value=J.state.sunShadowCascade,Ke.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Ke.spotLightMatrix.value=J.state.spotLightMatrix,Ke.spotLightMap.value=J.state.spotLightMap,Ke.pointShadowMatrix.value=J.state.pointShadowMatrix),q.numLightProbeGrids=Mn(m.state.lightProbeGridArray),q.currentProgram=bt,q.uniformsList=null,bt}function Be(M,O,ee,q,J){let Ne=Se.get(M),Xe=Ne.currentProgram.id+","+q+","+J,De=Ne.programVariants.get(Xe);return De===void 0?(De=fr(M,O,ee),Ne.programVariants.set(Xe,De)):(Ne.currentProgram=De,Ne.uniformsList=null,Ne.outputColorSpace=q,Ne.toneMapping=J),De}function dt(M){if(M.uniformsList===null){let O=M.currentProgram.getUniforms();M.uniformsList=Hs.seqWithValue(O.seq,M.uniforms)}return M.uniformsList}function Pt(M,O){let ee=Se.get(M);ee.outputColorSpace=O.outputColorSpace,ee.batching=O.batching,ee.batchingColor=O.batchingColor,ee.instancing=O.instancing,ee.instancingColor=O.instancingColor,ee.instancingMorph=O.instancingMorph,ee.skinning=O.skinning,ee.morphTargets=O.morphTargets,ee.morphNormals=O.morphNormals,ee.morphColors=O.morphColors,ee.morphTargetsCount=O.morphTargetsCount,ee.numClippingPlanes=O.numClippingPlanes,ee.numIntersection=O.numClipIntersection,ee.vertexAlphas=O.vertexAlphas,ee.vertexTangents=O.vertexTangents,ee.toneMapping=O.toneMapping}function fn(M,O,ee,q,J){O.isScene!==!0&&(O=at),Je.resetTextureUnits();let Ne=O.fog,Xe=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?O.environment:null,De=z===null?S.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:Vt.workingColorSpace,Oe=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,je=D.get(q.envMap||Xe,Oe),ft=q.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,bt=!!ee.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ke=!!ee.morphAttributes.position,vt=!!ee.morphAttributes.normal,un=!!ee.morphAttributes.color,Ht=Ti;q.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Ht=S.toneMapping);let Ot=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,Sn=Ot!==void 0?Ot.length:0,Ze=Se.get(q),Pn=m.state.lights;if(ye===!0&&(Pe===!0||M!==X)){let jt=M===X&&q.id===H;W.setState(q,M,jt)}let Tt=!1,Gr=!1;q.version===Ze.__version?Ze.needsLights&&Ze.lightsStateVersion!==Pn.state.version||J.isBatchedMesh&&Ze.batching===!1||!J.isBatchedMesh&&Ze.batching===!0||J.isBatchedMesh&&Ze.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Ze.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Ze.instancing===!1||!J.isInstancedMesh&&Ze.instancing===!0||J.isSkinnedMesh&&Ze.skinning===!1||!J.isSkinnedMesh&&Ze.skinning===!0||J.isInstancedMesh&&Ze.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Ze.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Ze.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Ze.instancingMorph===!1&&J.morphTexture!==null||Ze.envMap!==je||q.fog===!0&&Ze.fog!==Ne||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==W.numPlanes||Ze.numIntersection!==W.numIntersection)||Ze.vertexAlphas!==ft||Ze.vertexTangents!==bt||Ze.morphTargets!==Ke||Ze.morphNormals!==vt||Ze.morphColors!==un||Ze.morphTargetsCount!==Sn||Ze.numLightProbeGrids!==Mn(m.state.lightProbeGridArray)?Tt=!0:(Ze.outputColorSpace!==De||Ze.toneMapping!==Ht)&&(Gr=!0):(Tt=!0,Ze.__version=q.version);let wn=Ze.currentProgram;(Tt===!0||Gr===!0)&&(wn=Gr===!0?Be(q,O,J,De,Ht):fr(q,O,J),U&&q.isNodeMaterial&&U.onUpdateProgram(q,wn,Ze));let ha=!1,pr=!1,Hr=!1,St=wn.getUniforms(),Vn=Ze.uniforms;if(se.useProgram(wn.program)&&(ha=!0,pr=!0,Hr=!0),q.id!==H&&(H=q.id,pr=!0),ha||X!==M){se.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),St.setValue(T,"projectionMatrix",M.projectionMatrix),St.setValue(T,"viewMatrix",M.matrixWorldInverse);let Cn=St.map.cameraPosition;Cn!==void 0&&Cn.setValue(T,tt.setFromMatrixPosition(M.matrixWorld)),Ge.logarithmicDepthBuffer&&St.setValue(T,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&St.setValue(T,"isOrthographic",M.isOrthographicCamera===!0),X!==M&&(X=M,pr=!0,Hr=!0)}if(Ze.needsLights&&(Pn.state.sunShadowMap.length>0&&St.setValue(T,"sunShadowMap",Pn.state.sunShadowMap,Je),Pn.state.directionalShadowMap.length>0&&St.setValue(T,"directionalShadowMap",Pn.state.directionalShadowMap,Je),Pn.state.spotShadowMap.length>0&&St.setValue(T,"spotShadowMap",Pn.state.spotShadowMap,Je),Pn.state.pointShadowMap.length>0&&St.setValue(T,"pointShadowMap",Pn.state.pointShadowMap,Je)),J.isSkinnedMesh){St.setOptional(T,J,"bindMatrix"),St.setOptional(T,J,"bindMatrixInverse");let jt=J.skeleton;jt&&(jt.boneTexture===null&&jt.computeBoneTexture(),St.setValue(T,"boneTexture",jt.boneTexture,Je))}J.isBatchedMesh&&(St.setOptional(T,J,"batchingTexture"),St.setValue(T,"batchingTexture",J._matricesTexture,Je),St.setOptional(T,J,"batchingIdTexture"),St.setValue(T,"batchingIdTexture",J._indirectTexture,Je),St.setOptional(T,J,"batchingColorTexture"),J._colorsTexture!==null&&St.setValue(T,"batchingColorTexture",J._colorsTexture,Je));let di=ee.morphAttributes;if((di.position!==void 0||di.normal!==void 0||di.color!==void 0)&&ie.update(J,ee,wn),(pr||Ze.receiveShadow!==J.receiveShadow)&&(Ze.receiveShadow=J.receiveShadow,St.setValue(T,"receiveShadow",J.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&O.environment!==null&&(Vn.envMapIntensity.value=O.environmentIntensity),Vn.dfgLUT!==void 0&&(Vn.dfgLUT.value=NC()),pr){if(St.setValue(T,"toneMappingExposure",S.toneMappingExposure),Ze.needsLights&&$t(Vn,Hr),Ne&&q.fog===!0&&oe.refreshFogUniforms(Vn,Ne),oe.refreshMaterialUniforms(Vn,q,_e,Fe,m.state.transmissionRenderTarget[M.id]),Ze.needsLights&&Ze.numLightProbeGrids>0){let jt=x,Cn=0;for(let Oi of m.state.lightProbeGridArray)Oi.texture!==null&&(jt.textures[Cn]=Oi.texture,jt.min[Cn]=Oi.boundingBox.min,jt.max[Cn]=Oi.boundingBox.max,jt.resolution[Cn]=Oi.resolution,Cn++);for(let Oi in jt)jt[Oi].length=Cn;Vn.probesSH.value=jt.textures,Vn.probesMin.value=jt.min,Vn.probesMax.value=jt.max,Vn.probesResolution.value=jt.resolution}Hs.upload(T,dt(Ze),Vn,Je)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Hs.upload(T,dt(Ze),Vn,Je),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&St.setValue(T,"center",J.center),St.setValue(T,"modelViewMatrix",J.modelViewMatrix),St.setValue(T,"normalMatrix",J.normalMatrix),St.setValue(T,"modelMatrix",J.matrixWorld),q.uniformsGroups!==void 0){let jt=q.uniformsGroups;for(let Cn=0,Oi=jt.length;Cn<Oi;Cn++){let Gh=jt[Cn];He.update(Gh,wn),He.bind(Gh,wn)}}return wn}function $t(M,O){M.ambientLightColor.needsUpdate=O,M.lightProbe.needsUpdate=O,M.sunLights.needsUpdate=O,M.sunLightShadows.needsUpdate=O,M.directionalLights.needsUpdate=O,M.directionalLightShadows.needsUpdate=O,M.pointLights.needsUpdate=O,M.pointLightShadows.needsUpdate=O,M.spotLights.needsUpdate=O,M.spotLightShadows.needsUpdate=O,M.rectAreaLights.needsUpdate=O,M.hemisphereLights.needsUpdate=O}function hi(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(M,O,ee){let q=Se.get(M);q.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Se.get(M.texture).__webglTexture=O,Se.get(M.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:ee,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,O){let ee=Se.get(M);ee.__webglFramebuffer=O,ee.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(M,O=0,ee=0){z=M,V=O,L=ee;let q=null,J=!1,Ne=!1;if(M){let De=Se.get(M);if(De.__useDefaultFramebuffer!==void 0){se.bindFramebuffer(T.FRAMEBUFFER,De.__webglFramebuffer),K.copy(M.viewport),Ae.copy(M.scissor),ve=M.scissorTest,se.viewport(K),se.scissor(Ae),se.setScissorTest(ve),H=-1;return}else if(De.__webglFramebuffer===void 0)Je.setupRenderTarget(M);else if(De.__hasExternalTextures)Je.rebindTextures(M,Se.get(M.texture).__webglTexture,Se.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let ft=M.depthTexture;if(De.__boundDepthTexture!==ft){if(ft!==null&&Se.has(ft)&&(M.width!==ft.image.width||M.height!==ft.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Je.setupDepthRenderbuffer(M)}}let Oe=M.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(Ne=!0);let je=Se.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(je[O])?q=je[O][ee]:q=je[O],J=!0):M.samples>0&&Je.useMultisampledRTT(M)===!1?q=Se.get(M).__webglMultisampledFramebuffer:Array.isArray(je)?q=je[ee]:q=je,K.copy(M.viewport),Ae.copy(M.scissor),ve=M.scissorTest}else K.copy(We).multiplyScalar(_e).floor(),Ae.copy(et).multiplyScalar(_e).floor(),ve=st;if(ee!==0&&(q=N),se.bindFramebuffer(T.FRAMEBUFFER,q)&&se.drawBuffers(M,q),se.viewport(K),se.scissor(Ae),se.setScissorTest(ve),J){let De=Se.get(M.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+O,De.__webglTexture,ee)}else if(Ne){let De=O;for(let Oe=0;Oe<M.textures.length;Oe++){let je=Se.get(M.textures[Oe]);T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0+Oe,je.__webglTexture,ee,De)}}else if(M!==null&&ee!==0){let De=Se.get(M.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,De.__webglTexture,ee)}H=-1};function Or(M){let O=Se.get(M);return(O.__readFormat!==M.format||O.__readType!==M.type)&&(O.__readFormat=M.format,O.__readType=M.type,O.__formatReadable=Ge.textureFormatReadable(M.format),O.__typeReadable=Ge.textureTypeReadable(M.type)),O}this.readRenderTargetPixels=function(M,O,ee,q,J,Ne,Xe,De=0){if(!(M&&M.isWebGLRenderTarget)){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=Se.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Xe!==void 0&&(Oe=Oe[Xe],Array.isArray(Oe)&&(Oe=Oe[0])),Oe){se.bindFramebuffer(T.FRAMEBUFFER,Oe);try{let je=M.textures[De],ft=je.format,bt=je.type;M.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+De);let Ke=Or(je);if(Ke.__formatReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ke.__typeReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=M.width-q&&ee>=0&&ee<=M.height-J&&T.readPixels(O,ee,q,J,xe.convert(ft),xe.convert(bt),Ne)}finally{let je=z!==null?Se.get(z).__webglFramebuffer:null;se.bindFramebuffer(T.FRAMEBUFFER,je)}}},this.readRenderTargetPixelsAsync=async function(M,O,ee,q,J,Ne,Xe,De=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=Se.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Xe!==void 0&&(Oe=Oe[Xe],Array.isArray(Oe)&&(Oe=Oe[0])),Oe)if(O>=0&&O<=M.width-q&&ee>=0&&ee<=M.height-J){se.bindFramebuffer(T.FRAMEBUFFER,Oe);let je=M.textures[De],ft=je.format,bt=je.type;M.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+De);let Ke=Or(je);if(Ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let vt=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,vt),T.bufferData(T.PIXEL_PACK_BUFFER,Ne.byteLength,T.STREAM_READ),T.readPixels(O,ee,q,J,xe.convert(ft),xe.convert(bt),0),T.bindBuffer(T.PIXEL_PACK_BUFFER,null);let un=z!==null?Se.get(z).__webglFramebuffer:null;se.bindFramebuffer(T.FRAMEBUFFER,un);let Ht=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await Zd(T,Ht,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,vt),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,Ne),T.bindBuffer(T.PIXEL_PACK_BUFFER,null),T.deleteBuffer(vt),T.deleteSync(Ht),Ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,O=null,ee=0){let q=Math.pow(2,-ee),J=Math.floor(M.image.width*q),Ne=Math.floor(M.image.height*q),Xe=O!==null?O.x:0,De=O!==null?O.y:0;Je.setTexture2D(M,0),T.copyTexSubImage2D(T.TEXTURE_2D,ee,0,0,Xe,De,J,Ne),se.unbindTexture()},this.copyTextureToTexture=function(M,O,ee=null,q=null,J=0,Ne=0){let Xe,De,Oe,je,ft,bt,Ke,vt,un,Ht=M.isCompressedTexture?M.mipmaps[Ne]:M.image;if(ee!==null)Xe=ee.max.x-ee.min.x,De=ee.max.y-ee.min.y,Oe=ee.isBox3?ee.max.z-ee.min.z:1,je=ee.min.x,ft=ee.min.y,bt=ee.isBox3?ee.min.z:0;else{let St=Math.pow(2,-J);Xe=Math.floor(Ht.width*St),De=Math.floor(Ht.height*St),M.isDataArrayTexture?Oe=Ht.depth:M.isData3DTexture?Oe=Math.floor(Ht.depth*St):Oe=1,je=0,ft=0,bt=0}q!==null?(Ke=q.x,vt=q.y,un=q.z):(Ke=0,vt=0,un=0);let Ot=xe.convert(O.format),Sn=xe.convert(O.type),Ze;O.isData3DTexture?(Je.setTexture3D(O,0),Ze=T.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Je.setTexture2DArray(O,0),Ze=T.TEXTURE_2D_ARRAY):(Je.setTexture2D(O,0),Ze=T.TEXTURE_2D),se.activeTexture(T.TEXTURE0),se.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,O.flipY),se.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),se.pixelStorei(T.UNPACK_ALIGNMENT,O.unpackAlignment);let Pn=se.getParameter(T.UNPACK_ROW_LENGTH),Tt=se.getParameter(T.UNPACK_IMAGE_HEIGHT),Gr=se.getParameter(T.UNPACK_SKIP_PIXELS),wn=se.getParameter(T.UNPACK_SKIP_ROWS),ha=se.getParameter(T.UNPACK_SKIP_IMAGES);se.pixelStorei(T.UNPACK_ROW_LENGTH,Ht.width),se.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Ht.height),se.pixelStorei(T.UNPACK_SKIP_PIXELS,je),se.pixelStorei(T.UNPACK_SKIP_ROWS,ft),se.pixelStorei(T.UNPACK_SKIP_IMAGES,bt);let pr=M.isDataArrayTexture||M.isData3DTexture,Hr=O.isDataArrayTexture||O.isData3DTexture;if(M.isDepthTexture){let St=Se.get(M),Vn=Se.get(O),di=Se.get(St.__renderTarget),jt=Se.get(Vn.__renderTarget);se.bindFramebuffer(T.READ_FRAMEBUFFER,di.__webglFramebuffer),se.bindFramebuffer(T.DRAW_FRAMEBUFFER,jt.__webglFramebuffer);for(let Cn=0;Cn<Oe;Cn++)pr&&(T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Se.get(M).__webglTexture,J,bt+Cn),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Se.get(O).__webglTexture,Ne,un+Cn)),T.blitFramebuffer(je,ft,je+Xe,ft+De,Ke,vt,Ke+Xe,vt+De,T.DEPTH_BUFFER_BIT,T.NEAREST);se.bindFramebuffer(T.READ_FRAMEBUFFER,null),se.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(J!==0||M.isRenderTargetTexture||Se.has(M)){let St=Se.get(M),Vn=Se.get(O);se.bindFramebuffer(T.READ_FRAMEBUFFER,R),se.bindFramebuffer(T.DRAW_FRAMEBUFFER,Q);for(let di=0;di<Oe;di++)pr?T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,St.__webglTexture,J,bt+di):T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,St.__webglTexture,J),Hr?T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Vn.__webglTexture,Ne,un+di):T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Vn.__webglTexture,Ne),J!==0?T.blitFramebuffer(je,ft,je+Xe,ft+De,Ke,vt,Ke+Xe,vt+De,T.COLOR_BUFFER_BIT,T.NEAREST):Hr?T.copyTexSubImage3D(Ze,Ne,Ke,vt,un+di,je,ft,Xe,De):T.copyTexSubImage2D(Ze,Ne,Ke,vt,je,ft,Xe,De);se.bindFramebuffer(T.READ_FRAMEBUFFER,null),se.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else Hr?M.isDataTexture||M.isData3DTexture?T.texSubImage3D(Ze,Ne,Ke,vt,un,Xe,De,Oe,Ot,Sn,Ht.data):O.isCompressedArrayTexture?T.compressedTexSubImage3D(Ze,Ne,Ke,vt,un,Xe,De,Oe,Ot,Ht.data):T.texSubImage3D(Ze,Ne,Ke,vt,un,Xe,De,Oe,Ot,Sn,Ht):M.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,Ne,Ke,vt,Xe,De,Ot,Sn,Ht.data):M.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,Ne,Ke,vt,Ht.width,Ht.height,Ot,Ht.data):T.texSubImage2D(T.TEXTURE_2D,Ne,Ke,vt,Xe,De,Ot,Sn,Ht);se.pixelStorei(T.UNPACK_ROW_LENGTH,Pn),se.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Tt),se.pixelStorei(T.UNPACK_SKIP_PIXELS,Gr),se.pixelStorei(T.UNPACK_SKIP_ROWS,wn),se.pixelStorei(T.UNPACK_SKIP_IMAGES,ha),Ne===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&T.generateMipmap(Ze),se.unbindTexture()},this.initRenderTarget=function(M){Se.get(M).__webglFramebuffer===void 0&&Je.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Je.setTextureCube(M,0):M.isData3DTexture?Je.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Je.setTexture2DArray(M,0):Je.setTexture2D(M,0),se.unbindTexture()},this.resetState=function(){V=0,L=0,z=null,se.reset(),Ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Vt._getUnpackColorSpace()}};var dc=class extends ln{constructor(e=document.createElement("div")){super(),this.isCSS2DObject=!0,this.element=e,this.element.style.position="absolute",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.center=new pe(.5,.5),this.rotation2D=0,this.addEventListener("removed",function(){this.traverse(function(t){t.element&&t.element instanceof t.element.ownerDocument.defaultView.Element&&t.element.parentNode!==null&&t.element.remove()})})}copy(e,t){return super.copy(e,t),this.element=e.element.cloneNode(!0),this.center=e.center,this.rotation2D=e.rotation2D,this}},qs=new P,Of=new Qt,Gf=new Qt,Hf=new P,zf=new P,fc=class{constructor(e={}){let t=this,i,r,s,o,a={objects:new WeakMap},l=e.element!==void 0?e.element:document.createElement("div");l.style.overflow="hidden",this.domElement=l,this.sortObjects=!0,this.getSize=function(){return{width:i,height:r}},this.render=function(f,E){f.matrixWorldAutoUpdate===!0&&f.updateMatrixWorld(),E.parent===null&&E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),Of.copy(E.matrixWorldInverse),Gf.multiplyMatrices(E.projectionMatrix,Of),u(f,f,E),this.sortObjects&&A(f)},this.setSize=function(f,E){i=f,r=E,s=i/2,o=r/2,l.style.width=f+"px",l.style.height=E+"px"};function c(f){f.isCSS2DObject&&(f.element.style.display="none");for(let E=0,p=f.children.length;E<p;E++)c(f.children[E])}function u(f,E,p){if(f.visible===!1){c(f);return}if(f.isCSS2DObject){qs.setFromMatrixPosition(f.matrixWorld),qs.applyMatrix4(Gf);let h=qs.z>=-1&&qs.z<=1&&f.layers.test(p.layers)===!0,I=f.element;if(I.style.display=h===!0?"":"none",h===!0){f.onBeforeRender(t,E,p);let x=100*f.center.x,b=100*f.center.y;I.style.transformOrigin=`${x}% ${b}%`;let m=-f.rotation2D,y=qs.x*s+s,_=-qs.y*o+o;I.style.transform=`translate(${-x}%, ${-b}%) translate(${y}px, ${_}px) rotate(${m}rad)`,I.parentNode!==l&&l.appendChild(I),f.onAfterRender(t,E,p)}let C={distanceToCameraSquared:d(p,f)};a.objects.set(f,C)}for(let h=0,I=f.children.length;h<I;h++)u(f.children[h],E,p)}function d(f,E){return Hf.setFromMatrixPosition(f.matrixWorld),zf.setFromMatrixPosition(E.matrixWorld),Hf.distanceToSquared(zf)}function g(f){let E=[];return f.traverseVisible(function(p){p.isCSS2DObject&&E.push(p)}),E}function A(f){let E=g(f).sort(function(h,I){if(h.renderOrder!==I.renderOrder)return I.renderOrder-h.renderOrder;let C=a.objects.get(h).distanceToCameraSquared,x=a.objects.get(I).distanceToCameraSquared;return C-x}),p=E.length;for(let h=0,I=E.length;h<I;h++)E[h].element.style.zIndex=p-h}}};var qf=new P,FC=new Rn,Wf=new P,pc=class extends ln{constructor(e=document.createElement("div")){super(),this.isCSS3DObject=!0,this.element=e,this.element.style.position="absolute",this.element.style.pointerEvents="auto",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.addEventListener("removed",function(){this.traverse(function(t){t.element&&t.element instanceof t.element.ownerDocument.defaultView.Element&&t.element.parentNode!==null&&t.element.remove()})})}copy(e,t){return super.copy(e,t),this.element=e.element.cloneNode(!0),this}};var Li=new Qt,PC=new Qt,gc=class{constructor(e={}){let t=this,i,r,s,o,a={camera:{style:""},objects:new WeakMap},l=e.element!==void 0?e.element:document.createElement("div");l.style.overflow="hidden",this.domElement=l;let c=document.createElement("div");c.style.transformOrigin="0 0",c.style.pointerEvents="none",l.appendChild(c);let u=document.createElement("div");u.style.transformStyle="preserve-3d",c.appendChild(u),this.getSize=function(){return{width:i,height:r}},this.render=function(p,h){let I=h.projectionMatrix.elements[5]*o;h.view&&h.view.enabled?(c.style.transform=`translate( ${-h.view.offsetX*(i/h.view.width)}px, ${-h.view.offsetY*(r/h.view.height)}px )`,c.style.transform+=`scale( ${h.view.fullWidth/h.view.width}, ${h.view.fullHeight/h.view.height} )`):c.style.transform="",p.matrixWorldAutoUpdate===!0&&p.updateMatrixWorld(),h.parent===null&&h.matrixWorldAutoUpdate===!0&&h.updateMatrixWorld();let C,x;h.isOrthographicCamera&&(C=-(h.right+h.left)/2,x=(h.top+h.bottom)/2);let b=h.view&&h.view.enabled?h.view.height/h.view.fullHeight:1,m=h.isOrthographicCamera?`scale( ${b} )scale(`+I+")translate("+d(C)+"px,"+d(x)+"px)"+g(h.matrixWorldInverse):`scale( ${b} )translateZ(`+I+"px)"+g(h.matrixWorldInverse),_=(h.isPerspectiveCamera?"perspective("+I+"px) ":"")+m+"translate("+s+"px,"+o+"px)";a.camera.style!==_&&(u.style.transform=_,a.camera.style=_),E(p,p,h,m)},this.setSize=function(p,h){i=p,r=h,s=i/2,o=r/2,l.style.width=p+"px",l.style.height=h+"px",c.style.width=p+"px",c.style.height=h+"px",u.style.width=p+"px",u.style.height=h+"px"};function d(p){return Math.abs(p)<1e-10?0:p}function g(p){let h=p.elements;return"matrix3d("+d(h[0])+","+d(-h[1])+","+d(h[2])+","+d(h[3])+","+d(h[4])+","+d(-h[5])+","+d(h[6])+","+d(h[7])+","+d(h[8])+","+d(-h[9])+","+d(h[10])+","+d(h[11])+","+d(h[12])+","+d(-h[13])+","+d(h[14])+","+d(h[15])+")"}function A(p){let h=p.elements;return"translate(-50%,-50%)"+("matrix3d("+d(h[0])+","+d(h[1])+","+d(h[2])+","+d(h[3])+","+d(-h[4])+","+d(-h[5])+","+d(-h[6])+","+d(-h[7])+","+d(h[8])+","+d(h[9])+","+d(h[10])+","+d(h[11])+","+d(h[12])+","+d(h[13])+","+d(h[14])+","+d(h[15])+")")}function f(p){p.isCSS3DObject&&(p.element.style.display="none");for(let h=0,I=p.children.length;h<I;h++)f(p.children[h])}function E(p,h,I,C){if(p.visible===!1){f(p);return}if(p.isCSS3DObject){let x=p.layers.test(I.layers)===!0,b=p.element;if(b.style.display=x===!0?"":"none",x===!0){p.onBeforeRender(t,h,I);let m;p.isCSS3DSprite?(Li.copy(I.matrixWorldInverse),Li.transpose(),p.rotation2D!==0&&Li.multiply(PC.makeRotationZ(p.rotation2D)),p.matrixWorld.decompose(qf,FC,Wf),Li.setPosition(qf),Li.scale(Wf),Li.elements[3]=0,Li.elements[7]=0,Li.elements[11]=0,Li.elements[15]=1,m=A(Li)):m=A(p.matrixWorld);let y=a.objects.get(p);if(y===void 0||y.style!==m){b.style.transform=m;let _={style:m};a.objects.set(p,_)}b.parentNode!==u&&u.appendChild(b),p.onAfterRender(t,h,I)}}for(let x=0,b=p.children.length;x<b;x++)E(p.children[x],h,I,C)}}};var ze=Math.PI/180;function ue(n,e,t=0){return new P(n*Math.sin(e*ze),t,-n*Math.cos(e*ze))}function nn(n,e,t=.025){let i=new es(n,{depth:e-2*t,bevelEnabled:t>0,bevelThickness:t,bevelSize:t,bevelOffset:-t,bevelSegments:1,curveSegments:48});return i.rotateX(Math.PI/2),i.translate(0,-t,0),i}var UC=["name","create","defaults","stopState","shots","defaultShot","lists"];function Yf(n){let e=UC.filter(t=>n[t]===void 0);if(e.length)throw new Error(`defineScene(${n.name||"?"}): missing ${e.join(", ")}`);return{camera:()=>({fov:22,near:.1,far:300}),roles:{energy:"energy",accent:"accent",soft:"soft"},holdOnBeat:[],shotKinds:{},schema:{},...n}}function Ws(n){if(!n.name||typeof n.build!="function")throw new Error("defineSet: a set needs a name and build()");return n}function mc(n){let e={};return Object.keys(n).forEach(t=>e[t]=n[t]&&typeof n[t]=="object"?mc(n[t]):n[t]),e}function PA(n,e,t){let i={};return Object.keys(n).forEach(r=>{let s=n[r];i[r]=s&&typeof s=="object"?PA(s,e[r],t):s+(e[r]-s)*t}),i}function En(n,e,t,i,r=0){return{pos:ue(t*Math.cos(e*ze),n,t*Math.sin(e*ze)).add(i),target:i,roll:r}}function ai(n,e,t=0){return ue(e,n-90,t)}function kC(n){return En(n.az,n.elev,n.dist,n.at.clone().add(ai(n.az,n.k)),n.roll||0)}function Xf(n,e={}){let t=n.shots||{},i=n.shotKinds||{},r=n.defaultShot||Object.keys(t)[0];return function(o,a){if(t[o])return t[o];if(e[o])return kC(e[o]);let l=o.indexOf(":"),c=l<0?o:o.slice(0,l);if(i[c]){let u=i[c](l<0?"":o.slice(l+1),a);if(u)return u}return t[r]}}function UA(n){return n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2}function Jf(n){return{r:Math.hypot(n.x,n.z),a:Math.atan2(n.x,-n.z),y:n.y}}function Kf(n,e,t){let i=Jf(n.pos),r=Jf(e.pos),s=r.a-i.a;s>Math.PI&&(s-=2*Math.PI),s<-Math.PI&&(s+=2*Math.PI);let o=i.r+(r.r-i.r)*t,a=i.a+s*t,l=new P(o*Math.sin(a),i.y+(r.y-i.y)*t,-o*Math.cos(a)),c=(n.roll||0)+((e.roll||0)-(n.roll||0))*t;return{pos:l,target:n.target.clone().lerp(e.target,t),roll:c}}var kA={};function ep(n=[]){kA=Object.fromEntries(n.map(e=>[e.id,e.text]))}var tp=n=>kA[n]??n;function as(n,e,t=""){let i=document.createElement("div");i.className=`label ${t}`.trim();let r=document.createElement("span");r.className="label-text",r.textContent=tp(n),i.appendChild(r);let s=new dc(i);return s.userData.group=e,s.center.set(.5,.5),s}function zn(n,e,t="",i="",r=""){let s=document.createElement("div");if(s.className=`label lead ${t}`.trim(),s.innerHTML='<svg class="lead-line"><polyline points="0,0 0,0" pathLength="1"/><circle r="2.5"/></svg><span class="lead-box"><span class="lead-text"></span></span>',s.querySelector(".lead-text").textContent=tp(n),i){let a=document.createElement("span");a.className="lead-note",a.textContent=i,s.querySelector(".lead-box").appendChild(a)}let o=new ln;return o.userData.group=e,o.userData.noteGroup=r,o.userData.leader=s,n in kA&&(o.userData.key=n),o}function np(n,e){let t=0;n.traverse(i=>{let r=i.isCSS2DObject||i.isCSS3DObject?i.element:i.userData.leader;if(!r||!i.userData.group)return;let o=[].concat(i.userData.group).some(a=>e.includes(a));o&&i.userData.leader&&!r.classList.contains("is-on")&&r.style.setProperty("--lead-i",t++),r.classList.toggle("is-on",o),i.userData.noteGroup&&r.classList.toggle("show-note",e.includes(i.userData.noteGroup))})}function ip(n){return n.filter(e=>e.style.display!=="none").map(e=>[e,e.getBoundingClientRect().right])}var Zf=new WeakMap;function rp(n){let e=new Map;if(!n.length)return e;let t=Math.min(...n.map(([,i])=>i));return n.forEach(([i,r])=>{let s=Number((t-r).toFixed(1));e.set(i,s-(Zf.get(i)||0)),Zf.set(i,s),i.firstChild.style.transform=`translateX(${s.toFixed(1)}px)`}),e}var Ec=new P,yc=new P;function sp(n,e){n.forEach(t=>{let i=t.userData.arc;if(!t.element.classList.contains("is-on"))return;let r=t.parent;Ec.copy(ue(i.r,i.a-2,i.y)),yc.copy(ue(i.r,i.a+2,i.y)),r.localToWorld(Ec).project(e),r.localToWorld(yc).project(e);let s=Math.atan2(-(yc.y-Ec.y),(yc.x-Ec.x)*e.aspect)*180/Math.PI;s>90&&(s-=180),s<=-90&&(s+=180),t.element.firstChild.style.transform=`rotate(${s.toFixed(1)}deg)`})}var $f=new P,jf=new P,OC=new Rn;function op(n,e){n.forEach(t=>{if(!t.element.classList.contains("is-on"))return;t.getWorldPosition(jf),$f.set(0,0,1).applyQuaternion(t.getWorldQuaternion(OC));let i=$f.dot(jf.sub(e.position).negate())>0;t.element.style.visibility=i?"":"hidden"})}function qn(n){return(n||"").split(",").map(e=>e.trim()).filter(Boolean)}function ap(n,e){return[...n.querySelectorAll(":scope > .stop")].map((t,i)=>({el:t,index:i,data:t.dataset,beats:[...t.querySelectorAll(":scope > .beat")].map(r=>r.dataset),card:t.querySelector(".card"),anchor:new P,state:e(t.dataset)}))}function Xo(n,e){return Object.assign({},n.data,n.beats[e]||{})}function lp(n){let e={};return qn(n).forEach(t=>{let[i,r]=t.split("=");e[i]=Number(r)||0}),e}function cp(n){let e={};return qn(n).forEach(t=>{let[i,r]=t.split("=");r&&(e[i]=r.split("/").map(Number))}),e}var GC=(n,e)=>n===void 0||n===""?e:Number(n);function up(n,e,t,{portals:i=[],pairs:r=[],leads:s={},attach:o=null}={}){let a=new ce;a.name="sets";let l=n.filter(C=>e.includes(C.name)).map(C=>({def:C,...C.build()})),c=Object.fromEntries(l.map(C=>[C.def.name,C.group])),u=r.filter(({sets:[C,x]})=>c[C]&&c[x]).map(({sets:[C,x],pivot:b})=>{let m=new ce;return m.name=`turntable:${C}:${x}`,m.position.z=b,c[C].position.z=-b,c[x].position.z=b,c[x].rotation.y=Math.PI,a.add(m),{table:m,a:C,b:x}});Object.entries(c).forEach(([C,x])=>{x.name=`set:${C}`,x.visible=!1;let b=u.find(m=>m.a===C||m.b===C);(b?b.table:a).add(x)});let d=null,g=o&&c[o.set]?o.build(t):null;HC(l,g?o.points:null,t,s),l.forEach(C=>C.finish?.());let A=Object.assign({},...l.map(C=>C.def.pose||{}),g?o.pose:{}),f=Object.keys(A).filter(C=>!A[C].list),E=Object.keys(A).filter(C=>A[C].list),p=Object.fromEntries(f.map(C=>[C,A[C].default??0]));p.turn=0;let h={...p},I=Object.fromEntries(E.map(C=>[C,[]]));return{group:a,names:Object.keys(c),show(C,x){d=C,Object.entries(c).forEach(([m,y])=>y.visible=m===C);let b=u.find(m=>m.a===C||m.b===C);b&&(h.turn=C===b.b?1:0),l.forEach(m=>Object.entries(m.parts||{}).forEach(([y,_])=>_.visible=x.includes(y))),g&&Object.entries(g.parts).forEach(([m,y])=>y.visible=C===o.set&&x.includes(m))},joined(C,x){return C!==x&&r.some(b=>b.sets.includes(C)&&b.sets.includes(x))},portal(C,x){let b=i.find(m=>C!==x&&m.sets.includes(C)&&m.sets.includes(x));return b?{out:b.shots[b.sets.indexOf(C)],in:b.shots[b.sets.indexOf(x)]}:null},target(C){E.forEach(x=>I[x]=qn(C[x])),f.forEach(x=>{let b=GC(C[x],A[x].default??0);Number.isFinite(b)&&(h[x]=b)})},update(C){let x=!1;return Object.keys(p).forEach(b=>{let m=h[b]-p[b];Math.abs(m)<.001*(A[b]?.scale||1)?p[b]=h[b]:(p[b]+=m*C,x=!0)}),l.forEach(b=>b.update?.(p,I)),g?.update?.(p,I),u.forEach(({table:b,a:m,b:y})=>{b.rotation.y=Math.PI*p.turn;let _=p.turn>0&&p.turn<1;(d===m||d===y)&&(c[m].visible=d===m||_,c[y].visible=d===y||_)}),x}}}function HC(n,e,t,i){let r=(s,o)=>Object.entries(o||{}).forEach(([a,[l,c,u]])=>{if(!i[a])return;let[d,g=""]=[].concat(i[a]),A=zn(d,[a,...u],"label-set",g,g?"notes":"");A.userData.key=a,A.userData.reach=1.4,A.position.copy(c),(l&&(s.getObjectByName(l)||t.getObjectByName(l))||s).add(A)});n.forEach(s=>r(s.group,s.def.points)),r(t,e)}var Qi={part:0,energy:1,ink:2,soft:3,accent:4},hp={value:-10},dp={value:new pe(-1e3,1e3)};function fp(n){hp.value=n}function pp(n,e){dp.value.set(n,e)}var gp={value:new P(0,1,0)};function mp(n){return new Xn({glslVersion:zo,uniforms:{lightDir:gp,role:{value:n},dim:{value:0},charge:{value:0},lag:{value:0},pulse:hp,pulseBand:dp,clipY:{value:new pe(-1e6,1e6)}},vertexShader:`
      varying vec3 vN; varying vec3 vW;
      void main() {
        vN = normalize(normalMatrix * normal);
        vW = (modelMatrix * vec4(position, 1.0)).xyz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,fragmentShader:`
      uniform vec3 lightDir; uniform float role; uniform float dim; uniform float charge; uniform float pulse;
      uniform float lag; uniform vec2 pulseBand; uniform vec2 clipY;
      layout(location = 0) out highp vec4 gLit;
      layout(location = 1) out highp vec4 gNormal;
      varying vec3 vN; varying vec3 vW;
      void main() {
        #ifdef CLIP_Y
        if (vW.y < clipY.x || vW.y > clipY.y) discard;
        #endif
        vec3 n = normalize(vN);
        if (!gl_FrontFacing) n = -n;
        // lag delays the wave on a part, so context reads as flowing from one part to the next
        float d = length(vW.xz) + lag - pulse;
        float wave = charge * step(-0.28, d) * step(d, 0.06) * step(pulseBand.x, vW.y) * step(vW.y, pulseBand.y);
        gLit = vec4(max(dot(n, lightDir), 0.0), (wave > 0.5 ? 1.0 : role) / 4.0, dim * (1.0 - wave), 1.0);
        gNormal = vec4(n * 0.5 + 0.5, 1.0);
      }`})}var zC=`
  uniform sampler2D tLit; uniform sampler2D tNorm; uniform sampler2D tDepth;
  uniform vec2 res; uniform vec2 uvScale; uniform float px; uniform float near; uniform float far;
  uniform vec3 lo; uniform vec3 hi; uniform vec3 line; uniform vec3 energyLo; uniform vec3 energyHi; uniform vec3 energyLine;
  uniform vec3 softLo; uniform vec3 softHi; uniform vec3 softLine; uniform float stipple;
  uniform vec3 accentLo; uniform vec3 accentHi; uniform vec3 accentLine;
  uniform float dimInk; uniform float dimAlpha;
  varying vec2 vUv;

  float viewZ(vec2 uv) {
    float z = texture2D(tDepth, uv).x * 2.0 - 1.0;
    return 2.0 * near * far / (far + near - z * (far - near));
  }

  void main() {
    // A frame drawn at a reduced scale fills only the lower-left part of the targets
    vec2 uv = vUv * uvScale;
    // Neighbours stay inside the drawn part, as the canvas's edge clamps them at the full scale
    vec2 lim = uvScale - 0.5 / res;
    vec4 L = texture2D(tLit, uv);
    vec3 n0 = texture2D(tNorm, uv).xyz * 2.0 - 1.0;
    float d0 = viewZ(uv);

    // Two line weights: silhouettes and depth jumps drawn wide, creases and chamfers drawn fine
    float sil = 0.0, crease = 0.0;
    float eDim = L.b;
    // How many directions find an edge: about half of them along a clean outline, nearly all inside detail
    // smaller than the line weight (a far lattice), whose lines then step back instead of merging into a mass
    float hits = 0.0;
    // The role the line takes: an outline pixel outside every part takes the part that drew it, so a thin
    // energized wire keeps its colour across the whole line
    float edgeG = L.g;
    for (int i = 0; i < 8; i++) {
      float a = float(i) * 0.785398;
      vec2 dir = vec2(cos(a), sin(a));
      vec2 o1 = clamp(uv + dir * 1.5 * px / res, vec2(0.0), lim) - uv;
      vec4 l1 = texture2D(tLit, uv + o1);
      float k = abs(l1.a - L.a);
      if (l1.a > 0.5 && L.a > 0.5) k = max(k, smoothstep(0.012, 0.03, abs(viewZ(uv + o1) - d0) / d0));
      hits += step(0.5, k);
      if (k > sil) { sil = k; edgeG = L.a > 0.5 ? L.g : l1.g; eDim = l1.a > 0.5 && L.a > 0.5 ? min(L.b, l1.b) : (L.a > 0.5 ? L.b : l1.b); }
      vec2 o2 = clamp(uv + dir * 0.8 * px / res, vec2(0.0), lim) - uv;
      vec4 l2 = texture2D(tLit, uv + o2);
      if (l2.a > 0.5 && L.a > 0.5) {
        vec3 n = texture2D(tNorm, uv + o2).xyz * 2.0 - 1.0;
        // From about 32\xB0 between faces: a curve's facets (12 segments or more) draw no line, real edges do
        crease = max(crease, smoothstep(0.15, 0.32, 1.0 - dot(n, n0)));
        crease = max(crease, step(0.05, abs(l2.g - L.g)));
      }
    }
    float e = max(sil, crease * 0.7) * (1.0 - 0.45 * smoothstep(4.5, 7.5, hits));

    float role = floor(L.g * 4.0 + 0.5);
    bool accent = role > 3.5;
    bool soft = role > 2.5 && !accent;
    bool energy = (role > 0.5 && role < 1.5) || soft || accent;
    float lineRole = floor(edgeG * 4.0 + 0.5);
    bool lineAccent = lineRole > 3.5;
    bool lineSoft = lineRole > 2.5 && !lineAccent;
    bool lineEnergy = (lineRole > 0.5 && lineRole < 1.5) || lineSoft || lineAccent;
    vec3 ink = lineAccent ? accentLine : lineSoft ? softLine : lineEnergy ? energyLine : line;
    ink = mix(ink, mix(line, hi, dimInk), eDim);
    vec4 c = vec4(0.0);
    if (L.a > 0.5) {
      float t = smoothstep(0.05, 0.95, L.r);
      vec3 fill = accent ? mix(accentLo, accentHi, t) : soft ? mix(softLo, softHi, t) : energy ? mix(energyLo, energyHi, t) : mix(lo, hi, t);
      bool inkRole = role > 1.5 && role < 2.5;
      if (inkRole) fill = mix(line, lo, 0.25);
      fill = mix(fill, mix(lo, hi, t), L.b * (energy ? 1.0 : 0.0));
      // Dot shading (engraving look, off unless an edition asks): a staggered dot screen in the line colour,
      // dots growing as the face turns from the light
      if (stipple > 0.0 && !inkRole) {
        vec2 g = gl_FragCoord.xy / (2.6 * px);
        g.x += 0.5 * mod(floor(g.y), 2.0);
        float shade = clamp((0.62 - t) / 0.62, 0.0, 1.0);
        float r = 0.42 * sqrt(shade);
        float dt = 1.0 - smoothstep(r - 0.08, r + 0.08, length(fract(g) - 0.5));
        fill = mix(fill, ink, dt * 0.45 * stipple * (1.0 - L.b));
      }
      c = vec4(fill, 1.0);
    }
    float a = clamp(e, 0.0, 1.0) * (1.0 - dimAlpha * eDim);
    c.rgb = mix(c.rgb, ink, a);
    c.a = max(c.a, a);
    gl_FragColor = vec4(c.rgb * c.a, c.a); // premultiplied
  }`,qC={lo:"#ecebef",hi:"#ffffff",line:"#6f6a72",energyLo:"#e81c35",energyHi:"#ff7c8a",energyLine:"#9e1028",softLo:"#fbd9de",softHi:"#fff6f7",softLine:"#f08494",accentLo:"#fbd9de",accentHi:"#fff6f7",accentLine:"#f08494"},WC={lo:"#1e1e1e",hi:"#2a2a2a",line:"#f4f4f4",energyLo:"#c81a30",energyHi:"#ff6b7a",energyLine:"#ff8a96",softLo:"#3a2028",softHi:"#4a2a34",softLine:"#ff8fa0",accentLo:"#3a2028",accentHi:"#4a2a34",accentLine:"#ff8fa0"};function Ap(n,e){let t=getComputedStyle(document.documentElement),i=s=>t.getPropertyValue(`--${e}-${s.replace(/[A-Z]/g,o=>`-${o.toLowerCase()}`)}`).trim(),r=s=>i(s)||(s.startsWith("energy")?i(s.replace("energy","red")):"");return Object.fromEntries(Object.keys(n).map(s=>[s,r(s)||n[s]]))}function Ep(n,{stipple:e}={}){n.autoClear=!1;let t=Ap(qC,"art"),i=Ap(WC,"art-dark"),r=getComputedStyle(document.documentElement),s=parseFloat(r.getPropertyValue("--art-stipple")),o=e??(Number.isFinite(s)?s:0),a=parseFloat(r.getPropertyValue("--art-dark-stipple")),l=Number.isFinite(a)?a:o,c=(N,R)=>{let Q=parseFloat(r.getPropertyValue(N));return Number.isFinite(Q)?Q:R},u=new Dn(1,1,{type:Qn,count:2});u.depthTexture=new Ei(1,1,ni);let d=new P(-.5,.8,.45).normalize(),g=N=>({value:new xt(N).convertLinearToSRGB()}),A={tLit:{value:u.textures[0]},tNorm:{value:u.textures[1]},tDepth:{value:u.depthTexture},res:{value:new pe(1,1)},uvScale:{value:new pe(1,1)},px:{value:1},near:{value:.1},far:{value:100},lo:g(t.lo),hi:g(t.hi),line:g(t.line),energyLo:g(t.energyLo),energyHi:g(t.energyHi),energyLine:g(t.energyLine),softLo:g(t.softLo),softHi:g(t.softHi),softLine:g(t.softLine),accentLo:g(t.accentLo),accentHi:g(t.accentHi),accentLine:g(t.accentLine),stipple:{value:o},dimInk:{value:c("--art-dim-ink",.6)},dimAlpha:{value:c("--art-dim-alpha",.5)}},f={},E={};Object.keys(t).forEach(N=>{f[N]=A[N].value.clone(),E[N]=g(i[N]).value});function p(N){Object.keys(f).forEach(R=>A[R].value.copy(f[R]).lerp(E[R],N)),A.stipple.value=o+(l-o)*N}let h=new ts(2,2),I="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",C=N=>{let R=new Xr;return R.add(new Ln(h,N)),R},x=C(new Xn({uniforms:A,vertexShader:I,fragmentShader:zC,blending:Bi,depthTest:!1,depthWrite:!1})),b=new Dn(1,1,{type:Qn,depthBuffer:!1}),m={tComp:{value:b.texture},uvScale:A.uvScale},y=C(new Xn({uniforms:m,vertexShader:I,fragmentShader:"uniform sampler2D tComp; uniform vec2 uvScale; varying vec2 vUv; void main(){ gl_FragColor = texture2D(tComp, vUv * uvScale); }",blending:Bi,depthTest:!1,depthWrite:!1})),_=new ns,w=new pe,S=1;function B(){S=n.getPixelRatio();let{x:N,y:R}=n.getDrawingBufferSize(w);u.setSize(N,R),b.setSize(N,R),A.res.value.set(N,R)}function U(N,R,Q=1){R.updateMatrixWorld(),gp.value.copy(d).transformDirection(R.matrixWorldInverse),A.near.value=R.near,A.far.value=R.far;let V=w.x,L=w.y,z=Q<1?Math.max(1,Math.round(V*Q)):V,H=Q<1?Math.max(1,Math.round(L*Q)):L;if(A.uvScale.value.set(z/V,H/L),A.px.value=S*(z/V),n.setClearColor(0,0),u.viewport.set(0,0,z,H),n.setRenderTarget(u),n.clear(),n.render(N,R),z===V&&H===L){n.setRenderTarget(null),n.clear(),n.render(x,_);return}b.viewport.set(0,0,z,H),n.setRenderTarget(b),n.clear(),n.render(x,_),n.setRenderTarget(null),n.clear(),n.render(y,_)}return{render:U,setSize:B,setTheme:p}}var yp=[["energy","energy"],["accent","accent"],["soft","soft"]];function Ip(n){yp=Object.entries(n)}function YC(n,e){for(let[t,i]of yp)if(t.endsWith("*")?e.some(s=>s.startsWith(t.slice(0,-1))):e.includes(t))return Qi[i];return new xt(n).getHSL({},Un).l<.2?Qi.ink:Qi.part}function le(n,e,t){let i=YC(e,t),r=new Ln(n,mp(i));return r.userData.tags=t,r.userData.role=i,r}function Cp(n,e,t=null){return n.map(i=>{let r=i.userData.tags||[],s=o=>o&&o.some(a=>r.includes(a));return!e||s(e)?0:s(t)?.45:1})}function xp(n,e,t){let i=!1;return n.forEach((r,s)=>{let o=r.material.uniforms,a=e[s]-o.dim.value;Math.abs(a)<.002?o.dim.value=e[s]:(o.dim.value+=a*t,i=!0)}),i}function _p(n,e){let t=new Set;n.traverse(i=>{let r=i.isMesh&&i.material.uniforms;if(!r||!r.role)return;let s=e&&e.some(o=>(i.userData.tags||[]).includes(o));if(i.userData.energized=!!s,r.role.value=s?Qi.energy:i.userData.role,s)for(let o=i;o&&!t.has(o);o=o.parent)t.add(o)}),n.traverse(i=>{let r=i.userData.leader;!r||!i.parent||r.classList.toggle("is-energized",t.has(i.parent))})}function bp(n,e,t={}){n.traverse(i=>{let r=i.isMesh&&i.material.uniforms;if(!r||!r.charge)return;let s=i.userData.tags||[];r.charge.value=e&&e.some(o=>s.includes(o))?1:0,r.lag.value=Object.keys(t).reduce((o,a)=>s.includes(a)?t[a]:o,0)})}var vp=[[1,-1],[1,-1.7],[1,-2.4],[1,1],[1,1.7],[1,-3.1],[-1,-1],[-1,-1.7],[-1,1],[-1,-2.4]];function Vp(n,e){let t=[];n.traverse(E=>{let p=E.userData.leader;p&&(e.appendChild(p),t.push({obj:E,el:p,line:p.querySelector("polyline"),box:p.querySelector(".lead-box"),text:p.querySelector(".lead-text"),note:p.querySelector(".lead-note"),ex:null,ey:null,size:null}))});let i=new P,r=new P,s=new P,o=new P,a=new P;function l(E,p){let[h,I]=E.userData.track;o.copy(h).applyMatrix4(E.parent.matrixWorld),a.copy(I).applyMatrix4(E.parent.matrixWorld);let C=r.copy(o).project(p).y,x=r.copy(a).project(p).y,b=Math.abs(x-C)<1e-6?.5:Math.max(0,Math.min(1,(0-C)/(x-C)));return i.copy(o).lerp(a,b)}function c(E){for(let p=E;p;p=p.parent)if(!p.visible)return!1;return!0}function u(E,p){return p.some(h=>E.x<h.x+h.w&&E.x+E.w>h.x&&E.y<h.y+h.h&&E.y+E.h>h.y)}function d(E,p,h,I,C,x){let b=C*p,m=Math.max(4,8*Math.min(p/1920,h/1080)),y=Math.max(...E.map(Q=>Math.max(Q.size[0],Q.size[2]))),[_,w]=I>0?[b,b+y]:[b-y,b],S=-1/0;x.forEach(Q=>{Q.x<w&&Q.x+Q.w>_&&Q.y<h*.4&&(S=Math.max(S,Q.y+Q.h))});let B,U=(Q,V)=>(B=S,E.map((L,z)=>{let[,H,,X]=L.size,K=z>0&&L.obj.userData.band!==E[z-1].obj.userData.band?V:0,Ae=Math.max(L.ay-H,B+Q+K);return B=Ae+H+X,Ae})),N;for(let[Q,V]of[[m,2*m],[m,0],[m/2,0]])if(N=U(Q,V),B<=h*.92)break;let R=Math.max(0,B-h*.92);return E.map((Q,V)=>{let[L,z,H,X]=Q.size,K=N[V]-R;return{ex:b-Q.ax,ey:K+z-Q.ay,r:{x:I>0?b:b-Math.max(L,H),y:K,w:Math.max(L,H),h:z+X}}})}function g(E,p,h,I=[],C=0,x=0,b=.2,m=0,y={}){let _=!1,S=46*Math.min(p/1920,h/1080),B=6,U=I.slice(),N=[];t.forEach(V=>{V.obj.userData.track?l(V.obj,E):V.obj.getWorldPosition(i);let L=r.copy(i).project(E),z=c(V.obj)&&L.z<1;if(f(V,"vis",z?"":"hidden",K=>V.el.style.visibility=K),!z||!V.el.classList.contains("is-on")){V.ex=null;return}s.set(0,i.y,0);let H=s.project(E);V.ax=(L.x+1)/2*p,V.ay=(1-L.y)/2*h,V.side=C||(V.ax>=(H.x+1)/2*p?1:-1),V.down=V.ay>(1-H.y)/2*h?-1:1;let X=V.note&&V.el.classList.contains("show-note");if(!V.size||V.noted!==X){let K=V.box.offsetWidth,Ae=V.text.offsetTop+V.text.offsetHeight;V.size=[K,Ae,K,V.box.offsetHeight-Ae],V.noted=X}N.push(V)}),N.sort((V,L)=>(V.obj.userData.band??0)-(L.obj.userData.band??0)||V.ay-L.ay);let R=C&&x?d(N,p,h,C,x,I):null,Q=N.map(V=>{let L=y[V.obj.userData.key];if(!L)return null;let[z,H,X,K]=V.size,Ae=Math.max(z,X),ve=L[0]*p-V.ax,Y=L[1]*h-V.ay,ge={x:ve>0?V.ax+ve:V.ax+ve-Ae,y:V.ay+Y-H,w:Ae,h:H+K};return U.push(ge),{ex:ve,ey:Y,r:ge}});return N.forEach((V,L)=>{let[z,H,X,K]=V.size,Ae=Math.max(z,X),ve=S*(V.obj.userData.reach||1),Y=Q[L]||(R?R[L]:null),ge=m?[[1,"drop"],[-1,"drop"],...vp]:vp;if(!Y)for(let[Fe,_e]of ge){if(C&&Fe<0)continue;let qe=Fe*V.side,gt=qe*(_e==="drop"?Math.max(ve,p*.12):ve),We=_e==="drop"?h*m-V.ay:_e*S*V.down,et={x:qe>0?V.ax+gt:V.ax+gt-Ae,y:V.ay+We-H,w:Ae,h:H+K};if(et.x>B&&et.x+et.w<p-B&&et.y>B&&et.y+et.h<h-B&&(Y||(Y={ex:gt,ey:We,r:et}),!u(et,U))){Y={ex:gt,ey:We,r:et};break}}Y||(Y={ex:V.side*ve,ey:-S*V.down,r:{x:0,y:0,w:0,h:0}}),Q[L]||U.push(Y.r),V.ex===null?(V.ex=Y.ex,V.ey=Y.ey):(Math.abs(Y.ex-V.ex)+Math.abs(Y.ey-V.ey)>.5&&(_=!0),V.ex+=(Y.ex-V.ex)*b,V.ey+=(Y.ey-V.ey)*b),f(V,"at",`translate(${V.ax.toFixed(1)}px, ${V.ay.toFixed(1)}px)`,Fe=>V.el.style.transform=Fe),f(V,"points",`0,0 ${V.ex.toFixed(1)},${V.ey.toFixed(1)}`,Fe=>V.line.setAttribute("points",Fe));let Te=C?C<0:V.ex<0;f(V,"box",`translate(${V.ex.toFixed(1)}px, ${(V.ey-V.size[1]).toFixed(1)}px) translate(${Te?-100:0}%, 0)`,Fe=>V.box.style.transform=Fe),f(V,"align",Te?"right":"left",Fe=>V.box.style.textAlign=Fe)}),_}function A(){t.forEach(E=>E.size=null)}function f(E,p,h,I){let C=E.written||(E.written={});C[p]!==h&&(C[p]=h,I(h))}return{update:g,resize:A}}var Mp=.04;function Sp(n,e){let t=new Map,i=new ResizeObserver(A=>{A.forEach(f=>t.set(f.target,[f.target.offsetWidth,f.target.offsetHeight])),e()}),r=[],s=new P,o=null,a=document.createElement("div");a.style.cssText="position:fixed;visibility:hidden;padding:0 env(safe-area-inset-right,0px) 0 env(safe-area-inset-left,0px)",document.body.appendChild(a);let l=null;window.addEventListener("resize",()=>l=null);let c=()=>{if(!l){let A=getComputedStyle(a);l=[parseFloat(A.paddingLeft)||0,parseFloat(A.paddingRight)||0]}return l};function u(A){let f=A.card;f&&(f.classList.add(`card-${A.data.side||"right"}`),f.querySelectorAll(".tiles > *").forEach((E,p)=>E.dataset.n=p+1),n.appendChild(f),i.observe(f),r.push(f))}function d(A){r.forEach(f=>{f.classList.toggle("is-on",f===A.card),f.inert=f!==A.card}),o=null}function g(A,f,E,p=null){let h=A.card;if(!h)return;let I=window.innerWidth,C=window.innerHeight,x=A.data.side||"right",[b,m]=t.get(h)||[h.offsetWidth,h.offsetHeight],y,_;if(A.data.anchor==="screen")y=x==="left"?I*.07:x==="center"?(I-b)/2:I*.93-b,_=A.data.dock==="bottom"?C*.88-m:(C-m)/2;else{s.copy(A.anchor).project(f);let U=(s.x+1)/2*I,N=(1-s.y)/2*C,R=I*.02;y=x==="left"?U-b-R:x==="center"?U-b/2:U+R,_=N-m/2}let[w,S]=c();y=Math.max(Math.max(I*Mp,w+8),Math.min(Math.min(I*(1-Mp),I-S-8)-b,y)),_=Math.max(C*.12,Math.min(C*.88-m,_));let B=!1;return E&&y<E.x+E.w&&_<E.y+E.h&&(E.y+E.h+m<C*.9?_=E.y+E.h:p&&p.y+p.h+m<C*.9?(_=Math.max(_,p.y+p.h),B=!0):y=E.x+E.w),h.style.transform=`translate(${Math.round(y)}px, ${Math.round(_)}px)`,o={x:y,y:_,w:b,h:m},B}return{add:u,show:d,place:g,get box(){return o}}}var OA=(n,e)=>`<svg class="${n}" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="${e}"/></svg>`,GA={fullscreen:"M4 20v-4.423h1V19h3.423v1zm11.596 0v-1h3.423v-3.423h1V20zM4 8.423V4h4.423v1H5v3.423zm15.02 0V5h-3.424V4h4.423v4.423z",fullscreenExit:"M7.423 20v-3.423H4v-1h4.423V20zm8.173 0v-4.423h4.423v1h-3.423V20zM4 8.423v-1h3.423V4h1v4.423zm11.596 0V4h1v3.423h3.423v1z",light:"M14.125 14.125Q15 13.25 15 12t-.875-2.125T12 9t-2.125.875T9 12t.875 2.125T12 15t2.125-.875m-4.96.71Q8 13.672 8 12t1.165-2.835Q10.329 8 12 8t2.836 1.165T16 12t-1.164 2.836T12 16t-2.835-1.164M5 12.5H1.5v-1H5zm17.5 0H19v-1h3.5zM11.5 5V1.5h1V5zm0 17.5V19h1v3.5zM6.746 7.404l-2.16-2.098l.695-.745l2.111 2.135zM18.72 19.439l-2.117-2.141l.652-.702l2.16 2.098zM16.596 6.745l2.098-2.16l.745.695l-2.135 2.111zM4.562 18.72l2.14-2.117l.664.652l-2.08 2.179zM12 12",download:"m12 15.577l-3.539-3.538l.708-.72L11.5 13.65V5h1v8.65l2.33-2.33l.709.719zM6.616 19q-.691 0-1.153-.462T5 17.384v-2.423h1v2.423q0 .231.192.424t.423.192h10.77q.23 0 .423-.192t.192-.424v-2.423h1v2.423q0 .691-.462 1.153T17.384 19z",previous:"M14 17.308L8.692 12L14 6.692l.708.708l-4.6 4.6l4.6 4.6z",next:"m13.292 12l-4.6-4.6l.708-.708L14.708 12L9.4 17.308l-.708-.708z",dark:"M12.058 20q-3.334 0-5.667-2.333T4.058 12q0-3.039 1.98-5.27t4.904-2.634q.081 0 .159.006t.153.017q-.506.706-.801 1.57T10.158 7.5q0 2.667 1.866 4.533t4.534 1.867q.951 0 1.813-.295t1.548-.801q.012.075.017.153t.006.159q-.384 2.923-2.615 4.903T12.057 20m0-1q2.2 0 3.95-1.213t2.55-3.162q-.5.125-1 .2t-1 .075q-3.074 0-5.237-2.162T9.158 7.5q0-.5.075-1t.2-1q-1.95.8-3.163 2.55T5.058 12q0 2.9 2.05 4.95t4.95 2.05m-.25-6.75"};function wp(n,e){n.innerHTML=OA("icon",GA[e])}function HA(n,e,t){n.innerHTML=OA("icon-off",GA[e])+OA("icon-on",GA[t])}var zA={en:{previous:"Previous step",next:"Next step",step:(n,e,t)=>`Step ${n} of ${e}${t?`: ${t}`:""}`},fr:{previous:"\xC9tape pr\xE9c\xE9dente",next:"\xC9tape suivante",step:(n,e,t)=>`\xC9tape ${n} sur ${e}${t?`\u202F: ${t}`:""}`}};function Bp(n="en"){return zA[n]||zA[n.split("-")[0]]||zA.en}var JC=["crumb","progress","questions","source","version","theme","fullscreen"];function Tp(n,e,{lists:t,modules:i={},lang:r="en"}){let{sections:s,questions:o,mention:a}=t,l=`deck-theme:${location.pathname}:${document.title}`,c=V=>i[V]!==!1,u=Bp(r),d={crumb:".hud-crumb",progress:".hud-acts",questions:".hud-checklist",source:".hud-source",version:".hud-version",theme:".hud-theme",fullscreen:".hud-fullscreen"};JC.forEach(V=>!c(V)&&document.querySelectorAll(d[V]).forEach(L=>L.remove()));let g=document.querySelector(".hud-version");g&&!g.textContent.trim()&&(g.textContent="v0.5"),c("questions")||document.querySelectorAll('[data-list="questions"]').forEach(V=>V.remove());let A={nav:document.querySelector(".hud-nav"),section:document.querySelector(".crumb-act"),part:document.querySelector(".crumb-part"),bar:document.querySelector(".hud-acts"),checklist:document.querySelector(".hud-checklist"),source:document.querySelector(".hud-source"),counter:document.querySelector(".hud-counter"),footer:document.querySelector(".hud-footer")},f=["previous","next"].map(V=>{let L=document.createElement("button");return L.type="button",L.className="hud-step",L.dataset.dir=V,L.setAttribute("aria-label",u[V]),wp(L,V),L});if(A.counter){let V=document.createElement("span");V.className="hud-steps",A.counter.replaceWith(V),V.append(f[0],A.counter,f[1])}let E=document.createElement("p");E.className="sr-only",E.setAttribute("aria-live","polite"),document.body.appendChild(E);let p=(V,L)=>u.step(V,n.length,L),h=[];n.forEach(V=>{let L=h[h.length-1];L&&L.section===V.data.section?L.stops.push(V):h.push({section:V.data.section,stops:[V]})}),h.forEach(V=>{let L=document.createElement("li");L.style.flexGrow=V.stops.length,L.innerHTML="<span></span>",A.bar?.appendChild(L)}),o.forEach(V=>{let L=document.createElement("li");L.dataset.question=V.id,L.textContent=V.name,A.checklist?.appendChild(L)}),document.querySelectorAll('.card [data-list="questions"]:empty').forEach(V=>{o.forEach(L=>{let z=document.createElement("li");z.dataset.question=L.id,z.textContent=L.question,V.appendChild(z)})});let I=document.querySelector(".hud-theme"),C=document.body.dataset.themeDefault||"light",x=null;if(I){HA(I,"dark","light");try{C=localStorage.getItem(l)||C}catch{}I.addEventListener("click",()=>{C=C==="dark"?"light":"dark";try{localStorage.setItem(l,C)}catch{}x&&m(x)})}let b=document.querySelector(".hud-fullscreen");b&&(HA(b,"fullscreen","fullscreenExit"),b.hidden=!document.fullscreenEnabled,b.addEventListener("click",()=>{(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen({navigationUI:"hide"})).catch(()=>{})}),document.addEventListener("fullscreenchange",()=>{b.setAttribute("aria-pressed",String(!!document.fullscreenElement))}));function m(V){document.documentElement.classList.contains("no-js")||(document.body.dataset.theme=V.data.theme||C,I?.setAttribute("aria-pressed",String(document.body.dataset.theme!=="light")))}let y,_;function w(){return _===void 0&&(_=A.footer?A.footer.getBoundingClientRect().top:window.innerHeight),_}function S(V,L){let z=Xo(V,L),H=s.findIndex(ve=>ve.id===V.data.section);A.section&&(A.section.textContent=H>=0?`${String(H+1).padStart(2,"0")} \xB7 ${s[H].name}`:""),A.part&&(A.part.textContent=z.crumb||"");let X=h.findIndex(ve=>ve.stops.includes(V)),K=h[X].stops.indexOf(V)+(L+1)/Math.max(1,V.beats.length);A.bar&&(A.bar.querySelectorAll("li").forEach((ve,Y)=>{let ge=Y<X?1:Y>X?0:K/h[X].stops.length;ve.firstChild.style.width=`${(ge*100).toFixed(1)}%`}),A.bar.dataset.ready||requestAnimationFrame(()=>requestAnimationFrame(()=>A.bar.dataset.ready="1")));let Ae=new Set(qn(z.answers));if(A.checklist?.querySelectorAll("li").forEach(ve=>{ve.classList.toggle("is-now",Ae.has(ve.dataset.question)),Ae.has(ve.dataset.question)?ve.setAttribute("aria-current","true"):ve.removeAttribute("aria-current")}),A.source&&(A.source.textContent=[V.data.source,a].filter(Boolean).join(" \xB7 ")),A.counter.textContent=`${V.index+1} / ${n.length}`,f[0].disabled=V.index===0&&L===0,f[1].disabled=V.index===n.length-1&&L>=V.beats.length-1,V!==x){let ve=V.card?.querySelector("h1, h2")?.textContent.replace(/\s+/g," ").trim();E.textContent=p(V.index+1,ve)}x=V,m(V),document.body.dataset.hud=z.hud||"",y=_=void 0}let B=document.body.dataset.hudCompact!==void 0,U=0;function N(V=0,L=!!document.body.dataset.hudTight){let z=!!document.body.dataset.hudTight;if(y===void 0){let K=A.nav.getBoundingClientRect();!z&&document.body.dataset.hud!=="crumb"&&(U=A.checklist?A.checklist.getBoundingClientRect().height+parseFloat(getComputedStyle(A.nav).rowGap||0):0),y=document.body.dataset.hud==="bare"?null:{x:K.left,y:K.top,w:K.width,h:K.height}}if(!y)return null;let H=document.body.dataset.hud==="crumb"?0:U,X=L===z?y.h:L?y.h-H:y.h+H;return{x:y.x-V,y:y.y-V,w:y.w+2*V,h:X+2*V}}function R(V){V=B&&V&&document.body.dataset.hud!=="crumb",!!document.body.dataset.hudTight!==V&&(V?document.body.dataset.hudTight="":delete document.body.dataset.hudTight,y=_=void 0)}function Q(V){let L=V&&V.querySelector('.is-shown [data-list="questions"]');!L||!A.checklist||e()||document.body.dataset.hud||A.checklist.querySelectorAll("li").forEach((z,H)=>{let X=L.querySelector(`[data-question="${z.dataset.question}"]`);if(!X)return;let K=X.getBoundingClientRect(),Ae=z.getBoundingClientRect();z.animate([{transform:`translate(${K.left-Ae.left}px, ${K.top-Ae.top}px)`,opacity:.5},{transform:"none",opacity:1}],{duration:700,delay:H*60,easing:"cubic-bezier(0.65, 0, 0.35, 1)",fill:"backwards"})})}return{update:S,rect:N,footerTop:w,tighten:R,bindSteps(V){f[0].addEventListener("click",()=>V.previous()),f[1].addEventListener("click",()=>V.next())},compact:B,dock:Q,invalidate(){y=_=void 0}}}function Rp(n,e){return`#${n+1}${e>0?`.${e+1}`:""}`}function WA(n){let[e,t]=location.hash.slice(1).split(".").map(Number);return[Number.isInteger(e)&&e>=1?Math.min(e,n)-1:0,Number.isInteger(t)&&t>=1?t-1:0]}var qA=()=>document.documentElement.classList.contains("no-js");function Dp(n){document.addEventListener("keydown",i=>{if(!(i.altKey||i.ctrlKey||i.metaKey||qA())&&!(i.target.closest?.("a, button")&&[" ","Enter"].includes(i.key))){if(i.key==="Escape"&&document.fullscreenElement){document.exitFullscreen().catch(()=>{});return}if(["ArrowRight","ArrowDown","PageDown"," ","Enter"].includes(i.key))n.next();else if(["ArrowLeft","ArrowUp","PageUp","Backspace"].includes(i.key))n.previous();else if(i.key==="Home")n.go(0);else if(i.key==="End")n.go(n.count-1);else return;i.preventDefault()}});let e=null,t=!1;document.addEventListener("touchstart",i=>{let r=i.touches[0];e=i.touches.length===1&&!qA()&&!i.target.closest("a, button")?{x:r.clientX,y:r.clientY,at:performance.now()}:null},{passive:!0}),document.addEventListener("touchend",i=>{if(qA()||(t||(t=!0,document.documentElement.requestFullscreen?.({navigationUI:"hide"}).then(()=>screen.orientation?.lock?.("landscape")).catch(()=>{})),!e||i.touches.length))return;let r=i.changedTouches[0],s=r.clientX-e.x,o=r.clientY-e.y;Math.max(Math.abs(s),Math.abs(o))>40?((Math.abs(s)>=Math.abs(o)?s<0:o<0)?n.next:n.previous)():Math.hypot(s,o)<10&&performance.now()-e.at<500&&(r.clientX<window.innerWidth/2?n.previous:n.next)(),e=null}),window.addEventListener("hashchange",()=>{let[i,r]=WA(n.count);n.go(i,!1,r)})}var Lp=1100,XC=200;function YA(n){return Object.keys(n).forEach(e=>{let t=n[e];typeof t=="number"?n[e]=Number.isFinite(t)?t:0:t&&typeof t=="object"&&YA(t)}),n}function Qp({stops:n,scene:e,engine:t,resolveShot:i,cards:r,hud:s,motion:o,prefs:a,phone:l,wake:c}){let u=(m,y)=>{if(t.layout)return t.layout(m);let _=t.set(m);return t.set(y),_},d=m=>m.data.set||e.defaultSet,g={pos:new P(0,30,.01),target:new P},A={current:null,beat:0,shown:{},focusTags:null,contextTags:[],labelsChanged:!1,layout:null,from:null,to:null,started:0,shot:g,fromShot:g,toShot:g,shotName:null,shotStarted:0,shotDuration:0,portal:null},f={slow:2600,fast:900,cut:0},E=()=>a.reduced?0:f[A.move]??1600;A.move=null,A.shotDuration=E();function p(){let{index:m,toBeat:y,via:_}=A.portal;A.portal=null,h(m,!0,y,!0),A.fromShot=i(_.in,A.layout),A.shotStarted=performance.now(),A.shotDuration=Lp}function h(m,y=!1,_=0,w=!1){c(100),A.portal&&p();let S=n[Math.max(0,Math.min(n.length-1,m))],B=Math.max(0,Math.min(S.beats.length-1,_<0?S.beats.length-1:_));if(S===A.current){B!==A.beat&&I(B);return}let U=!A.current||S.index>A.current.index,N=A.current;A.current=S,A.move=Xo(S,B).move||null;let R=!!N&&d(N)!==d(S)&&!t.sets?.joined(d(N),d(S)),Q=R&&!y&&!a.reduced&&t.sets?t.sets.portal(d(N),d(S)):null;if(Q){A.current=N,A.portal={index:S.index,toBeat:B,via:Q},A.fromShot=A.shot,A.toShot=i(Q.out,A.layout),A.shotName=Q.out,A.shotStarted=performance.now(),A.shotDuration=Lp,r.show({}),t.labels([]),A.labelsChanged=!0;return}let V=R||!!N&&A.move==="cut",L=A.from=YA(t.state);o.reset();let z=A.to=mc(S.state);e.enter?.(S,L,z,{forward:U}),A.layout=u(z,L),A.shotName=null,r.show(S),S.anchor.copy(e.anchor?e.anchor(S.data.anchor,A.layout):new P),A.started=y||V||E()===0?-1/0:performance.now(),t.sets&&t.sets.show(d(S),qn(S.data.parts)),I(B,!0),t.sets&&(y||V)&&t.sets.update(1),V&&(A.shot=A.fromShot=A.toShot,A.shotStarted=-1/0,(!a.reduced||w)&&(document.body.classList.add("is-cut"),requestAnimationFrame(()=>requestAnimationFrame(()=>document.body.classList.remove("is-cut"))))),N&&!y&&s.dock(N.card),o.startPulse(performance.now()+E())}function I(m,y=!1){A.beat=m;let _=A.current,w=A.shown=Xo(_,m);A.move=w.move||null;let S=A.to&&e.beatState?e.beatState(A.to,w,_):null;if(S){y||(A.from=YA(t.state),o.reset(),A.started=E()===0?-1/0:performance.now());let R=mc(A.to);Object.assign(R,S),y||(e.holdOnBeat||[]).forEach(Q=>R[Q]=A.from[Q]),A.to=R,A.layout=u(A.to,A.from)}let B=w.shot||e.defaultShot;B!==A.shotName&&(A.shotName=B,A.fromShot=A.shot,A.toShot=i(B,A.layout),A.shotStarted=y&&A.started===-1/0?-1/0:performance.now(),A.shotDuration=E());let N=performance.now()-Math.max(A.started,A.shotStarted)<50?Math.max(A.shotDuration,E())*.6:0;document.documentElement.style.setProperty("--lead-wait",`${Math.round(N)}ms`),A.focusTags=w.focus?qn(w.focus):null,A.contextTags=qn(w.context),t.labels(qn(w.labels)),A.labelsChanged=!0,t.energize(qn(w.energize)),t.charge(qn(w.pulse),lp(w.pulseLag)),pp(...e.pulseBand?e.pulseBand(w.pulseBand,A.layout):[-1e3,1e3]),t.sets&&t.sets.target(w),s.update(_,m),_.card&&(_.card.querySelectorAll("[data-beat]").forEach(R=>R.classList.toggle("is-now",Number(R.dataset.beat)===m)),b(_,m));try{history.replaceState(null,"",Rp(_.index,m))}catch{}c(1e3)}let C=0,x=null;function b(m,y){clearTimeout(C),x?.classList.remove("is-swapping"),x=null;let _=[...m.card.querySelectorAll("[data-from]")],w=B=>_.forEach(U=>U.classList.toggle("is-shown",B>=Number(U.dataset.from)));if(!_.some(B=>B.classList.contains("is-shown")!==y>=Number(B.dataset.from))||!l.matches||a.reduced){w(y);return}m.card.classList.add("is-swapping"),x=m.card,C=setTimeout(()=>{x=null,A.current===m&&w(A.beat),requestAnimationFrame(()=>requestAnimationFrame(()=>m.card.classList.remove("is-swapping")))},XC)}return{state:A,duration:E,go:h,landPortal:p,next(){let{current:m,beat:y}=A;m&&(y<m.beats.length-1?h(m.index,!1,y+1):m.index<n.length-1&&h(m.index+1))},previous(){let{current:m,beat:y}=A;m&&(y>0?h(m.index,!1,y-1):m.index>0&&h(m.index-1,!1,-1))}}}var KC=2.6,ZC=3.2;function Np(n={},e){let t=0,i=0,r=!1,s=0,o=null;return{tick(a,l){i=Math.min(.1,(a-t)/1e3||0),t=a,r=!!n.tick?.(i,l,e.reduced)},approach(a){return 1-Math.exp(-a*i)},get ambient(){return r},folds:!!(n.adjust||n.after),adjust(a){n.adjust?.(a)},after(a,l){n.after?.(a,l)},reset(){n.reset?.()},startPulse(a){s=a},pulse(a,l){let c=(a-s)/1e3;fp(o!==null?o:l&&!e.reduced&&c>0?c%ZC*KC:-10)},hold(a){o=a}}}var Ic=[1,.8,.65,.5],$C=12,jC=7,ex=180;function Fp(){let n=16.666666666666668,e=0,t=()=>({level:0,last:0,seen:0,slow:0,calm:0}),i={move:t(),ambient:t()},r=.5;function s(o,a,l){o.seen++,a>l*1.5?(o.slow++,o.calm=0):a<l*1.2&&o.calm++,o.seen>=$C&&(o.slow>=jC&&o.level<Ic.length-1&&o.level++,o.seen=0,o.slow=0),o.calm>=ex&&o.level>0&&(o.level--,o.calm=0)}return{setFull(o){r=Math.min(1,1/o)},tick(o){if(e){let a=o-e;a>4&&(n=Math.min(a,n+(a-n)*.002))}e=o},frame(o,a,l){let c=i[a];c.last&&o-c.last<250&&s(c,o-c.last,a==="move"?n:Math.max(n,l)),c.last=o;let u=i[a==="move"?"ambient":"move"];return u.last=0,Math.max(r,Ic[c.level])},rest(){i.move.last=0,i.ambient.last=0},get levels(){return{move:Ic[i.move.level],ambient:Ic[i.ambient.level],refresh:n}}}}function Cc(){let n=typeof document<"u"&&document.getElementById("edition");if(!n)return null;try{return JSON.parse(n.textContent)}catch(e){return console.error("The edition block (#edition) is not valid JSON:",e.message),null}}function xc(){return typeof document<"u"&&document.documentElement.lang||"en"}function Ni(n,e,t="id"){e&&(Array.isArray(e)?n.splice(0,n.length,...e):typeof e=="object"&&n.forEach(i=>Object.assign(i,e[i[t]])))}function Ko(n,e,t,i="edition"){if(t)try{n(e,t)}catch(r){console.error(`The ${i} patch was not applied in full: ${r.message}`)}}function Pp(n){return JSON.parse(JSON.stringify(n))}var tx={light:0,dark:1,blueprint:1};function Up(n,e={}){let t=window.matchMedia("(prefers-reduced-motion: reduce)"),i={reduced:t.matches},r={get matches(){return document.documentElement.classList.contains("phone")}},s=document.getElementById("stage"),o;try{o=new uc({antialias:!1,alpha:!0,powerPreference:"high-performance"})}catch(v){throw document.documentElement.classList.replace("js","no-js"),v}s.appendChild(o.domElement);let a=new gc;a.domElement.className="engraving",s.appendChild(a.domElement);let l=[],c=!0;function u(){let v=!1;for(let te of l){let j=!0;for(let oe=te;oe&&j;oe=oe.parent)j=oe.visible;if(j){v=!0;break}}let G=v||c;return c=v,G}let d=new fc;d.domElement.className="labels",d.domElement.setAttribute("aria-hidden","true"),s.setAttribute("aria-hidden","true"),document.body.appendChild(d.domElement);let g=new Xr;g.matrixWorldAutoUpdate=!1;let A=Ep(o),f=[...document.querySelectorAll("#stops > .stop")].map(v=>v.dataset.set),E=!!n.sets&&f.some(Boolean),p=n.camera({sets:E}),h=p.fov,I=new kn(h,1,p.near,p.far),C=Cc(),x={...e.sets,...C?.sets},b=n.sets?.defaultSet??null,m=E?v=>up(n.sets.defs,[...new Set(f.map(G=>G||b).filter(Boolean))],v,{portals:x.portals,pairs:x.pairs,leads:n.sets.leads?.()||{},attach:n.sets.attach}):null;Ip(n.roles),ep(n.lists().names);let y=n.create(g,{buildSets:m}),_=Vp(y.root,d.domElement);g.traverse(v=>v.isCSS3DObject&&l.push(v));let w=Xf(n,n.sets?.shots),S=ap(document.getElementById("stops"),n.stopState),B=document.getElementById("cards"),U=Sp(B,()=>re(100));S.forEach(U.add);let N=Tp(S,()=>i.reduced,{lists:n.lists(),modules:{...e.hud,...C?.hud},lang:xc()});({...e.leaders,...C?.leaders}).enter==="draw"&&(document.documentElement.dataset.leadEnter="draw");let R=Np(n.motion?n.motion(y):{},i),Q=Qp({stops:S,scene:{...n,defaultSet:b},engine:y,resolveShot:w,cards:U,hud:N,motion:R,prefs:i,phone:r,wake:re}),V=Q.state;t.addEventListener("change",v=>{i.reduced=v.matches,re(300)});let L=[],z=[];function H(v){let G=window.innerWidth,te=window.innerHeight,j=Math.min(te*.93,N.footerTop()-4),oe=[{x:0,y:j,w:G,h:te-j}],de=N.rect(12);de&&oe.push(de);let $=U.box;return $&&oe.push({x:$.x-12,y:$.y-12,w:$.w+24,h:$.h+24}),v.forEach(W=>oe.push({x:W.left-4,y:W.top-2,w:W.width+8,h:W.height+4})),oe}let X={left:-1,right:1},K=0,Ae=!0,ve=!1,Y=0,ge=0,Te=!1,Fe=30,_e=Fp(),qe=1,gt=null,We=null,et=null,st=!0;function re(v){K=Math.max(K,performance.now()+v),!ve&&(ve=!0,requestAnimationFrame(Ye))}new MutationObserver(()=>re(100)).observe(document.body,{attributes:!0,attributeFilter:["data-theme"]});let me=0,ye={...tx,...e.themes},Pe=()=>ye[document.body.dataset.theme]??0;function we(){let v=Pe();return me===v?!1:(me=i.reduced||Math.abs(v-me)<.002?v:me+(v-me)*R.approach(3),A.setTheme(me),!0)}let tt={on:!1,ms:[]};function Ye(v){if(document.documentElement.classList.contains("no-js")){ve=!1;return}if(!tt.on)return at(v);let G=performance.now(),te=ge;at(v),ge>te&&tt.ms.push(performance.now()-G)}function at(v){R.tick(v,V.current),_e.tick(v);let G=Math.max(0,Math.min(1,(v-V.started)/Q.duration()));V.portal&&v-V.shotStarted>=V.shotDuration&&Q.landPortal();let te=Math.max(0,Math.min(1,(v-V.shotStarted)/V.shotDuration)),j=me!==Pe()||G<1||te<1||Ae||v<K,oe=R.ambient||!i.reduced&&!!V.shown.pulse;if(!j&&!oe){qe<1&&(A.render(g,I,1),qe=1,ge++),_e.rest(),ve=!1;return}if(requestAnimationFrame(Ye),!j&&v-Y<Fe)return;Y=v,ge++,R.pulse(v,V.current&&V.shown.pulse),we();let de=UA(Number.isFinite(G)?G:1),$=G>=1&&V.from===gt&&V.to===We&&!(R.ambient&&R.folds);if(V.from&&V.to&&!$){let Ue=PA(V.from,V.to,de);R.adjust(Ue),y.set(Ue),R.after(Ue,v),gt=G>=1?V.from:null,We=G>=1?V.to:null}let W=`${V.focusTags}|${V.contextTags}`;(!$||st||W!==et)&&(st=y.focus(V.focusTags,i.reduced?1:R.approach(5),V.contextTags),et=W);let fe=y.sets?y.sets.update(i.reduced?1:R.approach(2.5)):!1;fe!==Te&&(Te=fe,document.body.toggleAttribute("data-set-moving",fe),fe||document.dispatchEvent(new CustomEvent("deck:set-landed")));let F=V.shot=Kf(V.fromShot,V.toShot,UA(Number.isFinite(te)?te:1));I.position.copy(F.pos),I.lookAt(F.target),I.rotateZ((F.roll||0)*ze),g.updateMatrixWorld(),qe=_e.frame(v,j?"move":"ambient",Fe),A.render(g,I,qe),u()&&a.render(g,I),d.render(g,I),V.labelsChanged&&(V.labelsChanged=!1,l.length=0,g.traverse(Ue=>Ue.isCSS3DObject&&l.push(Ue)),L=[...d.domElement.querySelectorAll(".label.is-on:not(.lead)")],z=L.filter(Ue=>Ue.classList.contains("label-band")));let ie=ip(z),ne=L.filter(Ue=>Ue.style.display!=="none").map(Ue=>[Ue,(Ue.firstElementChild||Ue).getBoundingClientRect()]),be=rp(ie),xe=ne.map(([Ue,it])=>{let Re=be.get(Ue)||0;return Re?{left:it.left+Re,top:it.top,width:it.width,height:it.height}:it});y.align(I);let{current:Ve,shown:He}=V;if(Ve){let Ue=U.place(Ve,I,N.rect(16,!1),N.compact?N.rect(16,!0):null);N.tighten(Ue)}let ot=cp(r.matches?He.leadAtPhone:He.leadAt),Ee=_.update(I,window.innerWidth,window.innerHeight,H(xe),X[He.leadSide]||0,Number(He.leadColumn)||0,i.reduced?1:R.approach(13),Number(He.leadDrop)||0,ot);Ae=st||Ee||fe}function ut(){let v=window.innerWidth,G=window.innerHeight,te=Math.max(1,Math.min(2,Math.sqrt(9e6/(v*G))));o.setPixelRatio(te),_e.setFull(te),o.setSize(v,G),A.setSize(),d.setSize(v,G),a.setSize(v,G),I.aspect=v/G,I.fov=I.aspect>=16/9?h:2*Math.atan(Math.tan(h*ze/2)*16/9/I.aspect)/ze,I.updateProjectionMatrix(),_.resize(),N.invalidate(),re(300)}window.addEventListener("resize",ut),ut(),o.domElement.addEventListener("webglcontextrestored",()=>re(500));function Z(){matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`).addEventListener("change",()=>{ut(),Z()},{once:!0})}Z(),document.fonts&&document.fonts.ready.then(()=>{y.relayout(),_.resize(),re(300)});let T=window.matchMedia("(pointer: coarse) and (orientation: portrait)"),Le=new Set,he;function Ge(v,G){let te=Le.size>0;G?Le.add(v):Le.delete(v);let j=document.documentElement;j.classList.toggle("reading-portrait",Le.has("portrait")),Le.size>0!==te&&(te?(j.classList.replace("no-js","js"),he===void 0?delete document.body.dataset.theme:document.body.dataset.theme=he,S.forEach(oe=>oe.card&&B.appendChild(oe.card)),re(300)):(S.forEach(oe=>{oe.card&&(oe.card.style.transform="",oe.el.appendChild(oe.card))}),he=document.body.dataset.theme,document.body.dataset.theme="light",j.classList.replace("js","no-js")))}window.addEventListener("beforeprint",()=>Ge("print",!0)),window.addEventListener("afterprint",()=>Ge("print",!1)),T.addEventListener("change",v=>Ge("portrait",v.matches));let{go:se,next:nt,previous:Se}=Q;Dp({next:nt,previous:Se,go:se,count:S.length}),N.bindSteps({next:nt,previous:Se}),window.deck={go:se,next:nt,previous:Se,stops:S,...n.debug,vocabulary:()=>{let v=new Set,G=new Set,te=new Set;return y.root.traverse(j=>{[].concat(j.userData.group||[],j.userData.noteGroup||[]).forEach(oe=>oe&&v.add(oe)),(j.userData.tags||[]).forEach(oe=>G.add(oe)),j.userData.key&&te.add(j.userData.key)}),{groups:[...v],tags:[...G],keys:[...te]}},holdPulse:(v=null)=>R.hold(v),drawn:()=>ge,quality:()=>_e.levels,inspect:()=>{o.info.autoReset=!1,o.info.reset(),A.render(g,I),o.info.autoReset=!0;let v=W=>W.name||(W.userData.tags||[]).join(",")||W.type,G=W=>{let fe=[];for(let F=W;F&&F!==y.root;F=F.parent)fe.unshift(v(F));return fe.join(" \u203A ")},te={meshes:0,visible:0,triangles:0,untagged:[],foreign:[],crowded:[]},j=new Set,oe=new Set,de=new Map,$=new Map;return y.root.traverse(W=>{if(!W.isMesh)return;te.meshes++;let fe=!0;for(let ie=W;ie;ie=ie.parent)ie.visible||(fe=!1);if(fe){te.visible++;let ie=G(W.parent).split(" \u203A ").slice(0,2).join(" \u203A ")||"root";$.set(ie,($.get(ie)||0)+1)}(W.userData.tags||[]).length||te.untagged.push(G(W)),W.material?.uniforms?.dim||te.foreign.push(G(W)),j.add(W.material),oe.add(W.geometry);let F=W.geometry;te.triangles+=(F.index?F.index.count:F.attributes.position?.count||0)/3,W.userData.baked||de.set(W.parent,(de.get(W.parent)||0)+1)}),de.forEach((W,fe)=>W>40&&te.crowded.push(`${G(fe)||"root"}: ${W} meshes`)),{...te,triangles:Math.round(te.triangles),materials:j.size,geometries:oe.size,calls:o.info.render.calls,rendered:o.info.render.triangles,memory:{...o.info.memory},programs:o.info.programs?.length??0,heaviest:[...$].sort((W,fe)=>fe[1]-W[1]).slice(0,4)}},frameStats:v=>(v!==void 0&&(tt.on=v,tt.ms=[]),tt.ms.slice()),drawCalls:()=>(o.info.autoReset=!1,o.info.reset(),A.render(g,I),o.info.autoReset=!0,o.info.render.calls)};let[Je,D]=WA(S.length);se(Je,!0,D),V.fromShot=V.toShot,re(300),Ge("portrait",T.matches)}var ji={mention:"\xA9 ZENIKA 2026 \xB7 Tous droits r\xE9serv\xE9s",gates:{G1:"Un objectif mesurable, les donn\xE9es pour le suivre, un seul responsable",G2:"Tests d'acceptation \xE9crits, interfaces convenues, cibles de qualit\xE9 fix\xE9es",G3:"Tous les contr\xF4les passent, failles ferm\xE9es, une personne nomm\xE9e signe",G4:"Chaque changement trac\xE9, indicateurs m\xE9tier en place, une astreinte nomm\xE9e",G5:"R\xE9sultats face \xE0 la promesse, co\xFBt complet connu, d\xE9cision de garder ou de retirer",G6:"D\xE9pendances cartographi\xE9es, utilisateurs pr\xE9venus, savoir pr\xE9serv\xE9"},shapes:{idea:"id\xE9e",shape:"cadrage",spec:"spec",code:"code",build:"build",review:"revue",deploy:"d\xE9ploiement",keep:"maintien",observe:"observation",analyse:"analyse",opportunity:"opportunit\xE9",retirement:"retrait"},roles:{spec:"Transforme l'id\xE9e en spec\u202F; pas de code tant qu'une question reste ouverte",context:"Garde ce que savent les agents sourc\xE9, dat\xE9 et r\xE9utilisable",orchestrator:"R\xE9partit le travail entre les agents et d\xE9cide o\xF9 les personnes relisent",guarantor:"Signe chaque gate en son nom, sur les preuves\u202F; jamais d\xE9l\xE9gu\xE9",evaluation:"V\xE9rifie que ce que produisent les agents reste bon dans la dur\xE9e",agentops:"Garde les agents et leurs outils enregistr\xE9s, \xE0 jour et en service",finops:"Relie la d\xE9pense en tokens \xE0 ce qu'elle produit, chaque budget avec son responsable",audit:"Sait dire qui a fait quoi, personne ou agent, sous quelle identit\xE9"},concerns:{feed:{name:"Alimenter les pipelines",question:"Comment donner aux agents le bon contexte\u202F?"},govern:{name:"Gouverner les agents",question:"Comment gouverner les agents et ce qu'ils savent\u202F?"},harness:{name:"Construire le harnais",question:"Quel harnais garde les agents sur la bonne voie\u202F?"},secure:{name:"S\xE9curiser le flux",question:"Comment s\xE9curiser le flux de bout en bout\u202F?"},identity:{name:"Identit\xE9 des agents",question:"Qui est chaque agent, et qui en r\xE9pond\u202F?"},tokens:{name:"\xC9conomie des tokens",question:"Combien co\xFBteront les tokens, et qui paie\u202F?"},measure:{name:"Mesurer les progr\xE8s",question:"Comment savoir si l'on progresse\u202F?"}},sections:{problem:"Le probl\xE8me",wheel:"La roue",nexus:"Le Nexus",layers:"Les couches",people:"Les \xE9quipes",measure:"Mesure",napkin:"La serviette"}};var kp=[{id:"discover",name:"Discover"},{id:"design",name:"Design"},{id:"develop",name:"Develop"},{id:"deploy",name:"Deploy"},{id:"deepen",name:"Deepen"},{id:"drop",name:"Drop",side:!0}],_i=kp.filter(n=>!n.side),Fi=[{id:"G1",name:"Ready to Spec",checks:"A measurable goal, the data to track it, one accountable owner"},{id:"G2",name:"Ready to Build",checks:"Acceptance tests written, interfaces agreed, quality targets set"},{id:"G3",name:"Ready to Release",checks:"All checks pass, security issues closed, a named person signs off"},{id:"G4",name:"Released and Observable",checks:"Every change traced, business metrics live, someone on call"},{id:"G5",name:"Opportunity or Retire",checks:"Results against the promise, full cost known, a keep-or-retire call"},{id:"G6",name:"Retirement Scoped",checks:"Dependencies mapped, users informed, knowledge preserved"}],jo=[{name:"idea",angle:0},{name:"shape",angle:54.7},{name:"spec",angle:89.3},{name:"code",angle:121},{name:"build",angle:144},{name:"review",angle:167},{name:"deploy",angle:198.7},{name:"keep",angle:233.3},{name:"observe",angle:265},{name:"analyse",angle:288},{name:"opportunity",angle:311},{name:"retirement",drop:!0}],Tr=[{id:"discover",name:"Discover",archetype:"Probes",purpose:"Finds what is worth building, and what already exists",layers:[{id:"L0",name:"Idea & Discovery Tooling",part:"Market probe",on:[1,1,0,0,1,0]},{id:"L12",name:"App Portfolio & Capability Discovery",part:"Portfolio probe",on:[1,1,0,0,0,1]}]},{id:"build",name:"Build",archetype:"Gear train",purpose:"Turns the spec into working code",layers:[{id:"L2",name:"SDD Tooling",part:"Cam",on:[0,1,1,0,0,0]},{id:"L1",name:"AI Coding Assistants",part:"Drive gear",on:[0,1,1,0,0,0]}]},{id:"contextualise",name:"Contextualise",archetype:"Manifold",purpose:"Gives every agent the same context and the tools it may call",layers:[{id:"L5",name:"Context Factory",part:"Intake manifold",on:[1,1,1,1,1,1]},{id:"L4",name:"Agent & MCP Registry",part:"Valve block",on:[1,1,1,1,1,0]},{id:"L6",name:"Multi-agent Orchestration",part:"Distributor",on:[0,0,1,1,1,0]}]},{id:"measure",name:"Measure",archetype:"Gauges",purpose:"Proves the output is good, and keeps proving it",layers:[{id:"L8",name:"CI/CD & Quality",part:"Test bench",on:[0,0,1,1,1,0]},{id:"L9",name:"Observability & DORA",part:"Dials",on:[0,0,0,1,1,1]}]},{id:"platform",name:"Platform",archetype:"Chassis",purpose:"Routes, meters and secures every model call, on ground you control",layers:[{id:"L3",name:"AI Gateway",part:"Throttle",on:[1,1,1,1,1,1]},{id:"L7",name:"Prompt Versioning & FinOps",part:"Fuel meter",on:[1,1,1,1,1,1]},{id:"L10",name:"Infrastructure & Sovereignty",part:"Engine block",on:[1,1,1,1,1,1]}]}],ea={id:"L11",name:"Identity & Non-Human Access",part:"Ignition key",checks:["L3","L4","L10"]},bc=[{id:"knowledge",name:"Knowledge",from:270},{id:"intent",name:"Intent",from:0,teamOnly:!0},{id:"contracts",name:"Contracts",from:90},{id:"operations",name:"Operations",from:180}],JA=[{id:"org",name:"Org",color:"#8e1542"},{id:"bu",name:"BU",color:"#bf1d67"},{id:"team",name:"Team",color:"#ee2238"}],XA=[{id:"spec",name:"Specification Engineer",parts:["register:intent","phase:design","layer:L2"],purpose:"Turns the Idea into a spec; no code while a question stays open"},{id:"context",name:"Context Engineer",parts:["layer:L5","register:knowledge","register:contracts"],purpose:"Keeps what agents know sourced, dated and reusable"},{id:"orchestrator",name:"Orchestrator",parts:["layer:L6","layer:L1"],purpose:"Splits the work between agents and decides where people review"},{id:"guarantor",name:"Decision Guarantor",parts:["gates"],purpose:"Signs each gate in their own name, on the evidence; never delegated"},{id:"evaluation",name:"Evaluation Engineer",parts:["layer:L8","layer:L9"],purpose:"Checks that what agents produce stays good over time"},{id:"agentops",name:"AgentOps",parts:["layer:L4","layer:L6"],purpose:"Keeps agents and their tools registered, current and in service"},{id:"finops",name:"AI FinOps",parts:["layer:L7","layer:L3"],purpose:"Ties token spend to what it delivers, each budget with an owner"},{id:"audit",name:"Trace & Audit",parts:["spine"],purpose:"Can tell who did what, person or agent, under which identity"}],KA=[{id:"feed",name:"Feeding the pipelines",question:"How do we feed agents the right context?"},{id:"govern",name:"Governing agents",question:"How do we govern agents and what they know?"},{id:"harness",name:"Building the harness",question:"What harness keeps agents on track?"},{id:"secure",name:"Securing the workflow",question:"How do we secure the workflow end to end?"},{id:"identity",name:"Agent identities",question:"Who is each agent, and who answers for it?"},{id:"tokens",name:"Tokenomics",question:"What will the tokens cost, and who pays?"},{id:"measure",name:"Measuring progress",question:"How do we know we are getting better?"}],ZA=[{id:"problem",name:"The problem"},{id:"wheel",name:"The wheel"},{id:"nexus",name:"The Nexus"},{id:"layers",name:"The layers"},{id:"people",name:"People"},{id:"measure",name:"Measure"},{id:"napkin",name:"The napkin"}],$A=xc()==="fr"?"fr":"en",jA={},cs=[{id:"zone:human",from:0,to:25},{id:"zone:assisted",from:26,to:50},{id:"zone:executed",from:51,to:79,soft:!0},{id:"zone:autonomous",from:80,to:100}],Zo={sections:ZA,concerns:KA,shapes:jo,gates:Fi,phases:kp,registers:bc,roles:XA,bands:Tr,spine:ea,leads:jA,zones:cs};function Op(){let n=(e,t)=>Object.fromEntries(Object.entries(e).map(([i,r])=>[i,t(r)]));return{gates:n(ji.gates,e=>({checks:e})),shapes:n(ji.shapes,e=>({label:e})),roles:n(ji.roles,e=>({purpose:e})),concerns:ji.concerns,sections:n(ji.sections,e=>({name:e}))}}function ls(n,e){if(Ni(n.sections,e.sections),Ni(n.concerns,e.concerns),Ni(n.shapes,e.shapes,"name"),Ni(n.gates,e.gates),Ni(n.phases,e.phases),Ni(n.registers,e.registers),Ni(n.roles,e.roles),Ni(n.zones,e.zones),e.bandOrder){let t=n.bands.map(i=>i.id);e.bandOrder.length!==t.length||!t.every(i=>e.bandOrder.includes(i))?console.error(`Edition bandOrder must list each band once (${t.join(", ")}): kept the bands' own order`):Ni(n.bands,e.bandOrder.map(i=>n.bands.find(r=>r.id===i)))}n.bands.forEach(t=>{Object.assign(t,e.bands?.[t.id]),t.layers.forEach(i=>Object.assign(i,e.layers?.[i.id]))}),Object.assign(n.spine,e.layers?.[n.spine.id]),Object.assign(n.leads,e.leads)}var $o=Cc();$A==="fr"&&Ko(ls,Zo,Op(),"French");$o&&Ko(ls,Zo,$o);var eh=$o?.mention??($A==="fr"?ji.mention:"\xA9 ZENIKA 2026 \xB7 All Rights Reserved"),_c=null;function Gp(n){_c=n,!(typeof document>"u")&&(Ko(ls,Zo,$A==="fr"?n.fr:n.en,"deck"),$o&&Ko(ls,Zo,$o))}function Hp(n,e){let t=Pp(Zo);return n==="fr"&&ls(t,Op()),_c&&ls(t,n==="fr"?_c.fr:_c.en),e&&ls(t,e),t}var nx={sections:[{id:"programme",name:"The programme"},{id:"measure",name:"Measure"},{id:"pdlc",name:"PDLC"},{id:"platform",name:"Platform"},{id:"people",name:"People"},{id:"next",name:"Next steps"}],concerns:[{id:"stance",name:"A clear AI stance",question:"Everyone knows which tools are allowed, for what, and why"},{id:"data",name:"Healthy data",question:"Internal data is accurate, complete and kept up to date"},{id:"reach",name:"Data AI can reach",question:"The tools read the team's own code, docs and decisions"},{id:"versions",name:"Strong version control",question:"Every change is versioned, reviewed and easy to roll back"},{id:"batches",name:"Small batches",question:"Small changes ship often and fail small"},{id:"users",name:"The user at the centre",question:"Teams aim AI at what users need, not at output"},{id:"platform",name:"A quality platform",question:"One shared internal platform carries the gains from team to team"}],shapes:[{name:"business-intent",label:"Business Intent Spec",angle:36},{name:"solution-design",label:"Solution Design Spec",angle:108},{name:"code-test",label:"Code + Test Specs",angle:180},{name:"runtime",label:"Runtime Specs",angle:252},{name:"opportunity",label:"Opportunity Spec",angle:324},{name:"retirement",label:"Retirement Spec",drop:!0}],zones:[{id:"zone:human",from:0,to:25},{id:"zone:assisted",from:26,to:50},{id:"zone:executed",from:51,to:79,soft:!0},{id:"zone:autonomous",from:80,to:100}],leads:{"stage:1":["Phase 1 \xB7 Assessment","about two months"],"stage:2":["Phase 2 \xB7 Pilot","about two quarters"],"stage:3":["Phase 3 \xB7 Scale","the year after"],"energy-line":["The Spec","runs from the engine to the nose"],moon:["The target","an AI-native PDLC for every team"],"pillar:pdlc":["PDLC","the engine"],"pillar:platform":["Platform","the layers under the wheel"],"pillar:measure":["Measure","the cockpit"],"pillar:people":["People","the crew's hatch"],"part:line":["1.1 \xB7 The Spec","the energy line"],"part:bay":["1.2 \xB7 The engine"],"part:hatch":["2.1 \xB7 The crew's hatch"],"part:cabin":["2.2 \xB7 The cabin"],"part:bays":["3.1 \xB7 The engine bays"],"part:conduit":["3.2 \xB7 The tool bays"],"part:cockpit":["4.1 \xB7 The cockpit"],"part:dials":["4.2 \xB7 The dials"],"inst:throughput":["Throughput"],"inst:stability":["Stability"],"inst:cost":["Quality"],"inst:productivity":["Value"],"inst:experience":["Transformation"],seats:["Pilot seats"],columns:["Control columns"],specialisation:["Specialisation by profile"],"deep-dives":["Deep-dive sessions"],hackathon:["A hackathon to practise"],"self-paced":["Self-paced learning"],"screen:site":["The programme site"],"screen:list":["Seven capabilities"],"screen:dials":["The dials"],"screen:flight":["The flight"],capabilities:["Capabilities","what people do on the Spec"],"bay:manual":["Picked by hand","in the in-house chat assistant or another tool"],"bay:selector":["Best model","proposed from the context"],"bay:indicator":["Performance indicator"],"bay:context":["Fed back into the context"],"bay:bench":["Quarterly benchmark","every model against your own evaluation set"],"ring:score":["The score","the task"],"ring:rule":["Blocking rule","the capability"],"ring:ceiling":["Foundation ceiling","the platform"],"zone:human":["Human \xB7 \u2264 25"],"zone:assisted":["AI-assisted \xB7 26\u201350"],"zone:executed":["AI-executed \xB7 51\u201379"],"zone:autonomous":["AI-autonomous \xB7 \u2265 80"],ceiling:["The ceiling","the most restrictive limit wins"],needle:["The delegation level"]}},ix={sections:[{id:"programme",name:"Le programme"},{id:"measure",name:"Mesure"},{id:"pdlc",name:"PDLC"},{id:"platform",name:"Platform"},{id:"people",name:"\xC9quipes"},{id:"next",name:"Prochaines \xE9tapes"}],concerns:[{id:"stance",name:"Une position claire sur l'IA",question:"Chacun sait quels outils sont permis, pour quoi faire et pourquoi"},{id:"data",name:"Des donn\xE9es saines",question:"Les donn\xE9es internes sont justes, compl\xE8tes et \xE0 jour"},{id:"reach",name:"Des donn\xE9es accessibles \xE0 l'IA",question:"Les outils lisent le code, les docs et les d\xE9cisions de l'\xE9quipe"},{id:"versions",name:"Une gestion de versions solide",question:"Chaque changement est versionn\xE9, relu et facile \xE0 annuler"},{id:"batches",name:"Des petits lots",question:"Des changements petits, livr\xE9s souvent, qui \xE9chouent petit"},{id:"users",name:"L'utilisateur au centre",question:"Les \xE9quipes mettent l'IA au service des utilisateurs, pas du volume produit"},{id:"platform",name:"Une plateforme de qualit\xE9",question:"Une plateforme interne commune porte les gains d'une \xE9quipe \xE0 l'autre"}],shapes:[{name:"business-intent",label:"Business Intent Spec",angle:36},{name:"solution-design",label:"Solution Design Spec",angle:108},{name:"code-test",label:"Code + Test Specs",angle:180},{name:"runtime",label:"Runtime Specs",angle:252},{name:"opportunity",label:"Opportunity Spec",angle:324},{name:"retirement",label:"Retirement Spec",drop:!0}],zones:[{id:"zone:human",from:0,to:25},{id:"zone:assisted",from:26,to:50},{id:"zone:executed",from:51,to:79,soft:!0},{id:"zone:autonomous",from:80,to:100}],leads:{"stage:1":["Phase 1 \xB7 Diagnostic","deux mois environ"],"stage:2":["Phase 2 \xB7 Pilote","deux trimestres environ"],"stage:3":["Phase 3 \xB7 Passage \xE0 l'\xE9chelle","l'ann\xE9e suivante"],"energy-line":["La Spec","court du moteur jusqu'au nez"],moon:["La cible","un PDLC natif IA pour chaque \xE9quipe"],"pillar:pdlc":["PDLC","le moteur"],"pillar:platform":["Platform","les couches sous la roue"],"pillar:measure":["Mesure","le cockpit"],"pillar:people":["\xC9quipes","la trappe de l'\xE9quipage"],"part:line":["1.1 \xB7 La Spec","la ligne d'\xE9nergie"],"part:bay":["1.2 \xB7 Le moteur"],"part:hatch":["2.1 \xB7 La trappe de l'\xE9quipage"],"part:cabin":["2.2 \xB7 La cabine"],"part:bays":["3.1 \xB7 Les baies moteur"],"part:conduit":["3.2 \xB7 Les baies d'outils"],"part:cockpit":["4.1 \xB7 Le cockpit"],"part:dials":["4.2 \xB7 Les cadrans"],"inst:throughput":["Throughput"],"inst:stability":["Stability"],"inst:cost":["Quality"],"inst:productivity":["Value"],"inst:experience":["Transformation"],seats:["Si\xE8ges pilotes"],columns:["Manches"],specialisation:["Sp\xE9cialisation par profil"],"deep-dives":["Sessions d'approfondissement"],hackathon:["Un hackathon pour pratiquer"],"self-paced":["Apprentissage en autonomie"],"screen:site":["Le site du programme"],"screen:list":["Sept capacit\xE9s"],"screen:dials":["Les cadrans"],"screen:flight":["Le vol"],capabilities:["Capabilities","ce que les gens font sur la Spec"],"bay:manual":["Choisi \xE0 la main","dans l'assistant de chat interne ou un autre outil"],"bay:selector":["Meilleur mod\xE8le","propos\xE9 \xE0 partir du contexte"],"bay:indicator":["Indicateur de performance"],"bay:context":["R\xE9inject\xE9 dans le contexte"],"bay:bench":["Benchmark trimestriel","chaque mod\xE8le face \xE0 votre propre jeu d'\xE9valuation"],"ring:score":["Le score","la t\xE2che"],"ring:rule":["R\xE8gle bloquante","la capability"],"ring:ceiling":["Plafond du socle","la plateforme"],"zone:human":["Human \xB7 \u2264 25"],"zone:assisted":["AI-assisted \xB7 26\u201350"],"zone:executed":["AI-executed \xB7 51\u201379"],"zone:autonomous":["AI-autonomous \xB7 \u2265 80"],ceiling:["Le plafond","la limite la plus stricte l'emporte"],needle:["Le niveau de d\xE9l\xE9gation"]}};Gp({en:nx,fr:ix});var Xt={rIn:1.45,rOut:4,depth:.32,sweep:40,gap:.14},Rr=72,Rt={from:296,to:348,rIn:4.25,rOut:5.35},er={radii:[1.24,.86,.5],core:.12,sweep:34,gap:.07},cn={rIn:1.36,rOut:3.6,h:.18,gap:.06,splitGap:.55,tooth:.07},Dr={top:-Xt.depth-.12,bandGap:.12,explodedGap:2.2,wheelGap:2.2},on={angle:180,r:3.05,radius:.06};function yn(n){return n*Rr}function Ys(n){return n*Rr+Rr/2}function Vc(n=0){return ue((Rt.rIn+Rt.rOut)/2,(Rt.from+Rt.to)/2,n)}function vc(n,e){return new pe(n*Math.sin(e*ze),-n*Math.cos(e*ze))}function th(n,e,t,i,r){return n+r*Math.pow(1-(e-t)/(i-t),1.7)}function Js(n,e,t,i,r,s){let o=(f,E)=>th(f,E,n,e,r),a=f=>s/2/f/ze,l=[];for(let f=0;f<=32;f++){let E=n+(e-n)*f/32;l.push(vc(E,o(t,E)+a(E)))}let u=t+a(e),d=i-a(e);for(let f=1;f<48;f++)l.push(vc(e,u+(d-u)*f/48));for(let f=32;f>=0;f--){let E=n+(e-n)*f/32;l.push(vc(E,o(i,E)-a(E)))}let g=o(i,n)-a(n),A=o(t,n)+a(n);for(let f=1;f<16;f++)l.push(vc(n,g-(g-A)*f/16));return new Gn(l)}function qp(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new pn;l.morphTargetsRelative=a;let c=0;for(let u=0;u<n.length;++u){let d=n[u],g=0,A=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(d.attributes[f]),g++}if(g!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[f].length!==n[0].morphAttributes[f].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+f+'" morph attribute.'),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f]),A++}if(A!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let f;if(t)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,u),c+=f}}if(t){let u=0,d=[];for(let g=0;g<n.length;++g){let A=n[g].index;for(let f=0;f<A.count;++f)d.push(A.getX(f)+u);u+=n[g].attributes.position.count}l.setIndex(d)}for(let u in s){let d=zp(s[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(let u in o){let d=o[u][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let g=0;g<d;++g){let A=[];for(let E=0;E<o[u].length;++E)A.push(o[u][E][g]);let f=zp(A);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(f)}}}return l}function zp(n){let e,t,i,r=-1,s=0;for(let c=0;c<n.length;++c){let u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),a=new oi(o,t,i),l=0;for(let c=0;c<n.length;++c){let u=n[c];if(u.isInterleavedBufferAttribute){let d=l/t;for(let g=0,A=u.count;g<A;g++)for(let f=0;f<t;f++){let E=u.getComponent(g,f);a.setComponent(g+d,f,E)}}else o.set(u.array,l);l+=u.count*t}return r!==void 0&&(a.gpuType=r),a}var ae="#ffffff",_t="#1e1e1e",Gt=(n,e,t,i)=>(n.position.set(e,t,i),n),Ce=(n,e,t,i,r=ae)=>le(new bn(n,e,t),r,i),pt=(n,e,t,i=ae,r=24)=>le(new Et(n,n,e,r),i,t);function Wp(n,e,t){let i=new Gn,r=-n/2,s=-e/2;return i.moveTo(r+t,s),i.lineTo(r+n-t,s),i.quadraticCurveTo(r+n,s,r+n,s+t),i.lineTo(r+n,s+e-t),i.quadraticCurveTo(r+n,s+e,r+n-t,s+e),i.lineTo(r+t,s+e),i.quadraticCurveTo(r,s+e,r,s+e-t),i.lineTo(r,s+t),i.quadraticCurveTo(r,s,r+t,s),i}function ht(n,e,t,i,r,{color:s=ae,border:o=0}={}){let a=Wp(n,e,i);o>0&&a.holes.push(Wp(n-2*o,e-2*o,Math.max(.02,i-o)));let l=new es(a,{depth:t,bevelEnabled:!1,curveSegments:6});return le(l,s,r)}function bi(n,e,t,i=.08){let r=new ce;for(let s=0;s<n;s++){let o=le(new Et(i,i,.06,10),_t,t);o.rotation.x=Math.PI/2,o.position.set(n===1?0:-e/2+e*s/(n-1),0,.03),r.add(o)}return r}function li(n,e,t,i=ae){let r=new Xi(n,!1,"catmullrom",.2);return le(new vr(r,Math.max(8,n.length*10),e,8),i,t)}function tr(n,e,t,i,r=32){let s=(a,l)=>new pe(a*Math.sin(l*ze),-a*Math.cos(l*ze)),o=[];for(let a=0;a<=r;a++)o.push(s(e,t+(i-t)*a/r));for(let a=r;a>=0;a--)o.push(s(n,t+(i-t)*a/r));return new Gn(o)}function Yp(n,e=!0){let t=new ce;t.add(ht(.6,.6,.08,.08,n));let i=ht(.6,.6,.04,.08,n,{border:.06});i.position.z=.08;let r=le(new Et(.15,.15,.12,16),ae,n);r.rotation.x=Math.PI/2,r.position.z=.14;let s=new ce,o=le(new Et(.035,.035,.36,8),ae,n);o.position.y=.18;let a=le(new vn(.07,10,8),ae,n);return a.position.y=.38,s.add(o,a),s.position.z=.2,s.rotation.x=e?.5:Math.PI-.5,t.add(i,r,s),t}function Xs(n,e,t,i=[]){let r=new ce,s=.32;r.add(ht(n*s+.16,e*s+.16,.06,.06,t));for(let o=0;o<n;o++)for(let a=0;a<e;a++){let l=i.includes(a*n+o),c=Ce(.22,.22,.08,l?[...t,"energy"]:t);c.position.set((o-(n-1)/2)*s,((e-1)/2-a)*s,.1),r.add(c)}return r}function Lr(n,e,t,{traces:i=3,lit:r=!0}={}){let s=new ce;s.add(ht(n,e,.1,.08,t));let o=ht(n-.16,e-.16,.04,.05,[...t,"glass"]);o.position.z=.1,s.add(o);for(let a=0;a<i;a++){let l=(n-.4)*(.45+.5*(a*37%10/10)),c=Ce(l,.035,.02,r&&a===0?[...t,"energy"]:t);c.position.set(-(n-.4)/2+l/2,e/2-.3-a*((e-.5)/Math.max(1,i)),.16),s.add(c)}return s}function us(n,{byTags:e=!1,local:t=!1}={}){n.updateMatrixWorld(!0);let i=n.matrixWorld.clone().invert(),r=new Map,s=[];n.traverse(l=>{if(!l.isMesh)return;let c=`${l.material.uniforms.role.value}|${l.material.side}${e?`|${(l.userData.tags||[]).join(",")}`:""}`;r.has(c)||r.set(c,{material:l.material,tags:l.userData.tags,geos:[]});let u=l.geometry.index?l.geometry.toNonIndexed():l.geometry.clone();Object.keys(u.attributes).forEach(d=>d!=="position"&&d!=="normal"&&u.deleteAttribute(d)),u.clearGroups(),r.get(c).geos.push(u.applyMatrix4(t?i.clone().multiply(l.matrixWorld):l.matrixWorld)),l.children.filter(d=>d.isCSS2DObject||d.isCSS3DObject||d.userData.leader).forEach(d=>s.push([c,d])),l.geometry.dispose(),r.get(c).material!==l.material&&l.material.dispose()});let o=new ce;o.userData=n.userData;let a=new Map;return r.forEach(({material:l,tags:c,geos:u},d)=>{let g=new Ln(qp(u),l);g.userData.tags=c,g.userData.role=l.uniforms.role.value,g.userData.baked=!0,o.add(g),a.set(d,g),u.forEach(A=>A.dispose())}),s.forEach(([l,c])=>{(t?i.clone().multiply(c.matrixWorld):c.matrixWorld.clone()).decompose(c.position,c.quaternion,c.scale),a.get(l).add(c)}),o.find=l=>o.children.find(c=>(c.userData.tags||[]).includes(l)&&c.userData.role!==Qi.ink),o}function Wn(n,{keep:e=[]}={}){n.updateMatrixWorld(!0);let t=n.matrixWorld.clone().invert(),i=(a,l)=>(t.clone().multiply(a.matrixWorld).decompose(l.position,l.quaternion,l.scale),l),r=e.map(a=>a.parent===n?a:i(a.parent,new ln).add(a));r.forEach(a=>a.removeFromParent());let s=[];n.traverse(a=>{if(a===n||!a.name)return;let l=i(a,new ln);l.name=a.name,s.push(l)});let o=us(n,{byTags:!0,local:!0});return n.clear(),n.add(...o.children,...s,...r),n.find=a=>n.children.find(l=>l.userData.baked&&(l.userData.tags||[]).includes(a)&&l.userData.role!==Qi.ink),n}var sB=new P;var oB=[Math.PI/2,Math.PI];var aB=new P(1,0,0);var Mc=(n,e,t=0)=>new P(n*Math.sin(e*ze),n*Math.cos(e*ze),t);function Jp(n,e,t,i,r,s){let o=le(new Lo(n,e,48,1,(90-i)*ze,(i-t)*ze),ae,r);return o.position.z=s,o}function nr(n,e,{value:t=.6,range:i=null,centre:r=!1,ticks:s=10,minor:o=4,sweep:a=270,sub:l=null}={}){let c=new ce,u=h=>r?a*(h-.5):-a/2+a*h,d=pt(n,.1,[...e,"face"],ae,64);d.rotation.x=Math.PI/2,d.position.z=.05;let g=le(new Nt(n*1.04,n*.06,10,72),ae,[...e,"energy","bezel"]);g.position.z=.12,c.add(d,g);for(let h=0;h<=s;h++){let I=u(h/s),C=Ce(n*.035,n*.16,.03,e,_t);if(C.position.copy(Mc(n*.84,I,.12)),C.rotation.z=-I*ze,c.add(C),h===s)break;for(let x=1;x<=o;x++){let b=u((h+x/(o+1))/s),m=Ce(n*.016,n*.08,.03,e,_t);m.position.copy(Mc(n*.88,b,.12)),m.rotation.z=-b*ze,c.add(m)}}if(c.userData.numbers=Array.from({length:s+1},(h,I)=>({i:I,at:Mc(n*.64,u(I/s),.12)})),i&&c.add(Jp(n*.93,n*.99,u(i[0]),u(i[1]),[...e,"energy","range"],.125)),r){c.add(Jp(n*.93,n*.99,Math.min(0,u(t)),Math.max(0,u(t)),[...e,"energy","range"],.125));let h=Ce(n*.07,n*.32,.05,[...e,"baseline"],_t);h.position.copy(Mc(n*.74,0,.14)),c.add(h)}if(l){let h=nr(n*l.r,[...e,"sub",...l.name?[l.name]:[]],{value:l.value,ticks:6,minor:1,sweep:300});h.position.set(n*l.x,n*l.y,.06),h.name=l.name||"sub",c.add(h)}let A=new ce;A.name="needle";let f=Ce(n*.05,n*.82,.03,[...e,"energy","needle"]);f.position.set(0,n*.36,.22);let E=Ce(n*.1,n*.26,.03,[...e,"energy","needle"]);E.position.set(0,-n*.12,.22);let p=pt(n*.1,.12,e,_t);return p.rotation.x=Math.PI/2,p.position.z=.24,A.add(f,E,p),A.rotation.z=-u(t)*ze,c.add(A),c}var ih=40,Xp=.2,nh=.035;function Kp(n,e,t,i,r,{group:s="engraved",font:o=null}={}){let a=[...n.toUpperCase()].map(c=>{let u=document.createElement("div");u.className="label label-engraved",u.textContent=c;let d=new pc(u);return d.userData.group=s,d.scale.setScalar(Xp/ih),r.add(d),d}),l={text:n.toUpperCase(),r:e,aMid:t,y:i,letters:a,font:o};return rh(l),l}var Sc=null;function rh({text:n,r:e,aMid:t,y:i,letters:r,font:s}){Sc=Sc||document.createElement("canvas").getContext("2d"),Sc.font=`800 ${ih}px ${s||getComputedStyle(document.body).fontFamily}`;let o=[...n].map(c=>Sc.measureText(c).width*Xp/ih+nh),l=(o.reduce((c,u)=>c+u,0)-nh)/2;r.forEach((c,u)=>{let d=t+(l-o[u]/2+nh/2)/e/ze;c.position.copy(ue(e,d,i)),c.rotation.y=Math.PI-d*ze,l-=o[u]})}var Zp=(n,e,t,i,r)=>Kp(n,e,t,i,r,{group:"phases-engraved",font:"Nunito, sans-serif"}),Ks=2.85,sh=3.3,wc=(n,e)=>th(n,e,Xt.rIn,Xt.rOut,Xt.sweep);function $p(){let n=new ce;n.name="wheel";let e=[];n.userData.relayout=()=>e.forEach(rh),_i.forEach((g,A)=>{let f=yn(A)-Rr/2,E=le(nn(Js(Xt.rIn,Xt.rOut,f,f+Rr,Xt.sweep,Xt.gap),Xt.depth),"#ffffff",["wheel",`phase:${g.id}`]);n.add(E);let p=as(g.name,"phases","label-phase"),h=wc(yn(A),sh);p.position.copy(ue(sh,h,.02)),p.userData.arc={r:sh,a:h,y:.02},n.add(p),e.push(Zp(g.name,Xt.rOut+.004,yn(A),-Xt.depth/2,n))}),_i.forEach((g,A)=>{let f=Fi[A],E=wc(yn(A)+Rr/2,Ks),p=le(new Et(.09,.09,.14,24),"#1e1e1e",["wheel","gates",`gate:${f.id}`]);p.position.copy(ue(Ks,E,.07)),n.add(p);let h=zn(`${f.id} \xB7 ${f.name}`,"gate-names","label-gate-name",f.checks,"gate-notes");h.userData.key=f.id,h.position.copy(ue(Ks,E,.14)),n.add(h)});let t=new ce;t.name="drop",t.add(le(nn(Js(Rt.rIn,Rt.rOut,Rt.from,Rt.to,16,0),Xt.depth*.8),"#ffffff",["wheel","phase:drop"]));let i=yn(4)+Rr/2,r=le(nn(Js(Xt.rOut-.35,Rt.rIn+.35,i-4,i+4,0,0),.08,.015),"#1e1e1e",["wheel","gates","gate:G5","latch"]);r.position.y=.1,t.add(r),[Xt.rOut-.2,Rt.rIn+.2].forEach(g=>{let A=le(new Et(.06,.06,.2,20),"#ffffff",["wheel","gates","gate:G5"]);A.position.copy(ue(g,i,.08)),t.add(A)});let s=le(new Et(.09,.09,.14,24),"#1e1e1e",["wheel","gates","gate:G6"]);s.position.copy(ue((Rt.rIn+Rt.rOut)/2,Rt.to-4,.07)),t.add(s);let o=(Rt.rIn+Rt.rOut)/2,a=335,l=as("Drop","phases","label-phase");l.position.copy(ue(o,a,.02)),l.userData.arc={r:o,a,y:.02},t.add(l),e.push(Zp("Drop",Rt.rOut+.004,(Rt.from+Rt.to)/2,-Xt.depth*.4,t));let c=zn(`${Fi[5].id} \xB7 ${Fi[5].name}`,"gate-names","label-gate-name",Fi[5].checks,"gate-notes");c.userData.key=Fi[5].id,c.position.copy(s.position).setY(.14),t.add(c),n.add(t);let u=le(new Nt(Ks,.022,8,200),"#ee2238",["wheel","idea"]);u.rotation.x=Math.PI/2,n.add(u),jo.forEach(g=>{let A=zn(g.label||g.name,"shapes","label-shape"),f=le(new Et(.035,.035,.08,12),"#1e1e1e",["wheel","shapes"]);if(g.drop){f.position.copy(ue(Rt.rOut-.2,Rt.to-20,.04)),A.position.copy(f.position).setY(.08),t.add(f,A);return}f.position.copy(ue(Xt.rOut-.22,wc(g.angle,Xt.rOut-.22),.04)),A.position.copy(f.position).setY(.08),n.add(f,A)});let d=le(new vn(.16,32,16),"#ee2238",["wheel","idea"]);return d.name="idea",d.position.copy(oh(0)),n.add(d),n}function oh(n){return ue(Ks,wc(n,Ks),0)}var ah=yn(2);function Qr(n){let e=[];return n.forEach((t,i)=>{t&&e.push(i<_i.length?yn(i):(Rt.from+Rt.to)/2)}),e}function ir(n,e,t,i){let r=new Gn;r.absarc(0,0,e,0,Math.PI*2,!1);let s=new yi;return s.absarc(0,0,n,0,Math.PI*2,!0),r.holes.push(s),nn(r,t,i)}function jp(n,e,t,i=720){let r=new Gn;for(let o=0;o<=i;o++){let a=360*o/i,l=t(a),c=new pe(l*Math.sin(a*ze),-l*Math.cos(a*ze));o===0?r.moveTo(c.x,c.y):r.lineTo(c.x,c.y)}let s=new yi;return s.absarc(0,0,n,0,Math.PI*2,!0),r.holes.push(s),r}function Yn(n,e,t,i){return n.position.copy(ue(e,t,i)),n.rotation.y=-t*ze,n}function eg(n,e,t,i,r,s,o){let a=le(new bn(r,s,e-n),ae,o);return Yn(a,(n+e)/2,t,i)}var rx={L0(n,e,t){return t.add(le(ir(cn.rIn,1.95,.14),ae,e)),Qr(n.on).forEach(i=>{t.add(eg(1.9,4.45,i,-.07,.09,.07,e));let r=le(new Et(.24,.1,.16,32),ae,e);t.add(Yn(r,4.55,i,-.02));let s=le(new vn(.05,16,8),_t,e);t.add(Yn(s,4.55,i,.1))}),.14},L12(n,e,t){return t.add(le(ir(cn.rIn,1.95,.14),ae,e)),Qr(n.on).forEach(i=>{t.add(eg(1.9,4,i+9,-.07,.07,.06,e));let r=le(new bn(.3,.18,.3),ae,e);t.add(Yn(r,4.1,i+9,-.03))}),.14},L2(n,e,t){let i=Qr(n.on),r=s=>{let o=2.7;return i.forEach(a=>{let l=Math.abs((s-a+540)%360-180);o+=.75*Math.pow(Math.max(0,Math.cos(l/40*(Math.PI/2))),2)}),o};return t.add(le(nn(jp(cn.rIn,.18,r),.18),ae,e)),.18},L1(n,e,t){let r=o=>3.42+(Math.sin(o*120/360*Math.PI*2)>0?cn.tooth:0),s=jp(cn.rIn,.2,r,960);for(let o=0;o<6;o++){let a=(o*60+30)*ze,l=new yi;l.absarc(2.45*Math.sin(a),-2.45*Math.cos(a),.42,0,Math.PI*2,!0),s.holes.push(l)}return t.add(le(nn(s,.2),ae,e)),Qr(n.on).forEach(o=>{let a=le(new Et(.2,.2,.12,32),ae,e);t.add(Yn(a,3,o,.06))}),.2},L5(n,e,t){return t.add(le(ir(cn.rIn,1.8,.26),ae,e)),Qr(n.on).forEach(i=>{let r=le(new Et(.1,.1,1.6,24),ae,e);r.rotation.x=Math.PI/2;let s=Yn(new ce,2.6,i,-.13);s.add(r),t.add(s);let o=le(new Et(.2,.2,.08,32),ae,e);o.rotation.x=Math.PI/2;let a=Yn(new ce,3.42,i,-.13);a.add(o),t.add(a)}),t.userData.anchor=ue(2.9,ah,-.03),.26},L4(n,e,t){return t.add(le(ir(cn.rIn,3.1,.1),ae,e)),Qr(n.on).forEach(i=>{let r=le(new bn(.42,.22,.34),ae,e);t.add(Yn(r,2.6,i,.11));let s=le(new Et(.05,.05,.16,16),_t,e);t.add(Yn(s,2.6,i,.3))}),t.userData.anchor=ue(2.75,ah,.22),.1},L6(n,e,t){t.add(le(ir(cn.rIn,2.5,.2),ae,e));let i=Qr(n.on);_i.forEach((s,o)=>{let a=yn(o),l=i.includes(a),c=le(new Et(.08,.08,l?.34:.14,20),ae,e);t.add(Yn(c,2.25,a,l?.17:.07))});let r=le(new bn(.12,.06,.8),_t,e);return t.add(Yn(r,1.85,i[0]??0,.03)),t.userData.anchor=ue(2.5,ah-24,-.1),.2},L8(n,e,t){let i=new Gn;i.absarc(0,0,3.45,0,Math.PI*2,!1);let r=new yi;r.absarc(0,0,cn.rIn,0,Math.PI*2,!0),i.holes.push(r);for(let s=0;s<60;s++){let o=s*6*ze,a=1.6*ze,l=new yi,c=(d,g)=>new pe(d*Math.sin(g),-d*Math.cos(g)),u=[c(2.3,o-a),c(3.15,o-a),c(3.15,o+a),c(2.3,o+a)];l.moveTo(u[0].x,u[0].y),[u[3],u[2],u[1],u[0]].forEach(d=>l.lineTo(d.x,d.y)),i.holes.push(l)}return t.add(le(nn(i,.12),ae,e)),.12},L9(n,e,t){return t.add(le(ir(cn.rIn,3.2,.12),ae,e)),Qr(n.on).forEach(i=>{let r=new ce,s=le(new Et(.42,.42,.14,40),ae,e);s.rotation.x=Math.PI/2;let o=le(new bn(.04,.3,.03),_t,e);o.position.set(.08,.06,.09),o.rotation.z=-.7,r.add(s,o),r.position.y=.42;let a=Yn(new ce,3.3,i,0);a.add(r),t.add(a)}),.12},L3(n,e,t){t.add(le(ir(cn.rIn,3,.16),ae,e));let i=new ce,r=le(new Et(.4,.4,.9,40,1,!0),ae,e);r.material.side=sn,r.rotation.z=Math.PI/2;let s=le(new Et(.36,.36,.03,40),_t,e);s.rotation.z=Math.PI/2+.6;let o=le(new bn(.06,.5,.06),ae,e);o.position.set(.5,.25,0),i.add(r,s,o),i.position.y=.32;let a=Yn(new ce,3.2,90,0);return a.add(i),t.add(a),.16},L7(n,e,t){t.add(le(ir(cn.rIn,3.25,.14),ae,e));let i=new ce,r=le(new Et(.55,.55,.16,48),ae,e);r.rotation.x=Math.PI/2;let s=le(new bn(.05,.42,.03),"#ee2238",e);s.position.set(.1,.1,.1),s.rotation.z=.9,i.add(r,s),i.position.y=.2;let o=Yn(new ce,3.45,200,-.2);return o.add(i),t.add(o),.14},L10(n,e,t){t.add(le(ir(cn.rIn,3.5,.5,.04),ae,e));for(let i=0;i<64;i++){let r=le(new bn(.035,.42,.32),ae,e);t.add(Yn(r,3.62,i*(360/64),-.25))}return .5}};function tg(n,e){let t=new ce,i=rx[n.id](n,e,t);return t.userData.h=i,us(t)}function ng(n){let e=new ce,t=le(new Nt(.2,.06,16,40),ae,n);t.position.y=-.35;let i=le(new bn(.1,.4,.05),ae,n);return i.position.y=-.05,e.add(t,i),e}function ig(){let n=new ce;n.name="bands";let e=[];Tr.forEach((l,c)=>{let u=new ce;u.name=`band:${l.id}`;let d=[];l.layers.forEach((A,f)=>{let E=tg(A,["bands",`band:${l.id}`,`layer:${A.id}`]);E.name=`layer:${A.id}`;let p=zn(`${A.id} ${A.name}`,`layers:${l.id}`,"label-layer");p.position.copy(E.userData.anchor||ue(1.62,120,0)),E.add(p);let h=zn(`${A.id} ${A.name}`,"layers-right","label-layer");if(h.position.copy(ue(1.7,110,0)),h.userData.band=c,f===0){let I=document.createElement("span");I.className="lead-kicker",I.textContent=l.name,h.userData.leader.querySelector(".lead-box").prepend(I)}E.add(h),u.add(E),d.push({id:A.id,object:E,h:E.userData.h})});let g=as(l.name,"bands","label-band");g.userData.band=l.id,u.add(g),n.add(u),e.push({id:l.id,object:u,rings:d,name:g})});let t=new ce;t.name="spine";let i=["spine","layer:L11"],r=le(new Et(on.radius,on.radius,1,16),"#1e1e1e",i);t.add(r);let s=ea.checks.map(l=>{let c=le(new Et(.13,.13,.22,32),"#ffffff",i);return c.userData.layer=l,t.add(c),c}),o=ng(i);t.add(o);let a=zn(`${ea.id} ${ea.name}`,"spine","label-spine");return a.userData.track=[new P,new P],t.add(a),n.add(t),{group:n,bands:e,spine:{group:t,rod:r,collars:s,key:o,name:a}}}function rg(n,e,t){let i=Dr.top-Dr.wheelGap*e,r=Dr.bandGap+(Dr.explodedGap-Dr.bandGap)*e,s={},o={};n.bands.forEach(A=>{let f=t[A.id]||0,E=cn.gap+(cn.splitGap-cn.gap)*f,p=i;A.rings.forEach((h,I)=>{h.object.position.y=i,s[h.id]=i-h.h/2,i-=h.h+(I<A.rings.length-1?E:0)}),o[A.id]=(p+i)/2,A.name.position.copy(ue(cn.rOut+2,270,o[A.id])),A.name.center.set(1,.5),i-=r});let a=i+r,{rod:l,collars:c,key:u,name:d}=n.spine,g=Dr.top-Dr.wheelGap*e+.15;return l.scale.y=g-a+.15,l.position.copy(ue(on.r,on.angle,(g+a-.15)/2)),c.forEach(A=>A.position.copy(ue(on.r,on.angle,s[A.userData.layer]))),u.position.copy(ue(on.r,on.angle,a-.15)),d.position.copy(ue(on.r,on.angle,a-.5)),d.userData.track[0].copy(ue(on.r,on.angle,g)),d.userData.track[1].copy(ue(on.r,on.angle,a-.15)),{bottom:a,layerY:s,bandMid:o}}var sg=[.25,1.25,2.25];function og(){let n=new ce;n.name="nexus";let e=JA.map((i,r)=>{let s=new ce;s.name=`level:${i.id}`;let o=er.radii[r],a=er.radii[r+1]||er.core;bc.forEach(c=>{if(c.teamOnly&&i.id!=="team")return;let u=nn(Js(a+.04,o,c.from,c.from+90,er.sweep,er.gap),1,0);s.add(le(u,i.color,["nexus",`level:${i.id}`,`register:${c.id}`]))});let l=zn(i.name,"levels","label-level");return l.position.copy(ue(o-.05,235,0)),s.add(l),n.add(s),{level:i.id,object:s}}),t=bc.map(i=>{let r=i.teamOnly?JA.length-1:0,s=zn(i.name,["registers",`register:${i.id}`],"label-register");return i.teamOnly&&(s.userData.reach=2.2),s.position.copy(ue((er.radii[r]+(er.radii[r+1]||er.core))/2,i.from+45,0)),s.userData.tube=r,s.userData.register=i.id,n.add(s),s});return{group:n,tubes:e,registers:t}}function ag(n,e,t){n.tubes.forEach((i,r)=>{let s=.04+sg[r]*t;i.object.position.y=s,i.object.scale.y=s-e}),n.registers.forEach(i=>i.position.y=.04+sg[i.userData.tube]*t)}var sx=1200;function Bc(){let n={};return Tr.forEach(e=>n[e.id]=0),{explode:0,telescope:0,split:n,idea:0,presence:{wheel:1,nexus:1,bands:1}}}function lg(n,{buildSets:e=null}={}){let t=new ce;n.add(t);let i=$p(),r=ig(),s=og();t.add(i,r.group,s.group);let o=e?e(t):null;o&&t.add(o.group);let a=i.getObjectByName("idea");ox(i,r,s);let l=Fi.slice(0,5).map(I=>{let C=[];return i.traverse(x=>x.isMesh&&(x.userData.tags||[]).includes(`gate:${I.id}`)&&C.push(x)),C}),c=l.map(()=>0),u=null,d=[],g=[],A=[];t.traverse(I=>{I.isMesh&&I.material.uniforms&&I.material.uniforms.dim?d.push(I):I.isCSS2DObject&&I.userData.arc?g.push(I):I.isCSS3DObject&&A.push(I)});let f=null,E=null,p=Bc();function h(I){let{bottom:C,bandMid:x,layerY:b}=rg(r,I.explode,I.split);ag(s,C,I.telescope),a.position.copy(oh(I.idea));let m=I.presence;return i.visible=m.wheel>.001,r.group.visible=m.bands>.001,r.group.position.y=-8*(1-m.bands),s.group.visible=m.nexus>.001,s.group.position.y=-10*(1-m.nexus),{bottom:C,bandMid:x,layerY:b}}return h(p),{root:t,sets:o,get state(){return p},set(I){return p=I,h(I)},focus(I,C,x){let b=`${I}|${x}`;return b!==f&&(f=b,E=Cp(d,I,x)),xp(d,E,C)},align(I){sp(g,I),op(A,I)},flashGates(I,C){u!==null&&I>u&&I-u<180&&Fi.slice(0,5).forEach((x,b)=>{((Ys(b)-u)%360+360)%360<I-u&&(c[b]=C+sx)}),u=I,l.forEach((x,b)=>{let m=C<c[b];x.forEach(y=>{let _=y.material.uniforms;y.userData.energized||(_.role.value=m?Qi.energy:y.userData.role)})})},relayout(){i.userData.relayout()},spin(I){i.rotation.y=-I,s.group.rotation.y=I*1.6},energize(I){_p(t,I)},charge(I,C){bp(t,I,C)},labels(I){np(t,I)}}}function ox(n,e,t){XA.forEach(i=>{let r=i.parts[0],s=zn(i.name,`role:${i.id}`,"label-role",i.purpose,`role:${i.id}`);s.userData.reach=1.6;let[o,a]=r.split(":");if(o==="layer"){let l=e.group.getObjectByName(r);s.position.copy(l.userData.anchor||ue(1.62,120,0)),l.add(s)}else if(o==="register"){let l=t.registers.find(c=>c.userData.register===a);s.position.copy(l.position),s.userData.tube=l.userData.tube,t.group.add(s),t.registers.push(s)}else r==="gates"?(s.position.copy(ue(2.85,Ys(2),.14)),n.add(s)):r==="spine"&&(s.userData.track=e.spine.name.userData.track,e.spine.group.add(s))})}var ci={r:5.7,booster:{y0:-24,y1:-6},middle:{y0:-6,y1:22},nose:{y0:22,y1:28,tip:42},skirt:2.2,nozzleY:-26.2,ring:.45},Zs=96,Kt=ci.r;function ta(n,e,t,i,r,s){let o=new Et(n,n,t-e,Zs,1,!0,i,r);o.translate(0,(e+t)/2,0);let a=le(o,ae,s);return a.material.side=sn,a}function ii(n,e,t,i,r=360,s=0){let o=le(new Nt(n,e,6,Zs,r*ze),ae,i);return o.rotation.x=Math.PI/2,o.rotation.z=(s-90)*ze,o.position.y=t,o}function cg(n,e){let t=new ce;return t.add(ta(Kt+.07,n-ci.ring/2,n+ci.ring/2,0,Math.PI*2,[...e,"energy","ring"])),t.add(ii(Kt+.06,.1,n-.36,e),ii(Kt+.06,.1,n+.36,e)),t}function Nr(n,e,t,i=0,r=360){let s=new ce;for(let o=0;o<e;o++){let a=i+(r-i)*(o+.5)/e,l=le(new vn(.09,8,4,0,Math.PI*2,0,Math.PI/2),_t,t);l.position.copy(ue(Kt,a,n)),l.lookAt(ue(Kt*2,a,n)),l.rotateX(Math.PI/2),s.add(l)}return s}function rr(n,e,t,i=0){return n.position.copy(ue(Kt+i,e,t)),n.rotation.y=Math.PI-e*ze,n}function ax(n,e){let t=new ce;t.name="porthole",t.add(le(new Nt(n,.14,8,40),ae,[...e,"porthole"])),t.add(le(new Nt(n-.16,.05,6,40),ae,[...e,"porthole","energy"]));let i=pt(n-.12,.06,[...e,"porthole","glass"],ae,40);i.rotation.x=Math.PI/2,i.position.z=-.04,t.add(i);for(let r=0;r<8;r++){let s=le(new Et(.05,.05,.06,8),_t,e);s.rotation.x=Math.PI/2,s.position.set(Math.sin(r*Math.PI/4)*n,Math.cos(r*Math.PI/4)*n,.14),t.add(s)}return t}function lh(n,e,t,i=360,r=0){let s=new ce;s.add(ta(Kt+.08,n-.28,n+.28,(180-r-i)*ze,i*ze,[...t,"strap"]));let o=new ce;o.add(ht(1,.8,.3,.12,t));let a=bi(2,.5,t,.08);return a.position.z=.3,o.add(a),s.add(rr(o,e,n-.4,.05)),s}function lx(n){let e=new ce;e.add(ht(3.2,2.5,.12,.4,n));let t=ht(3.2,2.5,.08,.4,n,{border:.18});t.position.z=.12,e.add(t);for(let i=0;i<5;i++){let r=Ce(2.4,.14,.16,[...n,"grille"]);r.position.set(0,-.8+i*.4,.16),e.add(r)}return e}function ch(n,e,t){let i=new ce;i.add(ht(n,e,.1,.25,t));let r=ht(n,e,.08,.25,t,{border:.12});r.position.z=.1,i.add(r);let s=li([new P(-.35,0,.1),new P(-.3,0,.35),new P(.3,0,.35),new P(.35,0,.1)],.05,t);return s.position.y=-e*.2,i.add(s),[[-1,1],[1,1],[-1,-1],[1,-1]].forEach(([o,a])=>{let l=bi(1,0,t,.07);l.position.set(o*(n/2-.22),a*(e/2-.22),.1),i.add(l)}),i}function ug(n,e,t,i){let r=new ce,s=pt(.14,t-e,[...i,"conduit"],ae,10);s.position.copy(ue(Kt+.4,n,(e+t)/2)),r.add(s);for(let o=e+1;o<t;o+=3.5)r.add(rr(Ce(.5,.25,.55,i),n,o,.22));return r}function cx(n,e){let t=new Gn;t.moveTo(0,-1.5),t.lineTo(0,9),t.lineTo(4.6,2.6),t.lineTo(5.2,-3.4),t.lineTo(3.6,-3.4),t.lineTo(2.2,-1.5),t.closePath();let i=.6,r=nn(t,i,.1);r.rotateX(-Math.PI/2),r.translate(0,0,i/2);let s=new ce;return s.add(le(r,ae,e)),[[.5,0],[.5,2],[.5,4],[.5,6],[1.6,4.4],[2.8,2.6],[3.9,1.2],[4.2,-2.4],[2.4,-.6]].forEach(([o,a])=>{let l=pt(.1,i+.06,e,_t,10);l.rotation.x=Math.PI/2,l.position.set(o,a,0),s.add(l)}),s.position.copy(ue(Kt-.1,n,ci.booster.y0+1.5)),s.rotation.y=Math.PI/2-n*ze,s}function ux(n,e,t,i){let r=new ce,s=3.6,o=u=>.9+1.3*u*u,a=[];for(let u=0;u<=16;u++)a.push(new pe(o(u/16),-s*(u/16)));let l=le(new wi(a,48),ae,[...i,"nozzle"]);l.material.side=sn,r.add(l),[.35,.6,.82].forEach(u=>r.add(ii(o(u)+.03,.05,-s*u,i))),r.add(ii(o(1)+.02,.13,-s,[...i,"energy","rim"])),r.add(ii(o(1)-.18,.06,-s+.06,[...i,"energy","rim"]));let c=pt(1.05,.7,i,ae,32);return c.position.y=.35,r.add(c,ii(1.12,.12,.45,i)),r.position.set(n,t,e),r}var uh=n=>Kt*Math.pow(Math.cos(n*Math.PI/2),.85);function Ax(n,e){let{y1:t,tip:i}=ci.nose,r=[];for(let s=0;s<=32;s++)r.push(new pe(uh(s/32),t+(i-t)*s/32));return new wi(r,Zs,n,e)}function $s(){let n=new ce;n.name="rocket";let{booster:e,middle:t,nose:i,skirt:r}=ci,s=new ce;s.name="stage:1";let o=["rocket","stage:1"];s.add(ta(Kt,e.y0,e.y1,0,Math.PI*2,o)),s.add(cg(e.y1-.4,o)),[-19,-13].forEach(b=>s.add(ii(Kt+.02,.035,b,o),Nr(b+.3,48,o))),s.add(Nr(e.y0+.4,48,o),Nr(e.y1-1.1,48,o)),s.add(lh(-16,200,o)),s.add(rr(ch(1.6,2.2,[...o,"hatch"]),180,-10,.02)),s.add(ug(228,e.y0+1,e.y1-1.2,o)),[45,135,225,315].forEach(b=>s.add(cx(b,[...o,"fin"])));let a=le(new Et(Kt,Kt*.86,r,Zs,1,!0),ae,[...o,"skirt"]);a.material.side=sn,a.position.y=e.y0-r/2,s.add(a);for(let b=0;b<24;b++){let m=360*b/24,y=Ce(.2,r,.24,o);y.position.copy(ue(Kt*.93+.08,m,e.y0-r/2)),y.rotation.y=-m*ze,s.add(y)}let l=pt(Kt*.86,.3,o,ae,Zs);l.position.y=e.y0-r-.15,s.add(l),[0,120,240].forEach(b=>{let m=ue(2.4,b);s.add(ux(m.x,m.z,ci.nozzleY,o));let y=pt(.36,1.3,[...o,"pump"],ae,16);y.position.copy(ue(2.3,b+60,ci.nozzleY+.5)),y.rotation.set(0,-(b+60)*ze,Math.PI/2,"YXZ"),s.add(y)}),n.add(s);let c=new ce;c.name="stage:2";let u=["rocket","stage:2"],d=[0,180].map((b,m)=>{let y=new ce;y.name=`half:${m}`,y.add(ta(Kt,t.y0,t.y1,b*ze,Math.PI,[...u,"shell"]));let _=b,w=b+180;return[0,8,15].forEach(S=>y.add(ii(Kt+.02,.035,S,u,180,_),Nr(S+.3,24,u,_,w))),y.add(Nr(t.y0+.5,24,u,_,w),Nr(t.y1-1.1,24,u,_,w)),y.add(lh(4,_+60,u,180,_),lh(18,_+30,u,180,_)),y.userData.dir=m===0?1:-1,c.add(y),y});c.add(cg(t.y1-.4,u)),d[0].add(rr(lx([...u,"vent"]),160,10.8,.02)),d[1].add(rr(ch(1.8,2.6,[...u,"hatch"]),200,1.5,.02)),d[1].add(ug(250,t.y0+1,t.y1-1.2,u));let g=["rocket","energy","energy-line"],A=pt(.08,i.y1-t.y0-1,g,ae,8);A.position.copy(ue(Kt+.12,112,(t.y0+i.y1)/2-.5)),d[0].add(A);for(let b=t.y0+2;b<t.y1-1;b+=4)d[0].add(rr(Ce(.45,.22,.3,u),112,b,.06));let f=le(new vn(.42,24,12),ae,g);f.position.copy(ue(Kt+.2,112,t.y1-3));let E=le(new Nt(.62,.06,6,32),ae,g);rr(E,112,t.y1-3,.12),c.add(f,E),n.add(c);let p=new ce;p.name="stage:3";let h=["rocket","stage:3"];p.add(ta(Kt,i.y0,i.y1,0,Math.PI*2,h));let I=le(Ax(0,Math.PI*2),ae,[...h,"cone"]);I.material.side=sn,p.add(I),p.add(ii(Kt+.02,.05,i.y1,h),Nr(i.y0+.9,48,h),Nr(i.y1-.4,48,h));let C=b=>i.y1+(i.tip-i.y1)*b;p.add(ii(uh(.32)+.05,.12,C(.32),[...h,"energy","ring"])),p.add(ii(uh(.62)+.02,.04,C(.62),h));let x=le(new vn(.22,12,8),ae,h);return x.position.y=i.tip,p.add(x),p.add(rr(ch(1.4,1.8,[...h,"hatch"]),160,25,.02)),p.add(rr(ax(.85,h),134,25.1,.06)),n.add(p),[s,...d,p].forEach(b=>Wn(b)),{group:n,stages:[s,c,p],halves:d}}function Ag(n,{separate:e=0,open:t=0}={}){let[i]=n.stages;i.position.set(0,-12*e,0),i.rotation.z=.25*e,n.halves.forEach(r=>r.position.x=r.userData.dir*t*Kt*1.5)}function hg(){let n=new ce;n.name="pad";let e=["pad"],t=ci.nozzleY-4.2,i=le(new Et(11,12,1.2,Zs),ae,e);i.position.y=t-.6;let r=pt(4.5,.2,e,ae,48);r.position.y=t-.05,n.add(i,r,ii(4.6,.12,t+.02,e),ii(8.5,.05,t+.02,e));let s=new ce,o=60;[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([a,l])=>{let c=Ce(.3,o,.3,e);c.position.set(a*1.4,o/2,l*1.4),s.add(c)});for(let a=3;a<o;a+=4)[0,90,180,270].forEach(l=>{let c=Ce(2.8,.18,.18,e);c.position.copy(ue(1.4,l,a)),c.rotation.y=-l*ze;let u=Ce(.1,4.7,.1,e);u.position.copy(ue(1.42,l,a+2)),u.rotation.set(0,-l*ze,.55,"YXZ"),s.add(c,u)});return[14,36].forEach(a=>{let l=Ce(5.2,.4,.8,[...e,"arm"]);l.position.set(-3.9,a,0),s.add(l)}),s.position.set(Kt+4.6,t,0),n.add(s),Wn(n)}function dg(n=7){let e=new ce;e.name="moon";let t=["moon"];return e.add(le(new vn(n,64,32),ae,t)),[[20,30,1.4],[-30,60,1],[40,140,1.8],[-10,200,.9],[55,260,1.2],[-45,300,1.5],[5,95,.7],[30,340,.6],[-60,20,.8]].forEach(([i,r,s])=>{let o=le(new Nt(s,s*.12,6,32),ae,t),a=new P().setFromSphericalCoords(n,(90-i)*ze,r*ze);o.position.copy(a),o.lookAt(a.clone().multiplyScalar(2)),e.add(o)}),e}var Ah=(n,e,t,i)=>(n.position.set(e,t,i),n);function fg(n,{throughput:e=.66,stability:t=.7,productivity:i=.64,cost:r=.58,experience:s=2}={}){let o=new ce;o.name="instrument-panel";let a=[...n,"instruments"],l=ht(8.6,4.2,1.4,.8,a);l.position.z=-1.4;let c=ht(10,5,.5,.9,a),u=ht(9.5,4.5,.06,.7,a,{border:.1});u.position.z=.5,o.add(l,c,u),[[-4.55,2.05],[4.55,2.05],[-4.55,-2.05],[4.55,-2.05]].forEach(([w,S])=>o.add(Ah(bi(1,0,a,.11),w,S,.5)));let d=ht(4.2,4.2,.12,.8,a);d.position.set(-.6,0,.5),o.add(d),[[-1.75,1.75],[1.75,1.75],[-1.75,-1.75],[1.75,-1.75]].forEach(([w,S])=>o.add(Ah(bi(1,0,a,.09),-.6+w,S,.62)));let g=nr(1.72,[...a,"inst:throughput"],{value:e,range:[.55,.85],sub:{r:.3,x:0,y:-.46,value:t,name:"inst:stability"}});g.name="inst:throughput",g.position.set(-.6,0,.62),o.add(g);let A=ht(1.1,.3,.05,.04,[...a,"counter"]);A.position.set(-.6,.62,.8),o.add(A);let f=pt(.3,.35,[...a,"energy","inst:knob"],ae,20);f.rotation.x=Math.PI/2,f.position.set(-2.45,-1.85,.75),f.name="inst:knob",o.add(f);let E=new ce;E.name="inst:cost";let p=[...a,"inst:cost"];E.add(ht(1.05,3.7,.12,.3,p));let h=pt(.2,3,[...p,"glass"],ae,20);h.position.z=.36;let I=pt(.13,3*r,[...p,"energy"],ae,16);I.position.set(0,-1.5+1.5*r,.36);let C=le(new Nt(.22,.05,6,24),ae,[...p,"energy"]);C.rotation.x=Math.PI/2,C.position.set(0,-1.5+3*r,.36),E.add(h,I,C),[1.5,-1.5].forEach(w=>{let S=pt(.26,.16,p,ae,20);S.position.set(0,w,.36),E.add(S)});for(let w=0;w<=8;w++){let S=Ce(w%4===0?.26:.14,.03,.03,p,_t);S.position.set(.38+(w%4===0?0:-.06),-1.4+2.8*w/8,.16),E.add(S)}let x=ht(.8,.2,.04,.03,p);x.position.set(0,-2.02,.12),E.add(x),E.position.set(-4,.15,.5),o.add(E);let b=ht(2.1,2.1,.14,.35,a);b.position.set(3.35,.95,.5),o.add(b),o.add(Ah(bi(2,1.7,a,.07),3.35,1.85,.64));let m=nr(.78,[...a,"inst:productivity"],{value:i,centre:!0,ticks:8,minor:1,sweep:240});m.name="inst:productivity",m.position.set(3.35,.9,.64),o.add(m);let y=new ce;y.name="inst:experience";let _=[...a,"inst:experience"];y.add(ht(2.1,1.25,.1,.25,_));for(let w=0;w<3;w++){let S=w<s,B=le(new Nt(.27,.06,6,28),ae,_),U=pt(.22,.14,S?[..._,"energy","lamp"]:[..._,"lamp"],ae,24);U.rotation.x=Math.PI/2,[B,U].forEach(R=>R.position.set((w-1)*.66,.14,.16));let N=ht(.5,.14,.03,.03,_);N.position.set((w-1)*.66,-.36,.1),y.add(B,U,N)}return y.position.set(3.35,-1.15,.5),o.add(y),o}function pg({score:n=72,rule:e=100,ceiling:t=79}={}){let i=new ce;i.name="autonomy";let r=["autonomy"],s=4,o=240,a=b=>-o/2+o*b/100,l=le(new Et(s*1.2,s*1.24,.5,96),ae,[...r,"housing"]);l.position.y=-.2,i.add(l);for(let b=0;b<8;b++){let m=pt(.13,.08,r,_t,12);m.position.copy(ue(s*1.12,22.5+45*b,.08)),i.add(m)}i.add(le(new Et(s,s,.3,96),ae,r));let c=le(new Nt(s*1.03,.2,10,96),ae,[...r,"energy","bezel"]);c.rotation.x=Math.PI/2,c.position.y=.2,i.add(c),cs.forEach(({from:b,to:m,id:y,soft:_})=>{let w=le(nn(tr(s*.7,s*.86,a(b),a(m)),.16,.02),ae,[...r,y,..._?["soft"]:[]]);w.position.y=.32,i.add(w)});let u=cs[cs.length-1],d=new ce;for(let b=u.from+1;b<u.to;b+=2){let m=Ce(.05,.05,s*.15,[...r,u.id],_t);m.position.copy(ue(s*.78,a(b),.36)),m.rotation.y=-a(b)*ze+.5,d.add(m)}i.add(d);for(let b=0;b<=100;b+=5){let m=Ce(.07,.06,b%50===0?.7:b%10===0?.45:.25,r,_t);m.position.copy(ue(s*.6-(b%10===0?0:.1),a(b),.2)),m.rotation.y=-a(b)*ze,i.add(m)}let g=[["ring:score",2.1,["energy"],.5],["ring:rule",1.62,["accent"],.38],["ring:ceiling",1.14,[],.26]].map(([b,m,y,_])=>{let w=le(new pn,ae,[...r,b,...y]);return w.position.y=_,w.userData={...w.userData,ring:m,value:-1},i.add(w),w}),A=(b,m,y)=>{b.visible=y&&m>.5;let _=Math.round(m*2)/2;!b.visible||b.userData.value===_||(b.userData.value=_,b.geometry.dispose(),b.geometry=nn(tr(b.userData.ring-.2,b.userData.ring+.2,a(0),a(_)),.14,.03))},f=new ce;f.name="ceiling-block";let E=Ce(.36,.55,s*.92-.95,[...r,"ceiling"],_t);E.position.set(0,.45,-(.95+s*.92)/2);let p=Ce(.5,.12,.5,[...r,"ceiling","energy"]);p.position.set(0,.78,-s*.92),f.add(E,p),i.add(f);let h=new ce;h.name="needle";let I=Ce(.22,.14,s*.85,[...r,"energy","needle"]);I.position.set(0,.32,-s*.4);let C=Ce(.4,.14,s*.25,[...r,"energy","needle"]);C.position.set(0,.32,s*.12);let x=le(new Et(.45,.45,.3,32),_t,r);return x.position.y=.36,h.add(I,C,x),i.add(h),i.userData.set=({score:b=0,rule:m=100,ceiling:y=100},_=["score","rule","ceiling"])=>{A(g[0],b,_.includes("score")),A(g[1],m,_.includes("rule")),A(g[2],y,_.includes("ceiling")),f.visible=_.includes("ceiling")&&y<99.5,f.rotation.y=-a(y)*ze,d.visible=Math.min(_.includes("rule")?m:100,_.includes("ceiling")?y:100)<u.from,h.rotation.y=-a(Math.min(b,m,y))*ze},i.userData.set({score:n,rule:e,ceiling:t}),Wn(i,{keep:[...g,f,h]})}var Dt=(n,e,t)=>new P(n,e,t),mt=(n,e,t,i,r,s=0)=>(e.position.set(t,i,r),e.rotation.y=s,n.add(e),e);function gg(n){let e=new ce;for(let o=0;o<5;o++){let a=72*o,l=Ce(.1,.08,.7,n);l.position.copy(ue(.35,a,.18)),l.rotation.y=-a*ze;let c=le(new vn(.08,8,6),ae,n);c.position.copy(ue(.7,a,.08)),e.add(l,c)}let t=pt(.06,.7,n,ae,10);t.position.y=.55;let i=Ce(1,.18,.95,[...n,"chair"]);i.position.y=.95;let r=Ce(.95,1.1,.14,[...n,"chair"]);r.position.set(0,1.65,.5),r.rotation.x=.12;let s=o=>{let a=Ce(.1,.08,.6,n);a.position.set(o*.52,1.3,.05);let l=Ce(.06,.32,.06,n);l.position.set(o*.52,1.12,.2),e.add(a,l)};return s(-1),s(1),e.add(t,i,r),e}function mg(n){let e=new ce,t=Ce(.9,.08,.85,[...n,"chair"]);t.position.y=.95;let i=Ce(.9,.6,.06,[...n,"chair"]);return i.position.set(0,1.55,.42),e.add(t,i),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([r,s])=>{let o=pt(.04,.95,n,ae,6);o.position.set(r*.38,.47,s*.36),e.add(o)}),[-1,1].forEach(r=>{let s=pt(.03,.6,n,ae,6);s.position.set(r*.38,1.25,.42),e.add(s)}),e}function hh(n){let e=new ce;return[-1,1].forEach(t=>{let i=Ce(.55,.04,.75,[...n,"manual"]);i.position.set(t*.29,.04,0),i.rotation.z=-t*.08,e.add(i);for(let r=0;r<4;r++){let s=Ce(.38,.01,.025,n,_t);s.position.set(t*.29,.08+.02*t*-0,-.25+r*.16),s.rotation.z=-t*.08,e.add(s)}}),e}function Eg(n){let e=new ce,t=le(new Nt(.32,.035,6,24,Math.PI),ae,[...n,"headset"]);return t.rotation.x=-Math.PI/2,t.rotation.z=0,t.position.y=.1,e.add(t),[-1,1].forEach(i=>{let r=pt(.14,.12,[...n,"headset"],ae,14);r.rotation.z=Math.PI/2,r.position.set(i*.32,.12,0),e.add(r)}),e}function Tc(n,{x0:e,x1:t,z0:i,z1:r,h:s}){let o=new ce,a=4;for(let l=e;l<t-.01;l+=a)for(let c=i;c<r-.01;c+=a){let u=Math.min(a,t-l),d=Math.min(a,r-c);o.add(mt(o,Ce(u-.05,.2,d-.05,[...n,"floor"]),l+u/2,-.1,c+d/2))}mt(o,Ce(t-e,s,.3,[...n,"wall"]),(e+t)/2,s/2,i-.15),mt(o,Ce(.3,s,r-i,[...n,"wall"]),e-.15,s/2,(i+r)/2);for(let l=e+a;l<t;l+=a)mt(o,Ce(.06,s,.04,n),l,s/2,i+.02);for(let l=i+a;l<r;l+=a)mt(o,Ce(.04,s,.06,n),e+.02,s/2,l);return mt(o,Ce(t-e,.25,.1,n),(e+t)/2,.12,i+.05),mt(o,Ce(.1,.25,r-i,n),e+.05,.12,(i+r)/2),o}function sr(n,e,t,i){let r=new ce;r.name=i,r.add(ht(n+.4,e+.4,.2,.12,[...t,"screen",i]));let s=ht(n,e,.06,.06,[...t,"screen",i,"glass"]);return s.position.z=.2,r.add(s),r}var hx={r:6,x0:-9,x1:5,floor:-2.6,dome:3.6};function yg(){let n=new ce;n.name="cockpit";let e=["cockpit"],{r:t,x0:i,x1:r,floor:s,dome:o}=hx,a=[25,270],l=Q=>Q.rotateZ(-Math.PI/2),c=l(new Et(t,t,r-i,96,1,!0,a[0]*ze,(a[1]-a[0])*ze));c.translate((i+r)/2,0,0);let u=le(c,ae,[...e,"shell"]);u.material.side=sn,n.add(u);let d=[];for(let Q=0;Q<=20;Q++){let V=Q/20;d.push(new pe(t*Math.sqrt(Math.max(0,1-V*V)),o*V))}let g=l(new wi(d,96,a[0]*ze,(a[1]-a[0])*ze));g.translate(r,0,0);let A=le(g,ae,[...e,"dome"]);A.material.side=sn,n.add(A);let f=(Q,V,L=0)=>Dt(Q,-(t-L)*Math.sin(V*ze),(t-L)*Math.cos(V*ze));[-7.5,-4.5,-1.5,1.5,4.5].forEach(Q=>{let V=l(nn(tr(t-.45,t-.02,180-a[1],180-a[0],48),.3,.03)),L=le(V,ae,[...e,"frame"]);L.position.x=Q+.15,n.add(L)}),[70,120,200,245].forEach(Q=>{let V=Ce(r-i,.12,.12,[...e,"stringer"]);V.position.copy(f((i+r)/2,Q,.08)),n.add(V)}),[[150,.14],[162,.1],[228,.12]].forEach(([Q,V])=>{let L=pt(V,r-i-.4,[...e,"conduit"],ae,10);L.rotation.z=Math.PI/2,L.position.copy(f((i+r)/2,Q,.55)),n.add(L),[-6,-3,0,3].forEach(z=>{let H=Ce(.3,.4,.4,e);H.position.copy(f(z,Q,.45)),n.add(H)})});let E=li([f(-8.2,150,.55),f(-8.2,120,.9),Dt(-8.2,s+.6,-3.6)],.12,[...e,"conduit"]);n.add(E);let p=Math.sqrt(t*t-s*s)-.1;for(let Q=i+.2;Q<r-1;Q+=2.6)for(let V=0;V<3;V++){let L=2*p/3,z=Ce(2.55,.18,L-.06,[...e,"floor"]);z.position.set(Q+1.3,s-.09,-p+L*(V+.5)),n.add(z)}let h=ht(3,2.2,.06,.25,[...e,"hatch"],{border:.14});h.rotation.x=-Math.PI/2,h.position.set(-5.4,s+.01,1.8),n.add(h),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([Q,V])=>{let L=bi(1,0,e,.08);L.rotation.x=-Math.PI/2,L.position.set(-5.4+Q*1.3,s+.02,1.8+V*.9),n.add(L)});let I=new ce;I.name="door",I.add(ht(2.4,3.4,.12,.6,[...e,"door"]));let C=ht(2.4,3.4,.1,.6,[...e,"door"],{border:.16});C.position.z=.12;let x=ht(.9,.7,.06,.15,[...e,"door"],{border:.1});x.position.set(0,.8,.12);let b=le(new Nt(.38,.05,6,24),ae,[...e,"door"]);b.position.set(0,-.4,.3),I.add(C,x,b),I.position.set(-6.4,.2,-5.62),n.add(I);let m=new ce;m.add(Object.assign(Lr(1.6,1.1,e),{}));let y=Xs(4,3,e,[1,6]);y.position.x=1.8,m.add(y);let _=Lr(1.2,1.1,e,{traces:2});_.position.x=3.4,m.add(_),m.position.set(-3.2,1.6,-5.55),n.add(m);let w=Ce(4.6,.9,1.1,e);w.position.set(-1.6,s+.45,-4.9),n.add(w);let S=Ce(1.6,2.1,9.2,[...e,"console"]);S.position.set(4.1,s+1.05,0),n.add(S);let B=fg(e);B.scale.setScalar(.62),B.rotation.order="YXZ",B.rotation.set(-.38,-Math.PI/2,0),B.position.set(4.3,.95,0),n.add(B);let U=Ce(1.1,.25,6.6,e);U.position.set(4.75,2.2,0),n.add(U),[-1,1].forEach(Q=>{let V=new ce;V.add(ht(3,2.6,.3,.3,[...e,"console"]));let L=Lr(1.3,.9,e);L.position.set(-.6,.55,.3);let z=Xs(3,2,e,Q>0?[2]:[3]);z.position.set(.75,.55,.3);let H=new ce;[-.9,-.3,.3,.9].forEach((X,K)=>{let Ae=Yp(e,K%2===0);Ae.scale.setScalar(.6),Ae.position.x=X,H.add(Ae)}),H.position.set(0,-.6,.3),V.add(L,z,H),V.rotation.order="YXZ",V.rotation.set(-.3,-Math.PI/2-Q*.55,0),V.position.set(3.4,.6,Q*4.1),n.add(V)});let N=Ce(1.8,1.5,1,[...e,"console"]);N.position.set(2.2,s+.75,0),n.add(N),[-.25,.25].forEach(Q=>{let V=pt(.05,.6,[...e,"energy","throttle"],ae,8);V.position.set(2.3,s+1.75,Q),V.rotation.z=.35;let L=Ce(.18,.14,.3,[...e,"energy","throttle"]);L.position.set(2.2,s+2.05,Q),n.add(V,L)});let R=Xs(3,2,e,[4]);return R.rotation.x=-Math.PI/2,R.rotation.z=Math.PI/2,R.position.set(1.7,s+1.51,0),n.add(R),[-1.95,1.95].forEach((Q,V)=>{let L=new ce;L.name=`seat:${V+1}`;let z=[...e,"seat"],H=Ce(1.3,.5,1.2,z);H.position.y=.25;let X=pt(.18,.6,z,ae,12);X.position.y=.8;let K=Ce(1.5,.35,1.5,z);K.position.y=1.25;let Ae=Ce(.35,2.5,1.5,z);Ae.position.set(-.78,2.45,0),Ae.rotation.z=.12;let ve=Ce(.3,.6,.9,z);ve.position.set(-.95,4,0),ve.rotation.z=.12,L.add(H,X,K,Ae,ve),[-1,1].forEach(Te=>{let Fe=Ce(1.1,.14,.18,z);Fe.position.set(-.1,1.95,Te*.82);let _e=Ce(1.3,.3,.16,z);_e.position.set(0,1.55,Te*.8),L.add(Fe,_e)}),L.position.set(.6,s,Q),n.add(L);let Y=li([Dt(2.5,s,Q),Dt(2.6,s+1.5,Q),Dt(2.45,s+2.5,Q)],.08,[...e,"energy","column"]),ge=li([Dt(2.4,s+3.05,Q-.55),Dt(2.4,s+2.55,Q-.5),Dt(2.45,s+2.5,Q),Dt(2.4,s+2.55,Q+.5),Dt(2.4,s+3.05,Q+.55)],.07,[...e,"energy","column"]);n.add(Y,ge)}),[[1.4,205],[1.4,240],[1.4,262],[2.4,230]].forEach(([Q,V],L)=>{let z=t*Math.sqrt(1-(Q/o)**2)-.06,H=ht(L===3?1.3:1.6,L===3?.8:1.1,.08,.2,[...e,"window"],{border:.14});H.position.set(r+Q,-z*Math.sin(V*ze),z*Math.cos(V*ze)),H.lookAt(Dt(r+Q*.4,0,0)),n.add(H)}),Wn(n)}function Ig(){let n=new ce;n.name="classroom";let e=["classroom"];n.add(Tc(e,{x0:-14,x1:14,z0:-10,z1:10,h:9}));let t=new ce;t.name="blackboard",t.add(ht(11.4,4.8,.2,.1,[...e,"board"]));let i=ht(11,4.4,.05,.06,[...e,"board"]);i.position.z=.2,t.add(i);let r=Ce(11,.12,.3,e);r.position.set(0,-2.45,.3),t.add(r);let s=[...e,"energy","drawing"],o=(_,w,S,B,U)=>{let N=le(new Nt(1,.025,4,64),ae,s);N.scale.set(_,w,1),N.rotation.z=U,N.position.set(S,B,.3),t.add(N)};o(1.6,.9,-3.4,.3,.3),o(1.1,1.1,-3.4,.3,0),o(1.4,.6,.6,.6,-.4);let a=pt(.3,.04,s,ae,24);a.rotation.x=Math.PI/2,a.position.set(-3.4,.3,.3),t.add(a);let l=li([Dt(-1.6,-1.4,.3),Dt(-.4,.6,.3),Dt(1.8,1.6,.3),Dt(3.2,1,.3)],.03,s);t.add(l);for(let _=0;_<6;_++){let w=1.2+_*7%5*.4,S=Ce(w,.06,.02,e,_t);S.position.set(2.8+w/2,1.3-_*.5,.29),t.add(S)}t.position.set(1,5,-10),n.add(t);let c=sr(3.4,2.6,e,"poster");dx(c,s),c.position.set(-9.5,5.6,-10),n.add(c);let u=sr(4,3,e,"schematic");for(let _=0;_<5;_++){let w=Ce(2.6-_%2*.8,.05,.02,e,_t);w.position.set(-.4,.9-_*.45,.3),u.add(w)}u.position.set(-14,5.5,3),u.rotation.y=Math.PI/2,n.add(u);let d=us($s().group,{byTags:!0});d.scale.setScalar(.13),d.rotation.z=-Math.PI/2,d.position.set(-6.2,2.4,-5.2),d.name="model",d.traverse(_=>_.isMesh&&(_.userData.tags=[..._.userData.tags||[],"model"])),n.add(d),[-8.6,-3.8].forEach(_=>{let w=new ce;w.add(mt(w,Ce(.3,1.6,.25,e),0,.8,-.55),mt(w,Ce(.3,1.6,.25,e),0,.8,.55)),w.add(mt(w,Ce(.4,.2,1.6,e),0,1.65,0),mt(w,Ce(1.4,.15,1.6,e),0,.08,0)),w.position.set(_,0,-5.2),n.add(w)});let g=ht(1.4,.4,.06,.06,e);g.position.set(-6.2,.6,-4.4),n.add(g);let A=new ce;A.name="simulator";let f=[Dt(2.6,0,0),Dt(2.5,.4,0),Dt(1.5,3.3,0),Dt(1.3,3.6,0),Dt(.9,4.1,0),Dt(0,4.3,0)].map(_=>new pe(_.x,_.y)),E=le(new wi(f,48),ae,[...e,"capsule"]);E.material.side=sn,E.position.y=1.4,A.add(E);let p=le(new Nt(2.6,.12,6,48),ae,[...e,"energy","capsule"]);p.rotation.x=Math.PI/2,p.position.y=1.4,A.add(p),[0,90,180,270].forEach(_=>{let w=pt(.12,1.5,e,ae,8);w.position.copy(ue(1.9,_+45,.7)),A.add(w)}),[[30,2.6],[150,2.6]].forEach(([_,w])=>{let S=ht(.8,.6,.06,.15,[...e,"window"],{border:.1}),B=2.5-(w-1.8)/2.9*1;S.position.copy(ue(B+.02,_,w)),S.lookAt(ue(B*3,_,w+.6)),A.add(S)});let h=ht(1.2,1.4,.08,.3,[...e,"hatch"],{border:.12});h.position.copy(ue(2.05,90,2.4)),h.lookAt(ue(6,90,3.2)),A.add(h);for(let _=0;_<6;_++){let w=Ce(.9,.06,.06,e);w.position.copy(ue(3,90,.25+_*.38)),w.rotation.y=-90*ze,A.add(w)}[-.45,.45].forEach(_=>{let w=Ce(.06,2.4,.06,e),S=ue(3,90,1.2);w.position.set(S.x,1.2,S.z+_),A.add(w)});let I=new ce;I.add(mt(I,pt(.12,6,e,ae,8),0,3,0),mt(I,Ce(2.6,.2,.2,e),-1.2,6,0)),A.add(mt(A,I,3.6,0,-1.6)),A.add(li([Dt(2.4,6,-1.6),Dt(1.4,5.6,-1.4),Dt(1,5.2,-.7)],.06,[...e,"energy","umbilical"])),A.position.set(9.4,0,2.6),A.rotation.y=-.6,n.add(A);let C=0;[-2.4,.8,4,7.2].forEach(_=>[-7.4,-3,1.4].forEach(w=>{let S=new ce;S.name=`desk:${++C}`,S.add(mt(S,Ce(2.4,.12,1.3,[...e,"desk"]),0,1.6,0)),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([B,U])=>S.add(mt(S,pt(.05,1.6,e,ae,6),B*1.1,.8,U*.55))),S.add(mt(S,Ce(2.2,.06,.4,e),0,1.25,-.4)),S.add(mt(S,hh(e),.3,1.66,.05)),S.add(mt(S,mg(e),0,0,1.25)),S.position.set(w,0,_),n.add(S)}));let x=new ce;x.name="lectern",x.add(mt(x,Ce(1.3,2.3,.9,e),0,1.15,0));let b=Ce(1.5,.12,1.1,e);b.position.set(0,2.4,.05),b.rotation.x=.25,x.add(b,mt(x,hh(e),0,2.5,.05)),x.position.set(4.2,0,-7.2),n.add(x);let m=new ce;m.add(mt(m,Ce(3,2.2,1.4,e),0,1.1,0));let y=new ce;return y.add(mt(y,Lr(1.2,.8,e),-.7,0,0),mt(y,Xs(3,2,e,[1,5]),.8,0,0)),y.rotation.x=-.6,y.position.set(0,2.25,.2),m.add(y),m.position.set(-12.2,0,.5),m.rotation.y=Math.PI/2,n.add(m),Wn(n)}function dx(n,e){[[1.2,.5,0],[.7,.7,0]].forEach(([t,i,r])=>{let s=le(new Nt(1,.025,4,48),ae,e);s.scale.set(t,i,1),s.rotation.z=r,s.position.z=.3,n.add(s)})}var fx={consoles:[[-6.5,-4.5],[6.5,-4.5],[-6.5,1.5],[6.5,1.5],[-6.5,7.5],[6.5,7.5]]};function px(n,e){let t=new ce;t.name=e;let i=[...n,"console",e],r=(l,c,u,d,g=0)=>(l.position.copy(ue(c,u,d)),l.rotation.order="YXZ",l.rotation.set(g,-u*ze,0),t.add(l),l),s=le(nn(tr(3.9,5.2,-36,36),1.5,.03),ae,i);s.position.y=1.5;let o=le(nn(tr(3.6,5.3,-38,38),.12,.02),ae,i);o.position.y=1.62;let a=le(nn(tr(4.8,5.3,-36,36),1.6,.03),ae,i);return a.position.y=3.2,t.add(s,o,a),[-24,0,24].forEach(l=>r(ht(1.6,1,.06,.08,i,{border:.08}),3.88,l,.75)),[-24,24].forEach(l=>r(Ce(.4,.05,.05,i,_t),3.86,l,1)),[-27,-9,9,27].forEach((l,c)=>r(Lr(2.1,1.25,i,{traces:3,lit:c%2===0}),4.75,l,2.45,-.18)),r(Ce(1.7,.06,.5,i),4.05,0,1.7),r(Ce(.2,.06,.25,i),4.05,14,1.7),r(Eg(i),4.3,-18,1.68),t.add(mt(t,gg(i),0,0,-2.8)),t}function Cg(){let n=new ce;n.name="mission";let e=["mission"],t=[...e,"energy"];n.add(Tc(e,{x0:-15,x1:15,z0:-11,z1:11,h:10})),fx.consoles.forEach(([p,h],I)=>{let C=px(e,`console:${I+1}`);C.position.set(p,0,h+2.8),n.add(C)});let i=sr(8,5,e,"screen:flight"),r=pt(.55,.04,e,ae,32);r.rotation.x=Math.PI/2,r.position.set(-2.7,-1.3,.3);let s=pt(.45,.04,e,ae,32);s.rotation.x=Math.PI/2,s.position.set(2.8,1.3,.3);let o=new $r(Dt(-2.4,-.9,.32),Dt(-1.2,2,.32),Dt(2.3,1.2,.32));i.add(r,s,le(new vr(o,48,.04,6),ae,e));let a=new Xi(Array.from({length:17},(p,h)=>o.getPoint(.55*h/16)));i.add(le(new vr(a,32,.07,6),ae,t));let l=le(new br(.14,.45,10),ae,t);l.position.copy(o.getPoint(.55)),l.quaternion.setFromUnitVectors(Dt(0,1,0),o.getTangent(.55)),i.add(l);let c=le(new Nt(1,.02,4,48),ae,e);c.scale.set(1.1,.5,1),c.position.set(-2.7,-1.3,.32),i.add(c),mt(n,i,-9.8,5.8,-11);let u=sr(9.2,5.6,e,"screen:site");u.add(mt(u,Ce(8.2,.45,.04,e),0,2.15,.3)),u.add(mt(u,Ce(.7,.25,.04,t),-3.6,2.15,.34)),u.add(mt(u,ht(3.8,1.8,.04,.08,[...e,"soft"]),-2,.8,.28)),[[3.4,1.4],[2.8,1],[1.8,.6]].forEach(([p,h])=>u.add(mt(u,Ce(p,.12,.04,e,_t),.4+p/2,h,.3))),u.add(mt(u,Ce(1.2,.32,.04,t),1,.1,.3)),[-2.8,0,2.8].forEach((p,h)=>[-.9,-1.9].forEach((I,C)=>u.add(mt(u,ht(2.5,.8,.04,.06,(h+C)%3===0?[...e,"soft"]:e,{border:(h+C)%3===0?0:.06}),p,I,.28)))),mt(n,u,.6,6.3,-11);let d=sr(6.4,5,e,"screen:dials");[{value:.66,range:[.55,.85]},{value:.7,range:[.6,.95]},{value:.5,ticks:4,minor:0},{value:.64,centre:!0,ticks:8,minor:1,sweep:240}].forEach((p,h)=>{let I=nr(.75,[...e,"wall-dial"],{ticks:10,minor:1,...p});I.position.set(h%2?1.4:-1.4,h<2?.95:-1,.28),d.add(I)}),mt(n,d,10.2,5.8,-11);let g=sr(8,4.4,e,"screen:rocket"),A=us($s().group,{byTags:!0});A.scale.setScalar(.09),A.rotation.z=-Math.PI/2,A.position.set(-.6,0,.75),g.add(A),mt(n,g,-15,6,-5,Math.PI/2);let f=sr(6,5,e,"screen:list");for(let p=0;p<7;p++)f.add(mt(f,Ce(.18,.18,.04,p<3?t:e),-2,1.6-p*.5,.3)),f.add(mt(f,Ce(2.4+p*3%4*.3,.1,.04,e,_t),-.3+p*3%4*.15,1.6-p*.5,.3));mt(n,f,-15,6,4,Math.PI/2);let E=nr(.55,e,{value:.3,ticks:12,minor:0,sweep:360});return mt(n,E,-3.8,9.3,-10.7),Wn(n)}var Fr=(n,e,t)=>new P(n,e,t);function Rc(n=[],{score:e=.86}={}){let t=new ce;t.name="cartridge";let i=[...n,"cartridge"],r=Ce(3,.7,1.1,[...i,"cart:body"]);t.add(r);let s=Ce(3.1,.08,.3,i);Gt(s,0,-.39,0),t.add(s);let o=ht(1.5,.46,.04,.05,[...i,"cart:label"]);Gt(o,-.35,0,.55),t.add(o);for(let g=0;g<3;g++)t.add(Gt(Ce(1.1-g*.25,.03,.02,i,_t),-.48-g*.12,.12-g*.12,.6));let a=new ce;a.name="cart:tools",[-.28,.28].forEach((g,A)=>{let f=pt(.12,.3,[...i,"cart:tools"],ae,16);f.rotation.z=Math.PI/2,Gt(f,1.65,.05,g);let E=le(new br(.16,.36,16),ae,[...i,"cart:tools"]);E.rotation.z=-Math.PI/2,Gt(E,1.98,.05,g),a.add(f,E),A===0&&a.add(Gt(Ce(.08,.3,.08,[...i,"cart:tools"]),1.75,.3,g))}),t.add(a);let l=new ce;l.name="cart:plug";let c=pt(.26,.3,[...i,"cart:plug"],ae,20);c.rotation.z=Math.PI/2,Gt(c,-1.65,0,0),l.add(c),[-.1,.1].forEach(g=>{let A=pt(.04,.22,[...i,"cart:plug"],_t,8);A.rotation.z=Math.PI/2,l.add(Gt(A,-1.88,g,0))}),l.add(li([Fr(-1.82,0,0),Fr(-2.4,-.1,.1),Fr(-2.9,-.6,.5),Fr(-3.5,-.8,.9)],.07,[...i,"cart:plug","energy"])),t.add(l);let u=new ce;u.name="cart:clamp",[.55,.95].forEach(g=>{let A=Ce(.12,.84,1.24,[...i,"cart:clamp","energy"]);u.add(Gt(A,g,0,0));let f=bi(1,0,[...i,"cart:clamp"],.06);f.position.set(g,.3,.62),u.add(f)}),t.add(u);let d=nr(.32,[...i,"cart:dial"],{value:e,ticks:5,minor:1,range:[.8,1]});return d.name="cart:dial",d.rotation.x=-Math.PI/2,Gt(d,-.9,.36,0),t.add(d),t.add(li([Fr(-1.2,.36,-.3),Fr(-1.2,.7,-.3),Fr(-.7,.7,-.3),Fr(-.7,.36,-.3)],.05,i)),t}function xg(n=[],{slots:e=4,selected:t=1}={}){let i=new ce;i.name="model-bay";let r=[...n,"model-bay"],s=e*1.1+.4;i.add(Gt(Ce(s,.2,1.6,r),0,.1,0)),i.add(Gt(Ce(s,.16,1.6,r),0,2.6,0)),[-s/2+.1,s/2-.1].forEach(A=>i.add(Gt(Ce(.2,2.6,1.6,r),A,1.3,0)));for(let A=0;A<e;A++){let f=-s/2+.75+A*1.1,E=new ce;E.name=`model:${A+1}`;let p=[...r,`model:${A+1}`];E.add(Gt(Ce(.8,1.7,1.3,p),0,0,0)),E.add(Gt(ht(.5,.3,.04,.05,p),0,.5,.66)),E.add(Gt(Ce(.5,.06,.04,p,_t),0,-.1,.67)),E.add(Gt(Ce(.3,.06,.04,p,_t),-.1,-.25,.67));let h=pt(.08,.5,p,ae,10);h.rotation.x=Math.PI/2,E.add(Gt(h,0,-.55,.85)),Gt(E,f,1.15,0),i.add(E),A<e-1&&i.add(Gt(Ce(.06,2.3,1.5,r),f+.55,1.35,0))}let o=pt(.06,s-.4,r,ae,8);o.rotation.z=Math.PI/2,i.add(Gt(o,0,3,.4));let a=new ce;a.name="selector";let l=A=>-s/2+.75+A*1.1,c=[...r,"selector","energy"];a.add(Gt(Ce(.5,.36,.5,c),0,3,.4)),a.add(Gt(pt(.05,.7,c,ae,8),0,2.5,.4)),a.add(Gt(Ce(.5,.08,.2,c),0,2.15,.4)),i.add(a);let u=new ce;u.name="indicator",u.add(Gt(pt(.25,.25,[...r,"indicator"],ae,16),s/2-.5,2.8,0)),u.add(Gt(le(new vn(.2,16,10,0,Math.PI*2,0,Math.PI/2),ae,[...r,"indicator","energy"]),s/2-.5,2.92,0)),i.add(u);let d=i.getObjectByName(`model:${t+1}`),g=d.position.clone();return i.userData.set=A=>{a.position.x=l(e-1)+.9+(l(t)-l(e-1)-.9)*A,d.position.set(g.x,g.y+1.9*(1-A),g.z+.9*(1-A))},i.userData.set(1),i}var ct=(n,e,t)=>new P(n,e,t),In=ci.r,js={rocket:{"stage:1":["rocket",ue(In,150,-15),["stages"]],"stage:2":["rocket",ue(In,150,8),["stages"]],"stage:3":["rocket",ue(In*.62,150,31),["stages"]],"energy-line":["rocket",ue(In+.2,112,19),["energy"]],nozzles:["rocket",ct(0,ci.nozzleY-3.6,0),[]],moon:["moon",ct(0,0,0),["target"]],"pillar:pdlc":[null,ct(0,.3,0),["pillars"]],"pillar:platform":[null,ue(3.4,150,-2.6),["pillars"]],"pillar:measure":["rocket",ue(In,150,23),["pillars"]],"pillar:people":["rocket",ue(In+.1,160,25),["pillars"]],"part:line":["rocket",ue(In+.2,112,19),["pin:1"]],"part:bay":["rocket",ue(In,140,.5),["pin:1"]],"part:hatch":["rocket",ue(In,160,25),["pin:2"]],"part:cabin":["rocket",ue(In*.62,150,31.5),["pin:2"]],"part:bays":["rocket",ue(In,150,6),["pin:3"]],"part:conduit":["rocket",ue(In+.1,170,13.5),["pin:3"]],"part:cockpit":["rocket",ue(In*.45,150,35),["pin:4"]],"part:dials":["rocket",ue(In,140,23),["pin:4"]]},cockpit:{"inst:throughput":["inst:throughput",ct(0,1.2,.3),["instruments"]],"inst:stability":["inst:stability",ct(0,.3,.2),["instruments"]],"inst:cost":["inst:cost",ct(0,.9,.5),["instruments"]],"inst:productivity":["inst:productivity",ct(0,.5,.3),["instruments"]],"inst:experience":["inst:experience",ct(0,.14,.3),["instruments"]],seats:["seat:1",ct(-.9,4.2,0),["cabin"]],columns:[null,ct(2.4,.4,1.95),["cabin"]],hatch:[null,ct(-5.4,-2.6,1.8),["cabin"]]},classroom:{specialisation:["model",ct(0,0,0),["tiers"]],"deep-dives":["blackboard",ct(-2.4,.3,.3),["tiers"]],hackathon:["simulator",ct(0,5.6,0),["tiers"]],"self-paced":["desk:5",ct(.3,1.7,.05),["tiers"]]},mission:{"screen:site":["screen:site",ct(0,0,.3),["screens"]],"screen:flight":["screen:flight",ct(0,0,.3),["screens"]],"screen:dials":["screen:dials",ct(0,0,.3),["screens"]],"screen:rocket":["screen:rocket",ct(0,0,.3),["screens"]],"screen:list":["screen:list",ct(0,0,.3),["screens"]],console:["console:6",ct(0,3.2,-4.2),["screens"]]},engine:{capabilities:["cap:design:1",ct(0,.5,0),["capabilities"]],"cart:tools":["cartridge",ct(1.95,.05,.28),["cartridge"]],"cart:label":["cartridge",ct(-.35,0,.6),["cartridge"]],"cart:plug":["cartridge",ct(-2.9,-.6,.5),["cartridge"]],"cart:clamp":["cartridge",ct(.75,.42,0),["cartridge"]],"cart:dial":["cartridge",ct(-.9,.4,0),["cartridge"]],"bay:manual":["model:2",ct(0,.9,.65),["bay"]],"bay:selector":["selector",ct(0,3.2,.4),["bay"]],"bay:indicator":["indicator",ct(2.1,3,0),["bay"]],"bay:context":["nexus",ct(0,.4,0),["bay"]],"bay:bench":["model-bay",ct(0,.3,.9),["bay"]]},contract:{...Object.fromEntries(cs.map(n=>[n.id,[null,ue(3.1,-120+1.2*(n.from+n.to),.4),["zones"]]])),ceiling:["ceiling-block",ue(3.4,0,.9),["ceiling"]],needle:["needle",ue(2.6,0,.4),["needle"]],"ring:score":[null,ue(2.05,-96,.35),["rings"]],"ring:rule":[null,ue(1.65,-72,.35),["rings"]],"ring:ceiling":[null,ue(1.25,-48,.35),["rings"]]}},gx={"pin:1":ue(In+.6,125,14),"pin:2":ue(In+.6,178,23.5),"pin:3":ue(In+.6,160,2),"pin:4":ue(In*.5,140,34.5)};var Dc={pad:{az:150,elev:6,dist:320,k:-44,at:ct(0,16,0)},"rocket-flight":{az:120,elev:18,dist:235,k:-33,at:ct(0,30,0),roll:-34},"rocket-hero":{az:150,elev:6,dist:250,k:38,at:ct(-12,24,-30),roll:-8},"rocket-nose":{az:150,elev:18,dist:70,k:-10,at:ct(0,24,0),roll:4},"rocket-open":{az:145,elev:22,dist:130,k:-18,at:ct(0,12,0),roll:-12},"rocket-moon":{az:135,elev:-4,dist:215,k:-34,at:ct(0,30,0),roll:-24},capability:{az:205,elev:40,dist:44,k:-6,at:ue(5.2,144,0)},"model-bay":{az:210,elev:14,dist:70,k:-10,at:ct(3,-5,1)},"nose-window":{az:134,elev:2,dist:2.2,k:0,at:ue(In,134,25.1)},"cockpit-hatch":{az:262,elev:12,dist:24,k:0,at:ct(1.5,0,.2)},cockpit:{az:215,elev:34,dist:64,k:-9,at:ct(.5,-.6,1.4)},"cockpit-panel":{az:270,elev:8,dist:18.5,k:-3.6,at:ct(4.3,.95,0)},classroom:{az:135,elev:33,dist:96,k:-13,at:ct(-4,1.5,-2)},mission:{az:135,elev:33,dist:100,k:-14,at:ct(0,2,0)},"telescope-right":{az:150,elev:18,dist:16,k:-1.5,at:ct(0,.9,0),roll:8},"mission-console":{az:200,elev:22,dist:72,k:-10,at:ct(0,2,2)},"mission-wall":{az:168,elev:10,dist:46,k:0,at:ct(-3.5,6.2,-11)},contract:{az:180,elev:56,dist:34,k:0,at:ct(-3,0,0)}},_g=n=>Math.atan2(-Math.cos(n*ze),-Math.sin(n*ze));function mx(n){let e=n.getObjectByName("wheel"),t=new ce;t.name="capabilities";let i=(l,c,u)=>{l.scale.setScalar(.32),l.position.copy(ue(c,u,-.16)),l.rotation.y=_g(u),t.add(l)};Object.entries({discover:2,design:3,develop:3,deploy:2,deepen:2}).forEach(([l,c],u)=>{for(let d=0;d<c;d++){let g=Rc(["capabilities",`cap:${l}`]);g.name=`cap:${l}:${d+1}`,i(g,Xt.rOut+.3,yn(u)+(d-(c-1)/2)*13)}});let s=Rc(["capabilities","cap:drop"]);s.name="cap:drop:1",i(s,Rt.rOut+.3,(Rt.from+Rt.to)/2),e.add(Wn(t));let o=Wn(Rc(["cartridge"]));o.position.copy(ue(Xt.rOut+2.6,yn(2),.15)),o.rotation.y=_g(yn(2)),e.add(o);let a=xg(["bay"],{selected:1});return a.scale.setScalar(1.05),a.position.set(5.4,-1.1,2.4),a.rotation.y=-.45,(n.getObjectByName("layer:L3")||n).add(a),{cartridges:t,cartridge:o,bay:a}}var bg=[Ws({name:"rocket",pose:{separate:{default:0},open:{default:0}},points:js.rocket,build(){let n=$s(),e=hg(),t=dg(7);t.position.set(-40,62,-95);let i=new ce;return i.add(n.group,e,t),{group:i,parts:{rocket:n.group,pad:e,moon:t},update:r=>Ag(n,r),finish(){Object.entries(gx).forEach(([r,s])=>{let o=as(r.split(":")[1],[r,"pins"],"label-pin");o.position.copy(s),n.group.add(o)})}}}}),Ws({name:"cockpit",points:js.cockpit,build:()=>({group:yg()})}),Ws({name:"classroom",points:js.classroom,build:()=>({group:Ig()})}),Ws({name:"mission",points:js.mission,build:()=>({group:Cg()})}),Ws({name:"contract",pose:{score:{default:0,scale:100},rule:{default:100,scale:100},ceiling:{default:100,scale:100},rings:{list:!0}},points:js.contract,build(){let n=pg({score:0,rule:100,ceiling:100});return{group:n,update:(e,t)=>n.userData.set(e,t.rings)}}})],vg={set:"rocket",points:js.engine,pose:{select:{default:1}},build(n){let e=mx(n);return{parts:e,update:t=>e.bay.userData.set(t.select)}}};var Lc=(n,e,t)=>new P(n,e,t),Qc={hero:En(135,22,29,ai(135,0,-1.4),10),"hero-right":En(135,22,35.5,ai(135,-6,-1.4),10),"top-right":En(165,62,31,ai(165,-3.4,.4)),nexus:En(150,30,17,Lc(0,.6,0),6),"nexus-right":En(150,30,17,ai(150,-1.6,.6),6),"top-wide":En(165,80,34,Lc(0,0,0)),"nexus-top":En(165,88,11,Lc(0,0,0)),telescope:En(150,18,16,Lc(0,.9,0),8),"telescope-left":En(150,18,16,ai(150,1.5,.9),8),side:En(210,18,51,ai(210,.5,-6.8)),exploded:En(200,20,47,ai(200,0,-7.5),36),"exploded-left":En(200,20,54,ai(200,-2,-6.6),-32)};function Ex(n){if(n==="drop")return En((Rt.from+Rt.to)/2,40,14,Vc());let e=yn(_i.findIndex(t=>t.id===n));return En(e,42,23,ue(.6,e,-.8),4)}function yx(n){return En(210,20,34,ai(210,-3.2,n),10)}function Ix(n){return En(210,34,42,ai(210,-3.8,n/2),10)}var Vg={phase:n=>Ex(n),band:(n,e)=>yx(e.bandMid[n]),"band-high":(n,e)=>Ix(e.bandMid[n]),spine:()=>En(on.angle+20,12,30,ue(on.r,on.angle,-8),20)};var Mg=n=>n.split(",").map(e=>e.trim()).filter(Boolean),na=n=>n!==""&&Number.isFinite(Number(n)),Nc=n=>na(n)&&Number(n)>=0&&Number(n)<=1,dh=n=>na(n)&&Number(n)>=0&&Number(n)<=100,Sg={shotKinds(n){let e=n.phases.map(i=>i.id),t=n.bands.map(i=>i.id);return{phase:i=>e.includes(i),band:i=>t.includes(i),"band-high":i=>t.includes(i),spine:i=>i===""}},shotNames:()=>[...Object.keys(Qc),...Object.keys(Dc)],anchor(n){let e=n.phases.map(i=>i.id),t=n.bands.map(i=>i.id);return i=>{let[r,s]=i.split(":");return["spine","nexus","screen"].includes(i)?!0:r==="phase"?e.includes(s):r==="band"?t.includes(s):r==="rim"&&na(s)}},attributes(n){let e=n.phases.map(s=>s.id),t=n.bands.map(s=>s.id),i=n.shapes.map(s=>s.name),r=["wheel","nexus","bands","none","rocket","pad","moon","cartridges","cartridge","bay"];return{"data-explode":{check:Nc,doc:"0\u20131: the bands pulled apart"},"data-telescope":{check:Nc,beat:!0,doc:"0\u20131: the Nexus tubes raised (a beat may set it)"},"data-split":{check:s=>t.includes(s),doc:"band id: that band lifted out of the stack"},"data-pulse-band":{check:s=>t.includes(s),beat:!0,doc:"band id: the energy wave lights only that band's height"},"data-idea":{check:s=>["run","drop"].includes(s)||e.includes(s)||i.includes(s)||na(s),doc:"phase id | shape name | angle | run (travels its track) | drop: where the Idea goes"},"data-idle":{check:s=>s==="",doc:"flag: the wheel and core turn slowly"},"data-parts":{check:s=>Mg(s).every(o=>r.includes(o)),doc:"which parts are in place: wheel, nexus, bands (none: no engine); on a set, its parts"},"data-separate":{check:Nc,beat:!0,doc:"rocket set, 0\u20131: the stages apart"},"data-open":{check:Nc,beat:!0,doc:"rocket set, 0\u20131: the fuselage open"},"data-score":{check:dh,beat:!0,doc:"contract set, 0\u2013100: the needle"},"data-rule":{check:dh,beat:!0,doc:"contract set, 0\u2013100: the rule ring"},"data-ceiling":{check:dh,beat:!0,doc:"contract set, 0\u2013100: the ceiling"},"data-rings":{check:s=>Mg(s).every(o=>["score","rule","ceiling"].includes(o)),beat:!0,doc:"contract set: the rings on show"},"data-select":{check:na,beat:!0,doc:"rocket set: the model bay's selected slot"}}}};var Cx=.06,xx=24,_x=(n,e)=>n===void 0||n===""?e:Number(n);function bx(n){if(!n||n==="run")return null;if(n==="drop")return Ys(4);let e=_i.findIndex(r=>r.id===n);if(e>=0)return yn(e);let t=jo.find(r=>r.name===n);if(t)return t.drop?Ys(4):t.angle;let i=Number(n);return Number.isFinite(i)?i:null}var fh=Yf({name:"pdlc",camera:({sets:n})=>({fov:22,near:n?.5:.1,far:n?2e3:300}),roles:{idea:"energy","level:team":"energy",energy:"energy",accent:"accent",nexus:"soft",soft:"soft","phase:*":"part"},create:(n,e)=>lg(n,e),defaults:Bc,stopState(n){let e=Bc();e.explode=Number(n.explode||0),e.telescope=Number(n.telescope||0),n.split&&(e.split[n.split]=1);let t=n.parts?qn(n.parts):Object.keys(e.presence);return Object.keys(e.presence).forEach(i=>e.presence[i]=t.includes(i)?1:0),e},enter(n,e,t,{forward:i}){let r=bx(n.data.idea),s=r===null?e.idea:r;i&&s<e.idea-.01&&(s+=360*Math.ceil((e.idea-s)/360)),!i&&s>e.idea+.01&&(s-=360*Math.ceil((s-e.idea)/360)),t.idea=s},beatState(n,e,t){let i=_x(e.telescope,t.state.telescope);return n.telescope!==i?{telescope:i}:null},holdOnBeat:["idea"],shots:Qc,shotKinds:Vg,defaultShot:"hero",anchor(n,e){let[t,i]=(n||"").split(":");return t==="phase"&&i==="drop"?Vc(.4):t==="phase"?ue(Xt.rOut+.9,yn(_i.findIndex(r=>r.id===i)),.4):t==="band"?ue(cn.rOut+1.2,90,e.bandMid[i]):t==="spine"?ue(on.r+.8,on.angle,-2.2):t==="rim"?ue(Xt.rOut+1.2,Number(i),.6):t==="nexus"?new P(0,1.4,0):new P(0,0,0)},pulseBand(n,e){let t=Tr.find(r=>r.id===n);if(!t||!e)return[-1e3,1e3];let i=t.layers.map(r=>e.layerY[r.id]);return[Math.min(...i)-.3,Math.max(...i)+.45]},motion(n){let e=0,t=0;return{tick(i,r,s){let o=s?0:Cx,a=r&&r.data.idle!==void 0;a?e+=o*i:(e=Math.atan2(Math.sin(e),Math.cos(e)),e=Math.abs(e)<1e-4?0:e+(0-e)*Math.min(1,i*3));let l=o>0&&(e!==0||a);n.spin(e);let c=r&&r.data.idea==="run";return c&&(t+=(s?0:xx)*i),l||!s&&c},adjust(i){i.idea+=t},after(i,r){n.flashGates(i.idea,r)},reset(){t=0}}},lists:()=>({sections:ZA,questions:KA,mention:eh}),pageLists(n,e){let t=Hp(n,e);return{...t,questions:t.concerns,mention:e?.mention??(n==="fr"?ji.mention:eh)}},sets:{defs:bg,shots:Dc,attach:vg,leads:()=>jA,defaultSet:"rocket"},schema:Sg,debug:{BANDS:Tr}});var wg={scene:"src/scene.js",entry:"src/main.js",bundle:"dist/deck.js",pages:[{name:"en",src:"index.html",out:"../../dist/aixpdlc-programme-rollout.html",lang:"en"},{name:"fr",src:"index.fr.html",out:"../../dist/aixpdlc-programme-rollout.fr.html",lang:"fr",parity:"index.html"}],parityIgnore:["data-crumb","data-source"],hud:{crumb:!0,progress:!0,questions:!1,source:!0,version:!0,theme:!0,fullscreen:!0},sets:{portals:[{sets:["rocket","cockpit"],shots:["nose-window","cockpit-hatch"]}],pairs:[{sets:["classroom","mission"],pivot:-10.8}]},copy:{banned:[{pattern:"\\bG(?:0|[7-9])\\b",why:"phase gates run G1 to G6, no other G numbering"},{pattern:"\\b(?:Purpose|Process) register",why:"the Nexus registers are Knowledge, Intent, Contracts, Operations"}],figures:"\\d+(?:[.,]\\d+)?\\s?(?:%|\xD7)"},docs:{attributes:"docs/attributes.md",ignore:[]},qa:{viewports:[{w:1920,h:1080},{w:1440,h:900},{w:1366,h:768},{w:844,h:390,phone:!0}],hud:["hud-nav","hud-logo","hud-footer","hud-theme","hud-fullscreen","hud-step"],diffThreshold:24}};function Eh(n){return typeof n=="number"?n:typeof n=="string"?n.split(":").reverse().map(parseFloat).reduce((e,t,i)=>e+t*Math.pow(60,i)):void 0}function Dg(n,e){let t;return function(...i){clearTimeout(t),t=setTimeout(()=>n.apply(this,i),e)}}function Lg(n,e){let t=!0;return function(...i){t&&(t=!1,n.apply(this,i),setTimeout(()=>t=!0,e))}}function yh(n){return{name:typeof n?.name=="string"?n.name:"Error",message:typeof n?.message=="string"?n.message:String(n)}}var vx=/^#[0-9a-f]{6}$/,Vx=/^#[0-9a-f]{3}$/;function Pr(n,e=void 0){if(typeof n!="string")return e;let t=n.trim().toLowerCase();return vx.test(t)?t:Vx.test(t)?`#${t[1]}${t[1]}${t[2]}${t[2]}${t[3]}${t[3]}`:e}function or(n,e,t){return[e[0]+n*(t[0]-e[0]),e[1]+n*(t[1]-e[1]),e[2]+n*(t[2]-e[2])]}function ar(n){let[e,t,i]=Sx(n).map(wx),r=.4122214708*e+.5363325363*t+.0514459929*i,s=.2119034982*e+.6806995451*t+.1073969566*i,o=.0883024619*e+.2817188376*t+.6299787005*i,a=Math.cbrt(r),l=Math.cbrt(s),c=Math.cbrt(o);return[.2104542553*a+.793617785*l-.0040720468*c,1.9779984951*a-2.428592205*l+.4505937099*c,.0259040371*a+.7827717662*l-.808675766*c]}function Ih(n){let e=ph(n);if(Rg(e))return Tg(e);let[t,i,r]=Mx(n),s=0,o=i,a=[t,0,r];for(let l=0;l<24;l+=1){let c=(s+o)/2,u=[t,c,r],d=ph(Bg(u));Rg(d)?(s=c,a=u):o=c}return Tg(ph(Bg(a)))}function ph(n){let e=Qg(n[0],0,1),t=n[1],i=n[2],r=e+.3963377774*t+.2158037573*i,s=e-.1055613458*t-.0638541728*i,o=e-.0894841775*t-1.291485548*i,a=r**3,l=s**3,c=o**3,u=4.0767416621*a-3.3077115913*l+.2309699292*c,d=-1.2684380046*a+2.6097574011*l-.3413193965*c,g=-.0041960863*a-.7034186147*l+1.707614701*c;return[gh(u),gh(d),gh(g)]}function Mx([n,e,t]){return[n,Math.hypot(e,t),Math.atan2(t,e)]}function Bg([n,e,t]){return[n,e*Math.cos(t),e*Math.sin(t)]}function Sx(n){return[Number.parseInt(n.slice(1,3),16)/255,Number.parseInt(n.slice(3,5),16)/255,Number.parseInt(n.slice(5,7),16)/255]}function Pc(n,e,t){return`#${mh(n)}${mh(e)}${mh(t)}`}function Tg(n){return Pc(n[0]*255,n[1]*255,n[2]*255)}function wx(n){return n<=.04045?n/12.92:((n+.055)/1.055)**2.4}function gh(n){return n<=.0031308?n*12.92:1.055*n**(1/2.4)-.055}function Rg([n,e,t]){return n>=0&&n<=1&&e>=0&&e<=1&&t>=0&&t<=1}function Qg(n,e,t){return Math.max(e,Math.min(t,n))}function mh(n){return Math.round(Qg(n,0,255)).toString(16).padStart(2,"0")}var Fc=class{log(...e){}debug(...e){}info(...e){}warn(...e){}error(...e){}},ia=class{constructor(e,t){this.logger=e,this.prefix=t}log(e,...t){this.logger.log(`${this.prefix}${e}`,...t)}debug(e,...t){this.logger.debug(`${this.prefix}${e}`,...t)}info(e,...t){this.logger.info(`${this.prefix}${e}`,...t)}warn(e,...t){this.logger.warn(`${this.prefix}${e}`,...t)}error(e,...t){this.logger.error(`${this.prefix}${e}`,...t)}};var ra=class{constructor(e=1){this.speed=e,this.startTime=performance.now()}getTime(){return this.speed*(performance.now()-this.startTime)}setTime(e){this.startTime=performance.now()-e/this.speed}},As=class{constructor(){}getTime(e){}setTime(e){}},vi=class n{constructor(e,t){this.input=typeof e.next=="function"?e:e[Symbol.iterator](),this.xfs=t??[]}map(e){return this.transform(Bx(e))}flatMap(e){return this.transform(Tx(e))}filter(e){return this.transform(Rx(e))}take(e){return this.transform(Dx(e))}drop(e){return this.transform(Lx(e))}transform(e){return new n(this.input,this.xfs.concat([e]))}multiplex(e,t){return new n(new bh(this[Symbol.iterator](),e[Symbol.iterator](),t))}toArray(){return Array.from(this)}[Symbol.iterator](){let e=0,t=[],i=!1,r=Qx(this.xfs,s=>t.push(s));return{next:()=>{for(e===t.length&&(t=[],e=0);t.length===0;){let s=this.input.next();if(s.done)break;r.step(s.value)}return t.length===0&&!i&&(r.flush(),i=!0),t.length>0?{done:!1,value:t[e++]}:{done:!0}}}}};function Bx(n){return e=>t=>{e(n(t))}}function Tx(n){return e=>t=>{n(t).forEach(e)}}function Rx(n){return e=>t=>{n(t)&&e(t)}}function Dx(n){let e=0;return t=>i=>{e<n&&t(i),e+=1}}function Lx(n){let e=0;return t=>i=>{e+=1,e>n&&t(i)}}function Qx(n,e){return n.reverse().reduce((t,i)=>{let r=Ng(i(t.step));return{step:r.step,flush:()=>{r.flush(),t.flush()}}},Ng(e))}function Ng(n){return typeof n=="function"?{step:n,flush:()=>{}}:n}var bh=class{constructor(e,t,i){this.left=e,this.right=t,this.comparator=i}[Symbol.iterator](){let e,t;return{next:()=>{if(e===void 0&&this.left!==void 0){let i=this.left.next();i.done?this.left=void 0:e=i.value}if(t===void 0&&this.right!==void 0){let i=this.right.next();i.done?this.right=void 0:t=i.value}if(e===void 0&&t===void 0)return{done:!0};if(e===void 0){let i=t;return t=void 0,{done:!1,value:i}}else if(t===void 0){let i=e;return e=void 0,{done:!1,value:i}}else if(this.comparator(e,t)){let i=e;return e=void 0,{done:!1,value:i}}else{let i=t;return t=void 0,{done:!1,value:i}}}}}};async function Nx(n,e){return Px(kx(await Fx(n),e))}async function Fx(n){let{parser:e,encoding:t="utf-8"}=n,i=await Ux(n);return await e(i,{encoding:t})}function Px(n){let e={start:0},t=n.events.filter(i=>i[1]==="m").map(i=>[i[0],i[2].label]);return{cols:n.cols,rows:n.rows,theme:n.theme,duration:n.duration,effectiveStartAt:n.effectiveStartAt,markers:t,segments:[e],async loadSegment(i){if(i!==0)throw new Error("unknown recording segment");return{snapshot:{cols:n.cols,rows:n.rows,init:""},events:n.events}}}}async function Ux({url:n,data:e,fetchOpts:t={}}){if(typeof n=="string")return await Fg(n,t);if(Array.isArray(n))return await Promise.all(n.map(i=>Fg(i,t)));if(e!==void 0){typeof e=="function"&&(e=e()),e instanceof Promise||(e=Promise.resolve(e));let i=await e;return typeof i=="string"||i instanceof ArrayBuffer?new Response(i):i}else throw new Error("failed fetching recording file: url/data missing in src")}async function Fg(n,e){let t=await fetch(n,e);if(!t.ok)throw new Error(`failed fetching recording from ${n}: ${t.status} ${t.statusText}`);return t}function kx(n,{startAt:e=0,idleTimeLimit:t,inputOffset:i,markers:r}){let{events:s}=n;s instanceof vi||(s=new vi(s)),e=e*1e3,t=t??n.idleTimeLimit,t=t!==void 0?t*1e3:1/0,i=i!==void 0?i*1e3:void 0;let o={offset:0};if(s=s.map(Gx(t,e,o)),r!==void 0&&(r=new vi(r).map(Ox),s=s.filter(c=>c[1]!=="m").multiplex(r,(c,u)=>c[0]<u[0])),s=s.map(Hx()),s=s.toArray(),i!==void 0&&(s=s.map(c=>c[1]==="i"?[c[0]+i,c[1],c[2]]:c),s.sort((c,u)=>c[0]-u[0])),s.length===0)throw new Error("recording is missing events");let a=s[s.length-1][0],l=e-o.offset;return{...n,events:s,duration:a,effectiveStartAt:l}}function Ox(n){return typeof n=="number"?[n*1e3,"m",""]:[n[0]*1e3,"m",n[1]]}function Gx(n,e,t){let i=0,r=0;return function(s){let a=s[0]-i-n;return i=s[0],a>0&&(r+=a,s[0]<e&&(t.offset+=a)),[s[0]-r,s[1],s[2]]}}function Hx(){let n=0;return function(e){return e[1]==="m"?[e[0],e[1],{index:n++,time:e[0],label:e[2]}]:e}}function Gc(n){let e=Pr(n.foreground),t=Pr(n.background),i=n.palette;if(i===void 0||!e||!t||i.length<8)return;let r=[],s=Math.min(i.length,16);for(let o=0;o<s;o+=1){let a=Pr(i[o]);if(!a)return;r.push(a)}for(let o=r.length;o<16;o+=1)r.push(r[o-8]);return{foreground:e,background:t,palette:r}}function zx(n,e={}){return Wx(n,e),qx(n,e)}async function qx(n,{startAt:e=0}){let t=await Pg(n.url,n.fetchOpts??{}),i;try{i=await t.json()}catch(l){throw new Error(`failed parsing segmented recording index from ${n.url}: ${l.message}`)}Yx(i);let r=i.duration*1e3,s=(i.markers??[]).map(([l,c])=>[l*1e3,c]),o=i.segments.map(l=>({start:l.start*1e3,url:Kx(l.url,t.url||n.url)})),a={cols:i.term.cols,rows:i.term.rows,theme:Xx(i.term.theme),duration:r,effectiveStartAt:Math.min(Math.max(e*1e3,0),r),markers:s,segments:o,async loadSegment(l){if(!Number.isInteger(l)||l<0||l>=o.length)throw new Error("unknown recording segment");let c=o[l],u=await Pg(c.url,n.fetchOpts??{}),d;try{d=await u.json()}catch(g){throw new Error(`failed parsing recording segment from ${c.url}: ${g.message}`)}return Jx(a,l,d)}};return a}function Wx(n,{idleTimeLimit:e,markers:t}){if(typeof n.url!="string")throw new Error("segmented recording source requires a URL");let i=[];e!==void 0&&i.push("idleTimeLimit"),t!==void 0&&i.push("markers");for(let r of["inputOffset","parser","encoding"])Object.hasOwn(n,r)&&i.push(r);if(i.length>0)throw new Error(`segmented recordings do not support option: ${i.join(", ")}`)}function Yx(n){if(n?.version!==1)throw new Error(`unsupported segmented recording version: ${JSON.stringify(n?.version)}`);if(Uc(n.duration,"recording duration"),Wg(n.term,"recording terminal"),!Array.isArray(n.segments)||n.segments.length===0)throw new Error("segmented recording index is missing segments");let e=-1;if(n.segments.forEach((i,r)=>{if(Uc(i?.start,`segment ${r} start`),typeof i?.url!="string"||i.url.length===0)throw new Error(`segment ${r} is missing its URL`);if(r===0&&i.start!==0)throw new Error("first segment must start at 0");if(r>0&&(i.start<=e||i.start>=n.duration))throw new Error(`segment ${r} start must be strictly increasing and before duration`);e=i.start}),n.markers!==void 0&&!Array.isArray(n.markers))throw new Error("segmented recording markers must be an array");let t=-1;for(let[i,r]of(n.markers??[]).entries()){if(!Array.isArray(r)||r.length!==2||typeof r[1]!="string")throw new Error(`invalid marker ${i} in segmented recording index`);if(Uc(r[0],`marker ${i} time`),r[0]<t||r[0]>n.duration)throw new Error(`marker ${i} time is out of order or range`);t=r[0]}}function Jx(n,e,t){let i=t?.snapshot;if(Wg(i,`segment ${e} snapshot`),typeof i.init!="string")throw new Error(`segment ${e} snapshot init must be a string`);if(!Array.isArray(t.events)||t.events.length===0)throw new Error(`segment ${e} is missing events`);let r=n.segments[e].start,s=n.segments[e+1]?.start??n.duration,o=-1,a=n.markers.findIndex(([c])=>c>=r);a===-1&&(a=n.markers.length);let l=t.events.map((c,u)=>{if(!Array.isArray(c)||c.length!==3||typeof c[1]!="string")throw new Error(`invalid event ${u} in segment ${e}`);let d=c[0]*1e3;if(Uc(d,`event ${u} time in segment ${e}`,!0),d<o||d<r||(e+1<n.segments.length?d>=s:d>s))throw new Error(`event ${u} time is out of range in segment ${e}`);if(o=d,c[1]==="m"){if(typeof c[2]!="string")throw new Error(`marker event ${u} in segment ${e} must have a string label`);return[d,"m",{index:a++,time:d,label:c[2]}]}return[d,c[1],c[2]]});if(e>0&&l[0][0]!==r)throw new Error(`segment ${e} first event must match its start`);if(e===n.segments.length-1&&l[l.length-1][0]!==n.duration)throw new Error("final segment event must match recording duration");return{snapshot:{cols:i.cols,rows:i.rows,init:i.init},events:l}}async function Pg(n,e){let t=await fetch(n,e);if(!t.ok)throw new Error(`failed fetching recording from ${n}: ${t.status} ${t.statusText}`);return t}function Uc(n,e,t=!1){if(!Number.isFinite(n)||n<0)throw new Error(`${e} must be a finite non-negative ${t?"millisecond":"second"} value`)}function Wg(n,e){if(!Number.isInteger(n?.cols)||n.cols<=0||!Number.isInteger(n?.rows)||n.rows<=0)throw new Error(`${e} must have positive integer cols and rows`)}function Xx(n){return Gc({foreground:n?.fg,background:n?.bg,palette:typeof n?.palette=="string"?n.palette.split(":"):void 0})}function Kx(n,e){return new URL(n,new URL(e,globalThis.location?.href??"http://localhost/")).href}function Zx(n,{dispatch:e,logger:t},{speed:i,idleTimeLimit:r,startAt:s,preload:o,loop:a,poster:l,markers:c,pauseOnMarkers:u,cols:d,rows:g,audioUrl:A}){let f={COLD:"cold",LOADING:"loading",READY_INITIAL:"ready.initial",READY_PAUSED:"ready.paused",READY_STARTING:"ready.starting",READY_PLAYING:"ready.playing",READY_BUFFERING_WHILE_PAUSED:"ready.buffering.whilePaused",READY_BUFFERING_TO_RESUME:"ready.buffering.toResume",READY_ENDED:"ready.ended",FAILED:"failed",STOPPED:"stopped"},E={INIT_REQUESTED:"initRequested",PLAY_REQUESTED:"playRequested",DEFERRED_PLAY_READY:"deferredPlayReady",PAUSE_REQUESTED:"pauseRequested",SEEK_REQUESTED:"seekRequested",STEP_REQUESTED:"stepRequested",STOP_REQUESTED:"stopRequested",LOAD_SUCCEEDED:"loadSucceeded",LOAD_FAILED:"loadFailed",PLAYBACK_START_CONFIRMED:"playbackStartConfirmed",PLAYBACK_START_REJECTED:"playbackStartRejected",PLAYBACK_ENDED:"playbackEnded",AUDIO_WAITING:"audioWaiting",AUDIO_PLAYING:"audioPlaying",SEGMENT_WAITING:"segmentWaiting",SEGMENT_READY:"segmentReady",MARKER_REACHED:"markerReached"},p={PLAY:"play",SEEK:"seek"},h=(n.minFrameTime??1/60)*1e3,I=()=>performance.now()*i,C=f.COLD,x=[],b=!1,m={recording:void 0,segmentIndex:void 0,segment:void 0,segmentCache:new Map,positionGeneration:0,markers:void 0,duration:void 0,effectiveStartAt:void 0,recordingEventTimeoutId:void 0,nextEventIndex:0,lastEventTime:0,startTime:void 0,pauseElapsedTime:void 0,playCount:0,waitingTimeout:void 0,loadingTimeout:void 0,audioCtx:void 0,audioElement:void 0,audioSeekable:!1,loaded:void 0,posterVisible:!1,posterRenderableAfterLoad:l!==void 0,failureError:null,segmentWaiting:!1};function y(k=C){return k===f.READY_BUFFERING_WHILE_PAUSED||k===f.READY_BUFFERING_TO_RESUME}function _(){return a===!0||typeof a=="number"&&m.playCount<a}function w(k){return m.loaded===void 0&&(m.loaded=H(k),m.loaded.catch(()=>{})),m.loaded}function S(k,Me,Ie={}){switch(Me){case E.INIT_REQUESTED:if(k===f.COLD){if(o||l?.type=="npt")return{nextState:f.LOADING,action:()=>w()};if(l?.type=="text")return{nextState:k,action:()=>W()}}return{nextState:k};case E.LOAD_SUCCEEDED:return k!==f.LOADING?{nextState:k}:{nextState:f.READY_INITIAL,action:()=>{e("metadata",{duration:m.duration/1e3,markers:m.markers.map(([Qe,$e])=>[Qe/1e3,$e]),hasAudio:Ie.hasAudio}),xe(m.segment),K()}};case E.LOAD_FAILED:return k!==f.LOADING?{nextState:k}:{nextState:f.FAILED,action:()=>{m.failureError=Ie.error,e("error",yh(Ie.error))}};case E.PLAY_REQUESTED:return k===f.COLD?{nextState:f.LOADING,action:()=>(Ae(),e("play"),w().then(()=>V(E.DEFERRED_PLAY_READY)))}:k===f.READY_INITIAL||k===f.READY_PAUSED||k===f.READY_ENDED?{nextState:f.READY_STARTING,action:()=>(e("play"),Ae(),ot(p.PLAY))}:k===f.READY_BUFFERING_WHILE_PAUSED?{nextState:f.READY_BUFFERING_TO_RESUME,action:()=>(e("play"),m.segmentWaiting?!0:m.audioElement?m.audioElement.play().catch(Qe=>{throw V(E.PLAYBACK_START_REJECTED),Qe}):!0)}:k===f.READY_BUFFERING_TO_RESUME||k===f.READY_PLAYING?{nextState:k,action:()=>(e("play"),!0)}:{nextState:k};case E.DEFERRED_PLAY_READY:return k===f.READY_INITIAL?{nextState:f.READY_STARTING,action:()=>(Ae(),ot(p.PLAY))}:{nextState:k};case E.PLAYBACK_START_CONFIRMED:return k!==f.READY_STARTING?{nextState:k}:{nextState:f.READY_PLAYING,action:()=>(Z(),Ie.reason===p.SEEK?e("seeked"):e("playing"),!0)};case E.PLAYBACK_START_REJECTED:return k===f.READY_STARTING?{nextState:f.READY_PAUSED}:k===f.READY_BUFFERING_TO_RESUME?{nextState:f.READY_BUFFERING_WHILE_PAUSED}:{nextState:k};case E.PLAYBACK_ENDED:return k!==f.READY_PLAYING?{nextState:k}:_()?{nextState:f.READY_PLAYING,action:dr}:{nextState:f.READY_ENDED,action:Ui};case E.AUDIO_WAITING:return k===f.READY_PLAYING?{nextState:f.READY_BUFFERING_TO_RESUME,action:()=>{t.debug("pausing session playback"),at(),Mt()}}:k===f.READY_BUFFERING_WHILE_PAUSED||k===f.READY_BUFFERING_TO_RESUME?{nextState:k,action:Mt}:{nextState:k};case E.AUDIO_PLAYING:return m.segmentWaiting?{nextState:k}:k===f.READY_BUFFERING_TO_RESUME?{nextState:f.READY_PLAYING,action:()=>{t.debug("resuming session playback"),kt(),Z(),e("playing")}}:k===f.READY_BUFFERING_WHILE_PAUSED?{nextState:f.READY_PAUSED,action:()=>{kt()}}:{nextState:k};case E.SEGMENT_WAITING:return k===f.READY_PLAYING?{nextState:f.READY_BUFFERING_TO_RESUME,action:()=>{m.segmentWaiting=!0,qe(Ie.time),Mt(),m.audioElement&&m.audioElement.pause()}}:{nextState:k};case E.SEGMENT_READY:return m.segmentWaiting=!1,k===f.READY_BUFFERING_TO_RESUME?{nextState:k,action:gt}:k===f.READY_BUFFERING_WHILE_PAUSED?{nextState:f.READY_PAUSED,action:kt}:{nextState:k};case E.PAUSE_REQUESTED:return k===f.READY_PLAYING?{nextState:f.READY_PAUSED,action:Ee}:k===f.READY_BUFFERING_TO_RESUME?{nextState:f.READY_BUFFERING_WHILE_PAUSED,action:()=>(m.audioElement&&m.audioElement.pause(),!0)}:{nextState:k,action:()=>!0};case E.SEEK_REQUESTED:{if(k===f.COLD)return{nextState:f.LOADING,action:()=>w(typeof Ie.where=="number"?Ie.where*1e3:void 0).then(()=>T(Ie.where))};if(y(k)&&!m.segmentWaiting)return{nextState:k,action:()=>!1};if(k!==f.READY_INITIAL&&k!==f.READY_PAUSED&&k!==f.READY_ENDED&&k!==f.READY_PLAYING&&k!==f.READY_BUFFERING_WHILE_PAUSED&&k!==f.READY_BUFFERING_TO_RESUME)return{nextState:k};let Qe=Ie.seekOperation;return Qe.noOp?{nextState:k,action:()=>!1}:{nextState:Qe.reachedEnd?f.READY_ENDED:k===f.READY_PLAYING||k===f.READY_BUFFERING_TO_RESUME?f.READY_STARTING:f.READY_PAUSED,action:()=>(Ae(),Ue(Qe,k))}}case E.STEP_REQUESTED:return k===f.COLD?{nextState:f.LOADING,action:()=>w().then(()=>Q(E.STEP_REQUESTED,Ie))}:k===f.READY_PLAYING||y(k)?{nextState:k}:k!==f.READY_INITIAL&&k!==f.READY_PAUSED&&k!==f.READY_ENDED?{nextState:k}:{nextState:k,action:()=>it(Ie.n)};case E.MARKER_REACHED:return k!==f.READY_PLAYING?{nextState:k}:u?{nextState:f.READY_PAUSED,action:()=>($(Ie.data),Ee(Ie.time))}:{nextState:k,action:()=>$(Ie.data)};case E.STOP_REQUESTED:return{nextState:f.STOPPED,action:ki};default:return{nextState:k}}}function B(k,Me={}){x.push({event:k,payload:Me})}function U(k,Me={}){let Ie=C,{nextState:Qe,action:$e}=S(Ie,k,Me);return Qe!==C&&(C=Qe),$e?.()}function N(k){m.failureError||C===f.STOPPED||(x.length=0,m.segmentWaiting=!1,kr(),m.audioElement&&m.audioElement.pause(),m.failureError=k,C=f.FAILED,e("error",yh(k)))}function R(){if(m.failureError)throw m.failureError;if(C===f.STOPPED)throw new Error("driver has been stopped")}function Q(k,Me={}){return R(),V(k,Me)}function V(k,Me={}){if(!(m.failureError||C===f.STOPPED)){if(b)throw new Error("re-entrant sendDriverEvent() is not allowed during queue processing");b=!0;try{let Ie=U(k,Me);for(;x.length>0;){let Qe=x.shift();U(Qe.event,Qe.payload)}return Ie}catch(Ie){throw N(Ie),Ie}finally{b=!1,x.length=0}}}function L(k,Me={}){return b?(B(k,Me),!0):V(k,Me)}function z(){return Q(E.INIT_REQUESTED)}async function H(k){let Me=m.positionGeneration;m.loadingTimeout=setTimeout(()=>{e("loading")},3e3);try{let Ie=$x(n,{idleTimeLimit:r,startAt:s,markers:c,inputOffset:n.inputOffset}),Qe=X(A).catch(Be=>(t.warn(`audio load failed: ${Be.message}`),!1)),$e=await Ie;if(Me!==m.positionGeneration)return!1;m.recording=$e,m.duration=$e.duration,m.effectiveStartAt=$e.effectiveStartAt,m.markers=$e.markers;let Zt=k??(l?.type==="npt"?l.value*1e3:m.effectiveStartAt),dn=Ug($e,Zt??0),Mn=await Y(dn,!0);if(Me!==m.positionGeneration)return!1;ve(dn,Mn);let fr=await Qe;if(Me!==m.positionGeneration)return!1;V(E.LOAD_SUCCEEDED,{hasAudio:fr})}catch(Ie){throw L(E.LOAD_FAILED,{error:Ie}),Ie}finally{Zn()}}async function X(k){return k?(m.audioElement=await jx(k),m.audioSeekable=!Number.isNaN(m.audioElement.duration)&&m.audioElement.duration!==1/0&&m.audioElement.seekable.length>0&&m.audioElement.seekable.end(m.audioElement.seekable.length-1)===m.audioElement.duration,m.audioSeekable?(m.audioElement.addEventListener("playing",G),m.audioElement.addEventListener("waiting",v)):t.warn(`audio is not seekable - you must enable range request support on the server providing ${m.audioElement.src} for audio seeking to work`),!0):!1}function K(){m.posterRenderableAfterLoad&&(l.type=="npt"?Ve(l.value*1e3,!1,!1):l.type=="text"&&de(l.value),m.posterVisible=!0)}function Ae(){m.posterVisible&&de("\x1Bc"),m.posterVisible=!1,m.posterRenderableAfterLoad=!1}function ve(k,Me){m.segmentIndex=k,m.segment=Me,m.nextEventIndex=0,m.lastEventTime=m.recording.segments[k].start}function Y(k,Me=!1){let Ie=m.segmentCache.get(k);return Ie===void 0&&(Ie={},Ie.promise=m.recording.loadSegment(k).then(Qe=>(m.segmentCache.get(k)===Ie&&(Ie.data=Qe),Qe),Qe=>{throw m.segmentCache.get(k)===Ie&&m.segmentCache.delete(k),Me||t.warn(`segment prefetch failed: ${Qe.message}`),Qe}),m.segmentCache.set(k,Ie),Me||Ie.promise.catch(()=>{})),Ie.promise}async function ge(k,Me,Ie){m.segmentCache.get(k)?.data===void 0&&Ie?.();try{return await Y(k,!0)}catch(Qe){throw Me===m.positionGeneration&&C!==f.STOPPED&&N(Qe),Qe}}function Te(k){let Me=new Set(k.filter(Ie=>Ie>=0));for(let Ie of m.segmentCache.keys())Me.has(Ie)||m.segmentCache.delete(Ie)}function Fe(){let k=m.recording.segments.length-1,Me=m.segmentIndex<k?m.segmentIndex+1:_()?0:void 0;Te([m.segmentIndex-1,m.segmentIndex,Me]),Me!==void 0&&Y(Me)}async function _e(){let k=m.segmentIndex+1,Me=m.recording.segments[k].start,Ie=++m.positionGeneration;try{let Qe=await ge(k,Ie,()=>{V(E.SEGMENT_WAITING,{time:Me})});if(Ie!==m.positionGeneration||C===f.STOPPED)return;ve(k,Qe),Fe(),C===f.READY_BUFFERING_TO_RESUME||C===f.READY_BUFFERING_WHILE_PAUSED?await V(E.SEGMENT_READY):C===f.READY_PLAYING&&We()}catch{}}function qe(k){ye(),m.pauseElapsedTime=k}function gt(){if(kt(),m.audioElement)return m.audioElement.play().then(()=>V(E.AUDIO_PLAYING),k=>(V(E.PLAYBACK_START_REJECTED),t.warn(`audio resume failed: ${k.message}`),!1));B(E.AUDIO_PLAYING)}function We(){let k=m.segment.events[m.nextEventIndex];if(k)m.recordingEventTimeoutId=et(st,k[0]);else if(m.segmentIndex<m.recording.segments.length-1){let Me=m.recording.segments[m.segmentIndex+1].start;m.recordingEventTimeoutId=et(_e,Me)}else L(E.PLAYBACK_ENDED)}function et(k,Me){let Ie=(Me-(I()-m.startTime))/i;return Ie<0&&(Ie=0),setTimeout(k,Ie)}function st(){for(;m.segment.events[m.nextEventIndex]!==void 0;){if(re())return;let k=m.segment.events[m.nextEventIndex];if(k===void 0||I()-m.startTime<=k[0])break}We()}function re(){let k=m.segment.events[m.nextEventIndex];return k[1]==="o"?(me(),!1):(m.lastEventTime=k[0],m.nextEventIndex++,we(k))}function me(){let k=m.segment.events[m.nextEventIndex],Me=k[0]+h,Ie=[],Qe=k;for(;Qe!==void 0&&Qe[1]==="o"&&Qe[0]<Me;)Ie.push(Qe[2]),m.lastEventTime=Qe[0],m.nextEventIndex++,Qe=m.segment.events[m.nextEventIndex];de(Ie)}function ye(){clearTimeout(m.recordingEventTimeoutId),m.recordingEventTimeoutId=null}async function Pe(){clearTimeout(m.waitingTimeout),m.audioElement&&(m.audioElement.removeEventListener("playing",G),m.audioElement.removeEventListener("waiting",v),m.audioElement.pause(),m.audioElement.src="",m.audioElement.load(),m.audioElement=void 0),m.audioCtx&&(await m.audioCtx.close(),m.audioCtx=void 0)}function we(k){let[Me,Ie,Qe]=k;if(Ie==="o")de(Qe);else if(Ie==="i")e("input",{data:Qe});else if(Ie==="r"){let[$e,Zt]=Qe.split("x").map(dn=>Number.parseInt(dn,10));e("resize",be($e,Zt))}else if(Ie==="m")return V(E.MARKER_REACHED,{data:Qe,time:Me})===!0;return!1}function tt(){return Q(E.PLAY_REQUESTED)}function Ye(){return Q(E.PAUSE_REQUESTED)}function at(){ye(),m.pauseElapsedTime=I()-m.startTime}function ut(){m.audioElement&&!m.audioCtx&&Je()}function Z(){m.startTime=I()-m.pauseElapsedTime,m.pauseElapsedTime=null,We()}function T(k){return R(),fe(k),C===f.COLD?V(E.SEEK_REQUESTED,{where:k}):V(E.SEEK_REQUESTED,{seekOperation:ne(C,k)})}function Le(k){if(m.markers.length==0)return;let Me=0,Ie=m.markers[Me],Qe;for(;Ie&&Ie[0]<k;)Qe=Ie[0],Ie=m.markers[++Me];return Qe}function he(k){if(m.markers.length==0)return;let Me=m.markers.length-1,Ie=m.markers[Me],Qe;for(;Ie&&Ie[0]>k;)Qe=Ie[0],Ie=m.markers[--Me];return Qe}function Ge(k){return Q(E.STEP_REQUESTED,{n:k})}function se(){return m.duration===void 0?void 0:m.duration/1e3}function nt(){return C===f.READY_PLAYING?I()-m.startTime:m.pauseElapsedTime??0}function Se(){return nt()/1e3}function Je(){m.audioCtx=new AudioContext({latencyHint:"interactive"}),m.audioCtx.createMediaElementSource(m.audioElement).connect(m.audioCtx.destination),I=D}function D(){if(!m.audioCtx)throw new Error("audio context not started - can't tell time!");let{contextTime:k,performanceTime:Me}=m.audioCtx.getOutputTimestamp();return Me===0?k*1e3:k*1e3+(performance.now()-Me)}function v(){t.debug("audio buffering"),V(E.AUDIO_WAITING)}function G(){t.debug("audio resumed"),V(E.AUDIO_PLAYING)}function te(){if(m.audioElement)return m.audioElement.muted=!0,e("muted",!0),!0}function j(){if(m.audioElement)return m.audioElement.muted=!1,e("muted",!1),!0}function oe(){return Q(E.STOP_REQUESTED)}function de(k){e("output",k)}function $(k){e("marker",{...k,time:k.time/1e3})}function W(){K(),m.posterRenderableAfterLoad=!1}function fe(k){if(typeof k=="number"){if(Number.isFinite(k))return}else if(typeof k=="string"){if(F(k)||ie(k)!==void 0)return}else if(typeof k=="object"&&k!==null&&(k.marker==="prev"||k.marker==="next"||Number.isInteger(k.marker)&&k.marker>=0))return;throw new Error(`invalid seek target: ${JSON.stringify(k)}`)}function F(k){return k==="<<"||k===">>"||k==="<<<"||k===">>>"}function ie(k){if(!k.endsWith("%"))return;let Me=Number(k.slice(0,-1));if(Number.isFinite(Me))return Me}function ne(k,Me){let Ie=nt(),Qe=k===f.READY_PLAYING,$e=Me;if(typeof $e=="number")$e=$e*1e3;else if(typeof $e=="string")$e==="<<"?$e=Ie-5e3:$e===">>"?$e=Ie+5e3:$e==="<<<"?$e=Ie-.1*m.duration:$e===">>>"?$e=Ie+.1*m.duration:$e[$e.length-1]==="%"&&($e=ie($e)/100*m.duration);else if(typeof $e=="object"){if($e.marker==="prev")$e=Le(Ie)??0,Qe&&Ie-$e<1e3&&($e=Le($e)??0);else if($e.marker==="next")$e=he(Ie)??m.duration;else if(typeof $e.marker=="number"){let dn=m.markers[$e.marker];if(dn===void 0)throw new Error(`invalid marker index: ${$e.marker}`);$e=dn[0]}}let Zt=Math.min(Math.max($e,0),m.duration);return{targetTime:Zt,reachedEnd:Zt>=m.duration,noOp:Zt===m.pauseElapsedTime}}function be(k,Me){return{cols:d??k,rows:g??Me}}function xe(k,Me=!1){Me&&de("\x1Bc"),e("reset",{size:be(k.snapshot.cols,k.snapshot.rows),init:k.snapshot.init,theme:m.recording.theme??null})}function Ve(k,Me=!0,Ie=!0){let Qe=m.segment.events[m.nextEventIndex],$e=[];for(;Qe&&(Ie?Qe[0]<=k:Qe[0]<k);)Qe[1]==="o"?$e.push(Qe[2]):Qe[1]==="r"&&($e.length>0&&(de($e),$e=[]),we(Qe)),m.lastEventTime=Qe[0],Qe=m.segment.events[++m.nextEventIndex];$e.length>0&&de($e),m.pauseElapsedTime=k,Me&&(m.effectiveStartAt=null),m.audioElement&&m.audioSeekable&&(m.audioElement.currentTime=k/1e3/i)}async function He(k,Me,Ie=!1){let Qe=Ug(m.recording,k);if(Me!==m.positionGeneration)return!1;if(!Ie&&Qe===m.segmentIndex&&k>=m.lastEventTime)return Ve(k),!0;Te([Qe-1,Qe,Qe+1]);let $e=await ge(Qe,Me);return Me!==m.positionGeneration?!1:(ve(Qe,$e),xe($e,!0),Ve(k),!0)}async function ot(k){let Me=m.positionGeneration;if(m.segmentIndex===m.recording.segments.length-1&&m.segment.events[m.nextEventIndex]===void 0){if(!await He(0,Me,!0))return!1}else if(m.effectiveStartAt!==null&&!await He(m.effectiveStartAt,Me))return!1;if(Me!==m.positionGeneration)return!1;if(Fe(),ut(),m.audioElement)try{return await m.audioElement.play(),V(E.PLAYBACK_START_CONFIRMED,{reason:k})}catch(Ie){throw V(E.PLAYBACK_START_REJECTED),Ie}return L(E.PLAYBACK_START_CONFIRMED,{reason:k})}function Ee(k){return m.audioElement&&m.audioElement.pause(),at(),k!==void 0&&(m.pauseElapsedTime=k),e("pause"),!0}async function Ue(k,Me){let Ie=Me===f.READY_PLAYING||Me===f.READY_BUFFERING_TO_RESUME,Qe=++m.positionGeneration;return Me===f.READY_PLAYING&&at(),m.segmentWaiting=!1,kt(),m.audioElement&&m.audioElement.pause(),!await He(k.targetTime,Qe)||Qe!==m.positionGeneration?!1:k.reachedEnd?(e("seeked"),e("ended"),!0):Ie?await ot(p.SEEK):(e("seeked"),!0)}async function it(k=1){let Me=++m.positionGeneration,Ie=await Re(k,Me);Ie===void 0||Me!==m.positionGeneration||(Ae(),await He(Ie.time,Me,k<0)&&(m.audioElement&&m.audioSeekable&&(m.audioElement.currentTime=Ie.time/1e3/i),Ie.reachedEnd?(C=f.READY_ENDED,e("ended")):C=f.READY_PAUSED))}async function Re(k,Me){let Ie=Math.abs(k),Qe=m.segmentIndex,$e=k>0?m.nextEventIndex:m.nextEventIndex-2,Zt;for(;Qe>=0&&Qe<m.recording.segments.length;){if(Me!==m.positionGeneration)return;Te([Qe-1,Qe,Qe+1]);let dn=await ge(Qe,Me);if(Me!==m.positionGeneration)return;if(k>0){for(let Mn=Math.max($e,0);Mn<dn.events.length;Mn++)if(dn.events[Mn][1]==="o"&&--Ie===0){Zt={time:dn.events[Mn][0]};break}if(Zt)break;Qe++,$e=0}else{for(let Mn=Math.min($e,dn.events.length-1);Mn>=0;Mn--)if(dn.events[Mn][1]==="o"&&--Ie===0){Zt={time:dn.events[Mn][0]};break}if(Zt)break;Qe--,$e=Number.MAX_SAFE_INTEGER}}return Zt&&(Zt.reachedEnd=Zt.time>=m.duration),Zt}function Mt(){clearTimeout(m.waitingTimeout),m.waitingTimeout=setTimeout(()=>{e("loading")},1e3)}function kt(){clearTimeout(m.waitingTimeout),m.waitingTimeout=null}function Zn(){clearTimeout(m.loadingTimeout),m.loadingTimeout=null}function kr(){Zn(),kt(),ye()}async function dr(){ye(),m.playCount++;let k=++m.positionGeneration;try{let Me=await ge(0,k,()=>{B(E.SEGMENT_WAITING,{time:m.duration})});if(k!==m.positionGeneration)return;ve(0,Me),xe(Me,!0),m.pauseElapsedTime=0,m.startTime=I(),Fe(),m.audioElement&&m.audioSeekable&&(m.audioElement.currentTime=0),C===f.READY_BUFFERING_TO_RESUME||C===f.READY_BUFFERING_WHILE_PAUSED?await V(E.SEGMENT_READY):(m.pauseElapsedTime=null,We())}catch{}}function Ui(){ye(),m.playCount++,m.pauseElapsedTime=m.duration,m.audioElement&&m.audioElement.pause(),Te([m.segmentIndex-1,m.segmentIndex]),e("ended")}function ki(){return m.positionGeneration++,m.segmentCache.clear(),kr(),Pe()}return{init:z,stop:oe,getDuration:se,getCurrentTime:Se,play:tt,pause:Ye,seek:T,step:Ge,mute:te,unmute:j}}function $x(n,e){return n.format==="segmented"?zx(n,e):Nx(n,e)}function Ug(n,e){let t=0,i=n.segments.length;for(;t+1<i;){let r=Math.floor((t+i)/2);n.segments[r].start<=e?t=r:i=r}return t}async function jx(n){let e=new Audio;e.preload="metadata",e.loop=!1,e.crossOrigin="anonymous";let t,i,r=new Promise((c,u)=>{t=c,i=u});function s(){e.removeEventListener("canplay",o),e.removeEventListener("error",a),e.removeEventListener("abort",l)}function o(){s(),t()}function a(){s(),i(new Error(`failed loading audio from ${n}`))}function l(){s(),i(new Error(`audio loading aborted for ${n}`))}return e.addEventListener("canplay",o),e.addEventListener("error",a),e.addEventListener("abort",l),e.src=n,e.load(),await r,e}function e_({hourColor:n=3,minuteColor:e=4,separatorColor:t=9},{dispatch:i},{cols:r=5,rows:s=1}){let o=Math.floor(s/2),a=Math.floor(r/2)-2,l=`\x1B[?25l\x1B[1m\x1B[${o}B`,c,u=()=>{let g=new Date,A=g.getHours(),f=g.getMinutes(),E=[];E.push("\r");for(let p=0;p<a;p++)E.push(" ");return E.push(`\x1B[3${n}m`),A<10&&E.push("0"),E.push(`${A}`),E.push(`\x1B[3${t};5m:\x1B[25m`),E.push(`\x1B[3${e}m`),f<10&&E.push("0"),E.push(`${f}`),E},d=()=>{u().forEach(g=>{i("output",g)})};return{init:()=>{i("reset",{size:{cols:r,rows:s}}),i("output",l),d()},play:()=>(c!==void 0||(i("play"),i("playing"),i("output",l),d(),c=setInterval(d,1e3)),!0),stop:()=>{clearInterval(c)},getCurrentTime:()=>{let g=new Date;return g.getHours()*60+g.getMinutes()}}}function t_(n,{dispatch:e},{speed:t}){let s,o=()=>{let l=Math.pow(5,Math.random()*4);s=setTimeout(a,l/t)},a=()=>{o();let l=String.fromCharCode(32+Math.floor(Math.random()*94));e("output",l)};return{play(){if(s!==void 0)return!0;e("play"),e("playing"),o()},stop(){clearInterval(s)}}}var Vh=80,Mh=24;async function Yg(n){if(n instanceof Response){let e=await n.text(),t=n_(e);if(t!==void 0){let{header:i,events:r}=t;if(i.version===2)return Og(i,r);if(i.version===3)return Gg(i,r);throw new Error(`asciicast v${i.version} format not supported`)}else{let i=JSON.parse(e);if(i.version===1)return kg(i)}}else{if(typeof n=="object"&&n.version===1)return kg(n);if(Array.isArray(n)){let e=n[0];if(e.version===2){let t=n.slice(1,n.length);return Og(e,t)}else if(e.version===3){let t=n.slice(1,n.length);return Gg(e,t)}else throw new Error(`asciicast v${e.version} format not supported`)}}throw new Error("invalid data")}function n_(n){let e=n.split(`
`),t;try{t=JSON.parse(e[0])}catch{return}let i=new vi(e).drop(1).filter(r=>r[0]==="[").map(JSON.parse);return{header:t,events:i}}function kg(n){let e=0,t=new vi(n.stdout).map(i=>(e+=i[0]*1e3,[e,"o",i[1]]));return{cols:n.width===0?Vh:n.width,rows:n.height===0?Mh:n.height,events:t}}function Og(n,e){return e instanceof vi||(e=new vi(e)),e=e.map(t=>[t[0]*1e3,t[1],t[2]]),{cols:n.width===0?Vh:n.width,rows:n.height===0?Mh:n.height,theme:Jg(n.theme),events:e,idleTimeLimit:n.idle_time_limit}}function Gg(n,e){e instanceof vi||(e=new vi(e));let t=0;return e=e.map(i=>(t+=i[0]*1e3,[t,i[1],i[2]])),{cols:n.term.cols===0?Vh:n.term.cols,rows:n.term.rows===0?Mh:n.term.rows,theme:Jg(n.term?.theme),events:e,idleTimeLimit:n.idle_time_limit}}function Jg(n){let e=typeof n?.palette=="string"?n.palette.split(":"):void 0;return Gc({foreground:n?.fg,background:n?.bg,palette:e})}function i_({url:n,iterations:e=10},{dispatch:t}){let i,r=0;return{async init(){let s=await Yg(await fetch(n)),{cols:o,rows:a,events:l}=s;i=Array.from(l).filter(([c,u,d])=>u==="o").map(([c,u,d])=>[c,d]);for(let[c,u]of i)r+=new Blob([u]).size;t("reset",{size:{cols:o,rows:a}})},play(){let s=performance.now();for(let u=0;u<e;u++){for(let[d,g]of i)t("output",g);t("output","\x1Bc")}let a=(performance.now()-s)/1e3,l=r*e/a,c=r/(1024*1024)*e/a;return console.info("benchmark: result",{byteCount:r,iterations:e,duration:a,throughput:l,throughputMbs:c}),setTimeout(()=>{t("ended")},0),!0}}}function Xg(n,e,t,i,r,s){let o=s_(e);if(n===0)return s.debug("using no buffer"),r_(o);{n=n??{};let a;return typeof n=="number"?(s.debug(`using fixed time buffer (${n} ms)`),a=l=>n):typeof n=="function"?(s.debug("using custom dynamic buffer"),a=n({logger:s})):(s.debug("using adaptive buffer",n),a=l_({logger:s},n)),o_(a,o,t,s,i??0,r)}}function r_(n){return{pushEvent(e){n(e[1],e[2])},pushText(e){n("o",e)},stop(){}}}function s_(n){return function(e,t){e==="o"?n("output",t):e==="i"?n("input",{data:t}):e==="r"?n("resize",t):e==="m"&&n("marker",t)}}function o_(n,e,t,i,r,s=1/60){let o=s*1e3,a=performance.now()-r,l=n(0),c=[],u,d=-o,g=!1;function A(){return performance.now()-a}function f(C){c.push(C),u!==void 0&&(u(E()),u=void 0)}function E(){if(c.length>0){let C=c;return c=[],C}else return new Promise(C=>{u=C})}async function p(){for(;!g;){let C=await E();if(g)return;let x=0;for(;x<C.length;)x=await h(C,x)}}queueMicrotask(p);async function h(C,x){let b=C[x],m=b[3];if(m-d>=o){let y=m-A();if(y>0&&(await a_(y),g))return C.length;t(b[0]),d=m}return b[1]==="o"?I(C,x):(e(b[1],b[2]),x+1)}function I(C,x){let b=C[x],m=b[0]+o,y=[],_=b;for(;_!==void 0&&_[1]==="o"&&_[0]<m;)y.push(_[2]),_=C[++x];return e("o",y),x}return{pushEvent(C){let x=A()-C[0];x<0&&(i.debug(`correcting epoch by ${x} ms`),a+=x,x=0),l=n(x),f([C[0],C[1],C[2],C[0]+l])},pushText(C){let x=A();f([x,"o",C,x+l])},stop(){g=!0,u!==void 0&&(u([]),u=void 0)}}}function a_(n){return new Promise(e=>{setTimeout(e,n)})}function l_({logger:n}={},{minBufferTime:e=50,bufferLevelStep:t=100,maxBufferLevel:i=50,transitionDuration:r=500,peakHalfLifeUp:s=100,peakHalfLifeDown:o=1e4,floorHalfLifeUp:a=5e3,floorHalfLifeDown:l=100,idealHalfLifeUp:c=1e3,idealHalfLifeDown:u=5e3,safetyMultiplier:d=1.2,minImprovementDuration:g=3e3}={}){function A(y){return y===0?e:t*y}let f=1,E=A(f),p=performance.now(),h=null,I=null,C=null,x=null,b=null,m=null;return function(y){let _=performance.now(),w=Math.max(0,_-p);if(p=_,h===null)h=y;else if(y>h){let N=1-Math.pow(2,-w/s);h+=N*(y-h)}else{let N=1-Math.pow(2,-w/o);h+=N*(y-h)}if(h=Math.max(h,0),I===null)I=y;else if(y>I){let N=1-Math.pow(2,-w/a);I+=N*(y-I)}else{let N=1-Math.pow(2,-w/l);I+=N*(y-I)}I=Math.max(I,0);let S=h-I,B=d*(h+S);if(C===null)C=B;else if(B>C){let N=1-Math.pow(2,-w/c);C+=+N*(B-C)}else{let N=1-Math.pow(2,-w/u);C+=+N*(B-C)}let U;return C<=e?U=0:U=c_(Math.ceil(C/t),1,i),y>E&&n.debug("buffer underrun",{latency:y,bufferTime:E}),U>f?(y>E?f=Math.min(U,f+3):f+=1,b=A(f),m=(b-E)/r,x=null,n.debug("raising buffer",{latency:y,bufferTime:E,targetBufferTime:b})):U<f?(x==null&&(x=_),_-x>=g&&(f-=1,b=A(f),m=(b-E)/r,x=_,n.debug("lowering buffer",{latency:y,bufferTime:E,targetBufferTime:b}))):x=null,b!==null&&(E+=m*w,(m>=0&&E>b||m<0&&E<b)&&(E=b,b=null)),E}}function c_(n,e,t){return Math.min(t,Math.max(e,n))}var eo=1e3,u_=1e6;function A_(n){let e=new TextDecoder,t=new TextDecoder,i=o,r,s=0;function o(E){if(new TextDecoder().decode(E)==="ALiS")i=a;else throw new Error("not an ALiS v1 live stream")}function a(E){let p=new kc(new DataView(E)),h=p.getUint8();if(h!==1)throw new Error(`expected reset (0x01) frame, got ${h}`);return l(p,E)}function l(E,p){E.decodeVarUint();let h=E.decodeVarUint();r=h,h=h/eo,s=0;let I=E.decodeVarUint(),C=E.decodeVarUint(),x=E.getUint8(),b;if(x===8)b=Hg(new Uint8Array(p,E.offset,30)),E.forward(30);else if(x===16)b=Hg(new Uint8Array(p,E.offset,54)),E.forward(54);else if(x!==0)throw new Error(`alis: invalid theme format (${x})`);let m=E.decodeVarUint(),y;return m>0&&(y=e.decode(new Uint8Array(p,E.offset,m))),i=c,{time:h,term:{size:{cols:I,rows:C},theme:b,init:y}}}function c(E){let p=new kc(new DataView(E)),h=p.getUint8();if(h===1)return l(p,E);if(h===111)return u(p,E);if(h===105)return d(p,E);if(h===114)return g(p);if(h===109)return A(p,E);if(h===120)return f(p);if(h===4)return i=a,!1;n.debug(`alis: unknown frame type: ${h}`)}function u(E,p){E.decodeVarUint();let h=E.decodeVarUint();r+=h;let I=E.decodeVarUint(),C=e.decode(new Uint8Array(p,E.offset,I));return[r/eo,"o",C]}function d(E,p){E.decodeVarUint();let h=E.decodeVarUint();r+=h;let I=E.decodeVarUint(),C=t.decode(new Uint8Array(p,E.offset,I));return[r/eo,"i",C]}function g(E){E.decodeVarUint();let p=E.decodeVarUint();r+=p;let h=E.decodeVarUint(),I=E.decodeVarUint();return[r/eo,"r",{cols:h,rows:I}]}function A(E,p){E.decodeVarUint();let h=E.decodeVarUint();r+=h;let I=E.decodeVarUint(),C=new TextDecoder,x=s++,b=r/eo,m=r/u_,y=C.decode(new Uint8Array(p,E.offset,I));return[b,"m",{index:x,time:m,label:y}]}function f(E){E.decodeVarUint();let p=E.decodeVarUint();r+=p;let h=E.decodeVarUint();return[r/eo,"x",{status:h}]}return function(E){return i(E)}}function Hg(n){let e=n.length/3,t=Ch(n[0],n[1],n[2]),i=Ch(n[3],n[4],n[5]),r=[];for(let s=2;s<e;s++)r.push(Ch(n[s*3],n[s*3+1],n[s*3+2]));return Gc({foreground:t,background:i,palette:r})}function Ch(n,e,t){return`#${xh(n)}${xh(e)}${xh(t)}`}function xh(n){return n.toString(16).padStart(2,"0")}var kc=class{constructor(e,t=0){this.inner=e,this.offset=t}forward(e){this.offset+=e}getUint8(){let e=this.inner.getUint8(this.offset);return this.offset+=1,e}decodeVarUint(){let e=BigInt(0),t=BigInt(0),i=this.getUint8();for(;i>127;)i&=127,e+=BigInt(i)<<t,t+=BigInt(7),i=this.getUint8();return e=e+(BigInt(i)<<t),Number(e)}};function h_(){let n=e;function e(i){let r=JSON.parse(i);if(r.version!==2)throw new Error("not an asciicast v2 stream");return n=t,{time:0,term:{size:{cols:r.width,rows:r.height}}}}function t(i){let r=JSON.parse(i),s=r[0]*1e3;if(r[1]==="r"){let[o,a]=r[2].split("x");return[s,"r",{cols:parseInt(o,10),rows:parseInt(a,10)}]}else return[s,r[1],r[2]]}return function(i){return n(i)}}function d_(){let n=t,e=0;function t(r){let s=JSON.parse(r);if(s.version!==3)throw new Error("not an asciicast v3 stream");n=i;let o={size:{cols:s.term.cols,rows:s.term.rows}};if(s.term.theme){let a=typeof s.term.theme.palette=="string"?s.term.theme.palette.split(":"):void 0,l=Gc({foreground:s.term.theme.fg,background:s.term.theme.bg,palette:a});l&&(o.theme=l)}return{time:0,term:o}}function i(r){let s=JSON.parse(r),[o,a,l]=s;if(e+=o*1e3,a==="r"){let[c,u]=l.split("x");return[e,"r",{cols:parseInt(c,10),rows:parseInt(u,10)}]}else return[e,a,l]}return function(r){return n(r)}}function f_(){let n=new TextDecoder,e=t;function t(r){let s=n.decode(r,{stream:!0}),[o,a]=p_(s)??g_(s)??[80,24];return e=i,{time:0,term:{size:{cols:o,rows:a},init:s}}}function i(r){return n.decode(r,{stream:!0})}return function(r){return e(r)}}function p_(n){let e=n.match(/\x1b\[8;(\d+);(\d+)t/);if(e!==null)return[parseInt(e[2],10),parseInt(e[1],10)]}function g_(n){let e=n.match(/\[.*COLUMNS="(\d{1,3})" LINES="(\d{1,3})".*\]/);if(e!==null)return[parseInt(e[1],10),parseInt(e[2],10)]}var m_=500,E_=1e4;function y_(n){let e=Math.min(m_*Math.pow(2,n),E_);return Math.random()*e}function I_({url:n,bufferTime:e,reconnectDelay:t=y_,minFrameTime:i},{dispatch:r,logger:s},{audioUrl:o}){s=new ia(s,"websocket: ");let a,l,c=new As,u=0,d,g=!1,A=!1,f=!1,E=!1,p,h;function I(){a=new WebSocket(n,["v1.alis","v2.asciicast","v3.asciicast","raw"]),a.binaryType="arraybuffer";let B;a.onopen=()=>{B=a.protocol||"raw",s.info("opened"),s.info(`activating ${B} protocol handler`),B==="v1.alis"?a.onmessage=C(A_(s)):B==="v2.asciicast"?a.onmessage=C(h_()):B==="v3.asciicast"?a.onmessage=C(d_()):B==="raw"&&(a.onmessage=C(f_())),d=setTimeout(()=>{u=0},1e3)},a.onclose=U=>{if(clearTimeout(p),m(),g)return;let N=!1,R="Stream ended";if(B==="v1.alis"?(E||U.code>=4e3&&U.code<=4100)&&(N=!0,R=U.reason||R):(f||U.code===1e3||U.code===1005)&&(N=!0),N)s.info("closed"),r("ended",{message:R});else if(U.code===1002)s.debug(`close reason: ${U.reason}`),r("ended",{message:"Err: Player not compatible with the server"});else{clearTimeout(d);let Q=t(u++);s.info(`unexpected close, reconnecting in ${Q}...`),r("loading"),setTimeout(I,Q)}},A=!1}function C(B){return p=setTimeout(b,5e3),function(U){try{let N=B(U.data);if(l){if(Array.isArray(N))l.pushEvent(N),N[1]==="x"&&(f=!0);else if(typeof N=="string")l.pushText(N);else if(typeof N=="object"&&!Array.isArray(N))x(N);else if(N===!1)b(),E=!0;else if(N!==void 0)throw new Error(`unexpected value from protocol handler: ${N}`)}else if(typeof N=="object"&&!Array.isArray(N))x(N),clearTimeout(p);else if(N===void 0)clearTimeout(p),p=setTimeout(b,1e3);else throw clearTimeout(p),new Error(`unexpected value from protocol handler: ${N}`)}catch(N){throw a.close(),N}}}function x({time:B,term:U}){let{size:N,init:R,theme:Q}=U,{cols:V,rows:L}=N;s.info(`stream reset (${V}x${L} @${B})`),m(),l=Xg(e,r,z=>c.setTime(z),B,i,s),r("reset",{size:{cols:V,rows:L},init:R,theme:Q??null}),c=new ra,A=!0,f=!1,E=!1,typeof B=="number"&&c.setTime(B),r("playing")}function b(){m(),A?(s.info("stream ended"),r("offline",{message:"Stream ended"})):(s.info("stream offline"),r("offline",{message:"Stream offline"})),c=new As}function m(){l&&l.stop(),l=null}function y(){o&&(h=new Audio,h.preload="auto",h.crossOrigin="anonymous",h.src=o,h.play())}function _(){h&&h.pause()}function w(){if(h)return h.muted=!0,!0}function S(){if(h)return h.muted=!1,!0}return{init:()=>{r("metadata",{hasAudio:!!o})},play:()=>(a||(r("play"),I(),y()),!0),stop:()=>{g=!0,m(),a!==void 0&&a.close(),_()},mute:w,unmute:S,getCurrentTime:()=>{let B=c.getTime();return typeof B=="number"?B/1e3:B}}}function C_({url:n,bufferTime:e,minFrameTime:t},{dispatch:i,logger:r}){r=new ia(r,"eventsource: ");let s,o,a=new As;function l(c){o!==void 0&&o.stop(),o=Xg(e,i,u=>a.setTime(u),c,t,r)}return{play:()=>(s||(i("play"),s=new EventSource(n),s.addEventListener("open",()=>{r.info("opened"),l()}),s.addEventListener("error",c=>{r.info("errored"),r.debug({e:c}),i("loading")}),s.addEventListener("message",c=>{let u=JSON.parse(c.data);if(Array.isArray(u))o.pushEvent([u[0]*1e3,u[1],u[2]]);else if(u.cols!==void 0||u.width!==void 0){let d=u.cols??u.width,g=u.rows??u.height,A=typeof u.time=="number"?u.time*1e3:void 0;r.debug(`vt reset (${d}x${g})`),l(A),i("reset",{size:{cols:d,rows:g},init:u.init??void 0}),a=new ra,A!==void 0&&a.setTime(A),i("playing")}else u.state==="offline"&&(r.info("stream offline"),i("offline",{message:"Stream offline"}),a=new As)}),s.addEventListener("done",()=>{r.info("closed"),s.close(),i("ended",{message:"Stream ended"})})),!0),stop:()=>{o!==void 0&&o.stop(),s!==void 0&&s.close()},getCurrentTime:()=>{let c=a.getTime();return typeof c=="number"?c/1e3:c}}}async function x_(n,{encoding:e}){let t=new TextDecoder(e),i,r,s=(await n[0].text()).split(`
`).filter(E=>E.length>0).map(E=>E.split(" "));s[0].length<3&&(s=s.map(E=>["O",E[0],E[1]]));let o=await n[1].arrayBuffer(),a=new Uint8Array(o),l=a.findIndex(E=>E==10)+1,u=t.decode(a.subarray(0,l)).match(/COLUMNS="(\d+)" LINES="(\d+)"/);u!==null&&(i=parseInt(u[1],10),r=parseInt(u[2],10));let d={array:a,cursor:l},g=d;if(n[2]!==void 0){let E=await n[2].arrayBuffer();g={array:new Uint8Array(E),cursor:l}}let A=[],f=0;for(let E of s)if(f+=parseFloat(E[1])*1e3,E[0]==="O"){let p=parseInt(E[2],10),h=d.array.subarray(d.cursor,d.cursor+p),I=t.decode(h);A.push([f,"o",I]),d.cursor+=p}else if(E[0]==="I"){let p=parseInt(E[2],10),h=g.array.subarray(g.cursor,g.cursor+p),I=t.decode(h);A.push([f,"i",I]),g.cursor+=p}else if(E[0]==="S"&&E[2]==="SIGWINCH"){let p=parseInt(E[4].slice(5),10),h=parseInt(E[3].slice(5),10);A.push([f,"r",`${p}x${h}`])}else E[0]==="H"&&E[2]==="COLUMNS"?i=parseInt(E[3],10):E[0]==="H"&&E[2]==="LINES"&&(r=parseInt(E[3],10));return i=i??80,r=r??24,{cols:i,rows:r,events:A}}async function __(n,{encoding:e}){let t=new TextDecoder(e),i=await n.arrayBuffer(),r=new Uint8Array(i),s=_h(r),o=s.time,l=t.decode(s.data).match(/\x1b\[8;(\d+);(\d+)t/),c=[],u=80,d=24;l!==null&&(u=parseInt(l[2],10),d=parseInt(l[1],10));let g=0,A=_h(r);for(;A!==void 0;){let f=(A.time-o)*1e3,E=t.decode(A.data);c.push([f,"o",E]),g+=A.len,A=_h(r.subarray(g))}return{cols:u,rows:d,events:c}}function _h(n){if(n.length<13)return;let e=b_(n.subarray(0,8)),t=vh(n.subarray(8,12)),i=n.subarray(12,12+t);return{time:e,data:i,len:t+12}}function vh(n){return n[0]+n[1]*256+n[2]*256*256+n[3]*256*256*256}function b_(n){let e=vh(n.subarray(0,4)),t=vh(n.subarray(4,8));return e+t/1e6}var Oc=class{constructor(e,t){this.logger=t.logger,this.driverFactory=v_(e),this.driver=null,this.cols=t.cols,this.rows=t.rows,this.speed=t.speed,this.loop=t.loop,this.autoPlay=t.autoPlay,this.idleTimeLimit=t.idleTimeLimit,this.preload=t.preload,this.startAt=Eh(t.startAt),this.poster=this._parsePoster(t.poster),this.markers=t.markers,this.pauseOnMarkers=t.pauseOnMarkers,this.audioUrl=t.audioUrl,this.initPromise=null,this.commandQueue=Promise.resolve(),this.startupPromise=new Promise(i=>{this.resolveStartup=i}),this.eventHandlers=new Map([["ended",[]],["error",[]],["input",[]],["loading",[]],["marker",[]],["metadata",[]],["muted",[]],["offline",[]],["output",[]],["pause",[]],["play",[]],["playing",[]],["reset",[]],["resize",[]],["ready",[]],["seeked",[]]])}init(){return this.initPromise===null&&(this.initPromise=this._init()),this.initPromise}terminalReady(){this.resolveStartup()}async _init(){await this.startupPromise,this.driver=this.driverFactory({dispatch:this._dispatchEvent.bind(this),logger:this.logger},{cols:this.cols,rows:this.rows,speed:this.speed,idleTimeLimit:this.idleTimeLimit,startAt:this.startAt,preload:this.preload,loop:this.loop,poster:this.autoPlay?void 0:this.poster,markers:this.markers,pauseOnMarkers:this.pauseOnMarkers,audioUrl:this.audioUrl});let e={isPausable:!!this.driver.pause,isSeekable:!!this.driver.seek};this._installDriverDefaults(),this.driver.init&&await this.driver.init(),this.autoPlay&&await this.driver.play(),this._dispatchEvent("ready",e)}_installDriverDefaults(){if(this.driver.stop===void 0&&(this.driver.stop=()=>{}),this.driver.pause===void 0&&(this.driver.pause=()=>{}),this.driver.seek===void 0&&(this.driver.seek=e=>!1),this.driver.step===void 0&&(this.driver.step=e=>{}),this.driver.mute===void 0&&(this.driver.mute=()=>{}),this.driver.unmute===void 0&&(this.driver.unmute=()=>{}),this.driver.getDuration===void 0&&(this.driver.getDuration=()=>{}),this.driver.getCurrentTime===void 0){let e=this.driver.play,t=new As;this.driver.play=()=>(t=new ra(this.speed),e()),this.driver.getCurrentTime=()=>{let i=t.getTime();return typeof i=="number"?i/1e3:i}}}_enqueue(e){let t=async()=>(await this.init(),e.call(this)),i=this.commandQueue.then(t,t);return this.commandQueue=i.catch(()=>{}),i}play(){return this._enqueue(function(){return this.driver.play()})}pause(){return this._enqueue(function(){return this.driver.pause()})}seek(e){return this._enqueue(function(){return this.driver.seek(e)})}step(e){return this._enqueue(function(){return this.driver.step(e)})}stop(){return this._enqueue(function(){return this.driver.stop()})}mute(){return this._enqueue(function(){return this.driver.mute()})}unmute(){return this._enqueue(function(){return this.driver.unmute()})}getCurrentTime(){return this.driver?this.driver.getCurrentTime():0}getRemainingTime(){let e=this.getDuration();if(typeof e=="number")return e-Math.min(this.getCurrentTime(),e)}getProgress(){let e=this.getDuration();if(typeof e=="number")return Math.min(this.getCurrentTime(),e)/e}getDuration(){if(this.driver)return this.driver.getDuration()}addEventListener(e,t){this.eventHandlers.get(e).push(t)}removeEventListener(e,t){let i=this.eventHandlers.get(e);if(!i)return;let r=i.indexOf(t);r!==-1&&i.splice(r,1)}_dispatchEvent(e,t={}){for(let i of[...this.eventHandlers.get(e)])try{i(t)}catch(r){this.logger.error(`event handler for "${e}" failed`,r),typeof globalThis.reportError=="function"?globalThis.reportError(r):setTimeout(()=>{throw r},0)}}_parsePoster(e){if(typeof e=="string"){if(e.substring(0,16)=="data:text/plain,")return{type:"text",value:e.substring(16)};if(e.substring(0,4)=="npt:")return{type:"npt",value:Eh(e.substring(4))}}}},zg=new Map([["benchmark",i_],["clock",e_],["eventsource",C_],["random",t_],["recording",Zx],["websocket",I_]]),qg=new Map([["asciicast",Yg],["typescript",x_],["ttyrec",__]]);function v_(n){if(typeof n=="function")return n;if(typeof n=="string"&&(n.substring(0,5)=="ws://"||n.substring(0,6)=="wss://"?n={driver:"websocket",url:n}:n.substring(0,6)=="clock:"?n={driver:"clock"}:n.substring(0,7)=="random:"?n={driver:"random"}:n.substring(0,10)=="benchmark:"?n={driver:"benchmark",url:n.substring(10)}:n={driver:"recording",url:n}),n.driver===void 0&&(n.driver="recording"),n.driver=="recording"&&(n.format!=="segmented"&&n.parser===void 0&&(n.parser="asciicast"),typeof n.parser=="string"))if(qg.has(n.parser))n.parser=qg.get(n.parser);else throw new Error(`unknown parser: ${n.parser}`);if(zg.has(n.driver)){let e=zg.get(n.driver);return(t,i)=>e(n,t,i)}else throw new Error(`unsupported driver: ${JSON.stringify(n)}`)}var V_=!1,M_=(n,e)=>n===e,S_=Symbol("solid-track"),jc={equals:M_},cm=fm,hr=1,eu=2,um={owned:null,cleanups:null,context:null,owner:null},an=null,Sh=null,w_=null,rn=null,Fn=null,Ar=null,lu=0;function Xc(n,e){let t=rn,i=an,r=n.length===0,s=e===void 0?i:e,o=r?um:{owned:null,cleanups:null,context:s?s.context:null,owner:s},a=r?n:()=>n(()=>Kn(()=>ua(o)));an=o,rn=null;try{return ps(a,!0)}finally{rn=t,an=i}}function Bt(n,e){e=e?Object.assign({},jc,e):jc;let t={value:n,observers:null,observerSlots:null,comparator:e.equals||void 0},i=r=>(typeof r=="function"&&(r=r(t.value)),dm(t,r));return[hm.bind(t),i]}function B_(n,e,t){let i=cu(n,e,!0,hr);so(i)}function Ai(n,e,t){let i=cu(n,e,!1,hr);so(i)}function tu(n,e,t){cm=F_;let i=cu(n,e,!1,hr);i.user=!0,Ar?Ar.push(i):so(i)}function hn(n,e,t){t=t?Object.assign({},jc,t):jc;let i=cu(n,e,!0,0);return i.observers=null,i.observerSlots=null,i.comparator=t.equals||void 0,so(i),hm.bind(i)}function ui(n){return ps(n,!1)}function Kn(n){if(rn===null)return n();let e=rn;rn=null;try{return n()}finally{rn=e}}function Am(n){tu(()=>Kn(n))}function Aa(n){return an===null||(an.cleanups===null?an.cleanups=[n]:an.cleanups.push(n)),n}function T_(n){let e=rn,t=an;return Promise.resolve().then(()=>{rn=e,an=t;let i;return ps(n,!1),rn=an=null,i?i.done:void 0})}var[R_]=Bt(!1);function D_(){return[R_,T_]}function L_(n){let e=hn(n),t=hn(()=>Dh(e()));return t.toArray=()=>{let i=t();return Array.isArray(i)?i:i!=null?[i]:[]},t}function hm(){if(this.sources&&this.state)if(this.state===hr)so(this);else{let n=Fn;Fn=null,ps(()=>iu(this),!1),Fn=n}if(rn){let n=this.observers?this.observers.length:0;rn.sources?(rn.sources.push(this),rn.sourceSlots.push(n)):(rn.sources=[this],rn.sourceSlots=[n]),this.observers?(this.observers.push(rn),this.observerSlots.push(rn.sources.length-1)):(this.observers=[rn],this.observerSlots=[rn.sources.length-1])}return this.value}function dm(n,e,t){let i=n.value;return(!n.comparator||!n.comparator(i,e))&&(n.value=e,n.observers&&n.observers.length&&ps(()=>{for(let r=0;r<n.observers.length;r+=1){let s=n.observers[r],o=Sh&&Sh.running;o&&Sh.disposed.has(s),(o?!s.tState:!s.state)&&(s.pure?Fn.push(s):Ar.push(s),s.observers&&pm(s)),o||(s.state=hr)}if(Fn.length>1e6)throw Fn=[],new Error},!1)),e}function so(n){if(!n.fn)return;ua(n);let e=lu;Q_(n,n.value,e)}function Q_(n,e,t){let i,r=an,s=rn;rn=an=n;try{i=n.fn(e)}catch(o){return n.pure&&(n.state=hr,n.owned&&n.owned.forEach(ua),n.owned=null),n.updatedAt=t+1,gm(o)}finally{rn=s,an=r}(!n.updatedAt||n.updatedAt<=t)&&(n.updatedAt!=null&&"observers"in n?dm(n,i):n.value=i,n.updatedAt=t)}function cu(n,e,t,i=hr,r){let s={fn:n,state:i,updatedAt:null,owned:null,sources:null,sourceSlots:null,cleanups:null,value:e,owner:an,context:an?an.context:null,pure:t};return an===null||an!==um&&(an.owned?an.owned.push(s):an.owned=[s]),s}function nu(n){if(n.state===0)return;if(n.state===eu)return iu(n);if(n.suspense&&Kn(n.suspense.inFallback))return n.suspense.effects.push(n);let e=[n];for(;(n=n.owner)&&(!n.updatedAt||n.updatedAt<lu);)n.state&&e.push(n);for(let t=e.length-1;t>=0;t--)if(n=e[t],n.state===hr)so(n);else if(n.state===eu){let i=Fn;Fn=null,ps(()=>iu(n,e[0]),!1),Fn=i}}function ps(n,e){if(Fn)return n();let t=!1;e||(Fn=[]),Ar?t=!0:Ar=[],lu++;try{let i=n();return N_(t),i}catch(i){t||(Ar=null),Fn=null,gm(i)}}function N_(n){if(Fn&&(fm(Fn),Fn=null),n)return;let e=Ar;Ar=null,e.length&&ps(()=>cm(e),!1)}function fm(n){for(let e=0;e<n.length;e++)nu(n[e])}function F_(n){let e,t=0;for(e=0;e<n.length;e++){let i=n[e];i.user?n[t++]=i:nu(i)}for(e=0;e<t;e++)nu(n[e])}function iu(n,e){n.state=0;for(let t=0;t<n.sources.length;t+=1){let i=n.sources[t];if(i.sources){let r=i.state;r===hr?i!==e&&(!i.updatedAt||i.updatedAt<lu)&&nu(i):r===eu&&iu(i,e)}}}function pm(n){for(let e=0;e<n.observers.length;e+=1){let t=n.observers[e];t.state||(t.state=eu,t.pure?Fn.push(t):Ar.push(t),t.observers&&pm(t))}}function ua(n){let e;if(n.sources)for(;n.sources.length;){let t=n.sources.pop(),i=n.sourceSlots.pop(),r=t.observers;if(r&&r.length){let s=r.pop(),o=t.observerSlots.pop();i<r.length&&(s.sourceSlots[o]=i,r[i]=s,t.observerSlots[i]=o)}}if(n.tOwned){for(e=n.tOwned.length-1;e>=0;e--)ua(n.tOwned[e]);delete n.tOwned}if(n.owned){for(e=n.owned.length-1;e>=0;e--)ua(n.owned[e]);n.owned=null}if(n.cleanups){for(e=n.cleanups.length-1;e>=0;e--)n.cleanups[e]();n.cleanups=null}n.state=0}function P_(n){return n instanceof Error?n:new Error(typeof n=="string"?n:"Unknown error",{cause:n})}function gm(n,e=an){throw P_(n)}function Dh(n){if(typeof n=="function"&&!n.length)return Dh(n());if(Array.isArray(n)){let e=[];for(let t=0;t<n.length;t++){let i=Dh(n[t]);Array.isArray(i)?e.push.apply(e,i):e.push(i)}return e}return n}var U_=Symbol("fallback");function Kg(n){for(let e=0;e<n.length;e++)n[e]()}function k_(n,e,t={}){let i=[],r=[],s=[],o=0,a=e.length>1?[]:null;return Aa(()=>Kg(s)),()=>{let l=n()||[],c=l.length,u,d;return l[S_],Kn(()=>{let A,f,E,p,h,I,C,x,b;if(c===0)o!==0&&(Kg(s),s=[],i=[],r=[],o=0,a&&(a=[])),t.fallback&&(i=[U_],r[0]=Xc(m=>(s[0]=m,t.fallback())),o=1);else if(o===0){for(r=new Array(c),d=0;d<c;d++)i[d]=l[d],r[d]=Xc(g);o=c}else{for(E=new Array(c),p=new Array(c),a&&(h=new Array(c)),I=0,C=Math.min(o,c);I<C&&i[I]===l[I];I++);for(C=o-1,x=c-1;C>=I&&x>=I&&i[C]===l[x];C--,x--)E[x]=r[C],p[x]=s[C],a&&(h[x]=a[C]);for(A=new Map,f=new Array(x+1),d=x;d>=I;d--)b=l[d],u=A.get(b),f[d]=u===void 0?-1:u,A.set(b,d);for(u=I;u<=C;u++)b=i[u],d=A.get(b),d!==void 0&&d!==-1?(E[d]=r[u],p[d]=s[u],a&&(h[d]=a[u]),d=f[d],A.set(b,d)):s[u]();for(d=I;d<c;d++)d in E?(r[d]=E[d],s[d]=p[d],a&&(a[d]=h[d],a[d](d))):r[d]=Xc(g);r=r.slice(0,o=c),i=l.slice(0)}return r});function g(A){if(s[d]=A,a){let[f,E]=Bt(d);return a[d]=E,e(l[d],f)}return e(l[d])}}}function It(n,e){return Kn(()=>n(e||{}))}var mm=n=>`Stale read from <${n}>.`;function Em(n){let e="fallback"in n&&{fallback:()=>n.fallback};return hn(k_(()=>n.each,n.children,e||void 0))}function Pi(n){let e=n.keyed,t=hn(()=>n.when,void 0,void 0),i=e?t:hn(t,void 0,{equals:(r,s)=>!r==!s});return hn(()=>{let r=i();if(r){let s=n.children;return typeof s=="function"&&s.length>0?Kn(()=>s(e?r:()=>{if(!Kn(i))throw mm("Show");return t()})):s}return n.fallback},void 0,void 0)}function Lh(n){let e=L_(()=>n.children),t=hn(()=>{let i=e(),r=Array.isArray(i)?i:[i],s=()=>{};for(let o=0;o<r.length;o++){let a=o,l=r[o],c=s,u=hn(()=>c()?void 0:l.when,void 0,void 0),d=l.keyed?u:hn(u,void 0,{equals:(g,A)=>!g==!A});s=()=>c()||(d()?[a,u,l]:void 0)}return s});return hn(()=>{let i=t()();if(!i)return n.fallback;let[r,s,o]=i,a=o.children;return typeof a=="function"&&a.length>0?Kn(()=>a(o.keyed?s():()=>{if(Kn(t)()?.[0]!==r)throw mm("Match");return s()})):a},void 0,void 0)}function fs(n){return n}function O_(n,e,t){let i=t.length,r=e.length,s=i,o=0,a=0,l=e[r-1].nextSibling,c=null;for(;o<r||a<s;){if(e[o]===t[a]){o++,a++;continue}for(;e[r-1]===t[s-1];)r--,s--;if(r===o){let u=s<i?a?t[a-1].nextSibling:t[s-a]:l;for(;a<s;)n.insertBefore(t[a++],u)}else if(s===a)for(;o<r;)(!c||!c.has(e[o]))&&e[o].remove(),o++;else if(e[o]===t[s-1]&&t[a]===e[r-1]){let u=e[--r].nextSibling;n.insertBefore(t[a++],e[o++].nextSibling),n.insertBefore(t[--s],u),e[r]=t[s]}else{if(!c){c=new Map;let d=a;for(;d<s;)c.set(t[d],d++)}let u=c.get(e[o]);if(u!=null)if(a<u&&u<s){let d=o,g=1,A;for(;++d<r&&d<s&&!((A=c.get(e[d]))==null||A!==u+g);)g++;if(g>u-a){let f=e[o];for(;a<u;)n.insertBefore(t[a++],f)}else n.replaceChild(t[a++],e[o++])}else o++;else e[o++].remove()}}}var Zg="_$DX_DELEGATE";function G_(n,e,t,i={}){let r;return Xc(s=>{r=s,e===document?n():Yt(e,n(),e.firstChild?null:void 0,t)},i.owner),()=>{r(),e.textContent=""}}function Ft(n,e,t,i){let r,s=()=>{let a=document.createElement("template");return a.innerHTML=n,a.content.firstChild},o=e?()=>Kn(()=>document.importNode(r||(r=s()),!0)):()=>(r||(r=s())).cloneNode(!0);return o.cloneNode=o,o}function uu(n,e=window.document){let t=e[Zg]||(e[Zg]=new Set);for(let i=0,r=n.length;i<r;i++){let s=n[i];t.has(s)||(t.add(s),e.addEventListener(s,H_))}}function Uh(n,e,t){t==null?n.removeAttribute(e):n.setAttribute(e,t)}function ym(n,e){e==null?n.removeAttribute("class"):n.className=e}function ds(n,e,t,i){Array.isArray(t)?(n[`$$${e}`]=t[0],n[`$$${e}Data`]=t[1]):n[`$$${e}`]=t}function kh(n,e,t){if(!e)return t?Uh(n,"style"):e;let i=n.style;if(typeof e=="string")return i.cssText=e;typeof t=="string"&&(i.cssText=t=void 0),t||(t={}),e||(e={});let r,s;for(s in t)e[s]==null&&i.removeProperty(s),delete t[s];for(s in e)r=e[s],r!==t[s]&&(i.setProperty(s,r),t[s]=r);return t}function cr(n,e,t){return Kn(()=>n(e,t))}function Yt(n,e,t,i){if(t!==void 0&&!i&&(i=[]),typeof e!="function")return ru(n,e,i,t);Ai(r=>ru(n,e(),r,t),i)}function H_(n){let e=n.target,t=`$$${n.type}`,i=n.target,r=n.currentTarget,s=l=>Object.defineProperty(n,"target",{configurable:!0,value:l}),o=()=>{let l=e[t];if(l&&!e.disabled){let c=e[`${t}Data`];if(c!==void 0?l.call(e,c,n):l.call(e,n),n.cancelBubble)return}return e.host&&typeof e.host!="string"&&!e.host._$host&&e.contains(n.target)&&s(e.host),!0},a=()=>{for(;o()&&(e=e._$host||e.parentNode||e.host););};if(Object.defineProperty(n,"currentTarget",{configurable:!0,get(){return e||document}}),n.composedPath){let l=n.composedPath();s(l[0]);for(let c=0;c<l.length-2&&(e=l[c],!!o());c++){if(e._$host){e=e._$host,a();break}if(e.parentNode===r)break}}else a();s(i)}function ru(n,e,t,i,r){for(;typeof t=="function";)t=t();if(e===t)return t;let s=typeof e,o=i!==void 0;if(n=o&&t[0]&&t[0].parentNode||n,s==="string"||s==="number"){if(s==="number"&&(e=e.toString(),e===t))return t;if(o){let a=t[0];a&&a.nodeType===3?a.data!==e&&(a.data=e):a=document.createTextNode(e),t=to(n,t,i,a)}else t!==""&&typeof t=="string"?t=n.firstChild.data=e:t=n.textContent=e}else if(e==null||s==="boolean")t=to(n,t,i);else{if(s==="function")return Ai(()=>{let a=e();for(;typeof a=="function";)a=a();t=ru(n,a,t,i)}),()=>t;if(Array.isArray(e)){let a=[],l=t&&Array.isArray(t);if(Qh(a,e,t,r))return Ai(()=>t=ru(n,a,t,i,!0)),()=>t;if(a.length===0){if(t=to(n,t,i),o)return t}else l?t.length===0?$g(n,a,i):O_(n,t,a):(t&&to(n),$g(n,a));t=a}else if(e.nodeType){if(Array.isArray(t)){if(o)return t=to(n,t,i,e);to(n,t,null,e)}else t==null||t===""||!n.firstChild?n.appendChild(e):n.replaceChild(e,n.firstChild);t=e}}return t}function Qh(n,e,t,i){let r=!1;for(let s=0,o=e.length;s<o;s++){let a=e[s],l=t&&t[n.length],c;if(!(a==null||a===!0||a===!1))if((c=typeof a)=="object"&&a.nodeType)n.push(a);else if(Array.isArray(a))r=Qh(n,a,l)||r;else if(c==="function")if(i){for(;typeof a=="function";)a=a();r=Qh(n,Array.isArray(a)?a:[a],Array.isArray(l)?l:[l])||r}else n.push(a),r=!0;else{let u=String(a);l&&l.nodeType===3&&l.data===u?n.push(l):n.push(document.createTextNode(u))}}return r}function $g(n,e,t=null){for(let i=0,r=e.length;i<r;i++)n.insertBefore(e[i],t)}function to(n,e,t,i){if(t===void 0)return n.textContent="";let r=i||document.createTextNode("");if(e.length){let s=!1;for(let o=e.length-1;o>=0;o--){let a=e[o];if(r!==a){let l=a.parentNode===n;!s&&!o?l?n.replaceChild(r,a):n.insertBefore(r,t):l&&a.remove()}else s=!0}}else n.insertBefore(r,t);return[r]}var z_=()=>{},jg=(n,e)=>e();function q_(n,e){let t=Kn(n),i=t?[t]:[],{onEnter:r=jg,onExit:s=jg}=e,[o,a]=Bt(e.appear?[]:i),[l]=D_(),c,u=!1;function d(f,E){if(!f)return E&&E();u=!0,s(f,()=>{ui(()=>{u=!1,a(p=>p.filter(h=>h!==f)),E&&E()})})}function g(f){let E=c;if(!E)return f&&f();c=void 0,a(p=>[E,...p]),r(E,f??z_)}let A=e.mode==="out-in"?f=>u||d(f,g):e.mode==="in-out"?f=>g(()=>d(f)):f=>{d(f),g()};return B_(f=>{let E=n();return Kn(l)?(l(),f):(E!==f&&(c=E,ui(()=>Kn(()=>A(f)))),E)},e.appear?void 0:t),o}var em=n=>n instanceof Element;function Nh(n,e){if(e(n))return n;if(typeof n=="function"&&!n.length)return Nh(n(),e);if(Array.isArray(n))for(let t of n){let i=Nh(t,e);if(i)return i}return null}function W_(n,e=em,t=em){let i=hn(n);return hn(()=>Nh(i(),e))}function Y_(n){return hn(()=>{let e=n.name||"s";return{enterActive:(n.enterActiveClass||e+"-enter-active").split(" "),enter:(n.enterClass||e+"-enter").split(" "),enterTo:(n.enterToClass||e+"-enter-to").split(" "),exitActive:(n.exitActiveClass||e+"-exit-active").split(" "),exit:(n.exitClass||e+"-exit").split(" "),exitTo:(n.exitToClass||e+"-exit-to").split(" "),move:(n.moveClass||e+"-move").split(" ")}})}function Im(n){requestAnimationFrame(()=>requestAnimationFrame(n))}function J_(n,e,t,i){let{onBeforeEnter:r,onEnter:s,onAfterEnter:o}=e;r?.(t),t.classList.add(...n.enter),t.classList.add(...n.enterActive),queueMicrotask(()=>{if(!t.parentNode)return i?.();s?.(t,()=>a())}),Im(()=>{t.classList.remove(...n.enter),t.classList.add(...n.enterTo),(!s||s.length<2)&&(t.addEventListener("transitionend",a),t.addEventListener("animationend",a))});function a(l){(!l||l.target===t)&&(i?.(),t.removeEventListener("transitionend",a),t.removeEventListener("animationend",a),t.classList.remove(...n.enterActive),t.classList.remove(...n.enterTo),o?.(t))}}function X_(n,e,t,i){let{onBeforeExit:r,onExit:s,onAfterExit:o}=e;if(!t.parentNode)return i?.();r?.(t),t.classList.add(...n.exit),t.classList.add(...n.exitActive),s?.(t,()=>a()),Im(()=>{t.classList.remove(...n.exit),t.classList.add(...n.exitTo),(!s||s.length<2)&&(t.addEventListener("transitionend",a),t.addEventListener("animationend",a))});function a(l){(!l||l.target===t)&&(i?.(),t.removeEventListener("transitionend",a),t.removeEventListener("animationend",a),t.classList.remove(...n.exitActive),t.classList.remove(...n.exitTo),o?.(t))}}var K_={inout:"in-out",outin:"out-in"},Z_=n=>{let e=Y_(n);return q_(W_(()=>n.children),{mode:K_[n.mode],appear:n.appear,onEnter(t,i){J_(e(),n,t,i)},onExit(t,i){X_(e(),n,t,i)}})},Jt;function no(n){la===ur.length&&ur.push(ur.length+1);let e=la;return la=ur[e],ur[e]=n,e}function Fh(n){let e=typeof n;if(e=="number"||e=="boolean"||n==null)return`${n}`;if(e=="string")return`"${n}"`;if(e=="symbol"){let r=n.description;return r==null?"Symbol":`Symbol(${r})`}if(e=="function"){let r=n.name;return typeof r=="string"&&r.length>0?`Function(${r})`:"Function"}if(Array.isArray(n)){let r=n.length,s="[";r>0&&(s+=Fh(n[0]));for(let o=1;o<r;o++)s+=", "+Fh(n[o]);return s+="]",s}let t=/\[object ([^\]]+)\]/.exec(toString.call(n)),i;if(t&&t.length>1)i=t[1];else return toString.call(n);if(i=="Object")try{return"Object("+JSON.stringify(n)+")"}catch{return"Object"}return n instanceof Error?`${n.name}: ${n.message}
${n.stack}`:i}function $_(n){n<132||(ur[n]=la,la=n)}function j_(n,e){return n=n>>>0,eb().subarray(n/4,n/4+e)}var hs=null;function su(){return(hs===null||hs.buffer.detached===!0||hs.buffer.detached===void 0&&hs.buffer!==Jt.memory.buffer)&&(hs=new DataView(Jt.memory.buffer)),hs}function tm(n,e){return n=n>>>0,nb(n,e)}var sa=null;function eb(){return(sa===null||sa.byteLength===0)&&(sa=new Uint32Array(Jt.memory.buffer)),sa}var oa=null;function Kc(){return(oa===null||oa.byteLength===0)&&(oa=new Uint8Array(Jt.memory.buffer)),oa}function aa(n){return ur[n]}var ur=new Array(128).fill(void 0);ur.push(void 0,null,!0,!1);var la=ur.length;function Cm(n,e,t){if(t===void 0){let a=ca.encode(n),l=e(a.length,1)>>>0;return Kc().subarray(l,l+a.length).set(a),ou=a.length,l}let i=n.length,r=e(i,1)>>>0,s=Kc(),o=0;for(;o<i;o++){let a=n.charCodeAt(o);if(a>127)break;s[r+o]=a}if(o!==i){o!==0&&(n=n.slice(o)),r=t(r,i,i=o+n.length*3,1)>>>0;let a=Kc().subarray(r+o,r+i),l=ca.encodeInto(n,a);o+=l.written,r=t(r,i,o,1)>>>0}return ou=o,r}function Ur(n){let e=aa(n);return $_(n),e}var Zc=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0});Zc.decode();var tb=2146435072,wh=0;function nb(n,e){return wh+=e,wh>=tb&&(Zc=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0}),Zc.decode(),wh=e),Zc.decode(Kc().subarray(n,n+e))}var ca=new TextEncoder;"encodeInto"in ca||(ca.encodeInto=function(n,e){let t=ca.encode(n);return e.set(t),{read:n.length,written:t.length}});var ou=0,nm=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(n=>Jt.__wbg_vt_free(n>>>0,1)),au=class xm{static __wrap(e){e=e>>>0;let t=Object.create(xm.prototype);return t.__wbg_ptr=e,nm.register(t,t.__wbg_ptr,t),t}__destroy_into_raw(){let e=this.__wbg_ptr;return this.__wbg_ptr=0,nm.unregister(this),e}free(){let e=this.__destroy_into_raw();Jt.__wbg_vt_free(e,0)}feed(e){let t=Cm(e,Jt.__wbindgen_export,Jt.__wbindgen_export2),i=ou,r=Jt.vt_feed(this.__wbg_ptr,t,i);return Ur(r)}resize(e,t){let i=Jt.vt_resize(this.__wbg_ptr,e,t);return Ur(i)}getSize(){try{let r=Jt.__wbindgen_add_to_stack_pointer(-16);Jt.vt_getSize(r,this.__wbg_ptr);var e=su().getInt32(r+0,!0),t=su().getInt32(r+4,!0),i=j_(e,t).slice();return Jt.__wbindgen_export3(e,t*4,4),i}finally{Jt.__wbindgen_add_to_stack_pointer(16)}}getLine(e,t){let i=Jt.vt_getLine(this.__wbg_ptr,e,t);return Ur(i)}getCursor(){let e=Jt.vt_getCursor(this.__wbg_ptr);return Ur(e)}};Symbol.dispose&&(au.prototype[Symbol.dispose]=au.prototype.free);function ib(n,e,t,i){let r=Jt.create(n,e,t,i);return au.__wrap(r)}var rb=new Set(["basic","cors","default"]);async function sb(n,e){if(typeof Response=="function"&&n instanceof Response){if(typeof WebAssembly.instantiateStreaming=="function")try{return await WebAssembly.instantiateStreaming(n,e)}catch(i){if(n.ok&&rb.has(n.type)&&n.headers.get("Content-Type")!=="application/wasm")console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n",i);else throw i}let t=await n.arrayBuffer();return await WebAssembly.instantiate(t,e)}else{let t=await WebAssembly.instantiate(n,e);return t instanceof WebAssembly.Instance?{instance:t,module:n}:t}}function _m(){let n={};return n.wbg={},n.wbg.__wbg___wbindgen_debug_string_adfb662ae34724b6=function(e,t){let i=Fh(aa(t)),r=Cm(i,Jt.__wbindgen_export,Jt.__wbindgen_export2),s=ou;su().setInt32(e+4,s,!0),su().setInt32(e+0,r,!0)},n.wbg.__wbg___wbindgen_throw_dd24417ed36fc46e=function(e,t){throw new Error(tm(e,t))},n.wbg.__wbg_new_13317ed16189158e=function(){let e=new Array;return no(e)},n.wbg.__wbg_new_4ceb6a766bf78b04=function(){let e=new Object;return no(e)},n.wbg.__wbg_set_3f1d0b984ed272ed=function(e,t,i){aa(e)[Ur(t)]=Ur(i)},n.wbg.__wbg_set_8b6a9a61e98a8881=function(e,t,i){aa(e)[t>>>0]=Ur(i)},n.wbg.__wbindgen_cast_2241b6af4c4b2941=function(e,t){let i=tm(e,t);return no(i)},n.wbg.__wbindgen_cast_4625c577ab2ec9ee=function(e){let t=BigInt.asUintN(64,e);return no(t)},n.wbg.__wbindgen_cast_d6cd19b81560fd6e=function(e){return no(e)},n.wbg.__wbindgen_object_clone_ref=function(e){let t=aa(e);return no(t)},n.wbg.__wbindgen_object_drop_ref=function(e){Ur(e)},n}function bm(n,e){return Jt=n.exports,Oh.__wbindgen_wasm_module=e,hs=null,sa=null,oa=null,Jt}function ob(n){if(Jt!==void 0)return Jt;typeof n<"u"&&(Object.getPrototypeOf(n)===Object.prototype?{module:n}=n:console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));let e=_m();n instanceof WebAssembly.Module||(n=new WebAssembly.Module(n));let t=new WebAssembly.Instance(n,e);return bm(t,n)}async function Oh(n){if(Jt!==void 0)return Jt;typeof n<"u"&&(Object.getPrototypeOf(n)===Object.prototype?{module_or_path:n}=n:console.warn("using deprecated parameters for the initialization function; pass a single object instead"));let e=_m();(typeof n=="string"||typeof Request=="function"&&n instanceof Request||typeof URL=="function"&&n instanceof URL)&&(n=fetch(n));let{instance:t,module:i}=await sb(await n,e);return bm(t,i)}var ab=Object.freeze({__proto__:null,Vt:au,create:ib,default:Oh,initSync:ob}),lb=[62,0,0,0,63,52,53,54,55,56,57,58,59,60,61,0,0,0,0,0,0,0,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,0,0,0,0,0,0,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51];function Hc(n){return lb[n-43]}function cb(n){let e=n.endsWith("==")?2:n.endsWith("=")?1:0,t=n.length,i=new Uint8Array(3*(t/4)),r;for(let s=0,o=0;s<t;s+=4,o+=3)r=Hc(n.charCodeAt(s))<<18|Hc(n.charCodeAt(s+1))<<12|Hc(n.charCodeAt(s+2))<<6|Hc(n.charCodeAt(s+3)),i[o]=r>>16,i[o+1]=r>>8&255,i[o+2]=r&255;return i.subarray(0,i.length-e)}var ub=cb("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ACABLwEIOwECDCQLIABBAToAACAAIAEvAQg7AQIMIwsgAEECOgAAIAAgAS8BCDsBAgwiCyAAQQo6AAAgACABLwEIOwECDCELIABBIjoAACAAIAEvAQg7AQIMIAsgAEEvOgAAIAAgAS8BCDsBAgwfCyAAQTA6AAAgACABLwEIOwECDB4LIABBCzoAACAAIAEvARg7AQQgACABLwEIOwECDB0LIAEvAQgOBBQTExUTCyADIAQgASgChARBhNzAABBtIANBQGsiASADKAIAIgIgAiADKAIEQQR0ahAmIANBO2ogAUEIaigCADYAACADIAMpAkA3ADMgAEErOgAAIAAgAykAMDcAASAAQQhqIANBN2opAAA3AAAMGwsgA0EIaiAEIAEoAoQEQZTcwAAQbSADQUBrIgEgAygCCCICIAIgAygCDEEEdGoQJiADQTtqIAFBCGooAgA2AAAgAyADKQJANwAzIABBJToAACAAIAMpADA3AAEgAEEIaiADQTdqKQAANwAADBoLIANBGGogBCABKAKEBEGk3MAAEG0gAyADKQMYNwJMIANB1gBqIANBzABqEAsCfyADLQBWQRJGBEBBACEBQQAhBEEBDAELIANBEGpBBEEBQQVBlMjAABBXIANB2gBqLQAAIQEgAygCECECIAMoAhQiBCADKABWNgAAIARBBGogAToAACADQQE2AjggAyAENgI0IAMgAjYCMCADIAMpAkw3AkBBBSECQQEhAQNAIANB2wBqIANBQGsQCyADLQBbQRJGRQRAIAMoAjAgAUYEQCADQTBqIAFBAUEBQQUQZCADKAI0IQQLIAIgBGoiBSADKABbNgAAIAVBBGogA0HfAGotAAA6AAAgAyABQQFqIgE2AjggAkEFaiECDAELCyADKAIwIQQgAygCNAshAiAAIAE2AgwgACACNgIIIAAgBDYCBCAAQSk6AAAMGQsgAEETOgAAIAAgAS8BGDsBBCAAIAEvAQg7AQIMGAsgAEEnOgAADBcLIABBJjoAAAwWCyAAQTI6AAAMFQsgAEEXOwEADBQLIABBlwI7AQAMEwsgAEGXBDsBAAwSCyAAQZcGOwEADBELIABBMjoAAAwQCyAAQRg7AQAMDwsgAEGYAjsBAAwOCyAAQZgEOwEADA0LIABBMjoAAAwMCyAAQQc7AQAMCwsgAEGHAjsBAAwKCyAAQYcEOwEADAkLIABBMjoAAAwICyAAQS47AQAMBwsgAEGuAjsBAAwGCyABLwEIQQhGDQMgAEEyOgAADAULIAVBIUcNAyAAQRQ6AAAMBAsgBUE/Rw0CIANBIGogBCABKAKEBEG03MAAEG0gA0FAayIBIAMoAiAiAiACIAMoAiRBBHRqECcgA0E7aiABQQhqKAIANgAAIAMgAykCQDcAMyAAQRI6AAAgACADKQAwNwABIABBCGogA0E3aikAADcAAAwDCyAFQT9HDQEgA0EoaiAEIAEoAoQEQcTcwAAQbSADQUBrIgEgAygCKCICIAIgAygCLEEEdGoQJyADQTtqIAFBCGooAgA2AAAgAyADKQJANwAzIABBEDoAACAAIAMpADA3AAEgAEEIaiADQTdqKQAANwAADAILIABBMToAACAAIAEvARg7AQQgACABLwEoOwECDAELIABBMjoAAAsgA0HgAGokAAvaCwIPfwJ+IwBB0ABrIgIkACABQQRqIQwgAkFAayENIAJBJWohDiACQRxqIQ8gASgCJCEFIAEoAhQhECABKAIQIQMCQAJAAn8CQANAIAEoAgAhBiABQYCAgIB4NgIAIAEoAgQhCwJAAkACQAJAAkAgBkGAgICAeEcEQCABKQIIIREgCyEHDAELAkAgAyAQRgRAQYCAgIB4IQYMAQsgASADQRBqIgg2AhAgAykCCCERIAMoAgQhByADKAIAIQYgCCEDC0GAgICAeCALEJgBIAZBgICAgHhGDQELIAIgBzYCDCACIAY2AgggAiARNwIQIBFCIIghEkF/IAUgEaciBEcgBCAFSxtB/wFxDgICAwELQYCAgIB4IAcQmAEgAEGAgICAeDYCACABQYCAgIB4NgIADAcLAkAgEqdBAXENACAFIAQgByAEEDBrIgMgAyAFSRsiAyAESw0AIAIgAzYCECADIQQLAn9BgICAgHggBCAFTQ0AGgJAAkAgByAEIAVBuNrAABCGASgCBEUEQCACQThqIgMgAkEIaiIIIAVBAWsQOSACQTBqIANBCGooAgA2AgAgAiACKQI4NwMoIAItABQhBCADQRBqIAIoAgwgAigCECIHIAdBAWtB2NrAABCGASIHQRBqLwEAOwEAIAJCoICAgBA3AjggAiAHKQIINwJAIAggA0Ho2sAAEE4gAiAEOgA0IAItABRBAXFFDQEMAgsgAkE4aiIDIAJBCGogBRA5IAJBMGogA0EIaigCADYCACACIAIpAjg3AyggAiACLQAUIgM6ADQgAw0BCyACQShqEIEBCyACKAIwBEAgAkFAayACQTRqKAIANgIAIAJBAToAFCACIAIpAiw3AzggAigCKAwBCyACKAIoIAIoAixBFBCVAUGAgICAeAshA0GAgICAeCALEJgBIAEgAzYCACAMIAIpAzg3AgAgDEEIaiACQUBrKAIANgIAIABBCGogAkEQaikCADcCACAAIAIpAgg3AgAMBgsgACARNwIIIAAgBzYCBCAAIAY2AgAMBQsCQCADIBBHBEAgASADQRBqIgg2AhAgAygCACIGQYCAgIB4Rw0BCyACQQA7AEAgAkECOgA8IAJBAjoAOCACQQhqIgEgBSACQThqEDogACACKQIINwIAIAJBADoAFCAAQQhqIAFBCGopAgA3AgAMBQsgA0EMaigCACEJIA8gAykCBDcCACAPQQhqIAk2AgAgAiAGNgIYIAUgBGsiCUUNASASp0EBcUUEQCACQQA7AEAgAkECOgA8IAJBAjoAOCACQQhqIAUgAkE4ahA6DAILIAItACRFBEAgAkEYahCBAQsgAigCHCEDIAIoAiAiCiAJTQRAIAJBCGoiBCADIAoQdgJAIAItACQiBg0AIAJBADoAFCACKAIQIAVPDQAgAkEAOwBAIAJBAjoAPCACQQI6ADggBCAFIAJBOGoQOgsgAigCGCADQRQQlQEgBkUNBEGAgICAeCALEJgBIAFBCGogAkEQaikCADcCACABIAIpAgg3AgBBgICAgHggAhCYASAIIQMMAQsLIAMgCiAJQfjZwAAQhgEoAgRFBEAgDUEIaiAHIAQgBEEBa0GI2sAAEIYBIghBEGovAQA7AQAgDSAIKQIINwIAIAJCoICAgBA3AjggAkEIaiACQThqQZjawAAQTiAJQQFrIQkLIAkgCk0EQCACQQhqIAMgCRB2IAIoAhghBiADIAogCRB+IAZBgICAgHhGDQMgCiAKIAlrIgggCCAKSxshBCACLQAkDAILIAkgCkGo2sAAEKIBAAsgAkEqaiAOQQJqLQAAOgAAIAIgDi8AADsBKCACKAIgIQQgAigCHCEDIAItACQLIQhBgICAgHggCxCYASABIAg6AAwgASAENgIIIAEgAzYCBCABIAY2AgAgASACLwEoOwAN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AiAAEHogAiADEHogASgCGAVBgAELIAEoAgggASgCDBCXASABQSBqJAALpwEBAn8jAEEgayICJAAgAiAAKAJoNgIMIAJBADoAHCACIAAoAlQiAzYCECACIAMgACgCWEECdGo2AhQgAiACQQxqNgIYIAACfwJAAkADQCABQQFrIgEEQCACQRBqEEANAQwCCwsgAkEQahBAIgENAQsgACgCnAEiA0EBayIADAELIAAoApwBIgNBAWshACABKAIACyIBIAAgASADSRs2AmggAkEgaiQAC6MBAQF/IwBBQGoiAyQAIANBHGogABBVIAMoAhwiACABIAIQIyADQShqIABB4ABqKAIAIABB5ABqKAIAECAgA0EQaiAAECEgAyADKQMQNwI0IANBCGogAygCLCADKAIwEFIgAygCDCEAIAMoAghBAXEEQCADIAA2AjwgA0E8akHswsAAEDwACyADQShqEGwgAygCICADKAIkEKEBIANBQGskACAAC5kBAQN/IAFBbGwhAiABQf////8DcSEDIAAgAUEUbGohAUEAIQACQANAIAJFDQECQCABQRRrIgQoAgBBIEcNACABQRBrKAIAQQFHDQAgAUEMay0AAEECRw0AIAFBCGstAABBAkcNACABQQRrLQAADQAgAUEDay0AAEEfcQ0AIAJBFGohAiAAQQFqIQAgBCEBDAELCyAAIQMLIAMLoAEBA38jAEEQayIFJAAgBUEIaiAAIAEgAkHgzsAAEF8gBSgCDCIGIAMgAiABayIHIAMgB0kbIgNPBEAgBiADayIGIAUoAgggBkEEdGogAxATIAAgASABIANqIAQQKCABBEAgACABQQFrQfDOwAAQWkEAOgAMCyAAIAJBAWtBgM/AABBaQQA6AAwgBUEQaiQADwtBzMnAAEEhQfDJwAAQZwALiwEBAn8jAEEQayICJAAgAkKAgICAwAA3AgQgAkEANgIMIAFBCGsiA0EAIAEgA08bIgFBA3YgAUEHcUEAR2ohAUEIIQMDQCABBEAgAkEEaiADQaziwAAQcSABQQFrIQEgA0EIaiEDDAEFIAAgAikCBDcCACAAQQhqIAJBDGooAgA2AgAgAkEQaiQACwsLjQEBBH8gASAAKAIAIAAoAggiBGtLBEAgACAEIAFBAUEBEGQgACgCCCEECyAAKAIEIARqIQVBASABIAFBAU0bIgZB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dGo2AgALRAEBfyABKAIAIgIgASgCBEYEQCAAQYCAgIB4NgIADwsgASACQRBqNgIAIAAgAikCADcCACAAQQhqIAJBCGopAgA3AgALOwEDfwNAIAJBFEZFBEAgACACaiIDKAIAIQQgAyABIAJqIgMoAgA2AgAgAyAENgIAIAJBBGohAgwBCwsLOwEDfwNAIAJBJEZFBEAgACACaiIDKAIAIQQgAyABIAJqIgMoAgA2AgAgAyAENgIAIAJBBGohAgwBCwsLQAECfyAAKAIAIAAoAgRBBBCVASAAKAIMIQEgACgCECIAKAIAIgIEQCABIAIRAgALIAAoAgQiAARAIAEgABA7Cws6AQF/AkAgAkF/RwRAIAJBAWohBCACQSBJDQEgBEEgIAMQogEACyADEHMACyAAIAQ2AgQgACABNgIACzgAAkAgAWlBAUcNAEGAgICAeCABayAASQ0AIAAEQEH4qsEALQAAGiABIAAQFSIBRQ0BCyABDwsACy0BAX8gASAAKAIATwR/IAAoAgQhAiAALQAIRQRAIAEgAk0PCyABIAJJBUEACwtwAQN/IAAoAgAiBCAAKAIIIgVGBEAjAEEQayIDJAAgA0EIaiAAIARBAUECQQgQJCADKAIIIgRBgYCAgHhHBEAgAygCDBogBCACEJ0BAAsgA0EQaiQACyAAIAVBAWo2AgggACgCBCAFQQN0aiABNwEACzQBAX8gACgCCCIDIAAoAgBGBEAgACACEGILIAAgA0EBajYCCCAAKAIEIANBAnRqIAE2AgALLgEBfyMAQRBrIgIkACACQQhqIAEgABCCASACKAIIIgAEQCACQRBqJAAgAA8LAAs3AQF/IwBBIGsiASQAIAFBADYCGCABQQE2AgwgAUGM6cAANgIIIAFCBDcCECABQQhqIAAQgAEACyUAIABBgQJPBEAgAEEeIABnIgBrdiAAQQF0a0E8ag8LIABBBHYLKwAgAiADSQRAIAMgAiAEEKMBAAsgACACIANrNgIEIAAgASADQRRsajYCAAsvAQF/IAAgAhCEASAAKAIEIAAoAggiA0EUbGogASACQRRsEBQaIAAgAiADajYCCAsrACABIANLBEAgASADIAQQowEACyAAIAMgAWs2AgQgACACIAFBBHRqNgIACy8AAkACQCADaUEBRw0AQYCAgIB4IANrIAFJDQAgACABIAMgAhAiIgANAQsACyAACywAA0AgAQRAIAAoAgAgAEEEaigCAEEUEJUBIAFBAWshASAAQRBqIQAMAQsLCzIBAX8gACgCCCECIAEgACgCAEECai0AABCRASEBIAAoAgQgAiABEAEgACACQQFqNgIICyoAIAAgACgCaCABaiIBIAAoApwBIgBBAWsgACABSxtBACABQQBOGzYCaAszAQJ/IAAgACgCqAEiAiAAKAKsAUEBaiIDIAEgAEGyAWoQMSAAKAJgIAAoAmQgAiADEEoLMwECfyAAIAAoAqgBIgIgACgCrAFBAWoiAyABIABBsgFqEBogACgCYCAAKAJkIAIgAxBKCyoAIAEgAkkEQEGkyMAAQSNBvMnAABBnAAsgAiAAIAJBFGxqIAEgAmsQFws1ACAAIAApAnQ3AmggACAAKQF8NwGyASAAIAAvAYYBOwG+ASAAQboBaiAAQYQBai8BADsBAAvsAQICfwF+IwBBEGsiAiQAIAJBATsBDCACIAE2AgggAiAANgIEIwBBEGsiASQAIAJBBGoiACkCACEEIAEgADYCDCABIAQ3AgQjAEEQayIAJAAgAUEEaiIBKAIAIgIoAgwhAwJAAkACQAJAIAIoAgQOAgABAgsgAw0BQQEhAkEAIQMMAgsgAw0AIAIoAgAiAigCBCEDIAIoAgAhAgwBCyAAQYCAgIB4NgIAIAAgATYCDCABKAIIIgEtAAkaIABBFSABLQAIEEEACyAAIAM2AgQgACACNgIAIAEoAggiAS0ACRogAEEWIAEtAAgQQQALKwECfwJAIAAoAgQgACgCCCIBEDAiAkUNACABIAJJDQAgACABIAJrNgIICwsmACACBEBB+KrBAC0AABogASACEBUhAQsgACACNgIEIAAgATYCAAsjAQF/IAEgACgCACAAKAIIIgJrSwRAIAAgAiABQQRBEBBkCwsjAQF/IAEgACgCACAAKAIIIgJrSwRAIAAgAiABQQRBFBBkCwslACAAQQE2AgQgACABKAIEIAEoAgBrQQR2IgE2AgggACABNgIACxsAIAEgAk0EQCACIAEgAxBCAAsgACACQRRsagsgACABIAJNBEAgAiABQeTjwAAQQgALIAAgAmpBAToAAAsbACABIAJNBEAgAiABIAMQQgALIAAgAkEEdGoLAwAACwMAAAsDAAALAwAACwMAAAsDAAALGgBB+KrBAC0AABpBBCAAEBUiAARAIAAPCwALAwAACxYAIAFBAXFFBEAgALgQBw8LIACtEAgLRAEBfyAAIAAoAgBBAWsiATYCACABRQRAIABBDGoQRwJAIABBf0YNACAAIAAoAgRBAWsiATYCBCABDQAgAEGcBhA7CwsLHgEBfyAAKAIQIgEgACgCFBB5IAAoAgwgAUEQEJUBCx4BAX8gACgCBCIBIAAoAggQeSAAKAIAIAFBEBCVAQsQACAABEAgASAAIAJsEDsLCxYAIABBEGoQTyAAKAIAIAAoAgQQmAELFAAgACAAKAIAQQFrNgIAIAEQkgELFwAgAEGAgICAeEcEQCAAIAFBFBCVAQsLEwAgAARADwtBpKnBAEEbEKgBAAsPACAAQYQBTwRAIAAQAgsLDQAgAQRAIAAgARA7CwsNACABBEAgACABEDsLCzwAIABFBEAjAEEgayIAJAAgAEEANgIYIABBATYCDCAAQdDEwAA2AgggAEIENwIQIABBCGogARCAAQALAAsRACAAKAIIIAAoAgBBAhCVAQsUACAAQQA2AgggAEKAgICAEDcCAAsSACAAIAFBkM3AABBaQQE6AAwLDgAgAEEANgIAIAEQkgELawEBfyMAQTBrIgMkACADIAE2AgQgAyAANgIAIANBAjYCDCADQejpwAA2AgggA0ICNwIUIAMgA0EEaq1CgICAgIABhDcDKCADIAOtQoCAgICAAYQ3AyAgAyADQSBqNgIQIANBCGogAhCAAQALawEBfyMAQTBrIgMkACADIAE2AgQgAyAANgIAIANBAjYCDCADQcjpwAA2AgggA0ICNwIUIAMgA0EEaq1CgICAgIABhDcDKCADIAOtQoCAgICAAYQ3AyAgAyADQSBqNgIQIANBCGogAhCAAQALawEBfyMAQTBrIgMkACADIAE2AgQgAyAANgIAIANBAjYCDCADQZzqwAA2AgggA0ICNwIUIAMgA0EEaq1CgICAgIABhDcDKCADIAOtQoCAgICAAYQ3AyAgAyADQSBqNgIQIANBCGogAhCAAQALDgBB8OXAAEErIAAQZwALCwAgACMAaiQAIwALDgBBv6nBAEHPABCoAQALCQAgACABEAYACwwAIAAgASkCADcDAAsKACAAKAIAEJoBCw0AIABBgICAgHg2AgALCQAgAEEANgIACwYAIAAQTwsL0m0gAEGAgMAAC0AXAAAABAAAAAQAAAAYAAAAY2FsbGVkIGBSZXN1bHQ6OnVud3JhcCgpYCBvbiBhbiBgRXJyYCB2YWx1ZUVycm9yAEG/icAACwF4AEHgicAACxD/////////////////////AEGGisAACw8BAAAAAAAgAAAAAAAAAAIAQcCKwAALIP//////////////////////////////////////////AEGki8AACwgQAAAAAAAAAQBBwLjAAAsC/wcAQdS4wAALBw8A////9f8AQYC5wAALFv///////////////////////////wMAQaC5wAALHf////////////////////////////////////8PAEH/ucAACxj8//////////////////////////////8AQaC6wAALPv//////////////////////////////////////////////////////////////////////////////////AEGMu8AACzj/////////////////////////////////////////////////////////////////////////fwBB4LvAAAvRAf////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////8DAEHAvcAACyf//////////////////////////////////////////////////w8AQcDAwAALwSNzcmMvbGliLnJzAAABAA8A8BoPAAAAAADiJQAA5SUAAAAAAACw4AAAv+AAAAAAAAA8+wEAafsBAAAAAABq+wEAbPsBAAAAAACAJQAAnyUAAAAAAAAA+wEAO/sBAAAAAABhdHRlbXB0ZWQgdG8gdGFrZSBvd25lcnNoaXAgb2YgUnVzdCB2YWx1ZSB3aGlsZSBpdCB3YXMgYm9ycm93ZWRiZ3RleHRjb2RlcG9pbnRzcmFzdGVyX3N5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VVVVVRVRVVVVVVVVVQAAAAAAAEBVVVVVVVVVVVXVV1VVVVVVVVVVVVVVBQAAVFVVVVVVVVVVVVVVVVUVAABVVVFVVVVVVQUQAAABAVBVVVVVVVVVVVVVAVVVVVVV/////39VVVVQVQAAVVVVVVVVVVVVVQUAQcD8wAALmARAVVVVVVVVVVVVVVVVVUVUAQBUUQEAVVUFVVVVVVVVVVFVVVVVVVVVVVVVVVVVVUQBVFVRVRVVVQVVVVVVVVVFQVVVVVVVVVVVVVVVVVVVVEEVFFBRVVVVVVVVVVBRVVVBVVVVVVVVVVVVVVVVVVVUARBUUVVVVVUFVVVVVVUFAFFVVVVVVVVVVVVVVVVVVQQBVFVRVQFVVQVVVVVVVVVVRVVVVVVVVVVVVVVVVVVVRVRVVVFVFVVVVVVVVVVVVVVUVFVVVVVVVVVVVVVVVVUEVAUEUFVBVVUFVVVVVVVVVVFVVVVVVVVVVVVVVVVVVRREBQRQVUFVVQVVVVVVVVVVUFVVVVVVVVVVVVVVVVUVRAFUVUFVFVVVBVVVVVVVVVVRVVVVVVVVVVVVVVVVVVVVVVVFFQVEVRVVVVVVVVVVVVVVVVVVVVVVVVVVVVEAQFVVFQBAVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUQAAVFVVAEBVVVVVVVVVVVVVVVVVVVVVVVVQVVVVVVVVEVFVVVVVVVVVVVVVVVVVAQAAQAAEVQEAAAEAAAAAAAAAAFRVRVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUBBABBQVVVVVVVVVAFVFVVVQFUVVVFQVVRVVVVUVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVaqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqgBBgIHBAAuQA1VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVAVVVVVVVVVVVVVVVVQVUVVVVVVVVBVVVVVVVVVUFVVVVVVVVVQVVVVV///33//3XX3fW1ddVEABQVUUBAABVV1FVVVVVVVVVVVVVFQBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUFVVVVVVVVVVVFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUAVVFVFVQFVVVVVVVVVVVVVVVVVVVVVVVVVVVVXFRRVVVVVVVVVVVVVVVVVVUUAQEQBAFQVAAAUVVVVVVVVVVVVVVVVAAAAAAAAAEBVVVVVVVVVVVVVVVUAVVVVVVVVVVVVVVVVAABQBVVVVVVVVVVVVRUAAFVVVVBVVVVVVVVVBVAQUFVVVVVVVVVVVVVVVVVFUBFQVVVVVVVVVVVVVVVVVVUAAAVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUAAAAAEAFRRVVRQVVVVVVVVVVVVVVVVVVVVVVUAQaCEwQALkwhVVRUAVVVVVVVVBUBVVVVVVVVVVVVVVVUAAAAAVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVAAAAAAAAAABUVVVVVVVVVVVV9VVVVWlVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf1X11VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV9VVVVVVVfVVVVVVVVVVVVVVVV////VVVVVVVVVVVVVdVVVVVV1VVVVV1V9VVVVVV9VV9VdVVXVVVVVXVV9V11XVVd9VVVVVVVVVVXVVVVVVVVVVV31d9VVVVVVVVVVVVVVVVVVVX9VVVVVVVVV1VV1VVVVVVVVVVVVVVVVVVVVVVVVVVVVVXVV1VVVVVVVVVVVVVVVVddVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVRVQVVVVVVVVVVVVVVVVVVVV/f///////////////19V1VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUAAAAAAAAAAKqqqqqqqpqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqVVVVqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqpaVVVVVVVVqqqqqqqqqqqqqqqqqqoKAKqqqmqpqqqqqqqqqqqqqqqqqqqqqqqqqqpqgaqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqpVqaqqqqqqqqqqqqqpqqqqqqqqqqqqqqqqqKqqqqqqqqqqqmqqqqqqqqqqqqqqqqqqqqqqqqqqqqpVVZWqqqqqqqqqqqqqqmqqqqqqqqqqqqqqVVWqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqVVVVVVVVVVVVVVVVVVVVVaqqqlaqqqqqqqqqqqqqqqqqalVVVVVVVVVVVVVVVVVfVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVFUAAAFBVVVVVVVVVBVVVVVVVVVVVVVVVVVVVVVVVVVVVUFVVVUVFFVVVVVVVVUFVVFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVQVVVVVVVVAAAAAFBVRRVVVVVVVVVVVVUFAFBVVVVVVRUAAFBVVVWqqqqqqqqqVkBVVVVVVVVVVVVVVRUFUFBVVVVVVVVVVVVRVVVVVVVVVVVVVVVVVVVVVQFAQUFVVRVVVVRVVVVVVVVVVVVVVVRVVVVVVVVVVVVVVVUEFFQFUVVVVVVVVVVVVVVQVUVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVRVFFVVVVVqqqqqqqqqqqqVVVVAAAAAABAFQBBv4zBAAvhDFVVVVVVVVVVRVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVQAAAPCqqlpVAAAAAKqqqqqqqqqqaqqqqqpqqlVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVRWpqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqpWVVVVVVVVVVVVVVVVVVUFVFVVVVVVVVVVVVVVVVVVVapqVVUAAFRVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVBUBVAUFVAFVVVVVVVVVVVVVAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVQVVVVVVVVdVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVFVRVVVVVVVVVVVVVVVVVVVVVVVVVAVVVVVVVVVVVVVVVVVVVVVVVBQAAVFVVVVVVVVVVVVVVBVBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVRVVVVVVVVVVVVVVVVVQAAAEBVVVVVVVVVVVVVFFRVFVBVVVVVVVVVVVVVVRVAQVVFVVVVVVVVVVVVVVVVVVVVQFVVVVVVVVVVFQABAFRVVVVVVVVVVVVVVVVVVRVVVVVQVVVVVVVVVVVVVVVVBQBABVUBFFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVFVAEVUVRVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUVFQBAVVVVVVVQVVVVVVVVVVVVVVVVVRVEVFVVVVUVVVVVBQBUAFRVVVVVVVVVVVVVVVVVVVVVAAAFRFVVVVVVRVVVVVVVVVVVVVVVVVVVVVVVVVVVFABEEQRVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVRUFUFUQVFVVVVVVVVBVVVVVVVVVVVVVVVVVVVVVVVVVVRUAQBFUVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVRVRABBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVAQUQAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVFQAAQVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVFUVBBFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUABVVUVVVVVVVVVQEAQFVVVVVVVVVVVRUABEBVFVVVAUABVVVVVVVVVVVVVQAAAABAUFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUAQAAQVVVVVVVVVVVVVVVVVVVVVVVVVVUFAAAAAAAFAARBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVAUBFEAAAVVVVVVVVVVVVVVVVVVVVVVVVUBFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUVVFVVQFVVVVVVVVVVVVVVVQVAVURVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVBUAAABQVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUAVFVVVVVVVVVVVVVVVVVVAEBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVFVVVVVVVVVVVVVVVVVVVVRVAVVVVVVVVVVVVVVVVVVVVVVVVVapUVVVaVVVVqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqVVWqqqqqqqqqqqqqqqqqqqqqqqqqqqpaVVVVVVVVVVVVVaqqVlVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVaqpqmmqqqqqqqqqqmpVVVVlVVVVVVVVVWpZVVVVqlVVqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqpVVVVVVVVVVUEAVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUAQauZwQALdVAAAAAAAEBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVURUAUAAAAAQAEAVVVVVVVVVQVQVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVBVRVVVVVVVVVVVVVVVVVVQBBrZrBAAsCQBUAQbuawQALxQZUVVFVVVVUVVVVVRUAAQAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVAEAAAAAAFAAQBEBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVRVVVVVVVVVVVVVVVVVVVVQBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVQBAVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVAEBVVVVVVVVVVVVVVVVVVVdVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV1VVVVVVVVVVVVVVVVVVVVXX9/39VVVVVVVVVVVVVVVVVVVVVVVX1////////blVVVaqquqqqqqrq+r+/VaqqVlVfVVVVqlpVVVVVVVX//////////1dVVf3/3///////////////////////9///////VVVV/////////////3/V/1VVVf////9XV///////////////////////f/f/////////////////////////////////////////////////////////////1////////////////////19VVdV/////////VVVVVXVVVVVVVVV9VVVVV1VVVVVVVVVVVVVVVVVVVVVVVVVV1f///////////////////////////1VVVVVVVVVVVVVVVf//////////////////////X1VXf/1V/1VV1VdV//9XVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV////VVdVVVVVVVX//////////////3///9//////////////////////////////////////////////////////////////VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf///1f//1dV///////////////f/19V9f///1X//1dV//9XVaqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqpaVVVVVVVVVVVZllVhqqVZqlVVVVVVlVVVVVVVVVWVVVUAQY6hwQALAQMAQZyhwQALiQlVVVVVVZVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVRUAlmpaWmqqBUCmWZVlVVVVVVVVVVUAAAAAVVZVValWVVVVVVVVVVVVVlVVVVVVVVVVAAAAAAAAAABUVVVVlVlZVVVlVVVpVVVVVVVVVVVVVVWVVpVqqqqqVaqqWlVVVVlVqqqqVVVVVWVVVVpVVVVVpWVWVVVVlVVVVVVVVaaWmpZZWWWplqqqZlWqVVpZVVpWZVVVVWqqpaVaVVVVpapaVVVZWVVVWVVVVVVVlVVVVVVVVVVVVVVVVVVVVVVVVVVVZVX1VVVVaVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVaqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqaqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqVaqqqqqqqqqqqlVVVaqqqqqlWlVVmqpaVaWlVVpapZalWlVVVaVaVZVVVVV9VWlZpVVfVWZVVVVVVVVVVWZV////VVVVmppqmlVVVdVVVVVV1VVVpV1V9VVVVVW9Va+quqqrqqqaVbqq+q66rlVd9VVVVVVVVVVXVVVVVVlVVVV31d9VVVVVVVVVpaqqVVVVVVVV1VdVVVVVVVVVVVVVVVVXrVpVVVVVVVVVVVWqqqqqqqqqaqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqgAAAMCqqlpVAAAAAKqqqqqqqqqqaqqqqqpqqlVVVVVVVVVVVVVVVQVUVVVVVVVVVVVVVVVVVVVVqmpVVQAAVFmqqmpVqqqqqqqqqlqqqqqqqqqqqqqqqqqqqlpVqqqqqqqqqrr+/7+qqqqqVlVVVVVVVVVVVVVVVVX1////////L25peC9zdG9yZS8yOGh5emZsMzM4a3M0YW1oYTd2cHBubGJxMXMxbnFhdi1ydXN0LWRlZmF1bHQtMS44NS4wL2xpYi9ydXN0bGliL3NyYy9ydXN0L2xpYnJhcnkvYWxsb2Mvc3JjL3Jhd192ZWMucnMvaG9tZS9ydW5uZXIvLmNhcmdvL3JlZ2lzdHJ5L3NyYy9pbmRleC5jcmF0ZXMuaW8tMTk0OWNmOGM2YjViNTU3Zi93YXNtLWJpbmRnZW4tMC4yLjEwNi9zcmMvY29udmVydC9zbGljZXMucnMvaG9tZS9ydW5uZXIvLmNhcmdvL3JlZ2lzdHJ5L3NyYy9pbmRleC5jcmF0ZXMuaW8tMTk0OWNmOGM2YjViNTU3Zi93YXNtLWJpbmRnZW4tMC4yLjEwNi9zcmMvZXh0ZXJucmVmLnJzHVQQAGcAAAB/AAAAEQAAAB1UEABnAAAAjAAAABEAAABudWxsIHBvaW50ZXIgcGFzc2VkIHRvIHJ1c3RyZWN1cnNpdmUgdXNlIG9mIGFuIG9iamVjdCBkZXRlY3RlZCB3aGljaCB3b3VsZCBsZWFkIHRvIHVuc2FmZSBhbGlhc2luZyBpbiBydXN0SnNWYWx1ZSgpAA5VEAAIAAAAFlUQAAEAQaiqwQALAQQASAlwcm9kdWNlcnMBDHByb2Nlc3NlZC1ieQIGd2FscnVzBjAuMjQuNAx3YXNtLWJpbmRnZW4TMC4yLjEwNiAoMTE4MzFmYjg5KQ==");async function Ab(n){return await Oh({module_or_path:await n.module,memory:n.memory}),ab}var vm=Ab({module:ub}),hb=vm.then(n=>n.default()).then(n=>n.memory),Ph=class n{static async build(e,t,i,r){return new n(await vm,await hb,r,e,t,i)}constructor(e,t,i,r,s,o){this.wasm=e,this.memory=t,this.logger=i,this.cols=r,this.rows=s,this.boldIsBright=o,this.vt=e.create(r,s,100,o)}feed(e){return this.vt.feed(e)}reset(e,t,i=void 0){return this.logger.debug(`vt: reset (${e}x${t})`),this.vt=this.wasm.create(e,t,100,this.boldIsBright),this.cols=e,this.rows=t,i!==void 0&&i!==""&&this.vt.feed(i),Array.from({length:t},(r,s)=>s)}resize(e,t){if(e===this.cols&&t===this.rows)return;this.logger.debug(`vt: resize (${e}x${t})`);let i=this.vt.resize(e,t);return this.cols=e,this.rows=t,i}getLine(e,t){return this.vt.getLine(e,t)}getDataView([e,t],i){return new DataView(this.memory.buffer,e,t*i)}getUint32Array([e,t]){return new Uint32Array(this.memory.buffer,e,t)}getCursor(){let e=this.vt.getCursor();return e?{col:e[0],row:e[1],visible:!0}:{col:0,row:0,visible:!1}}},db=Ft('<div class="ap-term"><canvas></canvas><svg class="ap-term-symbols" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" width="100%" height="100%" aria-hidden="true"><defs></defs><g></g></svg><pre class="ap-term-text" aria-live="off" tabindex="0"></pre></div>',12),Bh="http://www.w3.org/2000/svg",Wt=8,zt=24,fb=1,pb=2,gb=4,mb=8,Eb=16,im=32,yb=n=>{let e=n.core,t=[],i=[],r=[],s=new Set,o=new Map,a=new Map,l=Ph.build(n.cols,n.rows,n.boldIsBright,n.logger),c,[u,d]=Bt({cols:n.cols,rows:n.rows},{equals:(Z,T)=>Z.cols===T.cols&&Z.rows===T.rows}),[g,A]=Bt(Th($c,n.adaptivePalette)),f=()=>n.lineHeight??1.3333333333,[E,p]=Bt(!0),h=hn(()=>n.cursorMode==="hidden"?!1:n.cursorMode==="steady"?!0:E()||Q),I=hn(()=>({width:`${u().cols}ch`,height:`${f()*u().rows}em`,"font-size":`${(n.scale||1)*100}%`,"--term-line-height":`${f()}em`,"--term-cols":u().cols,"--term-rows":u().rows})),C={col:0,row:0,visible:!1},x={size:void 0,theme:void 0,rows:new Set},b,m,y,_,w,S,B,U,N,R,Q=!1;Am(()=>{V(),z(),me(u().rows),ye(u().rows),l.then(Z=>{c=Z,e.addEventListener("reset",H),e.addEventListener("resize",X),e.addEventListener("output",K),n.onReady?.()})}),Aa(()=>{e.removeEventListener("reset",H),e.removeEventListener("resize",X),e.removeEventListener("output",K),clearInterval(N),cancelAnimationFrame(U)}),tu(()=>{n.blinking&&N===void 0?N=setInterval(ve,600):(clearInterval(N),N=void 0,p(!0))}),tu(()=>{h(),C.visible&&(x.rows.add(C.row),Y())});function V(){if(y=m.getContext("2d"),!y)throw new Error("2D ctx not available");let{cols:Z,rows:T}=u();m.width=Z*Wt,m.height=T*zt,m.style.imageRendering="pixelated",y.imageSmoothingEnabled=!1}function L({cols:Z,rows:T}){m.width=Z*Wt,m.height=T*zt,y.imageSmoothingEnabled=!1}function z(){R=Ib(b),x.theme=R}function H({size:Z,theme:T,init:Le}){let he=c.reset(Z.cols,Z.rows,Le);Ae({size:Z,theme:T,changedRows:he})}function X(Z){let T=c.resize(Z.cols,Z.rows);T!==void 0&&Ae({size:Z,changedRows:T})}function K(Z){let T;if(Array.isArray(Z)){T=new Set;for(let Le of Z)for(let he of c.feed(Le))T.add(he)}else T=c.feed(Z);Ae({changedRows:T})}function Ae({size:Z,theme:T,changedRows:Le}){let he=!1;if(Le!==void 0)for(let se of Le)x.rows.add(se),Q=!0,he=!0;if(T!==void 0&&n.preferEmbeddedTheme){x.theme=T;for(let se=0;se<u().rows;se++)x.rows.add(se)}let Ge=c.getCursor();if((Ge.visible!=C.visible||Ge.col!=C.col||Ge.row!=C.row)&&(C.visible&&x.rows.add(C.row),Ge.visible&&x.rows.add(Ge.row),C=Ge,Q=!0,he=!0),Z!==void 0){x.size=Z;for(let se of x.rows)se>=Z.rows&&x.rows.delete(se)}he&&C.visible&&x.rows.add(C.row),Y()}function ve(){p(Z=>(Z||(Q=!1),!Z))}function Y(){U===void 0&&(U=requestAnimationFrame(ge))}function ge(){U=void 0;let{size:Z,theme:T,rows:Le}=x;ui(function(){Z!==void 0&&(L(Z),me(Z.rows),ye(Z.rows),d(Z)),T!==void 0&&(A(Th(T===null?R:T,n.adaptivePalette)),o.clear());let he=g(),Ge=h();for(let se of Le)Te(se,he,Ge)}),x.size=void 0,x.theme=void 0,x.rows.clear(),n.stats.renders+=1}function Te(Z,T,Le){let he=c.getLine(Z,Le);Fe(Z),_e(Z,he.bg,T),qe(Z,he.raster_symbols,T),gt(Z,he.vector_symbols,T),We(Z,he.text,he.codepoints,T)}function Fe(Z){y.clearRect(0,Z*zt,u().cols*Wt,zt)}function _e(Z,T,Le){let he=c.getDataView(T,8),Ge=Z*zt,se=0;for(;se<he.byteLength;){let nt=he.getUint16(se+0,!0),Se=he.getUint16(se+2,!0),Je=re(he,se+4,Le);se+=8,y.fillStyle=Je,y.fillRect(nt*Wt,Ge,Se*Wt,zt)}}function qe(Z,T,Le){let he=c.getDataView(T,12),Ge=Z*zt,se=0;for(;se<he.byteLength;){let nt=he.getUint16(se+0,!0),Se=he.getUint32(se+4,!0),Je=re(he,se+8,Le)||Le.fg;se+=12,y.fillStyle=Je,_b(y,Se,nt*Wt,Ge)}}function gt(Z,T,Le){let he=c.getDataView(T,16),Ge=document.createDocumentFragment(),se=B.children[Z],nt=0;for(;nt<he.byteLength;){let Se=he.getUint16(nt+0,!0),Je=he.getUint32(nt+4,!0),D=re(he,nt+8,Le),v=he.getUint8(nt+12);nt+=16;let G=(v&im)!==0,te=tt(Je,Se,D,G);te&&Ge.appendChild(te)}Ye(se),se.replaceChildren(Ge)}function We(Z,T,Le,he){let Ge=c.getDataView(T,12),se=c.getUint32Array(Le),nt=document.createDocumentFragment(),Se=0;for(;Se<Ge.byteLength;){let Je=Ge.getUint16(Se+0,!0),D=Ge.getUint16(Se+2,!0),v=Ge.getUint16(Se+4,!0),G=re(Ge,Se+6,he),te=Ge.getUint8(Se+10),j=String.fromCodePoint(...se.subarray(D,D+v));Se+=12;let oe=document.createElement("span"),de=oe.style;de.setProperty("--offset",Je),oe.textContent=j,G&&(de.color=G);let $=et(te);$!==null&&(oe.className=$),nt.appendChild(oe)}_.children[Z].replaceChildren(nt)}function et(Z){let T=a.get(Z);return T===void 0&&(T=st(Z),a.set(Z,T)),T}function st(Z){let T="";return(Z&fb)!==0?T+="ap-bold ":(Z&pb)!==0&&(T+="ap-faint "),(Z&gb)!==0&&(T+="ap-italic "),(Z&mb)!==0&&(T+="ap-underline "),(Z&Eb)!==0&&(T+="ap-strike "),(Z&im)!==0&&(T+="ap-blink "),T===""?null:T}function re(Z,T,Le){let he=Z.getUint8(T);if(he===0)return null;if(he===1)return Le.fg;if(he===2)return Le.bg;if(he===3)return Le.palette[Z.getUint8(T+1)];if(he===4){let Ge=Z.getUint32(T,!0),se=o.get(Ge);if(se===void 0){let nt=Z.getUint8(T+1),Se=Z.getUint8(T+2),Je=Z.getUint8(T+3);se="rgb("+nt+","+Se+","+Je+")",o.set(Ge,se)}return se}else throw new Error(`invalid color tag: ${he}`)}function me(Z){let T=_.children.length;if(T<Z){let Le=document.createDocumentFragment();for(;T<Z;){let he=Pe();he.style.setProperty("--row",T),Le.appendChild(he),T+=1}_.appendChild(Le)}for(;_.children.length>Z;){let Le=_.lastElementChild;_.removeChild(Le),t.push(Le)}}function ye(Z){let T=B.children.length;if(T<Z){let Le=document.createDocumentFragment();for(;T<Z;){let he=we();he.setAttribute("transform",`translate(0 ${T})`),Le.appendChild(he),T+=1}B.appendChild(Le)}for(;B.children.length>Z;){let Le=B.lastElementChild;B.removeChild(Le),i.push(Le)}}function Pe(){let Z=t.pop();return Z===void 0&&(Z=document.createElement("span"),Z.className="ap-line"),Z}function we(){let Z=i.pop();return Z===void 0&&(Z=document.createElementNS(Bh,"g"),Z.setAttribute("class","ap-symbol-line")),Z}function tt(Z,T,Le,he){if(!ut(Z))return null;let Ge=Vb.has(Z),se=Ge?T-sm:T,nt=Ge?1+sm*2:1,Se=at();return Se.setAttribute("href",`#sym-${Z}`),Se.setAttribute("x",se),Se.setAttribute("y",0),Se.setAttribute("width",nt),Se.setAttribute("height","1"),Le?Se.style.setProperty("color",Le):Se.style.removeProperty("color"),he?Se.classList.add("ap-blink"):Se.classList.remove("ap-blink"),Se}function Ye(Z){for(;Z.firstChild;){let T=Z.firstChild;Z.removeChild(T),r.push(T)}}function at(){let Z=r.pop();return Z===void 0&&(Z=document.createElementNS(Bh,"use")),Z}function ut(Z){let T=vb(Z);if(!T)return!1;if(s.has(Z))return!0;let Le=`sym-${Z}`,he=document.createElementNS(Bh,"symbol");return he.setAttribute("id",Le),he.setAttribute("viewBox","0 0 1 1"),he.setAttribute("preserveAspectRatio","none"),he.setAttribute("overflow","visible"),he.innerHTML=T,S.appendChild(he),s.add(Z),!0}return(()=>{let Z=db.cloneNode(!0),T=Z.firstChild,Le=T.nextSibling,he=Le.firstChild,Ge=he.nextSibling,se=Le.nextSibling,nt=b;typeof nt=="function"?cr(nt,Z):b=Z;let Se=m;typeof Se=="function"?cr(Se,T):m=T;let Je=w;typeof Je=="function"?cr(Je,Le):w=Le;let D=S;typeof D=="function"?cr(D,he):S=he;let v=B;typeof v=="function"?cr(v,Ge):B=Ge;let G=_;return typeof G=="function"?cr(G,se):_=se,Ai(te=>{let j=I(),oe=`0 0 ${u().cols} ${u().rows}`,de=!!E(),$=!!E();return te._v$=kh(Z,j,te._v$),oe!==te._v$2&&Uh(Le,"viewBox",te._v$2=oe),de!==te._v$3&&Le.classList.toggle("ap-blink",te._v$3=de),$!==te._v$4&&se.classList.toggle("ap-blink",te._v$4=$),te},{_v$:void 0,_v$2:void 0,_v$3:void 0,_v$4:void 0}),Z})()};function Th(n,e=!1){return{fg:n.foreground,bg:n.background,palette:e?Cb(n.palette,n.background,n.foreground):xb(n.palette)}}function Ib(n){let e=getComputedStyle(n),t=Pr(e.getPropertyValue("--term-color-foreground"),$c.foreground),i=Pr(e.getPropertyValue("--term-color-background"),$c.background),r=[];for(let s=0;s<16;s++){let o=s>=8?r[s-8]:$c.palette[s];r[s]=Pr(e.getPropertyValue(`--term-color-${s}`),o)}return{foreground:t,background:i,palette:r}}function Cb(n,e,t){let i=ar(e),r=ar(t),s=ar(n[1]),o=ar(n[2]),a=ar(n[3]),l=ar(n[4]),c=ar(n[5]),u=ar(n[6]),d=[...n];for(let g=0;g<6;g+=1){let A=g/5,f=or(A,i,s),E=or(A,o,a),p=or(A,l,c),h=or(A,u,r);for(let I=0;I<6;I+=1){let C=I/5,x=or(C,f,E),b=or(C,p,h);for(let m=0;m<6;m+=1){let y=m/5,_=or(y,x,b);d.push(Ih(_))}}}for(let g=0;g<24;g+=1){let A=(g+1)/25;d.push(Ih(or(A,i,r)))}return d}function xb(n){let e=[...n],t=[0,95,135,175,215,255];for(let i=0;i<6;i+=1)for(let r=0;r<6;r+=1)for(let s=0;s<6;s+=1)e.push(Pc(t[i],t[r],t[s]));for(let i=0;i<24;i+=1){let r=8+i*10;e.push(Pc(r,r,r))}return e}function _b(n,e,t,i){let r=Wt/8,s=zt/8,o=Wt/2,a=zt/2,l=Wt/2,c=zt/3;switch(e){case 9475:n.fillRect(t+3,i,2,zt);break;case 9593:n.fillRect(t+3,i,2,a);break;case 9595:n.fillRect(t+3,i+a,2,a);break;case 9600:n.fillRect(t,i,Wt,a);break;case 9601:n.fillRect(t,i+s*7,Wt,s);break;case 9602:n.fillRect(t,i+s*6,Wt,s*2);break;case 9603:n.fillRect(t,i+s*5,Wt,s*3);break;case 9604:n.fillRect(t,i+a,Wt,a);break;case 9605:n.fillRect(t,i+s*3,Wt,s*5);break;case 9606:n.fillRect(t,i+s*2,Wt,s*6);break;case 9607:n.fillRect(t,i+s,Wt,s*7);break;case 9608:n.fillRect(t,i,Wt,zt);break;case 9632:n.fillRect(t,i+s*2,Wt,s*4);break;case 9609:n.fillRect(t,i,r*7,zt);break;case 9610:n.fillRect(t,i,r*6,zt);break;case 9611:n.fillRect(t,i,r*5,zt);break;case 9612:n.fillRect(t,i,o,zt);break;case 9613:n.fillRect(t,i,r*3,zt);break;case 9614:n.fillRect(t,i,r*2,zt);break;case 9615:n.fillRect(t,i,r,zt);break;case 9616:n.fillRect(t+o,i,o,zt);break;case 9617:n.save(),n.globalAlpha=.25,n.fillRect(t,i,Wt,zt),n.restore();break;case 9618:n.save(),n.globalAlpha=.5,n.fillRect(t,i,Wt,zt),n.restore();break;case 9619:n.save(),n.globalAlpha=.75,n.fillRect(t,i,Wt,zt),n.restore();break;case 9620:n.fillRect(t,i,Wt,s);break;case 9621:n.fillRect(t+r*7,i,r,zt);break;case 9622:n.fillRect(t,i+a,o,a);break;case 9623:n.fillRect(t+o,i+a,o,a);break;case 9624:n.fillRect(t,i,o,a);break;case 9625:n.fillRect(t,i,o,zt),n.fillRect(t+o,i+a,o,a);break;case 9626:n.fillRect(t,i,o,a),n.fillRect(t+o,i+a,o,a);break;case 9627:n.fillRect(t,i,Wt,a),n.fillRect(t,i+a,o,a);break;case 9628:n.fillRect(t,i,Wt,a),n.fillRect(t+o,i+a,o,a);break;case 9629:n.fillRect(t+o,i,o,a);break;case 9630:n.fillRect(t+o,i,o,a),n.fillRect(t,i+a,o,a);break;case 9631:n.fillRect(t+o,i,o,zt),n.fillRect(t,i+a,o,a);break;case 129792:n.fillRect(t,i,l,c);break;case 129793:n.fillRect(t+l,i,l,c);break;case 129794:n.fillRect(t,i,l*2,c);break;case 129795:n.fillRect(t,i+c,l,c);break;case 129796:n.fillRect(t,i,l,c),n.fillRect(t,i+c,l,c);break;case 129797:n.fillRect(t+l,i,l,c),n.fillRect(t,i+c,l,c);break;case 129798:n.fillRect(t,i,l*2,c),n.fillRect(t,i+c,l,c);break;case 129799:n.fillRect(t+l,i+c,l,c);break;case 129800:n.fillRect(t,i,l,c),n.fillRect(t+l,i+c,l,c);break;case 129801:n.fillRect(t+l,i,l,c),n.fillRect(t+l,i+c,l,c);break;case 129802:n.fillRect(t,i,l*2,c),n.fillRect(t+l,i+c,l,c);break;case 129803:n.fillRect(t,i+c,l*2,c);break;case 129804:n.fillRect(t,i,l,c),n.fillRect(t,i+c,l*2,c);break;case 129805:n.fillRect(t+l,i,l,c),n.fillRect(t,i+c,l*2,c);break;case 129806:n.fillRect(t,i,l*2,c),n.fillRect(t,i+c,l*2,c);break;case 129807:n.fillRect(t,i+c*2,l,c);break;case 129808:n.fillRect(t,i,l,c),n.fillRect(t,i+c*2,l,c);break;case 129809:n.fillRect(t+l,i,l,c),n.fillRect(t,i+c*2,l,c);break;case 129810:n.fillRect(t,i,l*2,c),n.fillRect(t,i+c*2,l,c);break;case 129811:n.fillRect(t,i+c,l,c*2);break;case 129812:n.fillRect(t+l,i,l,c),n.fillRect(t,i+c,l,c*2);break;case 129813:n.fillRect(t,i,l*2,c),n.fillRect(t,i+c,l,c*2);break;case 129814:n.fillRect(t+l,i+c,l,c),n.fillRect(t,i+c*2,l,c);break;case 129815:n.fillRect(t,i,l,c),n.fillRect(t+l,i+c,l,c),n.fillRect(t,i+c*2,l,c);break;case 129816:n.fillRect(t+l,i,l,c*2),n.fillRect(t,i+c*2,l,c);break;case 129817:n.fillRect(t,i,l*2,c),n.fillRect(t+l,i+c,l,c),n.fillRect(t,i+c*2,l,c);break;case 129818:n.fillRect(t,i+c,l*2,c),n.fillRect(t,i+c*2,l,c);break;case 129819:n.fillRect(t,i,l,c*3),n.fillRect(t+l,i+c,l,c);break;case 129820:n.fillRect(t+l,i,l,c),n.fillRect(t,i+c,l*2,c),n.fillRect(t,i+c*2,l,c);break;case 129821:n.fillRect(t,i,l*2,c*2),n.fillRect(t,i+c*2,l,c);break;case 129822:n.fillRect(t+l,i+c*2,l,c);break;case 129823:n.fillRect(t,i,l,c),n.fillRect(t+l,i+c*2,l,c);break;case 129824:n.fillRect(t+l,i,l,c),n.fillRect(t+l,i+c*2,l,c);break;case 129825:n.fillRect(t,i,l*2,c),n.fillRect(t+l,i+c*2,l,c);break;case 129826:n.fillRect(t,i+c,l,c),n.fillRect(t+l,i+c*2,l,c);break;case 129827:n.fillRect(t,i,l,c*2),n.fillRect(t+l,i+c*2,l,c);break;case 129828:n.fillRect(t+l,i,l,c),n.fillRect(t,i+c,l,c),n.fillRect(t+l,i+c*2,l,c);break;case 129829:n.fillRect(t,i,l*2,c),n.fillRect(t,i+c,l,c),n.fillRect(t+l,i+c*2,l,c);break;case 129830:n.fillRect(t+l,i+c,l,c*2);break;case 129831:n.fillRect(t,i,l,c),n.fillRect(t+l,i+c,l,c*2);break;case 129832:n.fillRect(t,i,l*2,c),n.fillRect(t+l,i+c,l,c*2);break;case 129833:n.fillRect(t,i+c,l*2,c),n.fillRect(t+l,i+c*2,l,c);break;case 129834:n.fillRect(t,i,l,c*2),n.fillRect(t+l,i+c,l,c*2);break;case 129835:n.fillRect(t+l,i,l,c),n.fillRect(t,i+c,l*2,c),n.fillRect(t+l,i+c*2,l,c);break;case 129836:n.fillRect(t,i,l*2,c*2),n.fillRect(t+l,i+c*2,l,c);break;case 129837:n.fillRect(t,i+c*2,l*2,c);break;case 129838:n.fillRect(t,i,l,c),n.fillRect(t,i+c*2,l*2,c);break;case 129839:n.fillRect(t+l,i,l,c),n.fillRect(t,i+c*2,l*2,c);break;case 129840:n.fillRect(t,i,l*2,c),n.fillRect(t,i+c*2,l*2,c);break;case 129841:n.fillRect(t,i+c,l,c),n.fillRect(t,i+c*2,l*2,c);break;case 129842:n.fillRect(t,i,l,c*2),n.fillRect(t,i+c*2,l*2,c);break;case 129843:n.fillRect(t+l,i,l,c),n.fillRect(t,i+c,l,c),n.fillRect(t,i+c*2,l*2,c);break;case 129844:n.fillRect(t,i,l*2,c),n.fillRect(t,i+c,l,c),n.fillRect(t,i+c*2,l*2,c);break;case 129845:n.fillRect(t+l,i+c,l,c),n.fillRect(t,i+c*2,l*2,c);break;case 129846:n.fillRect(t,i,l,c),n.fillRect(t+l,i+c,l,c),n.fillRect(t,i+c*2,l*2,c);break;case 129847:n.fillRect(t+l,i,l,c*2),n.fillRect(t,i+c*2,l*2,c);break;case 129848:n.fillRect(t,i,l*2,c),n.fillRect(t+l,i+c,l,c),n.fillRect(t,i+c*2,l*2,c);break;case 129849:n.fillRect(t,i+c,l*2,c*2);break;case 129850:n.fillRect(t,i,l,c*3),n.fillRect(t+l,i+c,l,c),n.fillRect(t+l,i+c*2,l,c);break;case 129851:n.fillRect(t+l,i,l,c),n.fillRect(t,i+c,l*2,c*2);break}}var rm=.05,bb=9.0375/20;function vb(n){let e=`stroke="currentColor" stroke-width="${rm}" stroke-linejoin="miter" stroke-linecap="square"`,t=`stroke="currentColor" stroke-width="${rm}" stroke-linejoin="miter" stroke-linecap="butt"`,i=o=>`<path d="${o}" fill="none" ${e}/>`,r=1/3,s=2/3;switch(n){case 9698:return'<path d="M1,1 L1,0 L0,1 Z" fill="currentColor"/>'+i("M1,1 L1,0 L0,1 Z");case 9699:return'<path d="M0,1 L0,0 L1,1 Z" fill="currentColor"/>'+i("M0,1 L0,0 L1,1 Z");case 9700:return'<path d="M0,0 L1,0 L0,1 Z" fill="currentColor"/>'+i("M0,0 L1,0 L0,1 Z");case 9701:return'<path d="M1,0 L1,1 L0,0 Z" fill="currentColor"/>'+i("M1,0 L1,1 L0,0 Z");case 9871:{let d=x=>.5+x*bb,E=d(-.27),p=d(-.1),h=d(.1),I=d(.1+.17),C=(x,b,m,y)=>`M${x},${m} L${b},${m} L${b},${y} L${x},${y} Z`;return`<path d="${C(0,.425,E,p)} ${C(.575,1.02,E,p)} ${C(0,.425,h,I)} ${C(.575,1.02,h,I)}" fill="currentColor"/>`}case 129852:return`<path d="M0,${s} L0,1 L0.5,1 Z" fill="currentColor"/>`+i(`M0,${s} L0,1 L0.5,1 Z`);case 129853:return`<path d="M0,${s} L0,1 L1,1 Z" fill="currentColor"/>`+i(`M0,${s} L0,1 L1,1 Z`);case 129854:return`<path d="M0,${r} L0.5,1 L0,1 Z" fill="currentColor"/>`+i(`M0,${r} L0.5,1 L0,1 Z`);case 129855:return`<path d="M0,${r} L1,1 L0,1 Z" fill="currentColor"/>`+i(`M0,${r} L1,1 L0,1 Z`);case 129856:return'<path d="M0,0 L0.5,1 L0,1 Z" fill="currentColor"/>'+i("M0,0 L0.5,1 L0,1 Z");case 129857:return`<path d="M0,${r} L0,1 L1,1 L1,0 L0.5,0 Z" fill="currentColor"/>`+i(`M0,${r} L0,1 L1,1 L1,0 L0.5,0 Z`);case 129858:return`<path d="M0,${r} L0,1 L1,1 L1,0 Z" fill="currentColor"/>`+i(`M0,${r} L0,1 L1,1 L1,0 Z`);case 129859:return`<path d="M0,${s} L0,1 L1,1 L1,0 L0.5,0 Z" fill="currentColor"/>`+i(`M0,${s} L0,1 L1,1 L1,0 L0.5,0 Z`);case 129860:return`<path d="M0,${s} L0,1 L1,1 L1,0 Z" fill="currentColor"/>`+i(`M0,${s} L0,1 L1,1 L1,0 Z`);case 129861:return'<path d="M0.5,0 L1,0 L1,1 L0,1 Z" fill="currentColor"/>'+i("M0.5,0 L1,0 L1,1 L0,1 Z");case 129862:return`<path d="M0,${s} L0,1 L1,1 L1,${r} Z" fill="currentColor"/>`+i(`M0,${s} L0,1 L1,1 L1,${r} Z`);case 129863:return`<path d="M0.5,1 L1,1 L1,${s} Z" fill="currentColor"/>`+i(`M0.5,1 L1,1 L1,${s} Z`);case 129864:return`<path d="M0,1 L1,1 L1,${s} Z" fill="currentColor"/>`+i(`M0,1 L1,1 L1,${s} Z`);case 129865:return`<path d="M0.5,1 L1,1 L1,${r} Z" fill="currentColor"/>`+i(`M0.5,1 L1,1 L1,${r} Z`);case 129866:return`<path d="M0,1 L1,1 L1,${r} Z" fill="currentColor"/>`+i(`M0,1 L1,1 L1,${r} Z`);case 129867:return'<path d="M0.5,1 L1,0 L1,1 Z" fill="currentColor"/>'+i("M0.5,1 L1,0 L1,1 Z");case 129868:return`<path d="M0,0 L0.5,0 L1,${r} L1,1 L0,1 Z" fill="currentColor"/>`+i(`M0,0 L0.5,0 L1,${r} L1,1 L0,1 Z`);case 129869:return`<path d="M0,0 L0,1 L1,1 L1,${r} Z" fill="currentColor"/>`+i(`M0,0 L0,1 L1,1 L1,${r} Z`);case 129870:return`<path d="M0,0 L0.5,0 L1,${s} L1,1 L0,1 Z" fill="currentColor"/>`+i(`M0,0 L0.5,0 L1,${s} L1,1 L0,1 Z`);case 129871:return`<path d="M0,0 L1,${s} L1,1 L0,1 Z" fill="currentColor"/>`+i(`M0,0 L1,${s} L1,1 L0,1 Z`);case 129872:return'<path d="M0,0 L0.5,0 L1,1 L0,1 Z" fill="currentColor"/>'+i("M0,0 L0.5,0 L1,1 L0,1 Z");case 129873:return`<path d="M0,${r} L1,${s} L1,1 L0,1 Z" fill="currentColor"/>`+i(`M0,${r} L1,${s} L1,1 L0,1 Z`);case 129874:return`<path d="M0,${s} L0,0 L1,0 L1,1 L0.5,1 Z" fill="currentColor"/>`+i(`M0,${s} L0,0 L1,0 L1,1 L0.5,1 Z`);case 129875:return`<path d="M0,${s} L0,0 L1,0 L1,1 Z" fill="currentColor"/>`+i(`M0,${s} L0,0 L1,0 L1,1 Z`);case 129876:return`<path d="M0,${r} L0,0 L1,0 L1,1 L0.5,1 Z" fill="currentColor"/>`+i(`M0,${r} L0,0 L1,0 L1,1 L0.5,1 Z`);case 129877:return`<path d="M0,${r} L0,0 L1,0 L1,1 Z" fill="currentColor"/>`+i(`M0,${r} L0,0 L1,0 L1,1 Z`);case 129878:return'<path d="M0,0 L1,0 L1,1 L0.5,1 Z" fill="currentColor"/>'+i("M0,0 L1,0 L1,1 L0.5,1 Z");case 129879:return`<path d="M0,${r} L0.5,0 L0,0 Z" fill="currentColor"/>`+i(`M0,${r} L0.5,0 L0,0 Z`);case 129880:return`<path d="M0,0 L1,0 L0,${r} Z" fill="currentColor"/>`+i(`M0,0 L1,0 L0,${r} Z`);case 129881:return`<path d="M0,0 L0.5,0 L0,${s} Z" fill="currentColor"/>`+i(`M0,0 L0.5,0 L0,${s} Z`);case 129882:return`<path d="M0,0 L1,0 L0,${s} Z" fill="currentColor"/>`+i(`M0,0 L1,0 L0,${s} Z`);case 129883:return'<path d="M0,0 L0.5,0 L0,1 Z" fill="currentColor"/>'+i("M0,0 L0.5,0 L0,1 Z");case 129884:return`<path d="M0,0 L1,0 L1,${r} L0,${s} Z" fill="currentColor"/>`+i(`M0,0 L1,0 L1,${r} L0,${s} Z`);case 129885:return`<path d="M0,0 L1,0 L1,${s} L0.5,1 L0,1 Z" fill="currentColor"/>`+i(`M0,0 L1,0 L1,${s} L0.5,1 L0,1 Z`);case 129886:return`<path d="M0,0 L1,0 L1,${s} L0,1 Z" fill="currentColor"/>`+i(`M0,0 L1,0 L1,${s} L0,1 Z`);case 129887:return`<path d="M0,0 L1,0 L1,${r} L0.5,1 L0,1 Z" fill="currentColor"/>`+i(`M0,0 L1,0 L1,${r} L0.5,1 L0,1 Z`);case 129888:return`<path d="M0,0 L1,0 L1,${r} L0,1 Z" fill="currentColor"/>`+i(`M0,0 L1,0 L1,${r} L0,1 Z`);case 129889:return'<path d="M0,0 L1,0 L0.5,1 L0,1 Z" fill="currentColor"/>'+i("M0,0 L1,0 L0.5,1 L0,1 Z");case 129890:return`<path d="M0.5,0 L1,0 L1,${r} Z" fill="currentColor"/>`+i(`M0.5,0 L1,0 L1,${r} Z`);case 129891:return`<path d="M0,0 L1,0 L1,${r} Z" fill="currentColor"/>`+i(`M0,0 L1,0 L1,${r} Z`);case 129892:return`<path d="M0.5,0 L1,0 L1,${s} Z" fill="currentColor"/>`+i(`M0.5,0 L1,0 L1,${s} Z`);case 129893:return`<path d="M0,0 L1,0 L1,${s} Z" fill="currentColor"/>`+i(`M0,0 L1,0 L1,${s} Z`);case 129894:return'<path d="M0.5,0 L1,0 L1,1 Z" fill="currentColor"/>'+i("M0.5,0 L1,0 L1,1 Z");case 129895:return`<path d="M0,${r} L0,0 L1,0 L1,${s} Z" fill="currentColor"/>`+i(`M0,${r} L0,0 L1,0 L1,${s} Z`);case 129896:return`<path fill-rule="evenodd" d="M0,0 L1,0 L1,1 L0,1 Z M0,0 L0,1 L0.5,0.5 Z" fill="currentColor"/><path d="M0,0 L1,0 M0,1 L1,1 M1,0 L1,1" fill="none" ${e}/><path d="M0,0 L0.5,0.5 M0,1 L0.5,0.5" fill="none" ${t}/>`;case 129897:return`<path fill-rule="evenodd" d="M0,0 L1,0 L1,1 L0,1 Z M0,0 L1,0 L0.5,0.5 Z" fill="currentColor"/><path d="M0,0 L0,1 M1,0 L1,1 M0,1 L1,1" fill="none" ${e}/><path d="M0,0 L0.5,0.5 M1,0 L0.5,0.5" fill="none" ${t}/>`;case 129898:return`<path fill-rule="evenodd" d="M0,0 L1,0 L1,1 L0,1 Z M1,0 L1,1 L0.5,0.5 Z" fill="currentColor"/><path d="M0,0 L1,0 M0,1 L1,1 M0,0 L0,1" fill="none" ${e}/><path d="M1,0 L0.5,0.5 M1,1 L0.5,0.5" fill="none" ${t}/>`;case 129899:return`<path fill-rule="evenodd" d="M0,0 L1,0 L1,1 L0,1 Z M0,1 L1,1 L0.5,0.5 Z" fill="currentColor"/><path d="M0,0 L1,0 M0,0 L0,1 M1,0 L1,1" fill="none" ${e}/><path d="M0,1 L0.5,0.5 M1,1 L0.5,0.5" fill="none" ${t}/>`;case 129900:return'<path d="M0,0 L0,1 L0.5,0.5 Z" fill="currentColor"/>'+i("M0,0 L0,1 L0.5,0.5 Z");case 57520:return'<path d="M0,0 L1,0.5 L0,1 Z" fill="currentColor"/>';case 57521:return'<path d="M0,0 L1,0.5 L0,1" fill="none" stroke="currentColor" stroke-width="0.07" stroke-linejoin="miter"/>';case 57522:return'<path d="M1,0 L0,0.5 L1,1 Z" fill="currentColor"/>';case 57523:return'<path d="M1,0 L0,0.5 L1,1" fill="none" stroke="currentColor" stroke-width="0.07" stroke-linejoin="miter"/>';case 57524:return'<path d="M0,0 A1,0.5 0 0 1 0,1 Z" fill="currentColor"/>';case 57525:return'<path d="M0,0 A1,0.5 0 0 1 0,1" fill="none" stroke="currentColor" stroke-width="0.07"/>';case 57526:return'<path d="M1,0 A1,0.5 0 0 0 1,1 Z" fill="currentColor"/>';case 57527:return'<path d="M1,0 A1,0.5 0 0 0 1,1" fill="none" stroke="currentColor" stroke-width="0.07"/>';case 57528:return'<path d="M0,1 L0,0 L1,1 Z" fill="currentColor"/>';case 57529:case 57535:return'<path d="M0,0 L1,1" fill="none" stroke="currentColor" stroke-width="0.07"/>';case 57530:return'<path d="M1,1 L1,0 L0,1 Z" fill="currentColor"/>';case 57531:case 57533:return'<path d="M0,1 L1,0" fill="none" stroke="currentColor" stroke-width="0.07"/>';case 57532:return'<path d="M0,0 L1,0 L0,1 Z" fill="currentColor"/>';case 57534:return'<path d="M1,0 L1,1 L0,0 Z" fill="currentColor"/>';default:return null}}var Vb=new Set([57520,57521,57522,57523,57524,57525,57526,57527,57528,57529,57530,57531,57532,57533,57534,57535]),sm=.02,$c={foreground:"#000000",background:"#000000",palette:["#000000","#000000","#000000","#000000","#000000","#000000","#000000","#000000","#000000","#000000","#000000","#000000","#000000","#000000","#000000","#000000"]},Mb=Ft('<svg version="1.1" viewBox="0 0 12 12" class="ap-icon ap-icon-fullscreen-off" aria-hidden="true"><path d="M7,5 L7,0 L9,2 L11,0 L12,1 L10,3 L12,5 Z"></path><path d="M5,7 L0,7 L2,9 L0,11 L1,12 L3,10 L5,12 Z"></path></svg>',6),Sb=n=>Mb.cloneNode(!0),wb=Ft('<svg version="1.1" viewBox="6 8 14 16" class="ap-icon" aria-hidden="true"><path d="M0.938 8.313h22.125c0.5 0 0.938 0.438 0.938 0.938v13.5c0 0.5-0.438 0.938-0.938 0.938h-22.125c-0.5 0-0.938-0.438-0.938-0.938v-13.5c0-0.5 0.438-0.938 0.938-0.938zM1.594 22.063h20.813v-12.156h-20.813v12.156zM3.844 11.188h1.906v1.938h-1.906v-1.938zM7.469 11.188h1.906v1.938h-1.906v-1.938zM11.031 11.188h1.938v1.938h-1.938v-1.938zM14.656 11.188h1.875v1.938h-1.875v-1.938zM18.25 11.188h1.906v1.938h-1.906v-1.938zM5.656 15.031h1.938v1.938h-1.938v-1.938zM9.281 16.969v-1.938h1.906v1.938h-1.906zM12.875 16.969v-1.938h1.906v1.938h-1.906zM18.406 16.969h-1.938v-1.938h1.938v1.938zM16.531 20.781h-9.063v-1.906h9.063v1.906z"></path></svg>',4),Bb=n=>wb.cloneNode(!0),Tb=Ft('<svg version="1.1" viewBox="0 0 12 12" class="ap-icon" aria-hidden="true"><path d="M1,0 L4,0 L4,12 L1,12 Z"></path><path d="M8,0 L11,0 L11,12 L8,12 Z"></path></svg>',6),Rb=n=>Tb.cloneNode(!0),Db=Ft('<svg version="1.1" viewBox="0 0 12 12" class="ap-icon" aria-hidden="true"><path d="M1,0 L11,6 L1,12 Z"></path></svg>',4),Lb=n=>Db.cloneNode(!0),Qb=Ft('<svg version="1.1" viewBox="0 0 12 12" class="ap-icon ap-icon-fullscreen-on" aria-hidden="true"><path d="M12,0 L7,0 L9,2 L7,4 L8,5 L10,3 L12,5 Z"></path><path d="M0,12 L0,7 L2,9 L4,7 L5,8 L3,10 L5,12 Z"></path></svg>',6),Nb=n=>Qb.cloneNode(!0),Fb=Ft('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M10.5 3.75a.75.75 0 0 0-1.264-.546L5.203 7H2.667a.75.75 0 0 0-.7.48A6.985 6.985 0 0 0 1.5 10c0 .887.165 1.737.468 2.52.111.29.39.48.7.48h2.535l4.033 3.796a.75.75 0 0 0 1.264-.546V3.75ZM16.45 5.05a.75.75 0 0 0-1.06 1.061 5.5 5.5 0 0 1 0 7.778.75.75 0 0 0 1.06 1.06 7 7 0 0 0 0-9.899Z"></path><path d="M14.329 7.172a.75.75 0 0 0-1.061 1.06 2.5 2.5 0 0 1 0 3.536.75.75 0 0 0 1.06 1.06 4 4 0 0 0 0-5.656Z"></path></svg>',6),Pb=n=>Fb.cloneNode(!0),Ub=Ft('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="size-5" aria-hidden="true"><path d="M10.047 3.062a.75.75 0 0 1 .453.688v12.5a.75.75 0 0 1-1.264.546L5.203 13H2.667a.75.75 0 0 1-.7-.48A6.985 6.985 0 0 1 1.5 10c0-.887.165-1.737.468-2.52a.75.75 0 0 1 .7-.48h2.535l4.033-3.796a.75.75 0 0 1 .811-.142ZM13.78 7.22a.75.75 0 1 0-1.06 1.06L14.44 10l-1.72 1.72a.75.75 0 0 0 1.06 1.06l1.72-1.72 1.72 1.72a.75.75 0 1 0 1.06-1.06L16.56 10l1.72-1.72a.75.75 0 0 0-1.06-1.06L15.5 8.94l-1.72-1.72Z"></path></svg>',4),kb=n=>Ub.cloneNode(!0),Ob=Ft('<button class="ap-button ap-playback-button" type="button"></button>',2),Gb=Ft('<span class="ap-bar"><span class="ap-gutter ap-gutter-empty"></span><span class="ap-gutter ap-gutter-full"></span></span>',6),Hb=Ft('<span class="ap-tooltip">Unmute (m)</span>',2),zb=Ft('<span class="ap-tooltip">Mute (m)</span>',2),qb=Ft('<button class="ap-button ap-speaker-button ap-tooltip-container" type="button" aria-label="Mute / unmute"></button>',2),Wb=Ft('<div class="ap-control-bar"><span class="ap-timer"><span class="ap-time-elapsed"></span><span class="ap-time-remaining"></span></span><span class="ap-progressbar"></span><button class="ap-button ap-kbd-button ap-tooltip-container" type="button" aria-label="Show keyboard shortcuts"><span class="ap-tooltip">Keyboard shortcuts (?)</span></button><button class="ap-button ap-fullscreen-button ap-tooltip-container" type="button" aria-label="Toggle fullscreen mode"><span class="ap-tooltip">Fullscreen (f)</span></button></div>',18),Yb=Ft('<span class="ap-marker-container ap-tooltip-container"><span class="ap-marker"></span><span class="ap-tooltip"></span></span>',6);function zc(n){let e=Math.floor(n),t=Math.floor(e/86400);e%=86400;let i=Math.floor(e/3600);e%=3600;let r=Math.floor(e/60);return e%=60,t>0?`${lr(t)}:${lr(i)}:${lr(r)}:${lr(e)}`:i>0?`${lr(i)}:${lr(r)}:${lr(e)}`:`${lr(r)}:${lr(e)}`}function lr(n){return n<10?`0${n}`:n.toString()}var Jb=n=>{let e=h=>I=>{I.preventDefault(),h(I)},t=()=>typeof n.currentTime=="number"?zc(n.currentTime):"--:--",i=()=>typeof n.remainingTime=="number"?"-"+zc(n.remainingTime):t(),r=hn(()=>typeof n.duration=="number"?n.markers.filter(h=>h[0]<n.duration):[]),s=h=>`${h[0]/n.duration*100}%`,o=h=>h[1]===""?zc(h[0]):`${zc(h[0])} - ${h[1]}`,a=h=>typeof n.currentTime=="number"?h[0]<=n.currentTime:!1,l=()=>({transform:`scaleX(${n.progress||0}`}),c=h=>{let I=h.currentTarget.offsetWidth,C=h.currentTarget.getBoundingClientRect(),x=h.clientX-C.left;return`${Math.max(0,x/I)*100}%`},[u,d]=Bt(!1),g=Lg(n.onSeekClick,50),A=h=>{h._marker||h.altKey||h.shiftKey||h.metaKey||h.ctrlKey||h.button!==0||(d(!0),n.onSeekClick(c(h)))},f=h=>e(()=>{n.onSeekClick({marker:h})}),E=h=>{h.altKey||h.shiftKey||h.metaKey||h.ctrlKey||u()&&g(c(h))},p=()=>{d(!1)};return document.addEventListener("mouseup",p),Aa(()=>{document.removeEventListener("mouseup",p)}),(()=>{let h=Wb.cloneNode(!0),I=h.firstChild,C=I.firstChild,x=C.nextSibling,b=I.nextSibling,m=b.nextSibling,y=m.firstChild,_=m.nextSibling,w=_.firstChild,S=n.ref;return typeof S=="function"?cr(S,h):n.ref=h,Yt(h,It(Pi,{get when(){return n.isPausable},get children(){let B=Ob.cloneNode(!0);return ds(B,"click",e(n.onPlayClick)),Yt(B,It(Lh,{get children(){return[It(fs,{get when(){return n.isPlaying},get children(){return It(Rb,{})}}),It(fs,{when:!0,get children(){return It(Lb,{})}})]}})),Ai(()=>Uh(B,"aria-label",n.isPlaying?"Pause":"Play")),B}}),I),Yt(C,t),Yt(x,i),Yt(b,It(Pi,{get when(){return typeof n.progress=="number"||n.isSeekable},get children(){let B=Gb.cloneNode(!0),U=B.firstChild,N=U.nextSibling;return B.$$mousemove=E,B.$$mousedown=A,Yt(B,It(Em,{get each(){return r()},children:(R,Q)=>(()=>{let V=Yb.cloneNode(!0),L=V.firstChild,z=L.nextSibling;return V.$$mousedown=H=>{H._marker=!0},ds(V,"click",f(Q())),Yt(z,()=>o(R)),Ai(H=>{let X=s(R),K=!!a(R);return X!==H._v$&&V.style.setProperty("left",H._v$=X),K!==H._v$2&&L.classList.toggle("ap-marker-past",H._v$2=K),H},{_v$:void 0,_v$2:void 0}),V})()}),null),Ai(R=>kh(N,l(),R)),B}})),Yt(h,It(Pi,{get when(){return n.isMuted!==void 0},get children(){let B=qb.cloneNode(!0);return ds(B,"click",e(n.onMuteClick)),Yt(B,It(Lh,{get children(){return[It(fs,{get when(){return n.isMuted===!0},get children(){return[It(kb,{}),Hb.cloneNode(!0)]}}),It(fs,{get when(){return n.isMuted===!1},get children(){return[It(Pb,{}),zb.cloneNode(!0)]}})]}})),B}}),m),ds(m,"click",e(n.onHelpClick)),Yt(m,It(Bb,{}),y),ds(_,"click",e(n.onFullscreenClick)),Yt(_,It(Nb,{}),w),Yt(_,It(Sb,{}),w),Ai(()=>h.classList.toggle("ap-seekable",!!n.isSeekable)),h})()};uu(["click","mousedown","mousemove"]);var Xb=Ft('<div class="ap-overlay ap-overlay-error"><span>\u{1F4A5}</span></div>',4),Kb=n=>Xb.cloneNode(!0),Zb=Ft('<div class="ap-overlay ap-overlay-loading"><span class="ap-loader"></span></div>',4),$b=n=>Zb.cloneNode(!0),jb=Ft('<div class="ap-overlay ap-overlay-info"><span></span></div>',4),ev=n=>(()=>{let e=jb.cloneNode(!0),t=e.firstChild;return Yt(t,()=>n.message),Ai(()=>e.classList.toggle("ap-was-playing",!!n.wasPlaying)),e})(),tv=Ft('<div class="ap-overlay ap-overlay-start"><div class="ap-play-button"><div><span><svg version="1.1" viewBox="0 0 1000.0 1000.0" class="ap-icon"><defs><mask id="small-triangle-mask"><rect width="100%" height="100%" fill="white"></rect><polygon points="700.0 500.0, 400.00000000000006 326.7949192431122, 399.9999999999999 673.2050807568877" fill="black"></polygon></mask></defs><polygon points="1000.0 500.0, 250.0000000000001 66.98729810778059, 249.99999999999977 933.0127018922192" mask="url(#small-triangle-mask)" fill="white" class="ap-play-btn-fill"></polygon><polyline points="673.2050807568878 400.0, 326.7949192431123 600.0" stroke="white" stroke-width="90" class="ap-play-btn-stroke"></polyline></svg></span></div></div></div>',22),nv=n=>{let e=t=>i=>{i.preventDefault(),t(i)};return(()=>{let t=tv.cloneNode(!0);return ds(t,"click",e(n.onClick)),t})()};uu(["click"]);var iv=Ft("<li><kbd>space</kbd> - pause / resume</li>",4),rv=Ft("<li><kbd>\u2190</kbd> / <kbd>\u2192</kbd> - rewind / fast-forward by 5 seconds</li>",6),sv=Ft("<li><kbd>Shift</kbd> + <kbd>\u2190</kbd> / <kbd>\u2192</kbd> - rewind / fast-forward by 10%</li>",8),ov=Ft("<li><kbd>[</kbd> / <kbd>]</kbd> - jump to the previous / next marker</li>",6),av=Ft("<li><kbd>0</kbd>, <kbd>1</kbd>, <kbd>2</kbd> ... <kbd>9</kbd> - jump to 0%, 10%, 20% ... 90%</li>",10),lv=Ft("<li><kbd>,</kbd> / <kbd>.</kbd> - step back / forward, a frame at a time (when paused)</li>",6),cv=Ft("<li><kbd>m</kbd> - mute / unmute audio</li>",4),uv=Ft('<div class="ap-overlay ap-overlay-help"><div><div><p>Keyboard shortcuts</p><ul><li><kbd>f</kbd> - toggle fullscreen mode</li><li><kbd>k</kbd> - toggle keystroke overlay</li><li><kbd>?</kbd> - show this help popup</li></ul></div></div></div>',22),Av=n=>{let e=t=>i=>{i.preventDefault(),t(i)};return(()=>{let t=uv.cloneNode(!0),i=t.firstChild,r=i.firstChild,s=r.firstChild,o=s.nextSibling,a=o.firstChild,l=a.nextSibling,c=l.nextSibling;return ds(t,"click",e(n.onClose)),i.$$click=u=>{u.stopPropagation()},Yt(o,It(Pi,{get when(){return n.isPausable},get children(){return iv.cloneNode(!0)}}),a),Yt(o,It(Pi,{get when(){return n.isSeekable},get children(){return[rv.cloneNode(!0),sv.cloneNode(!0),ov.cloneNode(!0),av.cloneNode(!0),lv.cloneNode(!0)]}}),a),Yt(o,It(Pi,{get when(){return n.hasAudio},get children(){return cv.cloneNode(!0)}}),c),t})()};uu(["click"]);var hv=Ft("<div><kbd></kbd></div>",4),dv=Ft('<div class="ap-overlay ap-overlay-keystrokes"></div>',2),om=2e3,fv=700;function pv(n){let[e,t]=Bt(!1);return tu(()=>{let{id:i}=n.keystroke;n.keystroke.rev(),t(!1);let r=setTimeout(function(){t(!0)},om),s=setTimeout(function(){n.onExpired(i)},om+fv);Aa(()=>{clearTimeout(r),clearTimeout(s)})}),(()=>{let i=hv.cloneNode(!0),r=i.firstChild;return Yt(r,()=>n.keystroke.label()),Ai(()=>ym(i,e()?"ap-keystroke-pill fading":"ap-keystroke-pill")),i})()}var gv=n=>(()=>{let e=dv.cloneNode(!0);return Yt(e,It(Em,{get each(){return n.keystrokes},children:t=>It(pv,{keystroke:t,get onExpired(){return n.onExpired}})})),Ai(()=>e.style.setProperty("--ap-keystrokes-bottom",`${(n.bottomOffset??0)+12}px`)),e})(),mv=Object.fromEntries(Array.from({length:26},(n,e)=>{let t=String.fromCharCode(e+1),i=String.fromCharCode(97+e);return[t,`C-${i}`]})),io={...mv,"\b":"Back","\r":"Ret","	":"Tab","\x1B":"Esc","\x7F":"Back"},ro={" ":"Spc"},am={57358:"Caps",57359:"Scroll",57360:"Num",57361:"Print",57362:"Pause",57363:"Menu",57414:"Enter",57421:"PgUp",57422:"PgDn"},qc={up:"\u2191",down:"\u2193",left:"\u2190",right:"\u2192"},Wc={A:qc.up,B:qc.down,C:qc.right,D:qc.left,F:"End",H:"Home",P:"F1",Q:"F2",R:"F3",S:"F4"},Yc={2:"Ins",3:"Del",5:"PgUp",6:"PgDn",15:"F5",17:"F6",18:"F7",19:"F8",20:"F9",21:"F10",23:"F11",24:"F12"};function Jc(n,e){let t=Number.parseInt(e.split(":")[0],10);if(!Number.isFinite(t)||t<=1)return n;let i=t-1,r=[];return i&4&&r.push("C"),i&2&&r.push("A"),i&1&&r.push("S"),r.length===0?n:`${r.join("-")}-${n}`}function Rh(n){if(n in am)return am[n];let e=String.fromCodePoint(n);return e in io?io[e]:e in ro?ro[e]:e}function lm(n){let e=n.match(/^(\d+);;(\d+)u$/);if(e!==null)return`A-${Rh(Number.parseInt(e[2],10))}`;let t=n.match(/^(\d+)(?:;([\d:]+))?u$/);if(t!==null){let l=Rh(Number.parseInt(t[1],10));return t[2]===void 0?l:Jc(l,t[2])}let i=n.match(/^O?([A-Z])$/);if(i!==null&&i[1]in Wc)return Wc[i[1]];let r=n.match(/^(\d+)~$/);if(r!==null&&r[1]in Yc)return Yc[r[1]];let s=n.match(/^27;([\d:]+);(\d+)~$/);if(s!==null){let l=Rh(Number.parseInt(s[2],10));return Jc(l,s[1])}let o=n.match(/^(?:1;)?([\d:]+)([A-Z])$/);if(o!==null&&o[2]in Wc)return Jc(Wc[o[2]],o[1]);let a=n.match(/^(\d+);([\d:]+)~$/);return a!==null&&a[1]in Yc?Jc(Yc[a[1]],a[2]):""}function Ev(n){let e=n.slice(1);return e.length===1?e in io?"A-"+io[e]:e in ro?"A-"+ro[e]:"A-"+e:e.startsWith("[")?lm(e.slice(1)):e.startsWith("O")?lm(e):""}function yv(n){if(n in io)return{kind:"special",label:io[n]};if(n.length===1)return n in ro?{kind:"special",label:ro[n]}:{kind:"text",label:n};if(n.startsWith("\x1B")){let e=Ev(n);if(e!=="")return{kind:"special",label:e}}return null}var Iv=Ft('<div class="ap-wrapper" tabindex="-1"><div></div></div>',4),Cv=32,xv=n=>{let e=n.logger,t=n.core,i=n.autoPlay,r=n.charW,s=n.charH,o=n.bordersW,a=n.bordersH,l=n.theme??"auto/asciinema",c=l.slice(0,5)==="auto/",u=c?l.slice(5):l,[d,g]=_v(n.cols,n.rows),[A,f]=bv(),[E,p]=Bt(!0),[h,I]=Bt(!0),[C,x]=Bt(!1),[b,m]=Bt(null),[y,_]=Bt(null),[w,S]=Bt(null),[B,U]=Bt(!1),[N,R]=Bt(void 0),[Q,V]=Bt(!1),[L,z]=Bt(i?null:"start"),[H,X]=Bt(null),[K,Ae]=Bt(!1),[ve,Y]=Bt(null),[ge,Te]=Bt([]),[Fe,_e]=Bt(!1),[qe,gt]=Bt(!1),[We,et]=Bt(null),st=hn(()=>d().cols||80),re=hn(()=>d().rows||24),me=()=>n.controls===!1?0:Cv,[ye,Pe]=Bt(n.keystrokeOverlay!==!1),[we,tt]=Bt([]),Ye=()=>n.controls===!0||n.controls==="auto"&&Fe(),at=1,ut,Z,T,Le,he,Ge;function se(){Ae(!0),kr()}function nt(){Ae(!1),dr(),Ui()}let Se=({isPausable:Be,isSeekable:dt})=>{ui(()=>{p(Be),I(dt)})},Je=Be=>{ui(()=>{Be.duration!==void 0&&(Y(Be.duration),m(0),_(Be.duration),S(0)),Be.markers!==void 0&&Te(Be.markers),Be.hasAudio!==void 0&&R(Be.hasAudio?!1:void 0)})},D=({size:Be,theme:dt})=>{ui(()=>{g(Be),dt!==void 0&&et(dt)})},v=Be=>{g(Be)},G=()=>{z(null)},te=()=>{ui(()=>{U(!0),V(!0),z(null),se()})},j=()=>{ui(()=>{U(!1),nt()})},oe=()=>{ui(()=>{U(!1),nt(),z("loader"),be()})},de=({message:Be})=>{ui(()=>{U(!1),nt(),be(),Be!==void 0&&(X(Be),z("info"))})},$=Be=>{R(Be)},W={terminal:{renders:0}},fe=({message:Be})=>{ui(()=>{U(!1),nt(),Be!==void 0&&(X(Be),z("info"))}),e.debug("stats",W.terminal)},F=()=>{be(),z("error")},ie=({data:Be})=>{if(!ye())return;let dt=yv(Be);if(dt===null)return;let Pt=we(),fn=Pt[Pt.length-1];if(fn?.kind==="text"&&dt.kind==="text"){fn.append(dt.label);return}if(fn?.kind==="special"&&dt.kind==="special"&&fn.key===dt.label){fn.increment();return}tt([...Pt,Ve(dt)].slice(-4))},ne=()=>{Ui(),be()},be=()=>{tt([])},xe=Be=>{tt(dt=>dt.filter(Pt=>Pt.id!==Be))},Ve=({kind:Be,label:dt})=>{let[Pt,fn]=Bt(dt),[$t,hi]=Bt(1),[Or,M]=Bt(0);return{id:at++,kind:Be,key:dt,label:()=>$t()===1?Pt():`${Pt()} \xD7 ${$t()}`,rev:Or,append:O=>{fn(ee=>(ee+O).slice(-10)),M(ee=>ee+1)},increment:()=>{hi(O=>O+1),M(O=>O+1)}}};t.addEventListener("ready",Se),t.addEventListener("metadata",Je),t.addEventListener("play",G),t.addEventListener("playing",te),t.addEventListener("pause",j),t.addEventListener("loading",oe),t.addEventListener("offline",de),t.addEventListener("muted",$),t.addEventListener("ended",fe),t.addEventListener("error",F),t.addEventListener("input",ie),t.addEventListener("seeked",ne),t.addEventListener("reset",D),t.addEventListener("resize",v);let He=()=>{Ge=new ResizeObserver(Dg(Be=>{f({width:T.offsetWidth,height:T.offsetHeight}),T.dispatchEvent(new CustomEvent("resize",{detail:{el:Le}}))},10)),Ge.observe(T)};Am(async()=>{e.info("view: mounted"),e.debug("view: font measurements",{charW:r,charH:s}),He(),f({width:T.offsetWidth,height:T.offsetHeight})}),Aa(()=>{t.removeEventListener("ready",Se),t.removeEventListener("metadata",Je),t.removeEventListener("play",G),t.removeEventListener("playing",te),t.removeEventListener("pause",j),t.removeEventListener("loading",oe),t.removeEventListener("offline",de),t.removeEventListener("muted",$),t.removeEventListener("ended",fe),t.removeEventListener("error",F),t.removeEventListener("input",ie),t.removeEventListener("seeked",ne),t.removeEventListener("reset",D),t.removeEventListener("resize",v),t.stop(),dr(),Ge.disconnect()});let ot=hn(()=>{let Be=r*st()+o,dt=s*re()+a,Pt=n.fit??"width",fn=A();if(Pt==="both"||C()){let $t=fn.width/(fn.height-me()),hi=Be/dt;$t>hi?Pt="height":Pt="width"}if(Pt===!1||Pt==="none")return{};if(Pt==="width"){let $t=fn.width/Be;return{scale:$t,width:fn.width,height:dt*$t+me()}}else if(Pt==="height"){let $t=(fn.height-me())/dt;return{scale:$t,width:Be*$t,height:fn.height}}else throw new Error(`unsupported fit mode: ${Pt}`)}),Ee=()=>{x(document.fullscreenElement??document.webkitFullscreenElement)},Ue=()=>{C()?(document.exitFullscreen??document.webkitExitFullscreen??(()=>{})).apply(document):(T.requestFullscreen??T.webkitRequestFullscreen??(()=>{})).apply(T)},it=()=>{qe()?gt(!1):(t.pause(),gt(!0))},Re=()=>{ye()?(be(),Pe(!1)):Pe(!0)},Mt=Be=>{if(!(Be.altKey||Be.metaKey||Be.ctrlKey)&&!((Be.key==" "||Be.key=="Enter")&&Be.target instanceof HTMLButtonElement)){if(Be.key==" ")Qe();else if(Be.key==",")t.step(-1).then(Ui);else if(Be.key==".")t.step().then(Ui);else if(Be.key=="f")Ue();else if(Be.key=="m")$e();else if(Be.key=="[")t.seek({marker:"prev"});else if(Be.key=="]")t.seek({marker:"next"});else if(Be.key.charCodeAt(0)>=48&&Be.key.charCodeAt(0)<=57){let dt=(Be.key.charCodeAt(0)-48)/10;t.seek(`${dt*100}%`)}else if(Be.key=="?")it();else if(Be.key=="k")Re();else if(Be.key=="ArrowLeft")Be.shiftKey?t.seek("<<<"):t.seek("<<");else if(Be.key=="ArrowRight")Be.shiftKey?t.seek(">>>"):t.seek(">>");else if(Be.key=="Escape")gt(!1);else return;Be.stopPropagation(),Be.preventDefault()}},kt=()=>{C()&&ki(!0)},Zn=()=>{C()||ki(!1)},kr=()=>{clearInterval(Z),Z=setInterval(Ui,100)},dr=()=>{clearInterval(Z)},Ui=async()=>{let Be=await t.getCurrentTime(),dt=await t.getRemainingTime(),Pt=await t.getProgress();ui(()=>{m(Be),_(dt),S(Pt)})},ki=Be=>{clearTimeout(ut),Be&&(ut=setTimeout(()=>ki(!1),2e3)),_e(Be)},k=hn(()=>c?We():null),Me=()=>{let Be={};(n.fit===!1||n.fit==="none")&&n.terminalFontSize!==void 0&&(n.terminalFontSize==="small"?Be["font-size"]="12px":n.terminalFontSize==="medium"?Be["font-size"]="18px":n.terminalFontSize==="big"?Be["font-size"]="24px":Be["font-size"]=n.terminalFontSize);let dt=ot();dt.width!==void 0&&(Be.width=`${dt.width}px`,Be.height=`${dt.height}px`),n.terminalFontFamily!==void 0&&(Be["--term-font-family"]=n.terminalFontFamily);let Pt=k();return Pt&&(Be["--term-color-foreground"]=Pt.foreground,Be["--term-color-background"]=Pt.background),Be},Ie=()=>{t.play()},Qe=()=>{B()?t.pause():t.play()},$e=()=>{N()===!0?t.unmute():t.mute()},Zt=Be=>{t.seek(Be)},dn=()=>`ap-player ap-default-term-ff asciinema-player-theme-${u}`,Mn=()=>ot()?.scale;return(()=>{let Be=Iv.cloneNode(!0),dt=Be.firstChild,Pt=T;typeof Pt=="function"?cr(Pt,Be):T=Be,Be.addEventListener("webkitfullscreenchange",Ee),Be.addEventListener("fullscreenchange",Ee),Be.$$mousemove=kt,Be.$$keydown=Mt;let fn=Le;return typeof fn=="function"?cr(fn,dt):Le=dt,dt.$$mousemove=()=>ki(!0),dt.addEventListener("mouseleave",Zn),Yt(dt,It(yb,{get cols(){return st()},get rows(){return re()},get scale(){return Mn()},get blinking(){return K()},get cursorMode(){return n.cursorMode},get boldIsBright(){return n.boldIsBright},get adaptivePalette(){return n.adaptivePalette},get lineHeight(){return n.terminalLineHeight},preferEmbeddedTheme:c,core:t,logger:e,get onReady(){return n.onTerminalReady},get stats(){return W.terminal}}),null),Yt(dt,It(Pi,{get when(){return n.controls!==!1},get children(){return It(Jb,{get duration(){return ve()},get currentTime(){return b()},get remainingTime(){return y()},get progress(){return w()},get markers(){return ge()},get isPlaying(){return B()||L()=="loader"},get isPausable(){return E()},get isSeekable(){return h()},get isMuted(){return N()},onPlayClick:Qe,onFullscreenClick:Ue,onHelpClick:it,onSeekClick:Zt,onMuteClick:$e,ref($t){let hi=he;typeof hi=="function"?hi($t):he=$t}})}}),null),Yt(dt,It(Pi,{get when(){return we().length>0},get children(){return It(gv,{get bottomOffset(){return me()},get keystrokes(){return we()},onExpired:xe})}}),null),Yt(dt,It(Lh,{get children(){return[It(fs,{get when(){return L()=="start"},get children(){return It(nv,{onClick:Ie})}}),It(fs,{get when(){return L()=="loader"},get children(){return It($b,{})}}),It(fs,{get when(){return L()=="error"},get children(){return It(Kb,{})}})]}}),null),Yt(dt,It(Z_,{name:"slide",get children(){return It(Pi,{get when(){return L()=="info"},get children(){return It(ev,{get message(){return H()},get wasPlaying(){return Q()}})}})}}),null),Yt(dt,It(Pi,{get when(){return qe()},get children(){return It(Av,{onClose:()=>gt(!1),get isPausable(){return E()},get isSeekable(){return h()},get hasAudio(){return N()!==void 0}})}}),null),Ai($t=>{let hi=!!Ye(),Or=dn(),M=Me();return hi!==$t._v$&&Be.classList.toggle("ap-hud",$t._v$=hi),Or!==$t._v$2&&ym(dt,$t._v$2=Or),$t._v$3=kh(dt,M,$t._v$3),$t},{_v$:void 0,_v$2:void 0,_v$3:void 0}),Be})()};function _v(n,e){return Bt({cols:n,rows:e},{equals:(t,i)=>t.cols===i.cols&&t.rows===i.rows})}function bv(){return Bt({width:0,height:0},{equals:(n,e)=>n.width===e.width&&n.height===e.height})}uu(["keydown","mousemove"]);function Vm(n,e,t={}){let i=vv(t.terminalFontFamily,t.terminalLineHeight),r={core:n,logger:t.logger,cols:t.cols,rows:t.rows,fit:t.fit,controls:t.controls,cursorMode:t.cursorMode,keystrokeOverlay:t.keystrokeOverlay,autoPlay:t.autoPlay,boldIsBright:t.boldIsBright,adaptivePalette:t.adaptivePalette,terminalFontSize:t.terminalFontSize,terminalFontFamily:t.terminalFontFamily,terminalLineHeight:t.terminalLineHeight,theme:t.theme,onTerminalReady:t.onTerminalReady,...i},s,o=G_(()=>(s=It(xv,r),s),e);return{el:s,dispose:o}}function vv(n,e){let r=document.createElement("div");r.className="ap-default-term-ff",r.style.height="0px",r.style.overflow="hidden",r.style.fontSize="15px",n!==void 0&&r.style.setProperty("--term-font-family",n);let s=document.createElement("div");s.className="ap-term",s.style.width="80ch",s.style.height=`${24*(e??1.3333333333)}em`,s.style.fontSize="100%",r.appendChild(s),document.body.appendChild(r);let o={charW:s.clientWidth/80,charH:s.clientHeight/24,bordersW:s.offsetWidth-s.clientWidth,bordersH:s.offsetHeight-s.clientHeight};return document.body.removeChild(r),o}var Vv=["audioUrl","autoPlay","autoplay","cols","idleTimeLimit","loop","markers","pauseOnMarkers","poster","preload","rows","speed","startAt"],Mv=["autoPlay","autoplay","boldIsBright","cols","adaptivePalette","controls","cursorMode","fit","keystrokeOverlay","rows","terminalFontFamily","terminalFontSize","terminalLineHeight","theme"];function Mm(n,e={}){let t=Object.fromEntries(Object.entries(n).filter(([i])=>Vv.includes(i)));return t.autoPlay??(t.autoPlay=t.autoplay),t.speed??(t.speed=1),{...t,...e}}function Sm(n,e={}){let t=Object.fromEntries(Object.entries(n).filter(([i])=>Mv.includes(i)));if(t.autoPlay??(t.autoPlay=t.autoplay),t.adaptivePalette??(t.adaptivePalette=!1),t.controls??(t.controls="auto"),t.cursorMode??(t.cursorMode="blinking"),t.keystrokeOverlay??(t.keystrokeOverlay=!1),!["blinking","steady","hidden"].includes(t.cursorMode))throw new Error(`unsupported cursor mode: ${t.cursorMode}`);if(typeof t.keystrokeOverlay!="boolean")throw new Error(`unsupported keystroke overlay option: ${t.keystrokeOverlay}`);return{...t,...e}}function wm(n,e,t={}){let i=t.logger??new Fc,r=new Oc(n,Mm(t,{logger:i})),s=()=>r.terminalReady(),{el:o,dispose:a}=Vm(r,e,Sm(t,{logger:i,onTerminalReady:s}));r.init().catch(()=>{});let c={el:o,dispose:a,getCurrentTime:()=>r.getCurrentTime(),getDuration:()=>r.getDuration(),play:()=>r.play(),pause:()=>r.pause(),seek:u=>r.seek(u)};return c.addEventListener=(u,d)=>r.addEventListener(u,d.bind(c)),c}var Bm=`{"version":2,"width":56,"height":16,"title":"/expert-gate forecast-reliability"}
[0.3,"o","\\u001b[32mforecaster\\u001b[39m \\u001b[2m$\\u001b[22m "]
[0.335,"o","c"]
[0.37,"o","l"]
[0.405,"o","a"]
[0.44,"o","u"]
[0.475,"o","d"]
[0.51,"o","e"]
[0.545,"o"," "]
[0.58,"o","\\""]
[0.615,"o","/"]
[0.65,"o","e"]
[0.685,"o","x"]
[0.72,"o","p"]
[0.755,"o","e"]
[0.79,"o","r"]
[0.825,"o","t"]
[0.86,"o","-"]
[0.895,"o","g"]
[0.93,"o","a"]
[0.965,"o","t"]
[1,"o","e"]
[1.035,"o"," "]
[1.07,"o","f"]
[1.105,"o","o"]
[1.14,"o","r"]
[1.175,"o","e"]
[1.21,"o","c"]
[1.245,"o","a"]
[1.28,"o","s"]
[1.315,"o","t"]
[1.35,"o","-"]
[1.385,"o","r"]
[1.42,"o","e"]
[1.455,"o","l"]
[1.49,"o","i"]
[1.525,"o","a"]
[1.56,"o","b"]
[1.595,"o","i"]
[1.63,"o","l"]
[1.665,"o","i"]
[1.7,"o","t"]
[1.735,"o","y"]
[1.77,"o","\\""]
[2.17,"o","\\r\\n\\r\\n"]
[4.537,"o","\\u001b[36m\u25B8 Find openspec/changes/forecast-reliability/**/*\\u001b[39m\\r\\n"]
[5.917,"o","\\u001b[36m\u25B8 Read openspec/changes/forecast-reliability/proposal.\u2026\\u001b[39m\\r\\n"]
[7.073,"o","\\u001b[36m\u25B8 Read openspec/changes/forecast-reliability/design.md\\u001b[39m\\r\\n"]
[8.177,"o","\\u001b[36m\u25B8 Read openspec/changes/forecast-reliability/tasks.md\\u001b[39m\\r\\n"]
[9.416,"o","\\u001b[36m\u25B8 Read openspec/changes/forecast-reliability/specs/for\u2026\\u001b[39m\\r\\n"]
[10.585,"o","\\u001b[36m\u25B8 Read openspec/changes/forecast-reliability/specs/mod\u2026\\u001b[39m\\r\\n"]
[13.165,"o","\\u001b[36m\u25B8 Expert: architecture\\u001b[39m\\r\\n"]
[14.545,"o","\\u001b[36m\u25B8 Expert: data science\\u001b[39m\\r\\n"]
[15.925,"o","\\u001b[36m\u25B8 Expert: product\\u001b[39m\\r\\n"]
[17.305,"o","\\u001b[36m\u25B8 Expert: UX\\u001b[39m\\r\\n"]
[18.685,"o","\\u001b[36m\u25B8 Expert: security\\u001b[39m\\r\\n"]
[20.065,"o","\\u001b[36m\u25B8 Expert: operations\\u001b[39m\\r\\n"]
[21.445,"o","\\u001b[36m\u25B8 Expert: QA\\u001b[39m\\r\\n"]
[22.795,"o","The seven expert reviews are running in parallel. I'll\\r\\n"]
[23.115,"o","consolidate them into the gate agenda once all of them\\r\\n"]
[23.435,"o","report back.\\r\\n"]
[23.435,"o","\\r\\n"]
[24.885,"o","\\u001b[32m  \u2713 Expert: product\\u001b[39m\\r\\n"]
[26.235,"o","Product lens done (6 points); waiting on the other\\r\\n"]
[26.555,"o","six.\\r\\n"]
[26.555,"o","\\r\\n"]
[28.005,"o","\\u001b[32m  \u2713 Expert: security\\u001b[39m\\r\\n"]
[29.355,"o","Security is in with 5 points, so that's 2 of 7 lenses.\\r\\n"]
[29.675,"o","Waiting on the other five.\\r\\n"]
[29.675,"o","\\r\\n"]
[31.125,"o","\\u001b[32m  \u2713 Expert: UX\\u001b[39m\\r\\n"]
[32.475,"o","UX returned 6 points, so 3 of the 7 reviews are back.\\r\\n"]
[32.795,"o","Still waiting on architecture, data science,\\r\\n"]
[33.115,"o","operations and QA.\\r\\n"]
[33.115,"o","\\r\\n"]
[34.565,"o","\\u001b[32m  \u2713 Expert: data science\\u001b[39m\\r\\n"]
[35.915,"o","Data science is in with 6 points, so 4 of 7 lenses are\\r\\n"]
[36.235,"o","back. Still waiting on architecture, operations and\\r\\n"]
[36.555,"o","QA.\\r\\n"]
[36.555,"o","\\r\\n"]
[37.488,"o","\\u001b[32m  \u2713 Expert: architecture\\u001b[39m\\r\\n"]
[38.938,"o","\\u001b[32m  \u2713 Expert: operations\\u001b[39m\\r\\n"]
[40.388,"o","\\u001b[32m  \u2713 Expert: QA\\u001b[39m\\r\\n"]
[41.738,"o","Architecture is back with 6 points, so 5 of the 7\\r\\n"]
[42.058,"o","lenses are in. Still waiting on operations and QA.\\r\\n"]
[42.058,"o","\\r\\n"]
[43.258,"o","\\u001b[2m  \u22EF 1 min 50 s\\u001b[22m\\r\\n"]
[44.458,"o","\\u001b[1A\\u001b[2K\\u001b[2m  \u22EF 2 min 24 s\\u001b[22m\\r\\n"]
[44.638,"o","\\u001b[36m\u25B8 Write openspec/changes/forecast-reliability/gate-rev\u2026\\u001b[39m\\r\\n"]
[45.988,"o","41 points from 7 experts \u2192 28 to settle\\r\\n"]
[46.688,"o","\\r\\n"]
[47.388,"o","Blockers\\r\\n"]
[48.088,"o","\u2022 Days without sales are never scored: count them as 0\\r\\n"]
[48.788,"o","  units (and switch to WAPE), or as missing data?\\r\\n"]
[49.488,"o","\u2022 One state has three labels: which exact wording for\\r\\n"]
[50.188,"o","  each cause, including a singular matrix?\\r\\n"]
[50.888,"o","\u2022 Flagged regions come with no action: use with a\\r\\n"]
[51.588,"o","  margin, use a fallback, or grey them out?\\r\\n"]
[52.288,"o","\u2022 Unverified regions make the band look tighter:\\r\\n"]
[52.988,"o","  caption only, a penalty width, or hide the band?\\r\\n"]
[53.688,"o","\u2022 The \\"forecast unchanged\\" check uses live AQI data:\\r\\n"]
[54.388,"o","  replay recorded responses, set a tolerance, or\\r\\n"]
[55.088,"o","  compare within one run?\\r\\n"]
[55.788,"o","\\r\\n"]
[56.488,"o","Trade-offs\\r\\n"]
[57.188,"o","\u2022 What the band promises: plain \\"typical error\\"\\r\\n"]
[57.888,"o","  wording, a percentile with stated coverage, or keep\\r\\n"]
[58.588,"o","  \\"confidence\\"\\r\\n"]
[59.288,"o","\u2022 Minimum fit-set size: more than 7 rows, 21\u201335 rows,\\r\\n"]
[59.988,"o","  full weeks, or a \\"low confidence\\" mark\\r\\n"]
[60.688,"o","\u2022 What \\"reliable\\" means: MAPE \u2264 30% only, add bias,\\r\\n"]
[61.388,"o","  beat a naive forecast, or a borderline zone\\r\\n"]
[62.088,"o","\u2022 The \\"Reliable\\" label overstates a best-case\\r\\n"]
[62.788,"o","  backtest: keep it, rename it, or a stricter\\r\\n"]
[63.488,"o","  threshold\\r\\n"]
[64.188,"o","\u2022 Threshold on raw or rounded MAPE\\r\\n"]
[64.888,"o","\u2022 \\"K of N reliable\\": count regions, share of sales\\r\\n"]
[65.588,"o","  volume, or include regions dropped by geocoding/AQI\\r\\n"]
[66.288,"o","\u2022 If the backtest crashes: show the forecast without\\r\\n"]
[66.988,"o","  the band, or stop the run\\r\\n"]
[67.688,"o","\u2022 Helper tests: copy-paste into Node, an exposed\\r\\n"]
[68.388,"o","  global, or a separate script block\\r\\n"]
[69.088,"o","\u2022 The fixture cannot trigger the not-reliable paths:\\r\\n"]
[69.788,"o","  extend it, add a second fixture, Node only, or\\r\\n"]
[70.488,"o","  DevTools\\r\\n"]
[71.188,"o","\u2022 Chart.js from a CDN without integrity check: accept,\\r\\n"]
[71.888,"o","  add SRI, or self-host\\r\\n"]
[72.588,"o","\\r\\n"]
[73.288,"o","13 assumptions to verify, listed in\\r\\n"]
[73.988,"o","openspec/changes/forecast-reliability/gate-review.md\\r\\n"]
[74.688,"o","\\r\\n"]
[75.388,"o","The meeting decides, then /opsx:apply can start.\\r\\n"]
[75.388,"o","\\r\\n"]
[75.988,"o","\\u001b[2m\u2713 2 min 32 s \xB7 14 steps\\u001b[22m\\r\\n"]
[81.988,"o",""]
`;var Tm=`{"version":2,"width":56,"height":16,"title":"/expert-gate forecast-reliability, r\xE9ponds en fran\xE7ais"}
[0.3,"o","\\u001b[32mforecaster\\u001b[39m \\u001b[2m$\\u001b[22m "]
[0.335,"o","c"]
[0.37,"o","l"]
[0.405,"o","a"]
[0.44,"o","u"]
[0.475,"o","d"]
[0.51,"o","e"]
[0.545,"o"," "]
[0.58,"o","\\""]
[0.615,"o","/"]
[0.65,"o","e"]
[0.685,"o","x"]
[0.72,"o","p"]
[0.755,"o","e"]
[0.79,"o","r"]
[0.825,"o","t"]
[0.86,"o","-"]
[0.895,"o","g"]
[0.93,"o","a"]
[0.965,"o","t"]
[1,"o","e"]
[1.035,"o"," "]
[1.07,"o","f"]
[1.105,"o","o"]
[1.14,"o","r"]
[1.175,"o","e"]
[1.21,"o","c"]
[1.245,"o","a"]
[1.28,"o","s"]
[1.315,"o","t"]
[1.35,"o","-"]
[1.385,"o","r"]
[1.42,"o","e"]
[1.455,"o","l"]
[1.49,"o","i"]
[1.525,"o","a"]
[1.56,"o","b"]
[1.595,"o","i"]
[1.63,"o","l"]
[1.665,"o","i"]
[1.7,"o","t"]
[1.735,"o","y"]
[1.77,"o",","]
[1.805,"o"," "]
[1.84,"o","r"]
[1.875,"o","\xE9"]
[1.91,"o","p"]
[1.945,"o","o"]
[1.98,"o","n"]
[2.015,"o","d"]
[2.05,"o","s"]
[2.085,"o"," "]
[2.12,"o","e"]
[2.155,"o","n"]
[2.19,"o"," "]
[2.225,"o","f"]
[2.26,"o","r"]
[2.295,"o","a"]
[2.33,"o","n"]
[2.365,"o","\xE7"]
[2.4,"o","a"]
[2.435,"o","i"]
[2.47,"o","s"]
[2.505,"o","\\""]
[2.905,"o","\\r\\n\\r\\n"]
[6.156,"o","\\u001b[36m\u25B8 $ cd openspec/changes/forecast-reliability && ls -R \u2026\\u001b[39m\\r\\n"]
[8.736,"o","\\u001b[36m\u25B8 Expert: architecture\\u001b[39m\\r\\n"]
[10.116,"o","\\u001b[36m\u25B8 Expert: data science\\u001b[39m\\r\\n"]
[11.496,"o","\\u001b[36m\u25B8 Expert: product\\u001b[39m\\r\\n"]
[12.876,"o","\\u001b[36m\u25B8 Expert: UX\\u001b[39m\\r\\n"]
[14.256,"o","\\u001b[36m\u25B8 Expert: security\\u001b[39m\\r\\n"]
[15.636,"o","\\u001b[36m\u25B8 Expert: operations\\u001b[39m\\r\\n"]
[17.016,"o","\\u001b[36m\u25B8 Expert: QA\\u001b[39m\\r\\n"]
[18.366,"o","Les sept experts tournent en parall\xE8le ; j'attends\\r\\n"]
[18.686,"o","leurs retours pour consolider l'ordre du jour.\\r\\n"]
[18.686,"o","\\r\\n"]
[20.136,"o","\\u001b[32m  \u2713 Expert: security\\u001b[39m\\r\\n"]
[21.486,"o","J'ai le retour s\xE9curit\xE9 ; les six autres experts sont\\r\\n"]
[21.806,"o","encore en cours.\\r\\n"]
[21.806,"o","\\r\\n"]
[22.162,"o","\\u001b[32m  \u2713 Expert: product\\u001b[39m\\r\\n"]
[23.512,"o","Retour produit re\xE7u (2 sur 7) ; il reste architecture,\\r\\n"]
[23.832,"o","data science, UX, ops et QA.\\r\\n"]
[23.832,"o","\\r\\n"]
[25.282,"o","\\u001b[32m  \u2713 Expert: architecture\\u001b[39m\\r\\n"]
[25.716,"o","\\u001b[32m  \u2713 Expert: UX\\u001b[39m\\r\\n"]
[27.066,"o","Architecture re\xE7ue (3 sur 7). Il manque encore data\\r\\n"]
[27.386,"o","science, UX, ops et QA.\\r\\n"]
[27.386,"o","\\r\\n"]
[27.964,"o","\\u001b[32m  \u2713 Expert: data science\\u001b[39m\\r\\n"]
[29.314,"o","UX re\xE7u (4 sur 7). Il manque encore data science, ops\\r\\n"]
[29.634,"o","et QA.\\r\\n"]
[29.634,"o","\\r\\n"]
[30.984,"o","Data science re\xE7u (5 sur 7). Il reste ops et QA.\\r\\n"]
[30.984,"o","\\r\\n"]
[32.434,"o","\\u001b[32m  \u2713 Expert: operations\\u001b[39m\\r\\n"]
[33.784,"o","Ops re\xE7u (6 sur 7) ; il ne manque plus que QA.\\r\\n"]
[33.784,"o","\\r\\n"]
[35.234,"o","\\u001b[32m  \u2713 Expert: QA\\u001b[39m\\r\\n"]
[37.634,"o","\\u001b[2m  \u22EF 2 min 48 s\\u001b[22m\\r\\n"]
[37.814,"o","\\u001b[36m\u25B8 Write openspec/changes/forecast-reliability/gate-rev\u2026\\u001b[39m\\r\\n"]
[39.164,"o","38 points de 7 experts \u2192 25 \xE0 trancher\\r\\n"]
[39.864,"o","\\r\\n"]
[40.564,"o","Blockers\\r\\n"]
[41.264,"o","\u2022 Non-r\xE9gression li\xE9e aux API live : qui fige les\\r\\n"]
[41.964,"o","  r\xE9ponses r\xE9seau, ou quelle tol\xE9rance vaut \xAB\\r\\n"]
[42.664,"o","  identique \xBB ?\\r\\n"]
[43.364,"o","\u2022 Fixture sans cas d'\xE9chec : ajoute-t-on un fixture\\r\\n"]
[44.064,"o","  d\xE9di\xE9, ou des injections manuelles en console ?\\r\\n"]
[44.764,"o","\u2022 \xAB Non fiable \xBB ou \xAB non v\xE9rifi\xE9 \xBB : K les inclut-il\\r\\n"]
[45.464,"o","  ? Quel libell\xE9 fait foi ? Faut-il un rendu distinct\\r\\n"]
[46.164,"o","  ?\\r\\n"]
[46.864,"o","\u2022 Plage de la bande visible seulement au survol : o\xF9\\r\\n"]
[47.564,"o","  l'expose-t-on pour le clavier et les lecteurs\\r\\n"]
[48.264,"o","  d'\xE9cran ?\\r\\n"]
[48.964,"o","\\r\\n"]
[49.664,"o","Trade-offs\\r\\n"]
[50.364,"o","\u2022 Seuil de fiabilit\xE9 : 30 % g\xE9n\xE9rique, fond\xE9 sur le\\r\\n"]
[51.064,"o","  co\xFBt, par famille de r\xE9gions, ou \xE0 trois niveaux ?\\r\\n"]
[51.764,"o","\u2022 R\xE9gions non backtest\xE9es : exclues de la bande, ou\\r\\n"]
[52.464,"o","  MAPE par d\xE9faut ?\\r\\n"]
[53.164,"o","\u2022 Promesse de la bande : la renommer, ou passer \xE0 un\\r\\n"]
[53.864,"o","  quantile avec une couverture annonc\xE9e ?\\r\\n"]
[54.564,"o","\u2022 MAPE dans la bande : brute, plafonn\xE9e \xE0 100 %, ou\\r\\n"]
[55.264,"o","  WAPE ?\\r\\n"]
[55.964,"o","\u2022 Erreur du backtest : isoler chaque r\xE9gion, ou\\r\\n"]
[56.664,"o","  laisser bloquer tout l'\xE9cran ?\\r\\n"]
[57.364,"o","\u2022 Historique minimum du fit : 8, 21 ou 28 lignes ?\\r\\n"]
[58.064,"o","\u2022 \xAB Backtest MAPE \xBB : infobulle, ou libell\xE9 en clair ?\\r\\n"]
[58.764,"o","\u2022 Sens de l'erreur : MAPE seule, MAPE + biais, ou WAPE\\r\\n"]
[59.464,"o","  ?\\r\\n"]
[60.164,"o","\u2022 Arrondi \xE0 30 % : classer sur la valeur arrondie, ou\\r\\n"]
[60.864,"o","  sur la valeur brute avec epsilon ?\\r\\n"]
[61.564,"o","\u2022 Fichier d\xE9pos\xE9 pendant un traitement : bloquer,\\r\\n"]
[62.264,"o","  annuler, ou hors p\xE9rim\xE8tre ?\\r\\n"]
[62.964,"o","\u2022 Scripts CDN : SRI, biblioth\xE8ques embarqu\xE9es, ou\\r\\n"]
[63.664,"o","  ticket s\xE9par\xE9 ?\\r\\n"]
[64.364,"o","\\r\\n"]
[65.064,"o","10 hypoth\xE8ses \xE0 v\xE9rifier, dont les jours sans vente\\r\\n"]
[65.764,"o","absents des donn\xE9es et une fen\xEAtre de backtest vieille\\r\\n"]
[66.464,"o","de six mois sur le fixture.\\r\\n"]
[67.164,"o","\\r\\n"]
[67.864,"o","L'ordre du jour est dans\\r\\n"]
[68.564,"o","openspec/changes/forecast-reliability/gate-review.md.\\r\\n"]
[69.264,"o","La r\xE9union tranche, puis /opsx:apply peut d\xE9marrer.\\r\\n"]
[69.264,"o","\\r\\n"]
[69.864,"o","\\u001b[2m\u2713 3 min 02 s \xB7 9 steps\\u001b[22m\\r\\n"]
[75.864,"o",""]
`;var Rm=`{"version":2,"width":56,"height":16,"title":"/build-feature forecast-reliability"}
[0.3,"o","\\u001b[32mforecaster\\u001b[39m \\u001b[2m$\\u001b[22m "]
[0.335,"o","c"]
[0.37,"o","l"]
[0.405,"o","a"]
[0.44,"o","u"]
[0.475,"o","d"]
[0.51,"o","e"]
[0.545,"o"," "]
[0.58,"o","\\""]
[0.615,"o","/"]
[0.65,"o","b"]
[0.685,"o","u"]
[0.72,"o","i"]
[0.755,"o","l"]
[0.79,"o","d"]
[0.825,"o","-"]
[0.86,"o","f"]
[0.895,"o","e"]
[0.93,"o","a"]
[0.965,"o","t"]
[1,"o","u"]
[1.035,"o","r"]
[1.07,"o","e"]
[1.105,"o"," "]
[1.14,"o","f"]
[1.175,"o","o"]
[1.21,"o","r"]
[1.245,"o","e"]
[1.28,"o","c"]
[1.315,"o","a"]
[1.35,"o","s"]
[1.385,"o","t"]
[1.42,"o","-"]
[1.455,"o","r"]
[1.49,"o","e"]
[1.525,"o","l"]
[1.56,"o","i"]
[1.595,"o","a"]
[1.63,"o","b"]
[1.665,"o","i"]
[1.7,"o","l"]
[1.735,"o","i"]
[1.77,"o","t"]
[1.805,"o","y"]
[1.84,"o","\\""]
[2.24,"o","\\r\\n\\r\\n"]
[3.3,"o","\\u001b[36m\u25B8 $ git fetch origin\\u001b[39m\\r\\n"]
[4.68,"o","\\u001b[36m\u25B8 $ git switch feat/forecast-reliability\\u001b[39m\\r\\n"]
[5.738,"o","\\u001b[36m\u25B8 Find openspec/changes/forecast-reliability/**\\u001b[39m\\r\\n"]
[7.118,"o","\\u001b[36m\u25B8 Read openspec/changes/forecast-reliability/tasks.md\\u001b[39m\\r\\n"]
[8.006,"o","\\u001b[36m\u25B8 Read openspec/changes/forecast-reliability/decisions\u2026\\u001b[39m\\r\\n"]
[9.046,"o","\\u001b[36m\u25B8 Read openspec/changes/forecast-reliability/proposal.\u2026\\u001b[39m\\r\\n"]
[10.398,"o","Plan: model-engineer gets tasks 1\u20132 and the computing\\r\\n"]
[10.718,"o","part of 4.1, using WAPE per the gate decisions. The UI\\r\\n"]
[11.038,"o","agents then get the chart (4.2, 4.3) and the table (3,\\r\\n"]
[11.358,"o","2.5 log) in parallel.\\r\\n"]
[11.358,"o","\\r\\n"]
[12.738,"o","\\u001b[36m\u25B8 Agent: model\\u001b[39m\\r\\n"]
[14.088,"o","The model agent is working. The rendering step needs\\r\\n"]
[14.408,"o","what it returns, so I'm waiting for it.\\r\\n"]
[14.408,"o","\\r\\n"]
[14.98,"o","\\u001b[2m  \u2502 model \xB7 Reading openspec/changes/forecast-reliabili\u2026\\u001b[22m\\r\\n"]
[16.012,"o","\\u001b[2m  \u2502 model \xB7 Reading openspec/changes/forecast-reliabili\u2026\\u001b[22m\\r\\n"]
[17.183,"o","\\u001b[2m  \u2502 model \xB7 Reading openspec/changes/forecast-reliabili\u2026\\u001b[22m\\r\\n"]
[18.095,"o","\\u001b[2m  \u2502 model \xB7 Reading openspec/changes/forecast-reliabili\u2026\\u001b[22m\\r\\n"]
[19.415,"o","\\u001b[2m  \u2502 model \xB7 Searching for buildFeatureMatrix|computeClu\u2026\\u001b[22m\\r\\n"]
[20.735,"o","\\u001b[2m  \u2502 model \xB7 Reading forecast.html\\u001b[22m\\r\\n"]
[21.916,"o","\\u001b[1A\\u001b[2K\\u001b[2m  \u2502 model \xB7 Reading forecast.html \xD72\\u001b[22m\\r\\n"]
[23.236,"o","\\u001b[2m  \u2502 model \xB7 Running grep -n \\"BACKTEST\\\\|MAX_\\\\|^  const \\\\\u2026\\u001b[22m\\r\\n"]
[24.556,"o","\\u001b[2m  \u2502 model \xB7 Editing forecast.html\\u001b[22m\\r\\n"]
[25.876,"o","\\u001b[1A\\u001b[2K\\u001b[2m  \u2502 model \xB7 Editing forecast.html \xD72\\u001b[22m\\r\\n"]
[27.196,"o","\\u001b[1A\\u001b[2K\\u001b[2m  \u2502 model \xB7 Editing forecast.html \xD73\\u001b[22m\\r\\n"]
[28.516,"o","\\u001b[1A\\u001b[2K\\u001b[2m  \u2502 model \xB7 Editing forecast.html \xD74\\u001b[22m\\r\\n"]
[29.836,"o","\\u001b[1A\\u001b[2K\\u001b[2m  \u2502 model \xB7 Editing forecast.html \xD75\\u001b[22m\\r\\n"]
[31.156,"o","\\u001b[1A\\u001b[2K\\u001b[2m  \u2502 model \xB7 Editing forecast.html \xD76\\u001b[22m\\r\\n"]
[32.336,"o","\\u001b[2m  \u2502 model \xB7 Reading forecast.html\\u001b[22m\\r\\n"]
[33.656,"o","\\u001b[2m  \u2502 model \xB7 Writing .verify/backtest.js\\u001b[22m\\r\\n"]
[34.976,"o","\\u001b[2m  \u2502 model \xB7 Running node \u2026\\u001b[22m\\r\\n"]
[36.426,"o","\\u001b[32m  \u2713 Agent: model\\u001b[39m\\r\\n"]
[38.856,"o","\\u001b[36m\u25B8 Search function computeBand\\u001b[39m\\r\\n"]
[40.207,"o","The gate says the band is built from verified regions\\r\\n"]
[40.527,"o","only, so I'm restricting it to reliable regions.\\r\\n"]
[40.527,"o","\\r\\n"]
[41.73,"o","\\u001b[36m\u25B8 Edit forecast.html\\u001b[39m\\r\\n"]
[43.11,"o","\\u001b[36m\u25B8 Agent: chart\\u001b[39m\\r\\n"]
[44.43,"o","\\u001b[2m  \u2502 chart \xB7 Reading openspec/changes/forecast-reliabili\u2026\\u001b[22m\\r\\n"]
[45.427,"o","\\u001b[2m  \u2502 chart \xB7 Reading openspec/changes/forecast-reliabili\u2026\\u001b[22m\\r\\n"]
[46.625,"o","\\u001b[36m\u25B8 Agent: table\\u001b[39m\\r\\n"]
[46.83,"o","\\u001b[2m  \u2502 chart \xB7 Reading openspec/changes/forecast-reliabili\u2026\\u001b[22m\\r\\n"]
[48.15,"o","\\u001b[2m  \u2502 chart \xB7 Searching for renderChart|caption|renderRes\u2026\\u001b[22m\\r\\n"]
[48.833,"o","The chart and table agents are running in parallel.\\r\\n"]
[49.153,"o","The QA check comes after both finish.\\r\\n"]
[49.153,"o","\\r\\n"]
[49.921,"o","\\u001b[2m  \u2502 table \xB7 Reading openspec/changes/forecast-reliabili\u2026\\u001b[22m\\r\\n"]
[50.759,"o","\\u001b[2m  \u2502 chart \xB7 Reading forecast.html\\u001b[22m\\r\\n"]
[51.112,"o","\\u001b[2m  \u2502 table \xB7 Reading openspec/changes/forecast-reliabili\u2026\\u001b[22m\\r\\n"]
[52.068,"o","\\u001b[2m  \u2502 chart \xB7 Reading forecast.html\\u001b[22m\\r\\n"]
[52.34,"o","\\u001b[2m  \u2502 table \xB7 Reading openspec/changes/forecast-reliabili\u2026\\u001b[22m\\r\\n"]
[53.651,"o","\\u001b[2m  \u2502 table \xB7 Searching for renderTable|unreliable|functi\u2026\\u001b[22m\\r\\n"]
[54.971,"o","\\u001b[2m  \u2502 chart \xB7 Searching for chartCanvas|chart-card|chartC\u2026\\u001b[22m\\r\\n"]
[55.701,"o","\\u001b[2m  \u2502 table \xB7 Reading forecast.html\\u001b[22m\\r\\n"]
[56.847,"o","\\u001b[2m  \u2502 table \xB7 Searching for backtest|Backtest\\u001b[22m\\r\\n"]
[58.035,"o","\\u001b[2m  \u2502 table \xB7 Reading forecast.html\\u001b[22m\\r\\n"]
[58.194,"o","\\u001b[2m  \u2502 chart \xB7 Reading forecast.html\\u001b[22m\\r\\n"]
[59.514,"o","\\u001b[2m  \u2502 table \xB7 Reading forecast.html\\u001b[22m\\r\\n"]
[60.625,"o","\\u001b[2m  \u2502 table \xB7 Searching for function renderTable\\u001b[22m\\r\\n"]
[61.945,"o","\\u001b[2m  \u2502 chart \xB7 Editing forecast.html\\u001b[22m\\r\\n"]
[62.464,"o","\\u001b[2m  \u2502 table \xB7 Reading forecast.html\\u001b[22m\\r\\n"]
[63.67,"o","\\u001b[2m  \u2502 chart \xB7 Editing forecast.html\\u001b[22m\\r\\n"]
[64.99,"o","\\u001b[1A\\u001b[2K\\u001b[2m  \u2502 chart \xB7 Editing forecast.html \xD72\\u001b[22m\\r\\n"]
[66.31,"o","\\u001b[2m  \u2502 table \xB7 Editing forecast.html\\u001b[22m\\r\\n"]
[67.63,"o","\\u001b[2m  \u2502 table \xB7 Searching for function renderTable\\u001b[22m\\r\\n"]
[68.95,"o","\\u001b[2m  \u2502 chart \xB7 Editing forecast.html\\u001b[22m\\r\\n"]
[69.082,"o","\\u001b[2m  \u2502 chart \xB7 Searching for BACKTEST_DAYS =|let chartInst\u2026\\u001b[22m\\r\\n"]
[70.402,"o","\\u001b[2m  \u2502 chart \xB7 Editing forecast.html\\u001b[22m\\r\\n"]
[71.433,"o","\\u001b[2m  \u2502 table \xB7 Editing forecast.html\\u001b[22m\\r\\n"]
[72.753,"o","\\u001b[2m  \u2502 chart \xB7 Writing .verify/chart-parse.js\\u001b[22m\\r\\n"]
[74.073,"o","\\u001b[2m  \u2502 chart \xB7 Running node \u2026\\u001b[22m\\r\\n"]
[75.393,"o","\\u001b[2m  \u2502 table \xB7 Writing .verify/table-check.js\\u001b[22m\\r\\n"]
[76.713,"o","\\u001b[2m  \u2502 table \xB7 Running node \u2026\\u001b[22m\\r\\n"]
[77.003,"o","\\u001b[32m  \u2713 Agent: chart\\u001b[39m\\r\\n"]
[78.353,"o","The chart agent is done. The table agent is still\\r\\n"]
[78.673,"o","running, so I'm waiting for it before starting QA.\\r\\n"]
[78.673,"o","\\r\\n"]
[80.123,"o","\\u001b[32m  \u2713 Agent: table\\u001b[39m\\r\\n"]
[82.703,"o","\\u001b[36m\u25B8 Search renderResults|renderChart\\\\(\\u001b[39m\\r\\n"]
[84.053,"o","The signature is intact, so the table agent's note was\\r\\n"]
[84.373,"o","a stale read. Now the QA check.\\r\\n"]
[84.373,"o","\\r\\n"]
[85.753,"o","\\u001b[36m\u25B8 Agent: QA\\u001b[39m\\r\\n"]
[87.103,"o","QA is running. I'll close once it reports.\\r\\n"]
[87.103,"o","\\r\\n"]
[87.259,"o","\\u001b[2m  \u2502 QA \xB7 Finding openspec/changes/forecast-reliability/\u2026\\u001b[22m\\r\\n"]
[87.407,"o","\\u001b[2m  \u2502 QA \xB7 Running git diff\\u001b[22m\\r\\n"]
[88.727,"o","\\u001b[2m  \u2502 QA \xB7 Reading openspec/changes/forecast-reliability/\u2026\\u001b[22m\\r\\n"]
[89.979,"o","\\u001b[2m  \u2502 QA \xB7 Reading openspec/changes/forecast-reliability/\u2026\\u001b[22m\\r\\n"]
[90.834,"o","\\u001b[2m  \u2502 QA \xB7 Reading openspec/changes/forecast-reliability/\u2026\\u001b[22m\\r\\n"]
[91.633,"o","\\u001b[2m  \u2502 QA \xB7 Reading openspec/changes/forecast-reliability/\u2026\\u001b[22m\\r\\n"]
[92.953,"o","\\u001b[2m  \u2502 QA \xB7 Searching for function (addDays|solveOLS|predi\u2026\\u001b[22m\\r\\n"]
[93.29,"o","\\u001b[2m  \u2502 QA \xB7 Running openspec validate forecast-reliability\u2026\\u001b[22m\\r\\n"]
[94.61,"o","\\u001b[2m  \u2502 QA \xB7 Reading forecast.html\\u001b[22m\\r\\n"]
[95.93,"o","\\u001b[2m  \u2502 QA \xB7 Searching for confidence|MAPE|\\"warn\\"|\\\\.step\\\\.w\u2026\\u001b[22m\\r\\n"]
[97.25,"o","\\u001b[2m  \u2502 QA \xB7 Agent: QA\\u001b[22m\\r\\n"]
[98.57,"o","\\u001b[2m  \u2502 QA \xB7 Running Run real helper bodies against spec ex\u2026\\u001b[22m\\r\\n"]
[100.02,"o","\\u001b[32m  \u2713 Agent: QA\\u001b[39m\\r\\n"]
[102.468,"o","Using Edit instead.\\r\\n"]
[102.468,"o","\\r\\n"]
[103.848,"o","\\u001b[36m\u25B8 Edit openspec/changes/forecast-reliability/tasks.md\\u001b[39m\\r\\n"]
[105.13,"o","\\u001b[1A\\u001b[2K\\u001b[36m\u25B8 Edit openspec/changes/forecast-reliability/tasks\u2026 \xD72\\u001b[39m\\r\\n"]
[106.51,"o","\\u001b[1A\\u001b[2K\\u001b[36m\u25B8 Edit openspec/changes/forecast-reliability/tasks\u2026 \xD73\\u001b[39m\\r\\n"]
[107.827,"o","\\u001b[1A\\u001b[2K\\u001b[36m\u25B8 Edit openspec/changes/forecast-reliability/tasks\u2026 \xD74\\u001b[39m\\r\\n"]
[109.177,"o","\\u001b[1A\\u001b[2K\\u001b[36m\u25B8 Edit openspec/changes/forecast-reliability/tasks\u2026 \xD75\\u001b[39m\\r\\n"]
[110.557,"o","\\u001b[1A\\u001b[2K\\u001b[36m\u25B8 Edit openspec/changes/forecast-reliability/tasks\u2026 \xD76\\u001b[39m\\r\\n"]
[111.585,"o","\\u001b[36m\u25B8 $ git add forecast.html openspec\\u001b[39m\\r\\n"]
[112.965,"o","\\u001b[36m\u25B8 $ git commit -m \\"Add backtest reliability: WAPE per \u2026\\u001b[39m\\r\\n"]
[114.315,"o","Built and committed on feat/forecast-reliability (not\\r\\n"]
[115.015,"o","pushed): the model agent did the backtest and WAPE\\r\\n"]
[115.715,"o","logic, two UI agents did the chart band and the\\r\\n"]
[116.415,"o","flagged table, and QA checked it separately.\\r\\n"]
[117.115,"o","\\r\\n"]
[117.815,"o","\\u001b[1mVerified\\u001b[22m\\r\\n"]
[118.515,"o","\u2022 Tasks 2.1\u20132.4 and 4.1: constants, holdout split,\\r\\n"]
[119.215,"o","  WAPE, backtestCluster and computeBand, run in Node\\r\\n"]
[119.915,"o","  on the real function bodies. These cover the 21-day\\r\\n"]
[120.615,"o","  minimum, the zero-sales days and the reliable-only\\r\\n"]
[121.315,"o","  band.\\r\\n"]
[122.015,"o","\u2022 Task 5.2: openspec validate forecast-reliability\\r\\n"]
[122.715,"o","  --strict passes.\\r\\n"]
[123.415,"o","\\r\\n"]
[124.115,"o","\\u001b[1mNot verified\\u001b[22m\\r\\n"]
[124.815,"o","\u2022 Tasks 1.1, 2.5, 3.1, 3.2, 4.2, 4.3 and 5.1 are\\r\\n"]
[125.515,"o","  unticked: they were read in the code but never run,\\r\\n"]
[126.215,"o","  because there is no browser here and the fixture\\r\\n"]
[126.915,"o","  needs the network. This includes the claim that the\\r\\n"]
[127.615,"o","  forecast is unchanged, the band and tooltip, and the\\r\\n"]
[128.315,"o","  greyed rows.\\r\\n"]
[129.015,"o","\u2022 Edge cases: the \\"degenerate model\\" branch is\\r\\n"]
[129.715,"o","  code-read only, and if computeBand throws, nothing\\r\\n"]
[130.415,"o","  is written to the progress log (minor).\\r\\n"]
[131.115,"o","\u2022 tasks.md and the spec deltas still say MAPE and\\r\\n"]
[131.815,"o","  \\"confidence\\", which contradicts decisions.md. They\\r\\n"]
[132.515,"o","  need reconciling before archive.\\r\\n"]
[133.215,"o","\u2022 Judgement call: I read \\"verified regions\\" as\\r\\n"]
[133.915,"o","  reliable ones only, so the band leaves out flagged\\r\\n"]
[134.615,"o","  regions.\\r\\n"]
[135.315,"o","\\r\\n"]
[136.015,"o","A human reviews before it ships.\\r\\n"]
[136.015,"o","\\r\\n"]
[136.615,"o","\\u001b[2m\u2713 4 min 55 s \xB7 21 steps\\u001b[22m\\r\\n"]
[142.615,"o",""]
`;var Dm=`{"version":2,"width":56,"height":16,"title":"/build-feature forecast-reliability, r\xE9ponds en fran\xE7ais"}
[0.3,"o","\\u001b[32mforecaster\\u001b[39m \\u001b[2m$\\u001b[22m "]
[0.335,"o","c"]
[0.37,"o","l"]
[0.405,"o","a"]
[0.44,"o","u"]
[0.475,"o","d"]
[0.51,"o","e"]
[0.545,"o"," "]
[0.58,"o","\\""]
[0.615,"o","/"]
[0.65,"o","b"]
[0.685,"o","u"]
[0.72,"o","i"]
[0.755,"o","l"]
[0.79,"o","d"]
[0.825,"o","-"]
[0.86,"o","f"]
[0.895,"o","e"]
[0.93,"o","a"]
[0.965,"o","t"]
[1,"o","u"]
[1.035,"o","r"]
[1.07,"o","e"]
[1.105,"o"," "]
[1.14,"o","f"]
[1.175,"o","o"]
[1.21,"o","r"]
[1.245,"o","e"]
[1.28,"o","c"]
[1.315,"o","a"]
[1.35,"o","s"]
[1.385,"o","t"]
[1.42,"o","-"]
[1.455,"o","r"]
[1.49,"o","e"]
[1.525,"o","l"]
[1.56,"o","i"]
[1.595,"o","a"]
[1.63,"o","b"]
[1.665,"o","i"]
[1.7,"o","l"]
[1.735,"o","i"]
[1.77,"o","t"]
[1.805,"o","y"]
[1.84,"o",","]
[1.875,"o"," "]
[1.91,"o","r"]
[1.945,"o","\xE9"]
[1.98,"o","p"]
[2.015,"o","o"]
[2.05,"o","n"]
[2.085,"o","d"]
[2.12,"o","s"]
[2.155,"o"," "]
[2.19,"o","e"]
[2.225,"o","n"]
[2.26,"o"," "]
[2.295,"o","f"]
[2.33,"o","r"]
[2.365,"o","a"]
[2.4,"o","n"]
[2.435,"o","\xE7"]
[2.47,"o","a"]
[2.505,"o","i"]
[2.54,"o","s"]
[2.575,"o","\\""]
[2.975,"o","\\r\\n\\r\\n"]
[4.038,"o","\\u001b[36m\u25B8 $ git fetch origin\\u001b[39m\\r\\n"]
[5.418,"o","\\u001b[36m\u25B8 $ git switch feat/forecast-reliability\\u001b[39m\\r\\n"]
[6.488,"o","\\u001b[36m\u25B8 Find openspec/changes/forecast-reliability/**\\u001b[39m\\r\\n"]
[7.868,"o","\\u001b[36m\u25B8 Read openspec/changes/forecast-reliability/decisions\u2026\\u001b[39m\\r\\n"]
[8.705,"o","\\u001b[36m\u25B8 Read openspec/changes/forecast-reliability/tasks.md\\u001b[39m\\r\\n"]
[9.698,"o","\\u001b[36m\u25B8 Read openspec/changes/forecast-reliability/proposal.\u2026\\u001b[39m\\r\\n"]
[12.28,"o","\\u001b[36m\u25B8 Agent: model\\u001b[39m\\r\\n"]
[13.63,"o","Agent mod\xE8le lanc\xE9 ; j'attends son retour avant le\\r\\n"]
[13.95,"o","rendu.\\r\\n"]
[13.95,"o","\\r\\n"]
[14.125,"o","\\u001b[2m  \u2502 model \xB7 Finding openspec/changes/forecast-reliabili\u2026\\u001b[22m\\r\\n"]
[14.445,"o","\\u001b[2m  \u2502 model \xB7 Finding forecast.html\\u001b[22m\\r\\n"]
[15.765,"o","\\u001b[2m  \u2502 model \xB7 Reading openspec/changes/forecast-reliabili\u2026\\u001b[22m\\r\\n"]
[16.836,"o","\\u001b[2m  \u2502 model \xB7 Reading openspec/changes/forecast-reliabili\u2026\\u001b[22m\\r\\n"]
[17.917,"o","\\u001b[2m  \u2502 model \xB7 Reading openspec/changes/forecast-reliabili\u2026\\u001b[22m\\r\\n"]
[18.852,"o","\\u001b[2m  \u2502 model \xB7 Reading openspec/changes/forecast-reliabili\u2026\\u001b[22m\\r\\n"]
[19.928,"o","\\u001b[2m  \u2502 model \xB7 Reading openspec/changes/forecast-reliabili\u2026\\u001b[22m\\r\\n"]
[21.248,"o","\\u001b[2m  \u2502 model \xB7 Reading openspec/changes/forecast-reliabili\u2026\\u001b[22m\\r\\n"]
[22.568,"o","\\u001b[2m  \u2502 model \xB7 Searching for function |const [A-Z_]+ =|<sc\u2026\\u001b[22m\\r\\n"]
[23.888,"o","\\u001b[2m  \u2502 model \xB7 Reading forecast.html\\u001b[22m\\r\\n"]
[25.008,"o","\\u001b[1A\\u001b[2K\\u001b[2m  \u2502 model \xB7 Reading forecast.html \xD72\\u001b[22m\\r\\n"]
[26.328,"o","\\u001b[1A\\u001b[2K\\u001b[2m  \u2502 model \xB7 Reading forecast.html \xD73\\u001b[22m\\r\\n"]
[27.648,"o","\\u001b[2m  \u2502 model \xB7 Searching for caveman\\u001b[22m\\r\\n"]
[28.968,"o","\\u001b[2m  \u2502 model \xB7 Searching for XLSX\\\\.|fetch\\\\(|await delay|ne\u2026\\u001b[22m\\r\\n"]
[30.288,"o","\\u001b[2m  \u2502 model \xB7 Reading forecast.html\\u001b[22m\\r\\n"]
[31.608,"o","\\u001b[2m  \u2502 model \xB7 Searching for .*\\u001b[22m\\r\\n"]
[32.928,"o","\\u001b[2m  \u2502 model \xB7 Editing forecast.html\\u001b[22m\\r\\n"]
[34.248,"o","\\u001b[1A\\u001b[2K\\u001b[2m  \u2502 model \xB7 Editing forecast.html \xD72\\u001b[22m\\r\\n"]
[35.568,"o","\\u001b[1A\\u001b[2K\\u001b[2m  \u2502 model \xB7 Editing forecast.html \xD73\\u001b[22m\\r\\n"]
[36.888,"o","\\u001b[1A\\u001b[2K\\u001b[2m  \u2502 model \xB7 Editing forecast.html \xD74\\u001b[22m\\r\\n"]
[38.208,"o","\\u001b[1A\\u001b[2K\\u001b[2m  \u2502 model \xB7 Editing forecast.html \xD75\\u001b[22m\\r\\n"]
[39.528,"o","\\u001b[1A\\u001b[2K\\u001b[2m  \u2502 model \xB7 Editing forecast.html \xD76\\u001b[22m\\r\\n"]
[40.848,"o","\\u001b[2m  \u2502 model \xB7 Writing .verify/load.js\\u001b[22m\\r\\n"]
[42.168,"o","\\u001b[2m  \u2502 model \xB7 Writing .verify/unit.js\\u001b[22m\\r\\n"]
[43.488,"o","\\u001b[2m  \u2502 model \xB7 Running node \u2026\\u001b[22m\\r\\n"]
[44.808,"o","\\u001b[2m  \u2502 model \xB7 Editing .verify/unit.js\\u001b[22m\\r\\n"]
[46.128,"o","\\u001b[1A\\u001b[2K\\u001b[2m  \u2502 model \xB7 Editing .verify/unit.js \xD72\\u001b[22m\\r\\n"]
[47.448,"o","\\u001b[1A\\u001b[2K\\u001b[2m  \u2502 model \xB7 Editing .verify/unit.js \xD73\\u001b[22m\\r\\n"]
[48.768,"o","\\u001b[2m  \u2502 model \xB7 Running node \u2026\\u001b[22m\\r\\n"]
[50.088,"o","\\u001b[2m  \u2502 model \xB7 Editing .verify/unit.js\\u001b[22m\\r\\n"]
[51.408,"o","\\u001b[2m  \u2502 model \xB7 Running node \u2026\\u001b[22m\\r\\n"]
[52.728,"o","\\u001b[2m  \u2502 model \xB7 Writing .verify/pipeline.js\\u001b[22m\\r\\n"]
[54.048,"o","\\u001b[2m  \u2502 model \xB7 Running node \u2026\\u001b[22m\\r\\n"]
[55.498,"o","\\u001b[32m  \u2713 Agent: model\\u001b[39m\\r\\n"]
[56.878,"o","\\u001b[36m\u25B8 Agent: chart\\u001b[39m\\r\\n"]
[58.198,"o","\\u001b[2m  \u2502 chart \xB7 Searching for renderChart|renderResults|cha\u2026\\u001b[22m\\r\\n"]
[59.233,"o","\\u001b[2m  \u2502 chart \xB7 Finding openspec/changes/forecast-reliabili\u2026\\u001b[22m\\r\\n"]
[60.553,"o","\\u001b[2m  \u2502 chart \xB7 Reading openspec/changes/forecast-reliabili\u2026\\u001b[22m\\r\\n"]
[61.06,"o","\\u001b[36m\u25B8 Agent: table\\u001b[39m\\r\\n"]
[61.901,"o","\\u001b[2m  \u2502 chart \xB7 Reading forecast.html\\u001b[22m\\r\\n"]
[62.159,"o","Les deux agents de rendu (graphique et tableau)\\r\\n"]
[62.479,"o","tournent en parall\xE8le ; j'attends leurs retours avant\\r\\n"]
[62.799,"o","de lancer la QA.\\r\\n"]
[62.799,"o","\\r\\n"]
[62.966,"o","\\u001b[2m  \u2502 table \xB7 Finding openspec/changes/forecast-reliabili\u2026\\u001b[22m\\r\\n"]
[63.98,"o","\\u001b[2m  \u2502 chart \xB7 Reading forecast.html\\u001b[22m\\r\\n"]
[64.439,"o","\\u001b[2m  \u2502 table \xB7 Searching for renderTable|unreliable|backte\u2026\\u001b[22m\\r\\n"]
[65.759,"o","\\u001b[2m  \u2502 table \xB7 Reading forecast.html\\u001b[22m\\r\\n"]
[66.322,"o","\\u001b[2m  \u2502 chart \xB7 Searching for excluded\\u001b[22m\\r\\n"]
[67.098,"o","\\u001b[2m  \u2502 table \xB7 Reading forecast.html\\u001b[22m\\r\\n"]
[68.105,"o","\\u001b[2m  \u2502 table \xB7 Reading openspec/changes/forecast-reliabili\u2026\\u001b[22m\\r\\n"]
[68.908,"o","\\u001b[2m  \u2502 chart \xB7 Editing forecast.html\\u001b[22m\\r\\n"]
[70.228,"o","\\u001b[1A\\u001b[2K\\u001b[2m  \u2502 chart \xB7 Editing forecast.html \xD72\\u001b[22m\\r\\n"]
[70.701,"o","\\u001b[2m  \u2502 table \xB7 Searching for --warn|--muted|--text|table|t\u2026\\u001b[22m\\r\\n"]
[71.533,"o","\\u001b[2m  \u2502 chart \xB7 Editing forecast.html\\u001b[22m\\r\\n"]
[72.853,"o","\\u001b[2m  \u2502 table \xB7 Reading forecast.html\\u001b[22m\\r\\n"]
[73.954,"o","\\u001b[1A\\u001b[2K\\u001b[2m  \u2502 table \xB7 Reading forecast.html \xD72\\u001b[22m\\r\\n"]
[74.562,"o","\\u001b[2m  \u2502 chart \xB7 Reading forecast.html\\u001b[22m\\r\\n"]
[75.882,"o","\\u001b[2m  \u2502 table \xB7 Searching for function (logStep|updateStep|\u2026\\u001b[22m\\r\\n"]
[77.202,"o","\\u001b[2m  \u2502 table \xB7 Reading forecast.html\\u001b[22m\\r\\n"]
[78.522,"o","\\u001b[2m  \u2502 table \xB7 Editing forecast.html\\u001b[22m\\r\\n"]
[79.842,"o","\\u001b[2m  \u2502 chart \xB7 Editing forecast.html\\u001b[22m\\r\\n"]
[80.392,"o","\\u001b[2m  \u2502 table \xB7 Editing forecast.html\\u001b[22m\\r\\n"]
[81.278,"o","\\u001b[2m  \u2502 chart \xB7 Searching for function formatUnits\\u001b[22m\\r\\n"]
[82.598,"o","\\u001b[2m  \u2502 chart \xB7 Writing .verify/chart-check.js\\u001b[22m\\r\\n"]
[83.918,"o","\\u001b[2m  \u2502 chart \xB7 Running node \u2026\\u001b[22m\\r\\n"]
[84.741,"o","\\u001b[2m  \u2502 table \xB7 Editing forecast.html\\u001b[22m\\r\\n"]
[86.191,"o","\\u001b[32m  \u2713 Agent: chart\\u001b[39m\\r\\n"]
[87.158,"o","\\u001b[2m  \u2502 table \xB7 Writing .verify/table.js\\u001b[22m\\r\\n"]
[87.544,"o","Le graphique est termin\xE9 ; j'attends l'agent du\\r\\n"]
[87.864,"o","tableau avant la QA.\\r\\n"]
[87.864,"o","\\r\\n"]
[89.184,"o","\\u001b[2m  \u2502 table \xB7 Running node \u2026\\u001b[22m\\r\\n"]
[90.634,"o","\\u001b[32m  \u2713 Agent: table\\u001b[39m\\r\\n"]
[92.014,"o","\\u001b[36m\u25B8 Agent: QA\\u001b[39m\\r\\n"]
[93.182,"o","La v\xE9rification QA ind\xE9pendante est lanc\xE9e ; j'attends\\r\\n"]
[93.502,"o","son rapport avant de cocher les t\xE2ches et de commiter.\\r\\n"]
[93.502,"o","\\r\\n"]
[94.3,"o","\\u001b[2m  \u2502 QA \xB7 Finding **/*\\u001b[22m\\r\\n"]
[95.134,"o","\\u001b[2m  \u2502 QA \xB7 Running git -C \u2026\\u001b[22m\\r\\n"]
[96.454,"o","\\u001b[2m  \u2502 QA \xB7 Reading openspec/changes/forecast-reliability/\u2026\\u001b[22m\\r\\n"]
[97.494,"o","\\u001b[2m  \u2502 QA \xB7 Reading openspec/changes/forecast-reliability/\u2026\\u001b[22m\\r\\n"]
[98.605,"o","\\u001b[2m  \u2502 QA \xB7 Reading openspec/changes/forecast-reliability/\u2026\\u001b[22m\\r\\n"]
[99.717,"o","\\u001b[2m  \u2502 QA \xB7 Reading openspec/changes/forecast-reliability/\u2026\\u001b[22m\\r\\n"]
[100.907,"o","\\u001b[2m  \u2502 QA \xB7 Searching for .\\u001b[22m\\r\\n"]
[102.227,"o","\\u001b[2m  \u2502 QA \xB7 Searching for WAPE|MAPE|backtest|Backtest|BACK\u2026\\u001b[22m\\r\\n"]
[103.129,"o","\\u001b[2m  \u2502 QA \xB7 Finding .verify/*\\u001b[22m\\r\\n"]
[104.449,"o","\\u001b[2m  \u2502 QA \xB7 Reading forecast.html\\u001b[22m\\r\\n"]
[105.769,"o","\\u001b[2m  \u2502 QA \xB7 Reading .verify/load.js\\u001b[22m\\r\\n"]
[106.978,"o","\\u001b[2m  \u2502 QA \xB7 Reading .verify/pipeline.js\\u001b[22m\\r\\n"]
[108.095,"o","\\u001b[2m  \u2502 QA \xB7 Reading .verify/unit.js\\u001b[22m\\r\\n"]
[109.415,"o","\\u001b[2m  \u2502 QA \xB7 Searching for REASON_|function buildTrainingRo\u2026\\u001b[22m\\r\\n"]
[110.735,"o","\\u001b[2m  \u2502 QA \xB7 Running node .verify/unit.js\\u001b[22m\\r\\n"]
[111.024,"o","\\u001b[2m  \u2502 QA \xB7 Running node .verify/pipeline.js\\u001b[22m\\r\\n"]
[112.344,"o","\\u001b[2m  \u2502 QA \xB7 Searching for identical|CAPTURE|extraPatch|rep\u2026\\u001b[22m\\r\\n"]
[113.664,"o","\\u001b[2m  \u2502 QA \xB7 Reading .verify/pipeline.js\\u001b[22m\\r\\n"]
[114.984,"o","\\u001b[2m  \u2502 QA \xB7 Writing .verify/mine.js\\u001b[22m\\r\\n"]
[116.304,"o","\\u001b[2m  \u2502 QA \xB7 Running node -e \\"const fs=require('fs');let s=\u2026\\u001b[22m\\r\\n"]
[117.754,"o","\\u001b[32m  \u2713 Agent: QA\\u001b[39m\\r\\n"]
[120.203,"o","\\u001b[36m\u25B8 Edit openspec/changes/forecast-reliability/tasks.md\\u001b[39m\\r\\n"]
[121.476,"o","\\u001b[1A\\u001b[2K\\u001b[36m\u25B8 Edit openspec/changes/forecast-reliability/tasks\u2026 \xD72\\u001b[39m\\r\\n"]
[122.833,"o","\\u001b[1A\\u001b[2K\\u001b[36m\u25B8 Edit openspec/changes/forecast-reliability/tasks\u2026 \xD73\\u001b[39m\\r\\n"]
[124.153,"o","\\u001b[1A\\u001b[2K\\u001b[36m\u25B8 Edit openspec/changes/forecast-reliability/tasks\u2026 \xD74\\u001b[39m\\r\\n"]
[125.533,"o","\\u001b[1A\\u001b[2K\\u001b[36m\u25B8 Edit openspec/changes/forecast-reliability/tasks\u2026 \xD75\\u001b[39m\\r\\n"]
[126.811,"o","\\u001b[1A\\u001b[2K\\u001b[36m\u25B8 Edit openspec/changes/forecast-reliability/tasks\u2026 \xD76\\u001b[39m\\r\\n"]
[127.806,"o","\\u001b[36m\u25B8 $ git add forecast.html openspec\\u001b[39m\\r\\n"]
[129.186,"o","\\u001b[36m\u25B8 $ git commit -m \\"Forecast reliability: per-region WA\u2026\\u001b[39m\\r\\n"]
[130.536,"o","Fiabilit\xE9 des pr\xE9visions construite par l'agent mod\xE8le\\r\\n"]
[131.236,"o","(backtest WAPE, bande), l'agent graphique, l'agent\\r\\n"]
[131.936,"o","tableau et le QA. Un seul commit sur\\r\\n"]
[132.636,"o","feat/forecast-reliability, sans push.\\r\\n"]
[133.336,"o","\\r\\n"]
[134.036,"o","\\u001b[1mV\xE9rifi\xE9\\u001b[22m (Node sur le vrai script, avec un navigateur\\r\\n"]
[134.736,"o","simul\xE9)\\r\\n"]
[135.436,"o","\u2022 Les 41 tests unitaires passent : holdout de 14\\r\\n"]
[136.136,"o","  jours, WAPE avec jours sans vente \xE0 0, minimum de 21\\r\\n"]
[136.836,"o","  jours, seuil de 30 % sur la valeur brute, trois\\r\\n"]
[137.536,"o","  causes, bande 130/170.\\r\\n"]
[138.236,"o","\u2022 La pr\xE9vision est identique dans un m\xEAme run avec le\\r\\n"]
[138.936,"o","  backtest, sans lui et avec un backtest qui l\xE8ve une\\r\\n"]
[139.636,"o","  exception. Le QA a d\xFB corriger deux assertions de\\r\\n"]
[140.336,"o","  .verify/pipeline.js pour le d\xE9montrer.\\r\\n"]
[141.036,"o","\u2022 Par lecture du code : libell\xE9 \xAB Not reliable \xBB\\r\\n"]
[141.736,"o","  unique avec la cause en tooltip, r\xE9gions signal\xE9es\\r\\n"]
[142.436,"o","  gris\xE9es avec leur pr\xE9vision, bande limit\xE9e aux\\r\\n"]
[143.136,"o","  r\xE9gions v\xE9rifi\xE9es, \xAB typical error range \xBB partout.\\r\\n"]
[143.836,"o","\\r\\n"]
[144.536,"o","\\u001b[1mNon v\xE9rifi\xE9\\u001b[22m\\r\\n"]
[145.236,"o","\u2022 Rendu Chart.js (remplissage de la bande, tooltip,\\r\\n"]
[145.936,"o","  pas de doublon au second d\xE9p\xF4t), contraste des\\r\\n"]
[146.636,"o","  lignes gris\xE9es, fixture sample-sales.xlsx et APIs\\r\\n"]
[147.336,"o","  r\xE9elles : pas de navigateur. Les t\xE2ches 2.5, 3.x,\\r\\n"]
[148.036,"o","  4.2, 4.3 et 5.1 restent donc non coch\xE9es.\\r\\n"]
[148.736,"o","\u2022 openspec validate --strict (5.2) : non ex\xE9cut\xE9.\\r\\n"]
[149.436,"o","\\r\\n"]
[150.136,"o","\\u001b[1m\xC9carts restants\\u001b[22m\\r\\n"]
[150.836,"o","\u2022 Les tooltips disent \xAB past weeks \xBB alors que la\\r\\n"]
[151.536,"o","  fen\xEAtre est de 14 jours.\\r\\n"]
[152.236,"o","\u2022 La l\xE9gende dit \xAB no region could be verified \xBB quand\\r\\n"]
[152.936,"o","  le backtest a lev\xE9 une exception.\\r\\n"]
[153.636,"o","\u2022 Les specs et tasks.md parlent encore de MAPE.\\r\\n"]
[154.336,"o","\u2022 Un commentaire p\xE9rim\xE9 reste dans forecast.html.\\r\\n"]
[155.036,"o","\\r\\n"]
[155.736,"o","Une revue humaine reste n\xE9cessaire avant livraison.\\r\\n"]
[155.736,"o","\\r\\n"]
[156.336,"o","\\u001b[2m\u2713 6 min 49 s \xB7 18 steps\\u001b[22m\\r\\n"]
[162.336,"o",""]
`;var Sv={gate:{en:Bm,fr:Tm},build:{en:Rm,fr:Dm}};addEventListener("unhandledrejection",n=>{n.reason instanceof WebAssembly.CompileError&&n.preventDefault()});var wv=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,10,4,1,2,0,11]);async function Lm(){if(!await WebAssembly.instantiate(wv).then(()=>!0,()=>!1))return;let n=document.documentElement.lang==="fr"?"fr":"en";document.querySelectorAll("figure.demo-cast[data-cast]").forEach(e=>{let t=Sv[e.dataset.cast]?.[n],i=e.closest(".card");if(!t||!i)return;let r=document.createElement("div");r.className="demo-player",e.prepend(r);let s=wm({data:t},r,{fit:"width",controls:!1,poster:"npt:0:3",theme:"dusk",speed:1.3});e.classList.add("has-player"),r.querySelectorAll("[tabindex]").forEach(l=>l.setAttribute("tabindex","-1"));let o=!1,a=()=>{let l=e.classList.contains("is-now")&&i.classList.contains("is-on")&&!document.documentElement.classList.contains("no-js");l!==o&&(o=l,l?s.seek(0).then(()=>s.play()):s.pause())};new MutationObserver(a).observe(i,{attributes:!0,attributeFilter:["class"],subtree:!0}),a()})}Up(fh,wg);Lm();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
