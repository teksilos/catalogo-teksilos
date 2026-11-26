(()=>{var Mm=Object.defineProperty;var Sm=(n,t)=>{for(var e in t)Mm(n,e,{get:t[e],enumerable:!0})};var ns={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},is={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},yd=0,oh=1,Md=2;var To=1,Sd=2,gr=3,ss=0,hn=1,An=2,Ts=0,_r=1,ah=2,ch=3,lh=4,bd=5;var Rs=100,wd=101,Ed=102,Ad=103,Td=104,Rd=200,Cd=201,Pd=202,Id=203,hh=204,uh=205,Ld=206,Dd=207,Nd=208,Ud=209,Fd=210,Od=211,Bd=212,zd=213,Gd=214,Ra=0,Ca=1,Pa=2,nr=3,Ia=4,La=5,Da=6,Na=7,cc=0,kd=1,Vd=2,yi=0,dh=1,fh=2,ph=3,Ro=4,mh=5,gh=6,_h=7;var xh=300,Cs=301,xr=302,lc=303,hc=304,Ua=1e3,gi=1001,Fa=1002,an=1003,Hd=1004;var Co=1005;var Sn=1006,uc=1007;var Oi=1008;var Un=1009,vh=1010,yh=1011,vr=1012,dc=1013,ci=1014,jn=1015,li=1016,fc=1017,pc=1018,Ps=1020,Mh=35902,Sh=35899,bh=1021,wh=1022,hi=1023,Li=1026,Bi=1027,mc=1028,gc=1029,rs=1030,_c=1031;var xc=1033,Po=33776,Io=33777,Lo=33778,Do=33779,vc=35840,yc=35841,Mc=35842,Sc=35843,bc=36196,wc=37492,Ec=37496,Ac=37488,Tc=37489,No=37490,Rc=37491,Cc=37808,Pc=37809,Ic=37810,Lc=37811,Dc=37812,Nc=37813,Uc=37814,Fc=37815,Oc=37816,Bc=37817,zc=37818,Gc=37819,kc=37820,Vc=37821,Hc=36492,Wc=36494,Xc=36495,qc=36283,Yc=36284,Uo=36285,Zc=36286;var Kr=2300,Oa=2301,Aa=2302,Zl=2303,Jl=2400,Kl=2401,$l=2402;var Wd=3200;var Fo=0,Xd=1,zi="",gn="srgb",$r="srgb-linear",jr="linear",we="srgb";var Ta=7680;var qd=519,Yd=512,Zd=513,Jd=514,Eh=515,Kd=516,$d=517,Ah=518,Th=519,jd=35044;var Rh="300 es",Jn=2e3,ir=2001;function bm(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function wm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Qr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Qd(){let n=Qr("canvas");return n.style.display="block",n}var Gu={},sr=null;function Ch(...n){let t="THREE."+n.shift();sr?sr("log",t,...n):console.log(t,...n)}function tf(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Zt(...n){n=tf(n);let t="THREE."+n.shift();if(sr)sr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Kt(...n){n=tf(n);let t="THREE."+n.shift();if(sr)sr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Ms(...n){let t=n.join(" ");t in Gu||(Gu[t]=!0,Zt(...n))}function ef(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var nf={[Ra]:Ra,[Pa]:Da,[Ia]:Ia,[nr]:La,[Ca]:Ca,[Da]:Pa,[Na]:Na,[La]:nr},oi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ku=1234567,qr=Math.PI/180,rr=180/Math.PI;function Is(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]+"-"+pn[t&255]+pn[t>>8&255]+"-"+pn[t>>16&15|64]+pn[t>>24&255]+"-"+pn[e&63|128]+pn[e>>8&255]+"-"+pn[e>>16&255]+pn[e>>24&255]+pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]).toLowerCase()}function re(n,t,e){return Math.max(t,Math.min(e,n))}function Ph(n,t){return(n%t+t)%t}function Em(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Am(n,t,e){return n!==t?(e-n)/(t-n):0}function Yr(n,t,e){return(1-e)*n+e*t}function Tm(n,t,e,i){return Yr(n,t,1-Math.exp(-e*i))}function Rm(n,t=1){return t-Math.abs(Ph(n,t*2)-t)}function Cm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Pm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Im(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Lm(n,t){return n+Math.random()*(t-n)}function Dm(n){return n*(.5-Math.random())}function Nm(n){n!==void 0&&(ku=n);let t=ku+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Um(n){return n*qr}function Fm(n){return n*rr}function Om(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Bm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Ih(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function zm(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),h=o((t+i)/2),d=r((t-i)/2),f=o((t-i)/2),u=r((i-t)/2),p=o((i-t)/2);switch(s){case"XYX":n.set(a*h,c*d,c*f,a*l);break;case"YZY":n.set(c*f,a*h,c*d,a*l);break;case"ZXZ":n.set(c*d,c*f,a*h,a*l);break;case"XZX":n.set(a*h,c*p,c*u,a*l);break;case"YXY":n.set(c*u,a*h,c*p,a*l);break;case"ZYZ":n.set(c*p,c*u,a*h,a*l);break;default:Zt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Lh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function sf(n,t){if(t.constructor===Float32Array)return n;let e=Lh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function rf(n,t){if(t.constructor===Float32Array)return n;let e=Lh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Jc={DEG2RAD:qr,RAD2DEG:rr,generateUUID:Is,clamp:re,euclideanModulo:Ph,mapLinear:Em,inverseLerp:Am,lerp:Yr,damp:Tm,pingpong:Rm,smoothstep:Cm,smootherstep:Pm,randInt:Im,randFloat:Lm,randFloatSpread:Dm,seededRandom:Nm,degToRad:Um,radToDeg:Fm,isPowerOfTwo:Om,ceilPowerOfTwo:Bm,floorPowerOfTwo:Ih,setQuaternionFromProperEuler:zm,normalize:rf,denormalize:sf},Bh=class Bh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Bh.prototype.isVector2=!0;var lt=Bh,cn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],d=i[s+3],f=r[o+0],u=r[o+1],p=r[o+2],_=r[o+3];if(d!==_||c!==f||l!==u||h!==p){let m=c*f+l*u+h*p+d*_;m<0&&(f=-f,u=-u,p=-p,_=-_,m=-m);let g=1-a;if(m<.9995){let v=Math.acos(m),M=Math.sin(v);g=Math.sin(g*v)/M,a=Math.sin(a*v)/M,c=c*g+f*a,l=l*g+u*a,h=h*g+p*a,d=d*g+_*a}else{c=c*g+f*a,l=l*g+u*a,h=h*g+p*a,d=d*g+_*a;let v=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=v,l*=v,h*=v,d*=v}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],d=r[o],f=r[o+1],u=r[o+2],p=r[o+3];return t[e]=a*p+h*d+c*u-l*f,t[e+1]=c*p+h*f+l*d-a*u,t[e+2]=l*p+h*u+a*f-c*d,t[e+3]=h*p-a*d-c*f-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),d=a(r/2),f=c(i/2),u=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=f*h*d+l*u*p,this._y=l*u*d-f*h*p,this._z=l*h*p+f*u*d,this._w=l*h*d-f*u*p;break;case"YXZ":this._x=f*h*d+l*u*p,this._y=l*u*d-f*h*p,this._z=l*h*p-f*u*d,this._w=l*h*d+f*u*p;break;case"ZXY":this._x=f*h*d-l*u*p,this._y=l*u*d+f*h*p,this._z=l*h*p+f*u*d,this._w=l*h*d-f*u*p;break;case"ZYX":this._x=f*h*d-l*u*p,this._y=l*u*d+f*h*p,this._z=l*h*p-f*u*d,this._w=l*h*d+f*u*p;break;case"YZX":this._x=f*h*d+l*u*p,this._y=l*u*d+f*h*p,this._z=l*h*p-f*u*d,this._w=l*h*d-f*u*p;break;case"XZY":this._x=f*h*d-l*u*p,this._y=l*u*d-f*h*p,this._z=l*h*p+f*u*d,this._w=l*h*d+f*u*p;break;default:Zt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],f=i+a+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(o-s)*u}else if(i>a&&i>d){let u=2*Math.sqrt(1+i-a-d);this._w=(h-c)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+l)/u}else if(a>d){let u=2*Math.sqrt(1+a-i-d);this._w=(r-l)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(c+h)/u}else{let u=2*Math.sqrt(1+d-i-a);this._w=(o-s)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},zh=class zh{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Vu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Vu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),d=2*(r*i-o*e);return this.x=e+c*l+o*d-a*h,this.y=i+c*h+a*l-r*d,this.z=s+c*d+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return El.copy(this).projectOnVector(t),this.sub(El)}reflect(t){return this.sub(El.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};zh.prototype.isVector3=!0;var D=zh,El=new D,Vu=new cn,Gh=class Gh{constructor(t,e,i,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],d=i[7],f=i[2],u=i[5],p=i[8],_=s[0],m=s[3],g=s[6],v=s[1],M=s[4],y=s[7],S=s[2],w=s[5],x=s[8];return r[0]=o*_+a*v+c*S,r[3]=o*m+a*M+c*w,r[6]=o*g+a*y+c*x,r[1]=l*_+h*v+d*S,r[4]=l*m+h*M+d*w,r[7]=l*g+h*y+d*x,r[2]=f*_+u*v+p*S,r[5]=f*m+u*M+p*w,r[8]=f*g+u*y+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*o-a*l,f=a*c-h*r,u=l*r-o*c,p=e*d+i*f+s*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=d*_,t[1]=(s*l-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=f*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=u*_,t[7]=(i*c-l*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return Ms("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Al.makeScale(t,e)),this}rotate(t){return Ms("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Al.makeRotation(-t)),this}translate(t,e){return Ms("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Al.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Gh.prototype.isMatrix3=!0;var Qt=Gh,Al=new Qt,Hu=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wu=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gm(){let n={enabled:!0,workingColorSpace:$r,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===we&&(s.r=Ii(s.r),s.g=Ii(s.g),s.b=Ii(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===we&&(s.r=er(s.r),s.g=er(s.g),s.b=er(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zi?jr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[$r]:{primaries:t,whitePoint:i,transfer:jr,toXYZ:Hu,fromXYZ:Wu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:gn},outputColorSpaceConfig:{drawingBufferColorSpace:gn}},[gn]:{primaries:t,whitePoint:i,transfer:we,toXYZ:Hu,fromXYZ:Wu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:gn}}}),n}var _e=Gm();function Ii(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function er(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ks,Ba=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ks===void 0&&(ks=Qr("canvas")),ks.width=t.width,ks.height=t.height;let s=ks.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ks}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Qr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ii(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ii(e[i]/255)*255):e[i]=Ii(e[i]);return{data:e,width:t.width,height:t.height}}else return Zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},km=0,or=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:km++}),this.uuid=Is(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Tl(s[o].image)):r.push(Tl(s[o]))}else r=Tl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Tl(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?Ba.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Zt("Texture: Unable to serialize Texture."),{})}var Vm=0,Rl=new D,bn=class n extends oi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=gi,s=gi,r=Sn,o=Oi,a=hi,c=Un,l=n.DEFAULT_ANISOTROPY,h=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=Is(),this.name="",this.source=new or(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Rl).x}get height(){return this.source.getSize(Rl).y}get depth(){return this.source.getSize(Rl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==xh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ua:t.x=t.x-Math.floor(t.x);break;case gi:t.x=t.x<0?0:1;break;case Fa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ua:t.y=t.y-Math.floor(t.y);break;case gi:t.y=t.y<0?0:1;break;case Fa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=xh;bn.DEFAULT_ANISOTROPY=1;var kh=class kh{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],d=c[8],f=c[1],u=c[5],p=c[9],_=c[2],m=c[6],g=c[10];if(Math.abs(h-f)<.01&&Math.abs(d-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+_)<.1&&Math.abs(p+m)<.1&&Math.abs(l+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,y=(u+1)/2,S=(g+1)/2,w=(h+f)/4,x=(d+_)/4,b=(p+m)/4;return M>y&&M>S?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=w/i,r=x/i):y>S?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=w/s,r=b/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=x/r,s=b/r),this.set(i,s,r,e),this}let v=Math.sqrt((m-p)*(m-p)+(d-_)*(d-_)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(d-_)/v,this.z=(f-h)/v,this.w=Math.acos((l+u+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this.w=re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this.w=re(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};kh.prototype.isVector4=!0;var Oe=kh,za=class extends oi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Oe(0,0,t,e),this.scissorTest=!1,this.viewport=new Oe(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new bn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Sn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new or(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vn=class extends za{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},to=class extends bn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ga=class extends bn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ac=class ac{constructor(t,e,i,s,r,o,a,c,l,h,d,f,u,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,d,f,u,p,_,m)}set(t,e,i,s,r,o,a,c,l,h,d,f,u,p,_,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=h,g[10]=d,g[14]=f,g[3]=u,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ac().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Vs.setFromMatrixColumn(t,0).length(),r=1/Vs.setFromMatrixColumn(t,1).length(),o=1/Vs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=o*h,u=o*d,p=a*h,_=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=u+p*l,e[5]=f-_*l,e[9]=-a*c,e[2]=_-f*l,e[6]=p+u*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,u=c*d,p=l*h,_=l*d;e[0]=f+_*a,e[4]=p*a-u,e[8]=o*l,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=u*a-p,e[6]=_+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,u=c*d,p=l*h,_=l*d;e[0]=f-_*a,e[4]=-o*d,e[8]=p+u*a,e[1]=u+p*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,u=o*d,p=a*h,_=a*d;e[0]=c*h,e[4]=p*l-u,e[8]=f*l+_,e[1]=c*d,e[5]=_*l+f,e[9]=u*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,u=o*l,p=a*c,_=a*l;e[0]=c*h,e[4]=_-f*d,e[8]=p*d+u,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=u*d+p,e[10]=f-_*d}else if(t.order==="XZY"){let f=o*c,u=o*l,p=a*c,_=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=f*d+_,e[5]=o*h,e[9]=u*d-p,e[2]=p*d-u,e[6]=a*h,e[10]=_*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Hm,t,Wm)}lookAt(t,e,i){let s=this.elements;return zn.subVectors(t,e),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),qi.crossVectors(i,zn),qi.lengthSq()===0&&(Math.abs(i.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),qi.crossVectors(i,zn)),qi.normalize(),ia.crossVectors(zn,qi),s[0]=qi.x,s[4]=ia.x,s[8]=zn.x,s[1]=qi.y,s[5]=ia.y,s[9]=zn.y,s[2]=qi.z,s[6]=ia.z,s[10]=zn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],d=i[5],f=i[9],u=i[13],p=i[2],_=i[6],m=i[10],g=i[14],v=i[3],M=i[7],y=i[11],S=i[15],w=s[0],x=s[4],b=s[8],R=s[12],E=s[1],T=s[5],N=s[9],F=s[13],P=s[2],O=s[6],U=s[10],B=s[14],Y=s[3],z=s[7],W=s[11],k=s[15];return r[0]=o*w+a*E+c*P+l*Y,r[4]=o*x+a*T+c*O+l*z,r[8]=o*b+a*N+c*U+l*W,r[12]=o*R+a*F+c*B+l*k,r[1]=h*w+d*E+f*P+u*Y,r[5]=h*x+d*T+f*O+u*z,r[9]=h*b+d*N+f*U+u*W,r[13]=h*R+d*F+f*B+u*k,r[2]=p*w+_*E+m*P+g*Y,r[6]=p*x+_*T+m*O+g*z,r[10]=p*b+_*N+m*U+g*W,r[14]=p*R+_*F+m*B+g*k,r[3]=v*w+M*E+y*P+S*Y,r[7]=v*x+M*T+y*O+S*z,r[11]=v*b+M*N+y*U+S*W,r[15]=v*R+M*F+y*B+S*k,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],f=t[10],u=t[14],p=t[3],_=t[7],m=t[11],g=t[15],v=c*u-l*f,M=a*u-l*d,y=a*f-c*d,S=o*u-l*h,w=o*f-c*h,x=o*d-a*h;return e*(_*v-m*M+g*y)-i*(p*v-m*S+g*w)+s*(p*M-_*S+g*x)-r*(p*y-_*w+m*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-i*(r*h-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],f=t[10],u=t[11],p=t[12],_=t[13],m=t[14],g=t[15],v=e*a-i*o,M=e*c-s*o,y=e*l-r*o,S=i*c-s*a,w=i*l-r*a,x=s*l-r*c,b=h*_-d*p,R=h*m-f*p,E=h*g-u*p,T=d*m-f*_,N=d*g-u*_,F=f*g-u*m,P=v*F-M*N+y*T+S*E-w*R+x*b;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/P;return t[0]=(a*F-c*N+l*T)*O,t[1]=(s*N-i*F-r*T)*O,t[2]=(_*x-m*w+g*S)*O,t[3]=(f*w-d*x-u*S)*O,t[4]=(c*E-o*F-l*R)*O,t[5]=(e*F-s*E+r*R)*O,t[6]=(m*y-p*x-g*M)*O,t[7]=(h*x-f*y+u*M)*O,t[8]=(o*N-a*E+l*b)*O,t[9]=(i*E-e*N-r*b)*O,t[10]=(p*w-_*y+g*v)*O,t[11]=(d*y-h*w-u*v)*O,t[12]=(a*R-o*T-c*b)*O,t[13]=(e*T-i*R+s*b)*O,t[14]=(_*M-p*S-m*v)*O,t[15]=(h*S-d*M+f*v)*O,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,d=a+a,f=r*l,u=r*h,p=r*d,_=o*h,m=o*d,g=a*d,v=c*l,M=c*h,y=c*d,S=i.x,w=i.y,x=i.z;return s[0]=(1-(_+g))*S,s[1]=(u+y)*S,s[2]=(p-M)*S,s[3]=0,s[4]=(u-y)*w,s[5]=(1-(f+g))*w,s[6]=(m+v)*w,s[7]=0,s[8]=(p+M)*x,s[9]=(m-v)*x,s[10]=(1-(f+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Vs.set(s[0],s[1],s[2]).length(),a=Vs.set(s[4],s[5],s[6]).length(),c=Vs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ii.copy(this);let l=1/o,h=1/a,d=1/c;return ii.elements[0]*=l,ii.elements[1]*=l,ii.elements[2]*=l,ii.elements[4]*=h,ii.elements[5]*=h,ii.elements[6]*=h,ii.elements[8]*=d,ii.elements[9]*=d,ii.elements[10]*=d,e.setFromRotationMatrix(ii),i.x=o,i.y=a,i.z=c,this}makePerspective(t,e,i,s,r,o,a=Jn,c=!1){let l=this.elements,h=2*r/(e-t),d=2*r/(i-s),f=(e+t)/(e-t),u=(i+s)/(i-s),p,_;if(c)p=r/(o-r),_=o*r/(o-r);else if(a===Jn)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===ir)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=d,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Jn,c=!1){let l=this.elements,h=2/(e-t),d=2/(i-s),f=-(e+t)/(e-t),u=-(i+s)/(i-s),p,_;if(c)p=1/(o-r),_=o/(o-r);else if(a===Jn)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===ir)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=d,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};ac.prototype.isMatrix4=!0;var ve=ac,Vs=new D,ii=new ve,Hm=new D(0,0,0),Wm=new D(1,1,1),qi=new D,ia=new D,zn=new D,Xu=new ve,qu=new cn,_i=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],d=s[2],f=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(re(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-re(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(re(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Xu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return qu.setFromEuler(this),this.setFromQuaternion(qu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_i.DEFAULT_ORDER="XYZ";var ar=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Xm=0,Yu=new D,Hs=new cn,Ai=new ve,sa=new D,zr=new D,qm=new D,Ym=new cn,Zu=new D(1,0,0),Ju=new D(0,1,0),Ku=new D(0,0,1),$u={type:"added"},Zm={type:"removed"},Ws={type:"childadded",child:null},Cl={type:"childremoved",child:null},$e=class n extends oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=Is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new D,e=new _i,i=new cn,s=new D(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ve},normalMatrix:{value:new Qt}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ar,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Hs.setFromAxisAngle(t,e),this.quaternion.multiply(Hs),this}rotateOnWorldAxis(t,e){return Hs.setFromAxisAngle(t,e),this.quaternion.premultiply(Hs),this}rotateX(t){return this.rotateOnAxis(Zu,t)}rotateY(t){return this.rotateOnAxis(Ju,t)}rotateZ(t){return this.rotateOnAxis(Ku,t)}translateOnAxis(t,e){return Yu.copy(t).applyQuaternion(this.quaternion),this.position.add(Yu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Zu,t)}translateY(t){return this.translateOnAxis(Ju,t)}translateZ(t){return this.translateOnAxis(Ku,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ai.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?sa.copy(t):sa.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ai.lookAt(zr,sa,this.up):Ai.lookAt(sa,zr,this.up),this.quaternion.setFromRotationMatrix(Ai),s&&(Ai.extractRotation(s.matrixWorld),Hs.setFromRotationMatrix(Ai),this.quaternion.premultiply(Hs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($u),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null):Kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Zm),Cl.child=t,this.dispatchEvent(Cl),Cl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ai.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ai.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ai),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($u),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,t,qm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,Ym,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),d=o(t.shapes),f=o(t.skeletons),u=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),u.length>0&&(i.animations=u),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};$e.DEFAULT_UP=new D(0,1,0);$e.DEFAULT_MATRIX_AUTO_UPDATE=!0;$e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var X=class extends $e{constructor(){super(),this.isGroup=!0,this.type="Group"}},Jm={type:"move"},cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new X,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new X,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new X,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,i),g=this._getHandJoint(l,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,p=.005;l.inputState.pinching&&f>u+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=u-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Jm)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new X;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},of={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},ra={h:0,s:0,l:0};function Pl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var te=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=gn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,_e.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=_e.workingColorSpace){return this.r=t,this.g=e,this.b=i,_e.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=_e.workingColorSpace){if(t=Ph(t,1),e=re(e,0,1),i=re(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Pl(o,r,t+1/3),this.g=Pl(o,r,t),this.b=Pl(o,r,t-1/3)}return _e.colorSpaceToWorking(this,s),this}setStyle(t,e=gn){function i(r){r!==void 0&&parseFloat(r)<1&&Zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=gn){let i=of[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ii(t.r),this.g=Ii(t.g),this.b=Ii(t.b),this}copyLinearToSRGB(t){return this.r=er(t.r),this.g=er(t.g),this.b=er(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=gn){return _e.workingToColorSpace(mn.copy(this),t),Math.round(re(mn.r*255,0,255))*65536+Math.round(re(mn.g*255,0,255))*256+Math.round(re(mn.b*255,0,255))}getHexString(t=gn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=_e.workingColorSpace){_e.workingToColorSpace(mn.copy(this),e);let i=mn.r,s=mn.g,r=mn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=_e.workingColorSpace){return _e.workingToColorSpace(mn.copy(this),e),t.r=mn.r,t.g=mn.g,t.b=mn.b,t}getStyle(t=gn){_e.workingToColorSpace(mn.copy(this),t);let e=mn.r,i=mn.g,s=mn.b;return t!==gn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Yi),this.setHSL(Yi.h+t,Yi.s+e,Yi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Yi),t.getHSL(ra);let i=Yr(Yi.h,ra.h,e),s=Yr(Yi.s,ra.s,e),r=Yr(Yi.l,ra.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new te;te.NAMES=of;var Ss=class extends $e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _i,this.environmentIntensity=1,this.environmentRotation=new _i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},si=new D,Ti=new D,Il=new D,Ri=new D,Xs=new D,qs=new D,ju=new D,Ll=new D,Dl=new D,Nl=new D,Ul=new Oe,Fl=new Oe,Ol=new Oe,$i=class n{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),si.subVectors(t,e),s.cross(si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){si.subVectors(s,e),Ti.subVectors(i,e),Il.subVectors(t,e);let o=si.dot(si),a=si.dot(Ti),c=si.dot(Il),l=Ti.dot(Ti),h=Ti.dot(Il),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,u=(l*c-a*h)*f,p=(o*h-a*c)*f;return r.set(1-u-p,p,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,Ri)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ri.x),c.addScaledVector(o,Ri.y),c.addScaledVector(a,Ri.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return Ul.setScalar(0),Fl.setScalar(0),Ol.setScalar(0),Ul.fromBufferAttribute(t,e),Fl.fromBufferAttribute(t,i),Ol.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ul,r.x),o.addScaledVector(Fl,r.y),o.addScaledVector(Ol,r.z),o}static isFrontFacing(t,e,i,s){return si.subVectors(i,e),Ti.subVectors(t,e),si.cross(Ti).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return si.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),si.cross(Ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Xs.subVectors(s,i),qs.subVectors(r,i),Ll.subVectors(t,i);let c=Xs.dot(Ll),l=qs.dot(Ll);if(c<=0&&l<=0)return e.copy(i);Dl.subVectors(t,s);let h=Xs.dot(Dl),d=qs.dot(Dl);if(h>=0&&d<=h)return e.copy(s);let f=c*d-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(i).addScaledVector(Xs,o);Nl.subVectors(t,r);let u=Xs.dot(Nl),p=qs.dot(Nl);if(p>=0&&u<=p)return e.copy(r);let _=u*l-c*p;if(_<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(i).addScaledVector(qs,a);let m=h*p-u*d;if(m<=0&&d-h>=0&&u-p>=0)return ju.subVectors(r,s),a=(d-h)/(d-h+(u-p)),e.copy(s).addScaledVector(ju,a);let g=1/(m+_+f);return o=_*g,a=f*g,e.copy(i).addScaledVector(Xs,o).addScaledVector(qs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Kn=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ri.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ri.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ri.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ri):ri.fromBufferAttribute(r,o),ri.applyMatrix4(t.matrixWorld),this.expandByPoint(ri);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),oa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),oa.copy(i.boundingBox)),oa.applyMatrix4(t.matrixWorld),this.union(oa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ri),ri.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Gr),aa.subVectors(this.max,Gr),Ys.subVectors(t.a,Gr),Zs.subVectors(t.b,Gr),Js.subVectors(t.c,Gr),Zi.subVectors(Zs,Ys),Ji.subVectors(Js,Zs),_s.subVectors(Ys,Js);let e=[0,-Zi.z,Zi.y,0,-Ji.z,Ji.y,0,-_s.z,_s.y,Zi.z,0,-Zi.x,Ji.z,0,-Ji.x,_s.z,0,-_s.x,-Zi.y,Zi.x,0,-Ji.y,Ji.x,0,-_s.y,_s.x,0];return!Bl(e,Ys,Zs,Js,aa)||(e=[1,0,0,0,1,0,0,0,1],!Bl(e,Ys,Zs,Js,aa))?!1:(ca.crossVectors(Zi,Ji),e=[ca.x,ca.y,ca.z],Bl(e,Ys,Zs,Js,aa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ri).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ri).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ci=[new D,new D,new D,new D,new D,new D,new D,new D],ri=new D,oa=new Kn,Ys=new D,Zs=new D,Js=new D,Zi=new D,Ji=new D,_s=new D,Gr=new D,aa=new D,ca=new D,xs=new D;function Bl(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){xs.fromArray(n,r);let a=s.x*Math.abs(xs.x)+s.y*Math.abs(xs.y)+s.z*Math.abs(xs.z),c=t.dot(xs),l=e.dot(xs),h=i.dot(xs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Ke=new D,la=new lt,Km=0,Ln=class extends oi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Km++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=jd,this.updateRanges=[],this.gpuType=jn,this.version=0,this._normalizationScale=t!==void 0?Lh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)la.fromBufferAttribute(this,e),la.applyMatrix3(t),this.setXY(e,la.x,la.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix3(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):sf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):rf(t,this.array)}};var eo=class extends Ln{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var no=class extends Ln{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Xt=class extends Ln{constructor(t,e,i){super(new Float32Array(t),e,i)}},$m=new Kn,kr=new D,zl=new D,xi=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):$m.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;kr.subVectors(t,this.center);let e=kr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(kr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(zl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(kr.copy(t.center).add(zl)),this.expandByPoint(kr.copy(t.center).sub(zl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},jm=0,Zn=new ve,Gl=new $e,Ks=new D,Gn=new Kn,Vr=new Kn,on=new D,xe=class n extends oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=Is(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(bm(t)?no:eo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Qt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Zn.makeRotationFromQuaternion(t),this.applyMatrix4(Zn),this}rotateX(t){return Zn.makeRotationX(t),this.applyMatrix4(Zn),this}rotateY(t){return Zn.makeRotationY(t),this.applyMatrix4(Zn),this}rotateZ(t){return Zn.makeRotationZ(t),this.applyMatrix4(Zn),this}translate(t,e,i){return Zn.makeTranslation(t,e,i),this.applyMatrix4(Zn),this}scale(t,e,i){return Zn.makeScale(t,e,i),this.applyMatrix4(Zn),this}lookAt(t){return Gl.lookAt(t),Gl.updateMatrix(),this.applyMatrix4(Gl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ks).negate(),this.translate(Ks.x,Ks.y,Ks.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Gn.setFromBufferAttribute(r),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,Gn.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let i=this.boundingSphere.center;if(Gn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Vr.setFromBufferAttribute(a),this.morphTargetsRelative?(on.addVectors(Gn.min,Vr.min),Gn.expandByPoint(on),on.addVectors(Gn.max,Vr.max),Gn.expandByPoint(on)):(Gn.expandByPoint(Vr.min),Gn.expandByPoint(Vr.max))}Gn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)on.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(on));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)on.fromBufferAttribute(a,l),c&&(Ks.fromBufferAttribute(t,l),on.add(Ks)),s=Math.max(s,i.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Ln(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(i.count);for(let R=0;R<i.count;R++)a[R]=new D,c[R]=new D;let h=new D,d=new D,f=new D,u=new lt,p=new lt,_=new lt,m=new D,g=new D;function v(R,E,T){l[R]=l[E]=l[T]=1,h.fromBufferAttribute(i,R),d.fromBufferAttribute(i,E),f.fromBufferAttribute(i,T),u.fromBufferAttribute(r,R),p.fromBufferAttribute(r,E),_.fromBufferAttribute(r,T),d.sub(h),f.sub(h),p.sub(u),_.sub(u);let N=1/(p.x*_.y-_.x*p.y);isFinite(N)&&(m.copy(d).multiplyScalar(_.y).addScaledVector(f,-p.y).multiplyScalar(N),g.copy(f).multiplyScalar(p.x).addScaledVector(d,-_.x).multiplyScalar(N),a[R].add(m),a[E].add(m),a[T].add(m),c[R].add(g),c[E].add(g),c[T].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let R=0,E=M.length;R<E;++R){let T=M[R],N=T.start,F=T.count;for(let P=N,O=N+F;P<O;P+=3)v(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let y=new D,S=new D,w=new D,x=new D;function b(R){w.fromBufferAttribute(s,R),x.copy(w);let E=a[R];y.copy(E),y.sub(w.multiplyScalar(w.dot(E))).normalize(),S.crossVectors(x,E);let N=S.dot(c[R])<0?-1:1;o.setXYZW(R,y.x,y.y,y.z,N)}for(let R=0,E=i.count;R<E;++R)l[R]&&b(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ln(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,u=i.count;f<u;f++)i.setXYZ(f,0,0,0);let s=new D,r=new D,o=new D,a=new D,c=new D,l=new D,h=new D,d=new D;if(t)for(let f=0,u=t.count;f<u;f+=3){let p=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(i,p),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,u=e.count;f<u;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)on.fromBufferAttribute(t,e),on.normalize(),t.setXYZ(e,on.x,on.y,on.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,d=a.normalized,f=new l.constructor(c.length*h),u=0,p=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?u=c[_]*a.data.stride+a.offset:u=c[_]*h;for(let g=0;g<h;g++)f[p++]=l[u++]}return new Ln(f,h,d)}if(this.index===null)return Zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){let f=l[h],u=t(f,i);c.push(u)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,f=l.length;d<f;d++){let u=l[d];h.push(u.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],d=r[l];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var kl=new D,Qm=new D,t0=new Qt,kn=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=kl.subVectors(i,e).cross(Qm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(kl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||t0.getNormalMatrix(t),s=this.coplanarPoint(kl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},e0=0,Di=class extends oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=Is(),this.name="",this.type="Material",this.blending=_r,this.side=ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hh,this.blendDst=uh,this.blendEquation=Rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ta,this.stencilZFail=Ta,this.stencilZPass=Ta,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Zt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new te().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new kn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new lt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new lt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Pi=new D,Vl=new D,ha=new D,ua=new D,bs=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Pi.copy(this.origin).addScaledVector(this.direction,e),Pi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Vl.copy(t).add(e).multiplyScalar(.5),ha.copy(e).sub(t).normalize(),ua.copy(this.origin).sub(Vl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ha),a=ua.dot(this.direction),c=-ua.dot(ha),l=ua.lengthSq(),h=Math.abs(1-o*o),d,f,u,p;if(h>0)if(d=o*c-a,f=o*a-c,p=r*h,d>=0)if(f>=-p)if(f<=p){let _=1/h;d*=_,f*=_,u=d*(d+o*f+2*a)+f*(o*d+f+2*c)+l}else f=r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*c)+l;else f<=-p?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-c),r),u=-d*d+f*(f+2*c)+l):f<=p?(d=0,f=Math.min(Math.max(-r,-c),r),u=f*(f+2*c)+l):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-c),r),u=-d*d+f*(f+2*c)+l);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Vl).addScaledVector(ha,f),u}intersectSphere(t,e){if(t.radius<0)return null;Pi.subVectors(t.center,this.origin);let i=Pi.dot(this.direction),s=Pi.dot(Pi)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-f.z)*d,c=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,c=(t.min.z-f.z)*d),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Pi)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,d=t.x-o.x,f=t.y-o.y,u=t.z-o.z,p=e.x-o.x,_=e.y-o.y,m=e.z-o.z,g=i.x-o.x,v=i.y-o.y,M=i.z-o.z,y=Math.abs(c),S=Math.abs(l),w=Math.abs(h),x,b,R,E,T,N,F,P,O,U,B,Y;if(y>=S&&y>=w?(R=c,N=d,O=p,Y=g,c>=0?(x=l,b=h,E=f,T=u,F=_,P=m,U=v,B=M):(x=h,b=l,E=u,T=f,F=m,P=_,U=M,B=v)):S>=w?(R=l,N=f,O=_,Y=v,l>=0?(x=h,b=c,E=u,T=d,F=m,P=p,U=M,B=g):(x=c,b=h,E=d,T=u,F=p,P=m,U=g,B=M)):(R=h,N=u,O=m,Y=M,h>=0?(x=c,b=l,E=d,T=f,F=p,P=_,U=g,B=v):(x=l,b=c,E=f,T=d,F=_,P=p,U=v,B=g)),R===0)return null;let z=x/R,W=b/R,k=1/R,Q=E-z*N,ct=T-W*N,q=F-z*O,$=P-W*O,ot=U-z*Y,dt=B-W*Y,at=ot*$-dt*q,St=Q*dt-ct*ot,Wt=q*ct-$*Q;if(s){if(at<0||St<0||Wt<0)return null}else if((at<0||St<0||Wt<0)&&(at>0||St>0||Wt>0))return null;let Ct=at+St+Wt;if(Ct===0)return null;let Rt=k*(at*N+St*O+Wt*Y);return(Ct>0?Rt<0:Rt>0)?null:this.at(Rt/Ct,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},lr=class extends Di{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.combine=cc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Qu=new ve,vs=new bs,da=new xi,td=new D,fa=new D,pa=new D,ma=new D,Hl=new D,ga=new D,ed=new D,_a=new D,L=class extends $e{constructor(t=new xe,e=new lr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ga.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],d=r[c];h!==0&&(Hl.fromBufferAttribute(d,t),o?ga.addScaledVector(Hl,h):ga.addScaledVector(Hl.sub(e),h))}e.add(ga)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),da.copy(i.boundingSphere),da.applyMatrix4(r),vs.copy(t.ray).recast(t.near),!(da.containsPoint(vs.origin)===!1&&(vs.intersectSphere(da,td)===null||vs.origin.distanceToSquared(td)>(t.far-t.near)**2))&&(Qu.copy(r).invert(),vs.copy(t.ray).applyMatrix4(Qu),!(i.boundingBox!==null&&vs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,vs)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){let m=f[p],g=o[m.materialIndex],v=Math.max(m.start,u.start),M=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let y=v,S=M;y<S;y+=3){let w=a.getX(y),x=a.getX(y+1),b=a.getX(y+2);s=xa(this,g,t,i,l,h,d,w,x,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,u.start),_=Math.min(a.count,u.start+u.count);for(let m=p,g=_;m<g;m+=3){let v=a.getX(m),M=a.getX(m+1),y=a.getX(m+2);s=xa(this,o,t,i,l,h,d,v,M,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){let m=f[p],g=o[m.materialIndex],v=Math.max(m.start,u.start),M=Math.min(c.count,Math.min(m.start+m.count,u.start+u.count));for(let y=v,S=M;y<S;y+=3){let w=y,x=y+1,b=y+2;s=xa(this,g,t,i,l,h,d,w,x,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,u.start),_=Math.min(c.count,u.start+u.count);for(let m=p,g=_;m<g;m+=3){let v=m,M=m+1,y=m+2;s=xa(this,o,t,i,l,h,d,v,M,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function n0(n,t,e,i,s,r,o,a){let c;if(t.side===hn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===ss,a),c===null)return null;_a.copy(a),_a.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(_a);return l<e.near||l>e.far?null:{distance:l,point:_a.clone(),object:n}}function xa(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,fa),n.getVertexPosition(c,pa),n.getVertexPosition(l,ma);let h=n0(n,t,e,i,fa,pa,ma,ed);if(h){let d=new D;$i.getBarycoord(ed,fa,pa,ma,d),s&&(h.uv=$i.getInterpolatedAttribute(s,a,c,l,d,new lt)),r&&(h.uv1=$i.getInterpolatedAttribute(r,a,c,l,d,new lt)),o&&(h.normal=$i.getInterpolatedAttribute(o,a,c,l,d,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new D,materialIndex:0};$i.getNormal(fa,pa,ma,f.normal),h.face=f,h.barycoord=d}return h}var io=class extends bn{constructor(t=null,e=1,i=1,s,r,o,a,c,l=an,h=an,d,f){super(null,o,a,c,l,h,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hr=class extends Ln{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},$s=new ve,nd=new ve,va=[],id=new Kn,i0=new ve,Hr=new L,Wr=new xi,ai=class extends L{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new hr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,i0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Kn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,$s),id.copy(t.boundingBox).applyMatrix4($s),this.boundingBox.union(id)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new xi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,$s),Wr.copy(t.boundingSphere).applyMatrix4($s),this.boundingSphere.union(Wr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Hr.geometry=this.geometry,Hr.material=this.material,Hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wr.copy(this.boundingSphere),Wr.applyMatrix4(i),t.ray.intersectsSphere(Wr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,$s),nd.multiplyMatrices(i,$s),Hr.matrixWorld=nd,Hr.raycast(t,va);for(let o=0,a=va.length;o<a;o++){let c=va[o];c.instanceId=r,c.object=this,e.push(c)}va.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new hr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new io(new Float32Array(s*this.count),s,this.count,mc,jn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ys=new xi,s0=new lt(.5,.5),ya=new D,ji=class{constructor(t=new kn,e=new kn,i=new kn,s=new kn,r=new kn,o=new kn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Jn,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],d=r[5],f=r[6],u=r[7],p=r[8],_=r[9],m=r[10],g=r[11],v=r[12],M=r[13],y=r[14],S=r[15];if(s[0].setComponents(l-o,u-h,g-p,S-v).normalize(),s[1].setComponents(l+o,u+h,g+p,S+v).normalize(),s[2].setComponents(l+a,u+d,g+_,S+M).normalize(),s[3].setComponents(l-a,u-d,g-_,S-M).normalize(),i)s[4].setComponents(c,f,m,y).normalize(),s[5].setComponents(l-c,u-f,g-m,S-y).normalize();else if(s[4].setComponents(l-c,u-f,g-m,S-y).normalize(),e===Jn)s[5].setComponents(l+c,u+f,g+m,S+y).normalize();else if(e===ir)s[5].setComponents(c,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ys.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ys.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ys)}intersectsSprite(t){ys.center.set(0,0,0);let e=s0.distanceTo(t.center);return ys.radius=.7071067811865476+e,ys.applyMatrix4(t.matrixWorld),this.intersectsSphere(ys)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ya.x=s.normal.x>0?t.max.x:t.min.x,ya.y=s.normal.y>0?t.max.y:t.min.y,ya.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ya)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},sd=new ve,ka=class n{constructor(){this.coordinateSystem=Jn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];sd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ji),i[s].setFromProjectionMatrix(sd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ji),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var so=class extends bn{constructor(t=[],e=Cs,i,s,r,o,a,c,l,h){super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ro=class extends bn{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ni=class extends bn{constructor(t,e,i=ci,s,r,o,a=an,c=an,l,h=Li,d=1){if(h!==Li&&h!==Bi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new or(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},oo=class extends Ni{constructor(t,e=ci,i=Cs,s,r,o=an,a=an,c,l=Li){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ao=class extends bn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ie=class n extends xe{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],d=[],f=0,u=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,s,o,2),p("x","z","y",1,-1,t,i,-e,s,o,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Xt(l,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(d,2));function p(_,m,g,v,M,y,S,w,x,b,R){let E=y/x,T=S/b,N=y/2,F=S/2,P=w/2,O=x+1,U=b+1,B=0,Y=0,z=new D;for(let W=0;W<U;W++){let k=W*T-F;for(let Q=0;Q<O;Q++){let ct=Q*E-N;z[_]=ct*v,z[m]=k*M,z[g]=P,l.push(z.x,z.y,z.z),z[_]=0,z[m]=0,z[g]=w>0?1:-1,h.push(z.x,z.y,z.z),d.push(Q/x),d.push(1-W/b),B+=1}}for(let W=0;W<b;W++)for(let k=0;k<x;k++){let Q=f+k+O*W,ct=f+k+O*(W+1),q=f+(k+1)+O*(W+1),$=f+(k+1)+O*W;c.push(Q,ct,$),c.push(ct,q,$),Y+=6}a.addGroup(u,Y,R),u+=Y,f+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var kt=class n extends xe{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],u=[],p=0,_=[],m=i/2,g=0;v(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Xt(d,3)),this.setAttribute("normal",new Xt(f,3)),this.setAttribute("uv",new Xt(u,2));function v(){let y=new D,S=new D,w=0,x=(e-t)/i;for(let b=0;b<=r;b++){let R=[],E=b/r,T=E*(e-t)+t;for(let N=0;N<=s;N++){let F=N/s,P=F*c+a,O=Math.sin(P),U=Math.cos(P);S.x=T*O,S.y=-E*i+m,S.z=T*U,d.push(S.x,S.y,S.z),y.set(O,x,U).normalize(),f.push(y.x,y.y,y.z),u.push(F,1-E),R.push(p++)}_.push(R)}for(let b=0;b<s;b++)for(let R=0;R<r;R++){let E=_[R][b],T=_[R+1][b],N=_[R+1][b+1],F=_[R][b+1];(t>0||R!==0)&&(h.push(E,T,F),w+=3),(e>0||R!==r-1)&&(h.push(T,N,F),w+=3)}l.addGroup(g,w,0),g+=w}function M(y){let S=p,w=new lt,x=new D,b=0,R=y===!0?t:e,E=y===!0?1:-1;for(let N=1;N<=s;N++)d.push(0,m*E,0),f.push(0,E,0),u.push(.5,.5),p++;let T=p;for(let N=0;N<=s;N++){let P=N/s*c+a,O=Math.cos(P),U=Math.sin(P);x.x=R*U,x.y=m*E,x.z=R*O,d.push(x.x,x.y,x.z),f.push(0,E,0),w.x=O*.5+.5,w.y=U*.5*E+.5,u.push(w.x,w.y),p++}for(let N=0;N<s;N++){let F=S+N,P=T+N;y===!0?h.push(P,P+1,F):h.push(P+1,P,F),b+=3}l.addGroup(g,b,y===!0?1:2),g+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Zt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,u=(o-h)/f;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new lt:new D);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new D,s=[],r=[],o=[],a=new D,c=new ve;for(let u=0;u<=t;u++){let p=u/t;s[u]=this.getTangentAt(p,new D)}r[0]=new D,o[0]=new D;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),d<=l&&(l=d,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(re(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(a,p))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(re(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],u*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ur=class extends wn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new lt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=c-this.aX,u=l-this.aY;c=f*h-u*d+this.aX,l=f*d+u*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Va=class extends ur{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Dh(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,d){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,u=(a-o)/h-(c-o)/(h+d)+(c-a)/d;f*=h,u*=h,s(o,a,f,u)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var rd=new D,od=new D,Wl=new Dh,Xl=new Dh,ql=new Dh,Dn=class extends wn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new D){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(od.subVectors(s[0],s[1]).add(s[0]),l=od);let d=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(rd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=rd),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(d),u),_=Math.pow(d.distanceToSquared(f),u),m=Math.pow(f.distanceToSquared(h),u);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),Wl.initNonuniformCatmullRom(l.x,d.x,f.x,h.x,p,_,m),Xl.initNonuniformCatmullRom(l.y,d.y,f.y,h.y,p,_,m),ql.initNonuniformCatmullRom(l.z,d.z,f.z,h.z,p,_,m)}else this.curveType==="catmullrom"&&(Wl.initCatmullRom(l.x,d.x,f.x,h.x,this.tension),Xl.initCatmullRom(l.y,d.y,f.y,h.y,this.tension),ql.initCatmullRom(l.z,d.z,f.z,h.z,this.tension));return i.set(Wl.calc(c),Xl.calc(c),ql.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ad(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function r0(n,t){let e=1-n;return e*e*t}function o0(n,t){return 2*(1-n)*n*t}function a0(n,t){return n*n*t}function Zr(n,t,e,i){return r0(n,t)+o0(n,e)+a0(n,i)}function c0(n,t){let e=1-n;return e*e*e*t}function l0(n,t){let e=1-n;return 3*e*e*n*t}function h0(n,t){return 3*(1-n)*n*n*t}function u0(n,t){return n*n*n*t}function Jr(n,t,e,i,s){return c0(n,t)+l0(n,e)+h0(n,i)+u0(n,s)}var co=class extends wn{constructor(t=new lt,e=new lt,i=new lt,s=new lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new lt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Jr(t,s.x,r.x,o.x,a.x),Jr(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ha=class extends wn{constructor(t=new D,e=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new D){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Jr(t,s.x,r.x,o.x,a.x),Jr(t,s.y,r.y,o.y,a.y),Jr(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},lo=class extends wn{constructor(t=new lt,e=new lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new lt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wa=class extends wn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ho=class extends wn{constructor(t=new lt,e=new lt,i=new lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new lt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Zr(t,s.x,r.x,o.x),Zr(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},uo=class extends wn{constructor(t=new D,e=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new D){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Zr(t,s.x,r.x,o.x),Zr(t,s.y,r.y,o.y),Zr(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fo=class extends wn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new lt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return i.set(ad(a,c.x,l.x,h.x,d.x),ad(a,c.y,l.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new lt().fromArray(s))}return this}},Xa=Object.freeze({__proto__:null,ArcCurve:Va,CatmullRomCurve3:Dn,CubicBezierCurve:co,CubicBezierCurve3:Ha,EllipseCurve:ur,LineCurve:lo,LineCurve3:Wa,QuadraticBezierCurve:ho,QuadraticBezierCurve3:uo,SplineCurve:fo}),qa=class extends wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xa[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Xa[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ws=class extends qa{constructor(t){super(),this.type="Path",this.currentPoint=new lt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new lo(this.currentPoint.clone(),new lt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new ho(this.currentPoint.clone(),new lt(t,e),new lt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new co(this.currentPoint.clone(),new lt(t,e),new lt(i,s),new lt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new fo(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){let l=new ur(t,e,i,s,r,o,a,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Nn=class extends ws{constructor(t){super(t),this.uuid=Is(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new ws().fromJSON(s))}return this}};function d0(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=af(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=_0(n,t,r,e)),n.length>80*e){a=n[0],c=n[1];let h=a,d=c;for(let f=e;f<s;f+=e){let u=n[f],p=n[f+1];u<a&&(a=u),p<c&&(c=p),u>h&&(h=u),p>d&&(d=p)}l=Math.max(h-a,d-c),l=l!==0?32767/l:0}return po(r,o,e,a,c,l,0),o}function af(n,t,e,i,s){let r;if(s===R0(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=cd(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=cd(o/i|0,n[o],n[o+1],r);return r&&dr(r,r.next)&&(go(r),r=r.next),r}function Es(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(dr(e,e.next)||Ge(e.prev,e,e.next)===0)){if(go(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function po(n,t,e,i,s,r,o){if(!n)return;!o&&r&&S0(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?p0(n,i,s,r):f0(n)){t.push(c.i,n.i,l.i),go(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=m0(Es(n),t),po(n,t,e,i,s,r,2)):o===2&&g0(n,t,e,i,s,r):po(Es(n),t,e,i,s,r,1);break}}}function f0(n){let t=n.prev,e=n,i=n.next;if(Ge(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,h=Math.min(s,r,o),d=Math.min(a,c,l),f=Math.max(s,r,o),u=Math.max(a,c,l),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=d&&p.y<=u&&Xr(s,a,r,c,o,l,p.x,p.y)&&Ge(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function p0(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Ge(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,d=r.y,f=o.y,u=Math.min(a,c,l),p=Math.min(h,d,f),_=Math.max(a,c,l),m=Math.max(h,d,f),g=jl(u,p,t,e,i),v=jl(_,m,t,e,i),M=n.prevZ,y=n.nextZ;for(;M&&M.z>=g&&y&&y.z<=v;){if(M.x>=u&&M.x<=_&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&Xr(a,h,c,d,l,f,M.x,M.y)&&Ge(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=u&&y.x<=_&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&Xr(a,h,c,d,l,f,y.x,y.y)&&Ge(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=g;){if(M.x>=u&&M.x<=_&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&Xr(a,h,c,d,l,f,M.x,M.y)&&Ge(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=v;){if(y.x>=u&&y.x<=_&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&Xr(a,h,c,d,l,f,y.x,y.y)&&Ge(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function m0(n,t){let e=n;do{let i=e.prev,s=e.next.next;!dr(i,s)&&lf(i,e,e.next,s)&&mo(i,s)&&mo(s,i)&&(t.push(i.i,e.i,s.i),go(e),go(e.next),e=n=s),e=e.next}while(e!==n);return Es(e)}function g0(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&E0(o,a)){let c=hf(o,a);o=Es(o,o.next),c=Es(c,c.next),po(o,t,e,i,s,r,0),po(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function _0(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=af(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(w0(l))}s.sort(x0);for(let r=0;r<s.length;r++)e=v0(s[r],e);return e}function x0(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function v0(n,t){let e=y0(n,t);if(!e)return t;let i=hf(e,n);return Es(i,i.next),Es(e,e.next)}function y0(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(dr(n,e))return e;do{if(dr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=i&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=c&&i!==e.x&&cf(s<l?i:r,s,c,l,s<l?r:i,s,e.x,e.y)){let d=Math.abs(s-e.y)/(i-e.x);mo(e,n)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&M0(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function M0(n,t){return Ge(n.prev,n,t.prev)<0&&Ge(t.next,n,n.next)<0}function S0(n,t,e,i){let s=n;do s.z===0&&(s.z=jl(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,b0(s)}function b0(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function jl(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function w0(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function cf(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Xr(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&cf(n,t,e,i,s,r,o,a)}function E0(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!A0(n,t)&&(mo(n,t)&&mo(t,n)&&T0(n,t)&&(Ge(n.prev,n,t.prev)||Ge(n,t.prev,t))||dr(n,t)&&Ge(n.prev,n,n.next)>0&&Ge(t.prev,t,t.next)>0)}function Ge(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function dr(n,t){return n.x===t.x&&n.y===t.y}function lf(n,t,e,i){let s=Sa(Ge(n,t,e)),r=Sa(Ge(n,t,i)),o=Sa(Ge(e,i,n)),a=Sa(Ge(e,i,t));return!!(s!==r&&o!==a||s===0&&Ma(n,e,t)||r===0&&Ma(n,i,t)||o===0&&Ma(e,n,i)||a===0&&Ma(e,t,i))}function Ma(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Sa(n){return n>0?1:n<0?-1:0}function A0(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&lf(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function mo(n,t){return Ge(n.prev,n,n.next)<0?Ge(n,t,n.next)>=0&&Ge(n,n.prev,t)>=0:Ge(n,t,n.prev)<0||Ge(n,n.next,t)<0}function T0(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function hf(n,t){let e=Ql(n.i,n.x,n.y),i=Ql(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function cd(n,t,e,i){let s=Ql(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function go(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ql(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function R0(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var th=class{static triangulate(t,e,i=2){return d0(t,e,i)}},Mn=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];ld(t),hd(i,t);let o=t.length;e.forEach(ld);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,hd(i,e[c]);let a=th.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function ld(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function hd(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var _o=class n extends xe{constructor(t=new Nn([new lt(.5,.5),new lt(-.5,.5),new lt(-.5,-.5),new lt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new Xt(s,3)),this.setAttribute("uv",new Xt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:u-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:C0,M,y=!1,S,w,x,b;if(g){M=g.getSpacedPoints(h),y=!0,f=!1;let nt=g.isCatmullRomCurve3?g.closed:!1;S=g.computeFrenetFrames(h,nt),w=new D,x=new D,b=new D}f||(m=0,u=0,p=0,_=0);let R=a.extractPoints(l),E=R.shape,T=R.holes;if(!Mn.isClockWise(E)){E=E.reverse();for(let nt=0,ht=T.length;nt<ht;nt++){let mt=T[nt];Mn.isClockWise(mt)&&(T[nt]=mt.reverse())}}function F(nt){let mt=10000000000000001e-36,Dt=nt[0];for(let bt=1;bt<=nt.length;bt++){let $t=bt%nt.length,zt=nt[$t],oe=zt.x-Dt.x,de=zt.y-Dt.y,Me=oe*oe+de*de,H=Math.max(Math.abs(zt.x),Math.abs(zt.y),Math.abs(Dt.x),Math.abs(Dt.y)),Ze=mt*H*H;if(Me<=Ze){nt.splice($t,1),bt--;continue}Dt=zt}}F(E),T.forEach(F);let P=T.length,O=E;for(let nt=0;nt<P;nt++){let ht=T[nt];E=E.concat(ht)}function U(nt,ht,mt){return ht||Kt("ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(ht,mt)}let B=E.length;function Y(nt,ht,mt){let Dt,bt,$t,zt=nt.x-ht.x,oe=nt.y-ht.y,de=mt.x-nt.x,Me=mt.y-nt.y,H=zt*zt+oe*oe,Ze=zt*Me-oe*de;if(Math.abs(Ze)>Number.EPSILON){let fe=Math.sqrt(H),Te=Math.sqrt(de*de+Me*Me),Et=ht.x-oe/fe,Ve=ht.y+zt/fe,Yt=mt.x-Me/Te,jt=mt.y+de/Te,I=((Yt-Et)*Me-(jt-Ve)*de)/(zt*Me-oe*de);Dt=Et+zt*I-nt.x,bt=Ve+oe*I-nt.y;let A=Dt*Dt+bt*bt;if(A<=2)return new lt(Dt,bt);$t=Math.sqrt(A/2)}else{let fe=!1;zt>Number.EPSILON?de>Number.EPSILON&&(fe=!0):zt<-Number.EPSILON?de<-Number.EPSILON&&(fe=!0):Math.sign(oe)===Math.sign(Me)&&(fe=!0),fe?(Dt=-oe,bt=zt,$t=Math.sqrt(H)):(Dt=zt,bt=oe,$t=Math.sqrt(H/2))}return new lt(Dt/$t,bt/$t)}let z=[];for(let nt=0,ht=O.length,mt=ht-1,Dt=nt+1;nt<ht;nt++,mt++,Dt++)mt===ht&&(mt=0),Dt===ht&&(Dt=0),z[nt]=Y(O[nt],O[mt],O[Dt]);let W=[],k,Q=z.concat();for(let nt=0,ht=P;nt<ht;nt++){let mt=T[nt];k=[];for(let Dt=0,bt=mt.length,$t=bt-1,zt=Dt+1;Dt<bt;Dt++,$t++,zt++)$t===bt&&($t=0),zt===bt&&(zt=0),k[Dt]=Y(mt[Dt],mt[$t],mt[zt]);W.push(k),Q=Q.concat(k)}let ct;if(m===0)ct=Mn.triangulateShape(O,T);else{let nt=[],ht=[];for(let mt=0;mt<m;mt++){let Dt=mt/m,bt=u*Math.cos(Dt*Math.PI/2),$t=p*Math.sin(Dt*Math.PI/2)+_;for(let zt=0,oe=O.length;zt<oe;zt++){let de=U(O[zt],z[zt],$t);St(de.x,de.y,-bt),Dt===0&&nt.push(de)}for(let zt=0,oe=P;zt<oe;zt++){let de=T[zt];k=W[zt];let Me=[];for(let H=0,Ze=de.length;H<Ze;H++){let fe=U(de[H],k[H],$t);St(fe.x,fe.y,-bt),Dt===0&&Me.push(fe)}Dt===0&&ht.push(Me)}}ct=Mn.triangulateShape(nt,ht)}let q=ct.length,$=p+_;for(let nt=0;nt<B;nt++){let ht=f?U(E[nt],Q[nt],$):E[nt];y?(x.copy(S.normals[0]).multiplyScalar(ht.x),w.copy(S.binormals[0]).multiplyScalar(ht.y),b.copy(M[0]).add(x).add(w),St(b.x,b.y,b.z)):St(ht.x,ht.y,0)}for(let nt=1;nt<=h;nt++)for(let ht=0;ht<B;ht++){let mt=f?U(E[ht],Q[ht],$):E[ht];y?(x.copy(S.normals[nt]).multiplyScalar(mt.x),w.copy(S.binormals[nt]).multiplyScalar(mt.y),b.copy(M[nt]).add(x).add(w),St(b.x,b.y,b.z)):St(mt.x,mt.y,d/h*nt)}for(let nt=m-1;nt>=0;nt--){let ht=nt/m,mt=u*Math.cos(ht*Math.PI/2),Dt=p*Math.sin(ht*Math.PI/2)+_;for(let bt=0,$t=O.length;bt<$t;bt++){let zt=U(O[bt],z[bt],Dt);St(zt.x,zt.y,d+mt)}for(let bt=0,$t=T.length;bt<$t;bt++){let zt=T[bt];k=W[bt];for(let oe=0,de=zt.length;oe<de;oe++){let Me=U(zt[oe],k[oe],Dt);y?St(Me.x,Me.y+M[h-1].y,M[h-1].x+mt):St(Me.x,Me.y,d+mt)}}}ot(),dt();function ot(){let nt=s.length/3;if(f){let ht=0,mt=B*ht;for(let Dt=0;Dt<q;Dt++){let bt=ct[Dt];Wt(bt[2]+mt,bt[1]+mt,bt[0]+mt)}ht=h+m*2,mt=B*ht;for(let Dt=0;Dt<q;Dt++){let bt=ct[Dt];Wt(bt[0]+mt,bt[1]+mt,bt[2]+mt)}}else{for(let ht=0;ht<q;ht++){let mt=ct[ht];Wt(mt[2],mt[1],mt[0])}for(let ht=0;ht<q;ht++){let mt=ct[ht];Wt(mt[0]+B*h,mt[1]+B*h,mt[2]+B*h)}}i.addGroup(nt,s.length/3-nt,0)}function dt(){let nt=s.length/3,ht=0;at(O,ht),ht+=O.length;for(let mt=0,Dt=T.length;mt<Dt;mt++){let bt=T[mt];at(bt,ht),ht+=bt.length}i.addGroup(nt,s.length/3-nt,1)}function at(nt,ht){let mt=nt.length;for(;--mt>=0;){let Dt=mt,bt=mt-1;bt<0&&(bt=nt.length-1);for(let $t=0,zt=h+m*2;$t<zt;$t++){let oe=B*$t,de=B*($t+1),Me=ht+Dt+oe,H=ht+bt+oe,Ze=ht+bt+de,fe=ht+Dt+de;Ct(Me,H,Ze,fe)}}}function St(nt,ht,mt){c.push(nt),c.push(ht),c.push(mt)}function Wt(nt,ht,mt){Rt(nt),Rt(ht),Rt(mt);let Dt=s.length/3,bt=v.generateTopUV(i,s,Dt-3,Dt-2,Dt-1);Vt(bt[0]),Vt(bt[1]),Vt(bt[2])}function Ct(nt,ht,mt,Dt){Rt(nt),Rt(ht),Rt(Dt),Rt(ht),Rt(mt),Rt(Dt);let bt=s.length/3,$t=v.generateSideWallUV(i,s,bt-6,bt-3,bt-2,bt-1);Vt($t[0]),Vt($t[1]),Vt($t[3]),Vt($t[1]),Vt($t[2]),Vt($t[3])}function Rt(nt){s.push(c[nt*3+0]),s.push(c[nt*3+1]),s.push(c[nt*3+2])}function Vt(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return P0(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Xa[s.type]().fromJSON(s)),new n(i,t.options)}},C0={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[s*3],h=t[s*3+1];return[new lt(r,o),new lt(a,c),new lt(l,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],d=t[i*3+2],f=t[s*3],u=t[s*3+1],p=t[s*3+2],_=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new lt(o,1-c),new lt(l,1-d),new lt(f,1-p),new lt(_,1-g)]:[new lt(a,1-c),new lt(h,1-d),new lt(u,1-p),new lt(m,1-g)]}};function P0(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var As=class n extends xe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,d=t/a,f=e/c,u=[],p=[],_=[],m=[];for(let g=0;g<h;g++){let v=g*f-o;for(let M=0;M<l;M++){let y=M*d-r;p.push(y,-v,0),_.push(0,0,1),m.push(M/a),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let v=0;v<a;v++){let M=v+l*g,y=v+l*(g+1),S=v+1+l*(g+1),w=v+1+l*g;u.push(M,y,w),u.push(y,S,w)}this.setIndex(u),this.setAttribute("position",new Xt(p,3)),this.setAttribute("normal",new Xt(_,3)),this.setAttribute("uv",new Xt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ui=class n extends xe{constructor(t=new Nn([new lt(0,.5),new lt(-.5,-.5),new lt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new Xt(s,3)),this.setAttribute("normal",new Xt(r,3)),this.setAttribute("uv",new Xt(o,2));function l(h){let d=s.length/3,f=h.extractPoints(e),u=f.shape,p=f.holes;Mn.isClockWise(u)===!1&&(u=u.reverse());for(let m=0,g=p.length;m<g;m++){let v=p[m];Mn.isClockWise(v)===!0&&(p[m]=v.reverse())}let _=Mn.triangulateShape(u,p);for(let m=0,g=p.length;m<g;m++){let v=p[m];u=u.concat(v)}for(let m=0,g=u.length;m<g;m++){let v=u[m];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let m=0,g=_.length;m<g;m++){let v=_[m],M=v[0]+d,y=v[1]+d,S=v[2]+d;i.push(M,y,S),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return I0(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function I0(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var $n=class n extends xe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],d=new D,f=new D,u=[],p=[],_=[],m=[];for(let g=0;g<=i;g++){let v=[],M=g/i,y=o+M*a,S=t*Math.cos(y),w=Math.sqrt(t*t-S*S),x=0;g===0&&o===0?x=.5/e:g===i&&c===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){let R=b/e,E=s+R*r;d.x=-w*Math.cos(E),d.y=S,d.z=w*Math.sin(E),p.push(d.x,d.y,d.z),f.copy(d).normalize(),_.push(f.x,f.y,f.z),m.push(R+x,1-M),v.push(l++)}h.push(v)}for(let g=0;g<i;g++)for(let v=0;v<e;v++){let M=h[g][v+1],y=h[g][v],S=h[g+1][v],w=h[g+1][v+1];(g!==0||o>0)&&u.push(M,y,w),(g!==i-1||c<Math.PI)&&u.push(y,S,w)}this.setIndex(u),this.setAttribute("position",new Xt(p,3)),this.setAttribute("normal",new Xt(_,3)),this.setAttribute("uv",new Xt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var je=class n extends xe{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let c=[],l=[],h=[],d=[],f=new D,u=new D,p=new D;for(let _=0;_<=i;_++){let m=o+_/i*a;for(let g=0;g<=s;g++){let v=g/s*r;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),l.push(u.x,u.y,u.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),p.subVectors(u,f).normalize(),h.push(p.x,p.y,p.z),d.push(g/s),d.push(_/i)}}for(let _=1;_<=i;_++)for(let m=1;m<=s;m++){let g=(s+1)*_+m-1,v=(s+1)*(_-1)+m-1,M=(s+1)*(_-1)+m,y=(s+1)*_+m;c.push(g,v,y),c.push(v,M,y)}this.setIndex(c),this.setAttribute("position",new Xt(l,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Hn=class n extends xe{constructor(t=new uo(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new D,c=new D,l=new lt,h=new D,d=[],f=[],u=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new Xt(d,3)),this.setAttribute("normal",new Xt(f,3)),this.setAttribute("uv",new Xt(u,2));function _(){for(let M=0;M<e;M++)m(M);m(r===!1?e:0),v(),g()}function m(M){h=t.getPointAt(M/e,h);let y=o.normals[M],S=o.binormals[M];for(let w=0;w<=s;w++){let x=w/s*Math.PI*2,b=Math.sin(x),R=-Math.cos(x);c.x=R*y.x+b*S.x,c.y=R*y.y+b*S.y,c.z=R*y.z+b*S.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,d.push(a.x,a.y,a.z)}}function g(){for(let M=1;M<=e;M++)for(let y=1;y<=s;y++){let S=(s+1)*(M-1)+(y-1),w=(s+1)*M+(y-1),x=(s+1)*M+y,b=(s+1)*(M-1)+y;p.push(S,w,b),p.push(w,x,b)}}function v(){for(let M=0;M<=e;M++)for(let y=0;y<=s;y++)l.x=M/e,l.y=y/s,u.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Xa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Ls(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(ud(s))s.isRenderTargetTexture?(Zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(ud(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function xn(n){let t={};for(let e=0;e<n.length;e++){let i=Ls(n[e]);for(let s in i)t[s]=i[s]}return t}function ud(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function L0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Nh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_e.workingColorSpace}var uf={clone:Ls,merge:xn},D0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,N0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vi=class extends Di{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=D0,this.fragmentShader=N0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ls(t.uniforms),this.uniformsGroups=L0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new te().setHex(s.value);break;case"v2":this.uniforms[i].value=new lt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new D().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Oe().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Qt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ve().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ya=class extends vi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Fi=class extends Di{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fo,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},En=class extends Fi{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new lt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return re(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new te(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new te(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new te(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Ms('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Ms('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var xo=class extends Di{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fo,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.combine=cc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Za=class extends Di{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Wd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ja=class extends Di{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function js(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function ba(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Qi=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ka=class extends Qi{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jl,endingEnd:Jl}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Kl:r=t,a=2*e-i;break;case $l:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Kl:o=t,c=2*i-e;break;case $l:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,p=(i-e)/(s-e),_=p*p,m=_*p,g=-f*m+2*f*_-f*p,v=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*p+1,M=(-1-u)*m+(1.5+u)*_+.5*p,y=u*m-u*_;for(let S=0;S!==a;++S)r[S]=g*o[h+S]+v*o[l+S]+M*o[c+S]+y*o[d+S];return r}},$a=class extends Qi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(s-e),d=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*d+o[c+f]*h;return r}},ja=class extends Qi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Qa=class extends Qi{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(i-e)/(s-e),_=1-p;for(let m=0;m!==a;++m)r[m]=o[l+m]*_+o[c+m]*p;return r}let f=a*2,u=t-1;for(let p=0;p!==a;++p){let _=o[l+p],m=o[c+p],g=u*f+p*2,v=d[g],M=d[g+1],y=t*f+p*2,S=h[y],w=h[y+1],x=F0(i,e,v,S,s);r[p]=df(x,_,M,w,m)}return r}};function df(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function U0(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function F0(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=df(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let c=U0(r,t,e,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Wn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=js(e,this.TimeBufferType),this.values=js(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:js(t.times,Array),values:js(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),ba(t.settings)&&(i.settings={inTangents:js(t.settings.inTangents,Array),outTangents:js(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ja(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new $a(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ka(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Qa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Kr:e=this.InterpolantFactoryMethodDiscrete;break;case Oa:e=this.InterpolantFactoryMethodLinear;break;case Aa:e=this.InterpolantFactoryMethodSmooth;break;case Zl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Zt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Kr;case this.InterpolantFactoryMethodLinear:return Oa;case this.InterpolantFactoryMethodSmooth:return Aa;case this.InterpolantFactoryMethodBezier:return Zl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;ba(this.settings)&&(dd(this.settings.inTangents,t),dd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;ba(this.settings)&&(fd(this.settings.inTangents,t),fd(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Kt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){Kt("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Kt("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&wm(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Kt("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Aa,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let d=a*i,f=d-i,u=d+i;for(let p=0;p!==i;++p){let _=e[d+p];if(_!==e[f+p]||_!==e[u+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let d=a*i,f=o*i;for(let u=0;u!==i;++u)e[f+u]=e[d+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,ba(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function dd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function fd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Wn.prototype.ValueTypeName="";Wn.prototype.TimeBufferType=Float32Array;Wn.prototype.ValueBufferType=Float32Array;Wn.prototype.DefaultInterpolation=Oa;var ts=class extends Wn{constructor(t,e,i){super(t,e,i)}};ts.prototype.ValueTypeName="bool";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=Kr;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var tc=class extends Wn{constructor(t,e,i,s){super(t,e,i,s)}};tc.prototype.ValueTypeName="color";var ec=class extends Wn{constructor(t,e,i,s){super(t,e,i,s)}};ec.prototype.ValueTypeName="number";var nc=class extends Qi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)cn.slerpFlat(r,0,o,l-a,o,l,c);return r}},vo=class extends Wn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new nc(this.times,this.values,this.getValueSize(),t)}};vo.prototype.ValueTypeName="quaternion";vo.prototype.InterpolantFactoryMethodSmooth=void 0;var es=class extends Wn{constructor(t,e,i){super(t,e,i)}};es.prototype.ValueTypeName="string";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=Kr;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var ic=class extends Wn{constructor(t,e,i,s){super(t,e,i,s)}};ic.prototype.ValueTypeName="vector";var sc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=l.length;d<f;d+=2){let u=l[d],p=l[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ff=new sc,rc=class{constructor(t){this.manager=t!==void 0?t:ff,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};rc.DEFAULT_MATERIAL_NAME="__DEFAULT";var yo=class extends $e{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new te(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Yl=new ve,pd=new D,md=new D,Mo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.mapType=Un,this.map=null,this.mapPass=null,this.matrix=new ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ji,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new Oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;pd.setFromMatrixPosition(t.matrixWorld),e.position.copy(pd),md.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(md),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Yl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Yl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===ir||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(Yl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},wa=new D,Ea=new cn,mi=new D,So=class extends $e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=Jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(wa,Ea,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wa,Ea,mi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(wa,Ea,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wa,Ea,mi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ki=new D,gd=new lt,_d=new lt,_n=class extends So{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=rr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(qr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return rr*2*Math.atan(Math.tan(qr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ki.x,Ki.y).multiplyScalar(-t/Ki.z),Ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ki.x,Ki.y).multiplyScalar(-t/Ki.z)}getViewSize(t,e){return this.getViewBounds(t,gd,_d),e.subVectors(_d,gd)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(qr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var eh=class extends Mo{constructor(){super(new _n(90,1,.5,500)),this.isPointLightShadow=!0}},bo=class extends yo{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new eh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},wo=class extends So{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},nh=class extends Mo{constructor(){super(new wo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fr=class extends yo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.target=new $e,this.shadow=new nh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Qs=-90,tr=1,pr=class extends $e{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new _n(Qs,tr,t,e);s.layers=this.layers,this.add(s);let r=new _n(Qs,tr,t,e);r.layers=this.layers,this.add(r);let o=new _n(Qs,tr,t,e);o.layers=this.layers,this.add(o);let a=new _n(Qs,tr,t,e);a.layers=this.layers,this.add(a);let c=new _n(Qs,tr,t,e);c.layers=this.layers,this.add(c);let l=new _n(Qs,tr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Jn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ir)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},oc=class extends _n{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Uh="\\[\\]\\.:\\/",O0=new RegExp("["+Uh+"]","g"),Fh="[^"+Uh+"]",B0="[^"+Uh.replace("\\.","")+"]",z0=/((?:WC+[\/:])*)/.source.replace("WC",Fh),G0=/(WCOD+)?/.source.replace("WCOD",B0),k0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fh),V0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fh),H0=new RegExp("^"+z0+G0+k0+V0+"$"),W0=["material","materials","bones","map"],ih=class{constructor(t,e,i){let s=i||Ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ne=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(O0,"")}static parseTrackName(t){let e=H0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);W0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){Kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;Kt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ne.Composite=ih;Ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ne.prototype.GetterByBindingType=[Ne.prototype._getValue_direct,Ne.prototype._getValue_array,Ne.prototype._getValue_arrayElement,Ne.prototype._getValue_toArray];Ne.prototype.SetterByBindingTypeAndVersioning=[[Ne.prototype._setValue_direct,Ne.prototype._setValue_direct_setNeedsUpdate,Ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_array,Ne.prototype._setValue_array_setNeedsUpdate,Ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_arrayElement,Ne.prototype._setValue_arrayElement_setNeedsUpdate,Ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_fromArray,Ne.prototype._setValue_fromArray_setNeedsUpdate,Ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $y=new Float32Array(1);var xd=new ve,Eo=class{constructor(t,e,i=0,s=1/0){this.ray=new bs(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new ar,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Kt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return xd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(xd),this}intersectObject(t,e=!0,i=[]){return sh(t,this,i,e),i.sort(vd),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)sh(t[s],this,i,e);return i.sort(vd),i}};function vd(n,t){return n.distance-t.distance}function sh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)sh(r[o],t,e,!0)}}var mr=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=re(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(re(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Vh=class Vh{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};Vh.prototype.isMatrix2=!0;var rh=Vh;var Ao=class extends oi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Oh(n,t,e,i){let s=X0(i);switch(e){case bh:return n*t;case mc:return n*t/s.components*s.byteLength;case gc:return n*t/s.components*s.byteLength;case rs:return n*t*2/s.components*s.byteLength;case _c:return n*t*2/s.components*s.byteLength;case wh:return n*t*3/s.components*s.byteLength;case hi:return n*t*4/s.components*s.byteLength;case xc:return n*t*4/s.components*s.byteLength;case Po:case Io:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Lo:case Do:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case yc:case Sc:return Math.max(n,16)*Math.max(t,8)/4;case vc:case Mc:return Math.max(n,8)*Math.max(t,8)/2;case bc:case wc:case Ac:case Tc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ec:case No:case Rc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Cc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Pc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ic:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Lc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Dc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Nc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Uc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Fc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Oc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Bc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case zc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Gc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case kc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Vc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Hc:case Wc:case Xc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case qc:case Yc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Uo:case Zc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function X0(n){switch(n){case Un:case vh:return{byteLength:1,components:1};case vr:case yh:case li:return{byteLength:2,components:1};case fc:case pc:return{byteLength:2,components:4};case ci:case dc:case jn:return{byteLength:4,components:1};case Mh:case Sh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?Zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Uf(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function j0(n){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,d=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,h),a.onUploadCallback();let u;if(l instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array!="undefined"&&l instanceof Float16Array)u=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=n.SHORT;else if(l instanceof Uint32Array)u=n.UNSIGNED_INT;else if(l instanceof Int32Array)u=n.INT;else if(l instanceof Int8Array)u=n.BYTE;else if(l instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,c,l){let h=c.array,d=c.updateRanges;if(n.bindBuffer(l,a),d.length===0)n.bufferSubData(l,0,h);else{d.sort((u,p)=>u.start-p.start);let f=0;for(let u=1;u<d.length;u++){let p=d[f],_=d[u];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++f,d[f]=_)}d.length=f+1;for(let u=0,p=d.length;u<p;u++){let _=d[u];n.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Q0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tg=`#ifdef USE_ALPHAHASH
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
#endif`,eg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ng=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ig=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rg=`#ifdef USE_AOMAP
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
#endif`,og=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ag=`#ifdef USE_BATCHING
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
#endif`,cg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ug=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dg=`#ifdef USE_IRIDESCENCE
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
#endif`,fg=`#ifdef USE_BUMPMAP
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
#endif`,pg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_g=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,vg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,yg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Mg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Sg=`#define PI 3.141592653589793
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
} // validated`,bg=`vec3 transformedNormal = objectNormal;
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
#endif`,wg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Eg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ag=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pg=`#ifdef USE_ENVMAP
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
#endif`,Ig=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Lg=`#ifdef USE_ENVMAP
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
#endif`,Dg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ng=`#ifdef USE_ENVMAP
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
#endif`,Ug=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Og=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zg=`#ifdef USE_GRADIENTMAP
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
}`,Gg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Wg=`#ifdef USE_ENVMAP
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
#endif`,Xg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jg=`PhysicalMaterial material;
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
#endif`,Kg=`uniform sampler2D dfgLUT;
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
}`,$g=`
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
#endif`,jg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Qg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,t_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,e_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,n_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,r_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,o_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,a_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,c_=`#if defined( USE_POINTS_UV )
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
#endif`,l_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,h_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,u_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,d_=`#if defined( USE_MORPHCOLORS )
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
#endif`,f_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p_=`#ifdef USE_MORPHTARGETS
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
#endif`,m_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,g_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,__=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,x_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,y_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,M_=`#ifdef USE_NORMALMAP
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
#endif`,S_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,b_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,w_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,E_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,A_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,T_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,R_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,C_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,P_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,I_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,L_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,D_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,N_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,U_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,F_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,O_=`float getShadowMask() {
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
}`,B_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,z_=`#ifdef USE_SKINNING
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
#endif`,G_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,k_=`#ifdef USE_SKINNING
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
#endif`,V_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,H_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,W_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,X_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,q_=`#ifdef USE_TRANSMISSION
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
#endif`,Y_=`#ifdef USE_TRANSMISSION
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
#endif`,Z_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,j_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Q_=`uniform sampler2D t2D;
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
}`,tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ex=`uniform float backgroundBlurriness;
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
}`,nx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ix=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sx=`#include <common>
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
}`,rx=`#if DEPTH_PACKING == 3200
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
}`,ox=`#define DISTANCE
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
}`,ax=`#define DISTANCE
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
}`,cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hx=`uniform float scale;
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
}`,ux=`uniform vec3 diffuse;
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
}`,dx=`#include <common>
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
}`,fx=`uniform vec3 diffuse;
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
}`,px=`#define LAMBERT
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
}`,mx=`#define LAMBERT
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
}`,gx=`#define MATCAP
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
}`,_x=`#define MATCAP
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
}`,xx=`#define NORMAL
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
}`,vx=`#define NORMAL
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
}`,yx=`#define PHONG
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
}`,Mx=`#define PHONG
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
}`,Sx=`#define STANDARD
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
}`,bx=`#define STANDARD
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
}`,wx=`#define TOON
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
}`,Ex=`#define TOON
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
}`,Ax=`uniform float size;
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
}`,Tx=`uniform vec3 diffuse;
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
}`,Rx=`#include <common>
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
}`,Cx=`uniform vec3 color;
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
}`,Px=`uniform float rotation;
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
}`,Ix=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:Q0,alphahash_pars_fragment:tg,alphamap_fragment:eg,alphamap_pars_fragment:ng,alphatest_fragment:ig,alphatest_pars_fragment:sg,aomap_fragment:rg,aomap_pars_fragment:og,batching_pars_vertex:ag,batching_vertex:cg,begin_vertex:lg,beginnormal_vertex:hg,bsdfs:ug,iridescence_fragment:dg,bumpmap_pars_fragment:fg,clipping_planes_fragment:pg,clipping_planes_pars_fragment:mg,clipping_planes_pars_vertex:gg,clipping_planes_vertex:_g,color_fragment:xg,color_pars_fragment:vg,color_pars_vertex:yg,color_vertex:Mg,common:Sg,defaultnormal_vertex:bg,displacementmap_pars_vertex:wg,displacementmap_vertex:Eg,emissivemap_fragment:Ag,emissivemap_pars_fragment:Tg,colorspace_fragment:Rg,colorspace_pars_fragment:Cg,envmap_fragment:Pg,envmap_common_pars_fragment:Ig,envmap_pars_fragment:Lg,envmap_pars_vertex:Dg,envmap_physical_pars_fragment:Wg,envmap_vertex:Ng,fog_vertex:Ug,fog_pars_vertex:Fg,fog_fragment:Og,fog_pars_fragment:Bg,gradientmap_pars_fragment:zg,lightmap_pars_fragment:Gg,lights_lambert_fragment:kg,lights_lambert_pars_fragment:Vg,lights_pars_begin:Hg,lights_toon_fragment:Xg,lights_toon_pars_fragment:qg,lights_phong_fragment:Yg,lights_phong_pars_fragment:Zg,lights_physical_fragment:Jg,lights_physical_pars_fragment:Kg,lights_fragment_begin:$g,lights_fragment_maps:jg,lights_fragment_end:Qg,lightprobes_pars_fragment:t_,logdepthbuf_fragment:e_,logdepthbuf_pars_fragment:n_,logdepthbuf_pars_vertex:i_,logdepthbuf_vertex:s_,map_fragment:r_,map_pars_fragment:o_,map_particle_fragment:a_,map_particle_pars_fragment:c_,metalnessmap_fragment:l_,metalnessmap_pars_fragment:h_,morphinstance_vertex:u_,morphcolor_vertex:d_,morphnormal_vertex:f_,morphtarget_pars_vertex:p_,morphtarget_vertex:m_,normal_fragment_begin:g_,normal_fragment_maps:__,normal_pars_fragment:x_,normal_pars_vertex:v_,normal_vertex:y_,normalmap_pars_fragment:M_,clearcoat_normal_fragment_begin:S_,clearcoat_normal_fragment_maps:b_,clearcoat_pars_fragment:w_,iridescence_pars_fragment:E_,opaque_fragment:A_,packing:T_,premultiplied_alpha_fragment:R_,project_vertex:C_,dithering_fragment:P_,dithering_pars_fragment:I_,roughnessmap_fragment:L_,roughnessmap_pars_fragment:D_,shadowmap_pars_fragment:N_,shadowmap_pars_vertex:U_,shadowmap_vertex:F_,shadowmask_pars_fragment:O_,skinbase_vertex:B_,skinning_pars_vertex:z_,skinning_vertex:G_,skinnormal_vertex:k_,specularmap_fragment:V_,specularmap_pars_fragment:H_,tonemapping_fragment:W_,tonemapping_pars_fragment:X_,transmission_fragment:q_,transmission_pars_fragment:Y_,uv_pars_fragment:Z_,uv_pars_vertex:J_,uv_vertex:K_,worldpos_vertex:$_,background_vert:j_,background_frag:Q_,backgroundCube_vert:tx,backgroundCube_frag:ex,cube_vert:nx,cube_frag:ix,depth_vert:sx,depth_frag:rx,distance_vert:ox,distance_frag:ax,equirect_vert:cx,equirect_frag:lx,linedashed_vert:hx,linedashed_frag:ux,meshbasic_vert:dx,meshbasic_frag:fx,meshlambert_vert:px,meshlambert_frag:mx,meshmatcap_vert:gx,meshmatcap_frag:_x,meshnormal_vert:xx,meshnormal_frag:vx,meshphong_vert:yx,meshphong_frag:Mx,meshphysical_vert:Sx,meshphysical_frag:bx,meshtoon_vert:wx,meshtoon_frag:Ex,points_vert:Ax,points_frag:Tx,shadow_vert:Rx,shadow_frag:Cx,sprite_vert:Px,sprite_frag:Ix},It={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},Si={basic:{uniforms:xn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:xn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new te(0)},envMapIntensity:{value:1}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:xn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:xn([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:xn([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new te(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:xn([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:xn([It.points,It.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:xn([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:xn([It.common,It.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:xn([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:xn([It.sprite,It.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distance:{uniforms:xn([It.common,It.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distance_vert,fragmentShader:ce.distance_frag},shadow:{uniforms:xn([It.lights,It.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};Si.physical={uniforms:xn([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};var Kc={r:0,b:0,g:0},Lx=new ve,Ff=new Qt;Ff.set(-1,0,0,0,1,0,0,0,1);function Dx(n,t,e,i,s,r){let o=new te(0),a=s===!0?0:1,c,l,h=null,d=0,f=null;function u(v){let M=v.isScene===!0?v.background:null;if(M&&M.isTexture){let y=v.backgroundBlurriness>0;M=t.get(M,y)}return M}function p(v){let M=!1,y=u(v);y===null?m(o,a):y&&y.isColor&&(m(y,1),M=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(v,M){let y=u(M);y&&y.isCubeTexture?(l===void 0&&(l=new L(new ie(1,1,1),new vi({name:"BackgroundCubeMaterial",uniforms:Ls(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,w,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Lx.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Ff),l.material.toneMapped=_e.getTransfer(y.colorSpace)!==we,(h!==y||d!==y.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=y,d=y.version,f=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new L(new As(2,2),new vi({name:"BackgroundMaterial",uniforms:Ls(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:ss,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=_e.getTransfer(y.colorSpace)!==we,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||d!==y.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=y,d=y.version,f=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function m(v,M){v.getRGB(Kc,Nh(n)),e.buffers.color.setClear(Kc.r,Kc.g,Kc.b,M,r)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,M=1){o.set(v),a=M,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,m(o,a)},render:p,addToRenderList:_,dispose:g}}function Nx(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(T,N,F,P,O){let U=!1,B=d(T,P,F,N);r!==B&&(r=B,l(r.object)),U=u(T,P,F,O),U&&p(T,P,F,O),O!==null&&t.update(O,n.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,y(T,N,F,P),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function c(){return n.createVertexArray()}function l(T){return n.bindVertexArray(T)}function h(T){return n.deleteVertexArray(T)}function d(T,N,F,P){let O=P.wireframe===!0,U=i[N.id];U===void 0&&(U={},i[N.id]=U);let B=T.isInstancedMesh===!0?T.id:0,Y=U[B];Y===void 0&&(Y={},U[B]=Y);let z=Y[F.id];z===void 0&&(z={},Y[F.id]=z);let W=z[O];return W===void 0&&(W=f(c()),z[O]=W),W}function f(T){let N=[],F=[],P=[];for(let O=0;O<e;O++)N[O]=0,F[O]=0,P[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:F,attributeDivisors:P,object:T,attributes:{},index:null}}function u(T,N,F,P){let O=r.attributes,U=N.attributes,B=0,Y=F.getAttributes();for(let z in Y)if(Y[z].location>=0){let k=O[z],Q=U[z];if(Q===void 0&&(z==="instanceMatrix"&&T.instanceMatrix&&(Q=T.instanceMatrix),z==="instanceColor"&&T.instanceColor&&(Q=T.instanceColor)),k===void 0||k.attribute!==Q||Q&&k.data!==Q.data)return!0;B++}return r.attributesNum!==B||r.index!==P}function p(T,N,F,P){let O={},U=N.attributes,B=0,Y=F.getAttributes();for(let z in Y)if(Y[z].location>=0){let k=U[z];k===void 0&&(z==="instanceMatrix"&&T.instanceMatrix&&(k=T.instanceMatrix),z==="instanceColor"&&T.instanceColor&&(k=T.instanceColor));let Q={};Q.attribute=k,k&&k.data&&(Q.data=k.data),O[z]=Q,B++}r.attributes=O,r.attributesNum=B,r.index=P}function _(){let T=r.newAttributes;for(let N=0,F=T.length;N<F;N++)T[N]=0}function m(T){g(T,0)}function g(T,N){let F=r.newAttributes,P=r.enabledAttributes,O=r.attributeDivisors;F[T]=1,P[T]===0&&(n.enableVertexAttribArray(T),P[T]=1),O[T]!==N&&(n.vertexAttribDivisor(T,N),O[T]=N)}function v(){let T=r.newAttributes,N=r.enabledAttributes;for(let F=0,P=N.length;F<P;F++)N[F]!==T[F]&&(n.disableVertexAttribArray(F),N[F]=0)}function M(T,N,F,P,O,U,B){B===!0?n.vertexAttribIPointer(T,N,F,O,U):n.vertexAttribPointer(T,N,F,P,O,U)}function y(T,N,F,P){_();let O=P.attributes,U=F.getAttributes(),B=N.defaultAttributeValues;for(let Y in U){let z=U[Y];if(z.location>=0){let W=O[Y];if(W===void 0&&(Y==="instanceMatrix"&&T.instanceMatrix&&(W=T.instanceMatrix),Y==="instanceColor"&&T.instanceColor&&(W=T.instanceColor)),W!==void 0){let k=W.normalized,Q=W.itemSize,ct=t.get(W);if(ct===void 0)continue;let q=ct.buffer,$=ct.type,ot=ct.bytesPerElement,dt=$===n.INT||$===n.UNSIGNED_INT||W.gpuType===dc;if(W.isInterleavedBufferAttribute){let at=W.data,St=at.isInterleavedBuffer===!0?at.stride:at.itemSize,Wt=W.offset;if(at.isInstancedInterleavedBuffer||at.isInstancedBufferAttribute){for(let Ct=0;Ct<z.locationSize;Ct++)g(z.location+Ct,at.meshPerAttribute);T.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let Ct=0;Ct<z.locationSize;Ct++)m(z.location+Ct);n.bindBuffer(n.ARRAY_BUFFER,q);for(let Ct=0;Ct<z.locationSize;Ct++)M(z.location+Ct,Q/z.locationSize,$,k,St*ot,(Wt+Q/z.locationSize*Ct)*ot,dt)}else{if(W.isInstancedBufferAttribute){for(let at=0;at<z.locationSize;at++)g(z.location+at,W.meshPerAttribute);T.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let at=0;at<z.locationSize;at++)m(z.location+at);n.bindBuffer(n.ARRAY_BUFFER,q);for(let at=0;at<z.locationSize;at++)M(z.location+at,Q/z.locationSize,$,k,Q*ot,Q/z.locationSize*at*ot,dt)}}else if(B!==void 0){let k=B[Y];if(k!==void 0)switch(k.length){case 2:n.vertexAttrib2fv(z.location,k);break;case 3:n.vertexAttrib3fv(z.location,k);break;case 4:n.vertexAttrib4fv(z.location,k);break;default:n.vertexAttrib1fv(z.location,k)}}}}v()}function S(){R();for(let T in i){let N=i[T];for(let F in N){let P=N[F];for(let O in P){let U=P[O];for(let B in U)h(U[B].object),delete U[B];delete P[O]}}delete i[T]}}function w(T){if(i[T.id]===void 0)return;let N=i[T.id];for(let F in N){let P=N[F];for(let O in P){let U=P[O];for(let B in U)h(U[B].object),delete U[B];delete P[O]}}delete i[T.id]}function x(T){for(let N in i){let F=i[N];for(let P in F){let O=F[P];if(O[T.id]===void 0)continue;let U=O[T.id];for(let B in U)h(U[B].object),delete U[B];delete O[T.id]}}}function b(T){for(let N in i){let F=i[N],P=T.isInstancedMesh===!0?T.id:0,O=F[P];if(O!==void 0){for(let U in O){let B=O[U];for(let Y in B)h(B[Y].object),delete B[Y];delete O[U]}delete F[P],Object.keys(F).length===0&&delete i[N]}}}function R(){E(),o=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:E,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function Ux(n,t,e){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),e.update(l,i,1)}function o(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),e.update(l,i,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let f=0;for(let u=0;u<h;u++)f+=l[u];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Fx(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==hi&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let b=x===li&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Un&&x!==jn&&!b&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Zt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:y,maxSamples:S,samples:w}}function Ox(n){let t=this,e=null,i=0,s=!1,r=!1,o=new kn,a=new Qt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||i!==0||s;return s=f,i=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){let p=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,g=n.get(d);if(!s||p===null||p.length===0||r&&!m)r?h(null):l();else{let v=r?0:i,M=v*4,y=g.clippingState||null;c.value=y,y=h(p,f,M,u);for(let S=0;S!==M;++S)y[S]=e[S];g.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,f,u,p){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=c.value,p!==!0||m===null){let g=u+_*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,y=u;M!==_;++M,y+=4)o.copy(d[M]).applyMatrix4(v,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var zo=class extends Vn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new so(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ie(5,5,5),r=new vi({name:"CubemapFromEquirect",uniforms:Ls(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:hn,blending:Ts});r.uniforms.tEquirect.value=e;let o=new L(s,r),a=e.minFilter;return e.minFilter===Oi&&(e.minFilter=Sn),new pr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},pf=256,Bx=3,zx=20,Of=256,Bf=16,Gx=3,kx=new D,Vx=new te,Mr=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new pr(1,10,null),this._boxMesh=new L(new ie(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=kx}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,f=c.autoClearColor,u=c.autoClearDepth,p=c.autoClearStencil,_=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(t.background=c.getClearColor(Vx));let m=new pr(i,s,h);return m.position.copy(a),m.update(c,t),c.autoClear=d,c.autoClearColor=f,c.autoClearDepth=u,c.autoClearStencil=p,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_f(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(pf,Ih(t))}_fromTexture(t,e){t.mapping===Cs||t.mapping===xr?this._setSize(t.image.length===0?pf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=mf(t,!1,!1),i=Math.log2(t)-Bx;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=mf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Cs||t.mapping===xr?(this._cubemapMaterial===null&&(this._cubemapMaterial=_f()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Hx(),this._integrationMaterial=Wx());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Bf);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-Gx)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(Of*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Xx());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function mf(n,t,e){return new zo(n,{minFilter:Oi,generateMipmaps:t,type:li,colorSpace:$r,depthBuffer:e})}function Go(n,t,e){return new vi({name:n,uniforms:t,vertexShader:ce.cube_vert,fragmentShader:e,side:hn,blending:Ts,depthTest:!1,depthWrite:!1})}function Hx(){return Go("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Of}u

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
	`)}function Wx(){return Go("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Bf}},`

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
	`)}function Xx(){return Go("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${zx}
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
	`)}function gf(){return Go("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function _f(){return Go("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function qx(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,u=!1){return f==null?null:u?o(f):r(f)}function r(f){if(f&&f.isTexture){let u=f.mapping;if(u===lc||u===hc)if(t.has(f)){let p=t.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let _=new zo(p.height);return _.fromEquirectangularTexture(n,f),t.set(f,_),f.addEventListener("dispose",l),a(_.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let u=f.mapping,p=u===lc||u===hc,_=u===Cs||u===xr;if(p||_){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new Mr(n)),m=p?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let v=f.image;return p&&v&&v.height>0||_&&v&&c(v)?(i===null&&(i=new Mr(n)),m=p?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,u){return u===lc?f.mapping=Cs:u===hc&&(f.mapping=xr),f}function c(f){let u=0,p=6;for(let _=0;_<p;_++)f[_]!==void 0&&u++;return u===p}function l(f){let u=f.target;u.removeEventListener("dispose",l);let p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function h(f){let u=f.target;u.removeEventListener("dispose",h);let p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function Yx(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ms("WebGLRenderer: "+i+" extension not supported."),s}}}function Zx(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(p){let _=p.attributes;for(let m in _)t.update(_[m],n.ARRAY_BUFFER)}function d(p){let _=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=_!==null?_.array.length:m.array.length/3-1,M=m.count>=65535?no:eo,y=new M(Math.ceil(v/3)*6,1),S=y.array;if(_!==null){let x=_.array;g=_.version;for(let b=0,R=0;b<v;b+=3){let E=x[b+0],T=x[b+1],N=x[b+2];S[R++]=E,S[R++]=T,S[R++]=T,S[R++]=N,S[R++]=N,S[R++]=E}}else{g=m.version;for(let x=0,b=0;x<v;x+=3){let R=x+0,E=x+1,T=x+2;S[b++]=R,S[b++]=E,S[b++]=E,S[b++]=T,S[b++]=T,S[b++]=R}}y.version=g;let w=r.get(p);w&&t.remove(w),r.set(p,y)}function f(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&d(p)}else d(p);return r.get(p)}function u(){for(let p in s){let _=s[p].deref();_!==void 0&&c(_)}}return{get:l,update:h,getWireframeAttribute:f,dispose:u}}function Jx(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){n.drawElements(i,f,r,d*o),e.update(f,i,1)}function l(d,f,u){u!==0&&(n.drawElementsInstanced(i,f,r,d*o,u),e.update(f,i,u))}function h(d,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,u);let _=0;for(let m=0;m<u;m++)_+=f[m];e.update(_,i,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Kx(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:Kt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function $x(n,t,e){let i=new WeakMap,s=new Oe;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==d){let R=function(){x.dispose(),i.delete(a),a.removeEventListener("dispose",R)};f!==void 0&&f.texture.dispose();let u=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],M=0;u===!0&&(M=1),p===!0&&(M=2),_===!0&&(M=3);let y=a.attributes.position.count*M,S=1;y>t.maxTextureSize&&(S=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let w=new Float32Array(y*S*4*d),x=new to(w,y,S,d);x.type=jn,x.needsUpdate=!0;let b=M*4;for(let E=0;E<d;E++){let T=m[E],N=g[E],F=v[E],P=y*S*4*E;for(let O=0;O<T.count;O++){let U=O*b;u===!0&&(s.fromBufferAttribute(T,O),w[P+U+0]=s.x,w[P+U+1]=s.y,w[P+U+2]=s.z,w[P+U+3]=0),p===!0&&(s.fromBufferAttribute(N,O),w[P+U+4]=s.x,w[P+U+5]=s.y,w[P+U+6]=s.z,w[P+U+7]=0),_===!0&&(s.fromBufferAttribute(F,O),w[P+U+8]=s.x,w[P+U+9]=s.y,w[P+U+10]=s.z,w[P+U+11]=F.itemSize===4?s.w:1)}}f={count:d,texture:x,size:new lt(y,S)},i.set(a,f),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let u=0;for(let _=0;_<l.length;_++)u+=l[_];let p=a.morphTargetsRelative?1:1-u;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function jx(n,t,e,i,s){let r=new WeakMap;function o(l){let h=s.render.frame,d=l.geometry,f=t.get(l,d);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let u=l.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return f}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Qx={[dh]:"LINEAR_TONE_MAPPING",[fh]:"REINHARD_TONE_MAPPING",[ph]:"CINEON_TONE_MAPPING",[Ro]:"ACES_FILMIC_TONE_MAPPING",[gh]:"AGX_TONE_MAPPING",[_h]:"NEUTRAL_TONE_MAPPING",[mh]:"CUSTOM_TONE_MAPPING"};function t1(n,t,e,i,s,r){let o=new Vn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new xe;h.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Xt([0,2,0,0,2,0],2));let d=new Ya({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new L(h,d),u=new wo(-1,1,1,-1,0,1),p=null,_=null,m=!1,g,v=null,M=[],y=!1;this.setSize=function(S,w){o.setSize(S,w),a!==null&&a.setSize(S,w),c!==null&&c.setSize(S,w);for(let x=0;x<M.length;x++){let b=M[x];b.setSize&&b.setSize(S,w)}},this.setEffects=function(S){M=S,y=M.length>0&&M[0].isRenderPass===!0;let w=o.width,x=o.height;M.length>0&&a===null&&(a=new Vn(w,x,{type:li,depthBuffer:!1,stencilBuffer:!1}),c=new Vn(w,x,{type:li,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&M.some(R=>R.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&l===null&&(l=new Ni(w,x),r===!0&&(l.format=Bi,l.type=Ps)),o.dispose(),o.depthTexture=b?l:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let R=0;R<M.length;R++){let E=M[R];E.setSize&&E.setSize(w,x),b&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(l)}},this.begin=function(S,w){if(m||S.toneMapping===yi&&M.length===0)return!1;if(v=w,w!==null){let x=w.width,b=w.height;(o.width!==x||o.height!==b)&&this.setSize(x,b)}return y===!1&&S.setRenderTarget(o),g=S.toneMapping,S.toneMapping=yi,!0},this.hasRenderPass=function(){return y},this.end=function(S,w){S.toneMapping=g,m=!0;let x=o,b=a;for(let R=0;R<M.length;R++){let E=M[R];E.enabled!==!1&&(E.render(S,b,x,w),E.needsSwap!==!1&&(x=b,b=b===a?c:a))}if(p!==S.outputColorSpace||_!==S.toneMapping){p=S.outputColorSpace,_=S.toneMapping,d.defines={},_e.getTransfer(p)===we&&(d.defines.SRGB_TRANSFER="");let R=Qx[_];R&&(d.defines[R]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,S.setRenderTarget(v),S.render(f,u),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var zf=new bn,Gf=new Ni(1,1),kf=new oo(1),Vf=new to,Hf=new Ga,Wf=new so,xf=[],vf=[],yf=new Float32Array(16),Mf=new Float32Array(9),Sf=new Float32Array(4);function Sr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=xf[s];if(r===void 0&&(r=new Float32Array(s),xf[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function tn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function en(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Qc(n,t){let e=vf[t];e===void 0&&(e=new Int32Array(t),vf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function e1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function n1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;n.uniform2fv(this.addr,t),en(e,t)}}function i1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(tn(e,t))return;n.uniform3fv(this.addr,t),en(e,t)}}function s1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;n.uniform4fv(this.addr,t),en(e,t)}}function r1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(tn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),en(e,t)}else{if(tn(e,i))return;Sf.set(i),n.uniformMatrix2fv(this.addr,!1,Sf),en(e,i)}}function o1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(tn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),en(e,t)}else{if(tn(e,i))return;Mf.set(i),n.uniformMatrix3fv(this.addr,!1,Mf),en(e,i)}}function a1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(tn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),en(e,t)}else{if(tn(e,i))return;yf.set(i),n.uniformMatrix4fv(this.addr,!1,yf),en(e,i)}}function c1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function l1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;n.uniform2iv(this.addr,t),en(e,t)}}function h1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;n.uniform3iv(this.addr,t),en(e,t)}}function u1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;n.uniform4iv(this.addr,t),en(e,t)}}function d1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function f1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;n.uniform2uiv(this.addr,t),en(e,t)}}function p1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;n.uniform3uiv(this.addr,t),en(e,t)}}function m1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;n.uniform4uiv(this.addr,t),en(e,t)}}function tl(n){return n.version===0&&(n.compareFunction=Th,n.needsUpdate=!0),n}function g1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=tl(Gf):r=zf,e.setTexture2D(t||r,s)}function _1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Hf,s)}function x1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=tl(kf):r=Wf,e.setTextureCube(t||r,s)}function v1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Vf,s)}function y1(n){switch(n){case 5126:return e1;case 35664:return n1;case 35665:return i1;case 35666:return s1;case 35674:return r1;case 35675:return o1;case 35676:return a1;case 5124:case 35670:return c1;case 35667:case 35671:return l1;case 35668:case 35672:return h1;case 35669:case 35673:return u1;case 5125:return d1;case 36294:return f1;case 36295:return p1;case 36296:return m1;case 35678:case 36198:case 36298:case 36306:case 35682:return g1;case 35679:case 36299:case 36307:return _1;case 35680:case 36300:case 36308:case 36293:return x1;case 36289:case 36303:case 36311:case 36292:return v1}}function M1(n,t){n.uniform1fv(this.addr,t)}function S1(n,t){let e=Sr(t,this.size,2);n.uniform2fv(this.addr,e)}function b1(n,t){let e=Sr(t,this.size,3);n.uniform3fv(this.addr,e)}function w1(n,t){let e=Sr(t,this.size,4);n.uniform4fv(this.addr,e)}function E1(n,t){let e=Sr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function A1(n,t){let e=Sr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function T1(n,t){let e=Sr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function R1(n,t){n.uniform1iv(this.addr,t)}function C1(n,t){n.uniform2iv(this.addr,t)}function P1(n,t){n.uniform3iv(this.addr,t)}function I1(n,t){n.uniform4iv(this.addr,t)}function L1(n,t){n.uniform1uiv(this.addr,t)}function D1(n,t){n.uniform2uiv(this.addr,t)}function N1(n,t){n.uniform3uiv(this.addr,t)}function U1(n,t){n.uniform4uiv(this.addr,t)}function F1(n,t,e){let i=this.cache,s=t.length,r=Qc(e,s);tn(i,r)||(n.uniform1iv(this.addr,r),en(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=tl(Gf):o=zf;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function O1(n,t,e){let i=this.cache,s=t.length,r=Qc(e,s);tn(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Hf,r[o])}function B1(n,t,e){let i=this.cache,s=t.length,r=Qc(e,s);tn(i,r)||(n.uniform1iv(this.addr,r),en(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=tl(kf):o=Wf;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function z1(n,t,e){let i=this.cache,s=t.length,r=Qc(e,s);tn(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Vf,r[o])}function G1(n){switch(n){case 5126:return M1;case 35664:return S1;case 35665:return b1;case 35666:return w1;case 35674:return E1;case 35675:return A1;case 35676:return T1;case 5124:case 35670:return R1;case 35667:case 35671:return C1;case 35668:case 35672:return P1;case 35669:case 35673:return I1;case 5125:return L1;case 36294:return D1;case 36295:return N1;case 36296:return U1;case 35678:case 36198:case 36298:case 36306:case 35682:return F1;case 35679:case 36299:case 36307:return O1;case 35680:case 36300:case 36308:case 36293:return B1;case 36289:case 36303:case 36311:case 36292:return z1}}var Xh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=y1(e.type)}},qh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=G1(e.type)}},Yh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Hh=/(\w+)(\])?(\[|\.)?/g;function bf(n,t){n.seq.push(t),n.map[t.id]=t}function k1(n,t,e){let i=n.name,s=i.length;for(Hh.lastIndex=0;;){let r=Hh.exec(i),o=Hh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){bf(e,l===void 0?new Xh(a,n,t):new qh(a,n,t));break}else{let d=e.map[a];d===void 0&&(d=new Yh(a),bf(e,d)),e=d}}}var yr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);k1(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function wf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var V1=37297,H1=0;function W1(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Ef=new Qt;function X1(n){_e._getMatrix(Ef,_e.workingColorSpace,n);let t=`mat3( ${Ef.elements.map(e=>e.toFixed(4))} )`;switch(_e.getTransfer(n)){case jr:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return Zt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Af(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+W1(n.getShaderSource(t),a)}else return r}function q1(n,t){let e=X1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Y1={[dh]:"Linear",[fh]:"Reinhard",[ph]:"Cineon",[Ro]:"ACESFilmic",[gh]:"AgX",[_h]:"Neutral",[mh]:"Custom"};function Z1(n,t){let e=Y1[t];return e===void 0?(Zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var $c=new D;function J1(){_e.getLuminanceCoefficients($c);let n=$c.x.toFixed(4),t=$c.y.toFixed(4),e=$c.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function K1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bo).join(`
`)}function $1(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function j1(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Bo(n){return n!==""}function Tf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Rf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Q1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zh(n){return n.replace(Q1,tv)}function tv(n,t){let e=ce[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Zh(e)}var ev=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cf(n){return n.replace(ev,nv)}function nv(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Pf(n){let t=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var iv={[To]:"SHADOWMAP_TYPE_PCF",[gr]:"SHADOWMAP_TYPE_VSM"};function sv(n){return iv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var rv={[xr]:"ENVMAP_MODE_REFRACTION"};function ov(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":rv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var av={[cc]:"ENVMAP_BLENDING_MULTIPLY",[kd]:"ENVMAP_BLENDING_MIX",[Vd]:"ENVMAP_BLENDING_ADD"};function cv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":av[n.combine]||"ENVMAP_BLENDING_NONE"}function lv(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=sv(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ov(e),d=cv(e),f=K1(e),u=$1(r),p=s.createProgram(),_,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Bo).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Bo).join(`
`),m.length>0&&(m+=`
`)):(_=[Pf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bo).join(`
`),m=[Pf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==yi?"#define TONE_MAPPING":"",e.toneMapping!==yi?ce.tonemapping_pars_fragment:"",e.toneMapping!==yi?Z1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,q1("linearToOutputTexel",e.outputColorSpace),J1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Bo).join(`
`)),o=Zh(o),o=Tf(o,e),o=Rf(o,e),a=Zh(a),a=Tf(a,e),a=Rf(a,e),o=Cf(o),a=Cf(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===Rh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Rh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+_+o,M=g+m+a,y=wf(s,s.VERTEX_SHADER,v),S=wf(s,s.FRAGMENT_SHADER,M);s.attachShader(p,y),s.attachShader(p,S),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(E){if(n.debug.checkShaderErrors){let T=s.getProgramInfoLog(p)||"",N=s.getShaderInfoLog(y)||"",F=s.getShaderInfoLog(S)||"",P=T.trim(),O=N.trim(),U=F.trim(),B=!0,Y=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,y,S);else{let z=Af(s,y,"vertex"),W=Af(s,S,"fragment");Kt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+P+`
`+z+`
`+W)}else P!==""?Zt("WebGLProgram: Program Info Log:",P):(O===""||U==="")&&(Y=!1);Y&&(E.diagnostics={runnable:B,programLog:P,vertexShader:{log:O,prefix:_},fragmentShader:{log:U,prefix:m}})}s.deleteShader(y),s.deleteShader(S),x=new yr(s,p),b=j1(s,p)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,V1)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=H1++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=S,this}var hv=0,Jh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Kh(t),e.set(t,i)),i}},Kh=class{constructor(t){this.id=hv++,this.code=t,this.usedTimes=0}};function uv(n){return n===rs||n===No||n===Uo}function dv(n,t,e,i,s,r){let o=new ar,a=new Jh,c=new Set,l=[],h=new Map,d=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(x){return c.add(x),x===0?"uv":`uv${x}`}function p(x,b,R,E,T,N){let F=E.fog,P=T.geometry,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?E.environment:null,U=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,B=t.get(x.envMap||O,U),Y=f[x.type],z=i.precision;x.precision!==null&&(z=i.getMaxPrecision(x.precision),z!==x.precision&&Zt("WebGLProgram.getParameters:",x.precision,"not supported, using",z,"instead."));let W=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,k=W!==void 0?W.length:0,Q=0;P.morphAttributes.position!==void 0&&(Q=1),P.morphAttributes.normal!==void 0&&(Q=2),P.morphAttributes.color!==void 0&&(Q=3);let ct,q,$,ot;if(Y){let Pt=Si[Y];ct=Pt.vertexShader,q=Pt.fragmentShader}else{ct=x.vertexShader,q=x.fragmentShader;let Pt=a.getVertexShaderStage(x),Ee=a.getFragmentShaderStage(x);a.update(x,Pt,Ee),$=Pt.id,ot=Ee.id}let dt=n.getRenderTarget(),at=n.state.buffers.depth.getReversed(),St=T.isInstancedMesh===!0,Wt=T.isBatchedMesh===!0,Ct=!!x.map,Rt=!!x.matcap,Vt=!!B,nt=Vt&&B.isPMREMTexture===!0,ht=!!x.aoMap,mt=!!x.lightMap,Dt=!!x.bumpMap&&x.wireframe===!1,bt=!!x.normalMap,$t=!!x.displacementMap,zt=!!x.emissiveMap,oe=!!x.metalnessMap,de=!!x.roughnessMap,Me=x.anisotropy>0,H=x.clearcoat>0,Ze=x.diffuseRoughness>0,fe=x.dispersion>0,Te=x.retroreflectivity>0,Et=x.iridescence>0,Ve=x.sheen>0,Yt=x.transmission>0,jt=Me&&!!x.anisotropyMap,I=H&&!!x.clearcoatMap,A=H&&!!x.clearcoatNormalMap,J=H&&!!x.clearcoatRoughnessMap,ut=Ze&&!!x.diffuseRoughnessMap,rt=Et&&!!x.iridescenceMap,_t=Et&&!!x.iridescenceThicknessMap,At=Ve&&!!x.sheenColorMap,et=Ve&&!!x.sheenRoughnessMap,it=!!x.specularMap,yt=!!x.specularColorMap,G=!!x.specularIntensityMap,st=Yt&&!!x.transmissionMap,tt=Yt&&!!x.thicknessMap,Mt=!!x.gradientMap,pt=!!x.alphaMap,xt=x.alphaTest>0,Ht=!!x.alphaHash,ae=!!x.extensions,ft=yi;x.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(ft=n.toneMapping);let qt=nt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,se={shaderID:Y,shaderType:x.type,shaderName:x.name,vertexShader:ct,fragmentShader:q,defines:x.defines,customVertexShaderID:$,customFragmentShaderID:ot,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:z,batching:Wt,batchingColor:Wt&&T._colorsTexture!==null,instancing:St,instancingColor:St&&T.instanceColor!==null,instancingMorph:St&&T.morphTexture!==null,outputColorSpace:dt===null?n.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:_e.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ct,matcap:Rt,envMap:Vt,envMapMode:Vt&&B.mapping,envMapPMREM:nt,envMapMaxLod:nt?qt.length-1:null,envMapSize:nt?qt[0].width:null,aoMap:ht,lightMap:mt,bumpMap:Dt,normalMap:bt,displacementMap:$t,emissiveMap:zt,normalMapObjectSpace:bt&&x.normalMapType===Xd,normalMapTangentSpace:bt&&x.normalMapType===Fo,packedNormalMap:bt&&x.normalMapType===Fo&&uv(x.normalMap.format),metalnessMap:oe,roughnessMap:de,anisotropy:Me,anisotropyMap:jt,clearcoat:H,clearcoatMap:I,clearcoatNormalMap:A,clearcoatRoughnessMap:J,diffuseRoughness:Ze,diffuseRoughnessMap:ut,dispersion:fe,retroreflection:Te,iridescence:Et,iridescenceMap:rt,iridescenceThicknessMap:_t,sheen:Ve,sheenColorMap:At,sheenRoughnessMap:et,specularMap:it,specularColorMap:yt,specularIntensityMap:G,transmission:Yt,transmissionMap:st,thicknessMap:tt,gradientMap:Mt,opaque:x.transparent===!1&&x.blending===_r&&x.alphaToCoverage===!1,alphaMap:pt,alphaTest:xt,alphaHash:Ht,combine:x.combine,mapUv:Ct&&u(x.map.channel),aoMapUv:ht&&u(x.aoMap.channel),lightMapUv:mt&&u(x.lightMap.channel),bumpMapUv:Dt&&u(x.bumpMap.channel),normalMapUv:bt&&u(x.normalMap.channel),displacementMapUv:$t&&u(x.displacementMap.channel),emissiveMapUv:zt&&u(x.emissiveMap.channel),metalnessMapUv:oe&&u(x.metalnessMap.channel),roughnessMapUv:de&&u(x.roughnessMap.channel),anisotropyMapUv:jt&&u(x.anisotropyMap.channel),clearcoatMapUv:I&&u(x.clearcoatMap.channel),clearcoatNormalMapUv:A&&u(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&u(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ut&&u(x.diffuseRoughnessMap.channel),iridescenceMapUv:rt&&u(x.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&u(x.iridescenceThicknessMap.channel),sheenColorMapUv:At&&u(x.sheenColorMap.channel),sheenRoughnessMapUv:et&&u(x.sheenRoughnessMap.channel),specularMapUv:it&&u(x.specularMap.channel),specularColorMapUv:yt&&u(x.specularColorMap.channel),specularIntensityMapUv:G&&u(x.specularIntensityMap.channel),transmissionMapUv:st&&u(x.transmissionMap.channel),thicknessMapUv:tt&&u(x.thicknessMap.channel),alphaMapUv:pt&&u(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(bt||Me),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!P.attributes.uv&&(Ct||pt),fog:!!F,useFog:x.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&bt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:at,skinning:T.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:Q,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:N.filter(Pt=>Pt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:ft,decodeVideoTexture:Ct&&x.map.isVideoTexture===!0&&_e.getTransfer(x.map.colorSpace)===we,decodeVideoTextureEmissive:zt&&x.emissiveMap.isVideoTexture===!0&&_e.getTransfer(x.emissiveMap.colorSpace)===we,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===An,flipSided:x.side===hn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ae&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&x.extensions.multiDraw===!0||Wt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return se.vertexUv1s=c.has(1),se.vertexUv2s=c.has(2),se.vertexUv3s=c.has(3),c.clear(),se}function _(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)b.push(R),b.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(m(b,x),g(b,x),b.push(n.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function m(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function g(x,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function v(x){let b=f[x.type],R;if(b){let E=Si[b];R=uf.clone(E.uniforms)}else R=x.uniforms;return R}function M(x,b){let R=h.get(b);return R!==void 0?++R.usedTimes:(R=new lv(n,b,x,s),l.push(R),h.set(b,R)),R}function y(x){if(--x.usedTimes===0){let b=l.indexOf(x);l[b]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function S(x){a.remove(x)}function w(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:v,acquireProgram:M,releaseProgram:y,releaseShaderCache:S,programs:l,dispose:w}}function fv(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function pv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function If(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Lf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function a(f,u,p,_,m,g){let v=n[t];return v===void 0?(v={id:f.id,object:f,geometry:u,material:p,materialVariant:o(f),groupOrder:_,renderOrder:f.renderOrder,z:m,group:g},n[t]=v):(v.id=f.id,v.object=f,v.geometry=u,v.material=p,v.materialVariant=o(f),v.groupOrder=_,v.renderOrder=f.renderOrder,v.z=m,v.group=g),t++,v}function c(f,u,p,_,m,g,v){v.reversedDepth===!0&&(m=-m);let M=a(f,u,p,_,m,g);p.transmission>0?i.push(M):p.transparent===!0?s.push(M):e.push(M)}function l(f,u,p,_,m,g){let v=a(f,u,p,_,m,g);p.transmission>0?i.unshift(v):p.transparent===!0?s.unshift(v):e.unshift(v)}function h(f,u){e.length>1&&e.sort(f||pv),i.length>1&&i.sort(u||If),s.length>1&&s.sort(u||If)}function d(){for(let f=t,u=n.length;f<u;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:d,sort:h}}function mv(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Lf,n.set(i,[o])):s>=r.length?(o=new Lf,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function gv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new D,color:new te};break;case"SpotLight":e={position:new D,direction:new D,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new te,groundColor:new te};break;case"RectAreaLight":e={color:new te,position:new D,halfWidth:new D,halfHeight:new D};break}return n[t.id]=e,e}}}function _v(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var xv=0;function vv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function yv(n){let t=new gv,e=_v(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new D);let s=new D,r=new ve,o=new ve;function a(l){let h=0,d=0,f=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let u=0,p=0,_=0,m=0,g=0,v=0,M=0,y=0,S=0,w=0,x=0,b=0,R=0,E=0;l.sort(vv);for(let N=0,F=l.length;N<F;N++){let P=l[N],O=P.color,U=P.intensity,B=P.distance,Y=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===rs?Y=P.shadow.map.texture:Y=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=O.r*U,d+=O.g*U,f+=O.b*U;else if(P.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(P.sh.coefficients[z],U);E++}else if(P.isSunLight){let z=t.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let W=P.shadow,k=e.get(P);k.shadowIntensity=W.intensity,k.shadowBias=W.bias,k.shadowNormalBias=W.normalBias,k.shadowRadius=W.radius,k.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[p]=k,i.sunShadowMap[p]=Y;let Q=W.getViewportCount();for(let ct=0;ct<Q;ct++)i.sunShadowMatrix[_+ct]=W.getMatrix(ct),i.sunShadowCascade[_+ct]=W._cascadeData[ct];_+=Q,p++}i.sun[u]=z,u++}else if(P.isDirectionalLight){let z=t.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let W=P.shadow,k=e.get(P);k.shadowIntensity=W.intensity,k.shadowBias=W.bias,k.shadowNormalBias=W.normalBias,k.shadowRadius=W.radius,k.shadowMapSize=W.mapSize,i.directionalShadow[m]=k,i.directionalShadowMap[m]=Y,i.directionalShadowMatrix[m]=P.shadow.matrix,S++}i.directional[m]=z,m++}else if(P.isSpotLight){let z=t.get(P);z.position.setFromMatrixPosition(P.matrixWorld),z.color.copy(O).multiplyScalar(U),z.distance=B,z.coneCos=Math.cos(P.angle),z.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),z.decay=P.decay,i.spot[v]=z;let W=P.shadow;if(P.map&&(i.spotLightMap[b]=P.map,b++,W.updateMatrices(P),P.castShadow&&R++),i.spotLightMatrix[v]=W.matrix,P.castShadow){let k=e.get(P);k.shadowIntensity=W.intensity,k.shadowBias=W.bias,k.shadowNormalBias=W.normalBias,k.shadowRadius=W.radius,k.shadowMapSize=W.mapSize,i.spotShadow[v]=k,i.spotShadowMap[v]=Y,x++}v++}else if(P.isRectAreaLight){let z=t.get(P);z.color.copy(O).multiplyScalar(U),z.halfWidth.set(P.width*.5,0,0),z.halfHeight.set(0,P.height*.5,0),i.rectArea[M]=z,M++}else if(P.isPointLight){let z=t.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity),z.distance=P.distance,z.decay=P.decay,P.castShadow){let W=P.shadow,k=e.get(P);k.shadowIntensity=W.intensity,k.shadowBias=W.bias,k.shadowNormalBias=W.normalBias,k.shadowRadius=W.radius,k.shadowMapSize=W.mapSize,k.shadowCameraNear=W.camera.near,k.shadowCameraFar=W.camera.far,i.pointShadow[g]=k,i.pointShadowMap[g]=Y,i.pointShadowMatrix[g]=P.shadow.matrix,w++}i.point[g]=z,g++}else if(P.isHemisphereLight){let z=t.get(P);z.skyColor.copy(P.color).multiplyScalar(U),z.groundColor.copy(P.groundColor).multiplyScalar(U),i.hemi[y]=z,y++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=It.LTC_FLOAT_1,i.rectAreaLTC2=It.LTC_FLOAT_2):(i.rectAreaLTC1=It.LTC_HALF_1,i.rectAreaLTC2=It.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=f;let T=i.hash;(T.sunLength!==u||T.directionalLength!==m||T.pointLength!==g||T.spotLength!==v||T.rectAreaLength!==M||T.hemiLength!==y||T.numSunShadows!==p||T.numDirectionalShadows!==S||T.numPointShadows!==w||T.numSpotShadows!==x||T.numSpotMaps!==b||T.numLightProbes!==E)&&(i.sun.length=u,i.directional.length=m,i.spot.length=v,i.rectArea.length=M,i.point.length=g,i.hemi.length=y,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+b-R,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=E,T.sunLength=u,T.directionalLength=m,T.pointLength=g,T.spotLength=v,T.rectAreaLength=M,T.hemiLength=y,T.numSunShadows=p,T.numDirectionalShadows=S,T.numPointShadows=w,T.numSpotShadows=x,T.numSpotMaps=b,T.numLightProbes=E,i.version=xv++)}function c(l,h){let d=0,f=0,u=0,p=0,_=0,m=0,g=h.matrixWorldInverse;for(let v=0,M=l.length;v<M;v++){let y=l[v];if(y.isSunLight){let S=i.sun[d];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(g),d++}else if(y.isDirectionalLight){let S=i.directional[f];S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),f++}else if(y.isSpotLight){let S=i.spot[p];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let S=i.rectArea[_];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),S.halfWidth.set(y.width*.5,0,0),S.halfHeight.set(0,y.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),_++}else if(y.isPointLight){let S=i.point[u];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(g),u++}else if(y.isHemisphereLight){let S=i.hemi[m];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(g),m++}}}return{setup:a,setupView:c,state:i}}function Df(n){let t=new yv(n),e=[],i=[],s=[];function r(d){h.camera=d,e.length=0,i.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):e.push(d)}function a(d){i.push(d)}function c(){t.setup(e),s.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function l(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function Mv(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Df(n),t.set(s,[a])):r>=o.length?(a=new Df(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Sv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bv=`uniform sampler2D shadow_pass;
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
}`,wv=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],Ev=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Nf=new ve,Oo=new D,Wh=new D;function Av(n,t,e){let i=new ji,s=new lt,r=new lt,o=new Oe,a=new Za,c=new Ja,l={},h=e.maxTextureSize,d={[ss]:hn,[hn]:ss,[An]:An},f=new vi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:Sv,fragmentShader:bv}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let p=new xe;p.setAttribute("position",new Ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new L(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=To;let g=this.type;this.render=function(w,x,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Sd&&(Zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=To);let R=n.getRenderTarget(),E=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),N=n.state;N.setBlending(Ts),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let F=g!==this.type;F&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(O=>O.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,O=w.length;P<O;P++){let U=w[P],B=U.shadow;if(B===void 0){Zt("WebGLShadowMap:",U,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let Y=B.getFrameExtents();s.multiply(Y),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,B.mapSize.y=r.y));let z=n.state.buffers.depth.getReversed();if(B.camera._reversedDepth=z,B.map===null||F===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===gr){if(U.isPointLight){Zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Vn(s.x,s.y,{format:rs,type:li,minFilter:Sn,magFilter:Sn,generateMipmaps:!1}),B.map.texture.name=U.name+".shadowMap",B.map.depthTexture=new Ni(s.x,s.y,jn),B.map.depthTexture.name=U.name+".shadowMapDepth",B.map.depthTexture.format=Li,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=an,B.map.depthTexture.magFilter=an}else U.isPointLight?(B.map=new zo(s.x),B.map.depthTexture=new oo(s.x,ci)):(B.map=new Vn(s.x,s.y),B.map.depthTexture=new Ni(s.x,s.y,ci)),B.map.depthTexture.name=U.name+".shadowMap",B.map.depthTexture.format=Li,this.type===To?(B.map.depthTexture.compareFunction=z?Ah:Eh,B.map.depthTexture.minFilter=Sn,B.map.depthTexture.magFilter=Sn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=an,B.map.depthTexture.magFilter=an);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let W=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();U.isPointLight!==!0&&B.updateMatrices(U,b);let k=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:b.layers;for(let Q=0;Q<W;Q++){let ct=B.getCamera(Q);if(U.isPointLight){let q=B.camera,$=B.matrix,ot=U.distance||q.far;ot!==q.far&&(q.far=ot,q.updateProjectionMatrix()),Oo.setFromMatrixPosition(U.matrixWorld),q.position.copy(Oo),Wh.copy(q.position),Wh.add(wv[Q]),q.up.copy(Ev[Q]),q.lookAt(Wh),q.updateMatrixWorld(),$.makeTranslation(-Oo.x,-Oo.y,-Oo.z),Nf.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Nf,q.coordinateSystem,q.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)n.setRenderTarget(B.map,Q),n.clear();else{Q===0&&(n.setRenderTarget(B.map),n.clear());let q=B.getViewport(Q);o.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),N.viewport(o)}i=B.getFrustum(Q),y(x,b,ct,U,k,this.type)}B.isPointLightShadow!==!0&&this.type===gr&&v(B,b),B.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(R,E,T)};function v(w,x){let b=t.update(_);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,u.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),w.mapPass===null?w.mapPass=new Vn(s.x,s.y,{format:rs,type:li}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(x,null,b,f,_,null),u.uniforms.shadow_pass.value=w.mapPass.texture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(x,null,b,u,_,null)}function M(w,x,b,R){let E=null,T=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(T!==void 0)E=T;else if(E=b.isPointLight===!0?c:a,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let N=E.uuid,F=x.uuid,P=l[N];P===void 0&&(P={},l[N]=P);let O=P[F];O===void 0&&(O=E.clone(),P[F]=O,x.addEventListener("dispose",S)),E=O}if(E.visible=x.visible,E.wireframe=x.wireframe,R===gr?E.side=x.shadowSide!==null?x.shadowSide:x.side:E.side=x.shadowSide!==null?x.shadowSide:d[x.side],E.alphaMap=x.alphaMap,E.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,E.map=x.map,E.clipShadows=x.clipShadows,E.clippingPlanes=x.clippingPlanes,E.clipIntersection=x.clipIntersection,E.displacementMap=x.displacementMap,E.displacementScale=x.displacementScale,E.displacementBias=x.displacementBias,E.wireframeLinewidth=x.wireframeLinewidth,E.linewidth=x.linewidth,b.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let N=n.properties.get(E);N.light=b}return E}function y(w,x,b,R,E,T){if(w.visible===!1)return;if(w.layers.test(E)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&T===gr)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let P=t.update(w),O=w.material;if(Array.isArray(O)){let U=P.groups;for(let B=0,Y=U.length;B<Y;B++){let z=U[B],W=O[z.materialIndex];if(W&&W.visible){let k=M(w,W,R,T);w.onBeforeShadow(n,w,x,b,P,k,z),n.renderBufferDirect(b,null,P,k,w,z),w.onAfterShadow(n,w,x,b,P,k,z)}}}else if(O.visible){let U=M(w,O,R,T);w.onBeforeShadow(n,w,x,b,P,U,null),n.renderBufferDirect(b,null,P,U,w,null),w.onAfterShadow(n,w,x,b,P,U,null)}}let F=w.children;for(let P=0,O=F.length;P<O;P++)y(F[P],x,b,R,E,T)}function S(w){w.target.removeEventListener("dispose",S);for(let b in l){let R=l[b],E=w.target.uuid;E in R&&(R[E].dispose(),delete R[E])}}}function Tv(n,t){function e(){let G=!1,st=new Oe,tt=null,Mt=new Oe(0,0,0,0);return{setMask:function(pt){tt!==pt&&!G&&(n.colorMask(pt,pt,pt,pt),tt=pt)},setLocked:function(pt){G=pt},setClear:function(pt,xt,Ht,ae,ft){ft===!0&&(pt*=ae,xt*=ae,Ht*=ae),st.set(pt,xt,Ht,ae),Mt.equals(st)===!1&&(n.clearColor(pt,xt,Ht,ae),Mt.copy(st))},reset:function(){G=!1,tt=null,Mt.set(-1,0,0,0)}}}function i(){let G=!1,st=!1,tt=null,Mt=null,pt=null;return{setReversed:function(xt){if(st!==xt){let Ht=t.get("EXT_clip_control");xt?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT),st=xt;let ae=pt;pt=null,this.setClear(ae)}},getReversed:function(){return st},setTest:function(xt){xt?at(n.DEPTH_TEST):St(n.DEPTH_TEST)},setMask:function(xt){tt!==xt&&!G&&(n.depthMask(xt),tt=xt)},setFunc:function(xt){if(st&&(xt=nf[xt]),Mt!==xt){switch(xt){case Ra:n.depthFunc(n.NEVER);break;case Ca:n.depthFunc(n.ALWAYS);break;case Pa:n.depthFunc(n.LESS);break;case nr:n.depthFunc(n.LEQUAL);break;case Ia:n.depthFunc(n.EQUAL);break;case La:n.depthFunc(n.GEQUAL);break;case Da:n.depthFunc(n.GREATER);break;case Na:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Mt=xt}},setLocked:function(xt){G=xt},setClear:function(xt){pt!==xt&&(pt=xt,st&&(xt=1-xt),n.clearDepth(xt))},reset:function(){G=!1,tt=null,Mt=null,pt=null,st=!1}}}function s(){let G=!1,st=null,tt=null,Mt=null,pt=null,xt=null,Ht=null,ae=null,ft=null;return{setTest:function(qt){G||(qt?at(n.STENCIL_TEST):St(n.STENCIL_TEST))},setMask:function(qt){st!==qt&&!G&&(n.stencilMask(qt),st=qt)},setFunc:function(qt,se,Pt){(tt!==qt||Mt!==se||pt!==Pt)&&(n.stencilFunc(qt,se,Pt),tt=qt,Mt=se,pt=Pt)},setOp:function(qt,se,Pt){(xt!==qt||Ht!==se||ae!==Pt)&&(n.stencilOp(qt,se,Pt),xt=qt,Ht=se,ae=Pt)},setLocked:function(qt){G=qt},setClear:function(qt){ft!==qt&&(n.clearStencil(qt),ft=qt)},reset:function(){G=!1,st=null,tt=null,Mt=null,pt=null,xt=null,Ht=null,ae=null,ft=null}}}let r=new e,o=new i,a=new s,c={},l=new WeakMap,h={},d={},f={},u=new WeakMap,p=[],_=null,m=!1,g=null,v=null,M=null,y=null,S=null,w=null,x=null,b=new te(0,0,0),R=0,E=!1,T=null,N=null,F=null,P=null,O=null,U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,Y=0,z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(z)[1]),B=Y>=1):z.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),B=Y>=2);let W=null,k={},Q=n.getParameter(n.SCISSOR_BOX),ct=n.getParameter(n.VIEWPORT),q=new Oe().fromArray(Q),$=new Oe().fromArray(ct);function ot(G,st,tt,Mt){let pt=new Uint8Array(4),xt=n.createTexture();n.bindTexture(G,xt),n.texParameteri(G,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(G,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ht=0;Ht<tt;Ht++)G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?n.texImage3D(st,0,n.RGBA,1,1,Mt,0,n.RGBA,n.UNSIGNED_BYTE,pt):n.texImage2D(st+Ht,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,pt);return xt}let dt={};dt[n.TEXTURE_2D]=ot(n.TEXTURE_2D,n.TEXTURE_2D,1),dt[n.TEXTURE_CUBE_MAP]=ot(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),dt[n.TEXTURE_2D_ARRAY]=ot(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),dt[n.TEXTURE_3D]=ot(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),at(n.DEPTH_TEST),o.setFunc(nr),Dt(!1),bt(oh),at(n.CULL_FACE),ht(Ts);function at(G){h[G]!==!0&&(n.enable(G),h[G]=!0)}function St(G){h[G]!==!1&&(n.disable(G),h[G]=!1)}function Wt(G,st){return f[G]!==st?(n.bindFramebuffer(G,st),f[G]=st,G===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=st),G===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=st),!0):!1}function Ct(G,st){let tt=p,Mt=!1;if(G){tt=u.get(st),tt===void 0&&(tt=[],u.set(st,tt));let pt=G.textures;if(tt.length!==pt.length||tt[0]!==n.COLOR_ATTACHMENT0){for(let xt=0,Ht=pt.length;xt<Ht;xt++)tt[xt]=n.COLOR_ATTACHMENT0+xt;tt.length=pt.length,Mt=!0}}else tt[0]!==n.BACK&&(tt[0]=n.BACK,Mt=!0);Mt&&n.drawBuffers(tt)}function Rt(G){return _!==G?(n.useProgram(G),_=G,!0):!1}let Vt={[Rs]:n.FUNC_ADD,[wd]:n.FUNC_SUBTRACT,[Ed]:n.FUNC_REVERSE_SUBTRACT};Vt[Ad]=n.MIN,Vt[Td]=n.MAX;let nt={[Rd]:n.ZERO,[Cd]:n.ONE,[Pd]:n.SRC_COLOR,[hh]:n.SRC_ALPHA,[Fd]:n.SRC_ALPHA_SATURATE,[Nd]:n.DST_COLOR,[Ld]:n.DST_ALPHA,[Id]:n.ONE_MINUS_SRC_COLOR,[uh]:n.ONE_MINUS_SRC_ALPHA,[Ud]:n.ONE_MINUS_DST_COLOR,[Dd]:n.ONE_MINUS_DST_ALPHA,[Od]:n.CONSTANT_COLOR,[Bd]:n.ONE_MINUS_CONSTANT_COLOR,[zd]:n.CONSTANT_ALPHA,[Gd]:n.ONE_MINUS_CONSTANT_ALPHA};function ht(G,st,tt,Mt,pt,xt,Ht,ae,ft,qt){if(G===Ts){m===!0&&(St(n.BLEND),m=!1);return}if(m===!1&&(at(n.BLEND),m=!0),G!==bd){if(G!==g||qt!==E){if((v!==Rs||S!==Rs)&&(n.blendEquation(n.FUNC_ADD),v=Rs,S=Rs),qt)switch(G){case _r:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ah:n.blendFunc(n.ONE,n.ONE);break;case ch:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case lh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Kt("WebGLState: Invalid blending: ",G);break}else switch(G){case _r:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ah:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ch:Kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lh:Kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Kt("WebGLState: Invalid blending: ",G);break}M=null,y=null,w=null,x=null,b.set(0,0,0),R=0,g=G,E=qt}return}pt=pt||st,xt=xt||tt,Ht=Ht||Mt,(st!==v||pt!==S)&&(n.blendEquationSeparate(Vt[st],Vt[pt]),v=st,S=pt),(tt!==M||Mt!==y||xt!==w||Ht!==x)&&(n.blendFuncSeparate(nt[tt],nt[Mt],nt[xt],nt[Ht]),M=tt,y=Mt,w=xt,x=Ht),(ae.equals(b)===!1||ft!==R)&&(n.blendColor(ae.r,ae.g,ae.b,ft),b.copy(ae),R=ft),g=G,E=!1}function mt(G,st){G.side===An?St(n.CULL_FACE):at(n.CULL_FACE);let tt=G.side===hn;st&&(tt=!tt),Dt(tt),G.blending===_r&&G.transparent===!1?ht(Ts):ht(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let Mt=G.stencilWrite;a.setTest(Mt),Mt&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),zt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?at(n.SAMPLE_ALPHA_TO_COVERAGE):St(n.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(G){T!==G&&(G?n.frontFace(n.CW):n.frontFace(n.CCW),T=G)}function bt(G){G!==yd?(at(n.CULL_FACE),G!==N&&(G===oh?n.cullFace(n.BACK):G===Md?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):St(n.CULL_FACE),N=G}function $t(G){G!==F&&(B&&n.lineWidth(G),F=G)}function zt(G,st,tt){G?(at(n.POLYGON_OFFSET_FILL),(P!==st||O!==tt)&&(P=st,O=tt,o.getReversed()&&(st=-st,tt=-tt),n.polygonOffset(st,tt))):St(n.POLYGON_OFFSET_FILL)}function oe(G){G?at(n.SCISSOR_TEST):St(n.SCISSOR_TEST)}function de(G){G===void 0&&(G=n.TEXTURE0+U-1),W!==G&&(n.activeTexture(G),W=G)}function Me(G,st,tt){tt===void 0&&(W===null?tt=n.TEXTURE0+U-1:tt=W);let Mt=k[tt];Mt===void 0&&(Mt={type:void 0,texture:void 0},k[tt]=Mt),(Mt.type!==G||Mt.texture!==st)&&(W!==tt&&(n.activeTexture(tt),W=tt),n.bindTexture(G,st||dt[G]),Mt.type=G,Mt.texture=st)}function H(){let G=k[W];G!==void 0&&G.type!==void 0&&(n.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function Ze(){try{n.compressedTexImage2D(...arguments)}catch(G){Kt("WebGLState:",G)}}function fe(){try{n.compressedTexImage3D(...arguments)}catch(G){Kt("WebGLState:",G)}}function Te(){try{n.texSubImage2D(...arguments)}catch(G){Kt("WebGLState:",G)}}function Et(){try{n.texSubImage3D(...arguments)}catch(G){Kt("WebGLState:",G)}}function Ve(){try{n.compressedTexSubImage2D(...arguments)}catch(G){Kt("WebGLState:",G)}}function Yt(){try{n.compressedTexSubImage3D(...arguments)}catch(G){Kt("WebGLState:",G)}}function jt(){try{n.texStorage2D(...arguments)}catch(G){Kt("WebGLState:",G)}}function I(){try{n.texStorage3D(...arguments)}catch(G){Kt("WebGLState:",G)}}function A(){try{n.texImage2D(...arguments)}catch(G){Kt("WebGLState:",G)}}function J(){try{n.texImage3D(...arguments)}catch(G){Kt("WebGLState:",G)}}function ut(G){return d[G]!==void 0?d[G]:n.getParameter(G)}function rt(G,st){d[G]!==st&&(n.pixelStorei(G,st),d[G]=st)}function _t(G){q.equals(G)===!1&&(n.scissor(G.x,G.y,G.z,G.w),q.copy(G))}function At(G){$.equals(G)===!1&&(n.viewport(G.x,G.y,G.z,G.w),$.copy(G))}function et(G,st){let tt=l.get(st);tt===void 0&&(tt=new WeakMap,l.set(st,tt));let Mt=tt.get(G);Mt===void 0&&(Mt=n.getUniformBlockIndex(st,G.name),n.uniformBlockBinding(st,Mt,Mt),tt.set(G,Mt))}function it(G,st,tt){let pt=l.get(st).get(G);c[pt]!==tt&&(n.bindBufferBase(n.UNIFORM_BUFFER,pt,tt),c[pt]=tt)}function yt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},W=null,k={},f={},c={},u=new WeakMap,p=[],_=null,m=!1,g=null,v=null,M=null,y=null,S=null,w=null,x=null,b=new te(0,0,0),R=0,E=!1,T=null,N=null,F=null,P=null,O=null,q.set(0,0,n.canvas.width,n.canvas.height),$.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:at,disable:St,bindFramebuffer:Wt,drawBuffers:Ct,useProgram:Rt,setBlending:ht,setMaterial:mt,setFlipSided:Dt,setCullFace:bt,setLineWidth:$t,setPolygonOffset:zt,setScissorTest:oe,activeTexture:de,bindTexture:Me,unbindTexture:H,compressedTexImage2D:Ze,compressedTexImage3D:fe,texImage2D:A,texImage3D:J,pixelStorei:rt,getParameter:ut,updateUBOMapping:et,uniformBlockBinding:it,texStorage2D:jt,texStorage3D:I,texSubImage2D:Te,texSubImage3D:Et,compressedTexSubImage2D:Ve,compressedTexSubImage3D:Yt,scissor:_t,viewport:At,reset:yt}}function Rv(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new lt,h=new WeakMap,d=new Set,f,u=new WeakMap,p=new Set,_=new FinalizationRegistry(I=>p.delete(I)),m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,A){return m?new OffscreenCanvas(I,A):Qr("canvas")}function v(I,A,J){let ut=1,rt=jt(I);if((rt.width>J||rt.height>J)&&(ut=J/Math.max(rt.width,rt.height)),ut<1)if(typeof HTMLImageElement!="undefined"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&I instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&I instanceof ImageBitmap||typeof VideoFrame!="undefined"&&I instanceof VideoFrame){let _t=Math.floor(ut*rt.width),At=Math.floor(ut*rt.height);f===void 0&&(f=g(_t,At));let et=A?g(_t,At):f;return et.width=_t,et.height=At,et.getContext("2d").drawImage(I,0,0,_t,At),Zt("WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+_t+"x"+At+")."),et}else return"data"in I&&Zt("WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),I;return I}function M(I){return I.generateMipmaps}function y(I){n.generateMipmap(I)}function S(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(I,A,J,ut,rt,_t=!1){if(I!==null){if(n[I]!==void 0)return n[I];Zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let At;ut&&(At=t.get("EXT_texture_norm16"),At||Zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=A;if(A===n.RED&&(J===n.FLOAT&&(et=n.R32F),J===n.HALF_FLOAT&&(et=n.R16F),J===n.UNSIGNED_BYTE&&(et=n.R8),J===n.UNSIGNED_SHORT&&At&&(et=At.R16_EXT),J===n.SHORT&&At&&(et=At.R16_SNORM_EXT)),A===n.RED_INTEGER&&(J===n.UNSIGNED_BYTE&&(et=n.R8UI),J===n.UNSIGNED_SHORT&&(et=n.R16UI),J===n.UNSIGNED_INT&&(et=n.R32UI),J===n.BYTE&&(et=n.R8I),J===n.SHORT&&(et=n.R16I),J===n.INT&&(et=n.R32I)),A===n.RG&&(J===n.FLOAT&&(et=n.RG32F),J===n.HALF_FLOAT&&(et=n.RG16F),J===n.UNSIGNED_BYTE&&(et=n.RG8),J===n.UNSIGNED_SHORT&&At&&(et=At.RG16_EXT),J===n.SHORT&&At&&(et=At.RG16_SNORM_EXT)),A===n.RG_INTEGER&&(J===n.UNSIGNED_BYTE&&(et=n.RG8UI),J===n.UNSIGNED_SHORT&&(et=n.RG16UI),J===n.UNSIGNED_INT&&(et=n.RG32UI),J===n.BYTE&&(et=n.RG8I),J===n.SHORT&&(et=n.RG16I),J===n.INT&&(et=n.RG32I)),A===n.RGB_INTEGER&&(J===n.UNSIGNED_BYTE&&(et=n.RGB8UI),J===n.UNSIGNED_SHORT&&(et=n.RGB16UI),J===n.UNSIGNED_INT&&(et=n.RGB32UI),J===n.BYTE&&(et=n.RGB8I),J===n.SHORT&&(et=n.RGB16I),J===n.INT&&(et=n.RGB32I)),A===n.RGBA_INTEGER&&(J===n.UNSIGNED_BYTE&&(et=n.RGBA8UI),J===n.UNSIGNED_SHORT&&(et=n.RGBA16UI),J===n.UNSIGNED_INT&&(et=n.RGBA32UI),J===n.BYTE&&(et=n.RGBA8I),J===n.SHORT&&(et=n.RGBA16I),J===n.INT&&(et=n.RGBA32I)),A===n.RGB&&(J===n.UNSIGNED_SHORT&&At&&(et=At.RGB16_EXT),J===n.SHORT&&At&&(et=At.RGB16_SNORM_EXT),J===n.UNSIGNED_INT_5_9_9_9_REV&&(et=n.RGB9_E5),J===n.UNSIGNED_INT_10F_11F_11F_REV&&(et=n.R11F_G11F_B10F)),A===n.RGBA){let it=_t?jr:_e.getTransfer(rt);J===n.FLOAT&&(et=n.RGBA32F),J===n.HALF_FLOAT&&(et=n.RGBA16F),J===n.UNSIGNED_BYTE&&(et=it===we?n.SRGB8_ALPHA8:n.RGBA8),J===n.UNSIGNED_SHORT&&At&&(et=At.RGBA16_EXT),J===n.SHORT&&At&&(et=At.RGBA16_SNORM_EXT),J===n.UNSIGNED_SHORT_4_4_4_4&&(et=n.RGBA4),J===n.UNSIGNED_SHORT_5_5_5_1&&(et=n.RGB5_A1)}return(et===n.R16F||et===n.R32F||et===n.RG16F||et===n.RG32F||et===n.RGBA16F||et===n.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function x(I,A){let J;return I?A===null||A===ci||A===Ps?J=n.DEPTH24_STENCIL8:A===jn?J=n.DEPTH32F_STENCIL8:A===vr&&(J=n.DEPTH24_STENCIL8,Zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ci||A===Ps?J=n.DEPTH_COMPONENT24:A===jn?J=n.DEPTH_COMPONENT32F:A===vr&&(J=n.DEPTH_COMPONENT16),J}function b(I,A){return M(I)===!0||I.isFramebufferTexture&&I.minFilter!==an&&I.minFilter!==Sn?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function R(I){let A=new WeakRef(I);i.get(I).__ref=A,p.add(A),_.register(I,A,A)}function E(I){let A=i.get(I).__ref;A!==void 0&&(p.delete(A),_.unregister(A))}function T(I){F(I.target)}function N(I){P(I.target)}function F(I){I.removeEventListener("dispose",T),E(I),U(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&d.delete(I)}function P(I){I.removeEventListener("dispose",N),E(I),Y(I)}function O(){for(let I of p){let A=I.deref();A!==void 0&&(A.isRenderTarget===!0?P(A):F(A))}p.clear(),d.clear()}function U(I){let A=i.get(I);if(A.__webglInit===void 0)return;let J=I.source,ut=u.get(J);if(ut){let rt=ut[A.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&B(I),Object.keys(ut).length===0&&u.delete(J)}i.remove(I)}function B(I){let A=i.get(I);n.deleteTexture(A.__webglTexture);let J=I.source,ut=u.get(J);delete ut[A.__cacheKey],o.memory.textures--}function Y(I){let A=i.get(I);A.__depthDisposeCallback&&A.__depthDisposeCallback();let J=I.depthTexture;if(J&&J.renderTarget===I&&F(J),I.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(A.__webglFramebuffer[rt]))for(let _t=0;_t<A.__webglFramebuffer[rt].length;_t++)n.deleteFramebuffer(A.__webglFramebuffer[rt][_t]);else n.deleteFramebuffer(A.__webglFramebuffer[rt]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[rt])}else{if(Array.isArray(A.__webglFramebuffer))for(let rt=0;rt<A.__webglFramebuffer.length;rt++)n.deleteFramebuffer(A.__webglFramebuffer[rt]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let rt=0;rt<A.__webglColorRenderbuffer.length;rt++)A.__webglColorRenderbuffer[rt]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[rt]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let ut=I.textures;for(let rt=0,_t=ut.length;rt<_t;rt++){let At=i.get(ut[rt]);At.__webglTexture&&(n.deleteTexture(At.__webglTexture),o.memory.textures--),i.remove(ut[rt])}i.remove(I)}let z=0;function W(){z=0}function k(){return z}function Q(I){z=I}function ct(){let I=z;return I>=s.maxTextures&&Zt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,I}function q(I){let A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.mipmapsAutoUpdate),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function $(I,A){let J=i.get(I);if(I.isVideoTexture&&Ve(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&J.__version!==I.version){let ut=I.image;if(ut===null)Zt("WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)Zt("WebGLRenderer: Texture marked for update but image is incomplete");else{mt(J,I,A);return}}else I.isExternalTexture&&(J.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,J.__webglTexture,n.TEXTURE0+A)}function ot(I,A){let J=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&J.__version!==I.version){mt(J,I,A);return}else I.isExternalTexture&&(J.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,J.__webglTexture,n.TEXTURE0+A)}function dt(I,A){let J=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&J.__version!==I.version){mt(J,I,A);return}e.bindTexture(n.TEXTURE_3D,J.__webglTexture,n.TEXTURE0+A)}function at(I,A){let J=i.get(I);if(I.version>0&&J.__version!==I.version){Dt(J,I,A);return}e.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture,n.TEXTURE0+A)}let St={[Ua]:n.REPEAT,[gi]:n.CLAMP_TO_EDGE,[Fa]:n.MIRRORED_REPEAT},Wt={[an]:n.NEAREST,[Hd]:n.NEAREST_MIPMAP_NEAREST,[Co]:n.NEAREST_MIPMAP_LINEAR,[Sn]:n.LINEAR,[uc]:n.LINEAR_MIPMAP_NEAREST,[Oi]:n.LINEAR_MIPMAP_LINEAR},Ct={[Yd]:n.NEVER,[Th]:n.ALWAYS,[Zd]:n.LESS,[Eh]:n.LEQUAL,[Jd]:n.EQUAL,[Ah]:n.GEQUAL,[Kd]:n.GREATER,[$d]:n.NOTEQUAL};function Rt(I,A){if(A.type===jn&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Sn||A.magFilter===uc||A.magFilter===Co||A.magFilter===Oi||A.minFilter===Sn||A.minFilter===uc||A.minFilter===Co||A.minFilter===Oi)&&Zt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,St[A.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,St[A.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,St[A.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,Wt[A.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,Wt[A.minFilter]),A.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,Ct[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===an||A.minFilter!==Co&&A.minFilter!==Oi||A.type===jn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let J=t.get("EXT_texture_filter_anisotropic");n.texParameterf(I,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function Vt(I,A){let J=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",T),R(A));let ut=A.source,rt=u.get(ut);rt===void 0&&(rt={},u.set(ut,rt));let _t=q(A);if(_t!==I.__cacheKey){rt[_t]===void 0&&(rt[_t]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,J=!0),rt[_t].usedTimes++;let At=rt[I.__cacheKey];At!==void 0&&(rt[I.__cacheKey].usedTimes--,At.usedTimes===0&&B(A)),I.__cacheKey=_t,I.__webglTexture=rt[_t].texture}return J}function nt(I,A,J){return Math.floor(Math.floor(I/J)/A)}function ht(I,A,J,ut){let _t=I.updateRanges;if(_t.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,J,ut,A.data);else{_t.sort((G,st)=>G.start-st.start);let At=0;for(let G=1;G<_t.length;G++){let st=_t[At],tt=_t[G],Mt=st.start+st.count,pt=nt(tt.start,A.width,4),xt=nt(st.start,A.width,4);tt.start<=Mt+1&&pt===xt&&nt(tt.start+tt.count-1,A.width,4)===pt?st.count=Math.max(st.count,tt.start+tt.count-st.start):(++At,_t[At]=tt)}_t.length=At+1;let et=e.getParameter(n.UNPACK_ROW_LENGTH),it=e.getParameter(n.UNPACK_SKIP_PIXELS),yt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let G=0,st=_t.length;G<st;G++){let tt=_t[G],Mt=Math.floor(tt.start/4),pt=Math.ceil(tt.count/4),xt=Mt%A.width,Ht=Math.floor(Mt/A.width),ae=pt,ft=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,xt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Ht),e.texSubImage2D(n.TEXTURE_2D,0,xt,Ht,ae,ft,J,ut,A.data)}I.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,et),e.pixelStorei(n.UNPACK_SKIP_PIXELS,it),e.pixelStorei(n.UNPACK_SKIP_ROWS,yt)}}function mt(I,A,J){let ut=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ut=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ut=n.TEXTURE_3D);let rt=Vt(I,A),_t=A.source;e.bindTexture(ut,I.__webglTexture,n.TEXTURE0+J);let At=i.get(_t);if(_t.version!==At.__version||rt===!0){if(e.activeTexture(n.TEXTURE0+J),(typeof ImageBitmap!="undefined"&&A.image instanceof ImageBitmap)===!1){let ft=_e.getPrimaries(_e.workingColorSpace),qt=A.colorSpace===zi?null:_e.getPrimaries(A.colorSpace),se=A.colorSpace===zi||ft===qt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,se)}e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let it=v(A.image,!1,s.maxTextureSize);it=Yt(A,it);let yt=r.convert(A.format,A.colorSpace),G=r.convert(A.type),st=w(A.internalFormat,yt,G,A.normalized,A.colorSpace,A.isVideoTexture);Rt(ut,A);let tt,Mt=A.mipmaps,pt=A.isVideoTexture!==!0,xt=At.__version===void 0||rt===!0,Ht=_t.dataReady,ae=b(A,it);if(A.isDepthTexture)st=x(A.format===Bi,A.type),xt&&(pt?e.texStorage2D(n.TEXTURE_2D,1,st,it.width,it.height):e.texImage2D(n.TEXTURE_2D,0,st,it.width,it.height,0,yt,G,null));else if(A.isDataTexture)if(Mt.length>0){pt&&xt&&e.texStorage2D(n.TEXTURE_2D,ae,st,Mt[0].width,Mt[0].height);for(let ft=0,qt=Mt.length;ft<qt;ft++)tt=Mt[ft],pt?Ht&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,tt.width,tt.height,yt,G,tt.data):e.texImage2D(n.TEXTURE_2D,ft,st,tt.width,tt.height,0,yt,G,tt.data);A.generateMipmaps=!1}else pt?(xt&&e.texStorage2D(n.TEXTURE_2D,ae,st,it.width,it.height),Ht&&ht(A,it,yt,G)):e.texImage2D(n.TEXTURE_2D,0,st,it.width,it.height,0,yt,G,it.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){pt&&xt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ae,st,Mt[0].width,Mt[0].height,it.depth);for(let ft=0,qt=Mt.length;ft<qt;ft++)if(tt=Mt[ft],A.format!==hi)if(yt!==null)if(pt){if(Ht)if(A.layerUpdates.size>0){let se=Oh(tt.width,tt.height,A.format,A.type);for(let Pt of A.layerUpdates){let Ee=tt.data.subarray(Pt*se/tt.data.BYTES_PER_ELEMENT,(Pt+1)*se/tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,Pt,tt.width,tt.height,1,yt,Ee)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,tt.width,tt.height,it.depth,yt,tt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ft,st,tt.width,tt.height,it.depth,0,tt.data,0,0);else Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pt?Ht&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,tt.width,tt.height,it.depth,yt,G,tt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ft,st,tt.width,tt.height,it.depth,0,yt,G,tt.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{pt&&xt&&e.texStorage2D(n.TEXTURE_2D,ae,st,Mt[0].width,Mt[0].height);for(let ft=0,qt=Mt.length;ft<qt;ft++)tt=Mt[ft],A.format!==hi?yt!==null?pt?Ht&&e.compressedTexSubImage2D(n.TEXTURE_2D,ft,0,0,tt.width,tt.height,yt,tt.data):e.compressedTexImage2D(n.TEXTURE_2D,ft,st,tt.width,tt.height,0,tt.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pt?Ht&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,tt.width,tt.height,yt,G,tt.data):e.texImage2D(n.TEXTURE_2D,ft,st,tt.width,tt.height,0,yt,G,tt.data)}else if(A.isDataArrayTexture)if(pt){if(xt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ae,st,it.width,it.height,it.depth),Ht)if(A.layerUpdates.size>0){let ft=Oh(it.width,it.height,A.format,A.type);for(let qt of A.layerUpdates){let se=it.data.subarray(qt*ft/it.data.BYTES_PER_ELEMENT,(qt+1)*ft/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,qt,it.width,it.height,1,yt,G,se)}A.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,yt,G,it.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,st,it.width,it.height,it.depth,0,yt,G,it.data);else if(A.isData3DTexture)pt?(xt&&e.texStorage3D(n.TEXTURE_3D,ae,st,it.width,it.height,it.depth),Ht&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,yt,G,it.data)):e.texImage3D(n.TEXTURE_3D,0,st,it.width,it.height,it.depth,0,yt,G,it.data);else if(A.isFramebufferTexture){if(xt)if(pt)e.texStorage2D(n.TEXTURE_2D,ae,st,it.width,it.height);else{let ft=it.width,qt=it.height;for(let se=0;se<ae;se++)e.texImage2D(n.TEXTURE_2D,se,st,ft,qt,0,yt,G,null),ft>>=1,qt>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in n){let ft=n.canvas;if(ft.hasAttribute("layoutsubtree")||ft.setAttribute("layoutsubtree","true"),it.parentNode!==ft){ft.appendChild(it),d.add(A),ft.onpaint=qt=>{let se=qt.changedElements;for(let Pt of d)se.includes(Pt.image)&&(Pt.needsUpdate=!0)},ft.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,it);else{let se=n.RGBA,Pt=n.RGBA,Ee=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,se,Pt,Ee,it)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Mt.length>0){if(pt&&xt){let ft=jt(Mt[0]);e.texStorage2D(n.TEXTURE_2D,ae,st,ft.width,ft.height)}for(let ft=0,qt=Mt.length;ft<qt;ft++)tt=Mt[ft],pt?Ht&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,yt,G,tt):e.texImage2D(n.TEXTURE_2D,ft,st,yt,G,tt);A.generateMipmaps=!1}else if(pt){if(xt){let ft=jt(it);e.texStorage2D(n.TEXTURE_2D,ae,st,ft.width,ft.height)}Ht&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,yt,G,it)}else e.texImage2D(n.TEXTURE_2D,0,st,yt,G,it);M(A)&&A.mipmapsAutoUpdate===!0&&y(ut),At.__version=_t.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function Dt(I,A,J){if(A.image.length!==6)return;let ut=Vt(I,A),rt=A.source;e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+J);let _t=i.get(rt);if(rt.version!==_t.__version||ut===!0){e.activeTexture(n.TEXTURE0+J);let At=_e.getPrimaries(_e.workingColorSpace),et=A.colorSpace===zi?null:_e.getPrimaries(A.colorSpace),it=A.colorSpace===zi||At===et?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let yt=A.isCompressedTexture||A.image[0].isCompressedTexture,G=A.image[0]&&A.image[0].isDataTexture,st=[];for(let Pt=0;Pt<6;Pt++)!yt&&!G?st[Pt]=v(A.image[Pt],!0,s.maxCubemapSize):st[Pt]=G?A.image[Pt].image:A.image[Pt],st[Pt]=Yt(A,st[Pt]);let tt=st[0],Mt=r.convert(A.format,A.colorSpace),pt=r.convert(A.type),xt=w(A.internalFormat,Mt,pt,A.normalized,A.colorSpace),Ht=A.isVideoTexture!==!0,ae=_t.__version===void 0||ut===!0,ft=rt.dataReady,qt=b(A,tt);Rt(n.TEXTURE_CUBE_MAP,A);let se;if(A.isDepthTexture){if(xt=x(A.format===Bi,A.type),ae)if(Ht)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,xt,tt.width,tt.height);else for(let Pt=0;Pt<6;Pt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,xt,tt.width,tt.height,0,Mt,pt,null)}else if(yt){Ht&&ae&&e.texStorage2D(n.TEXTURE_CUBE_MAP,qt,xt,tt.width,tt.height);for(let Pt=0;Pt<6;Pt++){se=st[Pt].mipmaps;for(let Ee=0;Ee<se.length;Ee++){let sn=se[Ee];A.format!==hi?Mt!==null?Ht?ft&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Ee,0,0,sn.width,sn.height,Mt,sn.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Ee,xt,sn.width,sn.height,0,sn.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ht?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Ee,0,0,sn.width,sn.height,Mt,pt,sn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Ee,xt,sn.width,sn.height,0,Mt,pt,sn.data)}}}else{if(se=A.mipmaps,Ht&&ae){se.length>0&&qt++;let Pt=jt(st[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,qt,xt,Pt.width,Pt.height)}for(let Pt=0;Pt<6;Pt++)if(G){Ht?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,st[Pt].width,st[Pt].height,Mt,pt,st[Pt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,xt,st[Pt].width,st[Pt].height,0,Mt,pt,st[Pt].data);for(let Ee=0;Ee<se.length;Ee++){let Wi=se[Ee].image[Pt].image;Ht?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Ee+1,0,0,Wi.width,Wi.height,Mt,pt,Wi.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Ee+1,xt,Wi.width,Wi.height,0,Mt,pt,Wi.data)}}else{Ht?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,Mt,pt,st[Pt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,xt,Mt,pt,st[Pt]);for(let Ee=0;Ee<se.length;Ee++){let sn=se[Ee];Ht?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Ee+1,0,0,Mt,pt,sn.image[Pt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Ee+1,xt,Mt,pt,sn.image[Pt])}}}M(A)&&A.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),_t.__version=rt.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function bt(I,A,J,ut,rt,_t){let At=r.convert(J.format,J.colorSpace),et=r.convert(J.type),it=w(J.internalFormat,At,et,J.normalized,J.colorSpace),yt=i.get(A),G=i.get(J);if(G.__renderTarget=A,!yt.__hasExternalTextures){let st=Math.max(1,A.width>>_t),tt=Math.max(1,A.height>>_t);rt===n.TEXTURE_3D||rt===n.TEXTURE_2D_ARRAY?e.texImage3D(rt,_t,it,st,tt,A.depth,0,At,et,null):e.texImage2D(rt,_t,it,st,tt,0,At,et,null)}e.bindFramebuffer(n.FRAMEBUFFER,I),Et(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ut,rt,G.__webglTexture,0,Te(A)):(rt===n.TEXTURE_2D||rt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ut,rt,G.__webglTexture,_t),e.bindFramebuffer(n.FRAMEBUFFER,null)}function $t(I,A,J){if(n.bindRenderbuffer(n.RENDERBUFFER,I),A.depthBuffer){let ut=A.depthTexture,rt=ut&&ut.isDepthTexture?ut.type:null,_t=x(A.stencilBuffer,rt),At=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Et(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Te(A),_t,A.width,A.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,Te(A),_t,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,_t,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,At,n.RENDERBUFFER,I)}else{let ut=A.textures;for(let rt=0;rt<ut.length;rt++){let _t=ut[rt],At=r.convert(_t.format,_t.colorSpace),et=r.convert(_t.type),it=w(_t.internalFormat,At,et,_t.normalized,_t.colorSpace);Et(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Te(A),it,A.width,A.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,Te(A),it,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,it,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function zt(I,A,J){let ut=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let rt=i.get(A.depthTexture);rt.__renderTarget=A;let _t=ut?A.depthTexture.image[0]:A.depthTexture.image;(!rt.__webglTexture||_t.width!==A.width||_t.height!==A.height)&&(_t.width=A.width,_t.height=A.height,A.depthTexture.needsUpdate=!0),ut?at(A.depthTexture,0):$(A.depthTexture,0);let At=rt.__webglTexture,et=Te(A),it=ut?n.TEXTURE_CUBE_MAP_POSITIVE_X+J:n.TEXTURE_2D,yt=A.depthTexture.format===Bi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===Li)Et(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,yt,it,At,0,et):n.framebufferTexture2D(n.FRAMEBUFFER,yt,it,At,0);else if(A.depthTexture.format===Bi)Et(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,yt,it,At,0,et):n.framebufferTexture2D(n.FRAMEBUFFER,yt,it,At,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function oe(I){let A=i.get(I),J=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){let ut=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ut){let rt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ut.removeEventListener("dispose",rt)};ut.addEventListener("dispose",rt),A.__depthDisposeCallback=rt}A.__boundDepthTexture=ut}if(I.depthTexture&&!A.__autoAllocateDepthBuffer)if(J)for(let ut=0;ut<6;ut++)zt(A.__webglFramebuffer[ut],I,ut);else I.texture.mipmaps.length>0?zt(A.__webglFramebuffer[0],I,0):zt(A.__webglFramebuffer,I,0);else if(J){A.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)if(e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[ut]),A.__webglDepthbuffer[ut]===void 0)A.__webglDepthbuffer[ut]=n.createRenderbuffer(),$t(A.__webglDepthbuffer[ut],I,!1);else{let rt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=A.__webglDepthbuffer[ut];n.bindRenderbuffer(n.RENDERBUFFER,_t),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,_t)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),$t(A.__webglDepthbuffer,I,!1);else{let rt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,_t),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,_t)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function de(I,A,J){let ut=i.get(I);A!==void 0&&bt(ut.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),J!==void 0&&oe(I)}function Me(I){let A=I.texture,J=i.get(I),ut=i.get(A);I.addEventListener("dispose",N),R(I);let rt=I.textures,_t=I.isWebGLCubeRenderTarget===!0,At=rt.length>1;if(At||(ut.__webglTexture===void 0&&(ut.__webglTexture=n.createTexture()),ut.__version=A.version,o.memory.textures++),_t){J.__webglFramebuffer=[];for(let et=0;et<6;et++)if(A.mipmaps.length>0){J.__webglFramebuffer[et]=[];for(let it=0;it<A.mipmaps.length;it++)J.__webglFramebuffer[et][it]=n.createFramebuffer()}else J.__webglFramebuffer[et]=n.createFramebuffer()}else{if(A.mipmaps.length>0){J.__webglFramebuffer=[];for(let et=0;et<A.mipmaps.length;et++)J.__webglFramebuffer[et]=n.createFramebuffer()}else J.__webglFramebuffer=n.createFramebuffer();if(At)for(let et=0,it=rt.length;et<it;et++){let yt=i.get(rt[et]);yt.__webglTexture===void 0&&(yt.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&Et(I)===!1){J.__webglMultisampledFramebuffer=n.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let et=0;et<rt.length;et++){let it=rt[et];J.__webglColorRenderbuffer[et]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,J.__webglColorRenderbuffer[et]);let yt=r.convert(it.format,it.colorSpace),G=r.convert(it.type),st=w(it.internalFormat,yt,G,it.normalized,it.colorSpace,I.isXRRenderTarget===!0),tt=Te(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,tt,st,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+et,n.RENDERBUFFER,J.__webglColorRenderbuffer[et])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(J.__webglDepthRenderbuffer=n.createRenderbuffer(),$t(J.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(_t){e.bindTexture(n.TEXTURE_CUBE_MAP,ut.__webglTexture),Rt(n.TEXTURE_CUBE_MAP,A);for(let et=0;et<6;et++)if(A.mipmaps.length>0)for(let it=0;it<A.mipmaps.length;it++)bt(J.__webglFramebuffer[et][it],I,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+et,it);else bt(J.__webglFramebuffer[et],I,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);M(A)?y(n.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(At){for(let et=0,it=rt.length;et<it;et++){let yt=rt[et],G=i.get(yt),st=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(st=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(st,G.__webglTexture),Rt(st,yt),bt(J.__webglFramebuffer,I,yt,n.COLOR_ATTACHMENT0+et,st,0),M(yt)&&y(st)}e.unbindTexture()}else{let et=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(et=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(et,ut.__webglTexture),Rt(et,A),A.mipmaps.length>0)for(let it=0;it<A.mipmaps.length;it++)bt(J.__webglFramebuffer[it],I,A,n.COLOR_ATTACHMENT0,et,it);else bt(J.__webglFramebuffer,I,A,n.COLOR_ATTACHMENT0,et,0);M(A)?y(et):A.mipmaps.length>0&&n.texParameteri(et,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&oe(I)}function H(I){let A=I.textures;for(let J=0,ut=A.length;J<ut;J++){let rt=A[J];if(M(rt)&&rt.mipmapsAutoUpdate===!0){let _t=S(I),At=i.get(rt).__webglTexture;e.bindTexture(_t,At),y(_t),e.unbindTexture()}}}let Ze=[];function fe(I){if(I.samples>0){if(Et(I)===!1){let A=I.textures,J=I.width,ut=I.height,rt=n.COLOR_BUFFER_BIT,_t=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,At=i.get(I),et=A.length>1;if(et)for(let yt=0;yt<A.length;yt++)e.bindFramebuffer(n.FRAMEBUFFER,At.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,At.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let yt=0;yt<A.length;yt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(rt|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(rt|=n.STENCIL_BUFFER_BIT)),et){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,At.__webglColorRenderbuffer[yt]);let G=i.get(A[yt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,G,0)}n.blitFramebuffer(0,0,J,ut,0,0,J,ut,rt,n.NEAREST),c===!0&&(Ze.length=0,Ze.push(n.COLOR_ATTACHMENT0+yt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Ze.push(_t),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ze))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),et)for(let yt=0;yt<A.length;yt++){e.bindFramebuffer(n.FRAMEBUFFER,At.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.RENDERBUFFER,At.__webglColorRenderbuffer[yt]);let G=i.get(A[yt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,At.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.TEXTURE_2D,G,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&c){let A=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function Te(I){return Math.min(s.maxSamples,I.samples)}function Et(I){let A=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ve(I){let A=o.render.frame;h.get(I)!==A&&(h.set(I,A),I.update())}function Yt(I,A){let J=I.colorSpace,ut=I.format,rt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||J!==$r&&J!==zi&&(_e.getTransfer(J)===we?(ut!==hi||rt!==Un)&&Zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Kt("WebGLTextures: Unsupported texture color space:",J)),A}function jt(I){return typeof HTMLImageElement!="undefined"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame!="undefined"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=ct,this.resetTextureUnits=W,this.getTextureUnits=k,this.setTextureUnits=Q,this.setTexture2D=$,this.setTexture2DArray=ot,this.setTexture3D=dt,this.setTextureCube=at,this.rebindTextures=de,this.setupRenderTarget=Me,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=oe,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=Et,this.dispose=O}function Cv(n,t){function e(i,s=zi){let r,o=_e.getTransfer(s);if(i===Un)return n.UNSIGNED_BYTE;if(i===fc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===pc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Mh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Sh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===vh)return n.BYTE;if(i===yh)return n.SHORT;if(i===vr)return n.UNSIGNED_SHORT;if(i===dc)return n.INT;if(i===ci)return n.UNSIGNED_INT;if(i===jn)return n.FLOAT;if(i===li)return n.HALF_FLOAT;if(i===bh)return n.ALPHA;if(i===wh)return n.RGB;if(i===hi)return n.RGBA;if(i===Li)return n.DEPTH_COMPONENT;if(i===Bi)return n.DEPTH_STENCIL;if(i===mc)return n.RED;if(i===gc)return n.RED_INTEGER;if(i===rs)return n.RG;if(i===_c)return n.RG_INTEGER;if(i===xc)return n.RGBA_INTEGER;if(i===Po||i===Io||i===Lo||i===Do)if(o===we)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Po)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Po)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Io)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Lo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Do)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===vc||i===yc||i===Mc||i===Sc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===vc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===yc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Mc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Sc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===bc||i===wc||i===Ec||i===Ac||i===Tc||i===No||i===Rc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===bc||i===wc)return o===we?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ec)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ac)return r.COMPRESSED_R11_EAC;if(i===Tc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===No)return r.COMPRESSED_RG11_EAC;if(i===Rc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Cc||i===Pc||i===Ic||i===Lc||i===Dc||i===Nc||i===Uc||i===Fc||i===Oc||i===Bc||i===zc||i===Gc||i===kc||i===Vc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Cc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Pc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ic)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Lc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Dc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Nc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Uc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Fc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Oc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Bc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===zc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Gc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===kc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Vc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Hc||i===Wc||i===Xc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Hc)return o===we?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Wc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Xc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===qc||i===Yc||i===Uo||i===Zc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===qc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Yc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Uo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Zc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ps?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Pv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Iv=`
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

}`,$h=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ao(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new vi({vertexShader:Pv,fragmentShader:Iv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new L(new As(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jh=class extends oi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,f=null,u=null,p=null,_=typeof XRWebGLBinding!="undefined",m=new $h,g={},v=e.getContextAttributes(),M=null,y=null,S=[],w=[],x=new lt,b=null,R=null,E=new _n;E.viewport=new Oe;let T=new _n;T.viewport=new Oe;let N=[E,T],F=new oc,P=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let $=S[q];return $===void 0&&($=new cr,S[q]=$),$.getTargetRaySpace()},this.getControllerGrip=function(q){let $=S[q];return $===void 0&&($=new cr,S[q]=$),$.getGripSpace()},this.getHand=function(q){let $=S[q];return $===void 0&&($=new cr,S[q]=$),$.getHandSpace()};function U(q){let $=w.indexOf(q.inputSource);if($===-1)return;let ot=S[$];ot!==void 0&&(ot.update(q.inputSource,q.frame,l||o),ot.dispatchEvent({type:q.type,data:q.inputSource}))}function B(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",Y);for(let q=0;q<S.length;q++){let $=w[q];$!==null&&(w[q]=null,S[q].disconnect($))}P=null,O=null,m.reset();for(let q in g)delete g[q];if(t.setRenderTarget(M),u=null,f=null,d=null,s=null,y=null,ct.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(x.width,x.height,!1),R!==null){let q=R.camera;q.fov=R.fov,q.zoom=R.zoom,q.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&Zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&Zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",B),s.addEventListener("inputsourceschange",Y),v.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ot=null,dt=null,at=null;v.depth&&(at=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=v.stencil?Bi:Li,dt=v.stencil?Ps:ci);let St={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(St),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new Vn(f.textureWidth,f.textureHeight,{format:hi,type:Un,depthTexture:new Ni(f.textureWidth,f.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ot={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new Vn(u.framebufferWidth,u.framebufferHeight,{format:hi,type:Un,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ct.setContext(s),ct.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Y(q){for(let $=0;$<q.removed.length;$++){let ot=q.removed[$],dt=w.indexOf(ot);dt>=0&&(w[dt]=null,S[dt].disconnect(ot))}for(let $=0;$<q.added.length;$++){let ot=q.added[$],dt=w.indexOf(ot);if(dt===-1){for(let St=0;St<S.length;St++)if(St>=w.length){w.push(ot),dt=St;break}else if(w[St]===null){w[St]=ot,dt=St;break}if(dt===-1)break}let at=S[dt];at&&at.connect(ot)}}function z(q,$){$===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices($.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let $=q.near,ot=q.far;m.texture!==null&&(m.depthNear>0&&($=m.depthNear),m.depthFar>0&&(ot=m.depthFar)),F.near=T.near=E.near=$,F.far=T.far=E.far=ot,(P!==F.near||O!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),P=F.near,O=F.far),F.layers.mask=q.layers.mask|6,E.layers.mask=F.layers.mask&-5,T.layers.mask=F.layers.mask&-3;let dt=q.parent,at=F.cameras;z(F,dt);for(let St=0;St<at.length;St++)z(at[St],dt);F.projectionMatrix.copy(E.projectionMatrix),F.projectionMatrixInverse.copy(E.projectionMatrixInverse),R===null&&q.isPerspectiveCamera&&(R={camera:q,fov:q.fov,zoom:q.zoom}),W(q,F,dt)};function W(q,$,ot){ot===null?q.matrix.copy($.matrixWorld):(q.matrix.copy(ot.matrixWorld),q.matrix.invert(),q.matrix.multiply($.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy($.projectionMatrix),q.projectionMatrixInverse.copy($.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=rr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&u===null))return c},this.setFoveation=function(q){c=q,f!==null&&(f.fixedFoveation=q),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(q){return g[q]};let k=null;function Q(q,$){if(h=$.getViewerPose(l||o),p=$,h!==null){let ot=h.views;u!==null&&(t.setRenderTargetFramebuffer(y,u.framebuffer),t.setRenderTarget(y));let dt=!1;ot.length!==F.cameras.length&&(F.cameras.length=0,dt=!0);for(let Ct=0;Ct<ot.length;Ct++){let Rt=ot[Ct],Vt=null;if(u!==null)Vt=u.getViewport(Rt);else{let ht=d.getViewSubImage(f,Rt);Vt=ht.viewport,Ct===0&&(t.setRenderTargetTextures(y,ht.colorTexture,ht.depthStencilTexture),t.setRenderTarget(y))}let nt=N[Ct];nt===void 0&&(nt=new _n,nt.layers.enable(Ct),nt.viewport=new Oe,N[Ct]=nt),nt.matrix.fromArray(Rt.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(Rt.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(Vt.x,Vt.y,Vt.width,Vt.height),Ct===0&&(F.matrix.copy(nt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),dt===!0&&F.cameras.push(nt)}let at=s.enabledFeatures;if(at&&at.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=i.getBinding();let Ct=d.getDepthInformation(ot[0]);Ct&&Ct.isValid&&Ct.texture&&m.init(Ct,s.renderState)}if(at&&at.includes("camera-access")&&_){t.state.unbindTexture(),d=i.getBinding();for(let Ct=0;Ct<ot.length;Ct++){let Rt=ot[Ct].camera;if(Rt){let Vt=g[Rt];Vt||(Vt=new ao,g[Rt]=Vt);let nt=d.getCameraImage(Rt);Vt.sourceTexture=nt}}}}for(let ot=0;ot<S.length;ot++){let dt=w[ot],at=S[ot];dt!==null&&at!==void 0&&at.update(dt,$,l||o)}k&&k(q,$),$.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:$}),p=null}let ct=new Uf;ct.setAnimationLoop(Q),this.setAnimationLoop=function(q){k=q},this.dispose=function(){}}},Lv=new ve,Xf=new Qt;Xf.set(-1,0,0,0,1,0,0,0,1);function Dv(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Nh(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,M,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&u(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?c(m,g,v,M):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===hn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===hn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=t.get(g),M=v.envMap,y=v.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(Lv.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Xf),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,v,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=M*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function u(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===hn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Nv(n,t,e,i){let s={},r={};function o(v,M){let y=M.program;i.uniformBlockBinding(v,y,s[v.id])}function a(v,M){let y=s[v.id];y===void 0&&(p(v),y=c(v),s[v.id]=y,v.addEventListener("dispose",m));let S=M.program;i.updateUBOMapping(v,S);let w=t.render.frame;r[v.id]!==w&&(l(v),r[v.id]=w)}function c(v){let M=n.createBuffer(),y=v.__size,S=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,y,S),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function l(v){let M=s[v.id],y=v.uniforms,S=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let w=0,x=y.length;w<x;w++){let b=y[w];if(Array.isArray(b))for(let R=0,E=b.length;R<E;R++)h(b[R],w,R,S);else h(b,w,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,M,y,S){if(f(v,M,y,S)===!0){let w=v.__offset,x=v.value;if(Array.isArray(x)){let b=0;for(let R=0;R<x.length;R++){let E=x[R],T=_(E,!0);d(E,v.__data,b),b+=T.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,v.__data)}}function d(v,M,y){typeof v=="number"||typeof v=="boolean"?M[y]=v:v.isMatrix3?(M[y]=v.elements[0],M[y+1]=v.elements[1],M[y+2]=v.elements[2],M[y+3]=0,M[y+4]=v.elements[3],M[y+5]=v.elements[4],M[y+6]=v.elements[5],M[y+7]=0,M[y+8]=v.elements[6],M[y+9]=v.elements[7],M[y+10]=v.elements[8],M[y+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-y),y):v.toArray(M,y)}function f(v,M,y,S){let w=v.value,x=M+"_"+y;if(Array.isArray(w)){S[x]===void 0&&(S[x]=[]);let b=S[x],R=!1;for(let E=0;E<w.length;E++)u(w[E],b,E)===!0&&(R=!0);return R}return u(w,S,x)}function u(v,M,y){if(M[y]===void 0)return typeof v=="number"||typeof v=="boolean"?M[y]=v:ArrayBuffer.isView(v)?M[y]=v.slice():M[y]=v.clone(),!0;{let S=M[y];if(typeof v=="number"||typeof v=="boolean"){if(S!==v)return M[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(S.equals(v)===!1)return S.copy(v),!0}}return!1}function p(v){let M=v.uniforms,y=0,S=16;for(let x=0,b=M.length;x<b;x++){let R=Array.isArray(M[x])?M[x]:[M[x]];for(let E=0,T=R.length;E<T;E++){let N=R[E],F=Array.isArray(N.value)?N.value:[N.value],P=Array.isArray(M[x])||Array.isArray(N.value),O=y;for(let B=0,Y=F.length;B<Y;B++){let z=F[B],W=_(z,P),k=y%S,Q=k%W.boundary,ct=k+Q;y+=Q,ct!==0&&S-ct<W.storage&&(y+=S-ct),B===0&&(O=y),y+=W.storage}let U=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new U((y-O)/Float32Array.BYTES_PER_ELEMENT),N.__offset=O}}let w=y%S;return w>0&&(y+=S-w),v.__size=y,v.__cache={},this}function _(v,M){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Zt("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(v){let M=v.target;M.removeEventListener("dispose",m),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:g}}var Uv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Mi=null;function Fv(){return Mi===null&&(Mi=new io(Uv,16,16,rs,li),Mi.name="DFG_LUT",Mi.minFilter=Sn,Mi.magFilter=Sn,Mi.wrapS=gi,Mi.wrapT=gi,Mi.generateMipmaps=!1,Mi.needsUpdate=!0),Mi}var jc=class{constructor(t={}){let{canvas:e=Qd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:u=Un}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let _=u,m=new Set([xc,_c,gc]),g=new Set([Un,ci,vr,Ps,fc,pc]),v=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},S=null,w=null,x=[],b=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,T=!1,N=null,F=null,P=null,O=null;this._outputColorSpace=gn;let U=0,B=0,Y=null,z=-1,W=null,k=new Oe,Q=new Oe,ct=null,q=new te(0),$=0,ot=e.width,dt=e.height,at=1,St=null,Wt=null,Ct=new Oe(0,0,ot,dt),Rt=new Oe(0,0,ot,dt),Vt=!1,nt=new ji,ht=new ka,mt=!1,Dt=!1,bt=new ve,$t=new D,zt=new Oe,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},de=!1;function Me(){return Y===null?at:1}let H=i;function Ze(C,V){return e.getContext(C,V)}let fe,Te,Et,Ve,Yt,jt,I,A,J,ut,rt,_t,At,et,it,yt,G,st,tt,Mt,pt,xt,Ht;try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",qt,!1),e.addEventListener("webglcontextrestored",se,!1),e.addEventListener("webglcontextcreationerror",Pt,!1),H===null){let V="webgl2";if(H=Ze(V,C),H===null)throw Ze(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ae()}catch(C){throw e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",se,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),Kt("WebGLRenderer: "+C.message),C}function ae(){fe=new Yx(H),fe.init(),pt=new Cv(H,fe),Te=new Fx(H,fe,t,pt),Et=new Tv(H,fe),Te.reversedDepthBuffer&&f&&Et.buffers.depth.setReversed(!0),F=H.createFramebuffer(),P=H.createFramebuffer(),O=H.createFramebuffer(),Ve=new Kx(H),Yt=new fv,jt=new Rv(H,fe,Et,Yt,Te,pt,Ve),I=new qx(E),A=new j0(H),xt=new Nx(H,A),J=new Zx(H,A,Ve,xt),ut=new jx(H,J,A,xt,Ve),st=new $x(H,Te,jt),it=new Ox(Yt),rt=new dv(E,I,fe,Te,xt,it),_t=new Dv(E,Yt),At=new mv,et=new Mv(fe),G=new Dx(E,I,Et,ut,p,c),yt=new Av(E,ut,Te),Ht=new Nv(H,Ve,Te,Et),tt=new Ux(H,fe,Ve),Mt=new Jx(H,fe,Ve),Ve.programs=rt.programs,E.capabilities=Te,E.extensions=fe,E.properties=Yt,E.renderLists=At,E.shadowMap=yt,E.state=Et,E.info=Ve}_!==Un&&(R=new t1(_,e.width,e.height,a,s,r));let ft=new jh(E,H);this.xr=ft,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let C=fe.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=fe.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return at},this.setPixelRatio=function(C){C!==void 0&&(at=C,this.setSize(ot,dt,!1))},this.getSize=function(C){return C.set(ot,dt)},this.setSize=function(C,V,j=!0){if(ft.isPresenting){Zt("WebGLRenderer: Can't change size while VR device is presenting.");return}ot=C,dt=V,e.width=Math.floor(C*at),e.height=Math.floor(V*at),j===!0&&(e.style.width=C+"px",e.style.height=V+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,C,V)},this.getDrawingBufferSize=function(C){return C.set(ot*at,dt*at).floor()},this.setDrawingBufferSize=function(C,V,j){ot=C,dt=V,at=j,e.width=Math.floor(C*j),e.height=Math.floor(V*j),this.setViewport(0,0,C,V)},this.setEffects=function(C){if(_===Un){Kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let V=0;V<C.length;V++)if(C[V].isOutputPass===!0){Zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(k)},this.getViewport=function(C){return C.copy(Ct)},this.setViewport=function(C,V,j,Z){C.isVector4?Ct.set(C.x,C.y,C.z,C.w):Ct.set(C,V,j,Z),Et.viewport(k.copy(Ct).multiplyScalar(Me()).round())},this.getScissor=function(C){return C.copy(Rt)},this.setScissor=function(C,V,j,Z){C.isVector4?Rt.set(C.x,C.y,C.z,C.w):Rt.set(C,V,j,Z),Et.scissor(Q.copy(Rt).multiplyScalar(Me()).round())},this.getScissorTest=function(){return Vt},this.setScissorTest=function(C){Et.setScissorTest(Vt=C)},this.setOpaqueSort=function(C){St=C},this.setTransparentSort=function(C){Wt=C},this.getClearColor=function(C){return C.copy(G.getClearColor())},this.setClearColor=function(){G.setClearColor(...arguments)},this.getClearAlpha=function(){return G.getClearAlpha()},this.setClearAlpha=function(){G.setClearAlpha(...arguments)},this.clear=function(C=!0,V=!0,j=!0){let Z=0;if(C){let K=!1;if(Y!==null){let Tt=Y.texture.format;K=m.has(Tt)}if(K){let Tt=Y.texture.type,Nt=g.has(Tt),wt=G.getClearColor(),Lt=G.getClearAlpha(),Gt=wt.r,ee=wt.g,me=wt.b;Nt?(v[0]=Gt,v[1]=ee,v[2]=me,v[3]=Lt,H.clearBufferuiv(H.COLOR,0,v)):(M[0]=Gt,M[1]=ee,M[2]=me,M[3]=Lt,H.clearBufferiv(H.COLOR,0,M))}else Z|=H.COLOR_BUFFER_BIT}V&&(Z|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(Z|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&H.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),N=C},this.dispose=function(){e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",se,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),G.dispose(),At.dispose(),et.dispose(),jt.dispose(),Yt.dispose(),I.dispose(),ut.dispose(),J.dispose(),xt.dispose(),Ht.dispose(),rt.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",Pu),ft.removeEventListener("sessionend",Iu),ps.stop()};function qt(C){C.preventDefault(),Ch("WebGLRenderer: Context Lost."),T=!0}function se(){Ch("WebGLRenderer: Context Restored."),T=!1;let C=Ve.autoReset,V=yt.enabled,j=yt.autoUpdate,Z=yt.needsUpdate,K=yt.type;ae(),Ve.autoReset=C,yt.enabled=V,yt.autoUpdate=j,yt.needsUpdate=Z,yt.type=K}function Pt(C){Kt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Ee(C){let V=C.target;V.removeEventListener("dispose",Ee),sn(V)}function sn(C){Wi(C),Yt.remove(C)}function Wi(C){let V=Yt.get(C).programs;V!==void 0&&(V.forEach(function(j){rt.releaseProgram(j)}),C.isShaderMaterial&&rt.releaseShaderCache(C))}this.renderBufferDirect=function(C,V,j,Z,K,Tt){V===null&&(V=oe);let Nt=K.isMesh&&K.matrixWorld.determinantAffine()<0,wt=xm(C,V,j,Z,K);Et.setMaterial(Z,Nt);let Lt=j.index,Gt=1;if(Z.wireframe===!0){if(Lt=J.getWireframeAttribute(j),Lt===void 0)return;Gt=2}let ee=j.drawRange,me=j.attributes.position,Ft=ee.start*Gt,ge=(ee.start+ee.count)*Gt;Tt!==null&&(Ft=Math.max(Ft,Tt.start*Gt),ge=Math.min(ge,(Tt.start+Tt.count)*Gt)),Lt!==null?(Ft=Math.max(Ft,0),ge=Math.min(ge,Lt.count)):me!=null&&(Ft=Math.max(Ft,0),ge=Math.min(ge,me.count));let Je=ge-Ft;if(Je<0||Je===1/0)return;xt.setup(K,Z,wt,j,Lt);let Ie,Re=tt;if(Lt!==null&&(Ie=A.get(Lt),Re=Mt,Re.setIndex(Ie)),K.isMesh)Z.wireframe===!0?(Et.setLineWidth(Z.wireframeLinewidth*Me()),Re.setMode(H.LINES)):Re.setMode(H.TRIANGLES);else if(K.isLine){let dn=Z.linewidth;dn===void 0&&(dn=1),Et.setLineWidth(dn*Me()),K.isLineSegments?Re.setMode(H.LINES):K.isLineLoop?Re.setMode(H.LINE_LOOP):Re.setMode(H.LINE_STRIP)}else K.isPoints?Re.setMode(H.POINTS):K.isSprite&&Re.setMode(H.TRIANGLES);if(K.isBatchedMesh)if(fe.get("WEBGL_multi_draw"))Re.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let dn=K._multiDrawStarts,Ot=K._multiDrawCounts,yn=K._multiDrawCount,Se=Lt?A.get(Lt).bytesPerElement:1,ms=Yt.get(Z).currentProgram.getUniforms();for(let fn=0;fn<yn;fn++)ms.setValue(H,"_gl_DrawID",fn),Re.render(dn[fn]/Se,Ot[fn])}else if(K.isInstancedMesh)Re.renderInstances(Ft,Je,K.count);else if(j.isInstancedBufferGeometry){let dn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ot=Math.min(j.instanceCount,dn);Re.renderInstances(Ft,Je,Ot)}else Re.render(Ft,Je)};function Cu(C,V,j,Z){N!==null&&C.isNodeMaterial&&N.setObject(Z,C),mt===!0&&it.setState(C,j,!1),C.transparent===!0&&C.side===An&&C.forceSinglePass===!1?(C.side=hn,C.needsUpdate=!0,Br(C,V,Z),C.side=ss,C.needsUpdate=!0,Br(C,V,Z),C.side=An):Br(C,V,Z)}this.compile=function(C,V,j=null){j===null&&(j=C),N!==null&&N.renderStart(C,V,j),w=et.get(j),w.init(V),b.push(w),j.traverseVisible(function(K){K.isLight&&K.layers.test(V.layers)&&(w.pushLight(K),K.castShadow&&w.pushShadow(K))}),C!==j&&C.traverseVisible(function(K){K.isLight&&K.layers.test(V.layers)&&(w.pushLight(K),K.castShadow&&w.pushShadow(K))}),w.setupLights(),N!==null&&N.updateLights(w.state.lightsArray),Dt=this.localClippingEnabled,mt=it.init(this.clippingPlanes,Dt),mt===!0&&it.setGlobalState(this.clippingPlanes,V),N!==null&&yt.render(w.state.shadowsArray,j,V);let Z=new Set;return C.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Tt=K.material;if(Tt)if(Array.isArray(Tt))for(let Nt=0;Nt<Tt.length;Nt++){let wt=Tt[Nt];Cu(wt,j,V,K),Z.add(wt)}else Cu(Tt,j,V,K),Z.add(Tt)}),w=b.pop(),N!==null&&N.renderEnd(),Z},this.compileAsync=function(C,V,j=null){let Z=this.compile(C,V,j);return new Promise(K=>{function Tt(){if(Z.forEach(function(Nt){let Lt=Yt.get(Nt).currentProgram;(Lt===void 0||Lt.isReady())&&Z.delete(Nt)}),Z.size===0){K(C);return}setTimeout(Tt,10)}fe.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let bl=null;function gm(C){bl&&bl(C)}function Pu(){ps.stop()}function Iu(){ps.start()}let ps=new Uf;ps.setAnimationLoop(gm),typeof self!="undefined"&&ps.setContext(self),this.setAnimationLoop=function(C){bl=C,ft.setAnimationLoop(C),C===null?ps.stop():ps.start()},ft.addEventListener("sessionstart",Pu),ft.addEventListener("sessionend",Iu),this.render=function(C,V){if(V!==void 0&&V.isCamera!==!0){Kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;N!==null&&N.renderStart(C,V);let j=ft.enabled===!0&&ft.isPresenting===!0,Z=R!==null&&(Y===null||j)&&R.begin(E,Y);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(V),V=ft.getCamera()),C.isScene===!0&&C.onBeforeRender(E,C,V,Y),w=et.get(C,b.length),w.init(V),w.state.textureUnits=jt.getTextureUnits(),b.push(w),bt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?ht.setFromArrayCamera(V):nt.setFromProjectionMatrix(bt,Jn,V.reversedDepth),Dt=this.localClippingEnabled,mt=it.init(this.clippingPlanes,Dt),S=At.get(C,x.length),S.init(),x.push(S),this.info.render.frame++,ft.enabled===!0&&ft.isPresenting===!0){let Nt=E.xr.getDepthSensingMesh();Nt!==null&&wl(Nt,V,-1/0,E.sortObjects)}wl(C,V,0,E.sortObjects),S.finish(),N!==null&&N.updateLights(w.state.lightsArray),E.sortObjects===!0&&S.sort(St,Wt),de=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,de&&G.addToRenderList(S,C),this.info.autoReset===!0&&this.info.reset(),mt===!0&&it.beginShadows();let K=w.state.shadowsArray;if(yt.render(K,C,V),mt===!0&&it.endShadows(),(Z&&R.hasRenderPass())===!1){let Nt=S.opaque,wt=S.transmissive;if(w.setupLights(),V.isArrayCamera){let Lt=V.cameras;if(wt.length>0)for(let Gt=0,ee=Lt.length;Gt<ee;Gt++){let me=Lt[Gt];Du(Nt,wt,C,me)}de&&G.render(C);for(let Gt=0,ee=Lt.length;Gt<ee;Gt++){let me=Lt[Gt];Lu(S,C,me,me.viewport)}}else wt.length>0&&Du(Nt,wt,C,V),de&&G.render(C),Lu(S,C,V)}Y!==null&&B===0&&(jt.updateMultisampleRenderTarget(Y),jt.updateRenderTargetMipmap(Y)),Z&&R.end(E),C.isScene===!0&&C.onAfterRender(E,C,V),xt.resetDefaultState(),z=-1,W=null,b.pop(),b.length>0?(w=b[b.length-1],jt.setTextureUnits(w.state.textureUnits),mt===!0&&it.setGlobalState(E.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?S=x[x.length-1]:S=null,N!==null&&N.renderEnd()};function wl(C,V,j,Z){if(C.visible===!1)return;if(C.layers.test(V.layers)){if(C.isGroup)j=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(V);else if(C.isLight)w.pushLight(C),C.castShadow&&w.pushShadow(C);else if(C.isSprite){let Nt=V.isArrayCamera?ht:nt;if(!C.frustumCulled||C.intersectsFrustum(Nt)){Z&&zt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(bt);let wt=ut.update(C),Lt=C.material;Lt.visible&&S.push(C,wt,Lt,j,zt.z,null,V)}}else if(C.isMesh||C.isLine||C.isPoints){let Nt=V.isArrayCamera?ht:nt;if(!C.frustumCulled||C.intersectsFrustum(Nt)){let wt=ut.update(C),Lt=C.material;if(Z&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),zt.copy(C.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),zt.copy(wt.boundingSphere.center)),zt.applyMatrix4(C.matrixWorld).applyMatrix4(bt)),Array.isArray(Lt)){let Gt=wt.groups;for(let ee=0,me=Gt.length;ee<me;ee++){let Ft=Gt[ee],ge=Lt[Ft.materialIndex];ge&&ge.visible&&S.push(C,wt,ge,j,zt.z,Ft,V)}}else Lt.visible&&S.push(C,wt,Lt,j,zt.z,null,V)}}}let Tt=C.children;for(let Nt=0,wt=Tt.length;Nt<wt;Nt++)wl(Tt[Nt],V,j,Z)}function Lu(C,V,j,Z){let{opaque:K,transmissive:Tt,transparent:Nt}=C;w.setupLightsView(j),mt===!0&&it.setGlobalState(E.clippingPlanes,j),Z&&Et.viewport(k.copy(Z)),K.length>0&&ea(K,V,j),Tt.length>0&&ea(Tt,V,j),Nt.length>0&&ea(Nt,V,j),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function Du(C,V,j,Z){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[Z.id]===void 0){let Ft=fe.has("EXT_color_buffer_half_float")||fe.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[Z.id]=new Vn(1,1,{generateMipmaps:!0,type:Ft?li:Un,minFilter:Oi,samples:Math.max(4,Te.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_e.workingColorSpace})}let Tt=w.state.transmissionRenderTarget[Z.id],Nt=Z.viewport||k;Tt.setSize(Nt.z*E.transmissionResolutionScale,Nt.w*E.transmissionResolutionScale);let wt=E.getRenderTarget(),Lt=E.getActiveCubeFace(),Gt=E.getActiveMipmapLevel();E.setRenderTarget(Tt),E.getClearColor(q),$=E.getClearAlpha(),$<1&&E.setClearColor(16777215,.5),E.clear(),de&&G.render(j);let ee=E.toneMapping;E.toneMapping=yi;let me=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),w.setupLightsView(Z),mt===!0&&it.setGlobalState(E.clippingPlanes,Z),ea(C,j,Z),jt.updateMultisampleRenderTarget(Tt),jt.updateRenderTargetMipmap(Tt),fe.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let ge=0,Je=V.length;ge<Je;ge++){let Ie=V[ge],{object:Re,geometry:dn,material:Ot,group:yn}=Ie;if(Ot.side===An&&Re.layers.test(Z.layers)){let Se=Ot.side;Ot.side=hn,Ot.needsUpdate=!0,Nu(Re,j,Z,dn,Ot,yn),Ot.side=Se,Ot.needsUpdate=!0,Ft=!0}}Ft===!0&&(jt.updateMultisampleRenderTarget(Tt),jt.updateRenderTargetMipmap(Tt))}E.setRenderTarget(wt,Lt,Gt),E.setClearColor(q,$),me!==void 0&&(Z.viewport=me),E.toneMapping=ee}function ea(C,V,j){let Z=V.isScene===!0?V.overrideMaterial:null;for(let K=0,Tt=C.length;K<Tt;K++){let Nt=C[K],{object:wt,geometry:Lt,group:Gt}=Nt,ee=Nt.material;ee.allowOverride===!0&&Z!==null&&(ee=Z),wt.layers.test(j.layers)&&Nu(wt,V,j,Lt,ee,Gt)}}function Nu(C,V,j,Z,K,Tt){N!==null&&K.isNodeMaterial&&N.setObject(C,K),C.onBeforeRender(E,V,j,Z,K,Tt),C.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),K.onBeforeRender(E,V,j,Z,C,Tt),K.transparent===!0&&K.side===An&&K.forceSinglePass===!1?(K.side=hn,K.needsUpdate=!0,E.renderBufferDirect(j,V,Z,K,C,Tt),K.side=ss,K.needsUpdate=!0,E.renderBufferDirect(j,V,Z,K,C,Tt),K.side=An):E.renderBufferDirect(j,V,Z,K,C,Tt),C.onAfterRender(E,V,j,Z,K,Tt)}function Uu(C){let V=0;for(let j of C)j.texture!==null&&V++;return V}function Br(C,V,j){V.isScene!==!0&&(V=oe);let Z=Yt.get(C),K=w.state.lights,Tt=w.state.shadowsArray,Nt=K.state.version,wt=rt.getParameters(C,K.state,Tt,V,j,w.state.lightProbeGridArray),Lt=rt.getProgramCacheKey(wt),Gt=Z.programs;Z.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?V.environment:null,Z.fog=V.fog;let ee=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;Z.envMap=I.get(C.envMap||Z.environment,ee),Z.envMapRotation=Z.environment!==null&&C.envMap===null?V.environmentRotation:C.envMapRotation,Gt===void 0&&(C.addEventListener("dispose",Ee),Gt=new Map,Z.programs=Gt,Z.programVariants=new Map);let me=Gt.get(Lt);if(me!==void 0){if(Z.currentProgram===me&&Z.lightsStateVersion===Nt)return Ou(C,wt),me}else wt.uniforms=rt.getUniforms(C),N!==null&&C.isNodeMaterial&&N.build(C,j,wt),C.onBeforeCompile(wt,E),me=rt.acquireProgram(wt,Lt),Gt.set(Lt,me),Z.uniforms=wt.uniforms;let Ft=Z.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ft.clippingPlanes=it.uniform),Ou(C,wt),Z.needsLights=ym(C),Z.lightsStateVersion=Nt,Z.needsLights&&(Ft.ambientLightColor.value=K.state.ambient,Ft.lightProbe.value=K.state.probe,Ft.sunLights.value=K.state.sun,Ft.sunLightShadows.value=K.state.sunShadow,Ft.directionalLights.value=K.state.directional,Ft.directionalLightShadows.value=K.state.directionalShadow,Ft.spotLights.value=K.state.spot,Ft.spotLightShadows.value=K.state.spotShadow,Ft.rectAreaLights.value=K.state.rectArea,Ft.ltc_1.value=K.state.rectAreaLTC1,Ft.ltc_2.value=K.state.rectAreaLTC2,Ft.pointLights.value=K.state.point,Ft.pointLightShadows.value=K.state.pointShadow,Ft.hemisphereLights.value=K.state.hemi,Ft.sunShadowMatrix.value=K.state.sunShadowMatrix,Ft.sunShadowCascade.value=K.state.sunShadowCascade,Ft.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ft.spotLightMatrix.value=K.state.spotLightMatrix,Ft.spotLightMap.value=K.state.spotLightMap,Ft.pointShadowMatrix.value=K.state.pointShadowMatrix),Z.numLightProbeGrids=Uu(w.state.lightProbeGridArray),Z.currentProgram=me,Z.uniformsList=null,me}function _m(C,V,j,Z,K){let Tt=Yt.get(C),Nt=Tt.currentProgram.id+","+Z+","+K,wt=Tt.programVariants.get(Nt);return wt===void 0?(wt=Br(C,V,j),Tt.programVariants.set(Nt,wt)):(Tt.currentProgram=wt,Tt.uniformsList=null,Tt.outputColorSpace=Z,Tt.toneMapping=K),wt}function Fu(C){if(C.uniformsList===null){let V=C.currentProgram.getUniforms();C.uniformsList=yr.seqWithValue(V.seq,C.uniforms)}return C.uniformsList}function Ou(C,V){let j=Yt.get(C);j.outputColorSpace=V.outputColorSpace,j.batching=V.batching,j.batchingColor=V.batchingColor,j.instancing=V.instancing,j.instancingColor=V.instancingColor,j.instancingMorph=V.instancingMorph,j.skinning=V.skinning,j.morphTargets=V.morphTargets,j.morphNormals=V.morphNormals,j.morphColors=V.morphColors,j.morphTargetsCount=V.morphTargetsCount,j.numClippingPlanes=V.numClippingPlanes,j.numIntersection=V.numClipIntersection,j.vertexAlphas=V.vertexAlphas,j.vertexTangents=V.vertexTangents,j.toneMapping=V.toneMapping}function xm(C,V,j,Z,K){V.isScene!==!0&&(V=oe),jt.resetTextureUnits();let Tt=V.fog,Nt=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?V.environment:null,wt=Y===null?E.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:_e.workingColorSpace,Lt=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Gt=I.get(Z.envMap||Nt,Lt),ee=Z.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,me=!!j.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ft=!!j.morphAttributes.position,ge=!!j.morphAttributes.normal,Je=!!j.morphAttributes.color,Ie=yi;Z.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Ie=E.toneMapping);let Re=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,dn=Re!==void 0?Re.length:0,Ot=Yt.get(Z),yn=w.state.lights;if(mt===!0&&(Dt===!0||C!==W)){let ze=C===W&&Z.id===z;it.setState(Z,C,ze)}let Se=!1,ms=!1;Z.version===Ot.__version?Ot.needsLights&&Ot.lightsStateVersion!==yn.state.version||K.isBatchedMesh&&Ot.batching===!1||!K.isBatchedMesh&&Ot.batching===!0||K.isBatchedMesh&&Ot.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Ot.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Ot.instancing===!1||!K.isInstancedMesh&&Ot.instancing===!0||K.isSkinnedMesh&&Ot.skinning===!1||!K.isSkinnedMesh&&Ot.skinning===!0||K.isInstancedMesh&&Ot.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Ot.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Ot.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Ot.instancingMorph===!1&&K.morphTexture!==null||Ot.envMap!==Gt||Z.fog===!0&&Ot.fog!==Tt||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==it.numPlanes||Ot.numIntersection!==it.numIntersection)||Ot.vertexAlphas!==ee||Ot.vertexTangents!==me||Ot.morphTargets!==Ft||Ot.morphNormals!==ge||Ot.morphColors!==Je||Ot.morphTargetsCount!==dn||Ot.numLightProbeGrids!==Uu(w.state.lightProbeGridArray)?Se=!0:(Ot.outputColorSpace!==wt||Ot.toneMapping!==Ie)&&(ms=!0):(Se=!0,Ot.__version=Z.version);let fn=Ot.currentProgram;(Se===!0||ms===!0)&&(fn=ms===!0?_m(Z,V,K,wt,Ie):Br(Z,V,K),N&&Z.isNodeMaterial&&N.onUpdateProgram(Z,fn,Ot));let na=!1,Xi=!1,gs=!1,ye=fn.getUniforms(),ln=Ot.uniforms;if(Et.useProgram(fn.program)&&(na=!0,Xi=!0,gs=!0),Z.id!==z&&(z=Z.id,Xi=!0),na||W!==C){Et.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),ye.setValue(H,"projectionMatrix",C.projectionMatrix),ye.setValue(H,"viewMatrix",C.matrixWorldInverse);let rn=ye.map.cameraPosition;rn!==void 0&&rn.setValue(H,$t.setFromMatrixPosition(C.matrixWorld)),Te.logarithmicDepthBuffer&&ye.setValue(H,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&ye.setValue(H,"isOrthographic",C.isOrthographicCamera===!0),W!==C&&(W=C,Xi=!0,gs=!0)}if(Ot.needsLights&&(yn.state.sunShadowMap.length>0&&ye.setValue(H,"sunShadowMap",yn.state.sunShadowMap,jt),yn.state.directionalShadowMap.length>0&&ye.setValue(H,"directionalShadowMap",yn.state.directionalShadowMap,jt),yn.state.spotShadowMap.length>0&&ye.setValue(H,"spotShadowMap",yn.state.spotShadowMap,jt),yn.state.pointShadowMap.length>0&&ye.setValue(H,"pointShadowMap",yn.state.pointShadowMap,jt)),K.isSkinnedMesh){ye.setOptional(H,K,"bindMatrix"),ye.setOptional(H,K,"bindMatrixInverse");let ze=K.skeleton;ze&&(ze.boneTexture===null&&ze.computeBoneTexture(),ye.setValue(H,"boneTexture",ze.boneTexture,jt))}K.isBatchedMesh&&(ye.setOptional(H,K,"batchingTexture"),ye.setValue(H,"batchingTexture",K._matricesTexture,jt),ye.setOptional(H,K,"batchingIdTexture"),ye.setValue(H,"batchingIdTexture",K._indirectTexture,jt),ye.setOptional(H,K,"batchingColorTexture"),K._colorsTexture!==null&&ye.setValue(H,"batchingColorTexture",K._colorsTexture,jt));let ni=j.morphAttributes;if((ni.position!==void 0||ni.normal!==void 0||ni.color!==void 0)&&st.update(K,j,fn),(Xi||Ot.receiveShadow!==K.receiveShadow)&&(Ot.receiveShadow=K.receiveShadow,ye.setValue(H,"receiveShadow",K.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&V.environment!==null&&(ln.envMapIntensity.value=V.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=Fv()),Xi){if(ye.setValue(H,"toneMappingExposure",E.toneMappingExposure),Ot.needsLights&&vm(ln,gs),Tt&&Z.fog===!0&&_t.refreshFogUniforms(ln,Tt),_t.refreshMaterialUniforms(ln,Z,at,dt,w.state.transmissionRenderTarget[C.id]),Ot.needsLights&&Ot.numLightProbeGrids>0){let ze=y,rn=0;for(let Ei of w.state.lightProbeGridArray)Ei.texture!==null&&(ze.textures[rn]=Ei.texture,ze.min[rn]=Ei.boundingBox.min,ze.max[rn]=Ei.boundingBox.max,ze.resolution[rn]=Ei.resolution,rn++);for(let Ei in ze)ze[Ei].length=rn;ln.probesSH.value=ze.textures,ln.probesMin.value=ze.min,ln.probesMax.value=ze.max,ln.probesResolution.value=ze.resolution}yr.upload(H,Fu(Ot),ln,jt)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(yr.upload(H,Fu(Ot),ln,jt),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&ye.setValue(H,"center",K.center),ye.setValue(H,"modelViewMatrix",K.modelViewMatrix),ye.setValue(H,"normalMatrix",K.normalMatrix),ye.setValue(H,"modelMatrix",K.matrixWorld),Z.uniformsGroups!==void 0){let ze=Z.uniformsGroups;for(let rn=0,Ei=ze.length;rn<Ei;rn++){let zu=ze[rn];Ht.update(zu,fn),Ht.bind(zu,fn)}}return fn}function vm(C,V){C.ambientLightColor.needsUpdate=V,C.lightProbe.needsUpdate=V,C.sunLights.needsUpdate=V,C.sunLightShadows.needsUpdate=V,C.directionalLights.needsUpdate=V,C.directionalLightShadows.needsUpdate=V,C.pointLights.needsUpdate=V,C.pointLightShadows.needsUpdate=V,C.spotLights.needsUpdate=V,C.spotLightShadows.needsUpdate=V,C.rectAreaLights.needsUpdate=V,C.hemisphereLights.needsUpdate=V}function ym(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(C,V,j){let Z=Yt.get(C);Z.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Yt.get(C.texture).__webglTexture=V,Yt.get(C.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:j,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,V){let j=Yt.get(C);j.__webglFramebuffer=V,j.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(C,V=0,j=0){Y=C,U=V,B=j;let Z=null,K=!1,Tt=!1;if(C){let wt=Yt.get(C);if(wt.__useDefaultFramebuffer!==void 0){Et.bindFramebuffer(H.FRAMEBUFFER,wt.__webglFramebuffer),k.copy(C.viewport),Q.copy(C.scissor),ct=C.scissorTest,Et.viewport(k),Et.scissor(Q),Et.setScissorTest(ct),z=-1;return}else if(wt.__webglFramebuffer===void 0)jt.setupRenderTarget(C);else if(wt.__hasExternalTextures)jt.rebindTextures(C,Yt.get(C.texture).__webglTexture,Yt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let ee=C.depthTexture;if(wt.__boundDepthTexture!==ee){if(ee!==null&&Yt.has(ee)&&(C.width!==ee.image.width||C.height!==ee.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");jt.setupDepthRenderbuffer(C)}}let Lt=C.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(Tt=!0);let Gt=Yt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Gt[V])?Z=Gt[V][j]:Z=Gt[V],K=!0):C.samples>0&&jt.useMultisampledRTT(C)===!1?Z=Yt.get(C).__webglMultisampledFramebuffer:Array.isArray(Gt)?Z=Gt[j]:Z=Gt,k.copy(C.viewport),Q.copy(C.scissor),ct=C.scissorTest}else k.copy(Ct).multiplyScalar(at).floor(),Q.copy(Rt).multiplyScalar(at).floor(),ct=Vt;if(j!==0&&(Z=F),Et.bindFramebuffer(H.FRAMEBUFFER,Z)&&Et.drawBuffers(C,Z),Et.viewport(k),Et.scissor(Q),Et.setScissorTest(ct),K){let wt=Yt.get(C.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+V,wt.__webglTexture,j)}else if(Tt){let wt=V;for(let Lt=0;Lt<C.textures.length;Lt++){let Gt=Yt.get(C.textures[Lt]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Lt,Gt.__webglTexture,j,wt)}}else if(C!==null&&j!==0){let wt=Yt.get(C.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,wt.__webglTexture,j)}z=-1};function Bu(C){let V=Yt.get(C);return(V.__readFormat!==C.format||V.__readType!==C.type)&&(V.__readFormat=C.format,V.__readType=C.type,V.__formatReadable=Te.textureFormatReadable(C.format),V.__typeReadable=Te.textureTypeReadable(C.type)),V}this.readRenderTargetPixels=function(C,V,j,Z,K,Tt,Nt,wt=0){if(!(C&&C.isWebGLRenderTarget)){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=Yt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Nt!==void 0&&(Lt=Lt[Nt],Array.isArray(Lt)&&(Lt=Lt[0])),Lt){Et.bindFramebuffer(H.FRAMEBUFFER,Lt);try{let Gt=C.textures[wt],ee=Gt.format,me=Gt.type;C.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+wt);let Ft=Bu(Gt);if(Ft.__formatReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ft.__typeReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=C.width-Z&&j>=0&&j<=C.height-K&&H.readPixels(V,j,Z,K,pt.convert(ee),pt.convert(me),Tt)}finally{let Gt=Y!==null?Yt.get(Y).__webglFramebuffer:null;Et.bindFramebuffer(H.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(C,V,j,Z,K,Tt,Nt,wt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=Yt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Nt!==void 0&&(Lt=Lt[Nt],Array.isArray(Lt)&&(Lt=Lt[0])),Lt)if(V>=0&&V<=C.width-Z&&j>=0&&j<=C.height-K){Et.bindFramebuffer(H.FRAMEBUFFER,Lt);let Gt=C.textures[wt],ee=Gt.format,me=Gt.type;C.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+wt);let Ft=Bu(Gt);if(Ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ge=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,ge),H.bufferData(H.PIXEL_PACK_BUFFER,Tt.byteLength,H.STREAM_READ),H.readPixels(V,j,Z,K,pt.convert(ee),pt.convert(me),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let Je=Y!==null?Yt.get(Y).__webglFramebuffer:null;Et.bindFramebuffer(H.FRAMEBUFFER,Je);let Ie=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await ef(H,Ie,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,ge),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Tt),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(ge),H.deleteSync(Ie),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,V=null,j=0){let Z=Math.pow(2,-j),K=Math.floor(C.image.width*Z),Tt=Math.floor(C.image.height*Z),Nt=V!==null?V.x:0,wt=V!==null?V.y:0;jt.setTexture2D(C,0),H.copyTexSubImage2D(H.TEXTURE_2D,j,0,0,Nt,wt,K,Tt),Et.unbindTexture()},this.copyTextureToTexture=function(C,V,j=null,Z=null,K=0,Tt=0){let Nt,wt,Lt,Gt,ee,me,Ft,ge,Je,Ie=C.isCompressedTexture?C.mipmaps[Tt]:C.image;if(j!==null)Nt=j.max.x-j.min.x,wt=j.max.y-j.min.y,Lt=j.isBox3?j.max.z-j.min.z:1,Gt=j.min.x,ee=j.min.y,me=j.isBox3?j.min.z:0;else{let ye=Math.pow(2,-K);Nt=Math.floor(Ie.width*ye),wt=Math.floor(Ie.height*ye),C.isDataArrayTexture?Lt=Ie.depth:C.isData3DTexture?Lt=Math.floor(Ie.depth*ye):Lt=1,Gt=0,ee=0,me=0}Z!==null?(Ft=Z.x,ge=Z.y,Je=Z.z):(Ft=0,ge=0,Je=0);let Re=pt.convert(V.format),dn=pt.convert(V.type),Ot;V.isData3DTexture?(jt.setTexture3D(V,0),Ot=H.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(jt.setTexture2DArray(V,0),Ot=H.TEXTURE_2D_ARRAY):(jt.setTexture2D(V,0),Ot=H.TEXTURE_2D),Et.activeTexture(H.TEXTURE0),Et.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,V.flipY),Et.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),Et.pixelStorei(H.UNPACK_ALIGNMENT,V.unpackAlignment);let yn=Et.getParameter(H.UNPACK_ROW_LENGTH),Se=Et.getParameter(H.UNPACK_IMAGE_HEIGHT),ms=Et.getParameter(H.UNPACK_SKIP_PIXELS),fn=Et.getParameter(H.UNPACK_SKIP_ROWS),na=Et.getParameter(H.UNPACK_SKIP_IMAGES);Et.pixelStorei(H.UNPACK_ROW_LENGTH,Ie.width),Et.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ie.height),Et.pixelStorei(H.UNPACK_SKIP_PIXELS,Gt),Et.pixelStorei(H.UNPACK_SKIP_ROWS,ee),Et.pixelStorei(H.UNPACK_SKIP_IMAGES,me);let Xi=C.isDataArrayTexture||C.isData3DTexture,gs=V.isDataArrayTexture||V.isData3DTexture;if(C.isDepthTexture){let ye=Yt.get(C),ln=Yt.get(V),ni=Yt.get(ye.__renderTarget),ze=Yt.get(ln.__renderTarget);Et.bindFramebuffer(H.READ_FRAMEBUFFER,ni.__webglFramebuffer),Et.bindFramebuffer(H.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let rn=0;rn<Lt;rn++)Xi&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Yt.get(C).__webglTexture,K,me+rn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Yt.get(V).__webglTexture,Tt,Je+rn)),H.blitFramebuffer(Gt,ee,Gt+Nt,ee+wt,Ft,ge,Ft+Nt,ge+wt,H.DEPTH_BUFFER_BIT,H.NEAREST);Et.bindFramebuffer(H.READ_FRAMEBUFFER,null),Et.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(K!==0||C.isRenderTargetTexture||Yt.has(C)){let ye=Yt.get(C),ln=Yt.get(V);Et.bindFramebuffer(H.READ_FRAMEBUFFER,P),Et.bindFramebuffer(H.DRAW_FRAMEBUFFER,O);for(let ni=0;ni<Lt;ni++)Xi?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ye.__webglTexture,K,me+ni):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,ye.__webglTexture,K),gs?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ln.__webglTexture,Tt,Je+ni):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,ln.__webglTexture,Tt),K!==0?H.blitFramebuffer(Gt,ee,Gt+Nt,ee+wt,Ft,ge,Ft+Nt,ge+wt,H.COLOR_BUFFER_BIT,H.NEAREST):gs?H.copyTexSubImage3D(Ot,Tt,Ft,ge,Je+ni,Gt,ee,Nt,wt):H.copyTexSubImage2D(Ot,Tt,Ft,ge,Gt,ee,Nt,wt);Et.bindFramebuffer(H.READ_FRAMEBUFFER,null),Et.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else gs?C.isDataTexture||C.isData3DTexture?H.texSubImage3D(Ot,Tt,Ft,ge,Je,Nt,wt,Lt,Re,dn,Ie.data):V.isCompressedArrayTexture?H.compressedTexSubImage3D(Ot,Tt,Ft,ge,Je,Nt,wt,Lt,Re,Ie.data):H.texSubImage3D(Ot,Tt,Ft,ge,Je,Nt,wt,Lt,Re,dn,Ie):C.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Tt,Ft,ge,Nt,wt,Re,dn,Ie.data):C.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Tt,Ft,ge,Ie.width,Ie.height,Re,Ie.data):H.texSubImage2D(H.TEXTURE_2D,Tt,Ft,ge,Nt,wt,Re,dn,Ie);Et.pixelStorei(H.UNPACK_ROW_LENGTH,yn),Et.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Se),Et.pixelStorei(H.UNPACK_SKIP_PIXELS,ms),Et.pixelStorei(H.UNPACK_SKIP_ROWS,fn),Et.pixelStorei(H.UNPACK_SKIP_IMAGES,na),Tt===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&H.generateMipmap(Ot),Et.unbindTexture()},this.initRenderTarget=function(C){Yt.get(C).__webglFramebuffer===void 0&&jt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?jt.setTextureCube(C,0):C.isData3DTexture?jt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?jt.setTexture2DArray(C,0):jt.setTexture2D(C,0),Et.unbindTexture()},this.resetState=function(){U=0,B=0,Y=null,Et.reset(),xt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=_e._getDrawingBufferColorSpace(t),e.unpackColorSpace=_e._getUnpackColorSpace()}};var qf={type:"change"},tu={type:"start"},Zf={type:"end"},el=new bs,Yf=new kn,Ov=Math.cos(70*Jc.DEG2RAD),nn=new D,Fn=2*Math.PI,be={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Qh=1e-6,nl=class extends Ao{constructor(t,e=null){super(t,e),this.state=be.NONE,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ns.ROTATE,MIDDLE:ns.DOLLY,RIGHT:ns.PAN},this.touches={ONE:is.ROTATE,TWO:is.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new cn,this._lastTargetPosition=new D,this._quat=new cn().setFromUnitVectors(t.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new mr,this._sphericalDelta=new mr,this._scale=1,this._panOffset=new D,this._rotateStart=new lt,this._rotateEnd=new lt,this._rotateDelta=new lt,this._panStart=new lt,this._panEnd=new lt,this._panDelta=new lt,this._dollyStart=new lt,this._dollyEnd=new lt,this._dollyDelta=new lt,this._dollyDirection=new D,this._mouse=new lt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=zv.bind(this),this._onPointerDown=Bv.bind(this),this._onPointerUp=Gv.bind(this),this._onContextMenu=Yv.bind(this),this._onMouseWheel=Hv.bind(this),this._onKeyDown=Wv.bind(this),this._onTouchStart=Xv.bind(this),this._onTouchMove=qv.bind(this),this._onMouseDown=kv.bind(this),this._onMouseMove=Vv.bind(this),this._interceptControlDown=Zv.bind(this),this._interceptControlUp=Jv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=be.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(qf),this.update(),this.state=be.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;nn.copy(e).sub(this.target),nn.applyQuaternion(this._quat),this._spherical.setFromVector3(nn),this.autoRotate&&this.state===be.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Fn:i>Math.PI&&(i-=Fn),s<-Math.PI?s+=Fn:s>Math.PI&&(s-=Fn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(nn.setFromSpherical(this._spherical),nn.applyQuaternion(this._quatInverse),e.copy(this.target).add(nn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=nn.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new D(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new D(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=nn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(el.origin.copy(this.object.position),el.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(el.direction))<Ov?this.object.lookAt(this.target):(Yf.setFromNormalAndCoplanarPoint(this.object.up,this.target),el.intersectPlane(Yf,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Qh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Qh||this._lastTargetPosition.distanceToSquared(this.target)>Qh?(this.dispatchEvent(qf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Fn/60*this.autoRotateSpeed*t:Fn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){nn.setFromMatrixColumn(e,0),nn.multiplyScalar(-t),this._panOffset.add(nn)}_panUp(t,e){this.screenSpacePanning===!0?nn.setFromMatrixColumn(e,1):(nn.setFromMatrixColumn(e,0),nn.crossVectors(this.object.up,nn)),nn.multiplyScalar(t),this._panOffset.add(nn)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;nn.copy(s).sub(this.target);let r=nn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Fn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Fn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Fn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Fn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new lt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function Bv(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function zv(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Gv(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Zf),this.state=be.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function kv(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ns.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=be.DOLLY;break;case ns.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=be.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=be.ROTATE}break;case ns.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=be.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=be.PAN}break;default:this.state=be.NONE}this.state!==be.NONE&&this.dispatchEvent(tu)}function Vv(n){switch(this.state){case be.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case be.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case be.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Hv(n){this.enabled===!1||this.enableZoom===!1||this.state!==be.NONE||(n.preventDefault(),this.dispatchEvent(tu),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Zf))}function Wv(n){this.enabled!==!1&&this._handleKeyDown(n)}function Xv(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case is.ROTATE:if(this.enableRotate===!1){this.state=be.NONE;break}this._handleTouchStartRotate(n),this.state=be.TOUCH_ROTATE;break;case is.PAN:if(this.enablePan===!1){this.state=be.NONE;break}this._handleTouchStartPan(n),this.state=be.TOUCH_PAN;break;default:this.state=be.NONE}break;case 2:switch(this.touches.TWO){case is.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=be.TOUCH_DOLLY_PAN;break;case is.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=be.TOUCH_DOLLY_ROTATE;break;default:this.state=be.NONE}break;default:this.state=be.NONE}this.state!==be.NONE&&this.dispatchEvent(tu)}function qv(n){switch(this._trackPointer(n),this.state){case be.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case be.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case be.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case be.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=be.NONE}}function Yv(n){this.enabled!==!1&&n.preventDefault()}function Zv(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Jv(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var il=class extends Ss{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new ie;t.deleteAttribute("uv");let e=new Fi({side:hn}),i=new Fi,s=new bo(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new L(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new ai(t,i,6),a=new $e;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new L(t,br(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new L(t,br(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new L(t,br(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let d=new L(t,br(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let f=new L(t,br(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let u=new L(t,br(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function br(n){return new xo({color:0,emissive:16777215,emissiveIntensity:n})}function Jf(){let n=new Map,t={aco:()=>new En({color:13159632,metalness:1,roughness:.34}),aco_usinado:()=>new En({color:13817304,metalness:1,roughness:.26}),aco_escuro:()=>new En({color:4869714,metalness:.92,roughness:.46}),oxidado:()=>new En({color:3026995,metalness:.85,roughness:.42,clearcoat:.25,clearcoatRoughness:.5}),cromado:()=>new En({color:15132907,metalness:1,roughness:.12}),borracha:()=>new En({color:1776670,metalness:0,roughness:.82,sheen:.2,sheenColor:new te(4473924)}),vedacao:()=>new En({color:2763566,metalness:0,roughness:.6}),ferro_pintado:()=>new En({color:3104140,metalness:.15,roughness:.55,clearcoat:.35,clearcoatRoughness:.4}),bronze:()=>new En({color:12159826,metalness:1,roughness:.32}),latao:()=>new En({color:13215053,metalness:1,roughness:.3}),furo:()=>new Fi({color:1382170,metalness:.5,roughness:.6})},e=i=>{let s=t[i]?i:"aco";return n.has(s)||n.set(s,t[s]()),n.get(s)};return e.novo=(i,s)=>{let r="novo:"+i;return n.has(r)||n.set(r,new En(s)),n.get(r)},e.todos=()=>[...n.values()],e}var ne={};Sm(ne,{TAU:()=>ko,Vector2:()=>lt,arco:()=>os,caminhoDePontos:()=>He,circulo:()=>We,extrudir:()=>Ue,formaDePontos:()=>Xe,furoComRasgo:()=>wr,juntar:()=>nu,rasgoDIN:()=>sl,revolveLoop:()=>le,revolvePath:()=>jf});function eu(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new xe;c.morphTargetsRelative=a;let l=0;for(let h=0;h<n.length;++h){let d=n[h],f=0,u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(d.morphAttributes[p]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(e){let h=0,d=[];for(let f=0;f<n.length;++f){let u=n[f].index;for(let p=0;p<u.count;++p)d.push(u.getX(p)+h);h+=n[f].attributes.position.count}c.setIndex(d)}for(let h in r){let d=Kf(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<d;++f){let u=[];for(let _=0;_<o[h].length;++_)u.push(o[h][_][f]);let p=Kf(u);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}}return c}function Kf(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Ln(o,e,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let d=c/e;for(let f=0,u=h.count;f<u;f++)for(let p=0;p<e;p++){let _=h.getComponent(f,p);a.setComponent(f+d,p,_)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function $f(n,t=Math.PI/3){let e=n.index?n.toNonIndexed():n,i=e.attributes.position,s=i.count,r;if(i.isBufferAttribute===!0&&i.itemSize===3&&i.normalized===!1)r=i.array;else{r=new Float64Array(s*3);for(let y=0;y<s;y++)r[3*y+0]=i.getX(y),r[3*y+1]=i.getY(y),r[3*y+2]=i.getZ(y)}let o=Math.cos(t),a=(1+1e-10)*100,c=s/3,l=new Float64Array(c*3);for(let y=0;y<c;y++){let S=9*y,w=r[S+0],x=r[S+1],b=r[S+2],R=r[S+3],E=r[S+4],T=r[S+5],N=r[S+6],F=r[S+7],P=r[S+8],O=N-R,U=F-E,B=P-T,Y=w-R,z=x-E,W=b-T,k=U*W-B*z,Q=B*Y-O*W,ct=O*z-U*Y,q=1/(Math.sqrt(k*k+Q*Q+ct*ct)||1);l[3*y+0]=k*q,l[3*y+1]=Q*q,l[3*y+2]=ct*q}let h=new Int32Array(s),d=new Float64Array(s*3),f=1;for(;f<s*2;)f<<=1;let u=f-1,p=new Int32Array(f),_=0;for(let y=0;y<s;y++){let S=3*y,w=Math.trunc(r[S+0]*a),x=Math.trunc(r[S+1]*a),b=Math.trunc(r[S+2]*a),R=(Math.imul(w,73856093)^Math.imul(x,19349663)^Math.imul(b,83492791))&u;for(;;){let E=p[R];if(E===0){let N=3*_;d[N+0]=w,d[N+1]=x,d[N+2]=b,p[R]=_+1,h[y]=_++;break}let T=3*(E-1);if(d[T+0]===w&&d[T+1]===x&&d[T+2]===b){h[y]=E-1;break}R=R+1&u}}let m=new Int32Array(_+1);for(let y=0;y<s;y++)m[h[y]+1]++;for(let y=0;y<_;y++)m[y+1]+=m[y];let g=new Int32Array(s),v=m.slice(0,_);for(let y=0;y<c;y++){let S=3*y;g[v[h[S+0]]++]=y,g[v[h[S+1]]++]=y,g[v[h[S+2]]++]=y}let M=new Float32Array(s*3);for(let y=0;y<c;y++){let S=3*y,w=l[S+0],x=l[S+1],b=l[S+2];for(let R=0;R<3;R++){let E=S+R,T=h[E],N=0,F=0,P=0;for(let U=m[T],B=m[T+1];U<B;U++){let Y=3*g[U],z=l[Y+0],W=l[Y+1],k=l[Y+2];w*z+x*W+b*k>o&&(N+=z,F+=W,P+=k)}let O=1/(Math.sqrt(N*N+F*F+P*P)||1);M[3*E+0]=N*O,M[3*E+1]=F*O,M[3*E+2]=P*O}}return e.setAttribute("normal",new Ln(M,3,!1)),e}var ko=Math.PI*2;function jf(n,{seg:t=96,phiStart:e=0,phiLength:i=ko}={}){let s=n.length,r=[];for(let u=0;u<s;u++){let p=n[Math.max(0,u-1)],_=n[Math.min(s-1,u+1)],m=_[0]-p[0],g=_[1]-p[1],v=Math.hypot(m,g)||1;r.push([g/v,-m/v])}let o=Math.abs(i-ko)<1e-6,a=t+1,c=[],l=[],h=[];for(let u=0;u<s;u++){let[p,_]=n[u],[m,g]=r[u];for(let v=0;v<a;v++){let M=e+v/t*i,y=Math.cos(M),S=Math.sin(M);c.push(p*y,_,-p*S),l.push(m*y,g,-m*S)}}for(let u=0;u<s-1;u++)for(let p=0;p<t;p++){let _=u*a+p,m=(u+1)*a+p,g=(u+1)*a+p+1,v=u*a+p+1;h.push(_,m,v,m,g,v)}let d=u=>new D(c[3*u],c[3*u+1],c[3*u+2]);for(let u=0;u<h.length;u+=3){let p=d(h[u]),_=d(h[u+1]),m=d(h[u+2]),g=new D().subVectors(_,p).cross(new D().subVectors(m,p));if(g.lengthSq()<1e-12)continue;let v=h[u],M=new D(l[3*v],l[3*v+1],l[3*v+2]);if(g.dot(M)<0)for(let y=0;y<h.length;y+=3){let S=h[y+1];h[y+1]=h[y+2],h[y+2]=S}break}let f=new xe;return f.setAttribute("position",new Xt(c,3)),f.setAttribute("normal",new Xt(l,3)),f.setIndex(h),o||(f.userData.parcial=!0),f}function le(n,t={},e=32){let i=n.slice(),s=0;for(let u=0;u<i.length;u++){let p=i[u],_=i[(u+1)%i.length];s+=p[0]*_[1]-_[0]*p[1]}s<0&&i.reverse();let r=Math.cos(e*Math.PI/180),o=i.length,a=i.map((u,p)=>{let _=i[(p-1+o)%o],m=i[(p+1)%o],g=[u[0]-_[0],u[1]-_[1]],v=[m[0]-u[0],m[1]-u[1]],M=Math.hypot(...g)||1,y=Math.hypot(...v)||1;return(g[0]*v[0]+g[1]*v[1])/(M*y)<r}),c=a.indexOf(!0);c<0&&(c=0);let l=[],h=[i[c]];for(let u=1;u<=o;u++){let p=(c+u)%o;h.push(i[p]),(a[p]||u===o)&&(h.length>1&&l.push(h),h=[i[p]])}let d=l.map(u=>jf(u,t)),f=eu(d,!1);return d.forEach(u=>u.dispose()),f}function os(n,t,e,i,s,r=16){let o=[];for(let a=0;a<=r;a++){let c=i+(s-i)*a/r;o.push([n+e*Math.cos(c),t+e*Math.sin(c)])}return o}function Ue(n,t,{chanfro:e=.4,seg:i=2,curvas:s=24}={}){let r=Math.min(e,t*.25),o=Math.min(e,t*.25),a=new _o(n,{depth:Math.max(t-2*r,.01),bevelEnabled:r>.01,bevelThickness:r,bevelSize:o,bevelOffset:-o,bevelSegments:i,curveSegments:s});return a.translate(0,0,r),a}function Xe(n){let t=new Nn;return n.forEach((e,i)=>i?t.lineTo(e[0],e[1]):t.moveTo(e[0],e[1])),t.closePath(),t}function He(n){let t=new ws;return n.forEach((e,i)=>i?t.lineTo(e[0],e[1]):t.moveTo(e[0],e[1])),t.closePath(),t}function We(n,t,e,i=48){let s=[];for(let r=0;r<i;r++){let o=r/i*ko;s.push([n+e*Math.cos(o),t+e*Math.sin(o)])}return s}function wr(n,t,e,i=64){if(!t)return We(0,0,n,i);let s=Math.asin(Math.min(.95,t/2/n)),r=[],o=Math.PI/2+s,a=Math.PI/2-s+ko;for(let l=0;l<=i;l++){let h=o+(a-o)*l/i;r.push([n*Math.cos(h),n*Math.sin(h)])}let c=Math.sqrt(n*n-(t/2)**2);return r.push([t/2,c],[t/2,n+e],[-t/2,n+e],[-t/2,c]),r}function sl(n){let t=[[10,3,1.4],[12,4,1.8],[17,5,2.3],[22,6,2.8],[30,8,3.3],[38,10,3.3],[44,12,3.3],[50,14,3.8],[58,16,4.3],[65,18,4.4],[75,20,4.9],[85,22,5.4],[95,25,5.4],[110,28,6.4],[1e9,32,7.4]];for(let[e,i,s]of t)if(n<=e)return{b:i,t:s};return{b:8,t:3.3}}function nu(n){let t=eu(n,!1);return n.forEach(e=>e.dispose()),t}var Qf={aco_claro:{color:12896203,metalness:1,roughness:.33},aco_polido:{color:13620184,metalness:1,roughness:.18},aco_medio:{color:10001569,metalness:1,roughness:.38},aco_claro_quente:{color:12365475,metalness:1,roughness:.33},aco_quente:{color:10783866,metalness:1,roughness:.33},aco_quente_escuro:{color:8416607,metalness:1,roughness:.36},aco_bruto:{color:7693658,metalness:1,roughness:.4},aco_azulado:{color:9678280,metalness:1,roughness:.27},aco_azul_escuro:{color:5992584,metalness:1,roughness:.3},aco_bronzeado:{color:9075568,metalness:1,roughness:.34},aco_cinza:{color:10989498,metalness:.9,roughness:.55},preto_azulado:{color:2569290,metalness:.75,roughness:.42,clearcoat:.3,clearcoatRoughness:.5},azul_oxidado:{color:4875397,metalness:.7,roughness:.5},azul_vivo:{color:3495584,metalness:.6,roughness:.5},azul_vivo_lado:{color:1714790,metalness:.6,roughness:.45},preto:{color:1842464,metalness:.7,roughness:.45,clearcoat:.3,clearcoatRoughness:.45},corrente_preta:{color:2500394,metalness:.7,roughness:.5},corrente_marrom:{color:4011053,metalness:.55,roughness:.6},azul_escuro:{color:535628,metalness:.12,roughness:.5,clearcoat:.2,clearcoatRoughness:.45},assento_usinado:{color:11047552,metalness:1,roughness:.38},rol_preto:{color:2763823,metalness:.9,roughness:.28},blindagem:{color:13619924,metalness:1,roughness:.22},blindagem_esverdeada:{color:12433560,metalness:1,roughness:.24},vedacao_preta:{color:1447706,metalness:0,roughness:.55},gaiola_preta:{color:2105636,metalness:.6,roughness:.5},borracha_preta:{color:1184534,metalness:0,roughness:.5,clearcoat:.12,clearcoatRoughness:.4},borracha_marrom:{color:5913126,metalness:0,roughness:.7},borracha_verde:{color:3103285,metalness:0,roughness:.7}},Kv=["aco","aco_usinado","aco_escuro","oxidado","cromado","borracha","vedacao","ferro_pintado","bronze","latao","furo"];function Ce(n,t,e="aco"){return t=t||e,Qf[t]&&n.novo?n.novo("ns_"+t,Qf[t]):n(Kv.includes(t)?t:e)}var vn=128;function iu(n,t,e,{ch:i=.6,pistaIn:s=null,pistaOut:r=null}={}){return[[n+i,-e],[t-i,-e],[t,-e+i],...r||[],[t,e-i],[t-i,e],[n+i,e],[n,e-i],...s||[],[n,-e+i]]}function Er(n,t,e,i,s,r=0){let o=new ai(n,t,e),a=new $e;for(let c=0;c<e;c++){let l=r+c/e*Math.PI*2;a.position.set(i*Math.cos(l),s,-i*Math.sin(l)),a.updateMatrix(),o.setMatrixAt(c,a.matrix)}return o}function $v(n,t,e,i){let s=new X;for(let r of[-1,1]){let o=r*e,a=.35,c=n+(t-n)*.32,l=[[n,o-a],[t,o-a],[t,o+a],[n,o+a]],h=o+r*a;s.add(new L(le(r>0?[[c,h],[c+.9,h],[c+.9,h+.3],[c,h+.3]]:[[c,h-.3],[c+.9,h-.3],[c+.9,h],[c,h]],{seg:vn}),i)),s.add(new L(le(l,{seg:vn}),i))}return s}function tp(n,t){let e=n.tipo||"esferas",i;if(e==="conico")return ty(n,t);if(e==="insert"?i=su(n,t):e==="autocompensador"?i=Qv(n,t):i=jv(n,t),!n.em_pe)return i;i.rotation.x=Math.PI/2;let s=new X;return s.add(i),s}function jv({d:n,D:t,B:e,blindado:i,vedacao:s,cor_anel:r,cor_tampa:o,cor_gaiola:a},c){let l=Ce(c,r,"cromado"),h=new X,d=e/2,f=(n+t)/4,u=.3*(t-n),p=.515*u,_=f-p*.8,m=f+p*.8,g=Math.acos(Math.min(.999,(f-_)/p)),v=Math.acos(Math.min(.999,(m-f)/p)),M=os(f,0,p,Math.PI+g,Math.PI-g,20),y=os(f,0,p,v,-v,20),S=Math.min(1,e*.06);h.add(new L(le(iu(n/2,_,d,{ch:S,pistaOut:M}),{seg:vn}),l)),h.add(new L(le(iu(m,t/2,d,{ch:S,pistaIn:y}),{seg:vn}),l));let w=Math.max(6,Math.floor(Math.PI*2*f/(u*1.42)));if(h.add(Er(new $n(u/2,40,28),c("cromado"),w,f,0)),i)h.add($v(_+.15,m+.6,d-.9,Ce(c,o,s==="borracha"?"vedacao_preta":"blindagem")));else{let x=Ce(c,a,"aco_escuro");for(let b of[-1,1]){let R=b*u*.36,E=u*.3,T=.45;h.add(new L(le([[f-E,R-T],[f+E,R-T],[f+E,R+T],[f-E,R+T]],{seg:vn}),x))}h.add(Er(new kt(u*.1,u*.1,u*.9,12),x,w,f,0,Math.PI/w))}return h}function Qv({d:n,D:t,B:e,cor_anel:i,cor_gaiola:s},r){let o=Ce(r,i,"cromado"),a=new X,c=e/2,l=t/2-(t-n)*.1,h=.25*(t-n),d=e*.22,f=Math.sqrt((l-h/2)**2-d*d),u=Math.sqrt(l*l-c*c)+.4,p=[],_=Math.asin(Math.min(.99,(c-.6)/l));for(let E=0;E<=30;E++){let T=-_+2*_*E/30;p.push([l*Math.cos(T),l*Math.sin(T)])}let m=Math.min(1,e*.06),g=[[l*Math.cos(_),-c],[t/2-m,-c],[t/2,-c+m],[t/2,c-m],[t/2-m,c],[l*Math.cos(_),c],...p.slice().reverse()];a.add(new L(le(g,{seg:vn}),o));let v=.52*h,M=n/2+(t-n)*.2,y=E=>{let T=Math.acos(Math.min(.999,(f-M)/v));return os(f,E,v,Math.PI+T,Math.PI-T,14)},S=iu(n/2,M,c,{ch:m,pistaOut:[...y(-d),...y(d)]});a.add(new L(le(S,{seg:vn}),o));let w=Math.max(8,Math.floor(Math.PI*2*f/(h*1.35))),x=new $n(h/2,36,24);a.add(Er(x,r("cromado"),w,f,d)),a.add(Er(x,r("cromado"),w,f,-d,Math.PI/w));let b=Ce(r,s,"gaiola_preta");a.add(new L(le([[f-h*.32,-.8],[f+h*.32,-.8],[f+h*.32,.8],[f-h*.32,.8]],{seg:vn}),b));let R=new kt(h*.13,h*.13,h*.85,10);return a.add(Er(R,b,w,f,d,Math.PI/w)),a.add(Er(R,b,w,f,-d,0)),a}function ty({d:n,D:t,B:e,T:i,separado:s},r){let o=new X,a=new X,c=new X;i=i||e*1.08;let l=Math.max(e*.86,e-2.5),h=14*Math.PI/180,d=2*Math.PI/180,f=h-d,u=i/2-l,p=i/2,_=-i/2,m=-i/2+e,g=t/2-(t-n)*.15,v=ht=>g-(ht-u)*Math.tan(h),M=Math.min(1,l*.07);a.add(new L(le([[v(u),u],[t/2-M,u],[t/2,u+M],[t/2,p-M],[t/2-M,p],[v(p)+.5,p],[v(p),p-.5]],{seg:vn}),r("cromado")));let y=l*.78,S=(t-n)*.105,w=u+l*.5,x=-Math.cos(h),b=-Math.sin(h),R=v(w)+S*x,E=w+S*b,T=S+y/2*Math.tan(d),N=S-y/2*Math.tan(d),F=Math.max(10,Math.floor(2*Math.PI*R/(S*2*1.18))),P=le([[0,-y/2],[T-.4,-y/2],[T,-y/2+.4],[N,y/2-.4],[N-.4,y/2],[0,y/2]],{seg:28},25),O=new ai(P,r("cromado"),F),U=new ie(S*.42,y*1.04,S*.5),B=new ai(U,r("aco"),F),Y=new ve,z=new cn,W=new D(1,1,1);for(let ht=0;ht<F;ht++)for(let[mt,Dt,bt]of[[0,O,0],[.5,B,S*.55]]){let $t=(ht+mt)/F*Math.PI*2,zt=new D(Math.cos($t),0,-Math.sin($t)),oe=zt.clone().multiplyScalar(-Math.sin(f)).add(new D(0,Math.cos(f),0)).normalize();z.setFromUnitVectors(new D(0,1,0),oe);let de=new cn().setFromAxisAngle(oe,-$t);Y.compose(zt.clone().multiplyScalar(R+bt*Math.cos(f)).setY(E+bt*Math.sin(f)),mt?de.multiply(z):z,W),Dt.setMatrixAt(ht,Y)}c.add(O,B);let k=h-2*d,Q=R+S*x*1-.15,ct=E+S*b,q=ht=>Q-(ht-ct)*Math.tan(k),$=E-y/2-.3,ot=Math.min(m-1.2,E+y/2+.6),dt=q($)+S*.9,at=[[n/2+M,_],[dt-.6,_],[dt,_+.6],[dt,$-.2],[q($),$],[q(ot),ot],[q(ot)+S*.45,ot+.2],[q(ot)+S*.45,m-.5],[q(ot)+S*.45-.5,m],[n/2+M,m],[n/2,m-M],[n/2,_+M]];c.add(new L(le(at,{seg:vn}),r("cromado")));let St=ht=>[R-Math.sin(f)*ht+S*.35,E+Math.cos(f)*ht],[Wt,Ct]=St(y/2+.5),[Rt,Vt]=St(-y/2-.5);if(c.add(new L(le([[Rt-T*.7,Vt-.8],[Rt+T*.6,Vt-.8],[Rt+T*.6,Vt],[Rt-T*.7,Vt]],{seg:vn}),r("aco"))),c.add(new L(le([[Wt-N*.9,Ct],[Wt+N*.5,Ct],[Wt+N*.5,Ct+.7],[Wt-N*.9,Ct+.7]],{seg:vn}),r("aco"))),!s)return o.add(a,c),o;a.rotation.x=Math.PI,a.position.y=p;let nt=R+S*1.1;return c.rotation.x=Math.PI/2-.32,c.position.set(0,l*.35+nt*Math.cos(.32)*.98,-t*.2),o.add(a,c),o}function su({d:n,D:t,B:e,B_int:i},s,r=!0){let o=new X,a=e||.5*n+4,c=i||1.2*n+2,l=a/2,h=t/2*1.02,d=[],f=Math.asin(Math.min(.95,(l-.5)/h));for(let b=0;b<=24;b++){let R=-f+2*f*b/24;d.push([h*Math.cos(R)-(h-t/2),h*Math.sin(R)])}let u=t/2-(t-n)*.12,p=[[u,-l],[d[0][0]-.5,-l],...d,[d[d.length-1][0]-.5,l],[u,l]];o.add(new L(le(p,{seg:vn}),s("cromado")));let _=new L(new kt(1.6,1.6,2,16),s("furo"));_.position.set(0,0,-(t/2-.95)),_.rotation.x=Math.PI/2,o.add(_);let m=-c*.36,g=c*.64,v=n/2+(t-n)*.13,M=v-.3,y=.6,S=[[n/2+y,m],[M-y,m],[M,m+y],[M,-l-.4],[v,-l+.2],[v,l-.2],[M,l+.4],[M,g-y],[M-y,g],[n/2+y,g],[n/2,g-y],[n/2,m+y]];o.add(new L(le(S,{seg:vn}),s("aco_usinado")));for(let b of[-1,1]){let R=b*(l-.9);o.add(new L(le([[v+.2,R-.6],[u+.3,R-.6],[u+.3,R+.6],[v+.2,R+.6]],{seg:vn}),Ce(s,"vedacao_preta")));let E=b*(l-.25),T=v+(u-v)*.72;o.add(new L(le([[T,E-.25],[T+1.2,E-.25],[T+1.2,E+.25],[T,E+.25]],{seg:vn}),s("aco_usinado")))}let w=(l+g)/2+.6,x=Math.min(4,(g-l)*.32);for(let b of[0,2*Math.PI/3]){let R=new D(Math.cos(b-2.3),0,-Math.sin(b-2.3)),E=new L(new kt(x,x,1.6,24),s("oxidado"));E.position.copy(R.clone().multiplyScalar(M-.5)).setY(w),E.quaternion.setFromUnitVectors(new D(0,1,0),R),o.add(E);let T=new L(new kt(x*.45,x*.45,1.8,6),s("furo"));T.position.copy(R.clone().multiplyScalar(M-.35)).setY(w),T.quaternion.copy(E.quaternion),o.add(T)}return o}var ru=class extends wn{constructor(t,e,i){super(),this.R=t,this.r=e,this.v=i}getPoint(t,e=new D){let i=t*Math.PI*2,s=i*this.v,r=this.R+this.r*Math.cos(s);return e.set(r*Math.cos(i),this.r*Math.sin(s),-r*Math.sin(i))}};function ep({d:n,D:t,b:e,cor:i,lado_mola_baixo:s},r){let o=new X,a=e/2,c=n/2,l=t/2,h=l-c,d=Math.min(.5,e*.05),f=a-e*.3,u=[[l-d,-a],[l,-a+d],...[.3,.7].flatMap(v=>{let M=-a+e*v,y=e*.05;return[[l,M-y],[l-.12,M-y*.3],[l-.12,M+y*.3],[l,M+y]]}),[l,a-d],[l-d,a],[c+h*.62,a],[c+h*.5,a-e*.55],[c+h*.3,a-e*.08],[c+h*.12,a-e*.1],[c-.25,f],[c+h*.1,f-e*.22],[c+h*.16,-a+e*.32],[c+.15,-a+e*.12],[c+h*.12,-a],[c+h*.42,-a],[c+h*.47,-a+Math.min(.6,e*.06)],[l-h*.24,-a+Math.min(.6,e*.06)],[l-h*.19,-a]];o.add(new L(le(u,{seg:160},28),Ce(r,i,"borracha_preta")));let p=Math.max(.45,Math.min(1.3,h*.09)),_=c+h*.25+p,m=Math.round(2*Math.PI*_/(p*.95)),g=new L(new Hn(new ru(_,p,m),m*10,p*.28,6,!0),r("aco"));return g.position.y=a-e*.08-p*.9,o.add(g),s&&(o.rotation.x=Math.PI),o}function np({b:n,h:t,L:e,cor_face:i,cor_lado:s},r){let o=n/2,a=Math.max(e-n,.1),c=new Nn;c.moveTo(-a/2,-o),c.lineTo(a/2,-o),c.absarc(a/2,0,o,-Math.PI/2,Math.PI/2,!1),c.lineTo(-a/2,o),c.absarc(-a/2,0,o,Math.PI/2,3*Math.PI/2,!1);let l=Ue(c,t,{chanfro:Math.min(.5,t*.08),curvas:32});l.rotateX(-Math.PI/2);let h=new X,d=Ce(r,i,"aco_usinado");return h.add(new L(l,[d,Ce(r,s||i,"aco_usinado")])),h}function ip({b:n,h:t,D:e,cor_face:i,cor_lado:s,deitada:r},o){let a=e/2,c=a-t,l=Math.sqrt(Math.max(a*a-c*c,.01)),h=Math.atan2(c,l)*-1,d=new Nn;d.moveTo(-l,0),d.lineTo(l,0),d.absarc(0,-c,a,Math.atan2(c,l),Math.PI-Math.atan2(c,l),!1),d.closePath();let f=Ue(d,n,{chanfro:Math.min(.4,n*.08),curvas:48});f.translate(0,0,-n/2);let u=new X,p=Ce(o,i,"aco_usinado"),_=new L(f,[p,Ce(o,s||i,"aco_usinado")]);return r&&(_.rotation.x=-Math.PI/2),u.add(_),u}function sp({tipo:n="E",d:t,s:e,cor:i,giro:s=0,abertura:r},o){let a=n!=="I";e=e||Math.max(.8,t*.05);let c=a?t*.13+.4:t*.085+.9,l=c*.62,h=a?t*.16+1:t*.12+2,d=t<10?1:t<18?1.7:t<=48?2:2.5,f=a?t*.928/2:t*1.068/2,u=r||.1,p=.42,_=Math.PI-u,m=140,g=[],v=[];for(let x=0;x<=m;x++){let b=-_+2*_*x/m,R=Math.abs(b)/_,E=l+(c-l)*Math.cos(R*Math.PI/2)**2;if(Math.abs(b)>_-p){let O=Math.min(1,(Math.abs(b)-(_-p))/.08);E=E+(h-E)*O}let N=b,F=Math.cos(N),P=Math.sin(N);a?(v.push([f*F,f*P]),g.push([(f+E)*F,(f+E)*P])):(g.push([f*F,f*P]),v.push([(f-E)*F,(f-E)*P]))}let M=[...g,...v.reverse()],y=Xe(M);for(let x of[-1,1]){let b=x*(_-p*.48),R=a?f+h*.55:f-h*.55;y.holes.push(He(We(R*Math.cos(b),R*Math.sin(b),d/2,28)))}let S=Ue(y,e,{chanfro:Math.min(.18,e*.15),seg:1,curvas:12});S.rotateX(-Math.PI/2);let w=new X;return w.add(new L(S,Ce(o,i,"preto"))),w.rotation.y=s*Math.PI/180,w}function ey(n){let t=[[12.7,14.38],[15.875,18.11],[19.05,22.78],[25.4,29.29],[31.75,35.76],[38.1,45.44]];for(let[e,i]of t)if(Math.abs(e-n)<.6)return i;return n*1.17}function ny(n,t,e,i=40){let s=n/(2*Math.sin(Math.PI/e)),r=.505*t+.069,o=n*(.6+1/Math.tan(Math.PI/e))/2,a=Math.tan(20*Math.PI/180),c=Math.PI*o/e,l=Math.max(0,(c-.045*n-r-(o-s)*a)/(o-s)**2),h=g=>g<=s?-1:r+(g-s)*a+l*(g-s)**2,d=(g,v,M)=>{let y=Math.cos(M),S=Math.sin(M),w=g*y+v*S,x=Math.abs(-g*S+v*y);return(w-s)**2+x*x<r*r?!0:w>s&&x<h(w)},f=e*i,u=90,p=s-r*1.2,_=[];for(let g=0;g<f;g++){let v=g/f*Math.PI*2,M=Math.round(v*e/(Math.PI*2)),y=[M-1,M,M+1].map(b=>b*2*Math.PI/e),S=o,w=Math.cos(v),x=Math.sin(v);for(let b=0;b<=u;b++){let R=p+(o-p)*b/u;if(y.some(E=>d(R*w,R*x,E))){let E=R-(o-p)/u,T=R;for(let N=0;N<8;N++){let F=(E+T)/2;y.some(P=>d(F*w,F*x,P))?T=F:E=F}S=(E+T)/2;break}}_.push([S*w,S*x])}return{pts:_.map((g,v)=>{let M=_[(v-1+f)%f],y=_[v],S=_[(v+1)%f];return[(M[0]+2*y[0]+S[0])/4,(M[1]+2*y[1]+S[1])/4]}),Rp:s,Ro:o}}function ou(n,t,e,i,s,r,o=null){let{pts:a}=ny(n,t,e,e>40?22:40),c=Xe(a);if(o){c.holes.push(He(We(0,0,s/2+(o.rebaixo||0),240)));let h=o.furos||0,d=o.pcd||s+30;for(let f=0;f<h;f++){let u=f/h*Math.PI*2+Math.PI/h;c.holes.push(He(We(d/2*Math.cos(u),d/2*Math.sin(u),(o.d_furo||8)/2,24).reverse()))}}else{let h=sl(s);c.holes.push(He(wr(s/2,s>=12?h.b:0,h.t)))}let l=Ue(c,i,{chanfro:Math.min(1.1,i*.09),seg:2,curvas:8});return new L(l,r)}function au(n,t,e,i){let s=sl(e),r=Xe(We(0,0,n/2,96));return r.holes.push(He(wr(e/2,e>=12?s.b:0,s.t))),new L(Ue(r,t,{chanfro:Math.min(1.6,t*.08),seg:2}),i)}function rp({passo:n,rolo:t,z:e,larg:i,furo:s,cubo:r,z2:o,cor:a,cor_cubo:c,aro:l,em_pe:h},d){let f=new X,u=Ce(d,a,"aco_claro"),p=Ce(d,c||a,"aco_claro"),_=n/(2*Math.sin(Math.PI/e));i=i||n*.58,s=s||Math.max(12,Math.min(_*.7,_-n*1.4)*.9);let m=!!o,g=M=>2*M-t-1.5;if(m){let M=ey(n),y=ou(n,t,e,i,s,u),S=ou(n,t,o,i,s,u);S.position.z=M,f.add(y,S);let w=n/(2*Math.sin(Math.PI/o)),x=Math.min(r&&r.D?r.D:Math.min(_,w)*2-n*1.6,g(Math.min(_,w))),b=au(Math.min(x,Math.min(_,w)*2-n*1.6),M-i+.4,s,u);if(b.position.z=i-.2,f.add(b),r&&r.L>M+i){let R=au(x,r.L-M-i+.2,s,p);R.position.z=M+i-.2,f.add(R)}}else{if(f.add(ou(n,t,e,i,s,u,l)),l&&l.rebaixo){let M=s/2,y=M+l.rebaixo+.3,S=i-(l.prof||2.5);f.add(new L(le([[M,0],[y,0],[y,S],[M+.6,S],[M,S-.6]],{seg:240}),u).rotateX(Math.PI/2))}if(r&&r.L>i+.5&&r.D){let M=au(Math.min(r.D,g(_)),r.L-i+.2,s,p);M.position.z=i-.2,f.add(M)}}h||(f.rotation.x=-Math.PI/2);let v=new X;return v.add(f),v}function cu(n,t,e,i,s=.8){let r=t/2,o=r*s,a=60,c=[];for(let f=0;f<=a;f++){let u=-r+(n+2*r)*f/a,p;u<=0?p=Math.sqrt(Math.max(r*r-u*u,0)):u>=n?p=Math.sqrt(Math.max(r*r-(u-n)**2,0)):p=o+(r-o)*(1+Math.cos(2*Math.PI*u/n))/2,c.push([u,p])}let l=c.slice(1,-1).reverse().map(([f,u])=>[f,-u]),h=Xe([...c,...l]);h.holes.push(He(We(0,0,i/2,as.segc)),He(We(n,0,i/2,as.segc)));let d=Ue(h,e,{chanfro:as.curv>3?Math.min(.35,e*.15):0,seg:1,curvas:as.curv});return d.rotateX(-Math.PI/2),d}function op(n,t,e=0){let i=t/2;return le([[0,-i-e],[n*.75,-i-e],[n,-i],[n,i],[n*.75,i+e],[0,i+e]],{seg:as.segc},25)}function iy(n,t,e){let i=e/2,s=Math.min(.5,(t-n)*.25);return le([[n,-i],[t-s,-i],[t,-i+s],[t,i-s],[t-s,i],[n,i]],{seg:as.segt})}function sy(n,t,e,i){let s=i/(2*Math.PI),r=[],o=0,a=c=>{let l=e+s*c;return[l*Math.cos(c),-l*Math.sin(c)]};r.push(a(0));for(let c=1;c<t;c++){let l=o,h=o+2,[d,f]=r[c-1];for(let u=0;u<40;u++){let p=(l+h)/2,[_,m]=a(p);Math.hypot(_-d,m-f)<n?l=p:h=p}o=(l+h)/2,r.push(a(o))}return r}var as={curv:8,segc:32,segt:48};function ap({passo:n,rolo:t,larg_int:e,placa_h:i,placa_e:s,elos:r=8,cor:o,espiral:a},c){Object.assign(as,a?{curv:3,segc:10,segt:14}:{curv:8,segc:32,segt:48});let l=new X,h=Math.max(3,r);h%2===0&&(h+=1);let d=t*.5,f=t*.62,u=e/2,p=e/2+s+.15,_=e+4*s+.3+1.2,m=Ce(c,o,"oxidado"),g=cu(n,i,s,f,.86),v=cu(n,i*.94,s,d,.78),M=a?sy(n,h+1,n*1.25,i*1.1):Array.from({length:h+1},(T,N)=>[N*n,0]),y=T=>T.map(([N,F,P,O])=>new ve().compose(new D(N,O,F),new cn().setFromAxisAngle(new D(0,1,0),P),new D(1,1,1))),S=[],w=[],x=[],b=[];for(let T=0;T<=h;T++)x.push([M[T][0],M[T][1],0,0]),T>0&&T<h&&b.push([M[T][0],M[T][1],0,0]);for(let T=0;T<h;T++){let[N,F]=M[T],[P,O]=M[T+1],U=Math.atan2(-(O-F),P-N);T%2===0?w.push([N,F,U,p],[N,F,U,-p-s]):S.push([N,F,U,u],[N,F,U,-u-s])}let R=(T,N,F)=>{let P=y(F),O=new ai(T,N,P.length);return P.forEach((U,B)=>O.setMatrixAt(B,U)),O};l.add(R(g,m,S)),l.add(R(v,m,w)),l.add(R(op(d/2,_,.4),a?m:c("aco"),x)),l.add(R(iy(f/2,t/2,e-.4),a?m:c("aco_escuro"),b)),a||(l.position.x=-(h*n)/2);let E=new X;return E.add(l),E}function cp({passo:n,rolo:t,larg_int:e,placa_h:i,placa_e:s,cor:r},o){Object.assign(as,{curv:8,segc:32,segt:48});let a=new X,c=Ce(o,r,"oxidado"),l=t*.5,h=e/2+s+.15,d=cu(n,i*.94,s,l,.78),f=new L(d,c);f.position.y=-h-s,a.add(f);let u=new L(d,c);u.position.y=h,a.add(u);let p=e+2*(s+.15)+2*s+3.2,_=p/2-(h+s)-1.2;for(let x of[0,n]){let b=new L(op(l/2,p,.3),c);b.position.set(x,_*0+1.3,0),a.add(b)}let m=l*.36,g=l*.42,v=n+l*1,M=[];M.push([v,m+g],[0,m+g]);for(let x=1;x<24;x++){let b=Math.PI/2+Math.PI*x/24;M.push([(m+g)*Math.cos(b),(m+g)*Math.sin(b)])}M.push([0,-(m+g)],[v,-(m+g)],[v+.6,-m-g*.3],[v,-m],[0,-m]);for(let x=1;x<24;x++){let b=-Math.PI/2-Math.PI*x/24;M.push([m*Math.cos(b),m*Math.sin(b)])}M.push([0,m],[v,m],[v+.6,m+g*.3]);let y=Ue(Xe(M),.8,{chanfro:.12,seg:1});y.rotateX(-Math.PI/2);let S=new L(y,c);S.position.y=h+s+.15,a.add(S),a.position.x=-n/2;let w=new X;return w.add(a),w.rotation.x=-Math.PI/2,w}function ry(n,t,e=12){let i=n/2,s=[],r=[[i-t,i-t,0],[-i+t,i-t,Math.PI/2],[-i+t,-i+t,Math.PI],[i-t,-i+t,3*Math.PI/2]];for(let[o,a,c]of r)for(let l=0;l<=e;l++){let h=c+Math.PI/2*(l/e);s.push([o+t*Math.cos(h),a+t*Math.sin(h)])}return s}function lp({L:n,J:t,furo_fix:e,A:i,H:s,d:r,D_rol:o,cor:a,sem_rolamento:c},l){let h=new X,d=Ce(l,a,"ferro_pintado"),f=o||2*r+1.5,u=.5*r+4,p=1.2*r+2,m=Math.min(n*.8,f+20)/2,g=f/2,v=s/2,M=Xe(ry(n,n*.16));for(let[B,Y]of[[1,1],[-1,1],[-1,-1],[1,-1]])M.holes.push(He(We(B*t/2,Y*t/2,e/2,32)));M.holes.push(He(We(0,0,m-1,96)));let y=Ue(M,i,{chanfro:1.2,seg:2,curvas:12});y.rotateX(-Math.PI/2),h.add(new L(y,d));for(let[B,Y]of[[1,1],[-1,1],[-1,-1],[1,-1]]){let z=le([[e/2+.2,i-.1],[e/2+4.5,i-.1],[e/2+4,i+1.2],[e/2+.6,i+1.2],[e/2+.2,i+.8]],{seg:48}),W=new L(z,d);W.position.set(B*t/2,0,-Y*t/2),h.add(W)}for(let[B,Y]of[[1,1],[-1,1],[-1,-1],[1,-1]]){let z=t/2*Math.SQRT2-m-e/2-3;if(z<=2)continue;let W=new L(le([[.01,0],[3.2,0],[2.2,1],[.01,1]],{seg:24}),d);W.scale.set(1,z,1),W.rotation.z=-Math.PI/2;let k=Math.atan2(-Y,B),Q=new X;Q.rotation.y=-k,W.position.set(m-1,i-.6,0),Q.add(W),h.add(Q)}let S=[],w=s,x=.05,b=B=>Math.sqrt(Math.max(g*g-(B-v)**2,0));for(let B=0;B<=24;B++){let Y=w-.6-(w-x-1.2)*B/24;S.push([b(Y),Y])}let R=[[b(x+.6)-.6,x],[m,x],[m,i-.1],[m+5,i-.1],[m+1.5,i+2.2],[m,i+5],[m,s-3],[m-1,s-1],[m-3,s],[b(s-.6)+.6,s],...S],E=new L(le(R,{seg:128},30),d);if(h.add(E),c){let B=S.map(([k,Q])=>[k-.02,Q]),Y=[...B,...B.slice().reverse().map(([k,Q])=>[k-.4,Q])];h.add(new L(le(Y,{seg:128},30),Ce(l,"assento_usinado")));let z=new L(new kt(2.2,2.2,6,16),l("furo"));z.rotation.z=Math.PI/2,z.position.set(m-2,(i+s)/2+1,0);let W=new X;return W.rotation.y=-1.45,W.add(z),h.add(W),h}let T=su({d:r,D:f,B:u,B_int:p},l);T.position.y=v,h.add(T);let N=(g+m)/2+1,F=new D(N*Math.cos(.8),s,-N*Math.sin(.8)),P=new L(new kt(4.2,4.2,4,6),l("latao"));P.position.copy(F).setY(s+2),h.add(P);let O=new L(new kt(2.2,2.6,3,24),l("latao"));O.position.copy(F).setY(s+5.5),h.add(O);let U=new L(new kt(1.6,2.9,2.6,24),l("latao"));return U.position.copy(F).setY(s+8.3),h.add(U),h}function hp({d1:n,d:t,B:e,porca_D:i,porca_B:s,arruela_D:r,cor:o,pose_foto:a},c){let l=new X,h=Ce(c,o,"aco_escuro"),d=n/2,f=t/2,u=f-e/24,p=-e/2,_=e/2,m=_-s-2.2,g=f+.3,v=.07,M=[[d,p],[u-.5,p],[u,p+.5],[f-(_-m)/24,m],[g,m+.4],[g,_-.6],[g-.6,_],[d,_]],y=le(M,{seg:120,phiStart:v/2,phiLength:Math.PI*2-v});l.add(new L(y,h));let S=Xe(M.map(([at,St])=>[at,St]));for(let at of[v/2,-v/2]){let St=new Ui(S),Wt=new L(St,h);Wt.rotation.y=at,Wt.material.side=2,l.add(Wt)}let w=1.25,x=a?6:3.2,b=(r||i)/2-x,R=g+.2,E=13,T=[],N=a?.4:.55;for(let at=0;at<E;at++){let St=at/E*Math.PI*2,Wt=St+Math.PI*2/E*N,Ct=St+Math.PI*2/E;for(let Rt=0;Rt<=4;Rt++){let Vt=St+(Wt-St)*Rt/4;T.push([(b+x)*Math.cos(Vt),(b+x)*Math.sin(Vt)])}for(let Rt=0;Rt<=4;Rt++){let Vt=Wt+(Ct-Wt)*Rt/4;T.push([b*Math.cos(Vt),b*Math.sin(Vt)])}}let F=Xe(T);F.holes.push(He(We(0,0,R,64)));let P=Ue(F,w,{chanfro:.15,seg:1});P.rotateX(-Math.PI/2);let O=new L(P,h);O.position.y=m+.6,a||l.add(O);let U=i/2,B=4,Y=Math.max(4,i*.1),z=Math.max(2,i*.045),W=[],k=160;for(let at=0;at<k;at++){let St=at/k*Math.PI*2,Wt=U;for(let Ct=0;Ct<B;Ct++){let Rt=Ct/B*Math.PI*2+Math.PI/4,Vt=Math.atan2(Math.sin(St-Rt),Math.cos(St-Rt));Math.abs(Vt*U)<Y/2&&(Wt=U-z)}W.push([Wt*Math.cos(St),Wt*Math.sin(St)])}let Q=Xe(W);Q.holes.push(He(We(0,0,g-.6,96)));let ct=Ue(Q,s,{chanfro:.8,seg:2});ct.rotateX(-Math.PI/2);let q=new L(ct,a?h:c("oxidado"));if(q.position.y=a?m+.6:m+.6+w+.1,l.add(q),!a)return l;l.rotation.x=Math.PI;let $=new X;$.add(l);let ot=b+x;O.position.set(0,0,0);let dt=new X;return dt.add(O),O.rotation.x=Math.PI/2,dt.position.set(i/2+1,ot-e/2,i*.12),dt.rotation.y=1.35,dt.rotation.z=.08,$.add(dt),$}var ue=Math.PI,gt=(n,t)=>new L(n,t);function Be(n){return{ferroPreto:n.novo("cx_ferro_preto",{color:2303272,metalness:.35,roughness:.72,clearcoat:.15,clearcoatRoughness:.7}),pretoUsinado:n.novo("cx_preto_usinado",{color:3422011,metalness:.9,roughness:.32}),acoBloco:n.novo("cx_aco_bloco",{color:7106676,metalness:.92,roughness:.34}),acoMorno:n.novo("cx_aco_morno",{color:6445651,metalness:.9,roughness:.36}),acoAzul:n.novo("cx_aco_azul",{color:4148588,metalness:.72,roughness:.38,clearcoat:.3,clearcoatRoughness:.4}),acoAzulClaro:n.novo("cx_aco_azul_claro",{color:8228782,metalness:.9,roughness:.3}),fundidoCinza:n.novo("cx_fundido_cinza",{color:5198679,metalness:.25,roughness:.8}),fundidoEscuro:n.novo("cx_fundido_escuro",{color:3026994,metalness:.3,roughness:.95}),fundidoClaro:n.novo("cx_fundido_claro",{color:11909306,metalness:.95,roughness:.3}),ferrugem:n.novo("cx_ferrugem",{color:5981751,metalness:.35,roughness:.88}),acoPardo:n.novo("cx_aco_pardo",{color:6182220,metalness:.55,roughness:.55}),papelao:n.novo("cx_papelao",{color:10389355,metalness:0,roughness:1}),plasticoBranco:n.novo("cx_plastico_branco",{color:15658730,metalness:0,roughness:.45}),zincado:n.novo("cx_zincado",{color:11187391,metalness:.95,roughness:.3}),furo:n("furo"),interior:n.novo("cx_interior",{color:1513498,metalness:.3,roughness:.85,side:1}),acoAzulEscuro:n.novo("cx_aco_azul_escuro",{color:2830912,metalness:.75,roughness:.4,clearcoat:.25,clearcoatRoughness:.45}),acoMornoClaro:n.novo("cx_aco_morno_claro",{color:9669248,metalness:.95,roughness:.3})}}function he(n,t=[]){let e=Xe(n);for(let i of t)e.holes.push(He(i));return e}function Tn(n,t,e,i=0,s=0,r=8){if(e=Math.min(e,n/2,t/2),e<.01)return[[i-n/2,s-t/2],[i+n/2,s-t/2],[i+n/2,s+t/2],[i-n/2,s+t/2]];let o=[],a=[[i+n/2-e,s-t/2+e,-ue/2],[i+n/2-e,s+t/2-e,0],[i-n/2+e,s+t/2-e,ue/2],[i-n/2+e,s-t/2+e,ue]];for(let[c,l,h]of a)o.push(...os(c,l,e,h,h+ue/2,r));return o}function Ar(n,t,e,i=0,s=20){let r=[];for(let o=0;o<n;o++){let a=i+o*2*ue/n;r.push(We(t/2*Math.cos(a),t/2*Math.sin(a),e/2,s))}return r}function Ds(n,t=0){let e=n/Math.sqrt(3),i=[];for(let s=0;s<6;s++){let r=t+s*ue/3;i.push([e*Math.cos(r),e*Math.sin(r)])}return i}function rl(n,t,e=18){let[i,s,r]=n,o=(S,w)=>{let x=w[0]-S[0],b=w[1]-S[1],R=Math.hypot(x,b);return[x/R,b/R]},a=o(i,s),c=o(s,r),l=S=>[-S[1],S[0]],h=l(a),d=l(c),f=a[0]*c[1]-a[1]*c[0],u=(S,w,x)=>[S[0]+w[0]*x,S[1]+w[1]*x],p=S=>Math.atan2(S[1],S[0]),_=(S,w,x)=>{for(;x<w;)x+=2*ue;return os(S[0],S[1],t,w,x,e)},m=(S,w,x,b)=>{let R=w[0]*b[1]-w[1]*b[0],E=((x[0]-S[0])*b[1]-(x[1]-S[1])*b[0])/R;return[S[0]+w[0]*E,S[1]+w[1]*E]},g=[];g.push(u(i,h,-t)),f>0?(g.push(u(s,h,-t)),g.push(..._(s,p([-h[0],-h[1]]),p([-d[0],-d[1]]))),g.push(u(s,d,-t))):g.push(m(u(i,h,-t),a,u(s,d,-t),c)),g.push(..._(r,p([-d[0],-d[1]]),p([-d[0],-d[1]])+ue)),f<0?(g.push(u(s,d,t)),g.push(..._(s,p(d),p(h))),g.push(u(s,h,t))):g.push(m(u(s,d,t),c,u(i,h,t),a)),g.push(..._(i,p(h),p(h)+ue));let v=[];for(let S of g){let w=v[v.length-1];(!w||Math.hypot(S[0]-w[0],S[1]-w[1])>.05)&&v.push(S)}let M=v[0],y=v[v.length-1];return Math.hypot(M[0]-y[0],M[1]-y[1])<.05&&v.pop(),v}function Ae(n,t,e=0,i={chanfro:0}){let s=Ue(n,t,i);return s.rotateX(-ue/2),s.translate(0,e,0),s}function Xn(n,t,e=0,i={chanfro:0}){let s=Ue(n,t,i);return s.translate(0,0,e),s}function Ns(n,t,e=0,i={chanfro:0}){let s=Ue(n,t,i);return s.rotateY(ue/2),s.translate(e,0,0),s}var Qe=(n,t=72)=>le(n,{seg:t}),Tr=(n,t=72)=>{let e=le(n,{seg:t});return e.rotateX(ue/2),e},Vo=(n,t=72)=>{let e=le(n,{seg:t});return e.rotateZ(-ue/2),e},ui=(n,t,e,i)=>[[Math.max(t,.01),e],[n,e],[n,i],[Math.max(t,.01),i]];function Rr(n,t,e,i,s){let r=[],o=Math.max(1,Math.floor((e-t)/i)),a=(e-t)/o;for(let c=0;c<o;c++){let l=t+c*a;r.push([n-s*.15,l+a*.05],[n,l+a*.4],[n-s,l+a*.9])}return r.push([n-s*.15,e]),r}function cs(n,t,e,i,s,r,o){let a=new kt(o,o,.3,20);return r==="x"&&a.rotateZ(ue/2),r==="z"&&a.rotateX(ue/2),a.translate(e,i,s),gt(a,t.furo)}function up(n,t,e,i,s,r=24,o=16){let a=new $n(n,r,o);return a.translate(t,e,i),gt(a,s)}function ol(n,t,e,i="y",s=0,r=0,o=0){let a=new je(n,t,10,48);return i==="y"&&a.rotateX(ue/2),i==="x"&&a.rotateY(ue/2),a.translate(s,r,o),gt(a,e)}function Cr(n,t,e=32){let i=e*ue/180,s=new X;return s.add(n),s.quaternion.setFromAxisAngle(new D(Math.cos(i),0,-Math.sin(i)),t*ue/180),s}function Pr(n,t){var R,E,T,N,F,P;let e=Be(n),i=new X,{L:s,H:r,t:o}=t,a=t.mat,c=r/2,l=he(Tn(s,r,0,0,c),[ne.circulo(0,c,t.Ra,72)]);i.add(gt(Ns(l,o,s/2-o),a)),i.add(gt(Ns(l,o,-s/2),a));for(let O of[1,-1]){let U=Vo([[t.Ra,-1.8],[t.Ra+1.8,.04],[t.Ra,.04]],96);O<0&&U.rotateY(ue),U.translate(O*s/2,c,0),i.add(gt(U,n("aco_usinado")))}let h=he(Tn(s-2*o,s,0));i.add(gt(Ae(h,o,r-o),a));let d=he(Tn(s-2*o,s,0),[ne.circulo(0,0,t.Rf,48)]);i.add(gt(Ae(d,o,0),a));let f=he(Tn(s-2*o,r-2*o,0,0,c),[ne.circulo(0,c,t.hub.Ri+.7,64)]);i.add(gt(Xn(f,o,s/2-o),a));let u=he(Tn(s-2*o,r-2*o,0,0,c),[ne.circulo(0,c,t.hub.Ri*.8,64)]);i.add(gt(Xn(u,o,-s/2),a));let p=t.hub,_=s/2,m=(R=p.din)!=null?R:14,g=(E=p.Rin)!=null?E:p.Ri+9,v=[[p.Ri-5,-o-m],[g,-o-m],[g,-.5]];p.colar?v.push([p.colar.R,-.5],[p.colar.R,p.colar.h-1],[p.colar.R-1,p.colar.h]):v.push([p.Ro,-.5]),v.push([p.Ro,p.colar?p.colar.h:0],[p.Ro,p.h-1.5],[p.Ro-1.5,p.h],[p.Rc,p.h],[p.Rc,p.h-p.pc],[p.Ri,p.h-p.pc],[p.Ri,-o+4],[p.Ri-5,-o+4]);let M=Tr(v,96);M.translate(0,c,_),i.add(gt(M,t.matHub||a)),p.colar&&p.colar.ranhura&&i.add(ol(p.colar.R+.2,.9,e.furo,"z",0,c,_+p.colar.h*.5));let y=Tr(ui(p.Ri-.2,p.Ri-7,-o+4.1,-o+12),64);y.translate(0,c,_),i.add(gt(y,e.pretoUsinado));let S=Tr(ui(p.Ri*.8+8,p.Ri*.8,0,m),64);S.translate(0,c,-s/2+o-.01),i.add(gt(S,a));let w=Qe(ui(t.Rf+7,t.Rf,o-.01,o+m*.8),64);i.add(gt(w,a));let x=new ie(s-2*o-.6,r-2*o-.6,s-2*o-.6);x.translate(0,c,0),i.add(gt(x,e.interior));let b=s/2-((T=t.mf)!=null?T:9);for(let O of[1,-1])for(let U of[-1,1])for(let B of[-1,1])i.add(cs(n,e,O*(s/2+.06),c+B*(r/2-((N=t.mf)!=null?N:9)),U*b,"x",(F=t.rRosca)!=null?F:3));for(let O of[-1,1])for(let U of[-1,1])i.add(cs(n,e,O*(s/2-8),c+U*(r/2-8),s/2+.06,"z",2.6));for(let[O,U,B]of t.furosTopo||[])i.add(cs(n,e,O,r+.06,U,"y",B));if(t.trilho){let{rw:O,sw:U,rh:B}=t.trilho,Y=[[-s/2,s/2-O],[s/2-U,s/2-O],[s/2-U,-s/2],[s/2,-s/2],[s/2,s/2],[-s/2,s/2]];i.add(gt(Ae(he(Y),B,r-.01,{chanfro:.8}),a));for(let[z,W,k]of t.trilho.furos)i.add(cs(n,e,z,r+B+.06,W,"y",k));if(t.trilho.canal){let z=new ie(s*.62,.4,O*.45);z.translate(-s*.08,r+B+.1,-s/2+O*.5),i.add(gt(z,e.furo))}}return i.rotation.y=(P=t.giro)!=null?P:-.42,i}function al(n,t){var o,a;let e=Be(n),i=new X,s=rl(t.P,t.R),r=t.B||t.P;if(t.tipo==="tampa"){let c=he(s,r.map(l=>ne.circulo(l[0],l[1],t.rFuro,32)).concat((t.furosPeq||[]).map(([l,h,d])=>ne.circulo(l,h,d,16))));if(i.add(gt(Ae(c,t.e,0,{chanfro:.8}),t.mat)),t.labio){let l=rl(t.P,t.R-t.labio.l);i.add(gt(Ae(he(s,[l]),t.labio.h,t.e-.01,{chanfro:.5}),t.mat))}for(let l of r){let h=Qe([[t.rFuro,t.e-.01],[t.rBoss,t.e-.01],[t.rBoss,t.e+t.hBoss-.8],[t.rBoss-.8,t.e+t.hBoss],[t.rFuro+.6,t.e+t.hBoss],[t.rFuro,t.e+t.hBoss-.6]],56);h.translate(l[0],0,-l[1]),i.add(gt(h,t.matBoss||t.mat))}for(let[l,h]of t.nerv||[]){let d=h[0]-l[0],f=h[1]-l[1],u=Math.hypot(d,f),p=new ie(u,t.hNerv,t.lNerv);p.rotateY(Math.atan2(f,d)),p.translate((l[0]+h[0])/2,t.e+t.hNerv/2-.01,-(l[1]+h[1])/2),i.add(gt(p,t.mat))}for(let[l,h,d,f]of t.pinos||[]){let u=new kt(d,d,f,16);u.translate(l,t.e+f/2,-h),i.add(gt(u,t.matBoss||t.mat))}}else{let c=he(s,r.map(h=>ne.circulo(h[0],h[1],t.rFuro,32)));i.add(gt(Ae(c,t.e,0,{chanfro:.8}),t.mat));let l=rl(t.P,t.R-t.parede);i.add(gt(Ae(he(s,[l]),t.H-t.e-.6,t.e-.01,{chanfro:0}),t.mat)),i.add(gt(Ae(he(s,[l]),.6,t.H-.6,{chanfro:.2}),t.matBorda||t.mat)),t.matFundo&&i.add(gt(Ae(he(l,r.map(h=>ne.circulo(h[0],h[1],t.rFuro,32))),.3,t.e,{chanfro:0}),t.matFundo));for(let h of r){if(!t.rBoss)continue;let d=Qe([[t.rFuro,t.e-.01],[t.rBoss+2,t.e-.01],[t.rBoss,t.e+2],[t.rBoss,t.e+t.hBoss-.8],[t.rBoss-.8,t.e+t.hBoss],[t.rFuro+.6,t.e+t.hBoss],[t.rFuro,t.e+t.hBoss-.6]],56);d.translate(h[0],0,-h[1]),i.add(gt(d,t.matBoss||t.mat))}}return i.rotation.y=(o=t.giro)!=null?o:0,Cr(i,(a=t.incl)!=null?a:26)}function dp(n,t){let e=new X,i=he(ne.circulo(0,0,t.Rf,96),[ne.circulo(0,0,t.Rb,64),...Ar(t.nf,t.pcd,t.df,ue/4)]);return e.add(gt(Ae(i,t.ef,0,{chanfro:.8}),t.matFl)),e.add(gt(Qe(t.perfilCubo,96),t.matCubo)),e}function oy(n){let t=Be(n),e=new X,i=70,s=15,r=14,o=80,a=13,c=147,l=12,h=i-s,d=he(Tn(2*h,c-a-2*l,0,0,(c+a)/2),[ne.circulo(0,o,46,72)]);e.add(gt(Ns(d,r,i-r),t.ferroPreto)),e.add(gt(Ns(d,r,-i),t.ferroPreto));let f=he(Tn(2*h,c-a-2*l,0,0,(c+a)/2));e.add(gt(Xn(f,r,i-r),t.ferroPreto)),e.add(gt(Xn(f,r,-i),t.ferroPreto));for(let M of[-1,1])for(let y of[-1,1]){let S=new kt(s,s,c-a-2*l,32);S.translate(M*h,(c+a)/2,y*h),e.add(gt(S,t.ferroPreto))}let u=he(Tn(2*i,2*i,s,0,0,10),[ne.circulo(0,0,50,72)]);e.add(gt(Ae(u,l,c-l,{chanfro:0}),t.ferroPreto)),e.add(gt(Ae(u,l,a,{chanfro:0}),t.ferroPreto));let p=he(ne.circulo(0,0,80,96),[ne.circulo(0,0,50,72),...Ar(4,140,11,ue/4)]);e.add(gt(Ae(p,13,c-.02,{chanfro:1}),t.pretoUsinado)),e.add(gt(Ae(p,13,.02,{chanfro:1}),t.pretoUsinado));let _=he(ne.circulo(0,o,62,96),[ne.circulo(0,o,46,72),...Ar(4,108,10,ue/4).map(M=>M.map(([y,S])=>[y,S+o]))]);e.add(gt(Ns(_,9,i-.02,{chanfro:1}),t.pretoUsinado)),e.add(gt(Ns(_,9,-i-9+.02,{chanfro:1}),t.pretoUsinado));let m=new ie(2*(i-r)-.6,c-a-2*l-.6,2*(i-r)-.6);m.translate(0,(c+a)/2,0),e.add(gt(m,t.interior));let g=[];for(let M of[-1,1])for(let y of[-1,1])g.push(ne.circulo(M*46,o+y*46,5.5,20));e.add(gt(Xn(he(Tn(112,112,20,0,o),g),8,i-.02,{chanfro:1.2}),t.ferroPreto)),e.add(gt(Xn(he(Tn(84,84,12,0,o)),3,i+7.9,{chanfro:.8}),t.pretoUsinado));let v=Tr(ui(15,.01,i+10.8,i+12.8),48);v.translate(0,o,0),e.add(gt(v,n("aco_escuro"))),e.add(gt(Xn(he(Ds(24,ue/6)),9,i+12.7,{chanfro:1.2}),n("aco")));for(let M of[-1,1])for(let y of[-1,1]){let S=Xn(he(Ds(13)),6,i+7.9,{chanfro:.8});S.translate(M*46,o+y*46,0),e.add(gt(S,n("aco_escuro")))}return e.add(gt(Tr([[.01,-i-14],[13.5,-i-14],[15,-i-12.5],[15,-i+2],[.01,-i+2]],48).translate(0,122,0),t.ferroPreto)),e.add(cs(n,t,0,122,-i-14.1,"z",7)),e.rotation.y=-.44,e}function fp(n,t){let e=Be(n),i=new X,s=44,r=53,o=15,a=he(ne.circulo(0,0,75,96),[ne.circulo(0,0,s,72),...Ar(3,128,11,-.66)]);i.add(gt(Ae(a,o,0,{chanfro:1.2}),e.acoBloco));let c=t.H,l=ne.arco(r+6,o+6,6,-ue/2,-ue,8).map(([h,d])=>[h,d]);return i.add(gt(Qe([[s,o-.1],[r+6,o-.1],...l.slice(1),[r,c-1.5],[r-1.5,c],[s+4,c],[s+4,c-t.pc],[s,c-t.pc-2]],96),e.pretoUsinado)),i}function pp(n,t){let e=Be(n),i=new X,s=64,r=23,o=20.5,a=14,c=t?[ne.circulo(0,0,a,64)]:[];i.add(gt(Ae(he(Ds(s),c),r,0,{chanfro:2.2}),n("oxidado")));let l=r+24,h=[[o-1,r-.5],...Rr(o,r,l-2,2.5,1.5),[o-1.5,l]],d;return t?d=[[a,r-.5],...h,[a+2,l],[a+1.4,l-.6],...Rr(a+1.4,r+1,l-1,2.5,1.4).reverse()]:d=[[.01,r-.5],...h,[o-2.5,l+.8],[5,l+2],[3.5,l+1.2],[.01,l+1.2]],i.add(gt(Qe(d,96),e.pretoUsinado)),t&&i.add(gt(Qe(ui(a,a-1,-.5,r),64),n("oxidado"))),i}function ay(n){let t=Be(n),e=new X,i=t.zincado;e.add(gt(Qe([[.01,9],[4.6,9],[4.6,0],[9.6,0],[10.8,1.2],...Rr(11,1.2,22,1.5,.9),[10,22],[10,22.5],[.01,22.5]],72),i)),e.add(gt(Ae(he(Ds(23)),8,22,{chanfro:1.1}),i)),e.add(gt(Qe([[.01,29.9],[5.5,29.9],[5.5,49],[.01,49]],48),i));let s=37,r=14.5,o=1.8,a=-.42,c=ne.arco(0,s,r,a,ue/2,20),l=ne.arco(0,s,r-o,ue/2,a,20);e.add(gt(Qe([...c.map(([f,u])=>[Math.max(f,.01),u]),...l.map(([f,u])=>[Math.max(f,.01),u])],72),i));let h=new kt(4.6,4.6,.3,24);h.translate(0,.12,0),e.add(gt(h,t.furo)),e.rotation.z=-ue/2;let d=new X;return d.add(e),d.rotation.y=.6,d}function cy(n){let t=Be(n),e=new X,i=n("latao");e.add(gt(Qe([[.01,0],[9.4,0],[10.4,1],...Rr(10.5,1,11,1.8,1.1),[8.8,11],[8.8,13.5],[.01,13.5]],72),i)),e.add(gt(Ae(he(Ds(25),[ne.circulo(0,0,9.5,48)]),30,13,{chanfro:1.4}),i)),e.add(gt(Qe(ui(9.6,.01,13,39.5),48),i)),e.add(gt(Qe(ui(9.55,7.6,39.4,41.2),48),n("borracha"))),e.add(gt(Qe([[.01,39.4],[7.7,39.4],[7.7,41.4],[6.8,41.9],[.01,41.9]],48),t.plasticoBranco));for(let[s,r,o]of[[-.8,-.6,2.7],[4,-3,1.6],[3.2,3.2,1.4]])e.add(cs(n,t,s,41.95,r,"y",o));return e}function ly(n){let t=Be(n),e=new X,i=300,s=t.zincado;e.add(gt(Vo(ui(7,.01,21,i-28),40),n("borracha"))),e.add(gt(Vo([[.01,0],[8,0],[9,1],[9,23],[7.5,24],[.01,24]],40),s));for(let o of[8,13,18])e.add(ol(9,.45,t.furo,"x",o,0,0));let r=new X;r.add(gt(Qe([[.01,-1],[4.6,-1],[4.6,5],[.01,5]],24),s)),r.add(gt(Ae(he(Ds(11)),5,5,{chanfro:.6}),s)),r.add(gt(Qe([[.01,9.9],[4.2,9.9],...Rr(4.4,10.5,20,1.2,.5),[3.6,20.6],[.01,20.6]],24),s)),r.rotation.z=ue-.5,r.position.set(2,-3,0),e.add(r),e.add(gt(Vo([[.01,i-30],[7.5,i-30],[8.5,i-29],[8.5,i-6],[6,i-4],[6,i-1],...ne.arco(0,i-1,6,0,ue/2,8).slice(1).map(([o,a])=>[Math.max(o,.01),a])],40),t.acoBloco));for(let o of[i-24,i-18])e.add(ol(8.5,.4,t.furo,"x",o,0,0));return e.rotation.y=1.52,e}function hy(n){let t=new X,e=n.novo("cx_borracha_fecho",{color:1908772,metalness:0,roughness:.62,clearcoat:.2,clearcoatRoughness:.6}),i=[[-15,2],[15,2],[20,-40],[28,-100],[28,-112],[-28,-112],[-28,-100],[-20,-40]];t.add(gt(Xn(he(i),10,-5,{chanfro:2.4,seg:3}),e));let s=Xn(he(Tn(56,24,5,0,0)),9,-4.5,{chanfro:2.2,seg:3});s.rotateX(-1.15),s.translate(0,-118,10),t.add(gt(s,e)),t.add(up(17,0,9,0,e,32,20));let r=new kt(8,9,24,24);r.translate(0,32,0),t.add(gt(r,e));let o=[[-38,42],[38,42],[42,50],[38,60],[-38,60],[-42,50]];t.add(gt(Xn(he(o),18,-9,{chanfro:3.5,seg:3}),e)),t.rotation.x=-ue/2;let a=new X;return a.add(t),a.rotation.y=-.1,a}function uy(n){let t=new X,e=n.novo("cx_aco_galv",{color:12896460,metalness:.9,roughness:.42}),i=20,s=13,r=[...ne.arco(12,0,i/2,ue/2,3*ue/2,20),[46,-i/2],[46,i/2]];t.add(gt(Ae(he(r,[ne.circulo(11,0,5,32)]),s,0,{chanfro:.7}),e));let o=[[45.5,0],[96,0],[96,s]];for(let c of[89,76,63])o.push([c,s],[c,s-9],[c-7,s-9],[c-7,s]);o.push([45.5,s]),t.add(gt(Xn(he(o),i,-i/2,{chanfro:.6}),e));let a=new X;return a.add(t),a.rotation.y=.55,a}function dy(n){let t=Be(n),e=new X,i=he(ne.circulo(0,0,80,128),[ne.circulo(0,0,54,96),...Ar(4,134,13,.5,24)]);return e.add(gt(Ae(i,1.2,0,{chanfro:.15}),t.papelao)),Cr(e,34)}var mp={1056:{rotulo:"Corpo cx. transmiss\xE3o angular \xB7 fundido \xB7 flanges \u2248\xD8160 \xB7 4 furos",fonte:"foto",criar(n){return oy(n)}},1057:{rotulo:"Tampa menor cx. transmiss\xE3o \xB7 flange \u2248\xD8160 \xB7 4 furos",fonte:"foto",criar(n){let t=Be(n);return Cr(dp(n,{Rf:80,Rb:36,nf:4,pcd:138,df:11,ef:11,matFl:t.acoBloco,matCubo:t.acoBloco,perfilCubo:[[36,10.9],[52,10.9],[52,25.5],[50.5,27],[41,27],[41,20],[36,20]]}),12)}},1058:{rotulo:"Tampa menor cx. transmiss\xE3o (alta) \xB7 flange \u2248\xD8160 \xB7 4 furos",fonte:"foto",criar(n){let t=Be(n);return dp(n,{Rf:80,Rb:34,nf:4,pcd:138,df:11,ef:10,matFl:t.acoBloco,matCubo:t.pretoUsinado,perfilCubo:[[34,9.9],[54,9.9],[54,62],[52.5,63.5],[47.5,63.5],[47.5,42],[41,38],[34,38]]})}},1059:{rotulo:"Cubo superior cx. transmiss\xE3o \xB7 flange \u2248\xD8150 \xB7 3 furos",fonte:"foto",criar(n){return fp(n,{H:118,pc:24})}},1060:{rotulo:"Cubo inferior cx. transmiss\xE3o \xB7 flange \u2248\xD8150 \xB7 3 furos",fonte:"foto",criar(n){return fp(n,{H:112,pc:18})}},1108:{rotulo:"Tamp\xE3o fechado \xB7 sext. \u224862 \xB7 rosca \u2248\xD848",fonte:"foto",criar(n){return pp(n,!1)}},1109:{rotulo:"Tamp\xE3o aberto \xB7 sext. \u224862 \xB7 rosca \u2248\xD848",fonte:"foto",criar(n){return pp(n,!0)}},1110:{rotulo:"Respiro cx. transmiss\xE3o \xB7 rosca \u2248M20",fonte:"foto",criar(n){return ay(n)}},1198:{rotulo:"Corpo cx. transm. sup. S/Ouro C118-B \xB7 \u2248110 mm",fonte:"foto",criar(n){let t=Be(n);return Pr(n,{L:110,H:106,t:13,mat:t.acoBloco,Ra:38,Rf:16,hub:{Ri:21,Ro:31,Rc:25,pc:7,h:24}})}},1199:{rotulo:"Corpo cx. transm. inf. S/Ouro C118-C \xB7 \u2248110 mm",fonte:"foto",criar(n){let t=Be(n);return Pr(n,{L:110,H:106,t:13,mat:t.acoBloco,Ra:38,Rf:16,furosTopo:[[-10,8,3.4],[26,8,3.4]],hub:{Ri:21,Ro:31,Rc:25,pc:7,h:26}})}},1200:{rotulo:"Corpo cx. transm. bloco S/Ouro C118-D \xB7 \u2248110 mm",fonte:"foto",criar(n){let t=Be(n);return Pr(n,{L:110,H:100,t:13,mat:t.acoAzul,Ra:34,Rf:16,trilho:{rw:22,sw:26,rh:14,furos:[[-30,-44,3],[12,-44,3],[42,10,3.2],[42,40,3]]},hub:{Ri:18,Ro:28,Rc:23,pc:6,h:24,colar:{R:31,h:6}}})}},1201:{rotulo:"Corpo cx. transm. bloco S/40 C394 \xB7 \u2248120 mm",fonte:"foto",criar(n){let t=Be(n);return Pr(n,{L:120,H:106,t:14,mat:t.acoAzulEscuro,matHub:t.acoMornoClaro,Ra:37,Rf:18,trilho:{rw:24,sw:30,rh:15,canal:!0,furos:[[-42,-48,3.2],[45,-48,3.2],[45,12,3.2],[45,42,3.2]]},hub:{Ri:31,Ro:40,Rc:34,pc:8,h:26,colar:{R:45,h:9,ranhura:!0}}})}},1202:{rotulo:"Corpo cx. transm. inf. S/40 C395 \xB7 \u2248120 mm",fonte:"foto",criar(n){let t=Be(n);return Pr(n,{L:120,H:118,t:14,mat:t.acoBloco,Ra:42,Rf:18,furosTopo:[[-6,10,3.6],[30,10,3.6]],hub:{Ri:32,Ro:42,Rc:36,pc:8,h:30,colar:{R:46,h:5}}})}},1203:{rotulo:"Corpo cx. transm. sup. S/40 C396 \xB7 \u2248120 mm",fonte:"foto",criar(n){let t=Be(n);return Pr(n,{L:120,H:118,t:14,mat:t.acoMorno,Ra:42,Rf:18,hub:{Ri:32,Ro:43,Rc:36,pc:8,h:28,colar:{R:49,h:9,ranhura:!0}}})}},1205:{rotulo:"Tampa da caixa S/Ouro C84 \xB7 \u2248110 \xD7 110",fonte:"foto",criar(n){let t=Be(n),e=new X,i=110,s=t.acoAzulClaro,r=[];for(let c of[-1,1])for(let l of[-1,1])r.push(ne.circulo(c*45,l*45,4.6,24));e.add(gt(Ae(he(Tn(i,i,2),[ne.circulo(0,0,21,64),...r]),6,0,{chanfro:.6}),s)),e.add(gt(Ae(he(Tn(i,i,2),[ne.circulo(0,0,29,64),...r]),4,5.99,{chanfro:0}),s)),e.add(gt(Ae(he(ne.circulo(0,0,47,96),[ne.circulo(0,0,29,64)]),1.6,9.98,{chanfro:.4}),s)),e.add(gt(Ae(he(ne.circulo(0,0,37,96),[ne.circulo(0,0,21,64)]),4,-3.99,{chanfro:.4}),s)),e.add(cs(n,t,0,11.65,-34,"y",2.2));let o=[...ne.arco(0,0,41,ue*.28,ue*.72,20),...ne.arco(0,0,37,ue*.72,ue*.28,20)],a=Ae(he(o),.3,11.5,{chanfro:0});return e.add(gt(a,t.pretoUsinado)),Cr(e,26)}},1207:{rotulo:"Tampa da caixa S/40 C398 \xB7 \u2248120 \xD7 120",fonte:"foto",criar(n){let t=Be(n),e=new X,i=120,s=n("aco_escuro"),r=[];for(let o of[-1,1])for(let a of[-1,1])r.push(ne.circulo(o*49,a*49,5,24));return e.add(gt(Ae(he(Tn(i,i,2),r),10,0,{chanfro:.8}),s)),e.add(gt(Qe([[33,9.9],[45,9.9],[45,14],[43,15],[43,24.5],[42,25.5],[34,25.5],[33,24.5]],96),s)),e.add(gt(Qe(ui(33.2,.01,9.9,13),64),t.fundidoEscuro)),e.add(gt(Qe(ui(37,30,-4,.01),64),s)),Cr(e,22)}},1216:{rotulo:"Tampa cx. pesada S/40 C432 \xB7 \u2248240 mm",fonte:"foto",criar(n){let t=Be(n),e=[[-77,-19],[0,19],[70,-19]];return al(n,{tipo:"tampa",P:[[-87,-24],[0,5],[80,-24]],B:e,R:37,e:6,rFuro:8,rBoss:15,hBoss:9,mat:t.fundidoCinza,matBoss:t.fundidoClaro,labio:{l:3.5,h:4},hNerv:5,lNerv:3.5,furosPeq:[[-30,14,1.6],[-50,-2,1.3]],nerv:[[e[0],e[1]],[e[1],e[2]],[e[1],[0,-34]],[e[0],[-64,-46]],[e[2],[59.5,-48]],[e[1],[-14,36]],[e[1],[14,36]],[e[0],[-108,-29]],[e[2],[100,-30]]],giro:.5})}},1217:{rotulo:"Casco cx. pesada S/40 C433 \xB7 \u2248240 mm",fonte:"foto",criar(n){let t=Be(n);return al(n,{tipo:"casco",P:[[-87,-24],[0,5],[80,-24]],B:[[-77,-19],[0,19],[70,-19]],R:38,e:6,H:22,parede:5,rFuro:9,rBoss:16,hBoss:8,mat:t.fundidoCinza,matBoss:t.fundidoClaro,matBorda:t.fundidoClaro,giro:.5})}},1220:{rotulo:"Tampa cx. pesada S/Ouro C257-B \xB7 \u2248190 mm",fonte:"foto",criar(n){let t=Be(n);return al(n,{tipo:"tampa",P:[[-74,-53],[-6,12],[68,15]],B:[[-64,-40],[-10,25],[54,16]],R:36,e:5,rFuro:6.5,rBoss:11,hBoss:2.5,mat:t.acoPardo,matBoss:t.fundidoClaro,furosPeq:[[-76,-22,1.8],[30,34,1.5]],pinos:[[-50,-2,1.6,4]],hNerv:0,lNerv:0,nerv:[],giro:.5})}},1221:{rotulo:"Tampa cx. pesada S/Ouro C257-1 (casco) \xB7 \u2248190 mm",fonte:"foto",criar(n){let t=Be(n);return al(n,{tipo:"casco",P:[[-74,-53],[-6,12],[68,15]],B:[[-64,-40],[-10,25],[54,16]],R:37,e:5,H:14,parede:4,rFuro:5.5,rBoss:0,mat:t.ferroPreto,matBorda:t.acoBloco,matFundo:t.ferrugem,giro:.5})}},1237:{rotulo:'Respiro cx. transmiss\xE3o \xB7 lat\xE3o \xB7 sext. \u224825 \xB7 rosca \u22481/2"',fonte:"foto",criar(n){return cy(n)}},1073:{rotulo:"Conj. alongador de graxeira \xB7 mangueira \u2248\xD814 \xD7 \u2248300",fonte:"foto",criar(n){return ly(n)}},1138:{rotulo:"Fecho da capota \xB7 borracha com al\xE7a em T \xB7 \u2248190 mm",fonte:"foto",criar(n){return hy(n)}},1227:{rotulo:"Trava do trinco C416 \xB7 \u224896 \xD7 20",fonte:"foto",criar(n){return uy(n)}},1061:{rotulo:"Junta 04 furos \xB7 papel\xE3o \xB7 \u2248\xD8160 \xD7 \xD8108",fonte:"foto",criar(n){return dy(n)}}};var cl=Math.PI*2;function fy(n,t=48,e=!0){let i=[],s=[],r=n.length,o=(h,d)=>{let f=Math.cos(d),u=Math.sin(d),p=2/h.p,_=Math.sign(f)*Math.abs(f)**p*h.a,m=Math.sign(u)*Math.abs(u)**p*h.b;return[h.c[0]+h.u[0]*_+h.v[0]*m,h.c[1]+h.u[1]*_+h.v[1]*m,h.c[2]+h.u[2]*_+h.v[2]*m]};for(let h of n)for(let d=0;d<t;d++)i.push(...o(h,d/t*cl));for(let h=0;h<r-1;h++)for(let d=0;d<t;d++){let f=h*t+d,u=(h+1)*t+d,p=(h+1)*t+(d+1)%t,_=h*t+(d+1)%t;s.push(f,u,_,u,p,_)}let a=h=>new D(i[3*h],i[3*h+1],i[3*h+2]);{let h=a(s[0]),d=a(s[1]),f=a(s[2]),u=new D().subVectors(d,h).cross(new D().subVectors(f,h)),p=new D().subVectors(h,new D(...n[0].c));if(u.dot(p)<0)for(let _=0;_<s.length;_+=3){let m=s[_+1];s[_+1]=s[_+2],s[_+2]=m}}let c=new xe;if(c.setAttribute("position",new Xt(i,3)),c.setIndex(s),c.computeVertexNormals(),!e)return c;let l=[c];for(let[h,d]of[[0,1],[r-1,r-2]]){let f=n[h],u=n[d],p=new D(f.c[0]-u.c[0],f.c[1]-u.c[1],f.c[2]-u.c[2]).normalize(),_=[],m=[],g=[];_.push(...f.c),m.push(p.x,p.y,p.z);for(let w=0;w<t;w++)_.push(...o(f,w/t*cl)),m.push(p.x,p.y,p.z);for(let w=0;w<t;w++)g.push(0,1+w,1+(w+1)%t);let v=new D(_[0],_[1],_[2]),M=new D(_[3],_[4],_[5]),y=new D(_[6],_[7],_[8]);if(new D().subVectors(M,v).cross(new D().subVectors(y,v)).dot(p)<0)for(let w=0;w<g.length;w+=3){let x=g[w+1];g[w+1]=g[w+2],g[w+2]=x}let S=new xe;S.setAttribute("position",new Xt(_,3)),S.setAttribute("normal",new Xt(m,3)),S.setIndex(g),l.push(S)}return l}function ll(n,t,e,i,s=6){let r=[],o=Math.asin(Math.min(.99,i/2/n)),a=Math.asin(Math.min(.99,i/2/t));for(let c=0;c<e;c++){let l=c/e*cl+Math.PI/2;r.push([t*Math.cos(l-a),t*Math.sin(l-a)]);for(let d=0;d<=s;d++){let f=l-o+2*o*d/s;r.push([n*Math.cos(f),n*Math.sin(f)])}r.push([t*Math.cos(l+a),t*Math.sin(l+a)]);let h=(c+1)/e*cl+Math.PI/2;for(let d=1;d<s*2;d++){let f=l+a+(h-a-l-a)*d/(s*2);r.push([t*Math.cos(f),t*Math.sin(f)])}}return r}var Us={rMaj:34.925/2,rMin:29.4/2,n:6,larg:8.69};function Gi(n,t,e=6){let i=n/2,s=[],r=[[i-t,i-t,0],[-i+t,i-t,Math.PI/2],[-i+t,-i+t,Math.PI],[i-t,-i+t,1.5*Math.PI]];for(let[o,a,c]of r)for(let l=0;l<=e;l++){let h=c+Math.PI/2*(l/e);s.push([o+t*Math.cos(h),a+t*Math.sin(h)])}return s}function gp(n){return n.tipo==="quadrado"?n.s*Math.SQRT1_2+.3:n.tipo==="estriado"?Us.rMaj+.3:n.d/2+(n.chaveta?n.chaveta[1]:0)+.3}function Ir(n,t,e=0){return t.tipo==="quadrado"?Gi(t.s+e,1.4+e/2):t.tipo==="estriado"?ll(Us.rMaj+.2+e,Us.rMin+.2+e,6,Us.larg-.3+e):t.chaveta?n.furoComRasgo(t.d/2+e,t.chaveta[0]+e,t.chaveta[1]):n.circulo(0,0,t.d/2+e,64)}function _p(n,t,e){let i=new X,s=n.novo("carda_tinta_garfo2",{color:9659162,metalness:.1,roughness:.6,clearcoat:.12,clearcoatRoughness:.6}),r=e.t,o=e.vao/2-r/2,a=e.lobeR,c=e.hubD/2,l=e.a0||8,h=e.b0||c*.95,d=a*.86,f=r/2*.99,u=e.hubL+l-2,p=u+l,_=e.vao-2*r,m=p+(e.hE||_*.74+5),g=m-a*.66,v=m-a*1.3,M=Math.max(e.furoMeia||12,o*.42),y=[[-o,g],[-o,v],[-(M+o)*.52,u+(v-u)*.42],[-M,u+.4],[0,u],[M,u+.4],[(M+o)*.52,u+(v-u)*.42],[o,v],[o,g]],S=new Dn(y.map(([z,W])=>new D(z,W,0)),!1,"centripetal"),w=170,x=z=>z*z*(3-2*z),b=[];for(let z=0;z<w;z++){let W=z/(w-1),k=S.getPointAt(W),Q=S.getTangentAt(W),ct=x(Math.min(1,Math.max(0,1-(k.y-u)/(v-u))));b.push({c:[k.x,k.y,0],u:[Q.y,-Q.x,0],v:[0,0,1],a:f+(l-f)*ct,b:d+(h-d)*ct,p:4.2-.6*ct})}let R=fy(b,96),E=R[0],T=new L(E,s);T.updateMatrixWorld(!0);let N=new Eo,F=(z,W)=>{N.set(new D(z,p+40,W),new D(0,-1,0));let k=N.intersectObject(T,!1)[0];return k?[k.point.y,k.face.normal]:[p,new D(0,1,0)]},P=gp(e.furo),O=e.furo.tipo==="quadrado"?Gi(e.furo.s+9,5,10):t.circulo(0,0,(e.furo.tipo==="estriado"?Us.rMaj:e.furo.d/2)+4.5,72);{let z=t.formaDePontos(O);z.holes.push(t.caminhoDePontos(Ir(t,e.furo,.02).slice().reverse()));let W=new Ui(z,24);W.rotateX(-Math.PI/2);let k=W.getAttribute("position"),Q=W.getAttribute("normal");for(let ct=0;ct<k.count;ct++){let[q,$]=F(k.getX(ct),k.getZ(ct));k.setY(ct,q+.06),Q.setXYZ(ct,$.x,$.y,$.z)}i.add(new L(W,s))}{let z=Ir(t,e.furo,1.6),W=(q,$)=>{let ot=!1;for(let dt=0,at=z.length-1;dt<z.length;at=dt++){let[St,Wt]=z[dt],[Ct,Rt]=z[at];Wt>$!=Rt>$&&q<(Ct-St)*($-Wt)/(Rt-Wt)+St&&(ot=!ot)}return ot},k=E.getAttribute("position"),Q=E.getIndex().array,ct=[];for(let q=0;q<Q.length;q+=3){let $=0,ot=0,dt=0;for(let at=0;at<3;at++)$+=k.getX(Q[q+at]),ot+=k.getY(Q[q+at]),dt+=k.getZ(Q[q+at]);$/=3,ot/=3,dt/=3,!(ot>u&&W($,-dt))&&ct.push(Q[q],Q[q+1],Q[q+2])}E.setIndex(ct)}i.add(new L(t.juntar(R),s));let U=Math.acos(d/a),B=[...t.arco(0,0,a,-U,Math.PI+U,40).map(([z,W])=>[z,W]),[-d,-a*1.05],[d,-a*1.05]];for(let z of[-1,1]){let W=t.formaDePontos(B);W.holes.push(t.caminhoDePontos(t.circulo(0,0,e.cupD/2,48).reverse()));let k=t.extrudir(W,r,{chanfro:2,curvas:32});k.rotateY(Math.PI/2),k.translate(z*o-r/2,m,0),i.add(new L(k,s));let Q=t.revolveLoop([[e.cupD/2-.15,-r/2+.6],[e.cupD/2+.05,-r/2+.6],[e.cupD/2+.05,r/2-.6],[e.cupD/2-.15,r/2-.6]],{seg:48});Q.rotateZ(Math.PI/2),Q.translate(z*o,m,0),i.add(new L(Q,n("aco_usinado")));let ct=t.revolveLoop([[e.cupD/2-.2,0],[e.cupD/2+.1,0],[e.cupD/2+.1,1.2],[e.cupD/2-.2,1.2]],{seg:48});ct.rotateZ(Math.PI/2),ct.translate(z*(o+r/2-2.6)+.6,m,0),i.add(new L(ct,n("furo")))}if(e.etiqueta!==!1){let z=n.novo("carda_etiqueta",{color:15921902,metalness:0,roughness:.85}),W=t.formaDePontos(t.arco(0,0,a-1.6,-U*.7,Math.PI+U*.7,32).concat([[-d+1.4,-a*1.15],[d-1.4,-a*1.15]])),k=t.extrudir(W,.25,{chanfro:0});k.rotateY(Math.PI/2),k.translate(-o-r/2-.3,m,0),i.add(new L(k,z));let Q=n.novo("carda_etiq_txt",{color:3817288,metalness:0,roughness:.9});[[-.32,.62],[0,.55],[.3,.4]].forEach(([ct,q])=>{let $=new L(new ie(.2,q*a*1.6,1.1),Q);$.position.set(-o-r/2-.5,m-a*.15,ct*a),i.add($)})}let Y=Ir(t,e.furo,.15);{let z=t.formaDePontos(t.circulo(0,0,c,72));z.holes.push(t.caminhoDePontos(Y.slice().reverse()));let W=t.extrudir(z,e.hubL,{chanfro:1.6,curvas:48});W.rotateX(-Math.PI/2),i.add(new L(W,s));let k=gp(e.furo)+.4,Q=t.revolveLoop([[k,e.hubL-1],[c-1.2,e.hubL-1],[c*.985,e.hubL],[c*.93,e.hubL+(p-e.hubL)*.45],[c*.8,p-.6],[k,p-.6]],{seg:72},50);i.add(new L(Q,s))}{let z=t.formaDePontos(Ir(t,e.furo,.1));z.holes.push(t.caminhoDePontos(Ir(t,e.furo,-.8).slice().reverse()));let W=t.extrudir(z,p-.4-.5,{chanfro:0});W.rotateX(-Math.PI/2),W.translate(0,.5,0),i.add(new L(W,n("furo")));let k=t.extrudir(t.formaDePontos(Ir(t,e.furo,0)),1,{chanfro:0});k.rotateX(-Math.PI/2),k.translate(0,u-l+.3,0),i.add(new L(k,n("furo")))}if(e.furoTransv){let z=new L(new kt(e.furoTransv/2,e.furoTransv/2,c+.3,24),n("furo"));z.rotation.x=Math.PI/2,z.position.set(0,e.hubL*.48,(c+.3)/2),i.add(z)}if(e.trava==="pino"){let z=e.hubL*.5,W=t.extrudir(t.formaDePontos(Gi(e.hubL*.62,4)),9,{chanfro:1.5});W.translate(0,z,c-4),i.add(new L(W,s));let k=t.revolveLoop([[.01,0],[5,0],[5,12],[4.4,13],[4.4,17],[3.6,17.8],[.01,17.8]],{seg:32});k.rotateX(Math.PI/2),k.translate(0,z,c+3),i.add(new L(k,n(e.pinoMat||"aco_escuro")));let Q=new L(new kt(5.6,5.6,.4,32),n("furo"));Q.rotation.x=Math.PI/2,Q.position.set(0,z,c+5.1),i.add(Q)}return i}var Fs=(n,t)=>{let e=new X;return n.rotation.y=t*Math.PI/180,e.add(n),e},py=60,my=63;function gy(n,t,e,i){let s=new X,r=26,o=e,a=36,c=Math.min(78,o-18),{rMaj:l,rMin:h,larg:d}=Us,f=t.formaDePontos(t.circulo(0,0,r,96));f.holes.push(t.caminhoDePontos(ll(l+.25,h+.25,6,d+.3).reverse()));let u=t.extrudir(f,c+.5,{chanfro:1.6,curvas:64});u.rotateX(-Math.PI/2),s.add(new L(u,i));let p=o+7,_=o+7+a,m=t.revolveLoop([[.01,c-1.5],[r,c-1.5],[r,o-3.5],[r-3,o-.5],[21,o-.5],[21,p-1],[20,p],[h-.1,p],[h-.1,_-1.2],[h-1.2,_],[.01,_]],{seg:96});s.add(new L(m,i));let g=new L(new kt(l+.3,l+.3,.2,48),n("furo"));g.position.y=c-1.65,s.add(g);let v=_-13,M=4;for(let[w,x]of[[p,v],[v+M,_]]){let b=t.extrudir(t.formaDePontos(ll(l,h,6,d)),x-w,{chanfro:.9,curvas:12});b.rotateX(-Math.PI/2),b.translate(0,w,0),s.add(new L(b,i))}let y=t.revolveLoop([[.01,v-.2],[h-1.6,v-.2],[h-1.6,v+M+.2],[.01,v+M+.2]],{seg:64});s.add(new L(y,n("aco_escuro")));let S=new L(new kt(6,6,r-15,32),n("furo"));return S.rotation.x=Math.PI/2,S.position.set(0,Math.min(42,o*.4),15+(r-15)/2+.15),s.add(S),s.rotation.z=-Math.PI/2,Fs(s,my)}var Lr=(n,t)=>({rotulo:`Extens\xE3o TDP 1 3/8" 6 estrias \xB7 ${n} mm \xB7 \xD8\u224852`,fonte:'foto + padr\xE3o TDP 1 3/8" 6 estrias (ASAE/ISO 500)',criar(e,i){let s=t==="zincado"?e.novo("carda_zincado",{color:15001836,metalness:.85,roughness:.3}):t==="natural"?e.novo("carda_aco_natural",{color:9076853,metalness:.85,roughness:.34}):t==="oxidado"?e.novo("carda_aco_oxid",{color:4077618,metalness:.7,roughness:.4}):e(t);return gy(e,i,n,s)}}),ki={cupD:23.8,vao:78,t:14,lobeR:22.5,hubL:20,a0:10,furoTransv:7},xp={cupD:23.8,vao:74,t:16,lobeR:22,hubD:44,hubL:84,a0:10,hE:43},vp={cupD:23.8,vao:80,t:14,lobeR:22,hubD:60,hubL:34,a0:10,furoMeia:18,trava:"pino"},lu={tipo:"quadrado",s:22.22},yp={tipo:"quadrado",s:28.65},Mp={tipo:"redondo",d:30},hu={tipo:"redondo",d:25.4,chaveta:[6.35,2.8]},Sp={tipo:"estriado"},qn=(n,t)=>({rotulo:n,fonte:"foto + refer\xEAncia web (garfos de card\xE3 agr\xEDcola s\xE9rie leve)",criar(e,i){return Fs(_p(e,i,t),py)}});function bp(n,t){let e=new X,i=new L(new kt(4.04,4.04,3.2,6),n("aco"));i.position.y=1.6+4,e.add(i);let s=t.revolveLoop([[.01,0],[2.9,0],[3.1,.4],[3.1,4],[2.2,7.2],[1.9,8.2],[2.1,8.8],[2.6,9.6],[2.7,10.6],[2.2,11.5],[.01,11.8]],{seg:32});return e.add(new L(s,n("aco"))),e}function _y(n,t,e){let s=[],r=d=>{let f=Math.min(Math.abs(d-.95),Math.abs(2*Math.PI-.95-d));return 2.6+2.2*Math.min(1,f/1.4)};for(let d=0;d<=60;d++){let f=.95+(2*Math.PI-1.9)*d/60;s.push([e*Math.cos(f),e*Math.sin(f)])}let a=2*Math.PI-.95,c=e-r(a)/2;for(let d=1;d<8;d++){let f=Math.PI*d/8,u=r(a)/2;s.push([c*Math.cos(a)+u*Math.cos(a+f),c*Math.sin(a)+u*Math.sin(a+f)])}for(let d=60;d>=0;d--){let f=.95+(2*Math.PI-1.9)*d/60,u=e-r(f);s.push([u*Math.cos(f),u*Math.sin(f)])}let l=e-r(.95)/2;for(let d=1;d<8;d++){let f=Math.PI+Math.PI*d/8,u=r(.95)/2;s.push([l*Math.cos(.95)+u*Math.cos(.95+f),l*Math.sin(.95)+u*Math.sin(.95+f)])}let h=t.extrudir(t.formaDePontos(s),1.2,{chanfro:.25});return h.rotateX(-Math.PI/2),new L(h,n("oxidado"))}function wp(n,t,e,i){let s=new X,r=new X,o=e/2,a=e*.66,c=i/2-a,l=n("oxidado"),h=new L(new $n(o*1.12,40,24),l);r.add(h);let d=t.revolveLoop([[.01,0],[o-.5,0],[o,.5],[o,a-.9],[o-.9,a],[.01,a]],{seg:48},40),f=t.revolveLoop([[.01,0],[o*.72,0],[o*.72,c+.5],[.01,c+.5]],{seg:40}),u=t.revolveLoop([[o-.3,.5],[o+.06,.5],[o+.06,3.2],[o-.3,3.2]],{seg:48}),p=t.revolveLoop([[o*.72,0],[o-1.2,0],[o-.6,1.2],[o-1.2,2.2],[o*.72,2.2]],{seg:40});for(let v=0;v<4;v++){let M=new X;M.add(new L(f.clone(),l));let y=new L(p.clone(),n("borracha"));y.position.y=c-2,M.add(y);let S=new L(d.clone(),l);S.position.y=c,M.add(S);let w=new L(u.clone(),n("aco_usinado"));w.position.y=c,M.add(w),M.rotation.z=v*Math.PI/2,r.add(M)}[d,f,u,p].forEach(v=>v.dispose());let _=bp(n,t);_.scale.setScalar(.8),_.rotation.x=Math.PI/2,_.position.z=o*.95,r.add(_),r.position.y=i/2,r.rotation.y=-.35,s.add(r);let m=o+3.5;[[-20,40],[20,40],[-20,74],[20,74]].forEach(([v,M],y)=>{let S=_y(n,t,m);S.position.set(v,0,M),S.rotation.y=.6+y*.25,s.add(S)});let g=bp(n,t);return g.rotation.z=Math.PI/2,g.rotation.y=.5,g.position.set(44,4.04,20),s.add(g),Fs(s,-15)}function Ep(n,t,e,i,s){let r=t.extrudir(e,i,{chanfro:.6,curvas:8}),o=new L(r,s);return Fs(o,-27)}var Tp={1064:Lr(100,"natural"),1065:Lr(120,"natural"),1066:Lr(150,"zincado"),1067:Lr(165,"natural"),1068:Lr(175,"natural"),1069:Lr(250,"oxidado"),1116:qn("Luva CW-166F \xB7 \xD825,4 c/ chaveta \xB7 cubo longo",{...xp,furo:hu}),1117:qn("Luva TA-174 F \xB7 quadrado 22,22 \xB7 cubo longo",{...xp,hubL:78,furo:lu}),1118:qn('Luva CC1510 \xB7 estriada \xD835 (1 3/8" 6 estr.) \xB7 engate r\xE1pido',{...vp,furo:Sp}),1119:qn('Luva CC10 \xB7 estriada \xD835 (1 3/8" 6 estr.) \xB7 engate r\xE1pido',{...vp,hubL:30,furo:Sp,pinoMat:"aco_usinado"}),1120:qn("Luva CC11 F \xB7 quadrado 22,22",{...ki,hubD:48,furo:lu}),1121:qn("Luva CC12 F \xB7 quadrado 28,65",{...ki,vao:82,hubD:56,furoMeia:15.5,furo:yp}),1122:qn("Luva CC13 F \xB7 \xD830 FT",{...ki,vao:80,hubD:52,furoMeia:15.5,furo:Mp}),1123:qn("Luva CC19 F \xB7 \xD830 FT \xB7 c/ rasgo de chaveta (\u22488)",{...ki,vao:80,hubD:52,furoMeia:15.5,hubL:24,furo:{tipo:"redondo",d:30,chaveta:[8,3.3]}}),1124:qn("Luva CC121 F \xB7 \xD825,4 c/ chaveta",{...ki,hubD:48,furo:hu}),1125:qn("Luva CC1511 F \xB7 quadrado 22,22",{...ki,hubD:48,hubL:24,furo:lu}),1126:qn("Luva CC1512 F \xB7 quadrado 28,65",{...ki,vao:82,hubD:56,hubL:22,furoMeia:15.5,furo:yp}),1127:qn("Luva CC1513 F \xB7 \xD830 FT",{...ki,vao:80,hubD:52,furoMeia:15.5,hubL:24,furo:Mp}),1128:qn("Luva CC1519 F \xB7 \xD825,40 c/ chaveta",{...ki,hubD:48,hubL:24,furo:hu}),1129:{rotulo:"Cruzeta CC04 \xB7 \u224822 \xD7 54 \xB7 c/ 4 an\xE9is trava e graxeira",fonte:"foto + refer\xEAncia web (cruzetas de card\xE3 agr\xEDcola s\xE9rie leve)",criar(n,t){return wp(n,t,22,54)}},1130:{rotulo:"Cruzeta CC45 \xB7 \u224823,8 \xD7 61,3 \xB7 c/ 4 an\xE9is trava e graxeira",fonte:"foto + refer\xEAncia web (cruzetas de card\xE3 agr\xEDcola s\xE9rie leve)",criar(n,t){return wp(n,t,23.8,61.3)}},1131:{rotulo:"Tubo CC07 \xB7 quadrado 28,3 \xD7 22,22 \xB7 \u2248260 mm",fonte:"foto + descri\xE7\xE3o",criar(n,t){let e=t.formaDePontos(Gi(28.3,3.6));e.holes.push(t.caminhoDePontos(Gi(22.32,1.65).reverse()));let i=Ep(n,t,e,260,n.novo("carda_tinta_tubo2",{color:15248640,metalness:.12,roughness:.48,clearcoat:.3,clearcoatRoughness:.4})),s=t.formaDePontos(Gi(22.22,1.6));s.holes.push(t.caminhoDePontos(Gi(21.4,1.2).reverse()));let r=t.extrudir(s,256,{chanfro:0});return r.translate(0,0,2),i.children[0].add(new L(r,n("furo"))),i}},1132:{rotulo:"Barra CC08 \xB7 quadrada 22,22 \xD7 22,22 \xB7 \u2248260 mm",fonte:"foto + descri\xE7\xE3o",criar(n,t){return Ep(n,t,t.formaDePontos(Gi(22.22,1.8)),260,n.novo("carda_preto_pintado",{color:1842721,metalness:.35,roughness:.45,clearcoat:.3,clearcoatRoughness:.4}))}},1133:{rotulo:"Pino de seguran\xE7a \xB7 \u2248\xD812 \xD7 160 mm \xB7 cabe\xE7a \xD8\u224828",fonte:"foto (medidas estimadas)",criar(n,t){let e=new X,i=160,s=n.novo("carda_pino_aco",{color:6116941,metalness:.8,roughness:.4});e.add(new L(t.revolveLoop([[.01,0],[5,0],[6,1],[6,i-1.5],[7,i],[.01,i]],{seg:48}),s)),e.add(new L(t.revolveLoop([[.01,i-.2],[13,i-.2],[14,i+1],[14,i+6],[13,i+7.6],[10,i+8.4],[.01,i+8.6]],{seg:64},40),n("oxidado")));let r=new L(new kt(2.1,2.1,12.3,20),n("furo"));return r.rotation.z=Math.PI/2,r.position.y=9,e.add(r),e.rotation.z=-Math.PI/2,e.rotation.y=0,Fs(e,63)}},1134:{rotulo:"Tampa pl\xE1stica aberta \xB7 \xD8\u2248116 \xB7 2 furos de fixa\xE7\xE3o",fonte:"foto (medidas estimadas)",criar(n,t){return Ap(n,t,!0)}},1135:{rotulo:"Tampa pl\xE1stica fechada \xB7 \xD8\u2248116 \xB7 2 furos de fixa\xE7\xE3o",fonte:"foto (medidas estimadas)",criar(n,t){return Ap(n,t,!1)}},1136:{rotulo:"Capacete de prote\xE7\xE3o p/ curvas \xB7 \xD8\u2248140 \xD7 104",fonte:"foto (forma e medidas estimadas)",criar(n,t){let e=new X,i=n.novo("carda_plastico_claro",{color:13227742,metalness:0,roughness:.42,clearcoat:.4,clearcoatRoughness:.35}),s=[[70,0],[70,64],[69.3,69],[66.5,73],[40,96],[35,99.5],[28,101.8],[14,103.4],[.01,103.8]],r=s.slice().reverse().map(([a,c])=>[Math.max(.01,a-3),c-3]);r[r.length-1]=[67,0],e.add(new L(t.revolveLoop([...s,...r],{seg:96},30),i));let o=t.revolveLoop([[.01,0],[8,0],[8,12],[7,13.5],[4.5,13.5],[4.5,9],[.01,9]],{seg:40});return o.rotateZ(-Math.PI/2),o.translate(68,11,0),e.add(new L(o,n.novo("carda_plastico_escuro",{color:2764339,metalness:0,roughness:.5}))),Fs(e,-20)}}};function Ap(n,t,e){let i=new X,s=n.novo("carda_plastico_preto",{color:1316377,metalness:0,roughness:.62,clearcoat:.1,clearcoatRoughness:.5}),r=t.formaDePontos(t.circulo(0,0,58,96));for(let l of[-50,50])r.holes.push(t.caminhoDePontos(t.circulo(l,0,3.3,24).reverse()));r.holes.push(t.caminhoDePontos(t.circulo(0,0,33,96).reverse()));let o=t.extrudir(r,4.5,{chanfro:1.2,curvas:48});o.rotateX(-Math.PI/2),i.add(new L(o,s));let c=[[38.5,0],[38.5,4],[38.5,12],[38.8,13.2],[38.5,14.4],[37.6,15.5],[36.2,16.5],[36.2,34.5],...e?[[36,36],[33.5,37],[28.5,37],[28,35.5],[30,34.5]]:[[36,36.5],[33,40],[26,44],[14,46.3],[.01,46.8],[.01,44],[14,43.5],[26,41.2],[30,34.5]],[33.5,17],[35,15],[35,0]];return i.add(new L(t.revolveLoop(c,{seg:96},30),s)),Fs(i,0)}var Qn=Math.PI*2;function Rn(n,t){switch(t){case"u":return n("aco_usinado");case"o":return n("oxidado");case"e":return n("aco_escuro");case"a":return n("aco");case"f":return n("furo");case"azul":return n.novo("eixo_azulado",{color:5793407,metalness:.9,roughness:.3,clearcoat:.3,clearcoatRoughness:.4});case"bruto":return n.novo("aco_bruto",{color:9211794,metalness:.75,roughness:.62});case"jato":return n.novo("aco_jateado",{color:7302249,metalness:.6,roughness:.88});case"polido":return n.novo("aco_polido_escuro",{color:8028038,metalness:1,roughness:.2});case"galv":return n.novo("aco_zincado",{color:12175058,metalness:.95,roughness:.3});case"chapa":return n.novo("chapa_helicoide",{color:6775386,metalness:.85,roughness:.42,side:An});case"tubo":return n.novo("tubo_helicoide",{color:3422010,metalness:.85,roughness:.42,clearcoat:.2});default:return n(t)}}function uu(n,t,e=72){let i=n.revolveLoop(t,{seg:e});return i.rotateZ(-Math.PI/2),i}function hl(n,t,e,i=.6,s=40){let r=n.extrudir(n.formaDePontos(t),e,{chanfro:i,seg:1});return r.rotateY(Math.PI/2),r.deleteAttribute("uv"),r=$f(r,s*Math.PI/180),r}function Dr(n,t,e,i=0,s=0,r=72){i=Math.min(i,t*.4,e*.45),s=Math.min(s,t*.4,e*.45);let o=[[.001,0]];return i>0?o.push([t-i,0],[t,i]):o.push([t,0]),s>0?o.push([t,e-s],[t-s,e]):o.push([t,e]),o.push([.001,e]),uu(n,o,r)}function xy(n,t,e,i,s=72){return uu(n,[[.001,0],[t,0],[e,i],[.001,i]],s)}function vy(n,t,e){let i=n-e,s=[],r=Qn/t,o=r*.2,a=r*.27;for(let c=0;c<t;c++){let l=c*r,h=(d,f)=>s.push([d*Math.cos(f),d*Math.sin(f)]);h(i,l-r/2),h(i,l-r/2+(r/2-a)/2),h(i,l-a),h(n,l-o),h(n,l),h(n,l+o),h(i,l+a),h(i,l+r/2-(r/2-a)/2)}return s}function yy(n,t,e=128){let i=[];for(let s=0;s<e;s++){let r=s/e*Qn,o=Math.min(n/2/Math.max(Math.abs(Math.cos(r)),Math.abs(Math.sin(r))),t/2);i.push([o*Math.cos(r),o*Math.sin(r)])}return i}function My(n,t,e=132){let i=[],s=n/2;for(let r=0;r<e;r++){let o=r/e*Qn,a=(o%(Math.PI/3)+Math.PI/3)%(Math.PI/3)-Math.PI/6,c=Math.min(s/Math.cos(a),t/2);i.push([c*Math.cos(o),c*Math.sin(o)])}return i}function Sy(n,t,e,i=120){let s=Math.asin(Math.min(.95,t/2/n)),r=Math.PI/2+s,o=Math.PI/2-s+Qn,a=[];for(let c=0;c<=i;c++){let l=r+(o-r)*c/i;a.push([n*Math.cos(l),n*Math.sin(l)])}return a.push([t/2,n-e],[-t/2,n-e]),a}function by(n,t,e,i,s=48){let r=n-i,o=[0,.38,.62],a=[r,n,n],c=[],l=-2,h=Math.ceil(e/t)+1;for(let v=l;v<=h;v++)for(let M=0;M<3;M++)c.push([(v+o[M])*t,a[M]]);let d=[],f=[],u=s+1;for(let[v,M]of c)for(let y=0;y<=s;y++){let S=y/s*Qn,w=v+t*S/Qn,x=M;w<=0?(w=0,x=r):w>=e&&(w=e,x=r),d.push(w,x*Math.cos(S),x*Math.sin(S))}for(let v=0;v<c.length-1;v++)for(let M=0;M<s;M++){let y=v*u+M,S=(v+1)*u+M,w=S+1,x=y+1;f.push(y,S,x,S,w,x)}let p=new xe;p.setAttribute("position",new Xt(d,3)),p.setIndex(f),p.computeVertexNormals();let _=p.attributes.position,m=p.attributes.normal,g=0;for(let v=0;v<_.count;v+=7)g+=_.getY(v)*m.getY(v)+_.getZ(v)*m.getZ(v);if(g<0){let v=p.index.array;for(let M=0;M<v.length;M+=3){let y=v[M+1];v[M+1]=v[M+2],v[M+2]=y}p.index.needsUpdate=!0,p.computeVertexNormals()}return p}function du(n,t,e,i=[],{seg:s=72,angPad:r=-30}={}){var h,d,f;let o=new X,a=0,c=[];e.forEach((u,p)=>{var F,P,O,U,B,Y,z,W,k;let _=u.t||"cil",m=u.L,g=u.d/2,v=e[p-1],M=e[p+1],y=v?v.t==="quad"||v.t==="sext"?v.s:v.d:0,S=M?M.t==="quad"||M.t==="sext"?M.s:M.d:0,w=_==="quad"||_==="sext"?u.s:u.d,x=Math.max(.5,w*.03),b=(F=u.c0)!=null?F:y<w-.1?x:0,R=(P=u.c1)!=null?P:S<w-.1?x:0,E=Rn(n,u.m||"u"),T;if(_==="cil")if(u.rasgo){let Q=u.rasgo,ct=Q.b,q=(O=Q.t)!=null?O:ct*.55,$=Math.max(0,Q.x0),ot=Math.min(m,Q.x0+Q.L),dt=[];$>.01&&dt.push(Dr(t,g,$,b,0,s));let at=hl(t,Sy(g,ct,q),ot-$,0);if(at.translate($,0,0),dt.push(at),ot<m-.01){let Rt=Dr(t,g,m-ot,0,R,s);Rt.translate(ot,0,0),dt.push(Rt)}T=t.juntar(dt.map(Rt=>(Rt.attributes.uv&&Rt.deleteAttribute("uv"),Rt.index?Rt.toNonIndexed():Rt)));let St=(U=Q.ang)!=null?U:r;St&&T.rotateX(St*Math.PI/180);let Wt=new L(new ie(ot-$-($>.01?.3:0)-(ot<m-.01?.3:0),.4,ct-.3),Rn(n,Q.mf||"f"));Wt.position.set(a+($+ot)/2+(($>.01?.15:0)-(ot<m-.01?.15:0)),g-q+.2,0);let Ct=new X;Ct.add(Wt),Ct.rotation.x=St*Math.PI/180,o.add(Ct)}else T=Dr(t,g,m,b,R,s);else if(_==="cone")T=xy(t,g,u.d2/2,m,s);else if(_==="estria"){let Q=u.n||Math.max(6,Math.round(u.d/2.6)),ct=(B=u.h)!=null?B:Math.max(1,u.d*.06);T=hl(t,vy(g,Q,ct),m,(Y=u.ch)!=null?Y:Math.min(1,ct*.6),30)}else if(_==="rosca"){let Q=u.p||2,ct=(z=u.h)!=null?z:Q*.55;T=by(g,Q,m,ct,u.segR||40);let $=new L(Dr(t,g-ct+.02,m,0,0,48),E);$.position.x=a,o.add($)}else _==="quad"?T=hl(t,yy(u.s,u.dc||u.s*1.3),m,(W=u.ch)!=null?W:.8,30):_==="sext"&&(T=hl(t,My(u.s,u.dc||u.s*1.12),m,(k=u.ch)!=null?k:.8,30));let N=new L(T,E);N.position.x=a,u.rot&&(N.rotation.x=u.rot),o.add(N),c.push([a,a+m,_==="quad"||_==="sext"?u.s/2:g]),a+=m});let l=u=>{for(let[p,_,m]of c)if(u>=p&&u<=_)return m;return 10};for(let u of i)if(u.t==="furo"){let p=l(u.x),_=u.d/2,m=new L(new kt(_,_,2*p+.2+_*_/p,20),Rn(n,"f"));if(m.position.x=u.x,m.rotation.x=((h=u.ang)!=null?h:r)*Math.PI/180,u.cego){m.geometry.dispose(),m.geometry=new kt(_,_,6,20),m.position.y=p-2.9;let g=new X;g.add(m),g.rotation.x=((d=u.ang)!=null?d:r)*Math.PI/180,o.add(g);continue}o.add(m)}else if(u.t==="anel"){let p=new L(uu(t,[[u.d/2,0],[u.D/2,0],[u.D/2,u.L],[u.d/2,u.L]],64),Rn(n,u.m||"o"));p.position.x=u.x,o.add(p)}else if(u.t==="ranhura"){let p=l(u.x),_=new L(Dr(t,p+.05,u.L||1.2,0,0,64),Rn(n,u.m||"f"));_.position.x=u.x-(u.L||1.2)/2,o.add(_)}else if(u.t==="fenda"){let p=l(u.x+(u.dir||1)*.5),_=new L(new ie(u.prof+.2,2*p,u.w),Rn(n,"f"));_.position.x=u.x+(u.dir||1)*(u.prof/2-.1),o.add(_)}else if(u.t==="face"){let p=l(u.x+(u.dir||1)*.5)-((f=u.rec)!=null?f:.6),_=new L(Dr(t,p,.3,0,0,64),Rn(n,u.m||"galv"));_.position.x=u.x-((u.dir||1)>0?.2:.1),o.add(_)}else if(u.t==="furoTopo"){let p=new L(new kt(u.d/2,u.d/2,4,24),Rn(n,"f"));p.rotation.z=Math.PI/2,p.position.x=u.x-(u.dir||-1)*1.9,o.add(p)}return o.userData.L=a,o}function fu(n,t,e,i,s=3,{y0:r=0,fase:o=0,nPorVolta:a=72,nRad:c=6,ondula:l=0}={}){let h=Math.max(8,Math.round(i*a)),d=[],f=[],u=(m,g,v)=>{let M=n+(t-n)*m,y=r+e*(g-o)/Qn+v+l*m*m*Math.sin(3*g);d.push(M*Math.cos(g),y,-M*Math.sin(g))},p=[];for(let m of[s/2,-s/2]){let g=d.length/3;for(let v=0;v<=h;v++){let M=o+v/h*i*Qn;for(let y=0;y<=c;y++)u(y/c,M,m)}for(let v=0;v<h;v++)for(let M=0;M<c;M++){let y=g+v*(c+1)+M,S=y+c+1;f.push(y,S,y+1,S,S+1,y+1)}}for(let m of[1,0]){let g=d.length/3;for(let v=0;v<=h;v++){let M=o+v/h*i*Qn;u(m,M,s/2),u(m,M,-s/2)}for(let v=0;v<h;v++){let M=g+2*v;f.push(M,M+2,M+1,M+2,M+3,M+1)}}for(let m of[o,o+i*Qn]){let g=d.length/3;for(let v=0;v<=c;v++)u(v/c,m,s/2),u(v/c,m,-s/2);for(let v=0;v<c;v++){let M=g+2*v;f.push(M,M+2,M+1,M+2,M+3,M+1)}}let _=new xe;return _.setAttribute("position",new Xt(d,3)),_.setIndex(f),_.computeVertexNormals(),_}function ul(n,t,e,i=1.6,{y0:s=0,fase:r=0,lado:o=1,e:a=3}={}){let c=[],l=Math.max(12,Math.round(e*48));for(let h=0;h<=l;h++){let d=r+h/l*e*Qn,f=s+t*(d-r)/Qn+o*(a/2+i*.5);c.push(new D((n+i*.4)*Math.cos(d),f,-(n+i*.4)*Math.sin(d)))}return new Hn(new Dn(c),l*2,i,8,!1)}var vt=(n,t,e="u",i={})=>({L:n,d:t,m:e,...i}),Yn=(n,t,e,i="o",s={})=>({t:"estria",L:n,d:t,n:e,m:i,...s}),Ho=(n,t,e,i="u",s={})=>({t:"rosca",L:n,d:t,p:e,m:i,...s}),dl=(n,t,e,i="o",s={})=>({t:"quad",L:n,s:t,dc:e,m:i,...s}),Rp=(n,t,e,i="u")=>({t:"cone",L:n,d:t,d2:e,m:i}),qe=(n,t,e,i={})=>({x0:n,L:t,b:e,...i}),wy=-1.78,pu=(n,t=!1)=>{n.rotation.y=wy+(t?Math.PI:0);let e=new X;return e.add(n),e},Ey=(n,t,e)=>[n.map(i=>({...i,L:i.L*e,rasgo:i.rasgo?{...i.rasgo,x0:i.rasgo.x0*e,L:i.rasgo.L*e}:void 0})),t.map(i=>({...i,x:i.x*e}))],Le=(n,t=[],e=!1,i=1)=>(s,r)=>{let[o,a]=Ey(n,t,i);return pu(du(s,r,o,a,{angPad:e?30:-30}),e)};function Cp(n,t,{d1:e,L1:i,d2:s,L2:r,rOut:o,voltas:a,p:c}){let l=du(n,t,[vt(i,e,"bruto"),vt(r,s,"bruto")],[{t:"face",x:0,dir:1,m:"galv"},{t:"face",x:i+r,dir:-1,m:"bruto",rec:1}]),h=fu(e/2-.5,o,c,a,6,{y0:0,fase:.3,nPorVolta:96,nRad:4});h.rotateZ(-Math.PI/2);let d=n.novo("aba_zincada",{color:11124691,metalness:.95,roughness:.28,side:2}),f=new L(h,d);f.position.x=i-c*a-1,l.add(f);let u=ul(e/2-.3,c,a,2.2,{fase:.3,lado:1,e:6});u.rotateZ(-Math.PI/2);let p=new L(u,d);return p.position.x=f.position.x,l.add(p),pu(l,!0)}function Pp(n,t,{tubo:e,esp:i,L:s,rOut:r,p:o,entradas:a,voltas:c,y0:l,furo:h}){let d=new X,f=e/2,u=new L(t.revolveLoop([[f-i,0],[f,0],[f,s],[f-i,s]],{seg:64}),Rn(n,"tubo"));d.add(u);for(let p=0;p<a;p++){let _=p*Math.PI*2/a,m=l;d.add(new L(fu(f-.5,r,o,c,3.2,{y0:m,fase:_,nPorVolta:96,nRad:8,ondula:1.5}),Rn(n,"chapa"))),d.add(new L(ul(f,o,c,1.7,{y0:m,fase:_,lado:1,e:3.2}),Rn(n,"tubo"))),d.add(new L(ul(f,o,c,1.7,{y0:m,fase:_,lado:-1,e:3.2}),Rn(n,"tubo")))}if(h){let p=new L(new kt(5,5,e+1,20),Rn(n,"f"));p.rotation.z=Math.PI/2,p.position.y=h,d.add(p);let _=new L(new kt(7,7,4,6),Rn(n,"u"));_.rotation.z=Math.PI/2,_.position.set(f+2,h,0),d.add(_)}return d.rotation.z=-Math.PI/2,pu(d,!0)}var Ip={1e3:{rotulo:"Eixo estr. longo \xB7 \xD835 \xD7 \u2248245 mm",fonte:"foto + descri\xE7\xE3o",criar:Le([vt(47,22,"u",{rasgo:qe(19,28,6)}),vt(53,35,"o"),Ho(22,35,2.2,"o",{h:1.1}),vt(9,35,"o"),vt(42,33,"u"),Yn(57,34,14)],[],!1,1.07)},1001:{rotulo:"Eixo estr. esq. \xB7 \xD835 \xD7 \u2248245 mm",fonte:"foto + descri\xE7\xE3o",criar:Le([vt(19,23,"o"),vt(111,29,"o",{rasgo:qe(77,33,8,{t:4})}),vt(41,33,"u"),Yn(59,35,14)],[],!1,1.07)},1002:{rotulo:"Eixo estr. curto \xB7 \xD835 \xD7 \u2248200 mm",fonte:"foto + descri\xE7\xE3o",criar:Le([vt(47,23,"u",{rasgo:qe(0,27,7)}),vt(36,26,"o"),vt(17,27,"u"),vt(28,29,"u"),Yn(59,35,14)],[{t:"anel",x:99,d:26,D:34,L:2.5,m:"o"}],!1,1.07)},1003:{rotulo:"Eixo estr. superior \xB7 \xD830 \xD7 \u2248230 mm",fonte:"foto + descri\xE7\xE3o",criar:Le([vt(44,22,"u",{rasgo:qe(18,25,6)}),vt(78,30,"o"),vt(38,28,"u"),Yn(54,27,12)],[],!1,1.07)},1004:{rotulo:"Eixo estr. inferior dir. \xB7 \xD830 \xD7 \u2248220 mm",fonte:"foto + descri\xE7\xE3o",criar:Le([vt(40,24,"u",{rasgo:qe(15,24,6)}),vt(74,30,"o"),vt(28,27,"u"),Yn(65,28,12)],[],!1,1.07)},1005:{rotulo:"Eixo estr. inferior esq. \xB7 \xD830 \xD7 \u2248230 mm",fonte:"foto + descri\xE7\xE3o",criar:Le([vt(15,21,"u"),vt(88,30,"o"),vt(60,24,"u",{rasgo:qe(0,33,8)}),Yn(70,26,12)],[],!1,1.07)},1006:{rotulo:"Eixo estr. curto \xB7 \xD835 \xD7 \u2248230 mm",fonte:"foto + descri\xE7\xE3o",criar:Le([vt(57,31,"u",{rasgo:qe(3,30,8)}),vt(42,31,"o"),vt(20,30,"u"),vt(31,31,"u"),Yn(65,35,14)],[{t:"anel",x:118.5,d:29,D:36,L:3,m:"o"}],!1,1.07)},1007:{rotulo:"Eixo quad. direito \xB7 \u2248\xD835 \xD7 \u2248240 mm",fonte:"foto (medidas estimadas)",criar:Le([vt(46,24,"u",{rasgo:qe(19,27,6)}),vt(82,35,"o"),vt(41,33,"u"),dl(56,30,38,"o")],[],!1,1.07)},1008:{rotulo:"Eixo quad. esquerdo \xB7 \u2248\xD835 \xD7 \u2248255 mm",fonte:"foto (medidas estimadas)",criar:Le([vt(17,23,"u"),vt(87,31,"o"),vt(32,29.5,"u",{rasgo:qe(2,28,8)}),vt(43,35,"u"),dl(57,30,40,"jato")],[],!1,1.07)},1009:{rotulo:"Eixo quad. curto \xB7 \u2248\xD837 \xD7 \u2248220 mm",fonte:"foto (medidas estimadas)",criar:Le([vt(58,30,"u",{rasgo:qe(2,28,8)}),vt(41,30,"o"),vt(17,29,"u"),vt(26,37,"u"),dl(73,30,37,"o")],[{t:"anel",x:113.5,d:28,D:39,L:3,m:"o"}],!1,1.03)},1010:{rotulo:"Eixo cx. transmiss\xE3o \xB7 \u2248\xD830 \xD7 \u2248250 mm",fonte:"foto (medidas estimadas)",criar:Le([vt(102,29,"u",{rasgo:qe(0,28,8)}),vt(123,30,"u",{rasgo:qe(74,42,8)})],[],!1,1.1)},1011:{rotulo:"Eixo estr. Romeu e Julieta \xB7 \u2248\xD825 \xD7 \u2248280 mm",fonte:"foto (medidas estimadas)",criar:Le([Yn(55,24,12,"o"),vt(121,25,"o",{rasgo:qe(24,70,5.5,{mf:"u",t:1.6})}),Yn(69,28,14,"o")],[],!1,1.14)},1012:{rotulo:"Eixo estr. carreta \xB7 \xD835 \xD7 \u2248295 mm",fonte:"foto + descri\xE7\xE3o",criar:Le([Yn(37,35,16,"o",{h:2.2}),vt(18,32,"o"),vt(210,35,"o")],[],!1,1.11)},1013:{rotulo:"Eixo de interliga\xE7\xE3o \xB7 \u2248\xD830 \xD7 \u2248300 mm",fonte:"foto (medidas estimadas)",criar:Le([vt(40,24,"bruto"),Rp(8,24,28,"bruto"),vt(139,28,"bruto"),vt(45,30,"bruto",{c1:2.5}),vt(38,30,"bruto",{c0:2.5})],[{t:"furo",x:85,d:5},{t:"ranhura",x:187,L:1.2}],!1,1.12)},1014:{rotulo:"Eixo cx. 03 pontas \xB7 \u2248\xD830 \xD7 \u2248310 mm",fonte:"foto (medidas estimadas)",criar:Le([vt(30,20,"azul"),Yn(70,26,14,"azul"),Yn(162,30,16,"azul"),vt(8,28,"azul")],[],!1,1.14)},1015:{rotulo:"Eixo liso longo cx. inferior \xB7 \u2248\xD830 \xD7 \u2248320 mm",fonte:"foto (medidas estimadas)",criar:Le([vt(50,28,"u"),vt(125,30,"u"),Ho(25,30,2.5,"u",{h:1}),vt(80,30,"u")],[{t:"furo",x:128,d:4}],!1,1.15)},1016:{rotulo:"Eixo tra\xE7\xE3o card\xE3 \xB7 \u2248\xD830 \xD7 \u2248290 mm",fonte:"foto (medidas estimadas)",criar:Le([vt(40,30,"azul"),Ho(185,30,3.5,"azul",{h:.9}),vt(30,30,"azul")],[{t:"furo",x:12,d:6},{t:"furo",x:26,d:6,ang:60}],!1,1.13)},1017:{rotulo:"Eixo liso chupim \xB7 \u2248\xD830 \xD7 \u2248195 mm",fonte:"foto (medidas estimadas)",criar:Le([vt(65,31,"bruto"),vt(45,30,"u",{rasgo:qe(1,20,8)}),vt(75,30,"u",{rasgo:qe(19,42,8)})],[{t:"fenda",x:0,dir:1,w:7,prof:8}],!1,1.06)},1025:{rotulo:"Eixo enrolador cabo de a\xE7o \xB7 \u2248\xD825 \xD7 \u2248265 mm",fonte:"foto (medidas estimadas)",criar:Le([vt(12,16,"u"),vt(8,20,"u"),vt(164,25,"u",{rasgo:qe(118,46,6)}),Yn(30,21,12,"u",{h:1}),vt(16,16,"u")],[{t:"ranhura",x:6,L:1.2},{t:"furo",x:63,d:5},{t:"furo",x:121,d:5}],!1,1.15)},1018:{rotulo:"Ponteira 185 mm \xB7 \u2248\xD822 / \u2248\xD844",fonte:"foto + descri\xE7\xE3o (comprimento)",criar:Le([vt(102,22,"u",{rasgo:qe(13,55,6)}),vt(19,25.5,"u"),vt(64,44,"u",{c0:1.5})],[],!0)},1019:{rotulo:"Ponteira 185 mm lisa \xB7 \u2248\xD825 / \u2248\xD842",fonte:"foto + descri\xE7\xE3o (comprimento)",criar:Le([vt(125,25,"u",{rasgo:qe(18,65,8)}),vt(6,36,"e"),vt(54,42,"u")],[],!0)},1020:{rotulo:"Ponteira 295 mm TR \xB7 \u2248\xD822 / \u2248\xD836",fonte:"foto + descri\xE7\xE3o (comprimento)",criar:Le([Ho(155,20,4,"u",{h:1.3}),vt(68,22,"u"),vt(72,36,"u",{rasgo:qe(0,72,7,{t:2.5})})],[],!0)},1021:{rotulo:"Ponteira 295 mm KR \xB7 \u2248\xD820 / \u2248\xD836",fonte:"foto + descri\xE7\xE3o (comprimento)",criar:Le([vt(25,19,"u"),Ho(176,20,3,"u",{h:1}),vt(20,21,"u"),vt(74,36,"u",{rasgo:qe(0,74,7,{t:2.5})})],[],!0)},1022:{rotulo:"Ponteira 285 mm pallets \xB7 \u2248\xD826 / \u2248\xD834",fonte:"foto + descri\xE7\xE3o (comprimento)",criar:Le([Rp(24,14,26,"polido"),vt(195,26,"polido"),vt(66,34,"polido",{c0:2.5})],[{t:"furo",x:180,d:4},{t:"ranhura",x:232,L:1.5}],!0)},1023:{rotulo:"Ponta curva 120 mm \xB7 \u2248\xD832 / \u2248\xD846",fonte:"foto + descri\xE7\xE3o (comprimento)",criar:(n,t)=>Cp(n,t,{d1:32,L1:58,d2:46,L2:62,rOut:29,voltas:.7,p:34})},1024:{rotulo:"Ponta curva 125 mm \xB7 \u2248\xD834 / \u2248\xD846",fonte:"foto + descri\xE7\xE3o (comprimento)",criar:(n,t)=>Cp(n,t,{d1:34,L1:62,d2:46,L2:63,rOut:28,voltas:.6,p:30})},1029:{rotulo:"Ponteira interm. Q.28 Mega \xB7 \u25A128 \xD7 \u2248125 mm",fonte:"foto + descri\xE7\xE3o (quadrado 28)",criar:Le([dl(52.5,28,36,"bruto"),vt(2.5,30,"u"),vt(5,29,"e"),vt(12.5,38,"u"),vt(2.5,36,"e"),vt(12.5,40,"u"),vt(2.5,37,"e"),vt(35,32,"bruto")],[{t:"furoTopo",x:0,d:6,dir:-1}],!0)},1028:{rotulo:"Ponteira interm. roscas \xB7 \u2248\xD826 / \u2248\xD844 \xD7 \u2248150 mm",fonte:"foto (medidas estimadas)",criar:Le([vt(51,26,"jato"),vt(18,27,"azul"),vt(17,34,"azul"),vt(64,44,"azul",{rasgo:qe(0,64,8,{t:3})})],[],!0)},1172:{rotulo:"Helicoide duplo s/ bucha \xB7 \u2248\xD8240 passo \u2248240",fonte:"foto + refer\xEAncia de roscas transportadoras (passo \u2248 di\xE2metro)",criar:(n,t)=>Pp(n,t,{tubo:48,esp:3.5,L:330,rOut:120,p:240,entradas:2,voltas:1.2,y0:42,furo:170})},1173:{rotulo:"Helicoide simples s/ bucha \xB7 \u2248\xD8250 passo \u2248250",fonte:"foto + refer\xEAncia de roscas transportadoras (passo \u2248 di\xE2metro)",criar:(n,t)=>Pp(n,t,{tubo:42,esp:3.2,L:330,rOut:125,p:250,entradas:1,voltas:1,y0:78})}};var On=Math.PI*2,Lp=n=>Math.tan(n)-n;function Wo(n,t,{alfa:e=20,ha:i=1,hf:s=1.25,x:r=0,nFl:o=7,nTopo:a=3,nRaiz:c=4,folga:l=.02,fase:h=0}={}){let d=e*Math.PI/180,f=t*n/2,u=f*Math.cos(d),p=f+(i+r)*t,_=f-(s-r)*t,m=(Math.PI/2+2*r*Math.tan(d))/n-l/n,g=w=>{let x=Math.max(w,u),b=Math.acos(Math.min(1,u/x));return Math.max(.03/n,m+Lp(d)-Lp(b))},v=Math.max(_,u),M=[];u>_+1e-6&&M.push(_);for(let w=0;w<=o;w++){let x=w/o;M.push(v+(p-v)*(1-(1-x)*(1-x)))}let y=[],S=(w,x)=>y.push([w*Math.cos(x+h),w*Math.sin(x+h)]);for(let w=0;w<n;w++){let x=w*On/n;M.forEach(E=>S(E,x-g(E)));for(let E=1;E<a;E++){let T=E/a;S(p,x-g(p)+2*g(p)*T)}for(let E=M.length-1;E>=0;E--)S(M[E],x+g(M[E]));let b=x+g(_),R=x+On/n-g(_);for(let E=1;E<c;E++){let T=E/c,N=_-.06*t*Math.sin(Math.PI*T);S(N,b+(R-b)*T)}}return y}var Dp=(n,t,e=1,i=1.25)=>({rp:t*n/2,ra:t*n/2+e*t,rf:t*n/2-i*t}),fl=class{constructor(){this.pos=[],this.idx=[]}parte(t,e){let i=this.pos.length/3;t.forEach(s=>this.pos.push(s[0],s[1],s[2])),e.forEach(s=>this.idx.push(s[0]+i,s[1]+i,s[2]+i))}geo(){let t=new xe;return t.setAttribute("position",new Xt(this.pos,3)),t.setIndex(this.idx),t.computeVertexNormals(),t}};function Np({z:n,m:t,delta:e=45,b:i,furo:s,rasgo:r=null,costas:o=.8,cubo:a=null},c){let l=e*Math.PI/180,h=t*n/2,d=h/Math.tan(l),f=h/Math.sin(l);i=i||f*.3;let u=(f-i)/f,_=h-1.25*t-.35*t,m=(k,Q,ct)=>{let q=Math.hypot(k,Q),$=Math.atan2(Q,k),ot=h+(q-h)*Math.cos(l),dt=(q-h)*Math.sin(l);return[ct*ot*Math.cos($),d+ct*(dt-d),-ct*ot*Math.sin($)]},g=Wo(n,t,{nFl:6,nTopo:3,nRaiz:4}),v=We(0,0,_,Math.max(64,n*4)).reverse(),M=Mn.triangulateShape(g.map(k=>new lt(k[0],k[1])),[v.map(k=>new lt(k[0],k[1]))]),y=g.concat(v),S=new fl;S.parte(y.map(k=>m(k[0],k[1],1)),M.map(k=>[k[0],k[2],k[1]])),S.parte(y.map(k=>m(k[0],k[1],u)),M.map(k=>[k[0],k[1],k[2]]));let w=g.length,x=[],b=[];g.forEach(k=>x.push(m(k[0],k[1],1))),g.forEach(k=>x.push(m(k[0],k[1],u)));for(let k=0;k<w;k++){let Q=(k+1)%w;b.push([k,Q,w+Q],[k,w+Q,w+k])}S.parte(x,b);let R=new X;R.add(new L(S.geo(),c.dentes));let E=h+(_+.15-h)*Math.cos(l),T=(_+.15-h)*Math.sin(l),N=u*E,F=d+u*(T-d),P=s/2+1.2,O=T-o*t,U=[[P,O],[E-.8,O],[E,O+.8],[E,T],[N,F]],B=F;a?(U.push([a.D/2,F],[a.D/2,F+a.h-.8],[a.D/2-.8,F+a.h]),B=F+a.h,U.push([P,B])):U.push([P,F]);let Y=new L(le(U,{seg:96}),c.corpo);if(R.add(Y),a&&c.cubo){let k=new L(le([[P-.3,B-.3],[a.D/2-1,B-.3],[a.D/2-.2,B+.02],[P-.3,B+.02]],{seg:96}),c.cubo);R.add(k)}let z=Xe(We(0,0,P+.2,96));z.holes.push(He(wr(s/2,r?r.b:0,r?r.t:0,96)));let W=Ue(z,B-O+.1,{chanfro:.6,seg:1});return W.rotateX(-Math.PI/2),W.translate(0,O-.05,0),R.add(new L(W,c.furo)),R.userData.dims={Rp:h,A:d,Re:f,b:i,k:u,yb:O,yTopo:B,ra:h+t*Math.cos(l)},R}function ls({z:n,m:t,larg:e,furos:i=[],forma:s=null,chanfro:r=.35,x:o=0,ha:a=1,alfa:c=20},l){let h=Xe(s||Wo(n,t,{x:o,ha:a,alfa:c,nFl:n>60?4:6,nTopo:n<20?4:2,nRaiz:3}));i.forEach(f=>h.holes.push(He(f)));let d=Ue(h,e,{chanfro:r,seg:1,curvas:12});return d.rotateX(-Math.PI/2),new L(d,l)}function pl(n,t,e,i,s=0,r=6){let o=[],a=e/2-i,c=[[a,a,0],[-a,a,Math.PI/2],[-a,-a,Math.PI],[a,-a,1.5*Math.PI]];for(let[d,f,u]of c)for(let p=0;p<=r;p++){let _=u+Math.PI/2*(p/r);o.push([d+i*Math.cos(_),f+i*Math.sin(_)])}let l=Math.cos(s),h=Math.sin(s);return o.map(([d,f])=>[n+d*l-f*h,t+d*h+f*l])}function Up(n,t,e=48){let i=Math.acos(t/n),s=[];for(let r=0;r<=e;r++){let o=-Math.PI/2+i+(On-2*i)*r/e;s.push([n*Math.cos(o),n*Math.sin(o)])}return s.map(([r,o])=>[r,o])}function Ay(n,t,e=6,i=25){let s=[],r=n.length,o=i*Math.PI/180;for(let a=0;a<r;a++){let c=n[(a-1+r)%r],l=n[a],h=n[(a+1)%r],d=[l[0]-c[0],l[1]-c[1]],f=[h[0]-l[0],h[1]-l[1]],u=Math.hypot(...d),p=Math.hypot(...f),_=Math.acos(Math.max(-1,Math.min(1,(d[0]*f[0]+d[1]*f[1])/(u*p))));if(_<o){s.push(l);continue}let m=Math.min(t*Math.tan(_/2),u*.45,p*.45),g=[l[0]-d[0]/u*m,l[1]-d[1]/u*m],v=[l[0]+f[0]/p*m,l[1]+f[1]/p*m];for(let M=0;M<=e;M++){let y=M/e,S=(1-y)*(1-y),w=2*y*(1-y),x=y*y;s.push([S*g[0]+w*l[0]+x*v[0],S*g[1]+w*l[1]+x*v[1]])}}return s}function Fp(n,t,e,i,s,r){let o=s/2;if(r>4)return Ty(n,t,e,i,o,r);let a=Math.asin(o/t),c=Math.asin(Math.min(.99,o/n)),l=[],h=28,d=10;for(let f=0;f<=h;f++){let u=e+a+(i-e-2*a)*f/h;l.push([t*Math.cos(u),t*Math.sin(u)])}for(let f=0;f<=d;f++){let u=i-c-(i-e-2*c)*f/d;l.push([n*Math.cos(u),n*Math.sin(u)])}return Ay(l,r,8,30)}function Ty(n,t,e,i,s,r){let o=[],a=(g,v,M,y,S,w=10)=>{let x=S-y;for(;x>Math.PI;)x-=On;for(;x<-Math.PI;)x+=On;for(let b=0;b<=w;b++){let R=y+x*b/w;o.push([g+M*Math.cos(R),v+M*Math.sin(R)])}},c=s+r,l=t-r,h=e+Math.asin(c/l),d=i-Math.asin(c/l),f=n+r,u=e+Math.asin(Math.min(.999,c/f)),p=i-Math.asin(Math.min(.999,c/f));a(f*Math.cos(u),f*Math.sin(u),r,u+Math.PI,e-Math.PI/2),a(l*Math.cos(h),l*Math.sin(h),r,e-Math.PI/2,h);let _=32;for(let g=1;g<_;g++){let v=h+(d-h)*g/_;o.push([t*Math.cos(v),t*Math.sin(v)])}a(l*Math.cos(d),l*Math.sin(d),r,d,i+Math.PI/2),a(f*Math.cos(p),f*Math.sin(p),r,i+Math.PI/2,p+Math.PI);let m=12;for(let g=1;g<m;g++){let v=p-(p-u)*g/m;o.push([n*Math.cos(v),n*Math.sin(v)])}return o}function Op({rRaiz:n,rCrista:t,passo:e,comp:i,alfa:s=30,entradas:r=1,segA:o=32,porPasso:a=8,chanfro:c=1}){let l=t-n,h=l*Math.tan(s*Math.PI/180),d=Math.max(.04*e,e/4-h/2),f=e*r,u=Math.max(4,Math.ceil(i/e*a)),p=o+1,_=[],m=[];for(let v=0;v<=u;v++){let M=i*v/u;for(let y=0;y<p;y++){let S=y/o*On,w=(M-f*S/On)/e;w-=Math.floor(w);let x=Math.abs(w-.5)*e,b=x<d?t:x<d+h?t-(x-d)/h*l:n;b=Math.min(b,n+c*Math.min(M,i-M)),b=Math.max(b,n),_.push(b*Math.cos(S),M,-b*Math.sin(S))}}for(let v=0;v<u;v++)for(let M=0;M<o;M++){let y=v*p+M,S=(v+1)*p+M,w=(v+1)*p+M+1,x=v*p+M+1;m.push(y,x,S,S,x,w)}let g=new xe;return g.setAttribute("position",new Xt(_,3)),g.setIndex(m),g.computeVertexNormals(),g}function mu(n,t,e=160){let i=t.map(r=>({...r,c:r.ang*Math.PI/180,meia:Math.asin(r.larg/2/n)})).sort((r,o)=>r.c-o.c),s=[];for(let r=0;r<i.length;r++){let o=i[r],a=i[(r+1)%i.length],c=Math.cos(o.c),l=Math.sin(o.c),h=o.larg/2,d=Math.sqrt(n*n-h*h),f=n+o.alt,u=(g,v)=>[v*c-g*l,v*l+g*c];s.push(u(-h,d),u(-h,f-1.5),u(-h+1.5,f),u(h-1.5,f),u(h,f-1.5),u(h,d));let p=o.c+o.meia,_=a.c-a.meia+(r===i.length-1?On:0),m=Math.max(4,Math.round(e*(_-p)/On));for(let g=1;g<m;g++){let v=p+(_-p)*g/m;s.push([n*Math.cos(v),n*Math.sin(v)])}}return s}function gu(n,t,e,i,s,r,o=1,a=72,c=10){let l=t/2,h=l*i,d=[];for(let S=0;S<=a;S++)d.push(-l+(n+2*l)*S/a);let f=S=>S<=0?Math.sqrt(Math.max(l*l-S*S,0)):S>=n?Math.sqrt(Math.max(l*l-(S-n)**2,0)):h+(l-h)*(1+Math.cos(2*Math.PI*S/n))/2,u=S=>S<=0?0:S>=1?1:S*S*(3-2*S),p=S=>s+o*r*u((S-.28*n)/(.44*n)),_=new fl;for(let S of[0,1]){let w=[],x=[];for(let R=0;R<=a;R++){let E=d[R],T=Math.max(f(E),.001);for(let N=0;N<=c;N++){let F=-T+2*T*N/c;w.push([E,p(E)+S*e,F])}}let b=c+1;for(let R=0;R<a;R++)for(let E=0;E<c;E++){let T=R*b+E,N=(R+1)*b+E,F=(R+1)*b+E+1,P=R*b+E+1;S?x.push([T,P,N],[N,P,F]):x.push([T,N,P],[N,F,P])}_.parte(w,x)}let m=[];for(let S=0;S<=a;S++)m.push([d[S],f(d[S])]);for(let S=a;S>=0;S--)m.push([d[S],-f(d[S])]);let g=[],v=[];m.forEach(([S,w])=>{g.push([S,p(S),w],[S,p(S)+e,w])});let M=m.length;for(let S=0;S<M;S++){let w=(S+1)%M,x=2*S,b=2*S+1,R=2*w+1,E=2*w;v.push([x,E,R],[x,R,b])}return _.parte(g,v),_.geo()}var Ry={T:[[[0,1],[.62,1]],[[.31,1],[.31,0]]],R:[[[0,0],[0,1],[.38,1],[.52,.93],[.57,.78],[.52,.63],[.38,.55],[0,.55]],[[.3,.55],[.58,0]]],I:[[[.12,1],[.12,0]]],E:[[[.52,1],[0,1],[0,0],[.52,0]],[[0,.52],[.42,.52]]],L:[[[0,1],[0,0],[.48,0]]],H:[[[0,1],[0,0]],[[.56,1],[.56,0]],[[0,.52],[.56,.52]]],"-":[[[.05,.5],[.33,.5]]]},Cy={T:.62,R:.6,I:.24,E:.52,L:.48,H:.56,"-":.38};function Bp(n,t,e,i){let s=[],r=0,o=.16*t;for(let c of n){let l=Ry[c];if(l)for(let h of l)for(let d=0;d<h.length-1;d++){let[f,u]=h[d],[p,_]=h[d+1],m=[r+f*t,u*t],g=[r+p*t,_*t];s.push(Py(m,g,e/2,i))}r+=(Cy[c]||.5)*t+o}let a=nu(s);return a.translate(-(r-o)/2,-t/2,0),a}function Py(n,t,e,i){let s=t[0]-n[0],r=t[1]-n[1],o=Math.hypot(s,r)||1e-6,a=Math.atan2(r,s),c=[];for(let h=0;h<=8;h++){let d=-Math.PI/2+Math.PI*h/8;c.push([o+e*Math.cos(d),e*Math.sin(d)])}for(let h=0;h<=8;h++){let d=Math.PI/2+Math.PI*h/8;c.push([e*Math.cos(d),e*Math.sin(d)])}let l=Ue(Xe(c),i,{chanfro:Math.min(.25,i*.3),seg:1,curvas:4});return l.rotateZ(a),l.translate(n[0],n[1],0),l}var pe={preto:n=>n.novo("ec_preto",{color:1908514,metalness:.35,roughness:.5,clearcoat:.3,clearcoatRoughness:.5}),pretoFosco:n=>n.novo("ec_preto_fosco",{color:2829358,metalness:.25,roughness:.68}),marinho:n=>n.novo("ec_marinho",{color:2042426,metalness:.25,roughness:.55,clearcoat:.25}),cinzaAzul:n=>n.novo("ec_cinza_azul",{color:6056056,metalness:.3,roughness:.55,clearcoat:.2}),acoAzulado:n=>n.novo("ec_aco_azulado",{color:9675443,metalness:.6,roughness:.48}),acoFosco:n=>n.novo("ec_aco_fosco",{color:7633020,metalness:.95,roughness:.3}),pretoCorrente:n=>n.novo("ec_preto_corrente",{color:2303015,metalness:.15,roughness:.72}),furoUsinado:n=>n.novo("ec_furo_usinado",{color:11773063,metalness:1,roughness:.38}),acoBruto:n=>n.novo("ec_aco_bruto",{color:7301732,metalness:.85,roughness:.5}),ferroCinza:n=>n.novo("ec_ferro_cinza",{color:6122099,metalness:.4,roughness:.6,clearcoat:.1}),uhmw:n=>n.novo("ec_uhmw",{color:14079696,metalness:0,roughness:.62,sheen:.3}),ferroSujo:n=>n.novo("ec_ferro_sujo",{color:6249815,metalness:.5,roughness:.6}),ferroGasto:n=>n.novo("ec_ferro_gasto",{color:5921368,metalness:.7,roughness:.5}),zincado:n=>n.novo("ec_zincado",{color:13620182,metalness:.9,roughness:.3})},di=n=>(n.rotateX(-Math.PI/2),n);function ml(n,t){return Np(t,{dentes:t.matDentes(n),corpo:t.matCorpo(n),furo:pe.furoUsinado(n),cubo:t.matCubo?t.matCubo(n):null})}function zp(n,{z:t,m:e,F:i,Rr:s,Rh:r,furo:o,nR:a=4,lRaio:c,eAlma:l,rotR:h=45,rArred:d=null,matG:f,matCubo:u}){let p=new X,{formaDePontos:_,caminhoDePontos:m,circulo:g,extrudir:v}=un,M=_(Wo(t,e,{nFl:6,nTopo:2,nRaiz:3}));M.holes.push(m(g(0,0,s,128))),p.add(new L(di(v(M,i,{chanfro:.5,seg:1})),f));let y=_(g(0,0,r,64));y.holes.push(m(o));let S=new L(di(v(y,i+2,{chanfro:1,seg:1})),u?[u,f]:f);S.position.y=-1,p.add(S);let w=_(g(0,0,s+1,128));w.holes.push(m(g(0,0,r-1,48)));for(let b=0;b<a;b++){let R=(h+360/a*b)*Math.PI/180,E=R+On/a;w.holes.push(m(Fp(r+3,s-3,R,E,c,d||Math.min(14,(s-r)*.25))))}let x=new L(di(v(w,l,{chanfro:1.2,seg:2})),f);return x.position.y=(i-l)/2,p.add(x),p}function _u(n,{laco:t,roscas:e=[],furos:i=[],mat:s,matRosca:r}){let{revolveLoop:o}=un,a=new X;a.add(new L(o(t,{seg:48}),s));for(let l of e){let h=new L(Op(l),r||s);h.position.y=l.y,a.add(h)}for(let l of i){let h=new L(new kt(l.r,l.r,l.D+.3,24),n("furo"));h.rotation.z=Math.PI/2,h.position.y=l.y,a.add(h)}a.rotation.z=-Math.PI/2;let c=new X;return c.add(a),c}function xu(n,{p:t,Dr:e,W:i,H:s,e:r,dPino:o}){let a=new X,c=pe.pretoCorrente(n),l=r+.2;a.add(new L(gu(t,s,r,.8,i/2,l,1),c)),a.add(new L(gu(t,s,r,.8,-i/2-r,l,-1),c));let{revolveLoop:h}=un,d=new L(h([[e*.3,-i/2+.2],[e/2-.5,-i/2+.2],[e/2,-i/2+.7],[e/2,i/2-.7],[e/2-.5,i/2-.2],[e*.3,i/2-.2]],{seg:48}),pe.pretoFosco(n));a.add(d);for(let S of[1,-1]){let w=new L(new $n(o*.62,24,8,0,On,0,Math.PI/2),c);w.scale.y=.35,w.position.y=S*(i/2+r),S<0&&(w.rotation.x=Math.PI),a.add(w)}let f=i/2+r+l,u=-(i/2+r+l),p=f-u+7,_=new L(new kt(o/2,o/2,p,32),pe.pretoCorrente(n));_.position.set(t,(f+.6+u-6.4)/2,0),a.add(_);let m=new L(new kt(o*.68,o*.72,1.6,32),pe.pretoCorrente(n));m.position.set(t,f+.8,0),a.add(m);let g=new L(new kt(o*.95,o*.95,.8,32),n("aco"));g.position.set(t,u-.4,0),a.add(g);let v=o*.13;for(let S of[-1,1]){let w=new L(new kt(v,v,o*2.6,10),n("zincado"));w.rotation.x=Math.PI/2,w.position.set(t+S*v*1.05,u-3.2,.3*o),a.add(w)}let M=new L(new je(v*2.1,v,8,16,Math.PI),n("zincado"));M.position.set(t,u-3.2,-o*1),M.rotation.x=Math.PI/2,M.rotation.z=Math.PI,a.add(M),a.position.x=-t/2;let y=new X;return y.add(a),y.rotation.y=.5,y}function Iy(n,{mat:t,matEixo:e,matTampa:i=null,esc:s=1,saidaTras:r=!1}){let o=i||t,a=new X,c=(f,u,p,_,m,g,v=t)=>{let M=new L(new ie(f,u,p),v);return M.position.set(_,m,g),a.add(M),M},l=(f,u,p,_,m,g,v=t,M=48,y=f)=>{let S=new L(new kt(y,f,u,M),v);return p==="x"&&(S.rotation.z=-Math.PI/2),p==="z"&&(S.rotation.x=Math.PI/2),S.position.set(_,m,g),a.add(S),S};l(72,112,"z",0,72,0),c(146,78,112,0,111,0),c(150,6,116,0,72,0);for(let f=-4;f<=4;f++)Math.abs(f)<=1||c(132,14,3.2,0,156,f*12);c(80,13,34,0,155.5,0,t);let h=c(64,1,26,0,162.4,0,n("aco_usinado"));for(let f=0;f<4;f++)for(let u of[1,-1])c(128,3,7,0,98+f*13,u*59);for(let f of[1,-1])for(let u of[1,-1]){l(10,16,"y",f*66,155,u*50);let p=l(6.5,5,"y",f*66,165,u*50,e||n("aco"),6)}l(64,12,"z",0,72,60,o),l(56,4,"z",0,72,68,o);for(let f=0;f<8;f++){let u=f/8*On+.2;l(4.2,4,"z",49*Math.cos(u),72+49*Math.sin(u),68,e||n("aco"),6)}l(30,14,"z",0,72,75,o),l(20,6,"z",0,72,84,n("vedacao"));let d=l(12.5,52,"z",0,72,110,e||n("aco_usinado"));return c(8,3,34,0,84.2,118,n("aco_escuro")),r?(l(30,10,"z",0,72,-61),l(12.5,40,"z",0,72,-84,e||n("aco_usinado"))):l(36,8,"z",0,72,-59),l(34,12,"x",79,118,0,o),l(24,6,"x",88,118,0),l(15,4,"x",92,118,0,n("vedacao")),l(9.5,44,"x",113,118,0,e||n("aco_usinado")),c(30,3,6,118,127.6,0,n("aco_escuro")),l(30,8,"x",-77,118,0),a.scale.setScalar(s),a}var un=null,De=n=>{un=n},Gp={1026:{rotulo:"Pinh\xE3o sem-fim \xB7 \u2248 \xD830 \xD7 300 mm \xB7 1 entrada \xB7 passo \u2248 11",fonte:"foto (propor\xE7\xF5es medidas no eixo, \u22486 filetes no sem-fim) + perfil 20\xB0",criar(n,t){De(t);let e=n("aco_usinado");return _u(n,{mat:e,laco:[[.01,0],[4.4,0],[5,.6],[5,98],[5.1,100],[5.1,166],[7.2,166],[7.2,222],[5.1,222],[5.1,299.2],[4.3,300],[.01,300]],roscas:[{y:100,rRaiz:5.05,rCrista:6,passo:1.75,comp:66,alfa:30,segA:28,porPasso:6},{y:166,rRaiz:7.15,rCrista:15,passo:11,comp:56,alfa:20,segA:72,porPasso:20,chanfro:1},{y:222,rRaiz:5.05,rCrista:6,passo:1.75,comp:77.5,alfa:30,segA:28,porPasso:6}]})}},1027:{rotulo:"Pinh\xE3o giro cabo de a\xE7o \xB7 \u2248 \xD827 \xD7 175 mm \xB7 rosca \u2248 M14",fonte:"foto (propor\xE7\xF5es estimadas)",criar(n,t){return De(t),_u(n,{mat:n("aco_usinado"),laco:[[.01,0],[12.5,0],[13.5,1],[13.5,59],[15,60],[16.5,60.6],[16.5,64.4],[15,65],[7.2,65],[6,66],[6,172],[6.5,172],[6.5,174.2],[5.7,175],[.01,175]],roscas:[{y:66,rRaiz:5.95,rCrista:7,passo:2,comp:106,alfa:30,segA:28,porPasso:6}],furos:[{y:24,r:4,D:28},{y:169,r:2,D:15}]})}},1224:{rotulo:"Pinh\xE3o do giro C344-20-1 \xB7 \u2248 \xD827 \xD7 180 mm \xB7 rosca \u2248 M16",fonte:"foto (propor\xE7\xF5es estimadas)",criar(n,t){return De(t),_u(n,{mat:n("aco"),laco:[[.01,0],[12.5,0],[13.5,1],[13.5,60],[15.5,61],[17,61.6],[17,65.4],[16,66],[7.6,66],[7,67],[7,176],[7.2,176],[7.2,179.2],[6.4,180],[.01,180]],roscas:[{y:67,rRaiz:6.95,rCrista:7.9,passo:2.5,comp:109,alfa:30,segA:28,porPasso:6}],furos:[{y:22,r:4.2,D:28},{y:172,r:2,D:16}]})}},1036:{rotulo:"Engr. c\xF4nica cx. transm. \xB7 Z15 \xB7 m \u2248 4 \xB7 \u2248 \xD866",fonte:"foto (Z contado) + geometria c\xF4nica DIN 20\xB0",criar(n,t){return De(t),ml(n,{z:15,m:4,delta:45,b:14,furo:22,rasgo:{b:6,t:2.8},costas:1.2,matDentes:pe.preto,matCorpo:pe.preto})}},1037:{rotulo:"Engr. c\xF4nica cx. transm. carreta \xB7 Z16 \xB7 m \u2248 3,5 \xB7 \u2248 \xD861",fonte:"foto (Z contado) + geometria c\xF4nica DIN 20\xB0",criar(n,t){return De(t),ml(n,{z:16,m:3.5,delta:45,b:13,furo:22,rasgo:{b:6,t:2.8},costas:1.2,matDentes:pe.acoBruto,matCorpo:pe.acoBruto})}},1190:{rotulo:"Engr. cx. transm. S/OURO C20-B \xB7 Z20 \xB7 m \u2248 3,5 \xB7 \u2248 \xD875",fonte:"foto (Z contado) + geometria c\xF4nica DIN 20\xB0",criar(n,t){return De(t),ml(n,{z:20,m:3.5,delta:45,b:16,furo:25,rasgo:{b:8,t:3.3},costas:1.2,matDentes:pe.preto,matCorpo:pe.preto})}},1191:{rotulo:"Engr. cx. transm. S/40 C401 \xB7 Z15 \xB7 m \u2248 4 \xB7 \u2248 \xD866",fonte:"foto (Z contado) + geometria c\xF4nica DIN 20\xB0",criar(n,t){return De(t),ml(n,{z:15,m:4,delta:45,b:14,furo:24,rasgo:{b:8,t:3.3},costas:1.2,cubo:{D:37,h:4},matDentes:pe.preto,matCorpo:pe.preto,matCubo:pe.acoAzulado})}},1053:{rotulo:"Engr. grande do giro \xB7 Z \u2248 52 \xB7 m \u2248 4 \xB7 \u2248 \xD8216",fonte:"foto frontal (Z contado pelo passo angular, propor\xE7\xF5es)",criar(n,t){De(t);let e=Up(12,10);return zp(n,{z:52,m:4,F:22,Rr:86,Rh:30,furo:e,lRaio:22,eAlma:11,rotR:45,rArred:20,matG:pe.marinho(n)})}},1222:{rotulo:"Engr. grande giro C344-10 \xB7 Z \u2248 50 \xB7 m \u2248 4 \xB7 \u2248 \xD8208",fonte:"foto (Z contado, propor\xE7\xF5es)",criar(n,t){De(t);let e=pl(0,0,21,2.5,.35);return zp(n,{z:50,m:4,F:24,Rr:81,Rh:28,furo:e,lRaio:24,eAlma:12,rotR:25,rArred:18,matG:pe.preto(n),matCubo:n("aco")})}},1054:{rotulo:"Engr. pequena do giro \xB7 Z12 \xB7 m \u2248 4 \xB7 \u2248 \xD858 \xD7 34",fonte:"foto (Z contado, propor\xE7\xF5es)",criar(n,t){De(t);let e=un.furoComRasgo(10,6,2.8,64).map(([i,s])=>[i,-s]);return ls({z:12,m:4,x:.45,ha:.75,alfa:14.5,larg:34,furos:[e],chanfro:.6},[pe.acoAzulado(n),n("oxidado")])}},1223:{rotulo:"Engr. pequena giro C344-27 \xB7 Z12 \xB7 m \u2248 4 \xB7 \u2248 \xD858 \xD7 34",fonte:"foto (Z contado, propor\xE7\xF5es)",criar(n,t){De(t);let e=un.furoComRasgo(10,6,2.8,64).map(([i,s])=>[i,-s]);return ls({z:12,m:4,x:.45,ha:.75,alfa:14.5,larg:34,furos:[e],chanfro:.6},[pe.acoAzulado(n),n("oxidado")])}},1055:{rotulo:"Movimentador dentado (coroa externa) \xB7 \u2248 Z92 \xB7 m \u2248 5 \xB7 \u2248 \xD8470",fonte:"foto (passo dos dentes e largura da aba medidos na foto; \xD8 estimado)",criar(n,t){De(t);let{formaDePontos:e,caminhoDePontos:i,circulo:s,extrudir:r}=t,o=92,a=5,{rf:c}=Dp(o,a),l=pe.pretoFosco(n),h=new X,d=c-7,f=e(Wo(o,a,{nFl:4,nTopo:2,nRaiz:3}));f.holes.push(i(s(0,0,d,256))),h.add(new L(di(r(f,17,{chanfro:.4,seg:1})),l));let u=e(s(0,0,c+1.2,256));u.holes.push(i(s(0,0,d,256)));let p=new L(di(r(u,15,{chanfro:1.2,seg:2})),l);p.position.y=16.8,h.add(p);let _=e(s(0,0,d+1,256));_.holes.push(i(s(0,0,d-34,256)));let m=new L(di(r(_,5,{chanfro:.8,seg:1})),l);return m.position.y=26.8,h.add(m),h}},1063:{rotulo:"Cinta giro TR \xB7 \u2248 \xD8320 \xB7 com orelhas e parafuso",fonte:"foto (propor\xE7\xF5es estimadas)",criar(n,t){De(t);let{formaDePontos:e,caminhoDePontos:i,circulo:s,extrudir:r}=t,o=new X,a=pe.marinho(n),c=160,l=127,h=11,d=e(mu(c,[{ang:118,larg:34,alt:15},{ang:-38,larg:40,alt:24}]));d.holes.push(i(s(0,0,l,160))),o.add(new L(di(r(d,h,{chanfro:1.2,seg:2})),a));let f=118*Math.PI/180,u=new L(new kt(3.2,3.2,14,20),n("aco"));u.rotation.z=Math.PI/2;let p=new X;p.add(u),u.position.x=c+17,p.rotation.y=f,p.position.y=h/2,o.add(p);let _=-38*Math.PI/180,m=c+12,g=m*Math.cos(_),v=-m*Math.sin(_),M=new L(new kt(8,8,5,6),n("zincado"));M.position.set(g,h+2.5,v),o.add(M);let y=new L(new kt(4.5,4.5,h+16,20),n("zincado"));y.position.set(g,h/2-4,v),o.add(y);let S=new L(new kt(8,8,6,6),n("zincado"));return S.position.set(g,-3,v),o.add(S),o}},1212:{rotulo:"Cinta giro C146-1 \xB7 \u2248 \xD8220 \xD7 14",fonte:"foto (propor\xE7\xF5es estimadas)",criar(n,t){De(t);let{formaDePontos:e,caminhoDePontos:i,circulo:s,extrudir:r}=t,o=e(mu(110,[{ang:140,larg:30,alt:9},{ang:-18,larg:32,alt:10}]));return o.holes.push(i(s(0,0,84,160))),new L(di(r(o,14,{chanfro:1.2,seg:2})),pe.cinzaAzul(n))}},1142:{rotulo:"Flanger eng. Z66 tubo vertical \xB7 \u2248 \xD8300 \xD7 4,75 \xB7 6 furos \u2248 \xD811",fonte:"foto (propor\xE7\xF5es estimadas)",criar(n,t){De(t);let{formaDePontos:e,caminhoDePontos:i,circulo:s,extrudir:r}=t,o=e(s(0,0,150,192));o.holes.push(i(s(0,0,106,192)));for(let a=0;a<6;a++){let c=(80+60*a)*Math.PI/180;o.holes.push(i(s(139*Math.cos(c),139*Math.sin(c),5.5,24)))}return new L(di(r(o,4.75,{chanfro:.4,seg:1})),pe.pretoFosco(n))}},1213:{rotulo:"Engr. 70 dentes S/40 C422 \xB7 Z70 \xB7 m \u2248 2 \xB7 \u2248 \xD8144 \xD7 8",fonte:"foto + descri\xE7\xE3o (Z70)",criar(n,t){De(t);let{circulo:e}=t,i=[un.furoComRasgo(9.5,5,2.3,48).map(([s,r])=>[s*Math.cos(-.8)-r*Math.sin(-.8),s*Math.sin(-.8)+r*Math.cos(-.8)])];for(let s=0;s<4;s++){let r=(-20+90*s)*Math.PI/180;i.push(e(38*Math.cos(r),38*Math.sin(r),13.5,48))}return ls({z:70,m:2,larg:8,furos:i},[pe.acoFosco(n),pe.acoFosco(n)])}},1214:{rotulo:"Engr. 56 dentes S/40 C421 \xB7 Z56 \xB7 m \u2248 2 \xB7 \u2248 \xD8116 \xD7 8",fonte:"foto + descri\xE7\xE3o (Z56)",criar(n,t){De(t);let{circulo:e}=t,i=[un.furoComRasgo(9,5,2.3,48)];for(let s=0;s<4;s++){let r=(45+90*s)*Math.PI/180;i.push(e(31*Math.cos(r),31*Math.sin(r),8.8,40))}return ls({z:56,m:2,larg:8,furos:i},[pe.acoFosco(n),pe.acoFosco(n)])}},1215:{rotulo:"Engr. 40 dentes S/40 C434 \xB7 Z40 \xB7 m \u2248 2 \xB7 \u2248 \xD884 \xD7 8",fonte:"foto + descri\xE7\xE3o (Z40)",criar(n,t){De(t);let e=new X,i=[un.circulo(0,0,11.2,64)];for(let[r,o]of[[16,16],[-16,16],[16,-16],[-16,-16]])i.push(un.circulo(r,o,4.5,32));e.add(ls({z:40,m:2,larg:8,furos:i},[pe.acoFosco(n),pe.acoFosco(n)]));let s=un.formaDePontos(un.circulo(0,0,11.4,64));return s.holes.push(un.caminhoDePontos(pl(0,0,15.5,3.5,0))),e.add(new L(di(un.extrudir(s,5,{chanfro:.3,seg:1})),n("aco_usinado"))),e}},1218:{rotulo:"Engr. 66 dentes S/OURO C250-1 \xB7 Z66 \xB7 m \u2248 2 \xB7 \u2248 \xD8136 \xD7 8",fonte:"foto + descri\xE7\xE3o (Z66)",criar(n,t){De(t);let e=new X;return e.add(ls({z:66,m:2,larg:8,furos:[un.furoComRasgo(8,5,2.3,48)]},[pe.acoFosco(n),pe.acoFosco(n)])),e.add(new L(un.revolveLoop([[8.3,7.5],[13,7.5],[13,9],[12.3,9.6],[8.3,9.6]],{seg:64}),n("aco_usinado"))),e}},1219:{rotulo:"Engr. 54 dentes S/OURO C255-1 \xB7 Z54 \xB7 m \u2248 2 \xB7 \u2248 \xD8112 \xD7 8",fonte:"foto + descri\xE7\xE3o (Z54)",criar(n,t){De(t);let e=new X;return e.add(ls({z:54,m:2,larg:8,furos:[pl(0,0,15,3,.4)]},[pe.acoFosco(n),pe.acoFosco(n)])),e.add(new L(un.revolveLoop([[9.7,7.5],[12,7.5],[12,9],[11.4,9.6],[9.7,9.6]],{seg:64}),n("aco_usinado"))),e}},1087:{rotulo:"Redutor coroa/sem-fim 1:35 \xB7 \u2248 200 \xD7 170 \xD7 230",fonte:"foto (tipo WP fundido, propor\xE7\xF5es estimadas)",criar(n,t){return De(t),Iy(n,{mat:pe.ferroCinza(n),matTampa:pe.ferroSujo(n),matEixo:n("aco_usinado")})}},1086:{rotulo:"Kit do giro c/ redutor coroa/sem-fim e manivela",fonte:"foto (montagem e medidas estimadas)",criar(n,t){De(t);let{revolveLoop:e}=t,i=new X,s=pe.preto(n),r=pe.pretoFosco(n),o=(u,p,_,m,g,v,M=s,y=i)=>{let S=new L(new ie(u,p,_),M);return S.position.set(m,g,v),y.add(S),S},a=(u,p,_,m,g,v,M=s,y=40,S=i)=>{let w=new L(new kt(u,u,p,y),M);return _==="x"&&(w.rotation.z=Math.PI/2),_==="z"&&(w.rotation.x=Math.PI/2),w.position.set(m,g,v),S.add(w),w};o(250,8,220,45,4,25,r),o(140,118,112,0,67,0);for(let u=0;u<6;u++)for(let p of[1,-1])o(124,4,6,0,30+u*15,p*59);o(150,6,120,0,11,0);for(let u of[1,-1])for(let p of[1,-1])a(9,10,"y",u*64,131,p*50),a(5.5,4,"y",u*64,138,p*50,n("aco_escuro"),6);i.add(new L(e([[12,126],[60,126],[60,133],[56,136],[48,136],[48,139],[36,139],[36,143],[24,143],[22,150],[12,150]],{seg:72}),pe.ferroGasto(n)));for(let u=0;u<8;u++){let p=u/8*On;a(3.5,4,"y",53*Math.cos(p),137.5,53*Math.sin(p),n("aco_escuro"),6)}a(12.2,2,"y",0,149.5,0,n("furo")),a(30,14,"x",-77,80,0),a(30,10,"x",75,80,0),a(22,6,"x",-86,80,0),a(9,60,"x",-115,80,0,n("aco_escuro"),24);let c=new X;c.position.set(-148,80,0),i.add(c),a(17,22,"x",0,0,0,s,24,c);let l=new X;l.rotation.x=-.95,c.add(l),o(10,150,26,-2,-68,0,s,l);let h=new X;h.position.set(-6,-55,0),l.add(h),a(4,56,"x",-28,22,0,s,12,h),a(4,56,"x",-28,-22,0,s,12,h),o(8,52,8,-56,0,0,s,h);let d=new X;d.position.set(-8,-138,0),l.add(d),a(6,26,"x",-10,0,0,n("aco_escuro"),16,d);let f=new L(e([[.01,0],[12,0],[15,8],[16.5,35],[14.5,62],[16,95],[13.5,108],[.01,110]],{seg:32},50),n("borracha"));f.rotation.z=Math.PI/2,f.position.x=-20,d.add(f);for(let u=0;u<6;u++){let p=new L(new je(15.6,1.1,6,32),n("borracha"));p.rotation.y=Math.PI/2,p.position.x=-40-u*9,d.add(p)}return i}},1137:{rotulo:"Carenagem (guia) de corrente \xB7 polietileno UHMW \xB7 \u2248 110 \xD7 50 \xD7 20",fonte:"foto (propor\xE7\xF5es estimadas)",criar(n,t){De(t);let{extrudir:e,formaDePontos:i,arco:s}=t,r=110,o=50,a=20,c=o/2,l=[...s(r/2-c,0,c,-Math.PI/2,Math.PI/2,24),...s(-r/2+c,0,c,Math.PI/2,1.5*Math.PI,24)],h=new X;h.add(new L(di(e(i(l),a,{chanfro:5,seg:5})),pe.uhmw(n)));let d=Bp("TRIEL-HT",13,2.2,.6);return d.rotateX(-Math.PI/2),d.translate(1,a-.15,0),h.add(new L(d,n.novo("ec_uhmw_txt",{color:16777215,metalness:0,roughness:.35}))),h}},1143:{rotulo:"Redu\xE7\xE3o (elo de redu\xE7\xE3o) ASA 60 \xB7 p 19,05 \xB7 rolo 11,91",fonte:"foto + norma ANSI B29.1 (ASA 60)",criar(n,t){return De(t),xu(n,{p:19.05,Dr:11.91,W:12.57,H:18,e:2.4,dPino:5.96})}},1145:{rotulo:"Redu\xE7\xE3o (elo de redu\xE7\xE3o) ASA 80 \xB7 p 25,4 \xB7 rolo 15,88",fonte:"foto + norma ANSI B29.1 (ASA 80)",criar(n,t){return De(t),xu(n,{p:25.4,Dr:15.88,W:15.75,H:24.1,e:3.2,dPino:7.94})}},1147:{rotulo:"Redu\xE7\xE3o (elo de redu\xE7\xE3o) ASA 80-H \xB7 p 25,4 \xB7 placa 4,0",fonte:"foto + norma ANSI B29.1 (ASA 80-H, s\xE9rie pesada)",criar(n,t){return De(t),xu(n,{p:25.4,Dr:15.88,W:15.75,H:24.1,e:4,dPino:7.94})}}};var Ut=Math.PI;function Ye(n){return{preto:n.novo("hid_preto",{color:1382170,metalness:.3,roughness:.42,clearcoat:.6,clearcoatRoughness:.3}),pretoFosco:n.novo("hid_preto_fosco",{color:1710878,metalness:.1,roughness:.7}),inox:n.novo("hid_inox",{color:13028045,metalness:1,roughness:.18}),alu:n.novo("hid_alu",{color:13488598,metalness:.85,roughness:.34}),aluBruto:n.novo("hid_alu_bruto",{color:10001568,metalness:.7,roughness:.66}),zinco:n.novo("hid_zinco",{color:13620175,metalness:1,roughness:.3}),azul:n.novo("hid_azul",{color:1269700,metalness:0,roughness:.36,clearcoat:.4}),puAzul:n.novo("hid_pu_azul",{color:680632,metalness:0,roughness:.45,clearcoat:.15}),puVermelho:n.novo("hid_pu_vermelho",{color:13111308,metalness:0,roughness:.42,clearcoat:.3}),puAmarelo:n.novo("hid_pu_amarelo",{color:15254528,metalness:0,roughness:.62}),azulGuia:n.novo("hid_azul_guia",{color:1798069,metalness:0,roughness:.45,clearcoat:.2}),nbr:n.novo("hid_nbr",{color:1447706,metalness:0,roughness:.62}),nbrCinza:n.novo("hid_nbr_cinza",{color:2896443,metalness:0,roughness:.55}),ptfeCinza:n.novo("hid_ptfe_cinza",{color:5066836,metalness:.1,roughness:.5}),cobre:n.novo("hid_cobre",{color:13073237,metalness:1,roughness:.32}),filme:n.novo("hid_filme",{color:15265522,metalness:0,roughness:.2,transparent:!0,opacity:.45,depthWrite:!1,side:An}),saco:n.novo("hid_saco",{color:15985366,metalness:0,roughness:.18,transparent:!0,opacity:.3,depthWrite:!1,side:An}),cartela:n.novo("hid_cartela",{color:1721474,metalness:0,roughness:.6,clearcoat:.1}),branco:n.novo("hid_branco",{color:15329764,metalness:0,roughness:.6}),cinzaTxt:n.novo("hid_cinza_txt",{color:9080982,metalness:0,roughness:.6})}}function Pe(n,t,e,i,s=48,r){let o=new kt(r!=null?r:n,n,e,s);return o.translate(0,t+e/2,0),new L(o,i)}function ke(n,t,e,i=64){return new L(n.revolveLoop(t,{seg:i}),e)}function Nr(n,t,e,i,s,r,o=0,a=72){let c=o>0?[[t+o,i],[e-o,i],[e,i+o],[e,s-o],[e-o,s],[t+o,s],[t,s-o],[t,i+o]]:[[t,i],[e,i],[e,s],[t,s]];return ke(n,c,r,a)}function Vi(n,t,e,i,s,r,o=48,a){let c=s*.6,l=[[.01,e],[t-c*.5,e]],h=e+s*.25;for(;h+s<=i;h+=s)l.push([t,h],[t,h+s*.2],[t-c,h+s*.6]);return l.push([t-c*.5,i],[.01,i]),ke(n,l,r,o)}function hs(n,t,e,i,s,r=.4){let o=n.extrudir(n.formaDePontos(t),i,{chanfro:r});return o.rotateX(-Ut/2),o.translate(0,e,0),new L(o,s)}function vu(n,t=0){let e=n/Math.sqrt(3),i=[];for(let s=0;s<6;s++){let r=t+s*Ut/3;i.push([e*Math.cos(r),e*Math.sin(r)])}return i}function Cn(n,t,e,i,s,r=.6){return hs(n,vu(t,Ut/6),e,i,s,r)}function Xo(n,t,e,i=6){let s=[],r=[[n/2-e,t/2-e,0],[-n/2+e,t/2-e,Ut/2],[-n/2+e,-t/2+e,Ut],[n/2-e,-t/2+e,1.5*Ut]];for(let[o,a,c]of r)for(let l=0;l<=i;l++){let h=c+l/i*Ut/2;s.push([o+e*Math.cos(h),a+e*Math.sin(h)])}return s}function ti(n,t,e,i,s,r=1,o=0){let a=n.extrudir(n.formaDePontos([[-t/2,0],[t/2,0],[t/2,e],[-t/2,e]]),i,{chanfro:r});return a.translate(0,o,-i/2),new L(a,s)}function Hi(n,t,e,i,s=.6){return Pe(e,i-s,s+.05,t("furo"),32)}function kp(n,t,e,i=new D(1,0,0)){let s=e.clone().normalize(),r=i.clone().sub(s.clone().multiplyScalar(i.dot(s)));r.lengthSq()<1e-6&&(r=new D(0,0,1).sub(s.clone().multiplyScalar(s.z))),r.normalize();let o=r.clone().cross(s);return n.quaternion.setFromRotationMatrix(new ve().makeBasis(r,s,o)),n.position.copy(t),n}function gl(n,t,e){let i=new je((n-t)/2,t/2,14,Math.max(48,Math.min(120,Math.round(n))));return i.rotateX(Ut/2),i.translate(0,t/2,0),new L(i,e)}function qo(n,t,e,i,s,r,o=72){let a=i-e,c=Math.min(a,s)*.12,l;return t==="U"?l=[[e+c,0],[i-c,0],[i,c],[i+a*.06,s],[i-a*.22,s],[e+a*.5,s*.5],[e+a*.22,s],[e-a*.06,s],[e,c]]:t==="rasp"?l=[[e+a*.3,0],[i-c,0],[i,c],[i,s*.62],[e+a*.45,s*.62],[e+a*.12,s],[e,s*.96],[e+a*.28,s*.45]]:t==="comp"?l=[[e+c,0],[i-c,0],[i,c],[i,s-c],[i-c,s],[e+a*.35,s],[e+a*.25,s*.8],[e,s*.7],[e,c]]:l=[[e+c,0],[i-c,0],[i,c],[i,s-c],[i-c,s],[e+c,s],[e,s-c],[e,c]],ke(n,l,r,o)}function yu(n,t,e,i,s,r,o,a=0){let c=new X,l=new X,h=Math.asin(Math.min(.5,o/(2*r)));return l.rotation.z=h,l.add(n),c.rotation.y=Math.atan2(-s,i),c.add(l),c.position.set(t,a+o/2,e),c}function Ly(n,t,e,i,s,r=!1){let o=new X,a=i/2+3.2,c=38,l=[[i/2-.5,-2],[a-.6,-2],[a,0]];for(let h=0;h<6;h++){let d=3+h*5.5;l.push([a-.9,d],[a-.9,d+1.5],[a,d+2.5])}if(l.push([a,c-2],[a-1.2,c],[i/2-.5,c]),o.add(ke(n,l,e.zinco,40)),o.add(Cn(n,17,c,8,e.zinco)),s==="macho"){let h=r?34:10;o.add(Pe(5.5,c+8,h,e.zinco,32)),r&&o.add(Cn(n,19,c+8+h,12,e.zinco));let d=c+8+h+(r?12:0);o.add(Vi(n,6.6,d,d+13,1.34,e.zinco,32)),o.add(Hi(n,t,3.2,d+13.1))}else if(s==="femea")o.add(Pe(5.5,c+8,4,e.zinco,32)),o.add(Cn(n,19,c+12,14,e.zinco)),o.add(Nr(n,4,6.8,c+25.9,c+26.2,t("furo"),0,32));else{let f=new je(14,5,16,24,Ut/2);f.rotateZ(Ut/2),f.translate(14,0,0);let u=new L(f,e.zinco);u.position.y=c+8,o.add(u);let p=new X;p.add(Pe(5,0,3,e.zinco,32)),p.add(Cn(n,19,3,14,e.zinco)),p.add(Nr(n,4,6.8,16.9,17.2,t("furo"),0,32)),p.rotation.z=-Ut/2,p.position.set(14,c+8+14,0),o.add(p)}return o}function _l(n,t,e,{OD:i,L:s,R:r,terminais:o,fitas:a=0,letreiro:c=!1,fitaMat:l=null}){let h=new X,d=s/(2*Ut*r),f=2*Ut/(Math.max(d,1)+1),u=Math.max(i*.6,1.05*i/(2*Math.sin(f/2))),p=Math.round(d*90),_=P=>{let O=P*2*Ut,U=-Ut/2-2.6+P*f,B=r+u*Math.cos(U),Y=u+u*Math.sin(U)+i/2;return new D(B*Math.cos(O),Y,-B*Math.sin(O))},m=[];for(let P=0;P<=p;P++)m.push(_(P/p*d));let g=(P,O)=>_(P+O*.002).sub(_(P)).normalize(),v=m[0],M=m[m.length-1],y=g(0,-1),S=g(d,1),w=new D(v.x,0,v.z).normalize(),x=new D(M.x,0,M.z).normalize(),b=v.clone().add(y.clone().multiplyScalar(45)).add(w.clone().multiplyScalar(12)),R=M.clone().add(S.clone().multiplyScalar(45)).add(x.clone().multiplyScalar(12));b.y=v.y,R.y=M.y;let E=[b,...m,R],T=new Dn(E,!1,"centripetal");h.add(new L(new Hn(T,p*3,i/2,14,!1),e.nbr));let N=(P,O,U,B,Y)=>{let z=P.clone().sub(O).normalize(),W=Ly(n,t,e,i,U,B);kp(W,P.clone().sub(z.clone().multiplyScalar(2)),z,Y),h.add(W)},F=E.length-1;if(o&&(N(E[0],T.getPointAt(.004),o[0],o[2],w),N(E[F],T.getPointAt(.996),o[1],o[3],x)),c){let P=[];for(let U=.06;U<.9;U+=.028){let B=[];for(let Y=0;Y<=4;Y++){let z=T.getPointAt(U+Y*.004);B.push(z.add(new D(0,i/2-.2,0)))}P.push(new Hn(new Dn(B),8,.9,4,!1))}let O=new L(n.juntar(P),e.branco);O.scale.set(1,1,1),h.add(O)}for(let P=0;P<a;P++){let O=P/a*2*Ut+.35,U=u+i/2+.8,B=Math.max(14,i*1.6),Y=new X,z=new L(n.revolveLoop([[U-.5,-B/2],[U+.4,-B/2],[U+.4,B/2],[U-.5,B/2]],{seg:40}),l||e.filme);z.scale.set(1,1,1),Y.add(z),kp(Y,new D(r*Math.cos(O),u+i/2,-r*Math.sin(O)),new D(-Math.sin(O),0,-Math.cos(O))),h.add(Y)}return h}function Vp(n,t,e,i,s){let r=new X,o=n.formaDePontos(Xo(e,i,6)),a=n.extrudir(o,s,{chanfro:Math.min(s*.45,8),seg:4});a.rotateX(-Ut/2),r.add(new L(a,t.saco));let c=new ie(e-4,.6,8);return c.translate(0,s*.5,-i/2+7),r.add(new L(c,t.filme)),r}function xl(n,t,e,i,s={}){if(s.sobre){n.add(yu(t,e,i,s.sobre[0],s.sobre[1],s.R,s.alt,s.y||0));return}t.position.set(e,s.y||0,i),s.rx&&(t.rotation.x=s.rx),s.rz&&(t.rotation.z=s.rz),n.add(t)}function Yo(n,t,e,i){let s=new X,r=(a,c)=>[(a-300)*e,(c-300)*e],o=i.map(a=>r(a.p[0],a.p[1]));return i.forEach((a,c)=>{let[l,h]=o[c],d,f,u;a.t==="o"?(d=gl(a.D,a.c,a.m),f=a.D/2,u=a.c):(d=qo(n,a.t,a.ri,a.ro,a.h,a.m),f=a.ro,u=a.h);let p={};if(a.sobre!==void 0){let[_,m]=o[a.sobre];p.sobre=[_-l,m-h],p.R=f,p.alt=(i[a.sobre].t==="o"?i[a.sobre].c:i[a.sobre].h)*.95}a.y&&(p.y=a.y),xl(s,d,l,h,p)}),s}function Dy(n,t,e,i,s,r){let o=[],a=Math.round(s*16);for(let c=0;c<=a;c++){let l=c/a*s*2*Ut;o.push(new D(-e/2+c/a*e,t+i/2+t*Math.sin(l),t*Math.cos(l)))}return new L(new Hn(new Dn(o),a*2,i/2,6,!1),r)}function Mu(n,t,e,i,s,r){let o=new X,a=ke(n,[[e-.9,0],[e+.3,0],[e+.3,i],[e-.9,i]],r,40);o.add(a);for(let c=s*.5;c<i-s*.3;c+=s)o.add(Nr(n,e-.95,e-.85,c,c+s*.45,t("furo"),0,40));return o.add(Pe(e,i-.5,.5,t("furo"),40)),o.rotation.x=-Ut/2,o}function Hp(n,t,e,i=!1){let s=new X,r=[[.01,0],[34.5,0],[36.8,.8],[37.5,3],[37.5,112],[36.8,114.2],[34.5,115],[.01,115]];if(s.add(ke(n,r,e.inox,80)),s.add(Nr(n,37.3,37.6,7,7.6,t("aco_escuro"),0,80)),s.add(Nr(n,37.3,37.6,107.4,108,t("aco_escuro"),0,80)),s.add(ke(n,[[.01,.2],[23,.2],[23,-6],[21.5,-7.5],[.01,-7.5]],e.preto,64)),!i){s.add(Cn(n,34,-17,9.8,e.preto,1)),s.add(Pe(15,-21,4.2,e.preto,48));let a=[];for(let c=0;c<64;c++){let l=c/64*2*Ut,h=c%4<2?14:12.9;a.push([h*Math.cos(l),h*Math.sin(l)])}s.add(hs(n,a,-57,36.5,e.preto,.8)),s.add(Pe(7,-57.4,.6,t("furo"),32))}let o=new X;return o.add(Cn(n,16,0,6,t("latao"))),o.add(Vi(n,6.5,6,15,1.34,t("latao"),32)),o.add(Cn(n,14,15,7,t("latao"))),o.add(Hi(n,t,3,22.1)),o.position.set(0,115,24),s.add(o),s}function Wp(n,t,e){let i=new X,s=new X,r=t.novo("hid_latao_niq",{color:14077366,metalness:1,roughness:.3}),o=t.novo("hid_latao_escuro",{color:8020551,metalness:.9,roughness:.42});s.add(Vi(n,10.4,0,14,1.81,r,48)),s.add(Hi(n,t,7,.05)),s.children[s.children.length-1].rotation.x=Ut,s.add(Pe(9.5,13.5,3,r,40)),s.add(Cn(n,25,16,26,o,1.2)),s.add(Cn(n,22,42,11,e.pretoFosco,1)),s.add(Pe(8,53,3,e.pretoFosco,40)),s.rotation.z=-Ut/2,s.position.x=-28,i.add(s),i.add(Pe(5.5,11,6,o,32));let a=ti(n,23,18,64,e.azul,2.6,15.5);a.position.z=20,i.add(a),i.add(Pe(4.6,33.3,.4,e.zinco,32));let c=hs(n,vu(4,0),32,1.8,t("furo"),.05);i.add(c);let l=n.formaDePontos([...n.arco(0,0,6,-Ut/2,Ut/2,12),[-8,6],[-8,-6]]);l.holes.push(n.caminhoDePontos(n.circulo(0,0,2.5,20)));let h=new L(n.extrudir(l,2.5,{chanfro:.4}),o);return h.geometry.rotateX(-Ut/2),h.position.set(14,-13.5,14),h.rotation.y=-Ut/4,i.add(h),i}function Xp(n,t,e,i){let s=new X,r=72*i,o=30*i,a=25*i,c=128*i,l=48*i;s.add(hs(n,Xo(c,l,4*i),0,1.2,e.cartela,.3));let h=[],d=[[-52,-14,.2,1.4],[-40,15,2.1,1.7],[-26,-16,1,1.2],[-10,16,3.6,1.6],[6,-15,.6,1.8],[22,16,2.6,1.3],[38,-15,4.2,1.6],[52,13,1.4,1.5],[-56,6,5,1.2],[56,-4,3,1.2]];for(let[M,y,S,w]of d){let x=new je(7*i,.75*i,4,20,w*Ut);x.rotateZ(S),x.rotateX(-Ut/2),x.scale(1,.2/i,1),x.translate(M*i,1.25,y*i),h.push(x)}s.add(new L(n.juntar(h),e.branco));let f=new X;f.position.set(10*i,1.2,0),s.add(f),f.add(ti(n,r,o,a,e.alu,1.2));let u=ti(n,5*i,o+1,a+1,e.preto,.8,-.5);u.position.x=r/2+2.5*i,f.add(u);let p=ti(n,9*i,o-2,a-2,e.preto,1,1);p.position.x=-r/2-4.5*i,f.add(p);let _=new X;_.add(Pe(6*i,0,9*i,e.zinco,32)),_.add(ke(n,[[.01,9*i],[16*i,9*i],[17*i,11*i],[16.5*i,15*i],[12*i,19*i],[.01,20.5*i]],e.preto,64)),_.rotation.z=Ut/2,_.position.set(-r/2-9*i,o/2,0),f.add(_);let m=4.4*i;for(let M of[-.18,.18]){let y=new X;y.add(Mu(n,t,m,7,1,e.alu)),y.rotation.x=-Ut/2,y.position.set(M*r,o+.01,0),f.add(y)}for(let M of[-.34,.34]){let y=Hi(n,t,2.3*i,.05,.6);y.rotation.x=Ut/2,y.position.set(M*r,o*.5,a/2),f.add(y)}let g=new L(new ie(r*.42,o*.32,.3),e.branco);g.position.set(0,o*.62,a/2+.1),f.add(g);for(let M=0;M<3;M++){let y=new L(new ie(r*(.3-M*.06),.9*i,.32),e.cinzaTxt);y.position.set(-r*.04,o*(.71-M*.075),a/2+.2),f.add(y)}let v=new X;return v.add(Pe(3*i,0,4*i,t("latao"),24)),v.rotation.z=-Ut/2,v.position.set(r/2+5*i,o*.5,0),f.add(v),s}function Zo(n,t,e,i){let s=new X,r=Math.max(3.5,e*.085),o=Math.max(5,e*.13),a=[{t:"o",D:e+7,c:2.2,m:t.nbr},{t:"U",ri:e/2-r,ro:e/2,h:o,m:t.puAzul},{t:"U",ri:e/2-r,ro:e/2,h:o,m:t.puAzul},{t:"o",D:e+7,c:2.2,m:t.nbr},{t:"U",ri:i/2+4,ro:i/2+4+Math.max(4,i*.28),h:6.5,m:e<=32?t.nbr:t.puAzul},{t:"U",ri:i/2+4,ro:i/2+4+Math.max(4,i*.28),h:6.5,m:e<=32?t.nbr:t.puAzul},{t:"rasp",ri:i/2,ro:i/2+6,h:7,m:t.nbr},{t:"U",ri:i/2,ro:i/2+4.5,h:6,m:t.puAzul},{t:"o",D:i+6,c:2,m:t.nbr},{t:"o",D:i*.7+4,c:1.8,m:t.nbr}].map(w=>({...w,ro_:w.t==="o"?w.D/2:w.ro,ri_:w.t==="o"?w.D/2-w.c:w.ri,h_:w.t==="o"?w.c:w.h}));a.sort((w,x)=>x.ro_-w.ro_);let c=[];for(let w of a){let x=!1;for(let b of c){let R=b.itens[b.itens.length-1];if(w.ro_<R.ri_-1.2){b.itens.push({...w,y:0}),x=!0;break}if(Math.abs(w.ro_-R.ro_)<.5&&b.alt<2){b.itens.push({...w,y:R.y+R.h_*.98,dx:b.alt*.12*w.ro_}),b.alt++,x=!0;break}}x||c.push({itens:[{...w,y:0}],alt:0,R:w.ro_})}let l=c[0].R,h=w=>Math.max(...w.itens.map(x=>(x.y||0)+x.h_)),d=[{x:0,z:0}],f=0,u=(w,x,b,R)=>d.every((E,T)=>T===0||T>=R||Math.hypot(E.x-w,E.z-x)>=(c[T].R+b)*.95);c.forEach((w,x)=>{if(x===0)return;if(w.R<=l*.6){let E=l-w.R*.7;for(let T=0;T<=64;T++){let N=(T%2?1:-1)*Math.ceil(T/2)*5*Ut/180,F=E*Math.sin(N),P=-E*Math.cos(N);if(Math.abs(N)<=2.8&&u(F,P,w.R,x)){d.push({x:F,z:P,sobre:0});return}}}let b=0;d.forEach((E,T)=>{E.z-c[T].R<d[b].z-c[b].R&&(b=T)});let R=d[b];d.push({x:R.x*.5+(x%2?1:-1)*w.R*.12,z:R.z-c[b].R-w.R*.45,sobre:b})});let p=Math.min(...d.map((w,x)=>w.z-c[x].R)),_=Math.max(...d.map((w,x)=>w.z+c[x].R)),m=Math.max(...d.map((w,x)=>Math.abs(w.x)+c[x].R)),g=(p+_)/2;c.forEach((w,x)=>{let b=d[x],R=new X;w.itens.forEach((T,N)=>{let F=T.t==="o"?gl(T.D,T.c,T.m):qo(n,T.t,T.ri,T.ro,T.h,T.m);F.position.set(T.dx||0,1+(T.y||0),(T.dx||0)*.5),F.rotation.z=(N%3-1)*.012,F.rotation.x=((x+N)%2?1:-1)*.01,R.add(F)});let E=h(w);if(b.sobre===void 0)R.position.set(b.x,0,b.z-g),s.add(R),f=Math.max(f,E);else if(b.sobre===0&&w.R<=l*.6){let T=h(c[0])*.97;R.position.set(b.x,T,b.z-g),R.rotation.y=x*.7,s.add(R),f=Math.max(f,T+E)}else{let T=d[b.sobre],N=h(c[b.sobre])*.9;s.add(yu(R,b.x,b.z-g,T.x-b.x,T.z-b.z,w.R,N)),f=Math.max(f,N+E)}});let v=2*m+16,M=_-p+18,y=Vp(n,t,v,M+8,f+5);y.position.z=-4,s.add(y);let S=hs(n,Xo(v-10,M-2,3),.2,.4,Ny(t),.1);return S.position.z=-1,s.add(S),s}function Ny(n){return n.papel}var Uy={1079:{rotulo:'Mangueira 1/4" 2 tramas \xD7 3500 mm \xB7 rolo c/ terminais 90\xB0',fonte:"foto + descri\xE7\xE3o",criar(n,t){let e=Ye(n);return _l(t,n,e,{OD:16,L:3500,R:150,terminais:["cotovelo","cotovelo",!1,!1],fitas:4,letreiro:!0})}},1080:{rotulo:'Mangueira 1/4" 1 trama \xD7 3500 mm \xB7 rolo c/ terminais',fonte:"foto + descri\xE7\xE3o",criar(n,t){let e=Ye(n);return _l(t,n,e,{OD:13.4,L:3500,R:195,terminais:["macho","cotovelo",!0,!1],fitas:0,letreiro:!1})}},1081:{rotulo:"Cilindro hidr. simples a\xE7\xE3o \xD863 \xD7 curso 570 mm \xB7 olhal/garfo",fonte:"foto + descri\xE7\xE3o",criar(n,t){let e=Ye(n),i=new X,s=Math.acos(17/24),r=t.formaDePontos([[17,34],...t.arco(0,0,24,s,-Ut-s,40),[-17,34]]);r.holes.push(t.caminhoDePontos(t.circulo(0,0,12.6,40)));let o=new L(t.extrudir(r,30,{chanfro:1.2}),e.preto);o.geometry.translate(0,0,-15),i.add(o),i.add(ke(t,[[.01,26],[34,26],[36.5,28.5],[36.5,700],[37.5,701],[37.5,736],[35,738.5],[27,738.5],[27,747],[25,749],[.01,749]],e.preto,80)),i.add(new L(new je(36.6,1.6,8,64).rotateX(Ut/2).translate(0,46,0),e.preto)),i.add(new L(new je(36.6,1.6,8,64).rotateX(Ut/2).translate(0,699,0),e.preto));let a=new X;a.add(Pe(11,30,12,e.preto,40)),a.add(Vi(t,9,42,50,1.8,e.zinco,32)),a.add(Hi(t,n,5.5,50.1)),a.rotation.z=Ut/2,a.position.y=78,i.add(a),i.add(Pe(17.5,745,47,n("cromado"),64)),i.add(Pe(20,787,10,e.zinco,48)),i.add(ti(t,40,14,38,e.zinco,1,796));for(let l of[8,-19]){let h=t.formaDePontos([[-20,808],[20,808],[20,832],...t.arco(0,832,20,0,Ut,24).slice(1,-1),[-20,832]]);h.holes.push(t.caminhoDePontos(t.circulo(0,832,8.2,32)));let d=new L(t.extrudir(h,11,{chanfro:.8}),e.zinco);d.position.z=l,i.add(d)}i.rotation.z=-Ut/2;let c=new X;return c.add(i),c}},1088:{rotulo:"Comando DP/SA \xB7 reservat\xF3rio 2,5 L \xB7 bomba inox \u2248\xD875 + registro",fonte:"foto + descri\xE7\xE3o",criar(n,t){let e=Ye(n),i=new X;i.add(ti(t,262,7,172,e.preto,1)),i.add(ti(t,250,16,160,e.preto,1.5,-15.5));let s=30,r=ti(t,160,158,150,e.preto,3,7);r.position.x=s,i.add(r);let o=ti(t,168,7,158,e.preto,2.2,165);o.position.x=s,i.add(o);for(let[M,y]of[[-72,-70],[72,-70],[-72,70],[72,70]]){let S=Pe(4.5,172,2.5,e.zinco,6);S.position.set(s+M,0,y),i.add(S)}let a=new X;a.add(Cn(t,24,172,8,e.preto)),a.position.set(s+40,0,-30),i.add(a);let c=new X;c.add(Cn(t,17,0,7,e.zinco)),c.add(Pe(5,7,3,e.zinco,24)),c.rotation.x=Ut/2,c.position.set(s+25,55,75),i.add(c);let l=.95,h=s-80-37.5*l,d=30,f=Hp(t,n,e,!0);f.scale.setScalar(l),f.position.set(h,17+7.5*l,d),f.rotation.y=Ut*.5,i.add(f);let u=ti(t,76,10,76,e.preto,1.5,7);u.position.set(h,0,d),i.add(u);let p=17+7.5*l+137*l,_=[[h+24*l,p-2,d],[h+16,p+35,d-6],[h+5,p+75,d-25],[s-40,p+95,-60],[s+40,p+85,-80],[s+92,p+40,-78],[s+100,125,-62],[s+100,112,-55]].map(M=>new D(...M));i.add(new L(new Hn(new Dn(_,!1,"centripetal"),120,4.6,12,!1),e.nbr));let m=new X;m.add(Cn(t,14,0,8,e.zinco)),m.add(Pe(6,8,6,e.zinco,24)),m.position.set(s+100,98,-55),i.add(m);let g=Wp(t,n,e);g.scale.setScalar(.85),g.position.set(s+80+28*.85,70,30),i.add(g),i.rotation.y=.75;let v=new X;return v.add(i),v}},1089:{rotulo:"Bomba hidr\xE1ulica inox 10 \xB7 \u2248\xD875 \xD7 115 mm (+ ponta de eixo)",fonte:"foto + descri\xE7\xE3o",criar(n,t){let e={...Ye(n),inox:n.novo("hid_inox_escuro",{color:9409689,metalness:1,roughness:.2})},i=Hp(t,n,e);i.rotation.z=Ut/2,i.rotation.y=0;let s=new X;return s.add(i),s}},1090:{rotulo:"Kit \xEAmbolo montado \xB7 \u2248\xD860 \xD7 46 mm (PU vermelho/amarelo + O-rings)",fonte:"foto",criar(n,t){let e=Ye(n),i=new X;return i.add(ke(t,[[.01,0],[26,0],[29,1],[30,3.5],[30,6.5],[28.4,7],[28.4,11.5],[30,12],[30,17.5],[28.4,18],[28.4,22.5],[30,23],[30.4,27],[29.6,29.4],[27,30],[24.5,29.6],[24.5,28.5],[.01,28.5]],e.puVermelho,96)),i.add(new L(new je(28.9,2.35,14,96).rotateX(Ut/2).translate(0,9.25,0),e.nbr)),i.add(new L(new je(28.9,2.35,14,96).rotateX(Ut/2).translate(0,20.25,0),e.nbr)),i.add(ke(t,[[.01,28.4],[24.5,28.4],[24.5,29.3],[16,30.6],[.01,31]],e.puAmarelo,80)),i.add(ke(t,[[.01,30.8],[8.5,30.8],[9,32.2],[9,37],[7.5,38.4],[.01,38.4]],e.preto,48)),i.add(ke(t,[[.01,38.2],[5,38.2],[5,39.6],[3.2,40.8],[.01,40.8]],n("aco_usinado"),32)),i}},1091:{rotulo:'Registro do hidr\xE1ulico \xB7 1/2" \u2248 c/ alavanca azul',fonte:"foto",criar(n,t){let e=Ye(n),i=new X;return i.add(Wp(t,n,e)),i}},1092:{rotulo:"Man\xEDpulo do hidr\xE1ulico \xB7 \u2248\xD862 com fuso M10 \u2248",fonte:"foto",criar(n,t){let e=Ye(n),i=new X,s=[];for(let o=0;o<180;o++){let a=o/180*2*Ut,c=17.5+13.5*Math.pow((1+Math.cos(3*a))/2,1.35);s.push([c*Math.cos(a),c*Math.sin(a)])}i.add(hs(t,s,0,22,e.pretoFosco,3.5)),i.add(ke(t,[[.01,21],[14,21],[14,28],[12.5,30],[.01,30]],e.pretoFosco,48)),i.add(Pe(5,29.5,12,n("aco_usinado"),32)),i.add(Vi(t,5,41,58,1.5,n("aco_usinado"),40)),i.add(ke(t,[[.01,57.8],[4.2,57.8],[3.2,61],[.01,61]],n("aco_usinado"),32)),i.add(Pe(10,-.3,.4,e.preto,40)),i.rotation.z=-Ut/2,i.rotation.x=.35;let r=new X;return r.add(i),r}},1093:{rotulo:"Reparo do man\xEDpulo \xB7 haste \u2248M12 c/ flange 2 furos \u224884 mm",fonte:"foto",criar(n,t){let e=Ye(n),i=new X,s=t.formaDePontos([...t.arco(30,0,12,-Ut/2,Ut/2,16),...t.arco(0,0,18,Ut*.3,Ut*.7,8),...t.arco(-30,0,12,Ut/2,Ut*1.5,16),...t.arco(0,0,18,Ut*1.3,Ut*1.7,8)]);for(let o of[-30,30])s.holes.push(t.caminhoDePontos(t.circulo(o,0,4.6,24)));let r=new L(t.extrudir(s,5,{chanfro:.6}),n("aco_escuro"));return r.geometry.rotateX(-Ut/2),i.add(r),i.add(ke(t,[[.01,4.5],[17,4.5],[17,21],[15.5,22.5],[6.8,22.5],[.01,22.5]],n("aco_escuro"),64)),i.add(Pe(6.8,22.3,5,n("aco_escuro"),40)),i.add(Pe(6,27,22,n("aco_usinado"),40)),i.add(ke(t,[[5.9,27.2],[8.6,27.2],[9.2,28.2],[9.2,35.4],[8.6,36.4],[5.9,36.4]],e.nbr,48)),i.add(Vi(t,6,48.5,79,1.75,n("aco_usinado"),40)),i.add(ke(t,[[.01,78.8],[5,78.8],[4.2,83.5],[3,85],[.01,85]],n("aco_usinado"),32)),i}},1094:{rotulo:"Sede do registro \xB7 bloco alum\xEDnio \u224850 \xD7 46 \xD7 40 mm",fonte:"foto",criar(n,t){let e=Ye(n),i=new X,s=50,r=46,o=40,a=14,c=t.formaDePontos([[-s/2,0],[s/2,0],[s/2,r],[-s/2,r]]);c.holes.push(t.caminhoDePontos(t.circulo(-4,29,8.3,48)));let l=new L(t.extrudir(c,a,{chanfro:.8}),e.aluBruto);l.position.z=o/2-a,i.add(l);let h=ti(t,s,r,o-a+3,e.aluBruto,.8);h.position.z=-a/2+1.5,i.add(h);let d=Mu(t,n,8.3,a,1.81,e.aluBruto);d.position.set(-4,29,o/2),i.add(d);let f=Hi(t,n,2.8,.05,.6);f.rotation.z=Ut/2,f.position.set(-s/2,10,2),i.add(f);let u=Hi(t,n,3,.05,.6);u.rotation.x=Ut,u.position.set(-s/2+7,0,-o/2+9),i.add(u);let p=n.novo("hid_alu_risco",{color:10330532,metalness:.7,roughness:.6});for(let m=0;m<6;m++){let g=-o/2+4+m*6.2+m%2*1.1;for(let v of[r+.03,-.03]){let M=new L(new ie(s-3,.08,.35),p);M.position.set(0,v,g),i.add(M)}for(let v of[s/2+.03,-s/2-.03]){let M=new L(new ie(.08,r-3,.35),p);M.position.set(v,r/2,g),i.add(M)}}i.rotation.x=-Ut/2;let _=new X;return _.add(i),_}},1095:{rotulo:"Kit reparo bomba inox 10 \xB7 O-rings \u2248\xD877 + veda\xE7\xF5es",fonte:"foto",criar(n,t){let e=Ye(n);return Yo(t,e,.32,[{t:"o",p:[195,172],D:50,c:2.6,m:e.nbr},{t:"comp",p:[300,135],ri:4,ro:7,h:6,m:e.nbr},{t:"U",p:[360,142],ri:4.5,ro:8.5,h:6.5,m:e.nbr},{t:"o",p:[427,190],D:27,c:3,m:e.nbr},{t:"o",p:[362,228],D:10,c:2,m:e.nbr},{t:"U",p:[502,220],ri:4.5,ro:8.5,h:6.5,m:e.nbr},{t:"o",p:[172,378],D:77,c:5,m:e.nbr},{t:"o",p:[440,385],D:74,c:5,m:e.nbr}])}},1096:{rotulo:"Kit reparo comando completo \xB7 arruelas, molas, anilhas, O-rings, tubo",fonte:"foto",criar(n,t){let e=Ye(n),i=.35,s=(h,d)=>[(h-300)*i,(d-300)*i],r=new X;for(let h of[[100,240],[130,278],[172,275]]){let[d,f]=s(...h);xl(r,qo(t,"ret",4.5,7,1.5,e.cobre),d,f)}{let[h,d]=s(205,288),f=new X;f.add(Vi(t,3,0,9,.8,n("latao"),24)),f.rotation.z=Ut/2,f.position.set(h+4,3,d),f.rotation.y=.4,r.add(f)}{let[h,d]=s(80,300);xl(r,gl(19,4.2,e.nbr),h,d)}{let[h,d]=s(75,378);xl(r,qo(t,"comp",3,7,5,e.nbr),h,d)}[[150,325],[178,322],[205,326],[140,357],[166,362],[194,358],[128,392],[158,398],[190,396],[248,348],[275,342]].forEach((h,d)=>{let[f,u]=s(...h),p=Dy(e,2.6,9,.7,5,n("aco_usinado"));p.position.set(f,0,u),p.rotation.y=.5+d%3*.6,r.add(p)});for(let h of[[255,410],[310,410]]){let[d,f]=s(...h);r.add(ke(t,[[3.2,0],[5.2,0],[6.8,3],[6.8,5],[5.6,8.5],[3.2,8.5]],n("latao"),40).translateX(d).translateZ(f))}let[a,c]=s(420,292),l=_l(t,n,e,{OD:5.5,L:620,R:42,terminais:null,fitas:2,fitaMat:n.novo("hid_fita_branca",{color:15922421,metalness:0,roughness:.35,transparent:!0,opacity:.85})});return l.position.set(a,0,c),r.add(l),r}},1097:{rotulo:"Kit reparo pist\xE3o TR antigo \xB7 veda\xE7\xF5es U \u2248\xD860 + O-rings",fonte:"foto",criar(n,t){let e=Ye(n),i=e.nbrCinza;return Yo(t,e,.42,[{t:"U",p:[142,195],ri:23,ro:30,h:8,m:i},{t:"U",p:[232,210],ri:24.5,ro:31.5,h:8,m:i,sobre:0},{t:"U",p:[397,225],ri:21,ro:27,h:8,m:i},{t:"U",p:[120,352],ri:23,ro:30,h:8,m:i},{t:"o",p:[300,325],D:44,c:3,m:i},{t:"o",p:[255,430],D:44,c:3.5,m:i},{t:"o",p:[430,375],D:63,c:3,m:i},{t:"o",p:[475,383],D:63,c:3,m:i,sobre:6}])}},1098:{rotulo:"Kit reparo pist\xE3o TR novo \xB7 7 O-rings \u2248\xD819\u201374",fonte:"foto",criar(n,t){let e=Ye(n),i=e.nbr;return Yo(t,e,.33,[{t:"o",p:[255,195],D:40,c:4,m:i},{t:"o",p:[382,187],D:19,c:3,m:i},{t:"o",p:[135,360],D:57,c:4,m:i},{t:"o",p:[225,360],D:57,c:4,m:i,sobre:2},{t:"o",p:[440,352],D:74,c:4,m:i},{t:"o",p:[405,375],D:38,c:3.5,m:i},{t:"o",p:[470,372],D:38,c:3.5,m:i,sobre:5}])}},1099:{rotulo:"Kit reparo pist\xE3o Otimizza \xB7 guia azul, fita PTFE \u2248\xD879, O-rings",fonte:"foto",criar(n,t){let e=Ye(n);return Yo(t,e,.35,[{t:"ret",p:[172,165],ri:34.6,ro:36.8,h:8,m:e.azulGuia},{t:"ret",p:[435,172],ri:37.3,ro:39.5,h:12,m:e.ptfeCinza},{t:"o",p:[165,412],D:58,c:5,m:e.nbr},{t:"o",p:[390,435],D:79,c:3.5,m:e.nbr},{t:"o",p:[355,425],D:44,c:3.5,m:e.nbr},{t:"o",p:[350,425],D:23,c:3,m:e.nbr}])}},1100:{rotulo:"Cilindro ISO \xD832 \xD7 curso 770 mm dupla a\xE7\xE3o \xB7 tirantes, G1/8, M10\xD71,25",fonte:"foto + refer\xEAncia web (ISO 15552 \xD832: rosca M10\xD71,25, p\xF3rticos G1/8; cabe\xE7ote \u224845 mm)",criar(n,t){let e=Ye(n),i=new X,s=27,r=864,o=45,a=16.25,c=h=>{let d=hs(t,Xo(o,o,4),h,s,e.alu,1.5);i.add(d)};c(0),c(r-s),i.add(ke(t,[[.01,s-1],[18.5,s-1],[19,s],[19,r-s],[18.5,r-s+1],[.01,r-s+1]],e.alu,72));for(let[h,d]of[[a,a],[-a,a],[a,-a],[-a,-a]]){let f=Pe(3,-5,r+10,n("aco_usinado"),16);f.position.set(h,0,d),i.add(f);for(let u of[-5,r]){let p=Cn(t,10,u,5,e.zinco,.4);p.position.set(h,0,d),i.add(p)}}i.add(ke(t,[[.01,-4],[14,-4],[15,-3],[15,.2],[.01,.2]],e.alu,48)),i.add(ke(t,[[6.2,r-.2],[15,r-.2],[15,r+4],[13.5,r+5.5],[6.2,r+5.5]],e.alu,48)),i.add(Pe(6,r,26,n("cromado"),40)),i.add(Vi(t,5,r+26,r+48,1.25,n("cromado"),32)),i.add(Cn(t,17,r+28,6,e.zinco,.5));for(let h of[s*.55,r-s*.55]){let d=new X;d.add(Mu(t,n,4.4,8,.91,e.alu)),d.rotation.y=-Ut/2,d.position.set(-o/2-.01,h,0),i.add(d);let f=new X;f.add(Pe(2.6,0,1.6,n("latao"),16)),f.add(Hi(t,n,1.2,1.65,.4)),f.rotation.x=Ut/2,f.position.set(-8,h,o/2),i.add(f)}i.rotation.z=-Ut/2;let l=new X;return l.add(i),l}},1101:{rotulo:'V\xE1lvula 5/2 vias bot\xE3o trava 1/8" \xB7 \u224872 \xD7 25 \xD7 30 mm (na cartela)',fonte:"foto + descri\xE7\xE3o",criar(n,t){let e=Ye(n),i=Xp(t,n,e,1);return i.rotation.y=.15,i}},1102:{rotulo:'V\xE1lvula 5/2 vias bot\xE3o trava 1/4" \xB7 \u224892 \xD7 32 \xD7 38 mm (na cartela)',fonte:"foto + descri\xE7\xE3o",criar(n,t){let e=Ye(n),i=Xp(t,n,e,1.28);return i.rotation.y=Ut-.15,i}},1103:{rotulo:"Kit reparo cilindro ISO \xD832 \xB7 haste \u2248\xD812 (no saco)",fonte:"foto + descri\xE7\xE3o",criar(n,t){return Zo(t,Jo(n),32,12)}},1104:{rotulo:"Kit reparo cilindro ISO \xD850 \xB7 haste \u2248\xD820 (no saco)",fonte:"foto + descri\xE7\xE3o",criar(n,t){return Zo(t,Jo(n),50,20)}},1105:{rotulo:"Kit reparo cilindro ISO \xD863 \xB7 haste \u2248\xD820 (no saco)",fonte:"foto + descri\xE7\xE3o",criar(n,t){return Zo(t,Jo(n),63,20)}},1106:{rotulo:"Kit reparo cilindro ISO \xD880 \xB7 haste \u2248\xD825 (no saco)",fonte:"foto + descri\xE7\xE3o",criar(n,t){return Zo(t,Jo(n),80,25)}},1107:{rotulo:"Kit reparo cilindro ISO \xD8100 \xB7 haste \u2248\xD825 (no saco)",fonte:"foto + descri\xE7\xE3o",criar(n,t){return Zo(t,Jo(n),100,25)}},1243:{rotulo:"Kit reparo pist\xE3o (Imoto) \xB7 veda\xE7\xE3o \u2248\xD861 + 4 O-rings",fonte:"foto",criar(n,t){let e=Ye(n);return Yo(t,e,.3,[{t:"o",p:[150,202],D:38,c:4.5,m:e.nbr},{t:"o",p:[330,195],D:45,c:4.5,m:e.nbr},{t:"o",p:[465,292],D:50,c:5,m:e.nbr},{t:"o",p:[330,385],D:40.5,c:5,m:e.nbr},{t:"comp",p:[150,385],ri:13.5,ro:30.5,h:8,m:e.nbrCinza}])}}};function Jo(n){let t=Ye(n);return t.papel=n.novo("hid_papel",{color:13481103,metalness:0,roughness:.85}),t}var qp=Uy;var ei=Math.PI*2;function $o(n){return{usinado:n("aco_usinado"),aco:n("aco"),oxidado:n("oxidado"),escuro:n("aco_escuro"),furo:n("furo"),furoReal:n.novo("ieb_furo_real",{color:394759,metalness:0,roughness:.95}),forjado:n.novo("ieb_forjado",{color:4606028,metalness:.85,roughness:.42}),azulado:n.novo("ieb_azulado",{color:3818322,metalness:.9,roughness:.36,clearcoat:.2}),bruto:n.novo("ieb_bruto",{color:10261894,metalness:.92,roughness:.44}),cinza:n.novo("ieb_cinza",{color:6711919,metalness:.9,roughness:.4}),preto:n.novo("ieb_preto",{color:2829359,metalness:.7,roughness:.4,clearcoat:.3,clearcoatRoughness:.45}),face:n.novo("ieb_face",{color:10396844,metalness:.92,roughness:.33}),marrom:n.novo("ieb_marrom",{color:6049859,metalness:.82,roughness:.48}),azulBril:n.novo("ieb_azul_bril",{color:6121075,metalness:1,roughness:.22}),marromEsc:n.novo("ieb_marrom_esc",{color:4142124,metalness:.75,roughness:.5}),azulEsc:n.novo("ieb_azul_esc",{color:4871522,metalness:.75,roughness:.42})}}function Os(n,t,e,{c0:i=0,c1:s=0,ri:r=.01}={}){let o=[[r,n]];return i>0?o.push([e-i,n],[e,n+i]):o.push([e,n]),s>0?o.push([e,n+t-s],[e-s,n+t]):o.push([e,n+t]),o.push([r,n+t]),o}function jo(n,t,e,i=6){let s=[],r=[[n/2-e,t/2-e,0],[-n/2+e,t/2-e,1],[-n/2+e,-t/2+e,2],[n/2-e,-t/2+e,3]];for(let[o,a,c]of r)for(let l=0;l<=i;l++){let h=(c+l/i)*(Math.PI/2);s.push([o+e*Math.cos(h),a+e*Math.sin(h)])}return s}function Bs(n,t,e=12){let i=t/2,s=Math.max(0,n/2-i),r=[];for(let o=0;o<=e;o++){let a=-Math.PI/2+o/e*Math.PI;r.push([s+i*Math.cos(a),i*Math.sin(a)])}for(let o=0;o<=e;o++){let a=Math.PI/2+o/e*Math.PI;r.push([-s+i*Math.cos(a),i*Math.sin(a)])}return r}function fi(n,t=40){let e=[];for(let i=0;i<t;i++){let s=i/t*ei;e.push([n*Math.cos(s),n*Math.sin(s)])}return e}function Qo(n,t){let e=Math.cos(t),i=Math.sin(t);return n.map(([s,r])=>[s*e-r*i,s*i+r*e])}function Fy(n,t,e,i=.5,s=3){let r=[],o=ei/e,a=o*i/2,c=o*.06;for(let l=0;l<e;l++){let h=l*o;for(let u=0;u<=s;u++){let p=h-a+2*a*u/s;r.push([n*Math.cos(p),n*Math.sin(p)])}let d=h+a+c,f=h+o-a-c;for(let u=0;u<=s;u++){let p=d+(f-d)*u/s;r.push([t*Math.cos(p),t*Math.sin(p)])}}return r}function vl(n,t,e,i,s=0,r=5){let o=[],a=ei/e,c=Math.asin(Math.min(.95,i/2/n)),l=Math.asin(Math.min(.95,i/2/t));for(let h=0;h<e;h++){let d=s+h*a;o.push([n*Math.cos(d-c),n*Math.sin(d-c)]);for(let p=0;p<=r;p++){let _=d-l+2*l*p/r;o.push([t*Math.cos(_),t*Math.sin(_)])}o.push([n*Math.cos(d+c),n*Math.sin(d+c)]);let f=d+c,u=d+a-c;for(let p=1;p<r*2;p++){let _=f+(u-f)*p/(r*2);o.push([n*Math.cos(_),n*Math.sin(_)])}}return o}function Yp(n,t,e=0,i=40){let s=-Math.PI/2+Math.acos(Math.min(.999,t/n)),r=-Math.PI/2-Math.acos(Math.min(.999,t/n))+ei,o=[];for(let a=0;a<=i;a++){let c=s+(r-s)*a/i;o.push([n*Math.cos(c),n*Math.sin(c)])}return Qo(o,e)}function Oy(n,t,e,i=72){let s=Math.asin(t/2/n),r=[],o=-Math.PI/2+s,a=-Math.PI/2-s+ei;for(let l=0;l<=i;l++){let h=o+(a-o)*l/i;r.push([n*Math.cos(h),n*Math.sin(h)])}let c=-Math.sqrt(n*n-(t/2)**2);return r.push([-t/2,c],[-t/2,-n+e],[t/2,-n+e],[t/2,c]),r}var Zp=(n,t,e=[])=>{let i=n.formaDePontos(t);return e.forEach(s=>i.holes.push(n.caminhoDePontos(s))),i};function bi(n,t,e,i=0,{furos:s=[],chanfro:r=.6,curvas:o=12}={}){let a=n.extrudir(Zp(n,t,s),e,{chanfro:r,curvas:o});return a.rotateX(-Math.PI/2),a.translate(0,i,0),a}function Jp(n,t,e,{ang:i=0,passante:s=!0,eps:r=.12,anel:o=6}={}){let a=[],c=[],l=s?[1,-1]:[1];for(let d of l){let f=a.length/3;a.push(0,t,d*(n+r));let u=e.length;for(let S=1;S<=o;S++)for(let w=0;w<u;w++){let x=e[w][0]*S/o,b=e[w][1]*S/o,R=Math.min(Math.abs(b),n*.995)*Math.sign(b);a.push(R,t+x,d*(Math.sqrt(n*n-R*R)+r))}let p=(S,w)=>f+1+(S-1)*u+w%u;for(let S=0;S<u;S++)c.push(f,p(1,S),p(1,S+1));for(let S=1;S<o;S++)for(let w=0;w<u;w++)c.push(p(S,w),p(S+1,w),p(S+1,w+1),p(S,w),p(S+1,w+1),p(S,w+1));let _=c.length-(u+(o-1)*u*2)*3,m=S=>[a[3*S],a[3*S+1],a[3*S+2]],[g,v,M]=[m(c[_]),m(c[_+1]),m(c[_+2])];if(((v[0]-g[0])*(M[1]-g[1])-(v[1]-g[1])*(M[0]-g[0]))*d<0)for(let S=_;S<c.length;S+=3){let w=c[S+1];c[S+1]=c[S+2],c[S+2]=w}}let h=new xe;return h.setAttribute("position",new Xt(a,3)),h.setIndex(c),h.computeVertexNormals(),h.rotateY(i),h}function Kp(n,t,e,{seg:i=72,rotEst:s=0,angChav:r=0,furos:o=[],mFuro:a=null,mAro:c=null}={}){var f,u,p,_,m,g;let l=new X,h=[],d=0;for(let v of e){h.push(d);let M;if(v.quad){let[y,S]=v.quad;M=bi(t,jo(y,S,(f=v.rc)!=null?f:1.5),v.L,d,{chanfro:(u=v.ch)!=null?u:1.2}),v.rot&&M.rotateY(v.rot)}else if(v.est){let[y,S,w]=v.est;M=bi(t,Fy(y,S,w,(p=v.frac)!=null?p:.5),v.L,d,{chanfro:(_=v.ch)!=null?_:.5}),M.rotateY(s)}else if(v.chav){let[y,S]=v.chav;M=bi(t,Oy(v.r,y,S),v.L,d,{chanfro:.01}),M.rotateY((m=v.angChav)!=null?m:r);let w=new ie(y-.1,v.L-.1,.3);w.translate(0,d+v.L/2,v.r-S+.16),w.rotateY((g=v.angChav)!=null?g:r),l.add(new L(w,v.mFundo||n("aco_escuro")))}else if(v.rosca)M=t.revolveLoop(bu(d,v.L,v.r,v.rosca[0],v.rosca[1]),{seg:i});else{let y=o.filter(S=>!S.usado&&S.y>d&&S.y<d+v.L&&Math.abs(S.R-v.r)<.6);if(y.length){y.forEach(S=>{S.usado=!0}),l.add(ky(t,v.r,d,v.L,y,{corpo:v.m,furo:a||n("furo"),aro:By(y,c,v.m)},{c0:v.c0||0,c1:v.c1||0,seg:Math.max(i,96)})),d+=v.L;continue}M=t.revolveLoop(Os(d,v.L,v.r,{c0:v.c0||0,c1:v.c1||0}),{seg:i})}l.add(new L(M,v.m)),d+=v.L}return{g:l,ys:h,L:d}}var By=(n,t,e)=>n.some(i=>i.aroBrilho)&&t?t:e;function bu(n,t,e,i,s){let r=[[.01,n],[e,n]],o=Math.floor(t/i);for(let a=0;a<o;a++)r.push([e-s,n+a*i+i/2],[e,n+(a+1)*i]);return r.push([e,n+t],[.01,n+t]),r}function $p(n,t,e,i,{forro:s=null,curvas:r=96,furos:o=[],mFuro:a=null,mAro:c=null}={}){var p;let l=new X,h=0;for(let _ of e){let m=o.filter(v=>v.y>h&&v.y<h+_.L);if(m.length){l.add(Vy(n,t,_,h,m,i,{mFuro:a,mAro:c,curvas:r})),h+=_.L;continue}let g=bi(t,fi(_.r,r),_.L,h,{furos:[_.furo?_.furo(0):i(.4)],chanfro:(p=_.ch)!=null?p:.8,curvas:24});l.add(new L(g,_.m)),_.furo&&_.mFuro&&l.add(new L(bi(t,_.furo(.05),_.L-.3,h+.15,{furos:[_.furo(-.35)],chanfro:.01}),_.mFuro)),h+=_.L}let d=h,f=e.filter(_=>!_.furo).reduce((_,m)=>_+m.L,0),u=bi(t,i(.46),f-(f<d?.25:.5),.25,{furos:[i(0)],chanfro:.01});return l.add(new L(u,s||n("furo"))),{g:l,H:d}}var Su=(n,t)=>Math.max(-.96*t,Math.min(.96*t,n));function zy(n){let t=0;for(let e=0;e<n.length;e++){let i=n[e],s=n[(e+1)%n.length];t+=i[0]*s[1]-s[0]*i[1]}return t/2}function jp(n,t){if(!t)return n;let e=Math.max(...n.map(s=>Math.abs(s[0]))),i=Math.max(...n.map(s=>Math.abs(s[1])));return n.map(([s,r])=>[s*(1+t/e),r*(1+t/i)])}var Ko=(n,t,e)=>[n*Math.cos(e)+t*Math.sin(e),-n*Math.sin(e)+t*Math.cos(e)];function Qp(n,t,e,i,{seg:s=96}={}){let r=[];for(let b of i){let R=jp(b.cont,b.ch||0).map(([E,T])=>[E,Su(T,n)]);r.push({f:b,pts:R.map(([E,T])=>[b.ang+Math.asin(T/n),b.y+E])}),b.passante&&r.push({f:b,pts:R.map(([E,T])=>[b.ang+Math.PI-Math.asin(T/n),b.y+E])})}let o=[...Array(72).keys()].map(b=>b*ei/72),a=(b,R)=>{let E=Math.abs(b-R)%ei;return Math.min(E,ei-E)},c=0,l=-1;for(let b of o){let R=Math.min(...r.flatMap(E=>E.pts.map(T=>a(T[0],b))));R>l&&(l=R,c=b)}let h=b=>{let R=(b-c)%ei;return R<0&&(R+=ei),c+R},d=b=>b*n,f=ei/s,u=b=>d(c+f*b),p=r.map(b=>{let R=b.pts.map(E=>h(E[0])-c);return[Math.max(0,Math.floor(Math.min(...R)/f)-1),Math.min(s,Math.ceil(Math.max(...R)/f)+1),[b]]}).sort((b,R)=>b[0]-R[0]),_=[];for(let b of p){let R=_[_.length-1];R&&b[0]<=R[1]?(R[1]=Math.max(R[1],b[1]),R[2].push(...b[2])):_.push(b)}let m=[],g=[],v=new Set;_.forEach(([b,R])=>{for(let E=b;E<R;E++)v.add(E)});for(let b=0;b<s;b++){if(v.has(b))continue;let R=m.length;m.push([u(b),t],[u(b+1),t],[u(b+1),t+e],[u(b),t+e]),g.push([R,R+1,R+2],[R,R+2,R+3])}let M=ei*n/s;for(let[b,R,E]of _){let T=[];for(let U=b;U<=R;U++)T.push(new lt(u(U),t));for(let U=R;U>=b;U--)T.push(new lt(u(U),t+e));let N=E.map(U=>U.pts.map(([B,Y])=>new lt(d(h(B)),Math.max(t+.05,Math.min(t+e-.05,Y))))),F=m.length,P=[...T,...N.flat()].map(U=>[U.x,U.y]),O=Mn.triangulateShape(T,N).map(U=>U.slice());for(let U=0;U<10;U++){let B=new Map,Y=(k,Q)=>{if(Math.abs(P[k][0]-P[Q][0])<=M*1.01)return-1;let ct=k<Q?k+","+Q:Q+","+k;return B.has(ct)||(P.push([(P[k][0]+P[Q][0])/2,(P[k][1]+P[Q][1])/2]),B.set(ct,P.length-1)),B.get(ct)},z=[],W=!1;for(let[k,Q,ct]of O){let q=[Y(k,Q),Y(Q,ct),Y(ct,k)],$=q.filter(nt=>nt>=0).length;if(!$){z.push([k,Q,ct]);continue}W=!0;let ot=[k,Q,ct];if($===3){z.push([k,q[0],q[2]],[q[0],Q,q[1]],[q[2],q[1],ct],[q[0],q[1],q[2]]);continue}let dt=$===1?q.findIndex(nt=>nt>=0):q.findIndex(nt=>nt<0),at=ot[dt],St=ot[(dt+1)%3],Wt=ot[(dt+2)%3],Ct=q[dt],Rt=q[(dt+1)%3],Vt=q[(dt+2)%3];$===1?z.push([at,Ct,Wt],[Ct,St,Wt]):z.push([at,St,Rt],[at,Rt,Vt],[Vt,Rt,Wt])}if(O=z,!W)break}m.push(...P),O.forEach(([U,B,Y])=>g.push([U+F,B+F,Y+F]))}let y=[],S=[],w=[];for(let[b,R]of m){let E=b/n;y.push(n*Math.sin(E),R,n*Math.cos(E)),S.push(Math.sin(E),0,Math.cos(E))}for(let[b,R,E]of g)(m[R][0]-m[b][0])*(m[E][1]-m[b][1])-(m[R][1]-m[b][1])*(m[E][0]-m[b][0])>=0?w.push(b,R,E):w.push(b,E,R);let x=new xe;return x.setAttribute("position",new Xt(y,3)),x.setAttribute("normal",new Xt(S,3)),x.setIndex(w),x}function tm(n,t){let e=t.cont.map(([x,b])=>[x,Su(b,n)]),i=jp(t.cont,t.ch||0).map(([x,b])=>[x,Su(b,n)]),s=zy(e.map(([x,b])=>[b,x]))>0,r=e.length,o=t.ch||0,a=x=>Math.sqrt(n*n-x*x),c=x=>{var b;return t.passante?-(a(x)-o):t.zFundo?t.zFundo(x):a(x)-((b=t.prof)!=null?b:n)},l=(x,b,R)=>{let[E,T]=Ko(x,R,t.ang);return[E,t.y+b,T]},h=[],d=[],f=[];for(let x=0;x<r;x++){let[b,R]=e[x],E=e[(x-1+r)%r],T=e[(x+1)%r],N=T[1]-E[1],P=T[0]-E[0],O=-N;s||(P=-P,O=-O);let U=Math.hypot(P,O)||1;P/=U,O/=U;let[B,Y]=Ko(-P,0,t.ang),z=l(R,b,a(R)-o),W=l(R,b,c(R));h.push(...z,...W),d.push(B,-O,Y,B,-O,Y)}for(let x=0;x<r;x++){let b=2*x,R=2*((x+1)%r);f.push(b,b+1,R+1,b,R+1,R)}let u=x=>[h[3*x],h[3*x+1],h[3*x+2]],[p,_,m]=[u(f[0]),u(f[1]),u(f[2])],g=[_[0]-p[0],_[1]-p[1],_[2]-p[2]],v=[m[0]-p[0],m[1]-p[1],m[2]-p[2]],M=[g[1]*v[2]-g[2]*v[1],g[2]*v[0]-g[0]*v[2],g[0]*v[1]-g[1]*v[0]];if(M[0]*d[0]+M[1]*d[1]+M[2]*d[2]<0)for(let x=0;x<f.length;x+=3){let b=f[x+1];f[x+1]=f[x+2],f[x+2]=b}let y=new xe;y.setAttribute("position",new Xt(h,3)),y.setAttribute("normal",new Xt(d,3)),y.setIndex(f);let S=null;if(o>0){let x=[],b=R=>{for(let E=0;E<r;E++){let T=(E+1)%r,N=l(i[E][1],i[E][0],R*a(i[E][1])),F=l(i[T][1],i[T][0],R*a(i[T][1])),P=l(e[E][1],e[E][0],R*(a(e[E][1])-o)),O=l(e[T][1],e[T][0],R*(a(e[T][1])-o)),U=[N,F,O,N,O,P],B=[U[1][0]-U[0][0],U[1][1]-U[0][1],U[1][2]-U[0][2]],Y=[U[2][0]-U[0][0],U[2][1]-U[0][1],U[2][2]-U[0][2]],z=[B[1]*Y[2]-B[2]*Y[1],B[2]*Y[0]-B[0]*Y[2],B[0]*Y[1]-B[1]*Y[0]],[W,k]=Ko(0,R,t.ang);z[0]*W+z[2]*k<0&&([U[1],U[2]]=[U[2],U[1]],[U[4],U[5]]=[U[5],U[4]]),U.forEach(Q=>x.push(...Q))}};b(1),t.passante&&b(-1),S=new xe,S.setAttribute("position",new Xt(x,3)),S.computeVertexNormals()}let w=null;if(!t.passante&&!t.zFundo){let x=e.map(([T,N])=>new lt(N,T)),b=Mn.triangulateShape(x,[]),R=c(0),E=[];for(let T of b){let[N,F,P]=T.map(W=>l(x[W].x,x[W].y,R)),O=[F[0]-N[0],F[1]-N[1],F[2]-N[2]],U=[P[0]-N[0],P[1]-N[1],P[2]-N[2]],B=[O[1]*U[2]-O[2]*U[1],O[2]*U[0]-O[0]*U[2],O[0]*U[1]-O[1]*U[0]],[Y,z]=Ko(0,1,t.ang);B[0]*Y+B[2]*z<0&&([F,P]=[P,F]),E.push(...N,...F,...P)}w=new xe,w.setAttribute("position",new Xt(E,3)),w.computeVertexNormals()}return{parede:y,chanfro:S,fundo:w}}function Gy(n,t){let e=n.map(([i,s])=>Ko(i,-s,-t));return i=>{let s=-1/0;for(let r=0;r<e.length;r++){let[o,a]=e[r],[c,l]=e[(r+1)%e.length];if((o-i)*(c-i)>0||o===c)continue;let h=(i-o)/(c-o),d=a+h*(l-a);d>s&&(s=d)}return s===-1/0?0:s-.05}}function ky(n,t,e,i,s,r,{c0:o=0,c1:a=0,seg:c=96,tampas:l=!0}={}){let h=new X;h.add(new L(Qp(t,e+o,i-o-a,s,{seg:c}),r.corpo));let d=(f,u,p,_)=>n.revolveLoop([[.01,f],[p,f],[_,u],[.01,u]],{seg:c});o>0?h.add(new L(d(e,e+o,t-o,t),r.corpo)):l&&h.add(new L(d(e,e+.02,t,t),r.corpo)),a>0?h.add(new L(d(e+i-a,e+i,t,t-a),r.corpo)):l&&h.add(new L(d(e+i-.02,e+i,t,t),r.corpo));for(let f of s){let{parede:u,chanfro:p,fundo:_}=tm(t,f);h.add(new L(u,r.furo)),p&&h.add(new L(p,r.aro||r.corpo)),_&&h.add(new L(_,r.furo))}return h}function Vy(n,t,e,i,s,r,{mFuro:o=null,mAro:a=null,curvas:c=96}={}){var m;let l=new X,h=e.r,d=(m=e.ch)!=null?m:.8,f=e.L,u=s.map(g=>({...g,zFundo:Gy(r(.46),g.ang),passante:!1}));l.add(new L(Qp(h,i+d,f-2*d,u,{seg:c}),e.m));let p=(g,v,M,y,S)=>t.revolveLoop([[S,g],[M,g],[y,v],[S,v]],{seg:c});l.add(new L(p(i,i+d,h-d,h,h-d-.01),e.m)),l.add(new L(p(i+f-d,i+f,h,h-d,h-d-.01),e.m));let _=(g,v)=>{let M=S=>v?S:S.map(([w,x])=>[w,-x]),y=new Ui(Zp(t,M(fi(h-d,c)),[M(r(.4))]),24);return y.rotateX(v?-Math.PI/2:Math.PI/2),y.translate(0,g,0),y};l.add(new L(_(i,!1),e.m),new L(_(i+f,!0),e.m));for(let g of u){let{parede:v,chanfro:M}=tm(h,g);l.add(new L(v,o||n("furo"))),M&&l.add(new L(M,a||e.m))}return l}var ds=-.7,em=1.25,Hy=n=>n.obl?Bs(n.obl[0],n.obl[1],14):fi(n.d/2,40),nm=(n,t=!0)=>{var e,i,s;return{y:n.y,R:n.R,cont:Hy(n),ang:(e=n.ang)!=null?e:ds,passante:(i=n.passante)!=null?i:t,ch:(s=n.aro)!=null?s:.6,aroBrilho:!!n.brilho}};function Wy(n,t,e){for(let i of e)n.add(new L(Jp(i.R,i.y,i.cont,{ang:i.ang,passante:i.passante}),t))}function im(n,t=em){n.rotation.z=-Math.PI/2;let e=new X;return e.add(n),e.rotation.y=t,e}var sm=n=>{let t=[],e=0;for(let i of n)t.push(e),e+=i.L;return{ys:t,L:e}};function Bn(n,t,e,i={}){return{rotulo:n,fonte:"foto (medidas estimadas por propor\xE7\xE3o)",criar(s,r){let o=$o(s),a=t(o),{ys:c,L:l}=sm(a),h=e?e(c,l).map(f=>nm(f)):[],{g:d}=Kp(s,r,a,{...i,furos:h,mFuro:o.furoReal,mAro:o.usinado});return Wy(d,o.furo,h.filter(f=>!f.usado)),i.extra&&i.extra(d,o,r,c,l),i.vertical?d:im(d,i.rotY)}}}function Pn(n,t,e,i={}){return{rotulo:n,fonte:i.fonte||"foto (medidas estimadas por propor\xE7\xE3o)",criar(s,r){var f,u;let o=$o(s),a=t(o),{L:c}=sm(a),l=i.furos?i.furos(c).map(p=>nm(p,!1)):[],{g:h,H:d}=$p(s,r,a,e,{forro:i.forro?i.forro(o):null,furos:l,mFuro:o.furoReal,mAro:i.aroM?i.aroM(o):null});return i.extra&&i.extra(h,o,r,d,s),i.deitada?im(h,(f=i.rotY)!=null?f:em):(h.rotation.y=(u=i.rotY)!=null?u:.56,h)}}}var us=(n,t,e,i={})=>({L:t,quad:[n,n],rc:2,m:e,...i}),Bt=(n,t,e,i=0,s=0)=>({L:n,r:t,m:e,c0:i,c1:s}),rm={1174:Bn("Eixo longo cx. transm. C80-D \xB7 \u2248\xD840 \xD7 \u2248360 mm",n=>[{L:104,quad:[52,22],rc:2.5,m:n.forjado,ch:1.5,rot:ds},Bt(29,28,n.escuro,1.5,1.5),Bt(94,20,n.azulado),Bt(3,18,n.oxidado),Bt(108,20,n.azulado),Bt(3,18,n.oxidado),Bt(19,20,n.usinado,0,2)],n=>[{y:n[2]+61,R:20,obl:[28,14]}]),1175:Bn("Eixo curto cx. transm. C45-D \xB7 \u2248\xD838 \xD7 \u2248210 mm",n=>[us(38,60,n.forjado),Bt(4,16.5,n.oxidado),Bt(16,23.5,n.usinado,1.5,1.5),Bt(4,16.5,n.oxidado),Bt(126,19,n.usinado,0,2)],(n,t)=>[{y:t-28,R:19,obl:[32,11]}]),1176:Bn("Eixo longo cx. S/40 C399 \xB7 \u2248\xD836 \xD7 \u2248255 mm",n=>[us(34,45,n.forjado),Bt(22,21,n.usinado,1.2,1.2),Bt(4,16,n.oxidado),Bt(75,18,n.usinado),Bt(4,16,n.oxidado),Bt(85,18,n.azulado),Bt(3,16,n.oxidado),Bt(16,18,n.usinado,0,1.5)],n=>[{y:n[3]+40,R:18,obl:[26,10]}]),1177:Bn("Eixo curto cx. S/40 C400 \xB7 \u2248\xD842 \xD7 \u2248160 mm",n=>[{L:36,quad:[44,28],rc:2.5,m:n.forjado,ch:1.5,rot:ds},Bt(10,19,n.usinado),Bt(5,17,n.oxidado),Bt(110,21,n.usinado,0,2)],(n,t)=>[{y:t-26,R:21,obl:[32,13]}]),1178:Bn("Eixo m\xE9dio cx. pesada C255-A \xB7 \u2248\xD840 \xD7 \u2248210 mm",n=>[us(36,50,n.forjado),Bt(98,20,n.usinado),Bt(32,23,n.azulado,1.2,1.2),Bt(30,19.5,n.usinado,0,1.5)],n=>[{y:n[2]+16,R:23,obl:[24,15]}]),1179:Bn("Eixo cx. refor\xE7ada C406 \xB7 \u2248\xD850 \xD7 \u2248205 mm",n=>[us(48,55,n.marrom),Bt(85,25,n.usinado),Bt(30,26.5,n.azulado,1,1),Bt(35,24,n.usinado,0,1.5)],n=>[{y:n[2]+15,R:26.5,d:15}]),1180:Bn("Eixo liso C405 \xB7 \u2248\xD842 \xD7 \u2248200 mm",n=>[Bt(60,17,n.oxidado,1.5,0),Bt(55,19,n.usinado),Bt(55,21,n.usinado,.8,0),Bt(30,19.5,n.usinado,0,1.5)],()=>[{y:15,R:17,d:8}]),1181:Bn("Ponteira intermedi\xE1ria S/Ouro C177-A \xB7 \u2248\xD855 \xD7 \u2248220 mm",n=>[us(30,38,n.forjado),{L:42,r:15.5,rosca:[2.5,1.1],m:n.oxidado},Bt(55,14,n.usinado),Bt(85,27,n.marromEsc,2,2)]),1182:Bn("Ponteira intermedi\xE1ria S/40 C423 \xB7 \u2248\xD860 \xD7 \u2248220 mm",n=>[us(34,45,n.forjado),Bt(40,17,n.oxidado),Bt(50,15.5,n.usinado),Bt(85,30,n.preto,2,2)]),1183:Bn("Eixo engate card\xE3 C255-C \xB7 \u2248\xD840 \xD7 \u2248245 mm",n=>[Bt(190,20,n.usinado,1.5,0),Bt(2.5,18.5,n.oxidado),Bt(12,23,n.usinado,.8,.8),Bt(2.5,18.5,n.oxidado),Bt(32,20,n.usinado),Bt(6,18,n.usinado,0,1)],n=>[{y:18,R:20,d:12},{y:n[4]+14,R:20,d:12}],{extra(n,t,e){n.add(new L(e.revolveLoop(Os(-.15,.3,10),{seg:48}),t.furo))}}),1184:Bn("Eixo de liga\xE7\xE3o C441 \xB7 \u2248\xD832 \xD7 \u2248330 mm",n=>[us(34,45,n.escuro),Bt(30,16,n.usinado),Bt(3,14.5,n.oxidado),Bt(55,16,n.azulado),Bt(22,16.2,n.aco,.5,.5),Bt(93,16,n.azulado),Bt(3,14.5,n.oxidado),Bt(35,16,n.usinado),us(34,45,n.escuro)]),1185:{rotulo:"Ponteira C293 \xB7 \u2248\xD862 \xD7 \u2248135 mm",fonte:"foto (medidas estimadas por propor\xE7\xE3o)",criar(n,t){let e=$o(n),i=new X;return i.add(new L(t.revolveLoop(Os(0,82,31,{c0:1.5,c1:1.2}),{seg:96}),e.usinado)),i.add(new L(t.revolveLoop(bu(81.9,18,26.5,2,1.1),{seg:96}),e.usinado)),i.add(new L(t.revolveLoop([[.01,99.8],[26,99.8],[23.5,102],[22.5,102],[22.5,133.5],[21,135],[.01,135]],{seg:96}),e.usinado)),i}},1186:{rotulo:"Ponteira C419 \xB7 \u2248\xD880 \xD7 \u2248107 mm",fonte:"foto (medidas estimadas por propor\xE7\xE3o)",criar(n,t){let e=$o(n),i=new X;return i.add(new L(t.revolveLoop(Os(0,55,40,{c0:2,c1:1.5}),{seg:96}),e.marrom)),i.add(new L(t.revolveLoop(Os(54.9,24,31,{c1:1}),{seg:96}),e.azulado)),i.add(new L(t.revolveLoop(Os(78.8,27.6,25,{c1:1.2}),{seg:96}),e.azulado)),i.add(new L(t.revolveLoop([[.01,106.4],[23.75,106.4],[23.4,106.5],[.01,106.5]],{seg:96}),e.usinado)),i}},1187:Bn("Eixo estriado curto C80-C \xB7 \u2248\xD840 \xD7 \u2248236 mm",n=>[Bt(40,19,n.azulado,1.5,0),Bt(4,16.5,n.oxidado),Bt(30,18,n.azulado),Bt(12,20.5,n.usinado,1,1),{L:150,est:[17.5,15.9,24],m:n.azulado,ch:1}],n=>[{y:n[4]+70,R:17.5,obl:[26,9]}]),1188:Bn("Eixo estriado C438 \xB7 \u2248\xD834 \xD7 \u2248363 mm",n=>[{L:230,est:[15,13.6,22],m:n.usinado,ch:1},Bt(80,15,n.azulado),Bt(3,13,n.oxidado),Bt(50,17,n.azulado,.8,1.5)],()=>[{y:195,R:15,d:9}]),1189:Bn("Eixo do pinh\xE3o C344-6 \xB7 \u2248\xD838 \xD7 \u2248370 mm",n=>[Bt(12,19,n.cinza,2,0),Bt(4,17.3,n.oxidado),Bt(74,19,n.cinza),{L:128,r:19,chav:[10,5],m:n.cinza,mFundo:n.furo},Bt(52,19,n.cinza,0,1),Bt(48,13.5,n.usinado,.8,0),Bt(3,12,n.oxidado),Bt(19,10.5,n.usinado,0,1.2)],null,{angChav:ds}),1030:Pn('Bucha estriada \xD835 (6 estrias 1 3/8") \xB7 \u2248\xD852 \xD7 \u224857 mm',n=>[{L:41.5,r:26,m:n.bruto,ch:1},{L:2.5,r:24.9,m:n.escuro,ch:.5,furo:(t=0)=>fi(19.5+t,96),mFuro:n.escuro},{L:13,r:26,m:n.aco,ch:1.2,furo:(t=0)=>fi(19.5+t,96),mFuro:n.escuro}],n=>vl(14.6+n,17.45+n,6,8.7+2*n,Math.PI/2),{fonte:'foto + padr\xE3o TDP 1 3/8" 6 estrias'}),1031:Pn("Bucha estriada \xD830 (6 estrias) \xB7 \u2248\xD855 \xD7 \u224852 mm",n=>[{L:50.5,r:27.5,m:n.bruto,ch:.6},{L:1.5,r:27.5,m:n.aco,ch:.9}],n=>vl(12.5+n,15+n,6,7+2*n,.3)),1032:Pn("Bucha quadrada 28 mm \xB7 \u2248\xD850 \xD7 \u224855 mm",n=>[{L:48,r:25,m:n.bruto,ch:1},{L:6,r:25.7,m:n.aco,ch:1.4}],n=>Qo(jo(28+2*n,28+2*n,3+n),.15)),1033:Pn("Bucha intermedi\xE1ria de roscas (furo quadrado) \xB7 \u2248\xD866 \xD7 \u224873 mm",n=>[{L:45,r:33,m:n.bruto,ch:1},{L:6,r:33.6,m:n.cinza,ch:1.6},{L:22,r:27,m:n.cinza,ch:1.4,furo:(t=0)=>fi(21.3+t,96),mFuro:n.escuro}],n=>Qo(jo(30+2*n,30+2*n,3+n),Math.PI/4),{extra(n,t,e,i,s){let r=o=>Qo(jo(30+2*o,30+2*o,3+o),Math.PI/4);n.add(new L(bi(e,fi(20.93,96),10,51,{furos:[r(.4)],chanfro:.01,curvas:24}),t.cinza)),n.add(new L(bi(e,r(.46),10,51,{furos:[r(0)],chanfro:.01}),t.furo)),n.add(new L(bi(e,r(.45),.2,30,{chanfro:.01}),t.furoReal))}}),1034:Pn('Bucha estriada "Romeu e Julieta" \xB7 \u2248\xD860 \xD7 \u224885 mm',n=>[{L:83.5,r:30,m:n.bruto,ch:.8},{L:1.5,r:30,m:n.aco,ch:1}],n=>vl(10.5+n,12.5+n,6,5.5+2*n,.2),{furos:()=>[{y:9,R:30,d:6,ang:-.5,aro:.7}]}),1035:Pn("Bucha do pinh\xE3o \xB7 \u2248\xD845 \xD7 \xD830 \xD7 \u224890 mm",n=>[{L:90,r:22.5,m:n.aco,ch:1.2}],n=>fi(15+n,64),{forro:n=>n.cinza,furos:()=>[{y:36,R:22.5,d:13,ang:-.1,aro:.9}]}),1070:Pn("Bucha eixo entrada redutor \xB7 \u2248\xD850 \xD7 \u2248187 mm",n=>[{L:175,r:25,m:n.azulEsc,ch:1},{L:12,r:23,m:n.azulEsc,ch:.8}],n=>{let t=15+n,e=8+2*n,i=3.3,s=Math.asin(e/2/t),r=[];for(let a=0;a<=64;a++){let c=Math.PI/2+s+(2*Math.PI-2*s)*a/64;r.push([t*Math.cos(c),t*Math.sin(c)])}let o=Math.sqrt(t*t-(e/2)**2);return r.push([e/2,o],[e/2,t+i],[-e/2,t+i],[-e/2,o]),r},{deitada:!0,furos:()=>[{y:26,R:25,d:10,ang:ds,aro:1.2},{y:60,R:25,d:10,ang:ds,aro:1.2}]}),1192:Pn("Bucha intermedi\xE1ria S/Ouro C343 \xB7 \u2248\xD860 \xD7 \u224881 mm",n=>[{L:79.5,r:30,m:n.preto,ch:.6},{L:1.5,r:30,m:n.face,ch:.9}],n=>Bs(42+2*n,24+2*n),{furos:()=>[{y:28,R:30,d:10,ang:.1,aro:.8}]}),1193:Pn("Bucha intermedi\xE1ria S/40 C343-A \xB7 \u2248\xD864 \xD7 \u224867 mm",n=>[{L:65.5,r:32,m:n.preto,ch:.6},{L:1.5,r:32,m:n.face,ch:.9}],n=>Bs(40+2*n,22+2*n),{furos:()=>[{y:27,R:32,d:10,ang:.1,aro:.8}]}),1194:Pn("Bucha intermedi\xE1ria de roscas S/40 C424 \xB7 \u2248\xD860 \xD7 \u224880 mm",n=>[{L:78.5,r:30,m:n.preto,ch:.6},{L:1.5,r:30,m:n.face,ch:.9}],n=>Bs(36+2*n,22+2*n)),1195:Pn("Bucha intermedi\xE1ria de roscas S/Ouro C211-A \xB7 \u2248\xD856 \xD7 \u224882 mm",n=>[{L:80.5,r:28,m:n.preto,ch:.6},{L:1.5,r:28,m:n.face,ch:.9}],n=>Bs(38+2*n,24+2*n)),1196:Pn("Bucha de liga\xE7\xE3o C381 \xB7 \u2248\xD854 \xD7 \u224890 mm",n=>[{L:88.5,r:27,m:n.preto,ch:.6},{L:1.5,r:27,m:n.azulEsc,ch:.9}],n=>Yp(13+n,7+n,-.5),{furos:()=>[{y:62,R:27,d:7,ang:-.75,aro:.7},{y:20,R:27,d:7,ang:.8,aro:.7}]}),1197:Pn("Bucha tubo vertical C213-B \xB7 \u2248\xD862 \xD7 \u224873 mm",n=>[{L:59,r:31,m:n.preto,ch:.8},{L:12.5,r:28.5,m:n.preto,ch:.6},{L:1.5,r:28.5,m:n.azulEsc,ch:.9}],n=>Bs(36+2*n,22+2*n)),1225:Pn("Bucha do pinh\xE3o C344-19 \xB7 \u2248\xD858 \xD7 \u2248120 mm",n=>[{L:10,r:26,m:n.marrom,ch:1},{L:110,r:29,m:n.marrom,ch:1.2}],n=>fi(17+n,64),{deitada:!0,forro:n=>n.marromEsc,furos:()=>[{y:78,R:29,d:7,ang:ds,aro:.6}]}),1226:Pn("Bucha giro pinh\xE3o C-344-20-2 \xB7 \u2248\xD855 \xD7 \u224870 mm",n=>[{L:70,r:27.5,m:n.azulBril,ch:1}],n=>fi(21.5+n,72),{deitada:!0,forro:n=>n.aco,furos:()=>[{y:45,R:27.5,d:10,ang:ds,aro:1.2}]})};var zs=Math.PI*2,Fe=Math.PI/180;function Jt(n,t,e=null,i=null){let s=new L(n,t);return e&&s.position.set(e[0],e[1],e[2]),i&&s.rotation.set(i[0],i[1],i[2]),s}function fs(n,t,e,i=8){let s=[],r=[[n/2-e,t/2-e,0],[-n/2+e,t/2-e,90],[-n/2+e,-t/2+e,180],[n/2-e,-t/2+e,270]];for(let[o,a,c]of r)for(let l=0;l<=i;l++){let h=(c+90*l/i)*Fe;s.push([o+e*Math.cos(h),a+e*Math.sin(h)])}return s}function wu(n,t=64){let e=[];for(let[o,a,c]of n)for(let l=0;l<t;l++){let h=l/t*zs;e.push([o+c*Math.cos(h),a+c*Math.sin(h)])}e.sort((o,a)=>o[0]-a[0]||o[1]-a[1]);let i=(o,a,c)=>(a[0]-o[0])*(c[1]-o[1])-(a[1]-o[1])*(c[0]-o[0]),s=[],r=[];for(let o of e){for(;s.length>=2&&i(s[s.length-2],s[s.length-1],o)<=0;)s.pop();s.push(o)}for(let o=e.length-1;o>=0;o--){let a=e[o];for(;r.length>=2&&i(r[r.length-2],r[r.length-1],a)<=0;)r.pop();r.push(a)}return r.pop(),s.pop(),s.concat(r)}function pi(n,t,e,i,s=.6){let r=n.formaDePontos(t);for(let a of e)r.holes.push(n.caminhoDePontos(a));let o=n.extrudir(r,i,{chanfro:s,curvas:24});return o.rotateX(-Math.PI/2),o}function Xy(n,t,e){let i=s=>new D(n[3*s],n[3*s+1],n[3*s+2]);for(let s=0;s<e.length;s+=3){let r=i(e[s]),o=i(e[s+1]),a=i(e[s+2]),c=new D().subVectors(o,r).cross(new D().subVectors(a,r));if(c.lengthSq()<1e-10)continue;let l=e[s];if(c.dot(new D(t[3*l],t[3*l+1],t[3*l+2]))<0)for(let h=0;h<e.length;h+=3){let d=e[h+1];e[h+1]=e[h+2],e[h+2]=d}return}}function Eu(n,t,e,i,{nT:s=40,porPasso:r=10,chanfro:o=1}={}){let a=n-i,c=Math.max(2,Math.ceil(e/t*r)),l=[],h=[];for(let m=0;m<=c;m++){let g=e*m/c;for(let v=0;v<=s;v++){let M=v/s*zs,y=g/t-v/s,S=y-Math.floor(y),w=1-Math.abs(2*S-1),x=a+i*Math.min(1,Math.max(0,1.3*w-.12));x=Math.min(x,a+i*.15+o*Math.min(g,e-g)),l.push(x*Math.cos(M),g,-x*Math.sin(M))}}let d=s+1;for(let m=0;m<c;m++)for(let g=0;g<s;g++){let v=m*d+g,M=(m+1)*d+g;h.push(v,M,v+1,M,M+1,v+1)}let f=new xe;f.setAttribute("position",new Xt(l,3)),f.setIndex(h),f.computeVertexNormals();let u=f.attributes.normal.array,p=f.attributes.position.array,_=d*Math.floor(c/2)+3;if(u[3*_]*p[3*_]+u[3*_+2]*p[3*_+2]<0){for(let m=0;m<h.length;m+=3){let g=h[m+1];h[m+1]=h[m+2],h[m+2]=g}f.setIndex(h),f.computeVertexNormals()}return f}function Au(n,t,{n:e=56,sinal:i=1}={}){let s=n.map(u=>new D(...u)),r=[];for(let u=0;u<s.length-1;u++)r.push(new D().subVectors(s[u+1],s[u]).normalize());let o=new D;for(let u=0;u<r.length-1&&o.lengthSq()<1e-8;u++)o.crossVectors(r[u],r[u+1]);o.lengthSq()<1e-8&&(o=Math.abs(r[0].y)<.9?new D(0,1,0).cross(r[0]):new D(1,0,0).cross(r[0])),o.normalize();let a=s.map((u,p)=>{let _;p===0?_=r[0].clone():p===s.length-1?_=r[r.length-1].clone():_=r[p-1].clone().add(r[p]).normalize();let m=new D().crossVectors(o,_).normalize(),g=1;return p>0&&p<s.length-1&&(g=1/Math.max(.2,Math.cos(r[p-1].angleTo(r[p])/2))),{u:m,fat:g}}),c=[],l=[],h=[],d=0;for(let u=0;u<r.length;u++){let p=new D().crossVectors(o,r[u]).normalize();for(let _ of[u,u+1]){let{u:m,fat:g}=a[_];for(let v=0;v<=e;v++){let M=v/e*zs,y=Math.cos(M),S=Math.sin(M),w=s[_].clone().addScaledVector(m,t*g*y).addScaledVector(o,t*S);c.push(w.x,w.y,w.z);let x=p.clone().multiplyScalar(y).addScaledVector(o,S).multiplyScalar(i);l.push(x.x,x.y,x.z)}}for(let _=0;_<e;_++){let m=d+_,g=d+e+1+_;h.push(m,g,m+1,g,g+1,m+1)}d+=2*(e+1)}Xy(c,l,h);let f=new xe;return f.setAttribute("position",new Xt(c,3)),f.setAttribute("normal",new Xt(l,3)),f.setIndex(h),f}function In(n,t,e=24){return new kt(n,n,t,e)}function Ur(n,t=2.5,e=zs){return new je(n,t,8,48,e)}var Or=(n,t,e,i={})=>n.novo("mt_"+t,{color:e,metalness:.25,roughness:.5,clearcoat:.35,clearcoatRoughness:.45,...i}),Fr=n=>Or(n,"preto",1776928,{roughness:.42,metalness:.3}),qy=n=>n.novo("mt_fundido",{color:4474957,metalness:.5,roughness:.75}),Yy=n=>n.novo("mt_fundido_preto",{color:2237479,metalness:.4,roughness:.82}),cm=n=>n.novo("mt_interno",{color:1184533,metalness:.2,roughness:.85}),om=n=>n.novo("mt_aco_pol_esc",{color:5857383,metalness:.95,roughness:.3});function ta(n,t,{De:e,H:i,e:s=6,degrau:r=3,yDeg:o=.62,mat:a,matTopo:c,camisa:l=null}){let h=e/2,d=h-s,f=new X,u=i*o;return f.add(new L(n.revolveLoop([[d-r,0],[h,0],[h,i-3],[d,i-3],[d,u],[d-r,u]],{seg:80}),a)),f.add(new L(n.revolveLoop([[d,i-3],[h,i-3],[h,i-1.5],[h-1.5,i],[d+1,i],[d,i-1]],{seg:80}),c)),l&&f.add(new L(n.revolveLoop([[d-r-1.5,.3],[d-r+.01,.3],[d-r+.01,i-3.2],[d-r-1.5,i-3.2]],{seg:80}),l)),f}function yl(n,t,e,{r:i,L:s,x0:r,y:o,oco:a=!0,ang:c=0}){let l=new X,h=a?i*.72:.01,d=a?[[h,0],[i,0],[i,s-1],[i-1,s],[h,s]]:[[.01,0],[i,0],[i,s-1.5],[i-1.5,s],[.01,s]],f=new L(n.revolveLoop(d,{seg:48}),e);f.rotation.z=-Math.PI/2,f.position.set(r,0,0),l.add(f),a&&l.add(Jt(In(h,1,32),cm(t),[r+s-18,0,0],[0,0,Math.PI/2]));let u=new L(Ur(i+.5,2.6),e);return u.rotation.y=Math.PI/2,u.position.x=r+4.5,l.add(u),l.position.y=o,l.rotation.y=c,l}function Tu(n,t,e,i,s,r=1.6){return new L(n.revolveLoop([[i+r,0],[e-r,0],[e,r],[e,s-r],[e-r,s],[i+r,s],[i,s-r],[i,r]],{seg:80}),t)}function Gs(n,t,e,i,s,r=1){for(let[o,a]of e)t.add(Jt(In(i,r,20),n("furo"),[o,s,a]))}var wi=(n,t,e=0)=>Array.from({length:n},(i,s)=>[t*Math.cos(e+s*zs/n),t*Math.sin(e+s*zs/n)]);function Ml(n,t,e){let{r:i=150,Rc:s=190,h1:r=60,L2:o=60,nG:a=3,rf:c=i*1.13,Lf:l=70,aba:h=22,flR:d=30,nFl:f=12,matE:u,matLip:p}=e,_=cm(t),m=new X,g=[s,r],v=[[0,0,0]];for(let y=0;y<=a;y++){let S=Math.PI-y*Math.PI/2/a;v.push([g[0]+s*Math.cos(S),g[1]+s*Math.sin(S),0])}if(v.push([s+o,r+s,0]),m.add(new L(Au(v,i,{n:72}),u)),m.add(new L(Au(v,i-3,{n:72,sinal:-1}),_)),m.add(Jt(In(i-3.2,1,72),_,[0,2,0])),d>0){let y=new L(pi(n,n.circulo(0,0,i+d,96),[n.circulo(0,0,i-3,96),...wi(f,i+d*.55).map(([S,w])=>n.circulo(S,w,5.5,16))],8,.8),e.matFl||u);m.add(y),m.add(Jt(Ur(i+.5,2.5),u,[0,8,0],[Math.PI/2,0,0]))}let M=new X;return M.add(new L(n.revolvePath([[i,-1],[c,l]],{seg:96}),u)),M.add(new L(n.revolvePath([[c-3,l],[i-3,-1]],{seg:96}),_)),M.add(new L(n.revolveLoop([[c-3,l],[c+h,l],[c+h,l+6],[c-3,l+6]],{seg:96}),p)),M.add(new L(n.revolveLoop([[c,l-8],[c+h,l-.5],[c+h,l+.1],[c,l+.1]],{seg:96}),u)),M.rotation.z=-Math.PI/2,M.position.set(s+o,r+s,0),m.add(M),{g:m,topo:r+s+i,xBoca:s+o+l}}var lm={1062:{rotulo:"Mancal 72 \xB7 caixa p/ rolamento \xD872 \xB7 \u2248150 \xD7 150 mm",fonte:"foto + descri\xE7\xE3o (alojamento \xD872)",criar(n,t){let e=new X,i=qy(n),s=[[54,54],[-54,54],[-54,-54],[54,-54]];e.add(new L(pi(t,fs(150,150,18),[t.circulo(0,0,33,72),...s.map(([r,o])=>t.circulo(r,o,7,24))],9,1),i));for(let[r,o]of s){e.add(Jt(t.revolveLoop([[7,0],[16,0],[16,13],[15,14],[7,14]],{seg:40}),i,[r,0,o]));let a=Math.atan2(o,r);e.add(Jt(new ie(18,12,9),i,[Math.cos(a)*58,6,Math.sin(a)*58],[0,-a,0]))}return e.add(new L(t.revolveLoop([[33,0],[50,0],[50,8],[52,10],[52,30],[50.5,32],[36,32],[36,6],[33,6]],{seg:96}),i)),e.add(new L(t.revolveLoop([[36,32],[50.5,32],[50.5,33.5],[49,35],[37.5,35],[36,33.5]],{seg:96}),n("aco_usinado"))),Gs(n,e,wi(2,44,.5),2.2,35),e.add(Jt(In(3,8,16),n("furo"),[0,24,-52.5],[Math.PI/2,0,0])),e}},1071:{rotulo:'Eixo de fixa\xE7\xE3o do mancal \xB7 \xD85/8" UNC \xD7 \u2248100 mm',fonte:"foto + descri\xE7\xE3o",criar(n){let t=new X,e=100,i=7.94,s=2.309,r=1.45,o=n.novo("mt_aco_azulado_osc",{color:4082778,metalness:.85,roughness:.38});t.add(new L(Eu(i,s,e,r,{nT:40,porPasso:10,chanfro:1}),o));let a=i-r*.85;return t.add(Jt(In(a,.3,32),o,[0,.15,0])),t.add(Jt(In(a,.3,32),o,[0,e-.15,0])),t.rotation.z=-Math.PI/2,t}},1072:{rotulo:'Parafuso sext. \xD85/8" \xD7 2" UNC \xB7 cabe\xE7a c/ sextavado interno',fonte:'foto + descri\xE7\xE3o (cabe\xE7a 15/16")',criar(n,t){let e=new X,i=23.8,s=13,r=7.94,o=n("oxidado"),a=Array.from({length:6},(p,_)=>[i/Math.sqrt(3)*Math.cos(_*60*Fe),i/Math.sqrt(3)*Math.sin(_*60*Fe)]),c=Array.from({length:6},(p,_)=>[5.2*Math.cos(_*60*Fe),5.2*Math.sin(_*60*Fe)]);e.add(new L(pi(t,a,[c],s-1.2,1),o));let l=n.novo("mt_face_usinada",{color:10129794,metalness:.85,roughness:.35}),h=new L(pi(t,t.circulo(0,0,i/2+.6,64),[c],1.4,.7),l);h.position.y=-1.2,e.add(h),e.add(Jt(In(5,.4,6),n("furo"),[0,5,0]));let d=new L(Eu(r,2.309,50.8-3,1.45,{nT:40,porPasso:10,chanfro:1}),o);d.position.y=s+3,e.add(d),e.add(Jt(t.revolveLoop([[.01,0],[r-.4,0],[r-.4,3.2],[.01,3.2]],{seg:48}),o,[0,s-.2,0])),e.add(Jt(In(r-1.2,.3,32),o,[0,s+50.8-.15,0])),e.rotation.x=-Math.PI/2;let f=new X;f.add(e),f.rotation.x=-3.5*Fe;let u=new X;return u.add(f),u.rotation.y=-27*Fe,u}},1074:{rotulo:"Mancal intermedi\xE1rio inferior \xB7 anel \u2248\xD8102 \xD7 60 + bra\xE7o tubular \u2248\xD842",fonte:"foto",criar(n,t){let e=new X,i=Fr(n),s=102,r=60;return e.add(ta(t,n,{De:s,H:r,e:6,mat:i,matTopo:n("aco_usinado"),yDeg:.7})),e.add(yl(t,n,i,{r:21,L:120,x0:s/2-4,y:r*.42})),e.rotation.y=-150*Fe,e}},1075:{rotulo:"Mancal intermedi\xE1rio superior \xB7 anel \u2248\xD8125 \xD7 70 c/ 2 orelhas",fonte:"foto",criar(n,t){let e=new X,i=Fr(n),s=125,r=70,o=s/2;e.add(ta(t,n,{De:s,H:r,e:7,mat:i,matTopo:n("aco_usinado"),yDeg:.66}));for(let a of[1,-1])e.add(Jt(new ie(30,36,34),i,[a*(o+11),r*.5,0])),e.add(Jt(In(7,1,24),n("furo"),[a*(o+26.2),r*.5,0],[0,0,Math.PI/2])),e.add(Jt(new ie(5,40,38),i,[a*(o-1),r*.5,0]));return e.rotation.y=-20*Fe,e}},1076:{rotulo:"Mancal intermedi\xE1rio das gavetas \xB7 anel \u2248\xD890 \xD7 48 + 2 pinos \u2248\xD822",fonte:"foto",criar(n,t){let e=new X,i=Fr(n),s=90,r=48;return e.add(ta(t,n,{De:s,H:r,e:5,mat:i,matTopo:n("aco_usinado"),yDeg:.6})),e.add(yl(t,n,i,{r:12,L:100,x0:s/2-3,y:r/2,oco:!1})),e.add(yl(t,n,i,{r:12,L:100,x0:s/2-3,y:r/2,oco:!1,ang:Math.PI})),e.rotation.y=28*Fe,e}},1077:{rotulo:"Mancal intermedi\xE1rio dos pallets \xB7 anel \u2248\xD8100 \xD7 45 + bra\xE7o \u2248\xD832",fonte:"foto",criar(n,t){let e=new X,i=Fr(n),s=100,r=45;return e.add(ta(t,n,{De:s,H:r,e:5,mat:i,matTopo:n("aco_usinado"),yDeg:.6})),e.add(yl(t,n,i,{r:16,L:140,x0:s/2-3,y:r*.45})),e.rotation.y=-160*Fe,e}},1078:{rotulo:"Bucha do mancal intermedi\xE1rio (TR) \xB7 \u2248\xD876 \xD7 \xD846 \xD7 64",fonte:"foto",criar(n,t){let e=new X;return e.add(Tu(t,n.novo("mt_poliamida_preta",{color:1909289,metalness:0,roughness:.42,clearcoat:.25,clearcoatRoughness:.5}),38,23,64,2.2)),e}},1204:{rotulo:"Mancal lateral S/Ouro C119-A \xB7 placa \u2248165 \xD7 155",fonte:"foto",criar(n,t){let e=new X,i=n.novo("mt_aco_azulado",{color:8229030,metalness:.9,roughness:.4}),s=[[66,61],[-66,61],[-66,-61],[66,-61]].map(([r,o])=>t.circulo(r,o,6.5,24));return e.add(new L(pi(t,fs(165,155,10),[t.circulo(0,0,40,72),...s],14,1),i)),e.add(Jt(t.revolveLoop([[40,0],[59,0],[59,22],[57.5,23.5],[47,23.5],[45.5,22],[45.5,15],[40,15]],{seg:96}),i,[0,1,0])),Gs(n,e,wi(3,52,.3),2.4,24.5),e.add(Jt(t.revolveLoop([[40.01,4],[41,4],[41,6],[40.01,6]],{seg:72}),n("furo"),[0,0,0])),e}},1206:{rotulo:"Mancal lateral S/40 C397 \xB7 placa \u2248150 \xD7 150 + caixa \u2248\xD8120",fonte:"foto",criar(n,t){let e=new X,i=n("oxidado"),s=8,r=60,o=46,a=56,c=[[60,60],[-60,60],[-60,-60],[60,-60]].map(([l,h])=>t.circulo(l,h,6,24));return e.add(new L(pi(t,fs(150,150,5),[t.circulo(0,0,36,72),...c],s,.8),i)),e.add(Jt(t.revolveLoop([[o,0],[r,0],[r,a-2],[r-1.5,a],[o+1.5,a],[o,a-1.5]],{seg:96}),i,[0,s,0])),e.add(Jt(t.revolveLoop([[36,0],[o+.01,0],[o+.01,9],[36,9]],{seg:96}),i,[0,s,0])),Gs(n,e,wi(3,(r+o)/2,90*Fe),2.2,s+a),e.add(Jt(Ur(r+.5,2.2),i,[0,s+1,0],[Math.PI/2,0,0])),e}},1208:{rotulo:"Mancal da rosca inferior C294-C \xB7 flange \u2248\xD8160, 6 furos",fonte:"foto",criar(n,t){let e=new X,i=om(n);return e.add(new L(pi(t,t.circulo(0,0,80,96),wi(6,64,15*Fe).map(([s,r])=>t.circulo(s,r,6.5,24)),10,1),i)),e.add(Jt(t.revolveLoop([[.01,0],[45,0],[45,28],[.01,28]],{seg:96}),i,[0,10,0])),e.add(Jt(t.revolveLoop([[.01,0],[47,0],[47,9],[45.5,10.5],[.01,10.5]],{seg:96}),n.novo("mt_aco_fosco",{color:10264482,metalness:.9,roughness:.42}),[0,37,0])),Gs(n,e,[[0,0]],4.5,47.6),Gs(n,e,wi(2,30,.2),2.6,47.6),e}},1209:{rotulo:"Mancal da rosca superior C22 \xB7 placa \u2248150 \xD7 150 + caixa \u2248\xD8120",fonte:"foto",criar(n,t){let e=new X,i=n("aco_escuro"),s=n("aco"),r=10,o=[[58,58],[-58,58],[-58,-58],[58,-58]].map(([c,l])=>t.circulo(c,l,6,24));e.add(new L(pi(t,fs(150,150,8),[t.circulo(0,0,30,72),...o],r,.8),i)),e.add(Jt(t.revolveLoop([[38,0],[60,0],[60,22],[38,22]],{seg:96}),i,[0,r,0])),e.add(Jt(t.revolveLoop([[38,22],[60,22],[60,36],[58.5,38],[39.5,38],[38,36.5]],{seg:96}),s,[0,r,0])),e.add(Jt(t.revolveLoop([[29,0],[38.01,0],[38.01,8],[29,8]],{seg:96}),i,[0,r,0]));let a=r+8;return e.add(Jt(t.revolveLoop([[31,0],[37.9,0],[37.9,17],[31,17]],{seg:72}),n("cromado"),[0,a,0])),e.add(Jt(t.revolveLoop([[15,0],[22,0],[22,17],[15,17]],{seg:72}),n("cromado"),[0,a,0])),e.add(Jt(t.revolveLoop([[22,2],[31,2],[31,15.5],[22,15.5]],{seg:72}),n("vedacao"),[0,a,0])),e}},1210:{rotulo:"Mancal da rosca inferior C418 \xB7 flange \u2248\xD8170 + cubo \u2248\xD8104",fonte:"foto",criar(n,t){let e=new X,i=om(n);return e.add(new L(pi(t,t.circulo(0,0,85,96),wi(6,69,0).map(([s,r])=>t.circulo(s,r,7,24)),10,1),i)),e.add(Jt(t.revolveLoop([[.01,0],[62,0],[62,4],[60.5,5.5],[.01,5.5]],{seg:96}),i,[0,10,0])),e.add(Jt(t.revolveLoop([[.01,0],[52,0],[52,41],[50.5,42.5],[.01,42.5]],{seg:96}),n.novo("mt_aco_fosco2",{color:8225416,metalness:.92,roughness:.36}),[0,15,0])),Gs(n,e,[[0,0]],3,57.6),Gs(n,e,wi(2,34,1.9),2.2,57.6),e}},1211:{rotulo:"Mancal do pinh\xE3o C32-A \xB7 fundido, base \u2248150 \xD7 55, furo roscado \u2248\xD832",fonte:"foto",criar(n,t){let e=new X,i=Yy(n),s=38,r=50,o=58,a=Math.atan2(-Math.sqrt(s*s-1156),34),c=[[-75,0],[75,0],[75,12],[44,12],[34,22]];for(let u of t.arco(0,r,s,a,Math.PI-a,40))c.push(u);c.push([-34,22],[-44,12],[-75,12]);let l=t.formaDePontos(c);l.holes.push(t.caminhoDePontos(t.circulo(0,r,16.5,48)));let h=new L(t.extrudir(l,o,{chanfro:1.2}),i);h.position.z=-o/2,e.add(h);let d=[];for(let u=o;u>=0;u-=1)d.push([Math.round(u)%2===0?16.5:14.8,u]);let f=new L(t.revolvePath(d,{seg:56}),n("aco_usinado"));f.rotation.x=Math.PI/2,f.position.set(0,r,-o/2),e.add(f);for(let u of[-60,60])e.add(Jt(In(6.5,12.6,24),n("furo"),[u,6,0]));return e.add(Jt(In(3.2,3,16),n("furo"),[0,r+s-.8,0])),e}},1228:{rotulo:"Mancal intermedi\xE1rio (Imoto) \xB7 anel \u2248\xD8110 \xD7 80 c/ orelha roscada",fonte:"foto",criar(n,t){let e=new X,i=Fr(n),s=110,r=80,o=s/2;e.add(ta(t,n,{De:s,H:r,e:6,degrau:0,yDeg:.5,mat:i,matTopo:n("aco_usinado"),camisa:n("aco_usinado")})),e.add(Jt(new ie(40,40,40),i,[o+12,r*.4,0])),e.add(Jt(In(8,1,24),n("furo"),[o+32.2,r*.4,0],[0,0,Math.PI/2]));for(let[a,c]of[[r*.4+21,0],[r*.4-21,0],[r*.4,21],[r*.4,-21]])e.add(Jt(new kt(3.2,3.2,44,10),i,[o-1,a,c],c===0?[Math.PI/2,0,0]:[0,0,0]));return e.rotation.y=-15*Fe,e}},1229:{rotulo:"Bucha do mancal intermedi\xE1rio S/Ouro \xB7 pl\xE1stico branco \u2248\xD870 \xD7 \xD840 \xD7 56",fonte:"foto",criar(n,t){let e=new X;return e.add(Tu(t,n.novo("mt_nylon_branco",{color:14079696,metalness:0,roughness:.38,clearcoat:.2}),35,20,56,2)),e}},1230:{rotulo:"Bucha do mancal intermedi\xE1rio S/40 \xB7 pl\xE1stico branco \u2248\xD876 \xD7 \xD854 \xD7 50",fonte:"foto",criar(n,t){let e=new X;return e.add(Tu(t,n.novo("mt_nylon_natural",{color:12377058,metalness:0,roughness:.35,clearcoat:.25}),38,27,50,2)),e}},1082:{rotulo:"Curva s/ suporte (TR) \xB7 gomada, boca \u2248\xD8340, flange inferior",fonte:"foto",criar(n,t){let e=Or(n,"verde_esc",2052649,{roughness:.45}),{g:i}=Ml(t,n,{r:150,Rc:170,h1:110,L2:40,nG:3,rf:172,Lf:60,aba:18,flR:22,nFl:0,matE:e,matLip:n("aco")}),s=t.formaDePontos(fs(70,60,6));s.holes.push(t.caminhoDePontos(fs(36,12,5.9)));let r=new L(t.extrudir(s,6,{chanfro:.6}),e);return r.rotation.set(-Math.PI/2,0,0),r.position.set(-175,250,0),i.add(r),i.add(Jt(new ie(6,60,50),e,[-148,220,0])),Sl(i)}},1083:{rotulo:"Curva c/ suporte (TR) \xB7 gomada, boca \u2248\xD8340",fonte:"foto",criar(n,t){let e=Or(n,"cinza_az",5857386,{roughness:.5}),{g:i}=Ml(t,n,{r:150,Rc:170,h1:90,L2:50,nG:3,rf:172,Lf:60,aba:18,flR:22,nFl:0,matE:e,matLip:n("aco")});return am(t,n,i,e,{r:150,Rc:170,h1:90}),Sl(i)}},1084:{rotulo:"Tubula\xE7\xE3o traseira (TR) \xB7 tubo \u2248\xD8220 \xD7 480 c/ deriva\xE7\xE3o \u2248\xD8200",fonte:"foto",criar(n,t){let e=new X,i=Fr(n),s=110,r=480,o=330,a=100,c=195,l=new L(t.revolveLoop([[s-4,0],[s,0],[s,r],[s-4,r]],{seg:96}),i);l.rotation.z=-Math.PI/2,e.add(l);let h=new L(pi(t,t.circulo(0,0,150,96),[t.circulo(0,0,s-4,96),...wi(8,132,22.5*Fe).map(([f,u])=>t.circulo(f,u,6.5,20))],10,1),i);h.rotation.z=-Math.PI/2,e.add(h),e.add(Jt(Ur(s+.5,3),i,[10,0,0],[0,Math.PI/2,0])),e.add(Jt(t.revolveLoop([[a-4,0],[a,0],[a,c],[a-4,c]],{seg:96}),i,[o,0,0])),e.add(Jt(t.revolveLoop([[a-4,0],[a,0],[a+20,30],[a+20,36],[a+16,36],[a-4+16,30]],{seg:96}),i,[o,c,0])),e.add(Jt(t.revolveLoop([[a+15,0],[a+20.3,0],[a+20.3,1.6],[a+15,1.6]],{seg:96}),n("aco_usinado"),[o,c+35,0])),e.add(Jt(Ur(a+.5,3),i,[o,Math.sqrt(s*s-a*a)+30,0],[Math.PI/2,0,0]));let d=38*Fe;e.add(Jt(new ie(440,8,40),i,[r/2+15,(s+4)*Math.cos(d),(s+4)*Math.sin(d)],[d,0,0]));for(let[f,u]of[[50,32],[-10,32],[110,32]]){let p=new L(new kt(s+.6,s+.6,34,8,1,!0,f*Fe,u*Fe),n("furo"));p.rotation.z=-Math.PI/2,p.position.x=r-40,e.add(p)}return e.rotation.y=-30*Fe,e}},1085:{rotulo:"Conjunto viol\xE3o (TR) \xB7 caixa de transmiss\xE3o \u2248560 \xD7 230 \xD7 110",fonte:"foto",criar(n,t){let e=new X,i=Or(n,"grafite_violao",4014406,{roughness:.62,clearcoat:.12}),s=[[0,0,62],[128,34,96],[355,-160,86]],r=110,o=34,a=wu(s),c=n.novo("mt_cinta_clara",{color:11182999,metalness:.7,roughness:.45}),l=new L(t.extrudir(t.formaDePontos(a),o,{chanfro:3}),[i,c]),h=new L(t.extrudir(t.formaDePontos(a),r-o-1,{chanfro:3}),[i,c]);h.position.z=o+1,e.add(h,l);let d=new L(t.extrudir(t.formaDePontos(wu(s.map(([_,m,g])=>[_,m,g-1.5]))),1.4,{chanfro:0}),n("vedacao"));d.position.z=o-.2,e.add(d);let f=[[0,0,13],[128,34,20],[355,-160,21]],u=[[-30,-24],[26,32],[40,-30],[90,82],[168,92],[96,-28],[210,-50],[300,-128],[392,-112],[330,-206],[250,40],[190,-8]];for(let _ of[-.4,r+.4]){for(let[m,g,v]of f)e.add(Jt(In(v,1,32),n("furo"),[m,g,_],[Math.PI/2,0,0]));for(let[m,g]of u)e.add(Jt(In(3.2,1,12),n("furo"),[m,g,_],[Math.PI/2,0,0]))}e.add(Jt(t.revolveLoop([[13,0],[24,0],[24,8],[13,8]],{seg:48}),i,[0,0,r],[Math.PI/2,0,0]));let p=new X;return e.position.z=-r/2,p.add(e),p.rotation.set(-8*Fe,4*Fe,10*Fe,"YXZ"),p}},1244:{rotulo:"Curva c/ suporte (Imoto) \xB7 gomada, boca \u2248\xD8340",fonte:"foto",criar(n,t){let e=Or(n,"cinza_esc",5133146,{roughness:.5}),{g:i}=Ml(t,n,{r:150,Rc:170,h1:90,L2:50,nG:3,rf:178,Lf:70,aba:20,flR:22,nFl:0,matE:e,matLip:n.novo("mt_borda_crua",{color:12169894,metalness:.6,roughness:.5})});return am(t,n,i,e,{r:150,Rc:170,h1:90}),Sl(i)}},1245:{rotulo:"Curva s/ suporte (Imoto) \xB7 gomada, boca \u2248\xD8360, flange 12 furos",fonte:"foto",criar(n,t){let e=Or(n,"grafite",3882563,{roughness:.55}),{g:i}=Ml(t,n,{r:150,Rc:165,h1:120,L2:40,nG:4,rf:182,Lf:80,aba:24,flR:26,nFl:12,matE:e,matLip:n.novo("mt_borda_crua",{color:12169894,metalness:.6,roughness:.5})});for(let[s,r]of wi(12,150+26*.55,0))i.add(Jt(new kt(5,5,4,6),n("aco"),[s,10,r]));return i.add(Jt(new ie(90,150,80),e,[-60,220,145])),i.add(Jt(new kt(7,7,24,16),n("aco"),[-40,200,190],[Math.PI/2,0,0])),Sl(i)}}};function Sl(n,t=0,e=-25){let i=new X;return n.rotation.z=t*Fe,i.add(n),i.rotation.y=e*Fe,i}function am(n,t,e,i,{r:s,Rc:r,h1:o}){let a=n.formaDePontos(fs(70,90,6));a.holes.push(n.caminhoDePontos(n.circulo(-15,18,6,16)),n.caminhoDePontos(n.circulo(15,18,6,16)));let c=new L(n.extrudir(a,6,{chanfro:.6}),i);c.rotation.y=Math.PI/2,c.position.set(r*.45,o+r+s-15,60),e.add(c);let l=[[-.55*s,o+200],[.35*s,o+200],[r+40,-170],[r-60,-200],[-.55*s,0]],h=new L(n.extrudir(n.formaDePontos(l),7,{chanfro:.8}),i);h.position.z=s-2,e.add(h);let[d,f]=l[1],[u,p]=l[2],_=Math.atan2(p-f,u-d),m=Math.hypot(u-d,p-f);e.add(Jt(new ie(m,7,40),i,[(d+u)/2+3,(f+p)/2+3,s-2-15],[0,0,_])),e.add(Jt(new ie(120,8,70),i,[r-10,-196,s-30],[0,0,Math.atan2(l[2][1]-l[3][1],l[2][0]-l[3][0])]))}var Ru=Object.assign({},mp,Tp,Ip,Gp,qp,rm,lm);var hm={rolamento:tp,retentor:ep,chaveta:np,woodruff:ip,anel:sp,engrenagem:rp,corrente:ap,emenda:cp,mancal:lp,bucha_h:hp};function um(n,t){if(n&&n.t==="ref"){let s=Ru[String(n.ref)];return s?s.criar(t,ne,n):new X}let e=hm[n&&n.t];if(!e)return new X;let i=n.mat?s=>["aco","aco_usinado","oxidado","cromado","aco_escuro"].includes(s)&&s!=="aco_escuro"?t(n.mat):t(s):t;return i.todos=t.todos,i.novo=t.novo,e(n,i)}var dm=Object.keys(hm),fm=Object.keys(Ru);function Zy(){let n=document.createElement("canvas");n.width=n.height=128;let t=n.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(0,0,0,0.55)"),e.addColorStop(.45,"rgba(0,0,0,0.28)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);let i=new ro(n);return i.colorSpace=gn,i}function pm(){try{let n=document.createElement("canvas");return!!(window.WebGLRenderingContext&&(n.getContext("webgl2")||n.getContext("webgl")))}catch{return!1}}function mm(n,t,e={}){var ct,q;let i=e.fundo==="escuro",s=e.autoRotacao!==!1,r=new jc({antialias:!0,alpha:!0,powerPreference:"high-performance"});r.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),r.toneMapping=Ro,r.toneMappingExposure=i?1.15:1,r.outputColorSpace=gn,r.setClearColor(0,0);let o=r.domElement;o.style.cssText="display:block;width:100%;height:100%;touch-action:none;outline:none",n.appendChild(o);let a=new Ss,c=new Mr(r),l=new il,h=c.fromScene(l,.035).texture;a.environment=h,a.environmentIntensity=i?1.05:.95;let d=new fr(16777215,i?1.6:1.35);d.position.set(-.6,1,.75),a.add(d);let f=new fr(new te(i?12572927:16777215),i?.9:.45);f.position.set(.8,.4,-.9),a.add(f);let u=Jf(),p=new X,_=um(t,u);p.add(_),a.add(p),p.updateMatrixWorld(!0);let m=new Kn().setFromObject(p),g=m.getCenter(new D);p.position.set(-g.x,-m.min.y,-g.z),p.updateMatrixWorld(!0),m.setFromObject(p);let v=m.getSize(new D),M=m.getBoundingSphere(new xi),y=Zy(),S=new L(new As(1,1),new lr({map:y,transparent:!0,depthWrite:!1,opacity:i?.95:.7}));S.rotation.x=-Math.PI/2,S.position.y=.02*Math.max(v.x,v.z)*.01,S.scale.set(v.x*1.45+M.radius*.15,v.z*1.45+M.radius*.15,1),S.renderOrder=-1,a.add(S);let w=new _n(28,1,M.radius*.05,M.radius*40),x=M.center.clone(),b=((ct=t.elevacao)!=null?ct:34)*(Math.PI/180),R=((q=t.azimute)!=null?q:32)*(Math.PI/180),E=new D(Math.cos(b)*Math.sin(R),Math.sin(b),Math.cos(b)*Math.cos(R)),T=1,N=()=>{let $=n.clientWidth||300,ot=n.clientHeight||200;w.aspect=$/ot;let dt=w.fov*Math.PI/180,at=2*Math.atan(Math.tan(dt/2)*w.aspect),St=Math.min(dt,at);T=M.radius/Math.sin(St/2)*.86;let Wt=[];for(let Ct of[m.min.x,m.max.x])for(let Rt of[m.min.y,m.max.y])for(let Vt of[m.min.z,m.max.z])Wt.push(new D(Ct,Rt,Vt));for(let Ct=0;Ct<4;Ct++){w.position.copy(x).addScaledVector(E,T),w.lookAt(x),w.updateProjectionMatrix(),w.updateMatrixWorld(!0);let Rt=0;for(let Vt of Wt){let nt=Vt.clone().project(w);Rt=Math.max(Rt,Math.abs(nt.x),Math.abs(nt.y))}if(!isFinite(Rt)||Rt<=0)break;T*=Math.max(.6,Math.min(1.8,Math.pow(Rt/.84,.9)))}w.updateProjectionMatrix()};N(),w.position.copy(x).addScaledVector(E,T),w.lookAt(x);let F=new nl(w,o);F.target.copy(x),F.enableDamping=!0,F.dampingFactor=.08,F.enablePan=!1,F.minDistance=T*.45,F.maxDistance=T*2.4,F.maxPolarAngle=Math.PI*.62,F.autoRotate=s,F.autoRotateSpeed=1.4,F.rotateSpeed=.8,F.update();let P=()=>{F.autoRotate=!1};F.addEventListener("start",P);let O=0,U=0,B=()=>{let $=n.clientWidth,ot=n.clientHeight;if(!$||!ot||$===O&&ot===U)return;O=$,U=ot,r.setSize($,ot,!1);let dt=T;N();let at=T/dt;w.position.sub(F.target).multiplyScalar(at).add(F.target),F.minDistance=T*.45,F.maxDistance=T*2.4},Y=new ResizeObserver(B);Y.observe(n),B();let z=()=>{F.target.copy(x),w.position.copy(x).addScaledVector(E,T),F.autoRotate=s,F.update()};o.addEventListener("dblclick",z);let W=!0;return r.setAnimationLoop(()=>{W&&(F.update(),r.render(a,w))}),{resetar:z,destruir:()=>{if(W){W=!1,r.setAnimationLoop(null),Y.disconnect(),o.removeEventListener("dblclick",z),F.removeEventListener("start",P),F.dispose(),a.traverse($=>{$.geometry&&$.geometry.dispose(),$.isInstancedMesh&&$.dispose&&$.dispose()}),u.todos().forEach($=>$.dispose()),S.material.dispose(),y.dispose(),h.dispose(),c.dispose(),l.traverse($=>{$.geometry&&$.geometry.dispose(),$.material&&(Array.isArray($.material)?$.material:[$.material]).forEach(ot=>ot.dispose())}),r.dispose();try{r.forceContextLoss()}catch{}o.remove()}},triangulos:()=>{let $=0;return a.traverse(ot=>{if(ot.isMesh&&ot.geometry){let dt=ot.geometry,at=(dt.index?dt.index.count:dt.attributes.position.count)/3;$+=at*(ot.isInstancedMesh?ot.count:1)}}),Math.round($)}}}var Jy={versao:"1.0",tipos:dm,refs:fm,suportado:pm,montar(n,t,e){if(!n)throw new Error("Pecas3D.montar: elemento ausente");return mm(n,t||{},e||{})}};window.Pecas3D=Jy;})();
