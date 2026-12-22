var Gh=0,nc=1,Vh=2;var Ir=1,Hh=2,qs=3,Wi=0,Ht=1,cn=2,fs=0,Ys=1,ic=2,sc=3,rc=4,ps=5;var Ti=100,Wh=101,Xh=102,qh=103,Yh=104,_o=200,Xi=201,Kh=202,Zh=203,Lr=204,Nr=205,Jh=206,$h=207,xo=208,jh=209,Qh=210,eu=211,tu=212,nu=213,iu=214,Fa=0,Oa=1,Ba=2,Os=3,za=4,ka=5,Ga=6,Va=7,ac=0,su=1,ru=2,li=0,oc=1,lc=2,cc=3,hc=4,uc=5,dc=6,fc=7;var pc=300,ms=301,Ks=302,vo=303,yo=304,Ha=1e3,si=1001,Wa=1002,jt=1003,au=1004;var Dr=1005;var tn=1006,Mo=1007;var kn=1008;var Pn=1009,mc=1010,gc=1011,Zs=1012,So=1013,$n=1014,Gn=1015,jn=1016,bo=1017,To=1018,gs=1020,_c=35902,xc=35899,vc=1021,yc=1022,Qn=1023,yi=1026,wi=1027,wo=1028,Ao=1029,qi=1030,Eo=1031;var Co=1033,Ur=33776,Fr=33777,Or=33778,Br=33779,Ro=35840,Po=35841,Io=35842,Lo=35843,No=36196,Do=37492,Uo=37496,Fo=37488,Oo=37489,zr=37490,Bo=37491,zo=37808,ko=37809,Go=37810,Vo=37811,Ho=37812,Wo=37813,Xo=37814,qo=37815,Yo=37816,Ko=37817,Zo=37818,Jo=37819,$o=37820,jo=37821,Qo=36492,el=36494,tl=36495,nl=36283,il=36284,kr=36285,sl=36286;var mr=2300,Xa=2301,Da=2302,Zl=2303,Jl=2400,$l=2401,jl=2402;var ou=3200;var Mc=0,lu=1,_n="",An="srgb",gr="srgb-linear",_r="linear",dt="srgb";var Ua=7680;var cu=519,hu=512,uu=513,du=514,Sc=515,fu=516,pu=517,bc=518,Tc=519,mu=35044,Gr=35048;var wc="300 es",zn=2e3,xr=2001;function kd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Gd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function vr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function gu(){let i=vr("canvas");return i.style.display="block",i}var dh={},Bs=null;function Ac(...i){let e="THREE."+i.shift();Bs?Bs("log",e,...i):console.log(e,...i)}function _u(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ve(...i){i=_u(i);let e="THREE."+i.shift();if(Bs)Bs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function He(...i){i=_u(i);let e="THREE."+i.shift();if(Bs)Bs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function pr(...i){let e=i.join(" ");e in dh||(dh[e]=!0,Ve(...i))}function xu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var vu={[Fa]:Fa,[Ba]:Ga,[za]:za,[Os]:ka,[Oa]:Oa,[Ga]:Ba,[Va]:Va,[ka]:Os},ri=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Tl=Math.PI/180,qa=180/Math.PI;function Vr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]+"-"+on[e&255]+on[e>>8&255]+"-"+on[e>>16&15|64]+on[e>>24&255]+"-"+on[t&63|128]+on[t>>8&255]+"-"+on[t>>16&255]+on[t>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function et(i,e,t){return Math.max(e,Math.min(t,i))}function Vd(i,e){return(i%e+e)%e}function wl(i,e,t){return(1-t)*i+t*e}function yu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ec(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Hd(i,e){if(e.constructor===Float32Array)return i;let t=Ec(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Wd(i,e){if(e.constructor===Float32Array)return i;let t=Ec(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ze=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Gt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],d=r[a+0],f=r[a+1],p=r[a+2],_=r[a+3];if(h!==_||c!==d||l!==f||u!==p){let m=c*d+l*f+u*p+h*_;m<0&&(d=-d,f=-f,p=-p,_=-_,m=-m);let g=1-o;if(m<.9995){let v=Math.acos(m),E=Math.sin(v);g=Math.sin(g*v)/E,o=Math.sin(o*v)/E,c=c*g+d*o,l=l*g+f*o,u=u*g+p*o,h=h*g+_*o}else{c=c*g+d*o,l=l*g+f*o,u=u*g+p*o,h=h*g+_*o;let v=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=v,l*=v,u*=v,h*=v}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+u*h+c*f-l*d,e[t+1]=c*p+u*d+l*h-o*f,e[t+2]=l*p+u*f+o*d-c*h,e[t+3]=u*p-o*h-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(s/2),h=o(r/2),d=c(n/2),f=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=d*u*h+l*f*p,this._y=l*f*h-d*u*p,this._z=l*u*p+d*f*h,this._w=l*u*h-d*f*p;break;case"YXZ":this._x=d*u*h+l*f*p,this._y=l*f*h-d*u*p,this._z=l*u*p-d*f*h,this._w=l*u*h+d*f*p;break;case"ZXY":this._x=d*u*h-l*f*p,this._y=l*f*h+d*u*p,this._z=l*u*p+d*f*h,this._w=l*u*h-d*f*p;break;case"ZYX":this._x=d*u*h-l*f*p,this._y=l*f*h+d*u*p,this._z=l*u*p-d*f*h,this._w=l*u*h+d*f*p;break;case"YZX":this._x=d*u*h+l*f*p,this._y=l*f*h+d*u*p,this._z=l*u*p-d*f*h,this._w=l*u*h-d*f*p;break;case"XZY":this._x=d*u*h-l*f*p,this._y=l*f*h-d*u*p,this._z=l*u*p+d*f*h,this._w=l*u*h+d*f*p;break;default:Ve("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=n+o+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>h){let f=2*Math.sqrt(1+n-o-h);this._w=(u-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>h){let f=2*Math.sqrt(1+o-n-h);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+h-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-s*o,this._w=a*u-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),u=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+c*l+a*h-o*u,this.y=n+c*u+o*l-r*h,this.z=s+c*h+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Al.copy(this).projectOnVector(e),this.sub(Al)}reflect(e){return this.sub(Al.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Al=new B,fh=new Gt,We=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],f=n[5],p=n[8],_=s[0],m=s[3],g=s[6],v=s[1],E=s[4],y=s[7],A=s[2],R=s[5],x=s[8];return r[0]=a*_+o*v+c*A,r[3]=a*m+o*E+c*R,r[6]=a*g+o*y+c*x,r[1]=l*_+u*v+h*A,r[4]=l*m+u*E+h*R,r[7]=l*g+u*y+h*x,r[2]=d*_+f*v+p*A,r[5]=d*m+f*E+p*R,r[8]=d*g+f*y+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*r*u+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=u*a-o*l,d=o*c-u*r,f=l*r-a*c,p=t*h+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=h*_,e[1]=(s*l-u*n)*_,e[2]=(o*n-s*a)*_,e[3]=d*_,e[4]=(u*t-s*c)*_,e[5]=(s*r-o*t)*_,e[6]=f*_,e[7]=(n*c-l*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return pr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(El.makeScale(e,t)),this}rotate(e){return pr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(El.makeRotation(-e)),this}translate(e,t){return pr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(El.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},El=new We,ph=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mh=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xd(){let i={enabled:!0,workingColorSpace:gr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===dt&&(s.r=vi(s.r),s.g=vi(s.g),s.b=vi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===dt&&(s.r=Fs(s.r),s.g=Fs(s.g),s.b=Fs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_n?_r:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[gr]:{primaries:e,whitePoint:n,transfer:_r,toXYZ:ph,fromXYZ:mh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:An},outputColorSpaceConfig:{drawingBufferColorSpace:An}},[An]:{primaries:e,whitePoint:n,transfer:dt,toXYZ:ph,fromXYZ:mh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:An}}}),i}var rt=Xd();function vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Fs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ss,Ya=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ss===void 0&&(Ss=vr("canvas")),Ss.width=e.width,Ss.height=e.height;let s=Ss.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ss}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=vr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=vi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(vi(t[n]/255)*255):t[n]=vi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ve("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},qd=0,zs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=Vr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Cl(s[a].image)):r.push(Cl(s[a]))}else r=Cl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Cl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ya.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ve("Texture: Unable to serialize Texture."),{})}var Yd=0,Rl=new B,mn=class i extends ri{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=si,s=si,r=tn,a=kn,o=Qn,c=Pn,l=i.DEFAULT_ANISOTROPY,u=_n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=Vr(),this.name="",this.source=new zs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ze(0,0),this.repeat=new ze(1,1),this.center=new ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Rl).x}get height(){return this.source.getSize(Rl).y}get depth(){return this.source.getSize(Rl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ve(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ve(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==pc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ha:e.x=e.x-Math.floor(e.x);break;case si:e.x=e.x<0?0:1;break;case Wa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ha:e.y=e.y-Math.floor(e.y);break;case si:e.y=e.y<0?0:1;break;case Wa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=pc;mn.DEFAULT_ANISOTROPY=1;var bt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],p=c[9],_=c[2],m=c[6],g=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(p+m)<.1&&Math.abs(l+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(l+1)/2,y=(f+1)/2,A=(g+1)/2,R=(u+d)/4,x=(h+_)/4,w=(p+m)/4;return E>y&&E>A?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=R/n,r=x/n):y>A?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=R/s,r=w/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=x/r,s=w/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-p)*(m-p)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(h-_)/v,this.z=(d-u)/v,this.w=Math.acos((l+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ka=class extends ri{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new mn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:tn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new zs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends Ka{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},yr=class extends mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Za=class extends mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var at=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,c,l,u,h,d,f,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,u,h,d,f,p,_,m)}set(e,t,n,s,r,a,o,c,l,u,h,d,f,p,_,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=u,g[10]=h,g[14]=d,g[3]=f,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/bs.setFromMatrixColumn(e,0).length(),r=1/bs.setFromMatrixColumn(e,1).length(),a=1/bs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=a*u,f=a*h,p=o*u,_=o*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=f+p*l,t[5]=d-_*l,t[9]=-o*c,t[2]=_-d*l,t[6]=p+f*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*u,f=c*h,p=l*u,_=l*h;t[0]=d+_*o,t[4]=p*o-f,t[8]=a*l,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=f*o-p,t[6]=_+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*u,f=c*h,p=l*u,_=l*h;t[0]=d-_*o,t[4]=-a*h,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*u,t[9]=_-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*u,f=a*h,p=o*u,_=o*h;t[0]=c*u,t[4]=p*l-f,t[8]=d*l+_,t[1]=c*h,t[5]=_*l+d,t[9]=f*l-p,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,f=a*l,p=o*c,_=o*l;t[0]=c*u,t[4]=_-d*h,t[8]=p*h+f,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=f*h+p,t[10]=d-_*h}else if(e.order==="XZY"){let d=a*c,f=a*l,p=o*c,_=o*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+_,t[5]=a*u,t[9]=f*h-p,t[2]=p*h-f,t[6]=o*u,t[10]=_*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Kd,e,Zd)}lookAt(e,t,n){let s=this.elements;return Tn.subVectors(e,t),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),Pi.crossVectors(n,Tn),Pi.lengthSq()===0&&(Math.abs(n.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),Pi.crossVectors(n,Tn)),Pi.normalize(),ua.crossVectors(Tn,Pi),s[0]=Pi.x,s[4]=ua.x,s[8]=Tn.x,s[1]=Pi.y,s[5]=ua.y,s[9]=Tn.y,s[2]=Pi.z,s[6]=ua.z,s[10]=Tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],f=n[13],p=n[2],_=n[6],m=n[10],g=n[14],v=n[3],E=n[7],y=n[11],A=n[15],R=s[0],x=s[4],w=s[8],P=s[12],C=s[1],N=s[5],F=s[9],K=s[13],S=s[2],L=s[6],z=s[10],k=s[14],j=s[3],X=s[7],Q=s[11],te=s[15];return r[0]=a*R+o*C+c*S+l*j,r[4]=a*x+o*N+c*L+l*X,r[8]=a*w+o*F+c*z+l*Q,r[12]=a*P+o*K+c*k+l*te,r[1]=u*R+h*C+d*S+f*j,r[5]=u*x+h*N+d*L+f*X,r[9]=u*w+h*F+d*z+f*Q,r[13]=u*P+h*K+d*k+f*te,r[2]=p*R+_*C+m*S+g*j,r[6]=p*x+_*N+m*L+g*X,r[10]=p*w+_*F+m*z+g*Q,r[14]=p*P+_*K+m*k+g*te,r[3]=v*R+E*C+y*S+A*j,r[7]=v*x+E*N+y*L+A*X,r[11]=v*w+E*F+y*z+A*Q,r[15]=v*P+E*K+y*k+A*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],f=e[14],p=e[3],_=e[7],m=e[11],g=e[15],v=c*f-l*d,E=o*f-l*h,y=o*d-c*h,A=a*f-l*u,R=a*d-c*u,x=a*h-o*u;return t*(_*v-m*E+g*y)-n*(p*v-m*A+g*R)+s*(p*E-_*A+g*x)-r*(p*y-_*R+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-o*l)-n*(r*u-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],f=e[11],p=e[12],_=e[13],m=e[14],g=e[15],v=t*o-n*a,E=t*c-s*a,y=t*l-r*a,A=n*c-s*o,R=n*l-r*o,x=s*l-r*c,w=u*_-h*p,P=u*m-d*p,C=u*g-f*p,N=h*m-d*_,F=h*g-f*_,K=d*g-f*m,S=v*K-E*F+y*N+A*C-R*P+x*w;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/S;return e[0]=(o*K-c*F+l*N)*L,e[1]=(s*F-n*K-r*N)*L,e[2]=(_*x-m*R+g*A)*L,e[3]=(d*R-h*x-f*A)*L,e[4]=(c*C-a*K-l*P)*L,e[5]=(t*K-s*C+r*P)*L,e[6]=(m*y-p*x-g*E)*L,e[7]=(u*x-d*y+f*E)*L,e[8]=(a*F-o*C+l*w)*L,e[9]=(n*C-t*F-r*w)*L,e[10]=(p*R-_*y+g*v)*L,e[11]=(h*y-u*R-f*v)*L,e[12]=(o*P-a*N-c*w)*L,e[13]=(t*N-n*P+s*w)*L,e[14]=(_*E-p*A-m*v)*L,e[15]=(u*A-h*E+d*v)*L,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+n,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,h=o+o,d=r*l,f=r*u,p=r*h,_=a*u,m=a*h,g=o*h,v=c*l,E=c*u,y=c*h,A=n.x,R=n.y,x=n.z;return s[0]=(1-(_+g))*A,s[1]=(f+y)*A,s[2]=(p-E)*A,s[3]=0,s[4]=(f-y)*R,s[5]=(1-(d+g))*R,s[6]=(m+v)*R,s[7]=0,s[8]=(p+E)*x,s[9]=(m-v)*x,s[10]=(1-(d+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=bs.set(s[0],s[1],s[2]).length(),o=bs.set(s[4],s[5],s[6]).length(),c=bs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Wn.copy(this);let l=1/a,u=1/o,h=1/c;return Wn.elements[0]*=l,Wn.elements[1]*=l,Wn.elements[2]*=l,Wn.elements[4]*=u,Wn.elements[5]*=u,Wn.elements[6]*=u,Wn.elements[8]*=h,Wn.elements[9]*=h,Wn.elements[10]*=h,t.setFromRotationMatrix(Wn),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=zn,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),p,_;if(c)p=r/(a-r),_=a*r/(a-r);else if(o===zn)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===xr)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=zn,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),p,_;if(c)p=1/(a-r),_=a/(a-r);else if(o===zn)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===xr)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},bs=new B,Wn=new at,Kd=new B(0,0,0),Zd=new B(1,1,1),Pi=new B,ua=new B,Tn=new B,gh=new at,_h=new Gt,En=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(et(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(et(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Ve("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return gh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _h.setFromEuler(this),this.setFromQuaternion(_h,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};En.DEFAULT_ORDER="XYZ";var ks=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Jd=0,xh=new B,Ts=new Gt,pi=new at,da=new B,or=new B,$d=new B,jd=new Gt,vh=new B(1,0,0),yh=new B(0,1,0),Mh=new B(0,0,1),Sh={type:"added"},Qd={type:"removed"},ws={type:"childadded",child:null},Pl={type:"childremoved",child:null},Cn=class i extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=Vr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new B,t=new En,n=new Gt,s=new B(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new at},normalMatrix:{value:new We}}),this.matrix=new at,this.matrixWorld=new at,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ks,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ts.setFromAxisAngle(e,t),this.quaternion.multiply(Ts),this}rotateOnWorldAxis(e,t){return Ts.setFromAxisAngle(e,t),this.quaternion.premultiply(Ts),this}rotateX(e){return this.rotateOnAxis(vh,e)}rotateY(e){return this.rotateOnAxis(yh,e)}rotateZ(e){return this.rotateOnAxis(Mh,e)}translateOnAxis(e,t){return xh.copy(e).applyQuaternion(this.quaternion),this.position.add(xh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vh,e)}translateY(e){return this.translateOnAxis(yh,e)}translateZ(e){return this.translateOnAxis(Mh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?da.copy(e):da.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(or,da,this.up):pi.lookAt(da,or,this.up),this.quaternion.setFromRotationMatrix(pi),s&&(pi.extractRotation(s.matrixWorld),Ts.setFromRotationMatrix(pi),this.quaternion.premultiply(Ts.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(He("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Sh),ws.child=e,this.dispatchEvent(ws),ws.child=null):He("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Qd),Pl.child=e,this.dispatchEvent(Pl),Pl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Sh),ws.child=e,this.dispatchEvent(ws),ws.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,e,$d),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,jd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Cn.DEFAULT_UP=new B(0,1,0);Cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Kn=class extends Cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},ef={type:"move"},Gs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),g=this._getHandJoint(l,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,p=.005;l.inputState.pinching&&d>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ef)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Kn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Mu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},fa={h:0,s:0,l:0};function Il(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=An){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,rt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=rt.workingColorSpace){if(e=Vd(e,1),t=et(t,0,1),n=et(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Il(a,r,e+1/3),this.g=Il(a,r,e),this.b=Il(a,r,e-1/3)}return rt.colorSpaceToWorking(this,s),this}setStyle(e,t=An){function n(r){r!==void 0&&parseFloat(r)<1&&Ve("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ve("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ve("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=An){let n=Mu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ve("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vi(e.r),this.g=vi(e.g),this.b=vi(e.b),this}copyLinearToSRGB(e){return this.r=Fs(e.r),this.g=Fs(e.g),this.b=Fs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=An){return rt.workingToColorSpace(ln.copy(this),e),Math.round(et(ln.r*255,0,255))*65536+Math.round(et(ln.g*255,0,255))*256+Math.round(et(ln.b*255,0,255))}getHexString(e=An){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.workingToColorSpace(ln.copy(this),t);let n=ln.r,s=ln.g,r=ln.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=rt.workingColorSpace){return rt.workingToColorSpace(ln.copy(this),t),e.r=ln.r,e.g=ln.g,e.b=ln.b,e}getStyle(e=An){rt.workingToColorSpace(ln.copy(this),e);let t=ln.r,n=ln.g,s=ln.b;return e!==An?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ii),this.setHSL(Ii.h+e,Ii.s+t,Ii.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ii),e.getHSL(fa);let n=wl(Ii.h,fa.h,t),s=wl(Ii.s,fa.s,t),r=wl(Ii.l,fa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new je;je.NAMES=Mu;var as=class extends Cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new En,this.environmentIntensity=1,this.environmentRotation=new En,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Xn=new B,mi=new B,Ll=new B,gi=new B,As=new B,Es=new B,bh=new B,Nl=new B,Dl=new B,Ul=new B,Fl=new bt,Ol=new bt,Bl=new bt,Ui=class i{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Xn.subVectors(e,t),s.cross(Xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Xn.subVectors(s,t),mi.subVectors(n,t),Ll.subVectors(e,t);let a=Xn.dot(Xn),o=Xn.dot(mi),c=Xn.dot(Ll),l=mi.dot(mi),u=mi.dot(Ll),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(l*c-o*u)*d,p=(a*u-o*c)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,gi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,gi.x),c.addScaledVector(a,gi.y),c.addScaledVector(o,gi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Fl.setScalar(0),Ol.setScalar(0),Bl.setScalar(0),Fl.fromBufferAttribute(e,t),Ol.fromBufferAttribute(e,n),Bl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Fl,r.x),a.addScaledVector(Ol,r.y),a.addScaledVector(Bl,r.z),a}static isFrontFacing(e,t,n,s){return Xn.subVectors(n,t),mi.subVectors(e,t),Xn.cross(mi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Xn.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),Xn.cross(mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;As.subVectors(s,n),Es.subVectors(r,n),Nl.subVectors(e,n);let c=As.dot(Nl),l=Es.dot(Nl);if(c<=0&&l<=0)return t.copy(n);Dl.subVectors(e,s);let u=As.dot(Dl),h=Es.dot(Dl);if(u>=0&&h<=u)return t.copy(s);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),t.copy(n).addScaledVector(As,a);Ul.subVectors(e,r);let f=As.dot(Ul),p=Es.dot(Ul);if(p>=0&&f<=p)return t.copy(r);let _=f*l-c*p;if(_<=0&&l>=0&&p<=0)return o=l/(l-p),t.copy(n).addScaledVector(Es,o);let m=u*p-f*h;if(m<=0&&h-u>=0&&f-p>=0)return bh.subVectors(r,s),o=(h-u)/(h-u+(f-p)),t.copy(s).addScaledVector(bh,o);let g=1/(m+_+d);return a=_*g,o=d*g,t.copy(n).addScaledVector(As,a).addScaledVector(Es,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ai=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,qn):qn.fromBufferAttribute(r,a),qn.applyMatrix4(e.matrixWorld),this.expandByPoint(qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),pa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),pa.copy(n.boundingBox)),pa.applyMatrix4(e.matrixWorld),this.union(pa)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,qn),qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(lr),ma.subVectors(this.max,lr),Cs.subVectors(e.a,lr),Rs.subVectors(e.b,lr),Ps.subVectors(e.c,lr),Li.subVectors(Rs,Cs),Ni.subVectors(Ps,Rs),ns.subVectors(Cs,Ps);let t=[0,-Li.z,Li.y,0,-Ni.z,Ni.y,0,-ns.z,ns.y,Li.z,0,-Li.x,Ni.z,0,-Ni.x,ns.z,0,-ns.x,-Li.y,Li.x,0,-Ni.y,Ni.x,0,-ns.y,ns.x,0];return!zl(t,Cs,Rs,Ps,ma)||(t=[1,0,0,0,1,0,0,0,1],!zl(t,Cs,Rs,Ps,ma))?!1:(ga.crossVectors(Li,Ni),t=[ga.x,ga.y,ga.z],zl(t,Cs,Rs,Ps,ma))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},_i=[new B,new B,new B,new B,new B,new B,new B,new B],qn=new B,pa=new ai,Cs=new B,Rs=new B,Ps=new B,Li=new B,Ni=new B,ns=new B,lr=new B,ma=new B,ga=new B,is=new B;function zl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){is.fromArray(i,r);let o=s.x*Math.abs(is.x)+s.y*Math.abs(is.y)+s.z*Math.abs(is.z),c=e.dot(is),l=t.dot(is),u=n.dot(is);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var Ut=new B,_a=new ze,tf=0,kt=class extends ri{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:tf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=mu,this.updateRanges=[],this.gpuType=Gn,this.version=0,this._normalizationScale=e!==void 0?Ec(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)_a.fromBufferAttribute(this,t),_a.applyMatrix3(e),this.setXY(t,_a.x,_a.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Hd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Wd(e,this.array)}};var Mr=class extends kt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Sr=class extends kt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ot=class extends kt{constructor(e,t,n){super(new Float32Array(e),t,n)}},nf=new ai,cr=new B,kl=new B,Mi=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):nf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;cr.subVectors(e,this.center);let t=cr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(cr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(kl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(cr.copy(e.center).add(kl)),this.expandByPoint(cr.copy(e.center).sub(kl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},sf=0,Bn=new at,Gl=new Cn,Is=new B,wn=new ai,hr=new ai,$t=new B,Lt=class i extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sf++}),this.uuid=Vr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(kd(e)?Sr:Mr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new We().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Bn.makeRotationFromQuaternion(e),this.applyMatrix4(Bn),this}rotateX(e){return Bn.makeRotationX(e),this.applyMatrix4(Bn),this}rotateY(e){return Bn.makeRotationY(e),this.applyMatrix4(Bn),this}rotateZ(e){return Bn.makeRotationZ(e),this.applyMatrix4(Bn),this}translate(e,t,n){return Bn.makeTranslation(e,t,n),this.applyMatrix4(Bn),this}scale(e,t,n){return Bn.makeScale(e,t,n),this.applyMatrix4(Bn),this}lookAt(e){return Gl.lookAt(e),Gl.updateMatrix(),this.applyMatrix4(Gl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Is).negate(),this.translate(Is.x,Is.y,Is.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ot(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ve("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){He("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];wn.setFromBufferAttribute(r),this.morphTargetsRelative?($t.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint($t),$t.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint($t)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&He('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){He("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let n=this.boundingSphere.center;if(wn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];hr.setFromBufferAttribute(o),this.morphTargetsRelative?($t.addVectors(wn.min,hr.min),wn.expandByPoint($t),$t.addVectors(wn.max,hr.max),wn.expandByPoint($t)):(wn.expandByPoint(hr.min),wn.expandByPoint(hr.max))}wn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)$t.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared($t));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)$t.fromBufferAttribute(o,l),c&&(Is.fromBufferAttribute(e,l),$t.add(Is)),s=Math.max(s,n.distanceToSquared($t))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&He('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){He("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new kt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new B,c[P]=new B;let u=new B,h=new B,d=new B,f=new ze,p=new ze,_=new ze,m=new B,g=new B;function v(P,C,N){l[P]=l[C]=l[N]=1,u.fromBufferAttribute(n,P),h.fromBufferAttribute(n,C),d.fromBufferAttribute(n,N),f.fromBufferAttribute(r,P),p.fromBufferAttribute(r,C),_.fromBufferAttribute(r,N),h.sub(u),d.sub(u),p.sub(f),_.sub(f);let F=1/(p.x*_.y-_.x*p.y);isFinite(F)&&(m.copy(h).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(F),g.copy(d).multiplyScalar(p.x).addScaledVector(h,-_.x).multiplyScalar(F),o[P].add(m),o[C].add(m),o[N].add(m),c[P].add(g),c[C].add(g),c[N].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let P=0,C=E.length;P<C;++P){let N=E[P],F=N.start,K=N.count;for(let S=F,L=F+K;S<L;S+=3)v(e.getX(S+0),e.getX(S+1),e.getX(S+2))}let y=new B,A=new B,R=new B,x=new B;function w(P){R.fromBufferAttribute(s,P),x.copy(R);let C=o[P];y.copy(C),y.sub(R.multiplyScalar(R.dot(C))).normalize(),A.crossVectors(x,C);let F=A.dot(c[P])<0?-1:1;a.setXYZW(P,y.x,y.y,y.z,F)}for(let P=0,C=n.count;P<C;++P)l[P]&&w(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new kt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new B,r=new B,a=new B,o=new B,c=new B,l=new B,u=new B,h=new B;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,p),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),o.add(u),c.add(u),l.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)$t.fromBufferAttribute(e,t),$t.normalize(),e.setXYZ(t,$t.x,$t.y,$t.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,h=o.normalized,d=new l.constructor(c.length*u),f=0,p=0;for(let _=0,m=c.length;_<m;_++){o.isInterleavedBufferAttribute?f=c[_]*o.data.stride+o.offset:f=c[_]*u;for(let g=0;g<u;g++)d[p++]=l[f++]}return new kt(d,u,h)}if(this.index===null)return Ve("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,h=l.length;u<h;u++){let d=l[u],f=e(d,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let f=l[h];u.push(f.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Vl=new B,rf=new B,af=new We,Yn=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Vl.subVectors(n,t).cross(rf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Vl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||af.getNormalMatrix(e),s=this.coplanarPoint(Vl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},of=0,Fi=class extends ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:of++}),this.uuid=Vr(),this.name="",this.type="Material",this.blending=Ys,this.side=Wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lr,this.blendDst=Nr,this.blendEquation=Ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=Os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ua,this.stencilZFail=Ua,this.stencilZPass=Ua,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ve(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ve(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Yn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ze().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ze().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var xi=new B,Hl=new B,xa=new B,va=new B,Vs=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xi.copy(this.origin).addScaledVector(this.direction,t),xi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Hl.copy(e).add(t).multiplyScalar(.5),xa.copy(t).sub(e).normalize(),va.copy(this.origin).sub(Hl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(xa),o=va.dot(this.direction),c=-va.dot(xa),l=va.lengthSq(),u=Math.abs(1-a*a),h,d,f,p;if(u>0)if(h=a*c-o,d=a*o-c,p=r*u,h>=0)if(d>=-p)if(d<=p){let _=1/u;h*=_,d*=_,f=h*(h+a*d+2*o)+d*(a*h+d+2*c)+l}else d=r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;else d<=-p?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l):d<=p?(h=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Hl).addScaledVector(xa,d),f}intersectSphere(e,t){if(e.radius<0)return null;xi.subVectors(e.center,this.origin);let n=xi.dot(this.direction),s=xi.dot(xi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,xi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,h=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,_=t.y-a.y,m=t.z-a.z,g=n.x-a.x,v=n.y-a.y,E=n.z-a.z,y=Math.abs(c),A=Math.abs(l),R=Math.abs(u),x,w,P,C,N,F,K,S,L,z,k,j;if(y>=A&&y>=R?(P=c,F=h,L=p,j=g,c>=0?(x=l,w=u,C=d,N=f,K=_,S=m,z=v,k=E):(x=u,w=l,C=f,N=d,K=m,S=_,z=E,k=v)):A>=R?(P=l,F=d,L=_,j=v,l>=0?(x=u,w=c,C=f,N=h,K=m,S=p,z=E,k=g):(x=c,w=u,C=h,N=f,K=p,S=m,z=g,k=E)):(P=u,F=f,L=m,j=E,u>=0?(x=c,w=l,C=h,N=d,K=p,S=_,z=g,k=v):(x=l,w=c,C=d,N=h,K=_,S=p,z=v,k=g)),P===0)return null;let X=x/P,Q=w/P,te=1/P,ce=C-X*F,xe=N-Q*F,$=K-X*L,he=S-Q*L,Se=z-X*j,G=k-Q*j,H=Se*he-G*$,J=ce*G-xe*Se,le=$*xe-he*ce;if(s){if(H<0||J<0||le<0)return null}else if((H<0||J<0||le<0)&&(H>0||J>0||le>0))return null;let pe=H+J+le;if(pe===0)return null;let Re=te*(H*F+J*L+le*j);return(pe>0?Re<0:Re>0)?null:this.at(Re/pe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Oi=class extends Fi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=ac,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Th=new at,ss=new Vs,ya=new Mi,wh=new B,Ma=new B,Sa=new B,ba=new B,Wl=new B,Ta=new B,Ah=new B,wa=new B,ft=class extends Cn{constructor(e=new Lt,t=new Oi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Ta.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],h=r[c];u!==0&&(Wl.fromBufferAttribute(h,e),a?Ta.addScaledVector(Wl,u):Ta.addScaledVector(Wl.sub(t),u))}t.add(Ta)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ya.copy(n.boundingSphere),ya.applyMatrix4(r),ss.copy(e.ray).recast(e.near),!(ya.containsPoint(ss.origin)===!1&&(ss.intersectSphere(ya,wh)===null||ss.origin.distanceToSquared(wh)>(e.far-e.near)**2))&&(Th.copy(r).invert(),ss.copy(e.ray).applyMatrix4(Th),!(n.boundingBox!==null&&ss.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ss)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){let m=d[p],g=a[m.materialIndex],v=Math.max(m.start,f.start),E=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,A=E;y<A;y+=3){let R=o.getX(y),x=o.getX(y+1),w=o.getX(y+2);s=Aa(this,g,e,n,l,u,h,R,x,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){let v=o.getX(m),E=o.getX(m+1),y=o.getX(m+2);s=Aa(this,a,e,n,l,u,h,v,E,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){let m=d[p],g=a[m.materialIndex],v=Math.max(m.start,f.start),E=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,A=E;y<A;y+=3){let R=y,x=y+1,w=y+2;s=Aa(this,g,e,n,l,u,h,R,x,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){let v=m,E=m+1,y=m+2;s=Aa(this,a,e,n,l,u,h,v,E,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function lf(i,e,t,n,s,r,a,o){let c;if(e.side===Ht?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Wi,o),c===null)return null;wa.copy(o),wa.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(wa);return l<t.near||l>t.far?null:{distance:l,point:wa.clone(),object:i}}function Aa(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,Ma),i.getVertexPosition(c,Sa),i.getVertexPosition(l,ba);let u=lf(i,e,t,n,Ma,Sa,ba,Ah);if(u){let h=new B;Ui.getBarycoord(Ah,Ma,Sa,ba,h),s&&(u.uv=Ui.getInterpolatedAttribute(s,o,c,l,h,new ze)),r&&(u.uv1=Ui.getInterpolatedAttribute(r,o,c,l,h,new ze)),a&&(u.normal=Ui.getInterpolatedAttribute(a,o,c,l,h,new B),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new B,materialIndex:0};Ui.getNormal(Ma,Sa,ba,d.normal),u.face=d,u.barycoord=h}return u}var br=class extends mn{constructor(e=null,t=1,n=1,s,r,a,o,c,l=jt,u=jt,h,d){super(null,a,o,c,l,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var oi=class extends kt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ls=new at,Eh=new at,Ea=[],Ch=new ai,cf=new at,ur=new ft,dr=new Mi,os=class extends ft{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new oi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,cf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ai),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ls),Ch.copy(e.boundingBox).applyMatrix4(Ls),this.boundingBox.union(Ch)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ls),dr.copy(e.boundingSphere).applyMatrix4(Ls),this.boundingSphere.union(dr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ur.geometry=this.geometry,ur.material=this.material,ur.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),dr.copy(this.boundingSphere),dr.applyMatrix4(n),e.ray.intersectsSphere(dr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ls),Eh.multiplyMatrices(n,Ls),ur.matrixWorld=Eh,ur.raycast(e,Ea);for(let a=0,o=Ea.length;a<o;a++){let c=Ea[a];c.instanceId=r,c.object=this,t.push(c)}Ea.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new oi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new br(new Float32Array(s*this.count),s,this.count,wo,Gn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},rs=new Mi,hf=new ze(.5,.5),Ca=new B,ls=class{constructor(e=new Yn,t=new Yn,n=new Yn,s=new Yn,r=new Yn,a=new Yn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=zn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],h=r[5],d=r[6],f=r[7],p=r[8],_=r[9],m=r[10],g=r[11],v=r[12],E=r[13],y=r[14],A=r[15];if(s[0].setComponents(l-a,f-u,g-p,A-v).normalize(),s[1].setComponents(l+a,f+u,g+p,A+v).normalize(),s[2].setComponents(l+o,f+h,g+_,A+E).normalize(),s[3].setComponents(l-o,f-h,g-_,A-E).normalize(),n)s[4].setComponents(c,d,m,y).normalize(),s[5].setComponents(l-c,f-d,g-m,A-y).normalize();else if(s[4].setComponents(l-c,f-d,g-m,A-y).normalize(),t===zn)s[5].setComponents(l+c,f+d,g+m,A+y).normalize();else if(t===xr)s[5].setComponents(c,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),rs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),rs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(rs)}intersectsSprite(e){rs.center.set(0,0,0);let t=hf.distanceTo(e.center);return rs.radius=.7071067811865476+t,rs.applyMatrix4(e.matrixWorld),this.intersectsSphere(rs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ca.x=s.normal.x>0?e.max.x:e.min.x,Ca.y=s.normal.y>0?e.max.y:e.min.y,Ca.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ca)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Rh=new at,Ja=class i{constructor(){this.coordinateSystem=zn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Rh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ls),n[s].setFromProjectionMatrix(Rh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ls),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Hs=class extends Fi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},$a=new B,ja=new B,Ph=new at,fr=new Vs,Ra=new Mi,Xl=new B,Ih=new B,Tr=class extends Cn{constructor(e=new Lt,t=new Hs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)$a.fromBufferAttribute(t,s-1),ja.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=$a.distanceTo(ja);e.setAttribute("lineDistance",new ot(n,1))}else Ve("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ra.copy(n.boundingSphere),Ra.applyMatrix4(s),Ra.radius+=r,e.ray.intersectsSphere(Ra)===!1)return;Ph.copy(s).invert(),fr.copy(e.ray).applyMatrix4(Ph);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let _=f,m=p-1;_<m;_+=l){let g=u.getX(_),v=u.getX(_+1),E=Pa(this,e,fr,c,g,v,_);E&&t.push(E)}if(this.isLineLoop){let _=u.getX(p-1),m=u.getX(f),g=Pa(this,e,fr,c,_,m,p-1);g&&t.push(g)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let _=f,m=p-1;_<m;_+=l){let g=Pa(this,e,fr,c,_,_+1,_);g&&t.push(g)}if(this.isLineLoop){let _=Pa(this,e,fr,c,p-1,f,p-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Pa(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if($a.fromBufferAttribute(o,s),ja.fromBufferAttribute(o,r),t.distanceSqToSegment($a,ja,Xl,Ih)>n)return;Xl.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Xl);if(!(l<e.near||l>e.far))return{distance:l,point:Ih.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var wr=class extends mn{constructor(e=[],t=ms,n,s,r,a,o,c,l,u){super(e,t,n,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Bi=class extends mn{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Si=class extends mn{constructor(e,t,n=$n,s,r,a,o=jt,c=jt,l,u=yi,h=1){if(u!==yi&&u!==wi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new zs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ar=class extends Si{constructor(e,t=$n,n=ms,s,r,a=jt,o=jt,c,l=yi){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Er=class extends mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Zn=class i extends Lt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],h=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ot(l,3)),this.setAttribute("normal",new ot(u,3)),this.setAttribute("uv",new ot(h,2));function p(_,m,g,v,E,y,A,R,x,w,P){let C=y/x,N=A/w,F=y/2,K=A/2,S=R/2,L=x+1,z=w+1,k=0,j=0,X=new B;for(let Q=0;Q<z;Q++){let te=Q*N-K;for(let ce=0;ce<L;ce++){let xe=ce*C-F;X[_]=xe*v,X[m]=te*E,X[g]=S,l.push(X.x,X.y,X.z),X[_]=0,X[m]=0,X[g]=R>0?1:-1,u.push(X.x,X.y,X.z),h.push(ce/x),h.push(1-Q/w),k+=1}}for(let Q=0;Q<w;Q++)for(let te=0;te<x;te++){let ce=d+te+L*Q,xe=d+te+L*(Q+1),$=d+(te+1)+L*(Q+1),he=d+(te+1)+L*Q;c.push(ce,xe,he),c.push(xe,$,he),j+=6}o.addGroup(f,j,P),f+=j,d+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},cs=class i extends Lt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],c=[],l=[],u=t/2,h=Math.PI/2*e,d=t,f=2*h+d,p=n*2+r,_=s+1,m=new B,g=new B;for(let v=0;v<=p;v++){let E=0,y=0,A=0,R=0;if(v<=n){let P=v/n,C=P*Math.PI/2;y=-u-e*Math.cos(C),A=e*Math.sin(C),R=-e*Math.cos(C),E=P*h}else if(v<=n+r){let P=(v-n)/r;y=-u+P*t,A=e,R=0,E=h+P*d}else{let P=(v-n-r)/n,C=P*Math.PI/2;y=u+e*Math.sin(C),A=e*Math.cos(C),R=e*Math.sin(C),E=h+d+P*h}let x=Math.max(0,Math.min(1,E/f)),w=0;v===0?w=.5/s:v===p&&(w=-.5/s);for(let P=0;P<=s;P++){let C=P/s,N=C*Math.PI*2,F=Math.sin(N),K=Math.cos(N);g.x=-A*K,g.y=y,g.z=A*F,o.push(g.x,g.y,g.z),m.set(-A*K,R,A*F),m.normalize(),c.push(m.x,m.y,m.z),l.push(C+w,x)}if(v>0){let P=(v-1)*_;for(let C=0;C<s;C++){let N=P+C,F=P+C+1,K=v*_+C,S=v*_+C+1;a.push(N,F,K),a.push(F,S,K)}}}this.setIndex(a),this.setAttribute("position",new ot(o,3)),this.setAttribute("normal",new ot(c,3)),this.setAttribute("uv",new ot(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},zi=class i extends Lt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new B,u=new ze;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let f=n+h/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[d]/e+1)/2,u.y=(a[d+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new ot(a,3)),this.setAttribute("normal",new ot(o,3)),this.setAttribute("uv",new ot(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ki=class i extends Lt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],p=0,_=[],m=n/2,g=0;v(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new ot(h,3)),this.setAttribute("normal",new ot(d,3)),this.setAttribute("uv",new ot(f,2));function v(){let y=new B,A=new B,R=0,x=(t-e)/n;for(let w=0;w<=r;w++){let P=[],C=w/r,N=C*(t-e)+e;for(let F=0;F<=s;F++){let K=F/s,S=K*c+o,L=Math.sin(S),z=Math.cos(S);A.x=N*L,A.y=-C*n+m,A.z=N*z,h.push(A.x,A.y,A.z),y.set(L,x,z).normalize(),d.push(y.x,y.y,y.z),f.push(K,1-C),P.push(p++)}_.push(P)}for(let w=0;w<s;w++)for(let P=0;P<r;P++){let C=_[P][w],N=_[P+1][w],F=_[P+1][w+1],K=_[P][w+1];(e>0||P!==0)&&(u.push(C,N,K),R+=3),(t>0||P!==r-1)&&(u.push(N,F,K),R+=3)}l.addGroup(g,R,0),g+=R}function E(y){let A=p,R=new ze,x=new B,w=0,P=y===!0?e:t,C=y===!0?1:-1;for(let F=1;F<=s;F++)h.push(0,m*C,0),d.push(0,C,0),f.push(.5,.5),p++;let N=p;for(let F=0;F<=s;F++){let S=F/s*c+o,L=Math.cos(S),z=Math.sin(S);x.x=P*z,x.y=m*C,x.z=P*L,h.push(x.x,x.y,x.z),d.push(0,C,0),R.x=L*.5+.5,R.y=z*.5*C+.5,f.push(R.x,R.y),p++}for(let F=0;F<s;F++){let K=A+F,S=N+F;y===!0?u.push(S,S+1,K):u.push(S+1,S,K),w+=3}l.addGroup(g,w,y===!0?1:2),g+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},hs=class i extends ki{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Qa=class i extends Lt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),l(n),u(),this.setAttribute("position",new ot(r,3)),this.setAttribute("normal",new ot(r.slice(),3)),this.setAttribute("uv",new ot(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let E=new B,y=new B,A=new B;for(let R=0;R<t.length;R+=3)f(t[R+0],E),f(t[R+1],y),f(t[R+2],A),c(E,y,A,v)}function c(v,E,y,A){let R=A+1,x=[];for(let w=0;w<=R;w++){x[w]=[];let P=v.clone().lerp(y,w/R),C=E.clone().lerp(y,w/R),N=R-w;for(let F=0;F<=N;F++)F===0&&w===R?x[w][F]=P:x[w][F]=P.clone().lerp(C,F/N)}for(let w=0;w<R;w++)for(let P=0;P<2*(R-w)-1;P++){let C=Math.floor(P/2);P%2===0?(d(x[w][C+1]),d(x[w+1][C]),d(x[w][C])):(d(x[w][C+1]),d(x[w+1][C+1]),d(x[w+1][C]))}}function l(v){let E=new B;for(let y=0;y<r.length;y+=3)E.x=r[y+0],E.y=r[y+1],E.z=r[y+2],E.normalize().multiplyScalar(v),r[y+0]=E.x,r[y+1]=E.y,r[y+2]=E.z}function u(){let v=new B;for(let E=0;E<r.length;E+=3){v.x=r[E+0],v.y=r[E+1],v.z=r[E+2];let y=m(v)/2/Math.PI+.5,A=g(v)/Math.PI+.5;a.push(y,1-A)}p(),h()}function h(){for(let v=0;v<a.length;v+=6){let E=a[v+0],y=a[v+2],A=a[v+4],R=Math.max(E,y,A),x=Math.min(E,y,A);R>.9&&x<.1&&(E<.2&&(a[v+0]+=1),y<.2&&(a[v+2]+=1),A<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,E){let y=v*3;E.x=e[y+0],E.y=e[y+1],E.z=e[y+2]}function p(){let v=new B,E=new B,y=new B,A=new B,R=new ze,x=new ze,w=new ze;for(let P=0,C=0;P<r.length;P+=9,C+=6){v.set(r[P+0],r[P+1],r[P+2]),E.set(r[P+3],r[P+4],r[P+5]),y.set(r[P+6],r[P+7],r[P+8]),R.set(a[C+0],a[C+1]),x.set(a[C+2],a[C+3]),w.set(a[C+4],a[C+5]),A.copy(v).add(E).add(y).divideScalar(3);let N=m(A);_(R,C+0,v,N),_(x,C+2,E,N),_(w,C+4,y,N)}}function _(v,E,y,A){A<0&&v.x===1&&(a[E]=v.x-1),y.x===0&&y.z===0&&(a[E]=A/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var eo=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ve("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let u=n[s],d=n[s+1]-u,f=(a-u)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new ze:new B);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new B,s=[],r=[],a=[],o=new B,c=new at;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new B)}r[0]=new B,a[0]=new B;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(et(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(et(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function Cc(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,u,h){let d=(a-r)/l-(o-r)/(l+u)+(o-a)/u,f=(o-a)/u-(c-a)/(u+h)+(c-o)/h;d*=u,f*=u,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Lh=new B,Nh=new B,ql=new Cc,Yl=new Cc,Kl=new Cc,Cr=class extends eo{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new B){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,u;this.closed||o>0?l=s[(o-1)%r]:(Nh.subVectors(s[0],s[1]).add(s[0]),l=Nh);let h=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Lh.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Lh),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(h),f),_=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),ql.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,p,_,m),Yl.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,p,_,m),Kl.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,p,_,m)}else this.curveType==="catmullrom"&&(ql.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),Yl.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),Kl.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return n.set(ql.calc(c),Yl.calc(c),Kl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new B().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var Ws=class i extends Qa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},bi=class i extends Lt{constructor(e=[new ze(0,-.5),new ze(.5,0),new ze(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=et(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],u=1/t,h=new B,d=new ze,f=new B,p=new B,_=new B,m=0,g=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,f.x=g*1,f.y=-m,f.z=g*0,_.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:_.normalize(),c.push(_.x,_.y,_.z);break;default:m=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),c.push(f.x,f.y,f.z),_.copy(p)}for(let v=0;v<=t;v++){let E=n+v*u*s,y=Math.sin(E),A=Math.cos(E);for(let R=0;R<=e.length-1;R++){h.x=e[R].x*y,h.y=e[R].y,h.z=e[R].x*A,a.push(h.x,h.y,h.z),d.x=v/t,d.y=R/(e.length-1),o.push(d.x,d.y);let x=c[3*R+0]*y,w=c[3*R+1],P=c[3*R+0]*A;l.push(x,w,P)}}for(let v=0;v<t;v++)for(let E=0;E<e.length-1;E++){let y=E+v*e.length,A=y,R=y+e.length,x=y+e.length+1,w=y+1;r.push(A,R,w),r.push(x,w,R)}this.setIndex(r),this.setAttribute("position",new ot(a,3)),this.setAttribute("uv",new ot(o,2)),this.setAttribute("normal",new ot(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Pt=class i extends Lt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,u=c+1,h=e/o,d=t/c,f=[],p=[],_=[],m=[];for(let g=0;g<u;g++){let v=g*d-a;for(let E=0;E<l;E++){let y=E*h-r;p.push(y,-v,0),_.push(0,0,1),m.push(E/o),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let v=0;v<o;v++){let E=v+l*g,y=v+l*(g+1),A=v+1+l*(g+1),R=v+1+l*g;f.push(E,y,R),f.push(y,A,R)}this.setIndex(f),this.setAttribute("position",new ot(p,3)),this.setAttribute("normal",new ot(_,3)),this.setAttribute("uv",new ot(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Vt=class i extends Lt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,u=[],h=new B,d=new B,f=[],p=[],_=[],m=[];for(let g=0;g<=n;g++){let v=[],E=g/n,y=a+E*o,A=e*Math.cos(y),R=Math.sqrt(e*e-A*A),x=0;g===0&&a===0?x=.5/t:g===n&&c===Math.PI&&(x=-.5/t);for(let w=0;w<=t;w++){let P=w/t,C=s+P*r;h.x=-R*Math.cos(C),h.y=A,h.z=R*Math.sin(C),p.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),m.push(P+x,1-E),v.push(l++)}u.push(v)}for(let g=0;g<n;g++)for(let v=0;v<t;v++){let E=u[g][v+1],y=u[g][v],A=u[g+1][v],R=u[g+1][v+1];(g!==0||a>0)&&f.push(E,y,R),(g!==n-1||c<Math.PI)&&f.push(y,A,R)}this.setIndex(f),this.setAttribute("position",new ot(p,3)),this.setAttribute("normal",new ot(_,3)),this.setAttribute("uv",new ot(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Jn=class i extends Lt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],u=[],h=[],d=new B,f=new B,p=new B;for(let _=0;_<=n;_++){let m=a+_/n*o;for(let g=0;g<=s;g++){let v=g/s*r;f.x=(e+t*Math.cos(m))*Math.cos(v),f.y=(e+t*Math.cos(m))*Math.sin(v),f.z=t*Math.sin(m),l.push(f.x,f.y,f.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),p.subVectors(f,d).normalize(),u.push(p.x,p.y,p.z),h.push(g/s),h.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){let g=(s+1)*_+m-1,v=(s+1)*(_-1)+m-1,E=(s+1)*(_-1)+m,y=(s+1)*_+m;c.push(g,v,y),c.push(v,E,y)}this.setIndex(c),this.setAttribute("position",new ot(l,3)),this.setAttribute("normal",new ot(u,3)),this.setAttribute("uv",new ot(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function _s(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Dh(s))s.isRenderTargetTexture?(Ve("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Dh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function hn(i){let e={};for(let t=0;t<i.length;t++){let n=_s(i[t]);for(let s in n)e[s]=n[s]}return e}function Dh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function uf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Rc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}var Su={clone:_s,merge:hn},df=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ff=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Nt=class extends Fi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=df,this.fragmentShader=ff,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_s(e.uniforms),this.uniformsGroups=uf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new je().setHex(s.value);break;case"v2":this.uniforms[n].value=new ze().fromArray(s.value);break;case"v3":this.uniforms[n].value=new B().fromArray(s.value);break;case"v4":this.uniforms[n].value=new bt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new We().fromArray(s.value);break;case"m4":this.uniforms[n].value=new at().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},to=class extends Nt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var no=class extends Fi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ou,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},io=class extends Fi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ns(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ia(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Gi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},so=class extends Gi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jl,endingEnd:Jl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case $l:r=e,o=2*t-n;break;case jl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case $l:a=e,c=2*n-t;break;case jl:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),_=p*p,m=_*p,g=-d*m+2*d*_-d*p,v=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*p+1,E=(-1-f)*m+(1.5+f)*_+.5*p,y=f*m-f*_;for(let A=0;A!==o;++A)r[A]=g*a[u+A]+v*a[l+A]+E*a[c+A]+y*a[h+A];return r}},ro=class extends Gi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==o;++d)r[d]=a[l+d]*h+a[c+d]*u;return r}},ao=class extends Gi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},oo=class extends Gi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(n-t)/(s-t),_=1-p;for(let m=0;m!==o;++m)r[m]=a[l+m]*_+a[c+m]*p;return r}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let _=a[l+p],m=a[c+p],g=f*d+p*2,v=h[g],E=h[g+1],y=e*d+p*2,A=u[y],R=u[y+1],x=mf(n,t,v,A,s);r[p]=bu(x,_,E,R,m)}return r}};function bu(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function pf(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function mf(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=bu(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=pf(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Rn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ns(t,this.TimeBufferType),this.values=Ns(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ns(e.times,Array),values:Ns(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ia(e.settings)&&(n.settings={inTangents:Ns(e.settings.inTangents,Array),outTangents:Ns(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ao(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ro(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new so(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new oo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case mr:t=this.InterpolantFactoryMethodDiscrete;break;case Xa:t=this.InterpolantFactoryMethodLinear;break;case Da:t=this.InterpolantFactoryMethodSmooth;break;case Zl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ve("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mr;case this.InterpolantFactoryMethodLinear:return Xa;case this.InterpolantFactoryMethodSmooth:return Da;case this.InterpolantFactoryMethodBezier:return Zl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ia(this.settings)&&(Uh(this.settings.inTangents,e),Uh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ia(this.settings)&&(Fh(this.settings.inTangents,e),Fh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(He("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(He("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){He("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){He("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Gd(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){He("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Da,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(s)c=!0;else{let h=o*n,d=h-n,f=h+n;for(let p=0;p!==n;++p){let _=t[h+p];if(_!==t[d+p]||_!==t[f+p]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ia(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Uh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Fh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Rn.prototype.ValueTypeName="";Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=Xa;var Vi=class extends Rn{constructor(e,t,n){super(e,t,n)}};Vi.prototype.ValueTypeName="bool";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=mr;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var lo=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}};lo.prototype.ValueTypeName="color";var co=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}};co.prototype.ValueTypeName="number";var ho=class extends Gi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let u=l+o;l!==u;l+=4)Gt.slerpFlat(r,0,a,l-o,a,l,c);return r}},Rr=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ho(this.times,this.values,this.getValueSize(),e)}};Rr.prototype.ValueTypeName="quaternion";Rr.prototype.InterpolantFactoryMethodSmooth=void 0;var Hi=class extends Rn{constructor(e,t,n){super(e,t,n)}};Hi.prototype.ValueTypeName="string";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=mr;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var uo=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}};uo.prototype.ValueTypeName="vector";var fo=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let f=l[h],p=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Tu=new fo,po=class{constructor(e){this.manager=e!==void 0?e:Tu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};po.DEFAULT_MATERIAL_NAME="__DEFAULT";var La=new B,Na=new Gt,ii=new B,us=class extends Cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new at,this.projectionMatrix=new at,this.projectionMatrixInverse=new at,this.coordinateSystem=zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(La,Na,ii),ii.x===1&&ii.y===1&&ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(La,Na,ii.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(La,Na,ii),ii.x===1&&ii.y===1&&ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(La,Na,ii.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Di=new B,Oh=new ze,Bh=new ze,pn=class extends us{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=qa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Tl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qa*2*Math.atan(Math.tan(Tl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Di.x,Di.y).multiplyScalar(-e/Di.z),Di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Di.x,Di.y).multiplyScalar(-e/Di.z)}getViewSize(e,t){return this.getViewBounds(e,Oh,Bh),t.subVectors(Bh,Oh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Tl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var mo=class extends us{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var ds=class extends Lt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Ds=-90,Us=1,Xs=class extends Cn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new pn(Ds,Us,e,t);s.layers=this.layers,this.add(s);let r=new pn(Ds,Us,e,t);r.layers=this.layers,this.add(r);let a=new pn(Ds,Us,e,t);a.layers=this.layers,this.add(a);let o=new pn(Ds,Us,e,t);o.layers=this.layers,this.add(o);let c=new pn(Ds,Us,e,t);c.layers=this.layers,this.add(c);let l=new pn(Ds,Us,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===xr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},go=class extends pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Pc="\\[\\]\\.:\\/",gf=new RegExp("["+Pc+"]","g"),Ic="[^"+Pc+"]",_f="[^"+Pc.replace("\\.","")+"]",xf=/((?:WC+[\/:])*)/.source.replace("WC",Ic),vf=/(WCOD+)?/.source.replace("WCOD",_f),yf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ic),Mf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ic),Sf=new RegExp("^"+xf+vf+yf+Mf+"$"),bf=["material","materials","bones","map"],Ql=class{constructor(e,t,n){let s=n||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},St=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(gf,"")}static parseTrackName(e){let t=Sf.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);bf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ve("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){He("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){He("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){He("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){He("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){He("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){He("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){He("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;He("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){He("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){He("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=Ql;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Y_=new Float32Array(1);var zh=new at,Pr=class{constructor(e,t,n=0,s=1/0){this.ray=new Vs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ks,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):He("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return zh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(zh),this}intersectObject(e,t=!0,n=[]){return ec(e,this,n,t),n.sort(kh),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)ec(e[s],this,n,t);return n.sort(kh),n}};function kh(i,e){return i.distance-e.distance}function ec(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)ec(r[a],e,t,!0)}}var tc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Lc(i,e,t,n){let s=Tf(n);switch(t){case vc:return i*e;case wo:return i*e/s.components*s.byteLength;case Ao:return i*e/s.components*s.byteLength;case qi:return i*e*2/s.components*s.byteLength;case Eo:return i*e*2/s.components*s.byteLength;case yc:return i*e*3/s.components*s.byteLength;case Qn:return i*e*4/s.components*s.byteLength;case Co:return i*e*4/s.components*s.byteLength;case Ur:case Fr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Or:case Br:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Po:case Lo:return Math.max(i,16)*Math.max(e,8)/4;case Ro:case Io:return Math.max(i,8)*Math.max(e,8)/2;case No:case Do:case Fo:case Oo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Uo:case zr:case Bo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ko:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Go:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Vo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ho:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Wo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Xo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case qo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Yo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ko:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Zo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Jo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case $o:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case jo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Qo:case el:case tl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case nl:case il:return Math.ceil(i/4)*Math.ceil(e/4)*8;case kr:case sl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Tf(i){switch(i){case Pn:case mc:return{byteLength:1,components:1};case Zs:case gc:case jn:return{byteLength:2,components:1};case bo:case To:return{byteLength:2,components:4};case $n:case So:case Gn:return{byteLength:4,components:1};case _c:case xc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ve("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function qu(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Lf(i){let e=new WeakMap;function t(o,c){let l=o.array,u=o.usage,h=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,u),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,o),h.length===0)i.bufferSubData(l,0,u);else{h.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<h.length;f++){let p=h[d],_=h[f];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++d,h[d]=_)}h.length=d+1;for(let f=0,p=h.length;f<p;f++){let _=h[f];i.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Nf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Df=`#ifdef USE_ALPHAHASH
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
#endif`,Uf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ff=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Of=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zf=`#ifdef USE_AOMAP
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
#endif`,kf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gf=`#ifdef USE_BATCHING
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
#endif`,Vf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qf=`#ifdef USE_IRIDESCENCE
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
#endif`,Yf=`#ifdef USE_BUMPMAP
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
#endif`,Kf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$f=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Qf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ep=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,tp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,np=`#define PI 3.141592653589793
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
} // validated`,ip=`vec3 transformedNormal = objectNormal;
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
#endif`,sp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ap=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,op=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lp="gl_FragColor = linearToOutputTexel( gl_FragColor );",cp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hp=`#ifdef USE_ENVMAP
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
#endif`,up=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,dp=`#ifdef USE_ENVMAP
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
#endif`,fp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pp=`#ifdef USE_ENVMAP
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
#endif`,mp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_p=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vp=`#ifdef USE_GRADIENTMAP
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
}`,yp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Tp=`#ifdef USE_ENVMAP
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
#endif`,wp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ep=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rp=`PhysicalMaterial material;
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
#endif`,Pp=`uniform sampler2D dfgLUT;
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
}`,Ip=`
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
#endif`,Lp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Np=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Up=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Op=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vp=`#if defined( USE_POINTS_UV )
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
#endif`,Hp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Yp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kp=`#ifdef USE_MORPHTARGETS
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
#endif`,Zp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$p=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,em=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,tm=`#ifdef USE_NORMALMAP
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
#endif`,nm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,im=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,am=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,om=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,um=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_m=`float getShadowMask() {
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
}`,xm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vm=`#ifdef USE_SKINNING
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
#endif`,ym=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mm=`#ifdef USE_SKINNING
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
#endif`,Sm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Am=`#ifdef USE_TRANSMISSION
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
#endif`,Em=`#ifdef USE_TRANSMISSION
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
#endif`,Cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Im=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Lm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Nm=`uniform sampler2D t2D;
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
}`,Dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Um=`uniform float backgroundBlurriness;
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
}`,Fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Om=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bm=`#include <common>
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
}`,zm=`#if DEPTH_PACKING == 3200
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
}`,km=`#define DISTANCE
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
}`,Gm=`#define DISTANCE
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
}`,Vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wm=`uniform float scale;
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
}`,Xm=`uniform vec3 diffuse;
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
}`,qm=`#include <common>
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
}`,Ym=`uniform vec3 diffuse;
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
}`,Km=`#define LAMBERT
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
}`,Zm=`#define LAMBERT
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
}`,Jm=`#define MATCAP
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
}`,$m=`#define MATCAP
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
}`,jm=`#define NORMAL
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
}`,Qm=`#define NORMAL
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
}`,e0=`#define PHONG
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
}`,t0=`#define PHONG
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
}`,n0=`#define STANDARD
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
}`,i0=`#define STANDARD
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
}`,s0=`#define TOON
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
}`,r0=`#define TOON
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
}`,a0=`uniform float size;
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
}`,o0=`uniform vec3 diffuse;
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
}`,l0=`#include <common>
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
}`,c0=`uniform vec3 color;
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
}`,h0=`uniform float rotation;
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
}`,u0=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:Nf,alphahash_pars_fragment:Df,alphamap_fragment:Uf,alphamap_pars_fragment:Ff,alphatest_fragment:Of,alphatest_pars_fragment:Bf,aomap_fragment:zf,aomap_pars_fragment:kf,batching_pars_vertex:Gf,batching_vertex:Vf,begin_vertex:Hf,beginnormal_vertex:Wf,bsdfs:Xf,iridescence_fragment:qf,bumpmap_pars_fragment:Yf,clipping_planes_fragment:Kf,clipping_planes_pars_fragment:Zf,clipping_planes_pars_vertex:Jf,clipping_planes_vertex:$f,color_fragment:jf,color_pars_fragment:Qf,color_pars_vertex:ep,color_vertex:tp,common:np,defaultnormal_vertex:ip,displacementmap_pars_vertex:sp,displacementmap_vertex:rp,emissivemap_fragment:ap,emissivemap_pars_fragment:op,colorspace_fragment:lp,colorspace_pars_fragment:cp,envmap_fragment:hp,envmap_common_pars_fragment:up,envmap_pars_fragment:dp,envmap_pars_vertex:fp,envmap_physical_pars_fragment:Tp,envmap_vertex:pp,fog_vertex:mp,fog_pars_vertex:gp,fog_fragment:_p,fog_pars_fragment:xp,gradientmap_pars_fragment:vp,lightmap_pars_fragment:yp,lights_lambert_fragment:Mp,lights_lambert_pars_fragment:Sp,lights_pars_begin:bp,lights_toon_fragment:wp,lights_toon_pars_fragment:Ap,lights_phong_fragment:Ep,lights_phong_pars_fragment:Cp,lights_physical_fragment:Rp,lights_physical_pars_fragment:Pp,lights_fragment_begin:Ip,lights_fragment_maps:Lp,lights_fragment_end:Np,lightprobes_pars_fragment:Dp,logdepthbuf_fragment:Up,logdepthbuf_pars_fragment:Fp,logdepthbuf_pars_vertex:Op,logdepthbuf_vertex:Bp,map_fragment:zp,map_pars_fragment:kp,map_particle_fragment:Gp,map_particle_pars_fragment:Vp,metalnessmap_fragment:Hp,metalnessmap_pars_fragment:Wp,morphinstance_vertex:Xp,morphcolor_vertex:qp,morphnormal_vertex:Yp,morphtarget_pars_vertex:Kp,morphtarget_vertex:Zp,normal_fragment_begin:Jp,normal_fragment_maps:$p,normal_pars_fragment:jp,normal_pars_vertex:Qp,normal_vertex:em,normalmap_pars_fragment:tm,clearcoat_normal_fragment_begin:nm,clearcoat_normal_fragment_maps:im,clearcoat_pars_fragment:sm,iridescence_pars_fragment:rm,opaque_fragment:am,packing:om,premultiplied_alpha_fragment:lm,project_vertex:cm,dithering_fragment:hm,dithering_pars_fragment:um,roughnessmap_fragment:dm,roughnessmap_pars_fragment:fm,shadowmap_pars_fragment:pm,shadowmap_pars_vertex:mm,shadowmap_vertex:gm,shadowmask_pars_fragment:_m,skinbase_vertex:xm,skinning_pars_vertex:vm,skinning_vertex:ym,skinnormal_vertex:Mm,specularmap_fragment:Sm,specularmap_pars_fragment:bm,tonemapping_fragment:Tm,tonemapping_pars_fragment:wm,transmission_fragment:Am,transmission_pars_fragment:Em,uv_pars_fragment:Cm,uv_pars_vertex:Rm,uv_vertex:Pm,worldpos_vertex:Im,background_vert:Lm,background_frag:Nm,backgroundCube_vert:Dm,backgroundCube_frag:Um,cube_vert:Fm,cube_frag:Om,depth_vert:Bm,depth_frag:zm,distance_vert:km,distance_frag:Gm,equirect_vert:Vm,equirect_frag:Hm,linedashed_vert:Wm,linedashed_frag:Xm,meshbasic_vert:qm,meshbasic_frag:Ym,meshlambert_vert:Km,meshlambert_frag:Zm,meshmatcap_vert:Jm,meshmatcap_frag:$m,meshnormal_vert:jm,meshnormal_frag:Qm,meshphong_vert:e0,meshphong_frag:t0,meshphysical_vert:n0,meshphysical_frag:i0,meshtoon_vert:s0,meshtoon_frag:r0,points_vert:a0,points_frag:o0,shadow_vert:l0,shadow_frag:c0,sprite_vert:h0,sprite_frag:u0},Ee={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},hi={basic:{uniforms:hn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:hn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new je(0)},envMapIntensity:{value:1}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:hn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:hn([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:hn([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new je(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:hn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:hn([Ee.points,Ee.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:hn([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:hn([Ee.common,Ee.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:hn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:hn([Ee.sprite,Ee.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distance:{uniforms:hn([Ee.common,Ee.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distance_vert,fragmentShader:$e.distance_frag},shadow:{uniforms:hn([Ee.lights,Ee.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};hi.physical={uniforms:hn([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new We},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};var rl={r:0,b:0,g:0},d0=new at,Yu=new We;Yu.set(-1,0,0,0,1,0,0,0,1);function f0(i,e,t,n,s,r){let a=new je(0),o=s===!0?0:1,c,l,u=null,h=0,d=null;function f(v){let E=v.isScene===!0?v.background:null;if(E&&E.isTexture){let y=v.backgroundBlurriness>0;E=e.get(E,y)}return E}function p(v){let E=!1,y=f(v);y===null?m(a,o):y&&y.isColor&&(m(y,1),E=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(v,E){let y=f(E);y&&y.isCubeTexture?(l===void 0&&(l=new ft(new Zn(1,1,1),new Nt({name:"BackgroundCubeMaterial",uniforms:_s(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:Ht,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(A,R,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(d0.makeRotationFromEuler(E.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Yu),l.material.toneMapped=rt.getTransfer(y.colorSpace)!==dt,(u!==y||h!==y.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,h=y.version,d=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new ft(new Pt(2,2),new Nt({name:"BackgroundMaterial",uniforms:_s(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:Wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=rt.getTransfer(y.colorSpace)!==dt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||h!==y.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,h=y.version,d=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function m(v,E){v.getRGB(rl,Rc(i)),t.buffers.color.setClear(rl.r,rl.g,rl.b,E,r)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,E=1){a.set(v),o=E,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,m(a,o)},render:p,addToRenderList:_,dispose:g}}function p0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(N,F,K,S,L){let z=!1,k=h(N,S,K,F);r!==k&&(r=k,l(r.object)),z=f(N,S,K,L),z&&p(N,S,K,L),L!==null&&e.update(L,i.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,y(N,F,K,S),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function c(){return i.createVertexArray()}function l(N){return i.bindVertexArray(N)}function u(N){return i.deleteVertexArray(N)}function h(N,F,K,S){let L=S.wireframe===!0,z=n[F.id];z===void 0&&(z={},n[F.id]=z);let k=N.isInstancedMesh===!0?N.id:0,j=z[k];j===void 0&&(j={},z[k]=j);let X=j[K.id];X===void 0&&(X={},j[K.id]=X);let Q=X[L];return Q===void 0&&(Q=d(c()),X[L]=Q),Q}function d(N){let F=[],K=[],S=[];for(let L=0;L<t;L++)F[L]=0,K[L]=0,S[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:K,attributeDivisors:S,object:N,attributes:{},index:null}}function f(N,F,K,S){let L=r.attributes,z=F.attributes,k=0,j=K.getAttributes();for(let X in j)if(j[X].location>=0){let te=L[X],ce=z[X];if(ce===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(ce=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(ce=N.instanceColor)),te===void 0||te.attribute!==ce||ce&&te.data!==ce.data)return!0;k++}return r.attributesNum!==k||r.index!==S}function p(N,F,K,S){let L={},z=F.attributes,k=0,j=K.getAttributes();for(let X in j)if(j[X].location>=0){let te=z[X];te===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(te=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(te=N.instanceColor));let ce={};ce.attribute=te,te&&te.data&&(ce.data=te.data),L[X]=ce,k++}r.attributes=L,r.attributesNum=k,r.index=S}function _(){let N=r.newAttributes;for(let F=0,K=N.length;F<K;F++)N[F]=0}function m(N){g(N,0)}function g(N,F){let K=r.newAttributes,S=r.enabledAttributes,L=r.attributeDivisors;K[N]=1,S[N]===0&&(i.enableVertexAttribArray(N),S[N]=1),L[N]!==F&&(i.vertexAttribDivisor(N,F),L[N]=F)}function v(){let N=r.newAttributes,F=r.enabledAttributes;for(let K=0,S=F.length;K<S;K++)F[K]!==N[K]&&(i.disableVertexAttribArray(K),F[K]=0)}function E(N,F,K,S,L,z,k){k===!0?i.vertexAttribIPointer(N,F,K,L,z):i.vertexAttribPointer(N,F,K,S,L,z)}function y(N,F,K,S){_();let L=S.attributes,z=K.getAttributes(),k=F.defaultAttributeValues;for(let j in z){let X=z[j];if(X.location>=0){let Q=L[j];if(Q===void 0&&(j==="instanceMatrix"&&N.instanceMatrix&&(Q=N.instanceMatrix),j==="instanceColor"&&N.instanceColor&&(Q=N.instanceColor)),Q!==void 0){let te=Q.normalized,ce=Q.itemSize,xe=e.get(Q);if(xe===void 0)continue;let $=xe.buffer,he=xe.type,Se=xe.bytesPerElement,G=he===i.INT||he===i.UNSIGNED_INT||Q.gpuType===So;if(Q.isInterleavedBufferAttribute){let H=Q.data,J=H.isInterleavedBuffer===!0?H.stride:H.itemSize,le=Q.offset;if(H.isInstancedInterleavedBuffer||H.isInstancedBufferAttribute){for(let pe=0;pe<X.locationSize;pe++)g(X.location+pe,H.meshPerAttribute);N.isInstancedMesh!==!0&&S._maxInstanceCount===void 0&&(S._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let pe=0;pe<X.locationSize;pe++)m(X.location+pe);i.bindBuffer(i.ARRAY_BUFFER,$);for(let pe=0;pe<X.locationSize;pe++)E(X.location+pe,ce/X.locationSize,he,te,J*Se,(le+ce/X.locationSize*pe)*Se,G)}else{if(Q.isInstancedBufferAttribute){for(let H=0;H<X.locationSize;H++)g(X.location+H,Q.meshPerAttribute);N.isInstancedMesh!==!0&&S._maxInstanceCount===void 0&&(S._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let H=0;H<X.locationSize;H++)m(X.location+H);i.bindBuffer(i.ARRAY_BUFFER,$);for(let H=0;H<X.locationSize;H++)E(X.location+H,ce/X.locationSize,he,te,ce*Se,ce/X.locationSize*H*Se,G)}}else if(k!==void 0){let te=k[j];if(te!==void 0)switch(te.length){case 2:i.vertexAttrib2fv(X.location,te);break;case 3:i.vertexAttrib3fv(X.location,te);break;case 4:i.vertexAttrib4fv(X.location,te);break;default:i.vertexAttrib1fv(X.location,te)}}}}v()}function A(){P();for(let N in n){let F=n[N];for(let K in F){let S=F[K];for(let L in S){let z=S[L];for(let k in z)u(z[k].object),delete z[k];delete S[L]}}delete n[N]}}function R(N){if(n[N.id]===void 0)return;let F=n[N.id];for(let K in F){let S=F[K];for(let L in S){let z=S[L];for(let k in z)u(z[k].object),delete z[k];delete S[L]}}delete n[N.id]}function x(N){for(let F in n){let K=n[F];for(let S in K){let L=K[S];if(L[N.id]===void 0)continue;let z=L[N.id];for(let k in z)u(z[k].object),delete z[k];delete L[N.id]}}}function w(N){for(let F in n){let K=n[F],S=N.isInstancedMesh===!0?N.id:0,L=K[S];if(L!==void 0){for(let z in L){let k=L[z];for(let j in k)u(k[j].object),delete k[j];delete L[z]}delete K[S],Object.keys(K).length===0&&delete n[F]}}}function P(){C(),a=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:R,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function m0(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let d=0;for(let f=0;f<u;f++)d+=l[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function g0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Qn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let w=x===jn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Pn&&x!==Gn&&!w&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(Ve("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ve("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ve("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),R=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:y,maxSamples:A,samples:R}}function _0(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Yn,o=new We,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let p=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,g=i.get(h);if(!s||p===null||p.length===0||r&&!m)r?u(null):l();else{let v=r?0:n,E=v*4,y=g.clippingState||null;c.value=y,y=u(p,d,E,f);for(let A=0;A!==E;++A)y[A]=t[A];g.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,p){let _=h!==null?h.length:0,m=null;if(_!==0){if(m=c.value,p!==!0||m===null){let g=f+_*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let E=0,y=f;E!==_;++E,y+=4)a.copy(h[E]).applyMatrix4(v,o),a.normal.toArray(m,y),m[y+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var Xr=class extends gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new wr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Zn(5,5,5),r=new Nt({name:"CubemapFromEquirect",uniforms:_s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ht,blending:fs});r.uniforms.tEquirect.value=t;let a=new ft(s,r),o=t.minFilter;return t.minFilter===kn&&(t.minFilter=tn),new Xs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},wu=256,x0=3,v0=20,Ku=256,Zu=16,y0=3,M0=new B,S0=new je,ol=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Xs(1,10,null),this._boxMesh=new ft(new Zn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=M0}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,p=c.autoClearStencil,_=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(e.background=c.getClearColor(S0));let m=new Xs(n,s,u);return m.position.copy(o),m.update(c,e),c.autoClear=h,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=p,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Eu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(wu,yu(e))}_fromTexture(e,t){e.mapping===ms||e.mapping===Ks?this._setSize(e.image.length===0?wu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Au(e,!1,!1),n=Math.log2(e)-x0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Au(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ms||e.mapping===Ks?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cu()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Eu()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=b0(),this._integrationMaterial=T0());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Zu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-y0)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(Ku*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=w0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Au(i,e,t){return new Xr(i,{minFilter:kn,generateMipmaps:e,type:jn,colorSpace:gr,depthBuffer:t})}function qr(i,e,t){return new Nt({name:i,uniforms:e,vertexShader:$e.cube_vert,fragmentShader:t,side:Ht,blending:fs,depthTest:!1,depthWrite:!1})}function b0(){return qr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ku}u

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
	`)}function T0(){return qr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Zu}},`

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
	`)}function w0(){return qr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${v0}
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
	`)}function Eu(){return qr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Cu(){return qr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function A0(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===vo||f===yo)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let _=new Xr(p.height);return _.fromEquirectangularTexture(i,d),e.set(d,_),d.addEventListener("dispose",l),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===vo||f===yo,_=f===ms||f===Ks;if(p||_){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new ol(i)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let v=d.image;return p&&v&&v.height>0||_&&v&&c(v)?(n===null&&(n=new ol(i)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function o(d,f){return f===vo?d.mapping=ms:f===yo&&(d.mapping=Ks),d}function c(d){let f=0,p=6;for(let _=0;_<p;_++)d[_]!==void 0&&f++;return f===p}function l(d){let f=d.target;f.removeEventListener("dispose",l);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function E0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&pr("WebGLRenderer: "+n+" extension not supported."),s}}}function C0(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let _=r.get(p);_&&(e.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function u(p){let _=p.attributes;for(let m in _)e.update(_[m],i.ARRAY_BUFFER)}function h(p){let _=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=_!==null?_.array.length:m.array.length/3-1,E=m.count>=65535?Sr:Mr,y=new E(Math.ceil(v/3)*6,1),A=y.array;if(_!==null){let x=_.array;g=_.version;for(let w=0,P=0;w<v;w+=3){let C=x[w+0],N=x[w+1],F=x[w+2];A[P++]=C,A[P++]=N,A[P++]=N,A[P++]=F,A[P++]=F,A[P++]=C}}else{g=m.version;for(let x=0,w=0;x<v;x+=3){let P=x+0,C=x+1,N=x+2;A[w++]=P,A[w++]=C,A[w++]=C,A[w++]=N,A[w++]=N,A[w++]=P}}y.version=g;let R=r.get(p);R&&e.remove(R),r.set(p,y)}function d(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&h(p)}else h(p);return r.get(p)}function f(){for(let p in s){let _=s[p].deref();_!==void 0&&c(_)}}return{get:l,update:u,getWireframeAttribute:d,dispose:f}}function R0(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,d){i.drawElements(n,d,r,h*a),t.update(d,n,1)}function l(h,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,h*a,f),t.update(d,n,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,f);let _=0;for(let m=0;m<f;m++)_+=d[m];t.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function P0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:He("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function I0(i,e,t){let n=new WeakMap,s=new bt;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==h){let P=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],E=0;f===!0&&(E=1),p===!0&&(E=2),_===!0&&(E=3);let y=o.attributes.position.count*E,A=1;y>e.maxTextureSize&&(A=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let R=new Float32Array(y*A*4*h),x=new yr(R,y,A,h);x.type=Gn,x.needsUpdate=!0;let w=E*4;for(let C=0;C<h;C++){let N=m[C],F=g[C],K=v[C],S=y*A*4*C;for(let L=0;L<N.count;L++){let z=L*w;f===!0&&(s.fromBufferAttribute(N,L),R[S+z+0]=s.x,R[S+z+1]=s.y,R[S+z+2]=s.z,R[S+z+3]=0),p===!0&&(s.fromBufferAttribute(F,L),R[S+z+4]=s.x,R[S+z+5]=s.y,R[S+z+6]=s.z,R[S+z+7]=0),_===!0&&(s.fromBufferAttribute(K,L),R[S+z+8]=s.x,R[S+z+9]=s.y,R[S+z+10]=s.z,R[S+z+11]=K.itemSize===4?s.w:1)}}d={count:h,texture:x,size:new ze(y,A)},n.set(o,d),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];let p=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function L0(i,e,t,n,s){let r=new WeakMap;function a(l){let u=s.render.frame,h=l.geometry,d=e.get(l,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function o(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var N0={[oc]:"LINEAR_TONE_MAPPING",[lc]:"REINHARD_TONE_MAPPING",[cc]:"CINEON_TONE_MAPPING",[hc]:"ACES_FILMIC_TONE_MAPPING",[dc]:"AGX_TONE_MAPPING",[fc]:"NEUTRAL_TONE_MAPPING",[uc]:"CUSTOM_TONE_MAPPING"};function D0(i,e,t,n,s,r){let a=new gn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,u=new Lt;u.setAttribute("position",new ot([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ot([0,2,0,0,2,0],2));let h=new to({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ft(u,h),f=new mo(-1,1,1,-1,0,1),p=null,_=null,m=!1,g,v=null,E=[],y=!1;this.setSize=function(A,R){a.setSize(A,R),o!==null&&o.setSize(A,R),c!==null&&c.setSize(A,R);for(let x=0;x<E.length;x++){let w=E[x];w.setSize&&w.setSize(A,R)}},this.setEffects=function(A){E=A,y=E.length>0&&E[0].isRenderPass===!0;let R=a.width,x=a.height;E.length>0&&o===null&&(o=new gn(R,x,{type:jn,depthBuffer:!1,stencilBuffer:!1}),c=new gn(R,x,{type:jn,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&E.some(P=>P.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&l===null&&(l=new Si(R,x),r===!0&&(l.format=wi,l.type=gs)),a.dispose(),a.depthTexture=w?l:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let P=0;P<E.length;P++){let C=E[P];C.setSize&&C.setSize(R,x),w&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(l)}},this.begin=function(A,R){if(m||A.toneMapping===li&&E.length===0)return!1;if(v=R,R!==null){let x=R.width,w=R.height;(a.width!==x||a.height!==w)&&this.setSize(x,w)}return y===!1&&A.setRenderTarget(a),g=A.toneMapping,A.toneMapping=li,!0},this.hasRenderPass=function(){return y},this.end=function(A,R){A.toneMapping=g,m=!0;let x=a,w=o;for(let P=0;P<E.length;P++){let C=E[P];C.enabled!==!1&&(C.render(A,w,x,R),C.needsSwap!==!1&&(x=w,w=w===o?c:o))}if(p!==A.outputColorSpace||_!==A.toneMapping){p=A.outputColorSpace,_=A.toneMapping,h.defines={},rt.getTransfer(p)===dt&&(h.defines.SRGB_TRANSFER="");let P=N0[_];P&&(h.defines[P]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=x.texture,A.setRenderTarget(v),A.render(d,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var Ju=new mn,$u=new Si(1,1),ju=new Ar(1),Qu=new yr,ed=new Za,td=new wr,Ru=[],Pu=[],Iu=new Float32Array(16),Lu=new Float32Array(9),Nu=new Float32Array(4);function $s(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Ru[s];if(r===void 0&&(r=new Float32Array(s),Ru[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Wt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Xt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function cl(i,e){let t=Pu[e];t===void 0&&(t=new Int32Array(e),Pu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function U0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function F0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2fv(this.addr,e),Xt(t,e)}}function O0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Wt(t,e))return;i.uniform3fv(this.addr,e),Xt(t,e)}}function B0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4fv(this.addr,e),Xt(t,e)}}function z0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;Nu.set(n),i.uniformMatrix2fv(this.addr,!1,Nu),Xt(t,n)}}function k0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;Lu.set(n),i.uniformMatrix3fv(this.addr,!1,Lu),Xt(t,n)}}function G0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;Iu.set(n),i.uniformMatrix4fv(this.addr,!1,Iu),Xt(t,n)}}function V0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function H0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2iv(this.addr,e),Xt(t,e)}}function W0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;i.uniform3iv(this.addr,e),Xt(t,e)}}function X0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4iv(this.addr,e),Xt(t,e)}}function q0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Y0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2uiv(this.addr,e),Xt(t,e)}}function K0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;i.uniform3uiv(this.addr,e),Xt(t,e)}}function Z0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4uiv(this.addr,e),Xt(t,e)}}function hl(i){return i.version===0&&(i.compareFunction=Tc,i.needsUpdate=!0),i}function J0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=hl($u):r=Ju,t.setTexture2D(e||r,s)}function $0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ed,s)}function j0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=hl(ju):r=td,t.setTextureCube(e||r,s)}function Q0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Qu,s)}function eg(i){switch(i){case 5126:return U0;case 35664:return F0;case 35665:return O0;case 35666:return B0;case 35674:return z0;case 35675:return k0;case 35676:return G0;case 5124:case 35670:return V0;case 35667:case 35671:return H0;case 35668:case 35672:return W0;case 35669:case 35673:return X0;case 5125:return q0;case 36294:return Y0;case 36295:return K0;case 36296:return Z0;case 35678:case 36198:case 36298:case 36306:case 35682:return J0;case 35679:case 36299:case 36307:return $0;case 35680:case 36300:case 36308:case 36293:return j0;case 36289:case 36303:case 36311:case 36292:return Q0}}function tg(i,e){i.uniform1fv(this.addr,e)}function ng(i,e){let t=$s(e,this.size,2);i.uniform2fv(this.addr,t)}function ig(i,e){let t=$s(e,this.size,3);i.uniform3fv(this.addr,t)}function sg(i,e){let t=$s(e,this.size,4);i.uniform4fv(this.addr,t)}function rg(i,e){let t=$s(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ag(i,e){let t=$s(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function og(i,e){let t=$s(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function lg(i,e){i.uniform1iv(this.addr,e)}function cg(i,e){i.uniform2iv(this.addr,e)}function hg(i,e){i.uniform3iv(this.addr,e)}function ug(i,e){i.uniform4iv(this.addr,e)}function dg(i,e){i.uniform1uiv(this.addr,e)}function fg(i,e){i.uniform2uiv(this.addr,e)}function pg(i,e){i.uniform3uiv(this.addr,e)}function mg(i,e){i.uniform4uiv(this.addr,e)}function gg(i,e,t){let n=this.cache,s=e.length,r=cl(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=hl($u):a=Ju;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function _g(i,e,t){let n=this.cache,s=e.length,r=cl(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||ed,r[a])}function xg(i,e,t){let n=this.cache,s=e.length,r=cl(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=hl(ju):a=td;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function vg(i,e,t){let n=this.cache,s=e.length,r=cl(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Qu,r[a])}function yg(i){switch(i){case 5126:return tg;case 35664:return ng;case 35665:return ig;case 35666:return sg;case 35674:return rg;case 35675:return ag;case 35676:return og;case 5124:case 35670:return lg;case 35667:case 35671:return cg;case 35668:case 35672:return hg;case 35669:case 35673:return ug;case 5125:return dg;case 36294:return fg;case 36295:return pg;case 36296:return mg;case 35678:case 36198:case 36298:case 36306:case 35682:return gg;case 35679:case 36299:case 36307:return _g;case 35680:case 36300:case 36308:case 36293:return xg;case 36289:case 36303:case 36311:case 36292:return vg}}var Uc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=eg(t.type)}},Fc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=yg(t.type)}},Oc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Nc=/(\w+)(\])?(\[|\.)?/g;function Du(i,e){i.seq.push(e),i.map[e.id]=e}function Mg(i,e,t){let n=i.name,s=n.length;for(Nc.lastIndex=0;;){let r=Nc.exec(n),a=Nc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Du(t,l===void 0?new Uc(o,i,e):new Fc(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new Oc(o),Du(t,h)),t=h}}}var Js=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);Mg(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Uu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Sg=37297,bg=0;function Tg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Fu=new We;function wg(i){rt._getMatrix(Fu,rt.workingColorSpace,i);let e=`mat3( ${Fu.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(i)){case _r:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return Ve("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ou(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Tg(i.getShaderSource(e),o)}else return r}function Ag(i,e){let t=wg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Eg={[oc]:"Linear",[lc]:"Reinhard",[cc]:"Cineon",[hc]:"ACESFilmic",[dc]:"AgX",[fc]:"Neutral",[uc]:"Custom"};function Cg(i,e){let t=Eg[e];return t===void 0?(Ve("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var al=new B;function Rg(){rt.getLuminanceCoefficients(al);let i=al.x.toFixed(4),e=al.y.toFixed(4),t=al.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Pg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wr).join(`
`)}function Ig(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Lg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Wr(i){return i!==""}function Bu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function zu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ng=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bc(i){return i.replace(Ng,Dg)}function Dg(i,e){let t=$e[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Bc(t)}var Ug=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ku(i){return i.replace(Ug,Fg)}function Fg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Gu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Og={[Ir]:"SHADOWMAP_TYPE_PCF",[qs]:"SHADOWMAP_TYPE_VSM"};function Bg(i){return Og[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var zg={[Ks]:"ENVMAP_MODE_REFRACTION"};function kg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":zg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Gg={[ac]:"ENVMAP_BLENDING_MULTIPLY",[su]:"ENVMAP_BLENDING_MIX",[ru]:"ENVMAP_BLENDING_ADD"};function Vg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Gg[i.combine]||"ENVMAP_BLENDING_NONE"}function Hg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Bg(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=kg(t),h=Vg(t),d=Pg(t),f=Ig(r),p=s.createProgram(),_,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Wr).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Wr).join(`
`),m.length>0&&(m+=`
`)):(_=[Gu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wr).join(`
`),m=[Gu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==li?"#define TONE_MAPPING":"",t.toneMapping!==li?$e.tonemapping_pars_fragment:"",t.toneMapping!==li?Cg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,Ag("linearToOutputTexel",t.outputColorSpace),Rg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Wr).join(`
`)),a=Bc(a),a=Bu(a,t),a=zu(a,t),o=Bc(o),o=Bu(o,t),o=zu(o,t),a=ku(a),o=ku(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===wc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===wc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+_+a,E=g+m+o,y=Uu(s,s.VERTEX_SHADER,v),A=Uu(s,s.FRAGMENT_SHADER,E);s.attachShader(p,y),s.attachShader(p,A),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function R(C){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(p)||"",F=s.getShaderInfoLog(y)||"",K=s.getShaderInfoLog(A)||"",S=N.trim(),L=F.trim(),z=K.trim(),k=!0,j=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,A);else{let X=Ou(s,y,"vertex"),Q=Ou(s,A,"fragment");He("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+S+`
`+X+`
`+Q)}else S!==""?Ve("WebGLProgram: Program Info Log:",S):(L===""||z==="")&&(j=!1);j&&(C.diagnostics={runnable:k,programLog:S,vertexShader:{log:L,prefix:_},fragmentShader:{log:z,prefix:m}})}s.deleteShader(y),s.deleteShader(A),x=new Js(s,p),w=Lg(s,p)}let x;this.getUniforms=function(){return x===void 0&&R(this),x};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,Sg)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=bg++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=A,this}var Wg=0,zc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new kc(e),t.set(e,n)),n}},kc=class{constructor(e){this.id=Wg++,this.code=e,this.usedTimes=0}};function Xg(i){return i===qi||i===zr||i===kr}function qg(i,e,t,n,s,r){let a=new ks,o=new zc,c=new Set,l=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return c.add(x),x===0?"uv":`uv${x}`}function p(x,w,P,C,N,F){let K=C.fog,S=N.geometry,L=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,k=e.get(x.envMap||L,z),j=d[x.type],X=n.precision;x.precision!==null&&(X=n.getMaxPrecision(x.precision),X!==x.precision&&Ve("WebGLProgram.getParameters:",x.precision,"not supported, using",X,"instead."));let Q=S.morphAttributes.position||S.morphAttributes.normal||S.morphAttributes.color,te=Q!==void 0?Q.length:0,ce=0;S.morphAttributes.position!==void 0&&(ce=1),S.morphAttributes.normal!==void 0&&(ce=2),S.morphAttributes.color!==void 0&&(ce=3);let xe,$,he,Se;if(j){let Ae=hi[j];xe=Ae.vertexShader,$=Ae.fragmentShader}else{xe=x.vertexShader,$=x.fragmentShader;let Ae=o.getVertexShaderStage(x),gt=o.getFragmentShaderStage(x);o.update(x,Ae,gt),he=Ae.id,Se=gt.id}let G=i.getRenderTarget(),H=i.state.buffers.depth.getReversed(),J=N.isInstancedMesh===!0,le=N.isBatchedMesh===!0,pe=!!x.map,Re=!!x.matcap,Ue=!!k,Ie=Ue&&k.isPMREMTexture===!0,ct=!!x.aoMap,Qe=!!x.lightMap,ut=!!x.bumpMap&&x.wireframe===!1,Ke=!!x.normalMap,Bt=!!x.displacementMap,Ct=!!x.emissiveMap,dn=!!x.metalnessMap,Un=!!x.roughnessMap,Fn=x.anisotropy>0,V=x.clearcoat>0,On=x.diffuseRoughness>0,At=x.dispersion>0,Et=x.retroreflectivity>0,we=x.iridescence>0,zt=x.sheen>0,Ge=x.transmission>0,Xe=Fn&&!!x.anisotropyMap,I=V&&!!x.clearcoatMap,M=V&&!!x.clearcoatNormalMap,Y=V&&!!x.clearcoatRoughnessMap,ue=On&&!!x.diffuseRoughnessMap,oe=we&&!!x.iridescenceMap,ge=we&&!!x.iridescenceThicknessMap,be=zt&&!!x.sheenColorMap,ie=zt&&!!x.sheenRoughnessMap,se=!!x.specularMap,ve=!!x.specularColorMap,U=!!x.specularIntensityMap,re=Ge&&!!x.transmissionMap,ne=Ge&&!!x.thicknessMap,ye=!!x.gradientMap,me=!!x.alphaMap,_e=x.alphaTest>0,Oe=!!x.alphaHash,Je=!!x.extensions,de=li;x.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(de=i.toneMapping);let Be=Ie?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Ze={shaderID:j,shaderType:x.type,shaderName:x.name,vertexShader:xe,fragmentShader:$,defines:x.defines,customVertexShaderID:he,customFragmentShaderID:Se,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:X,batching:le,batchingColor:le&&N._colorsTexture!==null,instancing:J,instancingColor:J&&N.instanceColor!==null,instancingMorph:J&&N.morphTexture!==null,outputColorSpace:G===null?i.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:rt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:pe,matcap:Re,envMap:Ue,envMapMode:Ue&&k.mapping,envMapPMREM:Ie,envMapMaxLod:Ie?Be.length-1:null,envMapSize:Ie?Be[0].width:null,aoMap:ct,lightMap:Qe,bumpMap:ut,normalMap:Ke,displacementMap:Bt,emissiveMap:Ct,normalMapObjectSpace:Ke&&x.normalMapType===lu,normalMapTangentSpace:Ke&&x.normalMapType===Mc,packedNormalMap:Ke&&x.normalMapType===Mc&&Xg(x.normalMap.format),metalnessMap:dn,roughnessMap:Un,anisotropy:Fn,anisotropyMap:Xe,clearcoat:V,clearcoatMap:I,clearcoatNormalMap:M,clearcoatRoughnessMap:Y,diffuseRoughness:On,diffuseRoughnessMap:ue,dispersion:At,retroreflection:Et,iridescence:we,iridescenceMap:oe,iridescenceThicknessMap:ge,sheen:zt,sheenColorMap:be,sheenRoughnessMap:ie,specularMap:se,specularColorMap:ve,specularIntensityMap:U,transmission:Ge,transmissionMap:re,thicknessMap:ne,gradientMap:ye,opaque:x.transparent===!1&&x.blending===Ys&&x.alphaToCoverage===!1,alphaMap:me,alphaTest:_e,alphaHash:Oe,combine:x.combine,mapUv:pe&&f(x.map.channel),aoMapUv:ct&&f(x.aoMap.channel),lightMapUv:Qe&&f(x.lightMap.channel),bumpMapUv:ut&&f(x.bumpMap.channel),normalMapUv:Ke&&f(x.normalMap.channel),displacementMapUv:Bt&&f(x.displacementMap.channel),emissiveMapUv:Ct&&f(x.emissiveMap.channel),metalnessMapUv:dn&&f(x.metalnessMap.channel),roughnessMapUv:Un&&f(x.roughnessMap.channel),anisotropyMapUv:Xe&&f(x.anisotropyMap.channel),clearcoatMapUv:I&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ue&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:oe&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:be&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:ie&&f(x.sheenRoughnessMap.channel),specularMapUv:se&&f(x.specularMap.channel),specularColorMapUv:ve&&f(x.specularColorMap.channel),specularIntensityMapUv:U&&f(x.specularIntensityMap.channel),transmissionMapUv:re&&f(x.transmissionMap.channel),thicknessMapUv:ne&&f(x.thicknessMap.channel),alphaMapUv:me&&f(x.alphaMap.channel),vertexTangents:!!S.attributes.tangent&&(Ke||Fn),vertexNormals:!!S.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!S.attributes.color&&S.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!S.attributes.uv&&(pe||me),fog:!!K,useFog:x.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||S.attributes.normal===void 0&&Ke===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:H,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:S.attributes.position!==void 0,morphTargets:S.morphAttributes.position!==void 0,morphNormals:S.morphAttributes.normal!==void 0,morphColors:S.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:ce,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:F.filter(Ae=>Ae.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:de,decodeVideoTexture:pe&&x.map.isVideoTexture===!0&&rt.getTransfer(x.map.colorSpace)===dt,decodeVideoTextureEmissive:Ct&&x.emissiveMap.isVideoTexture===!0&&rt.getTransfer(x.emissiveMap.colorSpace)===dt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===cn,flipSided:x.side===Ht,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Je&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&x.extensions.multiDraw===!0||le)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ze.vertexUv1s=c.has(1),Ze.vertexUv2s=c.has(2),Ze.vertexUv3s=c.has(3),c.clear(),Ze}function _(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)w.push(P),w.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(m(w,x),g(w,x),w.push(i.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function m(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function g(x,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let w=d[x.type],P;if(w){let C=hi[w];P=Su.clone(C.uniforms)}else P=x.uniforms;return P}function E(x,w){let P=u.get(w);return P!==void 0?++P.usedTimes:(P=new Hg(i,w,x,s),l.push(P),u.set(w,P)),P}function y(x){if(--x.usedTimes===0){let w=l.indexOf(x);l[w]=l[l.length-1],l.pop(),u.delete(x.cacheKey),x.destroy()}}function A(x){o.remove(x)}function R(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:v,acquireProgram:E,releaseProgram:y,releaseShaderCache:A,programs:l,dispose:R}}function Yg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Kg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Vu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Hu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,_,m,g){let v=i[e];return v===void 0?(v={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:m,group:g},i[e]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=p,v.materialVariant=a(d),v.groupOrder=_,v.renderOrder=d.renderOrder,v.z=m,v.group=g),e++,v}function c(d,f,p,_,m,g,v){v.reversedDepth===!0&&(m=-m);let E=o(d,f,p,_,m,g);p.transmission>0?n.push(E):p.transparent===!0?s.push(E):t.push(E)}function l(d,f,p,_,m,g){let v=o(d,f,p,_,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):t.unshift(v)}function u(d,f){t.length>1&&t.sort(d||Kg),n.length>1&&n.sort(f||Vu),s.length>1&&s.sort(f||Vu)}function h(){for(let d=e,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:h,sort:u}}function Zg(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Hu,i.set(n,[a])):s>=r.length?(a=new Hu,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Jg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new B,color:new je};break;case"SpotLight":t={position:new B,direction:new B,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new B,halfWidth:new B,halfHeight:new B};break}return i[e.id]=t,t}}}function $g(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var jg=0;function Qg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function e_(i){let e=new Jg,t=$g(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new B);let s=new B,r=new at,a=new at;function o(l){let u=0,h=0,d=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let f=0,p=0,_=0,m=0,g=0,v=0,E=0,y=0,A=0,R=0,x=0,w=0,P=0,C=0;l.sort(Qg);for(let F=0,K=l.length;F<K;F++){let S=l[F],L=S.color,z=S.intensity,k=S.distance,j=null;if(S.shadow&&S.shadow.map&&(S.shadow.map.texture.format===qi?j=S.shadow.map.texture:j=S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)u+=L.r*z,h+=L.g*z,d+=L.b*z;else if(S.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(S.sh.coefficients[X],z);C++}else if(S.isSunLight){let X=e.get(S);if(X.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let Q=S.shadow,te=t.get(S);te.shadowIntensity=Q.intensity,te.shadowBias=Q.bias,te.shadowNormalBias=Q.normalBias,te.shadowRadius=Q.radius,te.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[p]=te,n.sunShadowMap[p]=j;let ce=Q.getViewportCount();for(let xe=0;xe<ce;xe++)n.sunShadowMatrix[_+xe]=Q.getMatrix(xe),n.sunShadowCascade[_+xe]=Q._cascadeData[xe];_+=ce,p++}n.sun[f]=X,f++}else if(S.isDirectionalLight){let X=e.get(S);if(X.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let Q=S.shadow,te=t.get(S);te.shadowIntensity=Q.intensity,te.shadowBias=Q.bias,te.shadowNormalBias=Q.normalBias,te.shadowRadius=Q.radius,te.shadowMapSize=Q.mapSize,n.directionalShadow[m]=te,n.directionalShadowMap[m]=j,n.directionalShadowMatrix[m]=S.shadow.matrix,A++}n.directional[m]=X,m++}else if(S.isSpotLight){let X=e.get(S);X.position.setFromMatrixPosition(S.matrixWorld),X.color.copy(L).multiplyScalar(z),X.distance=k,X.coneCos=Math.cos(S.angle),X.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),X.decay=S.decay,n.spot[v]=X;let Q=S.shadow;if(S.map&&(n.spotLightMap[w]=S.map,w++,Q.updateMatrices(S),S.castShadow&&P++),n.spotLightMatrix[v]=Q.matrix,S.castShadow){let te=t.get(S);te.shadowIntensity=Q.intensity,te.shadowBias=Q.bias,te.shadowNormalBias=Q.normalBias,te.shadowRadius=Q.radius,te.shadowMapSize=Q.mapSize,n.spotShadow[v]=te,n.spotShadowMap[v]=j,x++}v++}else if(S.isRectAreaLight){let X=e.get(S);X.color.copy(L).multiplyScalar(z),X.halfWidth.set(S.width*.5,0,0),X.halfHeight.set(0,S.height*.5,0),n.rectArea[E]=X,E++}else if(S.isPointLight){let X=e.get(S);if(X.color.copy(S.color).multiplyScalar(S.intensity),X.distance=S.distance,X.decay=S.decay,S.castShadow){let Q=S.shadow,te=t.get(S);te.shadowIntensity=Q.intensity,te.shadowBias=Q.bias,te.shadowNormalBias=Q.normalBias,te.shadowRadius=Q.radius,te.shadowMapSize=Q.mapSize,te.shadowCameraNear=Q.camera.near,te.shadowCameraFar=Q.camera.far,n.pointShadow[g]=te,n.pointShadowMap[g]=j,n.pointShadowMatrix[g]=S.shadow.matrix,R++}n.point[g]=X,g++}else if(S.isHemisphereLight){let X=e.get(S);X.skyColor.copy(S.color).multiplyScalar(z),X.groundColor.copy(S.groundColor).multiplyScalar(z),n.hemi[y]=X,y++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let N=n.hash;(N.sunLength!==f||N.directionalLength!==m||N.pointLength!==g||N.spotLength!==v||N.rectAreaLength!==E||N.hemiLength!==y||N.numSunShadows!==p||N.numDirectionalShadows!==A||N.numPointShadows!==R||N.numSpotShadows!==x||N.numSpotMaps!==w||N.numLightProbes!==C)&&(n.sun.length=f,n.directional.length=m,n.spot.length=v,n.rectArea.length=E,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=R,n.pointShadowMap.length=R,n.pointShadowMatrix.length=R,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+w-P,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=C,N.sunLength=f,N.directionalLength=m,N.pointLength=g,N.spotLength=v,N.rectAreaLength=E,N.hemiLength=y,N.numSunShadows=p,N.numDirectionalShadows=A,N.numPointShadows=R,N.numSpotShadows=x,N.numSpotMaps=w,N.numLightProbes=C,n.version=jg++)}function c(l,u){let h=0,d=0,f=0,p=0,_=0,m=0,g=u.matrixWorldInverse;for(let v=0,E=l.length;v<E;v++){let y=l[v];if(y.isSunLight){let A=n.sun[h];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(g),h++}else if(y.isDirectionalLight){let A=n.directional[d];A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),d++}else if(y.isSpotLight){let A=n.spot[p];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let A=n.rectArea[_];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),A.halfWidth.set(y.width*.5,0,0),A.halfHeight.set(0,y.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),_++}else if(y.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(g),m++}}}return{setup:o,setupView:c,state:n}}function Wu(i){let e=new e_(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){n.push(h)}function c(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function l(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function t_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Wu(i),e.set(s,[o])):r>=a.length?(o=new Wu(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var n_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,i_=`uniform sampler2D shadow_pass;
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
}`,s_=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],r_=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Xu=new at,Hr=new B,Dc=new B;function a_(i,e,t){let n=new ls,s=new ze,r=new ze,a=new bt,o=new no,c=new io,l={},u=t.maxTextureSize,h={[Wi]:Ht,[Ht]:Wi,[cn]:cn},d=new Nt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ze},radius:{value:4}},vertexShader:n_,fragmentShader:i_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Lt;p.setAttribute("position",new kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ft(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ir;let g=this.type;this.render=function(R,x,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;this.type===Hh&&(Ve("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ir);let P=i.getRenderTarget(),C=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),F=i.state;F.setBlending(fs),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let K=g!==this.type;K&&x.traverse(function(S){S.material&&(Array.isArray(S.material)?S.material.forEach(L=>L.needsUpdate=!0):S.material.needsUpdate=!0)});for(let S=0,L=R.length;S<L;S++){let z=R[S],k=z.shadow;if(k===void 0){Ve("WebGLShadowMap:",z,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let j=k.getFrameExtents();s.multiply(j),r.copy(k.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/j.x),s.x=r.x*j.x,k.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/j.y),s.y=r.y*j.y,k.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=X,k.map===null||K===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===qs){if(z.isPointLight){Ve("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new gn(s.x,s.y,{format:qi,type:jn,minFilter:tn,magFilter:tn,generateMipmaps:!1}),k.map.texture.name=z.name+".shadowMap",k.map.depthTexture=new Si(s.x,s.y,Gn),k.map.depthTexture.name=z.name+".shadowMapDepth",k.map.depthTexture.format=yi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=jt,k.map.depthTexture.magFilter=jt}else z.isPointLight?(k.map=new Xr(s.x),k.map.depthTexture=new Ar(s.x,$n)):(k.map=new gn(s.x,s.y),k.map.depthTexture=new Si(s.x,s.y,$n)),k.map.depthTexture.name=z.name+".shadowMap",k.map.depthTexture.format=yi,this.type===Ir?(k.map.depthTexture.compareFunction=X?bc:Sc,k.map.depthTexture.minFilter=tn,k.map.depthTexture.magFilter=tn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=jt,k.map.depthTexture.magFilter=jt);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let Q=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();z.isPointLight!==!0&&k.updateMatrices(z,w);let te=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:w.layers;for(let ce=0;ce<Q;ce++){let xe=k.getCamera(ce);if(z.isPointLight){let $=k.camera,he=k.matrix,Se=z.distance||$.far;Se!==$.far&&($.far=Se,$.updateProjectionMatrix()),Hr.setFromMatrixPosition(z.matrixWorld),$.position.copy(Hr),Dc.copy($.position),Dc.add(s_[ce]),$.up.copy(r_[ce]),$.lookAt(Dc),$.updateMatrixWorld(),he.makeTranslation(-Hr.x,-Hr.y,-Hr.z),Xu.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Xu,$.coordinateSystem,$.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,ce),i.clear();else{ce===0&&(i.setRenderTarget(k.map),i.clear());let $=k.getViewport(ce);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),F.viewport(a)}n=k.getFrustum(ce),y(x,w,xe,z,te,this.type)}k.isPointLightShadow!==!0&&this.type===qs&&v(k,w),k.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(P,C,N)};function v(R,x){let w=e.update(_);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null?R.mapPass=new gn(s.x,s.y,{format:qi,type:jn}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),d.uniforms.shadow_pass.value=R.map.depthTexture,d.uniforms.resolution.value.set(R.map.width,R.map.height),d.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(x,null,w,d,_,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value.set(R.map.width,R.map.height),f.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(x,null,w,f,_,null)}function E(R,x,w,P){let C=null,N=w.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(N!==void 0)C=N;else if(C=w.isPointLight===!0?c:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let F=C.uuid,K=x.uuid,S=l[F];S===void 0&&(S={},l[F]=S);let L=S[K];L===void 0&&(L=C.clone(),S[K]=L,x.addEventListener("dispose",A)),C=L}if(C.visible=x.visible,C.wireframe=x.wireframe,P===qs?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:h[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,w.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let F=i.properties.get(C);F.light=w}return C}function y(R,x,w,P,C,N){if(R.visible===!1)return;if(R.layers.test(C)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&N===qs)&&(!R.frustumCulled||R.intersectsFrustum(n))){R.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,R.matrixWorld);let S=e.update(R),L=R.material;if(Array.isArray(L)){let z=S.groups;for(let k=0,j=z.length;k<j;k++){let X=z[k],Q=L[X.materialIndex];if(Q&&Q.visible){let te=E(R,Q,P,N);R.onBeforeShadow(i,R,x,w,S,te,X),i.renderBufferDirect(w,null,S,te,R,X),R.onAfterShadow(i,R,x,w,S,te,X)}}}else if(L.visible){let z=E(R,L,P,N);R.onBeforeShadow(i,R,x,w,S,z,null),i.renderBufferDirect(w,null,S,z,R,null),R.onAfterShadow(i,R,x,w,S,z,null)}}let K=R.children;for(let S=0,L=K.length;S<L;S++)y(K[S],x,w,P,C,N)}function A(R){R.target.removeEventListener("dispose",A);for(let w in l){let P=l[w],C=R.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function o_(i,e){function t(){let U=!1,re=new bt,ne=null,ye=new bt(0,0,0,0);return{setMask:function(me){ne!==me&&!U&&(i.colorMask(me,me,me,me),ne=me)},setLocked:function(me){U=me},setClear:function(me,_e,Oe,Je,de){de===!0&&(me*=Je,_e*=Je,Oe*=Je),re.set(me,_e,Oe,Je),ye.equals(re)===!1&&(i.clearColor(me,_e,Oe,Je),ye.copy(re))},reset:function(){U=!1,ne=null,ye.set(-1,0,0,0)}}}function n(){let U=!1,re=!1,ne=null,ye=null,me=null;return{setReversed:function(_e){if(re!==_e){let Oe=e.get("EXT_clip_control");_e?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),re=_e;let Je=me;me=null,this.setClear(Je)}},getReversed:function(){return re},setTest:function(_e){_e?H(i.DEPTH_TEST):J(i.DEPTH_TEST)},setMask:function(_e){ne!==_e&&!U&&(i.depthMask(_e),ne=_e)},setFunc:function(_e){if(re&&(_e=vu[_e]),ye!==_e){switch(_e){case Fa:i.depthFunc(i.NEVER);break;case Oa:i.depthFunc(i.ALWAYS);break;case Ba:i.depthFunc(i.LESS);break;case Os:i.depthFunc(i.LEQUAL);break;case za:i.depthFunc(i.EQUAL);break;case ka:i.depthFunc(i.GEQUAL);break;case Ga:i.depthFunc(i.GREATER);break;case Va:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ye=_e}},setLocked:function(_e){U=_e},setClear:function(_e){me!==_e&&(me=_e,re&&(_e=1-_e),i.clearDepth(_e))},reset:function(){U=!1,ne=null,ye=null,me=null,re=!1}}}function s(){let U=!1,re=null,ne=null,ye=null,me=null,_e=null,Oe=null,Je=null,de=null;return{setTest:function(Be){U||(Be?H(i.STENCIL_TEST):J(i.STENCIL_TEST))},setMask:function(Be){re!==Be&&!U&&(i.stencilMask(Be),re=Be)},setFunc:function(Be,Ze,Ae){(ne!==Be||ye!==Ze||me!==Ae)&&(i.stencilFunc(Be,Ze,Ae),ne=Be,ye=Ze,me=Ae)},setOp:function(Be,Ze,Ae){(_e!==Be||Oe!==Ze||Je!==Ae)&&(i.stencilOp(Be,Ze,Ae),_e=Be,Oe=Ze,Je=Ae)},setLocked:function(Be){U=Be},setClear:function(Be){de!==Be&&(i.clearStencil(Be),de=Be)},reset:function(){U=!1,re=null,ne=null,ye=null,me=null,_e=null,Oe=null,Je=null,de=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,u={},h={},d={},f=new WeakMap,p=[],_=null,m=!1,g=null,v=null,E=null,y=null,A=null,R=null,x=null,w=new je(0,0,0),P=0,C=!1,N=null,F=null,K=null,S=null,L=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,j=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(X)[1]),k=j>=1):X.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),k=j>=2);let Q=null,te={},ce=i.getParameter(i.SCISSOR_BOX),xe=i.getParameter(i.VIEWPORT),$=new bt().fromArray(ce),he=new bt().fromArray(xe);function Se(U,re,ne,ye){let me=new Uint8Array(4),_e=i.createTexture();i.bindTexture(U,_e),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Oe=0;Oe<ne;Oe++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(re,0,i.RGBA,1,1,ye,0,i.RGBA,i.UNSIGNED_BYTE,me):i.texImage2D(re+Oe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,me);return _e}let G={};G[i.TEXTURE_2D]=Se(i.TEXTURE_2D,i.TEXTURE_2D,1),G[i.TEXTURE_CUBE_MAP]=Se(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[i.TEXTURE_2D_ARRAY]=Se(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),G[i.TEXTURE_3D]=Se(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),H(i.DEPTH_TEST),a.setFunc(Os),ut(!1),Ke(nc),H(i.CULL_FACE),ct(fs);function H(U){u[U]!==!0&&(i.enable(U),u[U]=!0)}function J(U){u[U]!==!1&&(i.disable(U),u[U]=!1)}function le(U,re){return d[U]!==re?(i.bindFramebuffer(U,re),d[U]=re,U===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=re),U===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=re),!0):!1}function pe(U,re){let ne=p,ye=!1;if(U){ne=f.get(re),ne===void 0&&(ne=[],f.set(re,ne));let me=U.textures;if(ne.length!==me.length||ne[0]!==i.COLOR_ATTACHMENT0){for(let _e=0,Oe=me.length;_e<Oe;_e++)ne[_e]=i.COLOR_ATTACHMENT0+_e;ne.length=me.length,ye=!0}}else ne[0]!==i.BACK&&(ne[0]=i.BACK,ye=!0);ye&&i.drawBuffers(ne)}function Re(U){return _!==U?(i.useProgram(U),_=U,!0):!1}let Ue={[Ti]:i.FUNC_ADD,[Wh]:i.FUNC_SUBTRACT,[Xh]:i.FUNC_REVERSE_SUBTRACT};Ue[qh]=i.MIN,Ue[Yh]=i.MAX;let Ie={[_o]:i.ZERO,[Xi]:i.ONE,[Kh]:i.SRC_COLOR,[Lr]:i.SRC_ALPHA,[Qh]:i.SRC_ALPHA_SATURATE,[xo]:i.DST_COLOR,[Jh]:i.DST_ALPHA,[Zh]:i.ONE_MINUS_SRC_COLOR,[Nr]:i.ONE_MINUS_SRC_ALPHA,[jh]:i.ONE_MINUS_DST_COLOR,[$h]:i.ONE_MINUS_DST_ALPHA,[eu]:i.CONSTANT_COLOR,[tu]:i.ONE_MINUS_CONSTANT_COLOR,[nu]:i.CONSTANT_ALPHA,[iu]:i.ONE_MINUS_CONSTANT_ALPHA};function ct(U,re,ne,ye,me,_e,Oe,Je,de,Be){if(U===fs){m===!0&&(J(i.BLEND),m=!1);return}if(m===!1&&(H(i.BLEND),m=!0),U!==ps){if(U!==g||Be!==C){if((v!==Ti||A!==Ti)&&(i.blendEquation(i.FUNC_ADD),v=Ti,A=Ti),Be)switch(U){case Ys:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ic:i.blendFunc(i.ONE,i.ONE);break;case sc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:He("WebGLState: Invalid blending: ",U);break}else switch(U){case Ys:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ic:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case sc:He("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rc:He("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:He("WebGLState: Invalid blending: ",U);break}E=null,y=null,R=null,x=null,w.set(0,0,0),P=0,g=U,C=Be}return}me=me||re,_e=_e||ne,Oe=Oe||ye,(re!==v||me!==A)&&(i.blendEquationSeparate(Ue[re],Ue[me]),v=re,A=me),(ne!==E||ye!==y||_e!==R||Oe!==x)&&(i.blendFuncSeparate(Ie[ne],Ie[ye],Ie[_e],Ie[Oe]),E=ne,y=ye,R=_e,x=Oe),(Je.equals(w)===!1||de!==P)&&(i.blendColor(Je.r,Je.g,Je.b,de),w.copy(Je),P=de),g=U,C=!1}function Qe(U,re){U.side===cn?J(i.CULL_FACE):H(i.CULL_FACE);let ne=U.side===Ht;re&&(ne=!ne),ut(ne),U.blending===Ys&&U.transparent===!1?ct(fs):ct(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let ye=U.stencilWrite;o.setTest(ye),ye&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ct(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?H(i.SAMPLE_ALPHA_TO_COVERAGE):J(i.SAMPLE_ALPHA_TO_COVERAGE)}function ut(U){N!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),N=U)}function Ke(U){U!==Gh?(H(i.CULL_FACE),U!==F&&(U===nc?i.cullFace(i.BACK):U===Vh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):J(i.CULL_FACE),F=U}function Bt(U){U!==K&&(k&&i.lineWidth(U),K=U)}function Ct(U,re,ne){U?(H(i.POLYGON_OFFSET_FILL),(S!==re||L!==ne)&&(S=re,L=ne,a.getReversed()&&(re=-re,ne=-ne),i.polygonOffset(re,ne))):J(i.POLYGON_OFFSET_FILL)}function dn(U){U?H(i.SCISSOR_TEST):J(i.SCISSOR_TEST)}function Un(U){U===void 0&&(U=i.TEXTURE0+z-1),Q!==U&&(i.activeTexture(U),Q=U)}function Fn(U,re,ne){ne===void 0&&(Q===null?ne=i.TEXTURE0+z-1:ne=Q);let ye=te[ne];ye===void 0&&(ye={type:void 0,texture:void 0},te[ne]=ye),(ye.type!==U||ye.texture!==re)&&(Q!==ne&&(i.activeTexture(ne),Q=ne),i.bindTexture(U,re||G[U]),ye.type=U,ye.texture=re)}function V(){let U=te[Q];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function On(){try{i.compressedTexImage2D(...arguments)}catch(U){He("WebGLState:",U)}}function At(){try{i.compressedTexImage3D(...arguments)}catch(U){He("WebGLState:",U)}}function Et(){try{i.texSubImage2D(...arguments)}catch(U){He("WebGLState:",U)}}function we(){try{i.texSubImage3D(...arguments)}catch(U){He("WebGLState:",U)}}function zt(){try{i.compressedTexSubImage2D(...arguments)}catch(U){He("WebGLState:",U)}}function Ge(){try{i.compressedTexSubImage3D(...arguments)}catch(U){He("WebGLState:",U)}}function Xe(){try{i.texStorage2D(...arguments)}catch(U){He("WebGLState:",U)}}function I(){try{i.texStorage3D(...arguments)}catch(U){He("WebGLState:",U)}}function M(){try{i.texImage2D(...arguments)}catch(U){He("WebGLState:",U)}}function Y(){try{i.texImage3D(...arguments)}catch(U){He("WebGLState:",U)}}function ue(U){return h[U]!==void 0?h[U]:i.getParameter(U)}function oe(U,re){h[U]!==re&&(i.pixelStorei(U,re),h[U]=re)}function ge(U){$.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),$.copy(U))}function be(U){he.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),he.copy(U))}function ie(U,re){let ne=l.get(re);ne===void 0&&(ne=new WeakMap,l.set(re,ne));let ye=ne.get(U);ye===void 0&&(ye=i.getUniformBlockIndex(re,U.name),i.uniformBlockBinding(re,ye,ye),ne.set(U,ye))}function se(U,re,ne){let me=l.get(re).get(U);c[me]!==ne&&(i.bindBufferBase(i.UNIFORM_BUFFER,me,ne),c[me]=ne)}function ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},Q=null,te={},d={},c={},f=new WeakMap,p=[],_=null,m=!1,g=null,v=null,E=null,y=null,A=null,R=null,x=null,w=new je(0,0,0),P=0,C=!1,N=null,F=null,K=null,S=null,L=null,$.set(0,0,i.canvas.width,i.canvas.height),he.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:H,disable:J,bindFramebuffer:le,drawBuffers:pe,useProgram:Re,setBlending:ct,setMaterial:Qe,setFlipSided:ut,setCullFace:Ke,setLineWidth:Bt,setPolygonOffset:Ct,setScissorTest:dn,activeTexture:Un,bindTexture:Fn,unbindTexture:V,compressedTexImage2D:On,compressedTexImage3D:At,texImage2D:M,texImage3D:Y,pixelStorei:oe,getParameter:ue,updateUBOMapping:ie,uniformBlockBinding:se,texStorage2D:Xe,texStorage3D:I,texSubImage2D:Et,texSubImage3D:we,compressedTexSubImage2D:zt,compressedTexSubImage3D:Ge,scissor:ge,viewport:be,reset:ve}}function l_(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ze,u=new WeakMap,h=new Set,d,f=new WeakMap,p=new Set,_=new FinalizationRegistry(I=>p.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,M){return m?new OffscreenCanvas(I,M):vr("canvas")}function v(I,M,Y){let ue=1,oe=Xe(I);if((oe.width>Y||oe.height>Y)&&(ue=Y/Math.max(oe.width,oe.height)),ue<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ge=Math.floor(ue*oe.width),be=Math.floor(ue*oe.height);d===void 0&&(d=g(ge,be));let ie=M?g(ge,be):d;return ie.width=ge,ie.height=be,ie.getContext("2d").drawImage(I,0,0,ge,be),Ve("WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+ge+"x"+be+")."),ie}else return"data"in I&&Ve("WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),I;return I}function E(I){return I.generateMipmaps}function y(I){i.generateMipmap(I)}function A(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function R(I,M,Y,ue,oe,ge=!1){if(I!==null){if(i[I]!==void 0)return i[I];Ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let be;ue&&(be=e.get("EXT_texture_norm16"),be||Ve("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=M;if(M===i.RED&&(Y===i.FLOAT&&(ie=i.R32F),Y===i.HALF_FLOAT&&(ie=i.R16F),Y===i.UNSIGNED_BYTE&&(ie=i.R8),Y===i.UNSIGNED_SHORT&&be&&(ie=be.R16_EXT),Y===i.SHORT&&be&&(ie=be.R16_SNORM_EXT)),M===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ie=i.R8UI),Y===i.UNSIGNED_SHORT&&(ie=i.R16UI),Y===i.UNSIGNED_INT&&(ie=i.R32UI),Y===i.BYTE&&(ie=i.R8I),Y===i.SHORT&&(ie=i.R16I),Y===i.INT&&(ie=i.R32I)),M===i.RG&&(Y===i.FLOAT&&(ie=i.RG32F),Y===i.HALF_FLOAT&&(ie=i.RG16F),Y===i.UNSIGNED_BYTE&&(ie=i.RG8),Y===i.UNSIGNED_SHORT&&be&&(ie=be.RG16_EXT),Y===i.SHORT&&be&&(ie=be.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ie=i.RG8UI),Y===i.UNSIGNED_SHORT&&(ie=i.RG16UI),Y===i.UNSIGNED_INT&&(ie=i.RG32UI),Y===i.BYTE&&(ie=i.RG8I),Y===i.SHORT&&(ie=i.RG16I),Y===i.INT&&(ie=i.RG32I)),M===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),Y===i.UNSIGNED_INT&&(ie=i.RGB32UI),Y===i.BYTE&&(ie=i.RGB8I),Y===i.SHORT&&(ie=i.RGB16I),Y===i.INT&&(ie=i.RGB32I)),M===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),Y===i.UNSIGNED_INT&&(ie=i.RGBA32UI),Y===i.BYTE&&(ie=i.RGBA8I),Y===i.SHORT&&(ie=i.RGBA16I),Y===i.INT&&(ie=i.RGBA32I)),M===i.RGB&&(Y===i.UNSIGNED_SHORT&&be&&(ie=be.RGB16_EXT),Y===i.SHORT&&be&&(ie=be.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(ie=i.R11F_G11F_B10F)),M===i.RGBA){let se=ge?_r:rt.getTransfer(oe);Y===i.FLOAT&&(ie=i.RGBA32F),Y===i.HALF_FLOAT&&(ie=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(ie=se===dt?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&be&&(ie=be.RGBA16_EXT),Y===i.SHORT&&be&&(ie=be.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function x(I,M){let Y;return I?M===null||M===$n||M===gs?Y=i.DEPTH24_STENCIL8:M===Gn?Y=i.DEPTH32F_STENCIL8:M===Zs&&(Y=i.DEPTH24_STENCIL8,Ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===$n||M===gs?Y=i.DEPTH_COMPONENT24:M===Gn?Y=i.DEPTH_COMPONENT32F:M===Zs&&(Y=i.DEPTH_COMPONENT16),Y}function w(I,M){return E(I)===!0||I.isFramebufferTexture&&I.minFilter!==jt&&I.minFilter!==tn?Math.log2(Math.max(M.width,M.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?M.mipmaps.length:1}function P(I){let M=new WeakRef(I);n.get(I).__ref=M,p.add(M),_.register(I,M,M)}function C(I){let M=n.get(I).__ref;M!==void 0&&(p.delete(M),_.unregister(M))}function N(I){K(I.target)}function F(I){S(I.target)}function K(I){I.removeEventListener("dispose",N),C(I),z(I),I.isVideoTexture&&u.delete(I),I.isHTMLTexture&&h.delete(I)}function S(I){I.removeEventListener("dispose",F),C(I),j(I)}function L(){for(let I of p){let M=I.deref();M!==void 0&&(M.isRenderTarget===!0?S(M):K(M))}p.clear(),h.clear()}function z(I){let M=n.get(I);if(M.__webglInit===void 0)return;let Y=I.source,ue=f.get(Y);if(ue){let oe=ue[M.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&k(I),Object.keys(ue).length===0&&f.delete(Y)}n.remove(I)}function k(I){let M=n.get(I);i.deleteTexture(M.__webglTexture);let Y=I.source,ue=f.get(Y);delete ue[M.__cacheKey],a.memory.textures--}function j(I){let M=n.get(I);M.__depthDisposeCallback&&M.__depthDisposeCallback();let Y=I.depthTexture;if(Y&&Y.renderTarget===I&&K(Y),I.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(M.__webglFramebuffer[oe]))for(let ge=0;ge<M.__webglFramebuffer[oe].length;ge++)i.deleteFramebuffer(M.__webglFramebuffer[oe][ge]);else i.deleteFramebuffer(M.__webglFramebuffer[oe]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[oe])}else{if(Array.isArray(M.__webglFramebuffer))for(let oe=0;oe<M.__webglFramebuffer.length;oe++)i.deleteFramebuffer(M.__webglFramebuffer[oe]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let oe=0;oe<M.__webglColorRenderbuffer.length;oe++)M.__webglColorRenderbuffer[oe]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[oe]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let ue=I.textures;for(let oe=0,ge=ue.length;oe<ge;oe++){let be=n.get(ue[oe]);be.__webglTexture&&(i.deleteTexture(be.__webglTexture),a.memory.textures--),n.remove(ue[oe])}n.remove(I)}let X=0;function Q(){X=0}function te(){return X}function ce(I){X=I}function xe(){let I=X;return I>=s.maxTextures&&Ve("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,I}function $(I){let M=[];return M.push(I.wrapS),M.push(I.wrapT),M.push(I.wrapR||0),M.push(I.magFilter),M.push(I.minFilter),M.push(I.anisotropy),M.push(I.internalFormat),M.push(I.format),M.push(I.type),M.push(I.generateMipmaps),M.push(I.mipmapsAutoUpdate),M.push(I.premultiplyAlpha),M.push(I.flipY),M.push(I.unpackAlignment),M.push(I.colorSpace),M.join()}function he(I,M){let Y=n.get(I);if(I.isVideoTexture&&zt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&Y.__version!==I.version){let ue=I.image;if(ue===null)Ve("WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)Ve("WebGLRenderer: Texture marked for update but image is incomplete");else{Qe(Y,I,M);return}}else I.isExternalTexture&&(Y.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+M)}function Se(I,M){let Y=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Y.__version!==I.version){Qe(Y,I,M);return}else I.isExternalTexture&&(Y.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+M)}function G(I,M){let Y=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Y.__version!==I.version){Qe(Y,I,M);return}t.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+M)}function H(I,M){let Y=n.get(I);if(I.version>0&&Y.__version!==I.version){ut(Y,I,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+M)}let J={[Ha]:i.REPEAT,[si]:i.CLAMP_TO_EDGE,[Wa]:i.MIRRORED_REPEAT},le={[jt]:i.NEAREST,[au]:i.NEAREST_MIPMAP_NEAREST,[Dr]:i.NEAREST_MIPMAP_LINEAR,[tn]:i.LINEAR,[Mo]:i.LINEAR_MIPMAP_NEAREST,[kn]:i.LINEAR_MIPMAP_LINEAR},pe={[hu]:i.NEVER,[Tc]:i.ALWAYS,[uu]:i.LESS,[Sc]:i.LEQUAL,[du]:i.EQUAL,[bc]:i.GEQUAL,[fu]:i.GREATER,[pu]:i.NOTEQUAL};function Re(I,M){if(M.type===Gn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===tn||M.magFilter===Mo||M.magFilter===Dr||M.magFilter===kn||M.minFilter===tn||M.minFilter===Mo||M.minFilter===Dr||M.minFilter===kn)&&Ve("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,J[M.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,J[M.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,J[M.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,le[M.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,le[M.minFilter]),M.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,pe[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===jt||M.minFilter!==Dr&&M.minFilter!==kn||M.type===Gn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Ue(I,M){let Y=!1;I.__webglInit===void 0&&(I.__webglInit=!0,M.addEventListener("dispose",N),P(M));let ue=M.source,oe=f.get(ue);oe===void 0&&(oe={},f.set(ue,oe));let ge=$(M);if(ge!==I.__cacheKey){oe[ge]===void 0&&(oe[ge]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),oe[ge].usedTimes++;let be=oe[I.__cacheKey];be!==void 0&&(oe[I.__cacheKey].usedTimes--,be.usedTimes===0&&k(M)),I.__cacheKey=ge,I.__webglTexture=oe[ge].texture}return Y}function Ie(I,M,Y){return Math.floor(Math.floor(I/Y)/M)}function ct(I,M,Y,ue){let ge=I.updateRanges;if(ge.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,Y,ue,M.data);else{ge.sort((U,re)=>U.start-re.start);let be=0;for(let U=1;U<ge.length;U++){let re=ge[be],ne=ge[U],ye=re.start+re.count,me=Ie(ne.start,M.width,4),_e=Ie(re.start,M.width,4);ne.start<=ye+1&&me===_e&&Ie(ne.start+ne.count-1,M.width,4)===me?re.count=Math.max(re.count,ne.start+ne.count-re.start):(++be,ge[be]=ne)}ge.length=be+1;let ie=t.getParameter(i.UNPACK_ROW_LENGTH),se=t.getParameter(i.UNPACK_SKIP_PIXELS),ve=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let U=0,re=ge.length;U<re;U++){let ne=ge[U],ye=Math.floor(ne.start/4),me=Math.ceil(ne.count/4),_e=ye%M.width,Oe=Math.floor(ye/M.width),Je=me,de=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,_e),t.pixelStorei(i.UNPACK_SKIP_ROWS,Oe),t.texSubImage2D(i.TEXTURE_2D,0,_e,Oe,Je,de,Y,ue,M.data)}I.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ie),t.pixelStorei(i.UNPACK_SKIP_PIXELS,se),t.pixelStorei(i.UNPACK_SKIP_ROWS,ve)}}function Qe(I,M,Y){let ue=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ue=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ue=i.TEXTURE_3D);let oe=Ue(I,M),ge=M.source;t.bindTexture(ue,I.__webglTexture,i.TEXTURE0+Y);let be=n.get(ge);if(ge.version!==be.__version||oe===!0){if(t.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let de=rt.getPrimaries(rt.workingColorSpace),Be=M.colorSpace===_n?null:rt.getPrimaries(M.colorSpace),Ze=M.colorSpace===_n||de===Be?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ze)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let se=v(M.image,!1,s.maxTextureSize);se=Ge(M,se);let ve=r.convert(M.format,M.colorSpace),U=r.convert(M.type),re=R(M.internalFormat,ve,U,M.normalized,M.colorSpace,M.isVideoTexture);Re(ue,M);let ne,ye=M.mipmaps,me=M.isVideoTexture!==!0,_e=be.__version===void 0||oe===!0,Oe=ge.dataReady,Je=w(M,se);if(M.isDepthTexture)re=x(M.format===wi,M.type),_e&&(me?t.texStorage2D(i.TEXTURE_2D,1,re,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,re,se.width,se.height,0,ve,U,null));else if(M.isDataTexture)if(ye.length>0){me&&_e&&t.texStorage2D(i.TEXTURE_2D,Je,re,ye[0].width,ye[0].height);for(let de=0,Be=ye.length;de<Be;de++)ne=ye[de],me?Oe&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,ne.width,ne.height,ve,U,ne.data):t.texImage2D(i.TEXTURE_2D,de,re,ne.width,ne.height,0,ve,U,ne.data);M.generateMipmaps=!1}else me?(_e&&t.texStorage2D(i.TEXTURE_2D,Je,re,se.width,se.height),Oe&&ct(M,se,ve,U)):t.texImage2D(i.TEXTURE_2D,0,re,se.width,se.height,0,ve,U,se.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){me&&_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,re,ye[0].width,ye[0].height,se.depth);for(let de=0,Be=ye.length;de<Be;de++)if(ne=ye[de],M.format!==Qn)if(ve!==null)if(me){if(Oe)if(M.layerUpdates.size>0){let Ze=Lc(ne.width,ne.height,M.format,M.type);for(let Ae of M.layerUpdates){let gt=ne.data.subarray(Ae*Ze/ne.data.BYTES_PER_ELEMENT,(Ae+1)*Ze/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,Ae,ne.width,ne.height,1,ve,gt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,ne.width,ne.height,se.depth,ve,ne.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,de,re,ne.width,ne.height,se.depth,0,ne.data,0,0);else Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else me?Oe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,ne.width,ne.height,se.depth,ve,U,ne.data):t.texImage3D(i.TEXTURE_2D_ARRAY,de,re,ne.width,ne.height,se.depth,0,ve,U,ne.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{me&&_e&&t.texStorage2D(i.TEXTURE_2D,Je,re,ye[0].width,ye[0].height);for(let de=0,Be=ye.length;de<Be;de++)ne=ye[de],M.format!==Qn?ve!==null?me?Oe&&t.compressedTexSubImage2D(i.TEXTURE_2D,de,0,0,ne.width,ne.height,ve,ne.data):t.compressedTexImage2D(i.TEXTURE_2D,de,re,ne.width,ne.height,0,ne.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?Oe&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,ne.width,ne.height,ve,U,ne.data):t.texImage2D(i.TEXTURE_2D,de,re,ne.width,ne.height,0,ve,U,ne.data)}else if(M.isDataArrayTexture)if(me){if(_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,re,se.width,se.height,se.depth),Oe)if(M.layerUpdates.size>0){let de=Lc(se.width,se.height,M.format,M.type);for(let Be of M.layerUpdates){let Ze=se.data.subarray(Be*de/se.data.BYTES_PER_ELEMENT,(Be+1)*de/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Be,se.width,se.height,1,ve,U,Ze)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,ve,U,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,re,se.width,se.height,se.depth,0,ve,U,se.data);else if(M.isData3DTexture)me?(_e&&t.texStorage3D(i.TEXTURE_3D,Je,re,se.width,se.height,se.depth),Oe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,ve,U,se.data)):t.texImage3D(i.TEXTURE_3D,0,re,se.width,se.height,se.depth,0,ve,U,se.data);else if(M.isFramebufferTexture){if(_e)if(me)t.texStorage2D(i.TEXTURE_2D,Je,re,se.width,se.height);else{let de=se.width,Be=se.height;for(let Ze=0;Ze<Je;Ze++)t.texImage2D(i.TEXTURE_2D,Ze,re,de,Be,0,ve,U,null),de>>=1,Be>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in i){let de=i.canvas;if(de.hasAttribute("layoutsubtree")||de.setAttribute("layoutsubtree","true"),se.parentNode!==de){de.appendChild(se),h.add(M),de.onpaint=Be=>{let Ze=Be.changedElements;for(let Ae of h)Ze.includes(Ae.image)&&(Ae.needsUpdate=!0)},de.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,se);else{let Ze=i.RGBA,Ae=i.RGBA,gt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ze,Ae,gt,se)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ye.length>0){if(me&&_e){let de=Xe(ye[0]);t.texStorage2D(i.TEXTURE_2D,Je,re,de.width,de.height)}for(let de=0,Be=ye.length;de<Be;de++)ne=ye[de],me?Oe&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,ve,U,ne):t.texImage2D(i.TEXTURE_2D,de,re,ve,U,ne);M.generateMipmaps=!1}else if(me){if(_e){let de=Xe(se);t.texStorage2D(i.TEXTURE_2D,Je,re,de.width,de.height)}Oe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ve,U,se)}else t.texImage2D(i.TEXTURE_2D,0,re,ve,U,se);E(M)&&M.mipmapsAutoUpdate===!0&&y(ue),be.__version=ge.version,M.onUpdate&&M.onUpdate(M)}I.__version=M.version}function ut(I,M,Y){if(M.image.length!==6)return;let ue=Ue(I,M),oe=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+Y);let ge=n.get(oe);if(oe.version!==ge.__version||ue===!0){t.activeTexture(i.TEXTURE0+Y);let be=rt.getPrimaries(rt.workingColorSpace),ie=M.colorSpace===_n?null:rt.getPrimaries(M.colorSpace),se=M.colorSpace===_n||be===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let ve=M.isCompressedTexture||M.image[0].isCompressedTexture,U=M.image[0]&&M.image[0].isDataTexture,re=[];for(let Ae=0;Ae<6;Ae++)!ve&&!U?re[Ae]=v(M.image[Ae],!0,s.maxCubemapSize):re[Ae]=U?M.image[Ae].image:M.image[Ae],re[Ae]=Ge(M,re[Ae]);let ne=re[0],ye=r.convert(M.format,M.colorSpace),me=r.convert(M.type),_e=R(M.internalFormat,ye,me,M.normalized,M.colorSpace),Oe=M.isVideoTexture!==!0,Je=ge.__version===void 0||ue===!0,de=oe.dataReady,Be=w(M,ne);Re(i.TEXTURE_CUBE_MAP,M);let Ze;if(M.isDepthTexture){if(_e=x(M.format===wi,M.type),Je)if(Oe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,_e,ne.width,ne.height);else for(let Ae=0;Ae<6;Ae++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,_e,ne.width,ne.height,0,ye,me,null)}else if(ve){Oe&&Je&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Be,_e,ne.width,ne.height);for(let Ae=0;Ae<6;Ae++){Ze=re[Ae].mipmaps;for(let gt=0;gt<Ze.length;gt++){let Zt=Ze[gt];M.format!==Qn?ye!==null?Oe?de&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,gt,0,0,Zt.width,Zt.height,ye,Zt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,gt,_e,Zt.width,Zt.height,0,Zt.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,gt,0,0,Zt.width,Zt.height,ye,me,Zt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,gt,_e,Zt.width,Zt.height,0,ye,me,Zt.data)}}}else{if(Ze=M.mipmaps,Oe&&Je){Ze.length>0&&Be++;let Ae=Xe(re[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Be,_e,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(U){Oe?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,re[Ae].width,re[Ae].height,ye,me,re[Ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,_e,re[Ae].width,re[Ae].height,0,ye,me,re[Ae].data);for(let gt=0;gt<Ze.length;gt++){let Ci=Ze[gt].image[Ae].image;Oe?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,gt+1,0,0,Ci.width,Ci.height,ye,me,Ci.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,gt+1,_e,Ci.width,Ci.height,0,ye,me,Ci.data)}}else{Oe?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,ye,me,re[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,_e,ye,me,re[Ae]);for(let gt=0;gt<Ze.length;gt++){let Zt=Ze[gt];Oe?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,gt+1,0,0,ye,me,Zt.image[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,gt+1,_e,ye,me,Zt.image[Ae])}}}E(M)&&M.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),ge.__version=oe.version,M.onUpdate&&M.onUpdate(M)}I.__version=M.version}function Ke(I,M,Y,ue,oe,ge){let be=r.convert(Y.format,Y.colorSpace),ie=r.convert(Y.type),se=R(Y.internalFormat,be,ie,Y.normalized,Y.colorSpace),ve=n.get(M),U=n.get(Y);if(U.__renderTarget=M,!ve.__hasExternalTextures){let re=Math.max(1,M.width>>ge),ne=Math.max(1,M.height>>ge);oe===i.TEXTURE_3D||oe===i.TEXTURE_2D_ARRAY?t.texImage3D(oe,ge,se,re,ne,M.depth,0,be,ie,null):t.texImage2D(oe,ge,se,re,ne,0,be,ie,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),we(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,oe,U.__webglTexture,0,Et(M)):(oe===i.TEXTURE_2D||oe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ue,oe,U.__webglTexture,ge),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Bt(I,M,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,I),M.depthBuffer){let ue=M.depthTexture,oe=ue&&ue.isDepthTexture?ue.type:null,ge=x(M.stencilBuffer,oe),be=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;we(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et(M),ge,M.width,M.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et(M),ge,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ge,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,I)}else{let ue=M.textures;for(let oe=0;oe<ue.length;oe++){let ge=ue[oe],be=r.convert(ge.format,ge.colorSpace),ie=r.convert(ge.type),se=R(ge.internalFormat,be,ie,ge.normalized,ge.colorSpace);we(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et(M),se,M.width,M.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et(M),se,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,se,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ct(I,M,Y){let ue=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let oe=n.get(M.depthTexture);oe.__renderTarget=M;let ge=ue?M.depthTexture.image[0]:M.depthTexture.image;(!oe.__webglTexture||ge.width!==M.width||ge.height!==M.height)&&(ge.width=M.width,ge.height=M.height,M.depthTexture.needsUpdate=!0),ue?H(M.depthTexture,0):he(M.depthTexture,0);let be=oe.__webglTexture,ie=Et(M),se=ue?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,ve=M.depthTexture.format===wi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===yi)we(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,se,be,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,ve,se,be,0);else if(M.depthTexture.format===wi)we(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,se,be,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,ve,se,be,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function dn(I){let M=n.get(I),Y=I.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==I.depthTexture){let ue=I.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ue){let oe=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ue.removeEventListener("dispose",oe)};ue.addEventListener("dispose",oe),M.__depthDisposeCallback=oe}M.__boundDepthTexture=ue}if(I.depthTexture&&!M.__autoAllocateDepthBuffer)if(Y)for(let ue=0;ue<6;ue++)Ct(M.__webglFramebuffer[ue],I,ue);else I.texture.mipmaps.length>0?Ct(M.__webglFramebuffer[0],I,0):Ct(M.__webglFramebuffer,I,0);else if(Y){M.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[ue]),M.__webglDepthbuffer[ue]===void 0)M.__webglDepthbuffer[ue]=i.createRenderbuffer(),Bt(M.__webglDepthbuffer[ue],I,!1);else{let oe=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=M.__webglDepthbuffer[ue];i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,ge)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Bt(M.__webglDepthbuffer,I,!1);else{let oe=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,ge)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Un(I,M,Y){let ue=n.get(I);M!==void 0&&Ke(ue.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&dn(I)}function Fn(I){let M=I.texture,Y=n.get(I),ue=n.get(M);I.addEventListener("dispose",F),P(I);let oe=I.textures,ge=I.isWebGLCubeRenderTarget===!0,be=oe.length>1;if(be||(ue.__webglTexture===void 0&&(ue.__webglTexture=i.createTexture()),ue.__version=M.version,a.memory.textures++),ge){Y.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(M.mipmaps.length>0){Y.__webglFramebuffer[ie]=[];for(let se=0;se<M.mipmaps.length;se++)Y.__webglFramebuffer[ie][se]=i.createFramebuffer()}else Y.__webglFramebuffer[ie]=i.createFramebuffer()}else{if(M.mipmaps.length>0){Y.__webglFramebuffer=[];for(let ie=0;ie<M.mipmaps.length;ie++)Y.__webglFramebuffer[ie]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(be)for(let ie=0,se=oe.length;ie<se;ie++){let ve=n.get(oe[ie]);ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&we(I)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let ie=0;ie<oe.length;ie++){let se=oe[ie];Y.__webglColorRenderbuffer[ie]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[ie]);let ve=r.convert(se.format,se.colorSpace),U=r.convert(se.type),re=R(se.internalFormat,ve,U,se.normalized,se.colorSpace,I.isXRRenderTarget===!0),ne=Et(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,re,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,Y.__webglColorRenderbuffer[ie])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),Bt(Y.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ge){t.bindTexture(i.TEXTURE_CUBE_MAP,ue.__webglTexture),Re(i.TEXTURE_CUBE_MAP,M);for(let ie=0;ie<6;ie++)if(M.mipmaps.length>0)for(let se=0;se<M.mipmaps.length;se++)Ke(Y.__webglFramebuffer[ie][se],I,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,se);else Ke(Y.__webglFramebuffer[ie],I,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);E(M)?y(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(be){for(let ie=0,se=oe.length;ie<se;ie++){let ve=oe[ie],U=n.get(ve),re=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(re=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,U.__webglTexture),Re(re,ve),Ke(Y.__webglFramebuffer,I,ve,i.COLOR_ATTACHMENT0+ie,re,0),E(ve)&&y(re)}t.unbindTexture()}else{let ie=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ie=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,ue.__webglTexture),Re(ie,M),M.mipmaps.length>0)for(let se=0;se<M.mipmaps.length;se++)Ke(Y.__webglFramebuffer[se],I,M,i.COLOR_ATTACHMENT0,ie,se);else Ke(Y.__webglFramebuffer,I,M,i.COLOR_ATTACHMENT0,ie,0);E(M)?y(ie):M.mipmaps.length>0&&i.texParameteri(ie,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&dn(I)}function V(I){let M=I.textures;for(let Y=0,ue=M.length;Y<ue;Y++){let oe=M[Y];if(E(oe)&&oe.mipmapsAutoUpdate===!0){let ge=A(I),be=n.get(oe).__webglTexture;t.bindTexture(ge,be),y(ge),t.unbindTexture()}}}let On=[];function At(I){if(I.samples>0){if(we(I)===!1){let M=I.textures,Y=I.width,ue=I.height,oe=i.COLOR_BUFFER_BIT,ge=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=n.get(I),ie=M.length>1;if(ie)for(let ve=0;ve<M.length;ve++)t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let ve=0;ve<M.length;ve++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(oe|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(oe|=i.STENCIL_BUFFER_BIT)),ie){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,be.__webglColorRenderbuffer[ve]);let U=n.get(M[ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,U,0)}i.blitFramebuffer(0,0,Y,ue,0,0,Y,ue,oe,i.NEAREST),c===!0&&(On.length=0,On.push(i.COLOR_ATTACHMENT0+ve),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&On.push(ge),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,On))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ie)for(let ve=0;ve<M.length;ve++){t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,be.__webglColorRenderbuffer[ve]);let U=n.get(M[ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,U,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&c){let M=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Et(I){return Math.min(s.maxSamples,I.samples)}function we(I){let M=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function zt(I){let M=a.render.frame;u.get(I)!==M&&(u.set(I,M),I.update())}function Ge(I,M){let Y=I.colorSpace,ue=I.format,oe=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Y!==gr&&Y!==_n&&(rt.getTransfer(Y)===dt?(ue!==Qn||oe!==Pn)&&Ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):He("WebGLTextures: Unsupported texture color space:",Y)),M}function Xe(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=xe,this.resetTextureUnits=Q,this.getTextureUnits=te,this.setTextureUnits=ce,this.setTexture2D=he,this.setTexture2DArray=Se,this.setTexture3D=G,this.setTextureCube=H,this.rebindTextures=Un,this.setupRenderTarget=Fn,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=dn,this.setupFrameBufferTexture=Ke,this.useMultisampledRTT=we,this.dispose=L}function c_(i,e){function t(n,s=_n){let r,a=rt.getTransfer(s);if(n===Pn)return i.UNSIGNED_BYTE;if(n===bo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===To)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_c)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===xc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===mc)return i.BYTE;if(n===gc)return i.SHORT;if(n===Zs)return i.UNSIGNED_SHORT;if(n===So)return i.INT;if(n===$n)return i.UNSIGNED_INT;if(n===Gn)return i.FLOAT;if(n===jn)return i.HALF_FLOAT;if(n===vc)return i.ALPHA;if(n===yc)return i.RGB;if(n===Qn)return i.RGBA;if(n===yi)return i.DEPTH_COMPONENT;if(n===wi)return i.DEPTH_STENCIL;if(n===wo)return i.RED;if(n===Ao)return i.RED_INTEGER;if(n===qi)return i.RG;if(n===Eo)return i.RG_INTEGER;if(n===Co)return i.RGBA_INTEGER;if(n===Ur||n===Fr||n===Or||n===Br)if(a===dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ur)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ur)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Br)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ro||n===Po||n===Io||n===Lo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ro)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Po)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Io)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Lo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===No||n===Do||n===Uo||n===Fo||n===Oo||n===zr||n===Bo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===No||n===Do)return a===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Uo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Fo)return r.COMPRESSED_R11_EAC;if(n===Oo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===zr)return r.COMPRESSED_RG11_EAC;if(n===Bo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===zo||n===ko||n===Go||n===Vo||n===Ho||n===Wo||n===Xo||n===qo||n===Yo||n===Ko||n===Zo||n===Jo||n===$o||n===jo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===zo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ko)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Go)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Vo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ho)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===qo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Yo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ko)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Zo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Jo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$o)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===jo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Qo||n===el||n===tl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Qo)return a===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===el)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===tl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===nl||n===il||n===kr||n===sl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===nl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===il)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===kr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===sl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var h_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,u_=`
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

}`,Gc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Er(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Nt({vertexShader:h_,fragmentShader:u_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ft(new Pt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vc=class extends ri{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,p=null,_=typeof XRWebGLBinding<"u",m=new Gc,g={},v=t.getContextAttributes(),E=null,y=null,A=[],R=[],x=new ze,w=null,P=null,C=new pn;C.viewport=new bt;let N=new pn;N.viewport=new bt;let F=[C,N],K=new go,S=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let he=A[$];return he===void 0&&(he=new Gs,A[$]=he),he.getTargetRaySpace()},this.getControllerGrip=function($){let he=A[$];return he===void 0&&(he=new Gs,A[$]=he),he.getGripSpace()},this.getHand=function($){let he=A[$];return he===void 0&&(he=new Gs,A[$]=he),he.getHandSpace()};function z($){let he=R.indexOf($.inputSource);if(he===-1)return;let Se=A[he];Se!==void 0&&(Se.update($.inputSource,$.frame,l||a),Se.dispatchEvent({type:$.type,data:$.inputSource}))}function k(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",j);for(let $=0;$<A.length;$++){let he=R[$];he!==null&&(R[$]=null,A[$].disconnect(he))}S=null,L=null,m.reset();for(let $ in g)delete g[$];if(e.setRenderTarget(E),f=null,d=null,h=null,s=null,y=null,xe.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(x.width,x.height,!1),P!==null){let $=P.camera;$.fov=P.fov,$.zoom=P.zoom,$.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&Ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",k),s.addEventListener("inputsourceschange",j),v.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,G=null,H=null;v.depth&&(H=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=v.stencil?wi:yi,G=v.stencil?gs:$n);let J={colorFormat:t.RGBA8,depthFormat:H,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(J),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new gn(d.textureWidth,d.textureHeight,{format:Qn,type:Pn,depthTexture:new Si(d.textureWidth,d.textureHeight,G,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Se={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Se),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new gn(f.framebufferWidth,f.framebufferHeight,{format:Qn,type:Pn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),xe.setContext(s),xe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j($){for(let he=0;he<$.removed.length;he++){let Se=$.removed[he],G=R.indexOf(Se);G>=0&&(R[G]=null,A[G].disconnect(Se))}for(let he=0;he<$.added.length;he++){let Se=$.added[he],G=R.indexOf(Se);if(G===-1){for(let J=0;J<A.length;J++)if(J>=R.length){R.push(Se),G=J;break}else if(R[J]===null){R[J]=Se,G=J;break}if(G===-1)break}let H=A[G];H&&H.connect(Se)}}function X($,he){he===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(he.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let he=$.near,Se=$.far;m.texture!==null&&(m.depthNear>0&&(he=m.depthNear),m.depthFar>0&&(Se=m.depthFar)),K.near=N.near=C.near=he,K.far=N.far=C.far=Se,(S!==K.near||L!==K.far)&&(s.updateRenderState({depthNear:K.near,depthFar:K.far}),S=K.near,L=K.far),K.layers.mask=$.layers.mask|6,C.layers.mask=K.layers.mask&-5,N.layers.mask=K.layers.mask&-3;let G=$.parent,H=K.cameras;X(K,G);for(let J=0;J<H.length;J++)X(H[J],G);K.projectionMatrix.copy(C.projectionMatrix),K.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&$.isPerspectiveCamera&&(P={camera:$,fov:$.fov,zoom:$.zoom}),Q($,K,G)};function Q($,he,Se){Se===null?$.matrix.copy(he.matrixWorld):($.matrix.copy(Se.matrixWorld),$.matrix.invert(),$.matrix.multiply(he.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(he.projectionMatrix),$.projectionMatrixInverse.copy(he.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=qa*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return K},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function($){c=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(K)},this.getCameraTexture=function($){return g[$]};let te=null;function ce($,he){if(u=he.getViewerPose(l||a),p=he,u!==null){let Se=u.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let G=!1;Se.length!==K.cameras.length&&(K.cameras.length=0,G=!0);for(let pe=0;pe<Se.length;pe++){let Re=Se[pe],Ue=null;if(f!==null)Ue=f.getViewport(Re);else{let ct=h.getViewSubImage(d,Re);Ue=ct.viewport,pe===0&&(e.setRenderTargetTextures(y,ct.colorTexture,ct.depthStencilTexture),e.setRenderTarget(y))}let Ie=F[pe];Ie===void 0&&(Ie=new pn,Ie.layers.enable(pe),Ie.viewport=new bt,F[pe]=Ie),Ie.matrix.fromArray(Re.transform.matrix),Ie.matrix.decompose(Ie.position,Ie.quaternion,Ie.scale),Ie.projectionMatrix.fromArray(Re.projectionMatrix),Ie.projectionMatrixInverse.copy(Ie.projectionMatrix).invert(),Ie.viewport.set(Ue.x,Ue.y,Ue.width,Ue.height),pe===0&&(K.matrix.copy(Ie.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale)),G===!0&&K.cameras.push(Ie)}let H=s.enabledFeatures;if(H&&H.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let pe=h.getDepthInformation(Se[0]);pe&&pe.isValid&&pe.texture&&m.init(pe,s.renderState)}if(H&&H.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let pe=0;pe<Se.length;pe++){let Re=Se[pe].camera;if(Re){let Ue=g[Re];Ue||(Ue=new Er,g[Re]=Ue);let Ie=h.getCameraImage(Re);Ue.sourceTexture=Ie}}}}for(let Se=0;Se<A.length;Se++){let G=R[Se],H=A[Se];G!==null&&H!==void 0&&H.update(G,he,l||a)}te&&te($,he),he.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:he}),p=null}let xe=new qu;xe.setAnimationLoop(ce),this.setAnimationLoop=function($){te=$},this.dispose=function(){}}},d_=new at,nd=new We;nd.set(-1,0,0,0,1,0,0,0,1);function f_(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Rc(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,E,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?c(m,g,v,E):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Ht&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Ht&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=e.get(g),E=v.envMap,y=v.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(d_.makeRotationFromEuler(y)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(nd),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,v,E){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=E*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ht&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let v=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function p_(i,e,t,n){let s={},r={};function a(v,E){let y=E.program;n.uniformBlockBinding(v,y,s[v.id])}function o(v,E){let y=s[v.id];y===void 0&&(p(v),y=c(v),s[v.id]=y,v.addEventListener("dispose",m));let A=E.program;n.updateUBOMapping(v,A);let R=e.render.frame;r[v.id]!==R&&(l(v),r[v.id]=R)}function c(v){let E=i.createBuffer(),y=v.__size,A=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,y,A),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function l(v){let E=s[v.id],y=v.uniforms,A=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let R=0,x=y.length;R<x;R++){let w=y[R];if(Array.isArray(w))for(let P=0,C=w.length;P<C;P++)u(w[P],R,P,A);else u(w,R,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,E,y,A){if(d(v,E,y,A)===!0){let R=v.__offset,x=v.value;if(Array.isArray(x)){let w=0;for(let P=0;P<x.length;P++){let C=x[P],N=_(C,!0);h(C,v.__data,w),w+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,R,v.__data)}}function h(v,E,y){typeof v=="number"||typeof v=="boolean"?E[y]=v:v.isMatrix3?(E[y]=v.elements[0],E[y+1]=v.elements[1],E[y+2]=v.elements[2],E[y+3]=0,E[y+4]=v.elements[3],E[y+5]=v.elements[4],E[y+6]=v.elements[5],E[y+7]=0,E[y+8]=v.elements[6],E[y+9]=v.elements[7],E[y+10]=v.elements[8],E[y+11]=0):ArrayBuffer.isView(v)?E.set(v.subarray(0,E.length-y),y):v.toArray(E,y)}function d(v,E,y,A){let R=v.value,x=E+"_"+y;if(Array.isArray(R)){A[x]===void 0&&(A[x]=[]);let w=A[x],P=!1;for(let C=0;C<R.length;C++)f(R[C],w,C)===!0&&(P=!0);return P}return f(R,A,x)}function f(v,E,y){if(E[y]===void 0)return typeof v=="number"||typeof v=="boolean"?E[y]=v:ArrayBuffer.isView(v)?E[y]=v.slice():E[y]=v.clone(),!0;{let A=E[y];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return E[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(A.equals(v)===!1)return A.copy(v),!0}}return!1}function p(v){let E=v.uniforms,y=0,A=16;for(let x=0,w=E.length;x<w;x++){let P=Array.isArray(E[x])?E[x]:[E[x]];for(let C=0,N=P.length;C<N;C++){let F=P[C],K=Array.isArray(F.value)?F.value:[F.value],S=Array.isArray(E[x])||Array.isArray(F.value),L=y;for(let k=0,j=K.length;k<j;k++){let X=K[k],Q=_(X,S),te=y%A,ce=te%Q.boundary,xe=te+ce;y+=ce,xe!==0&&A-xe<Q.storage&&(y+=A-xe),k===0&&(L=y),y+=Q.storage}let z=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new z((y-L)/Float32Array.BYTES_PER_ELEMENT),F.__offset=L}}let R=y%A;return R>0&&(y+=A-R),v.__size=y,v.__cache={},this}function _(v,E){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Ve("WebGLRenderer: Unsupported uniform value type.",v),E===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(v){let E=v.target;E.removeEventListener("dispose",m),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:g}}var m_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ci=null;function g_(){return ci===null&&(ci=new br(m_,16,16,qi,jn),ci.name="DFG_LUT",ci.minFilter=tn,ci.magFilter=tn,ci.wrapS=si,ci.wrapT=si,ci.generateMipmaps=!1,ci.needsUpdate=!0),ci}var ll=class{constructor(e={}){let{canvas:t=gu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Pn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let _=f,m=new Set([Co,Eo,Ao]),g=new Set([Pn,$n,Zs,gs,bo,To]),v=new Uint32Array(4),E=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},A=null,R=null,x=[],w=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,N=!1,F=null,K=null,S=null,L=null;this._outputColorSpace=An;let z=0,k=0,j=null,X=-1,Q=null,te=new bt,ce=new bt,xe=null,$=new je(0),he=0,Se=t.width,G=t.height,H=1,J=null,le=null,pe=new bt(0,0,Se,G),Re=new bt(0,0,Se,G),Ue=!1,Ie=new ls,ct=new Ja,Qe=!1,ut=!1,Ke=new at,Bt=new B,Ct=new bt,dn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Un=!1;function Fn(){return j===null?H:1}let V=n;function On(T,O){return t.getContext(T,O)}let At,Et,we,zt,Ge,Xe,I,M,Y,ue,oe,ge,be,ie,se,ve,U,re,ne,ye,me,_e,Oe;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Be,!1),t.addEventListener("webglcontextrestored",Ze,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),V===null){let O="webgl2";if(V=On(O,T),V===null)throw On(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Je()}catch(T){throw t.removeEventListener("webglcontextlost",Be,!1),t.removeEventListener("webglcontextrestored",Ze,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),He("WebGLRenderer: "+T.message),T}function Je(){At=new E0(V),At.init(),me=new c_(V,At),Et=new g0(V,At,e,me),we=new o_(V,At),Et.reversedDepthBuffer&&d&&we.buffers.depth.setReversed(!0),K=V.createFramebuffer(),S=V.createFramebuffer(),L=V.createFramebuffer(),zt=new P0(V),Ge=new Yg,Xe=new l_(V,At,we,Ge,Et,me,zt),I=new A0(C),M=new Lf(V),_e=new p0(V,M),Y=new C0(V,M,zt,_e),ue=new L0(V,Y,M,_e,zt),re=new I0(V,Et,Xe),se=new _0(Ge),oe=new qg(C,I,At,Et,_e,se),ge=new f_(C,Ge),be=new Zg,ie=new t_(At),U=new f0(C,I,we,ue,p,c),ve=new a_(C,ue,Et),Oe=new p_(V,zt,Et,we),ne=new m0(V,At,zt),ye=new R0(V,At,zt),zt.programs=oe.programs,C.capabilities=Et,C.extensions=At,C.properties=Ge,C.renderLists=be,C.shadowMap=ve,C.state=we,C.info=zt}_!==Pn&&(P=new D0(_,t.width,t.height,o,s,r));let de=new Vc(C,V);this.xr=de,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let T=At.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=At.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(T){T!==void 0&&(H=T,this.setSize(Se,G,!1))},this.getSize=function(T){return T.set(Se,G)},this.setSize=function(T,O,ee=!0){if(de.isPresenting){Ve("WebGLRenderer: Can't change size while VR device is presenting.");return}Se=T,G=O,t.width=Math.floor(T*H),t.height=Math.floor(O*H),ee===!0&&(t.style.width=T+"px",t.style.height=O+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(Se*H,G*H).floor()},this.setDrawingBufferSize=function(T,O,ee){Se=T,G=O,H=ee,t.width=Math.floor(T*ee),t.height=Math.floor(O*ee),this.setViewport(0,0,T,O)},this.setEffects=function(T){if(_===Pn){He("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let O=0;O<T.length;O++)if(T[O].isOutputPass===!0){Ve("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(te)},this.getViewport=function(T){return T.copy(pe)},this.setViewport=function(T,O,ee,q){T.isVector4?pe.set(T.x,T.y,T.z,T.w):pe.set(T,O,ee,q),we.viewport(te.copy(pe).multiplyScalar(Fn()).round())},this.getScissor=function(T){return T.copy(Re)},this.setScissor=function(T,O,ee,q){T.isVector4?Re.set(T.x,T.y,T.z,T.w):Re.set(T,O,ee,q),we.scissor(ce.copy(Re).multiplyScalar(Fn()).round())},this.getScissorTest=function(){return Ue},this.setScissorTest=function(T){we.setScissorTest(Ue=T)},this.setOpaqueSort=function(T){J=T},this.setTransparentSort=function(T){le=T},this.getClearColor=function(T){return T.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,ee=!0){let q=0;if(T){let Z=!1;if(j!==null){let Te=j.texture.format;Z=m.has(Te)}if(Z){let Te=j.texture.type,Pe=g.has(Te),Me=U.getClearColor(),Ce=U.getClearAlpha(),Fe=Me.r,qe=Me.g,it=Me.b;Pe?(v[0]=Fe,v[1]=qe,v[2]=it,v[3]=Ce,V.clearBufferuiv(V.COLOR,0,v)):(E[0]=Fe,E[1]=qe,E[2]=it,E[3]=Ce,V.clearBufferiv(V.COLOR,0,E))}else q|=V.COLOR_BUFFER_BIT}O&&(q|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&(q|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&V.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),F=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Be,!1),t.removeEventListener("webglcontextrestored",Ze,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),U.dispose(),be.dispose(),ie.dispose(),Xe.dispose(),Ge.dispose(),I.dispose(),ue.dispose(),Y.dispose(),_e.dispose(),Oe.dispose(),oe.dispose(),de.dispose(),de.removeEventListener("sessionstart",nh),de.removeEventListener("sessionend",ih),Qi.stop()};function Be(T){T.preventDefault(),Ac("WebGLRenderer: Context Lost."),N=!0}function Ze(){Ac("WebGLRenderer: Context Restored."),N=!1;let T=zt.autoReset,O=ve.enabled,ee=ve.autoUpdate,q=ve.needsUpdate,Z=ve.type;Je(),zt.autoReset=T,ve.enabled=O,ve.autoUpdate=ee,ve.needsUpdate=q,ve.type=Z}function Ae(T){He("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function gt(T){let O=T.target;O.removeEventListener("dispose",gt),Zt(O)}function Zt(T){Ci(T),Ge.remove(T)}function Ci(T){let O=Ge.get(T).programs;O!==void 0&&(O.forEach(function(ee){oe.releaseProgram(ee)}),T.isShaderMaterial&&oe.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,ee,q,Z,Te){O===null&&(O=dn);let Pe=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Me=Od(T,O,ee,q,Z);we.setMaterial(q,Pe);let Ce=ee.index,Fe=1;if(q.wireframe===!0){if(Ce=Y.getWireframeAttribute(ee),Ce===void 0)return;Fe=2}let qe=ee.drawRange,it=ee.attributes.position,Le=qe.start*Fe,st=(qe.start+qe.count)*Fe;Te!==null&&(Le=Math.max(Le,Te.start*Fe),st=Math.min(st,(Te.start+Te.count)*Fe)),Ce!==null?(Le=Math.max(Le,0),st=Math.min(st,Ce.count)):it!=null&&(Le=Math.max(Le,0),st=Math.min(st,it.count));let Dt=st-Le;if(Dt<0||Dt===1/0)return;_e.setup(Z,q,Me,ee,Ce);let yt,vt=ne;if(Ce!==null&&(yt=M.get(Ce),vt=ye,vt.setIndex(yt)),Z.isMesh)q.wireframe===!0?(we.setLineWidth(q.wireframeLinewidth*Fn()),vt.setMode(V.LINES)):vt.setMode(V.TRIANGLES);else if(Z.isLine){let rn=q.linewidth;rn===void 0&&(rn=1),we.setLineWidth(rn*Fn()),Z.isLineSegments?vt.setMode(V.LINES):Z.isLineLoop?vt.setMode(V.LINE_LOOP):vt.setMode(V.LINE_STRIP)}else Z.isPoints?vt.setMode(V.POINTS):Z.isSprite&&vt.setMode(V.TRIANGLES);if(Z.isBatchedMesh)if(At.get("WEBGL_multi_draw"))vt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let rn=Z._multiDrawStarts,Ne=Z._multiDrawCounts,fn=Z._multiDrawCount,ht=Ce?M.get(Ce).bytesPerElement:1,es=Ge.get(q).currentProgram.getUniforms();for(let an=0;an<fn;an++)es.setValue(V,"_gl_DrawID",an),vt.render(rn[an]/ht,Ne[an])}else if(Z.isInstancedMesh)vt.renderInstances(Le,Dt,Z.count);else if(ee.isInstancedBufferGeometry){let rn=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,Ne=Math.min(ee.instanceCount,rn);vt.renderInstances(Le,Dt,Ne)}else vt.render(Le,Dt)};function th(T,O,ee,q){F!==null&&T.isNodeMaterial&&F.setObject(q,T),Qe===!0&&se.setState(T,ee,!1),T.transparent===!0&&T.side===cn&&T.forceSinglePass===!1?(T.side=Ht,T.needsUpdate=!0,ar(T,O,q),T.side=Wi,T.needsUpdate=!0,ar(T,O,q),T.side=cn):ar(T,O,q)}this.compile=function(T,O,ee=null){ee===null&&(ee=T),F!==null&&F.renderStart(T,O,ee),R=ie.get(ee),R.init(O),w.push(R),ee.traverseVisible(function(Z){Z.isLight&&Z.layers.test(O.layers)&&(R.pushLight(Z),Z.castShadow&&R.pushShadow(Z))}),T!==ee&&T.traverseVisible(function(Z){Z.isLight&&Z.layers.test(O.layers)&&(R.pushLight(Z),Z.castShadow&&R.pushShadow(Z))}),R.setupLights(),F!==null&&F.updateLights(R.state.lightsArray),ut=this.localClippingEnabled,Qe=se.init(this.clippingPlanes,ut),Qe===!0&&se.setGlobalState(this.clippingPlanes,O),F!==null&&ve.render(R.state.shadowsArray,ee,O);let q=new Set;return T.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Te=Z.material;if(Te)if(Array.isArray(Te))for(let Pe=0;Pe<Te.length;Pe++){let Me=Te[Pe];th(Me,ee,O,Z),q.add(Me)}else th(Te,ee,O,Z),q.add(Te)}),R=w.pop(),F!==null&&F.renderEnd(),q},this.compileAsync=function(T,O,ee=null){let q=this.compile(T,O,ee);return new Promise(Z=>{function Te(){if(q.forEach(function(Pe){let Ce=Ge.get(Pe).currentProgram;(Ce===void 0||Ce.isReady())&&q.delete(Pe)}),q.size===0){Z(T);return}setTimeout(Te,10)}At.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let Sl=null;function Ud(T){Sl&&Sl(T)}function nh(){Qi.stop()}function ih(){Qi.start()}let Qi=new qu;Qi.setAnimationLoop(Ud),typeof self<"u"&&Qi.setContext(self),this.setAnimationLoop=function(T){Sl=T,de.setAnimationLoop(T),T===null?Qi.stop():Qi.start()},de.addEventListener("sessionstart",nh),de.addEventListener("sessionend",ih),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){He("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;F!==null&&F.renderStart(T,O);let ee=de.enabled===!0&&de.isPresenting===!0,q=P!==null&&(j===null||ee)&&P.begin(C,j);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(de.cameraAutoUpdate===!0&&de.updateCamera(O),O=de.getCamera()),T.isScene===!0&&T.onBeforeRender(C,T,O,j),R=ie.get(T,w.length),R.init(O),R.state.textureUnits=Xe.getTextureUnits(),w.push(R),Ke.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?ct.setFromArrayCamera(O):Ie.setFromProjectionMatrix(Ke,zn,O.reversedDepth),ut=this.localClippingEnabled,Qe=se.init(this.clippingPlanes,ut),A=be.get(T,x.length),A.init(),x.push(A),this.info.render.frame++,de.enabled===!0&&de.isPresenting===!0){let Pe=C.xr.getDepthSensingMesh();Pe!==null&&bl(Pe,O,-1/0,C.sortObjects)}bl(T,O,0,C.sortObjects),A.finish(),F!==null&&F.updateLights(R.state.lightsArray),C.sortObjects===!0&&A.sort(J,le),Un=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,Un&&U.addToRenderList(A,T),this.info.autoReset===!0&&this.info.reset(),Qe===!0&&se.beginShadows();let Z=R.state.shadowsArray;if(ve.render(Z,T,O),Qe===!0&&se.endShadows(),(q&&P.hasRenderPass())===!1){let Pe=A.opaque,Me=A.transmissive;if(R.setupLights(),O.isArrayCamera){let Ce=O.cameras;if(Me.length>0)for(let Fe=0,qe=Ce.length;Fe<qe;Fe++){let it=Ce[Fe];rh(Pe,Me,T,it)}Un&&U.render(T);for(let Fe=0,qe=Ce.length;Fe<qe;Fe++){let it=Ce[Fe];sh(A,T,it,it.viewport)}}else Me.length>0&&rh(Pe,Me,T,O),Un&&U.render(T),sh(A,T,O)}j!==null&&k===0&&(Xe.updateMultisampleRenderTarget(j),Xe.updateRenderTargetMipmap(j)),q&&P.end(C),T.isScene===!0&&T.onAfterRender(C,T,O),_e.resetDefaultState(),X=-1,Q=null,w.pop(),w.length>0?(R=w[w.length-1],Xe.setTextureUnits(R.state.textureUnits),Qe===!0&&se.setGlobalState(C.clippingPlanes,R.state.camera)):R=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,F!==null&&F.renderEnd()};function bl(T,O,ee,q){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)ee=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)R.pushLight(T),T.castShadow&&R.pushShadow(T);else if(T.isSprite){let Pe=O.isArrayCamera?ct:Ie;if(!T.frustumCulled||T.intersectsFrustum(Pe)){q&&Ct.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ke);let Me=ue.update(T),Ce=T.material;Ce.visible&&A.push(T,Me,Ce,ee,Ct.z,null,O)}}else if(T.isMesh||T.isLine||T.isPoints){let Pe=O.isArrayCamera?ct:Ie;if(!T.frustumCulled||T.intersectsFrustum(Pe)){let Me=ue.update(T),Ce=T.material;if(q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ct.copy(T.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),Ct.copy(Me.boundingSphere.center)),Ct.applyMatrix4(T.matrixWorld).applyMatrix4(Ke)),Array.isArray(Ce)){let Fe=Me.groups;for(let qe=0,it=Fe.length;qe<it;qe++){let Le=Fe[qe],st=Ce[Le.materialIndex];st&&st.visible&&A.push(T,Me,st,ee,Ct.z,Le,O)}}else Ce.visible&&A.push(T,Me,Ce,ee,Ct.z,null,O)}}}let Te=T.children;for(let Pe=0,Me=Te.length;Pe<Me;Pe++)bl(Te[Pe],O,ee,q)}function sh(T,O,ee,q){let{opaque:Z,transmissive:Te,transparent:Pe}=T;R.setupLightsView(ee),Qe===!0&&se.setGlobalState(C.clippingPlanes,ee),q&&we.viewport(te.copy(q)),Z.length>0&&ca(Z,O,ee),Te.length>0&&ca(Te,O,ee),Pe.length>0&&ca(Pe,O,ee),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function rh(T,O,ee,q){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[q.id]===void 0){let Le=At.has("EXT_color_buffer_half_float")||At.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[q.id]=new gn(1,1,{generateMipmaps:!0,type:Le?jn:Pn,minFilter:kn,samples:Math.max(4,Et.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:rt.workingColorSpace})}let Te=R.state.transmissionRenderTarget[q.id],Pe=q.viewport||te;Te.setSize(Pe.z*C.transmissionResolutionScale,Pe.w*C.transmissionResolutionScale);let Me=C.getRenderTarget(),Ce=C.getActiveCubeFace(),Fe=C.getActiveMipmapLevel();C.setRenderTarget(Te),C.getClearColor($),he=C.getClearAlpha(),he<1&&C.setClearColor(16777215,.5),C.clear(),Un&&U.render(ee);let qe=C.toneMapping;C.toneMapping=li;let it=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),R.setupLightsView(q),Qe===!0&&se.setGlobalState(C.clippingPlanes,q),ca(T,ee,q),Xe.updateMultisampleRenderTarget(Te),Xe.updateRenderTargetMipmap(Te),At.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let st=0,Dt=O.length;st<Dt;st++){let yt=O[st],{object:vt,geometry:rn,material:Ne,group:fn}=yt;if(Ne.side===cn&&vt.layers.test(q.layers)){let ht=Ne.side;Ne.side=Ht,Ne.needsUpdate=!0,ah(vt,ee,q,rn,Ne,fn),Ne.side=ht,Ne.needsUpdate=!0,Le=!0}}Le===!0&&(Xe.updateMultisampleRenderTarget(Te),Xe.updateRenderTargetMipmap(Te))}C.setRenderTarget(Me,Ce,Fe),C.setClearColor($,he),it!==void 0&&(q.viewport=it),C.toneMapping=qe}function ca(T,O,ee){let q=O.isScene===!0?O.overrideMaterial:null;for(let Z=0,Te=T.length;Z<Te;Z++){let Pe=T[Z],{object:Me,geometry:Ce,group:Fe}=Pe,qe=Pe.material;qe.allowOverride===!0&&q!==null&&(qe=q),Me.layers.test(ee.layers)&&ah(Me,O,ee,Ce,qe,Fe)}}function ah(T,O,ee,q,Z,Te){F!==null&&Z.isNodeMaterial&&F.setObject(T,Z),T.onBeforeRender(C,O,ee,q,Z,Te),T.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Z.onBeforeRender(C,O,ee,q,T,Te),Z.transparent===!0&&Z.side===cn&&Z.forceSinglePass===!1?(Z.side=Ht,Z.needsUpdate=!0,C.renderBufferDirect(ee,O,q,Z,T,Te),Z.side=Wi,Z.needsUpdate=!0,C.renderBufferDirect(ee,O,q,Z,T,Te),Z.side=cn):C.renderBufferDirect(ee,O,q,Z,T,Te),T.onAfterRender(C,O,ee,q,Z,Te)}function oh(T){let O=0;for(let ee of T)ee.texture!==null&&O++;return O}function ar(T,O,ee){O.isScene!==!0&&(O=dn);let q=Ge.get(T),Z=R.state.lights,Te=R.state.shadowsArray,Pe=Z.state.version,Me=oe.getParameters(T,Z.state,Te,O,ee,R.state.lightProbeGridArray),Ce=oe.getProgramCacheKey(Me),Fe=q.programs;q.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?O.environment:null,q.fog=O.fog;let qe=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;q.envMap=I.get(T.envMap||q.environment,qe),q.envMapRotation=q.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,Fe===void 0&&(T.addEventListener("dispose",gt),Fe=new Map,q.programs=Fe,q.programVariants=new Map);let it=Fe.get(Ce);if(it!==void 0){if(q.currentProgram===it&&q.lightsStateVersion===Pe)return ch(T,Me),it}else Me.uniforms=oe.getUniforms(T),F!==null&&T.isNodeMaterial&&F.build(T,ee,Me),T.onBeforeCompile(Me,C),it=oe.acquireProgram(Me,Ce),Fe.set(Ce,it),q.uniforms=Me.uniforms;let Le=q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Le.clippingPlanes=se.uniform),ch(T,Me),q.needsLights=zd(T),q.lightsStateVersion=Pe,q.needsLights&&(Le.ambientLightColor.value=Z.state.ambient,Le.lightProbe.value=Z.state.probe,Le.sunLights.value=Z.state.sun,Le.sunLightShadows.value=Z.state.sunShadow,Le.directionalLights.value=Z.state.directional,Le.directionalLightShadows.value=Z.state.directionalShadow,Le.spotLights.value=Z.state.spot,Le.spotLightShadows.value=Z.state.spotShadow,Le.rectAreaLights.value=Z.state.rectArea,Le.ltc_1.value=Z.state.rectAreaLTC1,Le.ltc_2.value=Z.state.rectAreaLTC2,Le.pointLights.value=Z.state.point,Le.pointLightShadows.value=Z.state.pointShadow,Le.hemisphereLights.value=Z.state.hemi,Le.sunShadowMatrix.value=Z.state.sunShadowMatrix,Le.sunShadowCascade.value=Z.state.sunShadowCascade,Le.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Le.spotLightMatrix.value=Z.state.spotLightMatrix,Le.spotLightMap.value=Z.state.spotLightMap,Le.pointShadowMatrix.value=Z.state.pointShadowMatrix),q.numLightProbeGrids=oh(R.state.lightProbeGridArray),q.currentProgram=it,q.uniformsList=null,it}function Fd(T,O,ee,q,Z){let Te=Ge.get(T),Pe=Te.currentProgram.id+","+q+","+Z,Me=Te.programVariants.get(Pe);return Me===void 0?(Me=ar(T,O,ee),Te.programVariants.set(Pe,Me)):(Te.currentProgram=Me,Te.uniformsList=null,Te.outputColorSpace=q,Te.toneMapping=Z),Me}function lh(T){if(T.uniformsList===null){let O=T.currentProgram.getUniforms();T.uniformsList=Js.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function ch(T,O){let ee=Ge.get(T);ee.outputColorSpace=O.outputColorSpace,ee.batching=O.batching,ee.batchingColor=O.batchingColor,ee.instancing=O.instancing,ee.instancingColor=O.instancingColor,ee.instancingMorph=O.instancingMorph,ee.skinning=O.skinning,ee.morphTargets=O.morphTargets,ee.morphNormals=O.morphNormals,ee.morphColors=O.morphColors,ee.morphTargetsCount=O.morphTargetsCount,ee.numClippingPlanes=O.numClippingPlanes,ee.numIntersection=O.numClipIntersection,ee.vertexAlphas=O.vertexAlphas,ee.vertexTangents=O.vertexTangents,ee.toneMapping=O.toneMapping}function Od(T,O,ee,q,Z){O.isScene!==!0&&(O=dn),Xe.resetTextureUnits();let Te=O.fog,Pe=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?O.environment:null,Me=j===null?C.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:rt.workingColorSpace,Ce=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Fe=I.get(q.envMap||Pe,Ce),qe=q.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,it=!!ee.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Le=!!ee.morphAttributes.position,st=!!ee.morphAttributes.normal,Dt=!!ee.morphAttributes.color,yt=li;q.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(yt=C.toneMapping);let vt=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,rn=vt!==void 0?vt.length:0,Ne=Ge.get(q),fn=R.state.lights;if(Qe===!0&&(ut===!0||T!==Q)){let Rt=T===Q&&q.id===X;se.setState(q,T,Rt)}let ht=!1,es=!1;q.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==fn.state.version||Z.isBatchedMesh&&Ne.batching===!1||!Z.isBatchedMesh&&Ne.batching===!0||Z.isBatchedMesh&&Ne.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Ne.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Ne.instancing===!1||!Z.isInstancedMesh&&Ne.instancing===!0||Z.isSkinnedMesh&&Ne.skinning===!1||!Z.isSkinnedMesh&&Ne.skinning===!0||Z.isInstancedMesh&&Ne.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Ne.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Ne.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Ne.instancingMorph===!1&&Z.morphTexture!==null||Ne.envMap!==Fe||q.fog===!0&&Ne.fog!==Te||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==se.numPlanes||Ne.numIntersection!==se.numIntersection)||Ne.vertexAlphas!==qe||Ne.vertexTangents!==it||Ne.morphTargets!==Le||Ne.morphNormals!==st||Ne.morphColors!==Dt||Ne.morphTargetsCount!==rn||Ne.numLightProbeGrids!==oh(R.state.lightProbeGridArray)?ht=!0:(Ne.outputColorSpace!==Me||Ne.toneMapping!==yt)&&(es=!0):(ht=!0,Ne.__version=q.version);let an=Ne.currentProgram;(ht===!0||es===!0)&&(an=es===!0?Fd(q,O,Z,Me,yt):ar(q,O,Z),F&&q.isNodeMaterial&&F.onUpdateProgram(q,an,Ne));let ha=!1,Ri=!1,ts=!1,lt=an.getUniforms(),en=Ne.uniforms;if(we.useProgram(an.program)&&(ha=!0,Ri=!0,ts=!0),q.id!==X&&(X=q.id,Ri=!0),ha||Q!==T){we.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),lt.setValue(V,"projectionMatrix",T.projectionMatrix),lt.setValue(V,"viewMatrix",T.matrixWorldInverse);let Jt=lt.map.cameraPosition;Jt!==void 0&&Jt.setValue(V,Bt.setFromMatrixPosition(T.matrixWorld)),Et.logarithmicDepthBuffer&&lt.setValue(V,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&lt.setValue(V,"isOrthographic",T.isOrthographicCamera===!0),Q!==T&&(Q=T,Ri=!0,ts=!0)}if(Ne.needsLights&&(fn.state.sunShadowMap.length>0&&lt.setValue(V,"sunShadowMap",fn.state.sunShadowMap,Xe),fn.state.directionalShadowMap.length>0&&lt.setValue(V,"directionalShadowMap",fn.state.directionalShadowMap,Xe),fn.state.spotShadowMap.length>0&&lt.setValue(V,"spotShadowMap",fn.state.spotShadowMap,Xe),fn.state.pointShadowMap.length>0&&lt.setValue(V,"pointShadowMap",fn.state.pointShadowMap,Xe)),Z.isSkinnedMesh){lt.setOptional(V,Z,"bindMatrix"),lt.setOptional(V,Z,"bindMatrixInverse");let Rt=Z.skeleton;Rt&&(Rt.boneTexture===null&&Rt.computeBoneTexture(),lt.setValue(V,"boneTexture",Rt.boneTexture,Xe))}Z.isBatchedMesh&&(lt.setOptional(V,Z,"batchingTexture"),lt.setValue(V,"batchingTexture",Z._matricesTexture,Xe),lt.setOptional(V,Z,"batchingIdTexture"),lt.setValue(V,"batchingIdTexture",Z._indirectTexture,Xe),lt.setOptional(V,Z,"batchingColorTexture"),Z._colorsTexture!==null&&lt.setValue(V,"batchingColorTexture",Z._colorsTexture,Xe));let Hn=ee.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&re.update(Z,ee,an),(Ri||Ne.receiveShadow!==Z.receiveShadow)&&(Ne.receiveShadow=Z.receiveShadow,lt.setValue(V,"receiveShadow",Z.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&O.environment!==null&&(en.envMapIntensity.value=O.environmentIntensity),en.dfgLUT!==void 0&&(en.dfgLUT.value=g_()),Ri){if(lt.setValue(V,"toneMappingExposure",C.toneMappingExposure),Ne.needsLights&&Bd(en,ts),Te&&q.fog===!0&&ge.refreshFogUniforms(en,Te),ge.refreshMaterialUniforms(en,q,H,G,R.state.transmissionRenderTarget[T.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){let Rt=y,Jt=0;for(let fi of R.state.lightProbeGridArray)fi.texture!==null&&(Rt.textures[Jt]=fi.texture,Rt.min[Jt]=fi.boundingBox.min,Rt.max[Jt]=fi.boundingBox.max,Rt.resolution[Jt]=fi.resolution,Jt++);for(let fi in Rt)Rt[fi].length=Jt;en.probesSH.value=Rt.textures,en.probesMin.value=Rt.min,en.probesMax.value=Rt.max,en.probesResolution.value=Rt.resolution}Js.upload(V,lh(Ne),en,Xe)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Js.upload(V,lh(Ne),en,Xe),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&lt.setValue(V,"center",Z.center),lt.setValue(V,"modelViewMatrix",Z.modelViewMatrix),lt.setValue(V,"normalMatrix",Z.normalMatrix),lt.setValue(V,"modelMatrix",Z.matrixWorld),q.uniformsGroups!==void 0){let Rt=q.uniformsGroups;for(let Jt=0,fi=Rt.length;Jt<fi;Jt++){let uh=Rt[Jt];Oe.update(uh,an),Oe.bind(uh,an)}}return an}function Bd(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.sunLights.needsUpdate=O,T.sunLightShadows.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function zd(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(T,O,ee){let q=Ge.get(T);q.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Ge.get(T.texture).__webglTexture=O,Ge.get(T.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:ee,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,O){let ee=Ge.get(T);ee.__webglFramebuffer=O,ee.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(T,O=0,ee=0){j=T,z=O,k=ee;let q=null,Z=!1,Te=!1;if(T){let Me=Ge.get(T);if(Me.__useDefaultFramebuffer!==void 0){we.bindFramebuffer(V.FRAMEBUFFER,Me.__webglFramebuffer),te.copy(T.viewport),ce.copy(T.scissor),xe=T.scissorTest,we.viewport(te),we.scissor(ce),we.setScissorTest(xe),X=-1;return}else if(Me.__webglFramebuffer===void 0)Xe.setupRenderTarget(T);else if(Me.__hasExternalTextures)Xe.rebindTextures(T,Ge.get(T.texture).__webglTexture,Ge.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let qe=T.depthTexture;if(Me.__boundDepthTexture!==qe){if(qe!==null&&Ge.has(qe)&&(T.width!==qe.image.width||T.height!==qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(T)}}let Ce=T.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(Te=!0);let Fe=Ge.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Fe[O])?q=Fe[O][ee]:q=Fe[O],Z=!0):T.samples>0&&Xe.useMultisampledRTT(T)===!1?q=Ge.get(T).__webglMultisampledFramebuffer:Array.isArray(Fe)?q=Fe[ee]:q=Fe,te.copy(T.viewport),ce.copy(T.scissor),xe=T.scissorTest}else te.copy(pe).multiplyScalar(H).floor(),ce.copy(Re).multiplyScalar(H).floor(),xe=Ue;if(ee!==0&&(q=K),we.bindFramebuffer(V.FRAMEBUFFER,q)&&we.drawBuffers(T,q),we.viewport(te),we.scissor(ce),we.setScissorTest(xe),Z){let Me=Ge.get(T.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+O,Me.__webglTexture,ee)}else if(Te){let Me=O;for(let Ce=0;Ce<T.textures.length;Ce++){let Fe=Ge.get(T.textures[Ce]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Ce,Fe.__webglTexture,ee,Me)}}else if(T!==null&&ee!==0){let Me=Ge.get(T.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Me.__webglTexture,ee)}X=-1};function hh(T){let O=Ge.get(T);return(O.__readFormat!==T.format||O.__readType!==T.type)&&(O.__readFormat=T.format,O.__readType=T.type,O.__formatReadable=Et.textureFormatReadable(T.format),O.__typeReadable=Et.textureTypeReadable(T.type)),O}this.readRenderTargetPixels=function(T,O,ee,q,Z,Te,Pe,Me=0){if(!(T&&T.isWebGLRenderTarget)){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=Ge.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ce=Ce[Pe],Array.isArray(Ce)&&(Ce=Ce[0])),Ce){we.bindFramebuffer(V.FRAMEBUFFER,Ce);try{let Fe=T.textures[Me],qe=Fe.format,it=Fe.type;T.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Me);let Le=hh(Fe);if(Le.__formatReadable===!1){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Le.__typeReadable===!1){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-q&&ee>=0&&ee<=T.height-Z&&V.readPixels(O,ee,q,Z,me.convert(qe),me.convert(it),Te)}finally{let Fe=j!==null?Ge.get(j).__webglFramebuffer:null;we.bindFramebuffer(V.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(T,O,ee,q,Z,Te,Pe,Me=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=Ge.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ce=Ce[Pe],Array.isArray(Ce)&&(Ce=Ce[0])),Ce)if(O>=0&&O<=T.width-q&&ee>=0&&ee<=T.height-Z){we.bindFramebuffer(V.FRAMEBUFFER,Ce);let Fe=T.textures[Me],qe=Fe.format,it=Fe.type;T.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Me);let Le=hh(Fe);if(Le.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Le.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let st=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,st),V.bufferData(V.PIXEL_PACK_BUFFER,Te.byteLength,V.STREAM_READ),V.readPixels(O,ee,q,Z,me.convert(qe),me.convert(it),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);let Dt=j!==null?Ge.get(j).__webglFramebuffer:null;we.bindFramebuffer(V.FRAMEBUFFER,Dt);let yt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await xu(V,yt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,st),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Te),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(st),V.deleteSync(yt),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,O=null,ee=0){let q=Math.pow(2,-ee),Z=Math.floor(T.image.width*q),Te=Math.floor(T.image.height*q),Pe=O!==null?O.x:0,Me=O!==null?O.y:0;Xe.setTexture2D(T,0),V.copyTexSubImage2D(V.TEXTURE_2D,ee,0,0,Pe,Me,Z,Te),we.unbindTexture()},this.copyTextureToTexture=function(T,O,ee=null,q=null,Z=0,Te=0){let Pe,Me,Ce,Fe,qe,it,Le,st,Dt,yt=T.isCompressedTexture?T.mipmaps[Te]:T.image;if(ee!==null)Pe=ee.max.x-ee.min.x,Me=ee.max.y-ee.min.y,Ce=ee.isBox3?ee.max.z-ee.min.z:1,Fe=ee.min.x,qe=ee.min.y,it=ee.isBox3?ee.min.z:0;else{let lt=Math.pow(2,-Z);Pe=Math.floor(yt.width*lt),Me=Math.floor(yt.height*lt),T.isDataArrayTexture?Ce=yt.depth:T.isData3DTexture?Ce=Math.floor(yt.depth*lt):Ce=1,Fe=0,qe=0,it=0}q!==null?(Le=q.x,st=q.y,Dt=q.z):(Le=0,st=0,Dt=0);let vt=me.convert(O.format),rn=me.convert(O.type),Ne;O.isData3DTexture?(Xe.setTexture3D(O,0),Ne=V.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Xe.setTexture2DArray(O,0),Ne=V.TEXTURE_2D_ARRAY):(Xe.setTexture2D(O,0),Ne=V.TEXTURE_2D),we.activeTexture(V.TEXTURE0),we.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,O.flipY),we.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),we.pixelStorei(V.UNPACK_ALIGNMENT,O.unpackAlignment);let fn=we.getParameter(V.UNPACK_ROW_LENGTH),ht=we.getParameter(V.UNPACK_IMAGE_HEIGHT),es=we.getParameter(V.UNPACK_SKIP_PIXELS),an=we.getParameter(V.UNPACK_SKIP_ROWS),ha=we.getParameter(V.UNPACK_SKIP_IMAGES);we.pixelStorei(V.UNPACK_ROW_LENGTH,yt.width),we.pixelStorei(V.UNPACK_IMAGE_HEIGHT,yt.height),we.pixelStorei(V.UNPACK_SKIP_PIXELS,Fe),we.pixelStorei(V.UNPACK_SKIP_ROWS,qe),we.pixelStorei(V.UNPACK_SKIP_IMAGES,it);let Ri=T.isDataArrayTexture||T.isData3DTexture,ts=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){let lt=Ge.get(T),en=Ge.get(O),Hn=Ge.get(lt.__renderTarget),Rt=Ge.get(en.__renderTarget);we.bindFramebuffer(V.READ_FRAMEBUFFER,Hn.__webglFramebuffer),we.bindFramebuffer(V.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Jt=0;Jt<Ce;Jt++)Ri&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ge.get(T).__webglTexture,Z,it+Jt),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ge.get(O).__webglTexture,Te,Dt+Jt)),V.blitFramebuffer(Fe,qe,Fe+Pe,qe+Me,Le,st,Le+Pe,st+Me,V.DEPTH_BUFFER_BIT,V.NEAREST);we.bindFramebuffer(V.READ_FRAMEBUFFER,null),we.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(Z!==0||T.isRenderTargetTexture||Ge.has(T)){let lt=Ge.get(T),en=Ge.get(O);we.bindFramebuffer(V.READ_FRAMEBUFFER,S),we.bindFramebuffer(V.DRAW_FRAMEBUFFER,L);for(let Hn=0;Hn<Ce;Hn++)Ri?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,lt.__webglTexture,Z,it+Hn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,lt.__webglTexture,Z),ts?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,en.__webglTexture,Te,Dt+Hn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,en.__webglTexture,Te),Z!==0?V.blitFramebuffer(Fe,qe,Fe+Pe,qe+Me,Le,st,Le+Pe,st+Me,V.COLOR_BUFFER_BIT,V.NEAREST):ts?V.copyTexSubImage3D(Ne,Te,Le,st,Dt+Hn,Fe,qe,Pe,Me):V.copyTexSubImage2D(Ne,Te,Le,st,Fe,qe,Pe,Me);we.bindFramebuffer(V.READ_FRAMEBUFFER,null),we.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else ts?T.isDataTexture||T.isData3DTexture?V.texSubImage3D(Ne,Te,Le,st,Dt,Pe,Me,Ce,vt,rn,yt.data):O.isCompressedArrayTexture?V.compressedTexSubImage3D(Ne,Te,Le,st,Dt,Pe,Me,Ce,vt,yt.data):V.texSubImage3D(Ne,Te,Le,st,Dt,Pe,Me,Ce,vt,rn,yt):T.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Te,Le,st,Pe,Me,vt,rn,yt.data):T.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Te,Le,st,yt.width,yt.height,vt,yt.data):V.texSubImage2D(V.TEXTURE_2D,Te,Le,st,Pe,Me,vt,rn,yt);we.pixelStorei(V.UNPACK_ROW_LENGTH,fn),we.pixelStorei(V.UNPACK_IMAGE_HEIGHT,ht),we.pixelStorei(V.UNPACK_SKIP_PIXELS,es),we.pixelStorei(V.UNPACK_SKIP_ROWS,an),we.pixelStorei(V.UNPACK_SKIP_IMAGES,ha),Te===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&V.generateMipmap(Ne),we.unbindTexture()},this.initRenderTarget=function(T){Ge.get(T).__webglFramebuffer===void 0&&Xe.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Xe.setTextureCube(T,0):T.isData3DTexture?Xe.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Xe.setTexture2DArray(T,0):Xe.setTexture2D(T,0),we.unbindTexture()},this.resetState=function(){z=0,k=0,j=null,we.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}};var D={black:"#0b0605",red:"#c01d10",deep:"#7d0f0b",green:"#2f7d2a",leaf:"#5da02f",ochre:"#eb9f1c",gold:"#f6c648",hide:"#f1b95e",skin:"#f0a63a",pale:"#fbe3a0",orange:"#e2641a",blue:"#1d3f8f",plum:"#5e1a3a"},Hc=7,id=i=>{Hc=i},In=()=>(Hc=Hc*16807%2147483647)/2147483647,ui=Math.PI*2;function ae(i,e=!0,t=2.2){let n=i.length,s=[],r=a=>e?i[(a+n*4)%n]:i[Math.max(0,Math.min(n-1,a))];for(let a=0;a<(e?n:n-1);a++){let o=r(a),c=r(a+1),l=r(a-1),u=r(a+2);o[2]&&(l=[2*o[0]-c[0],2*o[1]-c[1]]),c[2]&&(u=[2*c[0]-o[0],2*c[1]-o[1]]);let h=Math.hypot(c[0]-o[0],c[1]-o[1]),d=Math.max(1,Math.round(h/t)),f=.5,p=Math.max(1,Math.hypot(o[0]-l[0],o[1]-l[1])),_=Math.max(1,Math.hypot(u[0]-c[0],u[1]-c[1])),m=[(c[0]-l[0])/(p+h)*h,(c[1]-l[1])/(p+h)*h],g=[(u[0]-o[0])/(h+_)*h,(u[1]-o[1])/(h+_)*h];for(let v=0;v<d;v++){let E=v/d,y=E*E,A=y*E,R=2*A-3*y+1,x=-2*A+3*y,w=A-2*y+E,P=A-y;s.push([R*o[0]+x*c[0]+w*m[0]+P*g[0],R*o[1]+x*c[1]+w*m[1]+P*g[1]])}}return e||s.push(i[n-1].slice(0,2)),s}var Vn=(i,e=!0)=>{let t=new Path2D;return i.forEach((n,s)=>s?t.lineTo(n[0],n[1]):t.moveTo(n[0],n[1])),e&&t.closePath(),t},__=i=>{let e=0;for(let t=0;t<i.length;t++){let n=i[(t+1)%i.length];e+=i[t][0]*n[1]-n[0]*i[t][1]}return e/2};function Tt(i,e,t,{closed:n=!1,off:s=0,from:r=0,to:a=1}={}){let o=n?[...i,i[0]]:i,c=[0];for(let p=1;p<o.length;p++)c.push(c[p-1]+Math.hypot(o[p][0]-o[p-1][0],o[p][1]-o[p-1][1]));let l=c.at(-1)*r,u=c.at(-1)*a,h=Math.max(1,Math.round((u-l)/e)),d=n&&__(i)<0?-1:1,f=1;for(let p=0;p<h+(n?0:1);p++){let _=l+(u-l)*p/h;for(;f<c.length-1&&c[f]<_;)f++;let m=(_-c[f-1])/Math.max(1e-6,c[f]-c[f-1]),g=o[f-1],v=o[f],E=Math.atan2(v[1]-g[1],v[0]-g[0]),y=g[0]+(v[0]-g[0])*m,A=g[1]+(v[1]-g[1])*m;t(y-Math.sin(E)*s*d,A+Math.cos(E)*s*d,E,p,h)}}function sd(i){let e={g:i};return e.hole=t=>{i.save(),i.globalCompositeOperation="destination-out",i.fillStyle="#000",i.strokeStyle="#000",t(i),i.restore()},e.dot=(t,n,s)=>e.hole(()=>{i.beginPath(),i.arc(t,n,s,0,ui),i.fill()}),e.disc=(t,n,s,r,a=1.6)=>{i.beginPath(),i.arc(t,n,s,0,ui),i.fillStyle=r,i.fill(),a&&(i.lineWidth=a,i.strokeStyle=D.black,i.stroke())},e.petal=(t,n,s,r,a,o=.55)=>{let c=Math.cos(s),l=Math.sin(s),u=(h,d)=>[t+h*c-d*l,n+h*l+d*c];i.beginPath(),i.moveTo(...u(0,0)),i.bezierCurveTo(...u(r*.25,-a*.75),...u(r*o+r*.1,-a*.62),...u(r,0)),i.bezierCurveTo(...u(r*o+r*.1,a*.62),...u(r*.25,a*.75),...u(0,0)),i.closePath()},e.cutPetal=(...t)=>e.hole(()=>{e.petal(...t),i.fill()}),e.paint=(t,n,{line:s=2.6,stroke:r=D.black}={})=>{let a=Vn(t);return i.fillStyle=n,i.fill(a),s&&(i.lineJoin="round",i.lineWidth=s,i.strokeStyle=r,i.stroke(a)),a},e.line=(t,n=1.6,s=D.black,r=!1)=>{i.lineCap="round",i.lineJoin="round",i.lineWidth=n,i.strokeStyle=s,i.stroke(Vn(t,r))},e.clip=(t,n)=>{i.save(),i.clip(Vn(t)),n(),i.restore()},e.perf=(t,n=5,s=5.5,r=1.25,a={})=>Tt(t,s,(o,c)=>e.dot(o,c,r),{closed:!0,off:n,...a}),e.rosette=(t,n,s,r=8,{ring:a=!0,col:o,rot:c=0,core:l=!0}={})=>{o&&e.disc(t,n,s,o,1.8);for(let h=0;h<r;h++)e.cutPetal(t,n,c+h/r*ui,0,0);let u=s*.26;for(let h=0;h<r;h++){let d=c+h/r*ui;e.cutPetal(t+Math.cos(d)*u,n+Math.sin(d)*u,d,s*.5,s*2.1/r)}if(l&&e.dot(t,n,s*.12),a)for(let h=0;h<r;h++){let d=c+(h+.5)/r*ui;e.dot(t+Math.cos(d)*s*.76,n+Math.sin(d)*s*.76,s*.06+.35)}},e.band=(t,n,s,r="diamond",{gap:a=n*1.15,line:o=1.7,col2:c=D.gold,closed:l=!1,edge:u=!0}={})=>{i.lineCap="butt",i.lineJoin="round",u&&e.lineB(t,n+o*2,D.black,l),e.lineB(t,n,s,l),Tt(t,a,(h,d,f,p)=>{i.save(),i.translate(h,d),i.rotate(f);let _=n*.34;if(r==="diamond")e.hole(()=>{i.beginPath(),i.moveTo(-_*.8,0),i.lineTo(0,-_),i.lineTo(_*.8,0),i.lineTo(0,_),i.fill()});else if(r==="dot")e.dot(0,0,_*.8);else if(r==="petal")e.cutPetal(0,_*1.05,-Math.PI/2,_*2.1,a*.5);else if(r==="flower"){for(let m=0;m<5;m++)e.cutPetal(0,0,-1.57+m/5*ui,_*1.15,_*.62);i.fillStyle=D.black,i.beginPath(),i.arc(0,0,_*.22,0,ui),i.fill()}else r==="zig"?(i.fillStyle=c,i.beginPath(),i.moveTo(-a/2,n/2),i.lineTo(0,-n/2),i.lineTo(a/2,n/2),i.fill(),e.dot(0,n*.2,n*.12)):r==="slit"?e.hole(()=>{i.beginPath(),i.ellipse(0,0,a*.16,_*1.05,.5,0,ui),i.fill()}):r==="bead"&&(i.fillStyle=p%2?c:D.pale,i.beginPath(),i.arc(0,0,n*.4,0,ui),i.fill(),i.lineWidth=1,i.strokeStyle=D.black,i.stroke(),e.dot(0,0,n*.13));i.restore()},{closed:l})},e.lineB=(t,n,s,r=!1)=>{i.lineWidth=n,i.strokeStyle=s,i.stroke(Vn(t,r))},e.vine=(t,n,s,{stem:r=1.3,col:a=D.black,cut:o=!0,w:c=s*.5,closed:l=!1}={})=>{e.line(t,r,a,l),Tt(t,n,(u,h,d,f)=>{let p=f%2?1:-1;o?e.cutPetal(u+Math.cos(d+p)*1.6,h+Math.sin(d+p)*1.6,d+p*.95,s,c):(e.petal(u,h,d+p*.95,s,c),i.fillStyle=a,i.fill())},{closed:l})},e.tile=(t,n,s,r,{rot:a=0,half:o=!0}={})=>e.clip(t,()=>{let c=1e9,l=-1e9,u=1e9,h=-1e9;for(let[m,g]of t)c=Math.min(c,m),l=Math.max(l,m),u=Math.min(u,g),h=Math.max(h,g);i.save();let d=(c+l)/2,f=(u+h)/2,p=Math.hypot(l-c,h-u)/2+n;i.translate(d,f),i.rotate(a);let _=0;for(let m=-Math.ceil(p/s)*s;m<=p;m+=s,_++)for(let g=-Math.ceil(p/n)*n+(o&&_%2?n/2:0);g<=p;g+=n)r(g,m,_);i.restore()}),e.eye=(t,n,s,r=1,{white:a=D.pale}={})=>{i.save(),i.translate(t,n),i.scale(r*s,s);let o=ae([[-15,1,1],[-6,-7],[5,-7.5],[17,0,1]],!1,1),c=ae([[17,0,1],[6,6],[-6,6],[-15,1,1]],!1,1),l=[...o,...c];e.hole(()=>i.fill(Vn(l))),i.fillStyle=a,i.globalAlpha=.35,i.fill(Vn(l)),i.globalAlpha=1,i.lineWidth=2,i.strokeStyle=D.black,i.stroke(Vn(l)),e.line(o,3.2),i.fillStyle=D.black,i.beginPath(),i.arc(3,-.8,5.4,0,ui),i.fill(),e.dot(4.6,-2.4,1.2),i.restore()},e}var Ft=Math.PI*2,Zr={},b,W,pt=(i,e,t,n=1)=>Zr[i]={name:i,box:e,draw:t,s:n},Wc=i=>[...i,...i.slice().reverse().filter(e=>Math.abs(e[0])>.01).map(([e,t,n])=>[-e,t,n])],Ai=(i,e,t,n,s,r=t,a=24)=>Array.from({length:a+1},(o,c)=>{let l=n+(s-n)*c/a;return[i+Math.cos(l)*t,e+Math.sin(l)*r]});var xn=236;pt("dancerBody",[-175,-168,175,xn+14],()=>{for(let d of[-1,1]){let f=ae([[d*24,-8,1],[d*78,8],[d*120,58],[d*146,120],[d*168,150,1],[d*150,158,1],[d*128,172,1],[d*108,122],[d*74,62],[d*30,22,1]]);b.paint(f,D.green),b.clip(f,()=>{for(let p=0;p<7;p++){let _=d*(52+p*14),m=14+p*19;b.rosette(_,m,7.5,6,{ring:!1})}}),b.band(ae([[d*118,170,1],[d*160,138,1]],!1),9,D.red,"dot",{gap:8});for(let p=0;p<6;p++){let _=d*(122+p*8),m=176-p*6;b.line([[_,m-6],[_+d*5,m+9]],2.2,D.ochre),b.line([[_,m-6],[_+d*5,m+9]],.8)}b.perf(f,4.5,6.5,1)}let i=d=>34+112*Math.pow(Math.max(0,d)/xn,.62),e=[];for(let d=0;d<=20;d++){let f=-6+(xn+6)*d/20;e.push([i(f),f])}let t=[],n=14;for(let d=0;d<=n*8;d++){let f=1-d/(n*8)*2;t.push([f*i(xn),xn+8*Math.abs(Math.sin(d/8*Math.PI))-12*f*f])}let s=[...e,...t,...e.slice().reverse().map(([d,f])=>[-d,f])];b.paint(s,D.red,{line:3});let r=(d,f)=>{let p=[];for(let _=0;_<=14;_++){let m=4+(xn-50)*_/14;p.push([d*i(m),m])}for(let _=14;_>=0;_--){let m=4+(xn-50)*_/14;p.push([f*i(m),m])}return p},a=[-1,-.74,-.5,-.27,.27,.5,.74,1],o=[D.green,D.red,D.ochre,null,D.ochre,D.red,D.green];for(let d=0;d<7;d++){if(!o[d])continue;let f=r(a[d],a[d+1]);b.clip(s,()=>b.paint(f,o[d],{line:2}));let p=(a[d]+a[d+1])/2,_=[];for(let m=0;m<=14;m++){let g=20+(xn-78)*m/14;_.push([p*i(g),g])}o[d]===D.ochre?Tt(_,25,(m,g,v,E,y)=>{let A=5.5+6*E/y;b.disc(m,g,A+1.6,D.red,1.4),b.rosette(m,g,A,8,{ring:!1})}):o[d]===D.red?b.vine(_,9.5,10,{stem:1.6}):Tt(_,15,(m,g,v,E,y)=>{let A=3+4*E/y;for(let R of[-1,1])b.cutPetal(m,g,v+R*.9,A*1.9,A*1.1);b.dot(m+Math.cos(v)*A*1.3,g+Math.sin(v)*A*1.3,1.5)})}let c=r(-.25,.25);b.paint(c,D.gold,{line:2.4}),b.clip(c,()=>{for(let d=-3;d<=3;d++){let f=[];for(let p=0;p<=12;p++){let _=(xn-46)*p/12;f.push([d/3.5*.25*i(_),_])}(d%2===0||d===3||d===-3)&&b.line(f,1.5),Tt(f,9,(p,_,m,g)=>g>1&&(d%2?b.cutPetal(p,_,m,6.5,3.4):0))}for(let d=30;d<xn-50;d+=32){let f=Ai(0,d-30,i(d)*.3,.25*Math.PI,.75*Math.PI,32);b.line(f,5,D.red),b.line(f.map(([p,_])=>[p,_-3]),1),b.line(f.map(([p,_])=>[p,_+3]),1)}});let l=(d,f)=>{let p=[];for(let _=0;_<=40;_++){let m=-1+_/20;p.push([m*i(xn)*(d/xn*.03+.965),d+f-12*m*m])}return p};b.clip(s,()=>{b.band(l(xn-41,0),9,D.ochre,"dot",{gap:8}),b.band(l(xn-23,0),22,D.black,"petal",{gap:13,edge:!1}),b.band(l(xn-7,0),7,D.gold,"slit",{gap:7})}),b.line(t,3),b.line(e,3),b.line(e.map(([d,f])=>[-d,f]),3);let u=ae(Wc([[0,-150],[15,-150,1],[18,-139],[50,-134],[66,-124],[66,-108],[47,-92],[44,-74],[35,-46],[31,-24],[38,2,1],[0,6]]));b.paint(u,D.skin,{line:3});let h=ae(Wc([[0,-106],[20,-118],[36,-136,1],[54,-132],[66,-122],[66,-106],[47,-90],[44,-70,1],[22,-64],[0,-68]]));b.paint(h,D.green,{line:2.2});for(let d of[-1,1])b.disc(d*24,-88,14.5,D.red,2),b.rosette(d*24,-88,12,8,{});b.tile(h,8,7,(d,f)=>{Math.hypot(Math.abs(d)-24,f+88-0)>9999}),Tt(h,6,(d,f)=>b.dot(d,f,1),{closed:!0,off:4});for(let d of[-1,1])b.band(ae([[d*45,-72],[d*24,-63],[0,-66]],!1),5,D.gold,"dot",{gap:6});b.dot(0,-26,2),b.line(Ai(0,-31,8,.3,Math.PI-.3),1.2),Tt(ae([[-33,-38],[0,-14],[33,-38]],!1),6,(d,f)=>{b.disc(d,f,2.1,D.red,.9)}),b.band(Ai(0,-150,21,.15,Math.PI-.15,19),6,D.red,"dot",{gap:6.5}),b.band(Ai(0,-152,32,.3,Math.PI-.3,36),8,D.gold,"petal",{gap:7}),Tt(Ai(0,-154,44,.5,Math.PI-.5,64),6.4,(d,f,p,_)=>{b.disc(d,f,3,_%2?D.red:D.gold,1.1),b.dot(d,f,.8)}),b.disc(0,-86,8.5,D.red,1.8),b.rosette(0,-86,7.5,6,{ring:!1}),b.petal(0,-78,Math.PI/2,13,9),W.fillStyle=D.gold,W.fill(),W.lineWidth=1.4,W.strokeStyle=D.black,W.stroke(),b.dot(0,-71,1.5),b.band(ae([[-40,-2],[0,6],[40,-2]],!1),15,D.black,"flower",{gap:14.5,edge:!1}),b.band(ae([[-40,-12],[0,-4],[40,-12]],!1),4,D.gold,"x"),b.band(ae([[-43,9],[0,17],[43,9]],!1),4,D.gold,"x"),b.disc(0,5,12.5,D.red,2.2),b.rosette(0,5,11,10,{});for(let d of[-1,1])for(let f=1;f<5;f++){let p=d*f*9.5,_=19-f*1.6;b.petal(p,_,Math.PI/2,13,8),W.fillStyle=f%2?D.red:D.gold,W.fill(),W.lineWidth=1.2,W.strokeStyle=D.black,W.stroke(),b.dot(p,_+6.5,1.4)}b.dot(-58,-120,2.2),b.dot(58,-120,2.2)});pt("dancerHead",[-100,-196,92,26],()=>{b.disc(-58,-92,36,D.black,0),b.disc(-58,-92,33,D.red,2);for(let a=0;a<16;a++){let o=a/16*Ft;b.petal(-58+Math.cos(o)*17,-92+Math.sin(o)*17,o,16,7),W.fillStyle=a%2?D.gold:D.pale,W.fill(),W.lineWidth=1.1,W.strokeStyle=D.black,W.stroke(),b.dot(-58+Math.cos(o)*25,-92+Math.sin(o)*25,1.3)}b.disc(-58,-92,16,D.green,1.6),b.rosette(-58,-92,14,8,{});for(let a=0;a<22;a++){let o=a/22*Ft;b.dot(-58+Math.cos(o)*34.4,-92+Math.sin(o)*34.4,.9)}let t=ae([[-22,14,1],[-20,-10],[-24,-34],[-40,-66],[-44,-100],[-24,-134],[8,-140],[34,-128],[43,-112],[45,-98],[47,-90],[58,-74],[66,-64],[63,-59],[51,-57],[50,-52],[58,-47],[58,-42],[51,-39],[56,-35],[54,-29],[46,-26],[46,-20],[40,-10],[28,-5],[18,-6],[14,2],[20,16,1],[0,21]]);b.paint(t,D.skin,{line:3});let n=ae([[-22,-30],[-38,-60],[-47,-98],[-28,-138],[8,-146],[38,-132],[47,-110],[36,-112],[20,-112],[4,-100],[-4,-84],[-8,-64],[-18,-48]]);b.paint(n,D.black,{line:2});for(let a=0;a<4;a++){let o=ae([[-34+a*7,-66+a*2],[-34+a*9,-98-a*2],[-10+a*7,-126+a*3.4],[22+a*3,-122+a*3.5]],!1);Tt(o,6.5,(c,l,u)=>b.hole(()=>{W.beginPath(),W.ellipse(c,l,2.4,.75,u,0,Ft),W.fill()}))}let s=ae([[-38,-132],[-14,-150],[16,-152],[40,-138],[50,-116]],!1),r=ae([[-40,-130],[-20,-148],[14,-152],[40,-138],[52,-114]],!1);Tt(r,11.5,(a,o,c,l,u)=>{let h=1-Math.abs(l/u-.5)*1.1,d=15+23*h;b.petal(a,o,c-Math.PI/2,d,13),W.fillStyle=l%2?D.red:D.gold,W.fill(),W.lineWidth=1.7,W.strokeStyle=D.black,W.stroke(),b.cutPetal(a+Math.cos(c-1.57)*d*.25,o+Math.sin(c-1.57)*d*.25,c-1.57,d*.45,4.4),b.disc(a+Math.cos(c-1.57)*d,o+Math.sin(c-1.57)*d,2.6,D.red,1.1)}),b.band(s,12,D.green,"flower",{gap:11.5}),b.band(s.map(([a,o])=>[a*.93-0,o*.93-2]),4,D.gold,"x"),b.petal(44,-114,2.1,15,9),W.fillStyle=D.red,W.fill(),W.lineWidth=1.4,W.strokeStyle=D.black,W.stroke(),b.dot(41,-108,1.4),b.eye(24,-78,1.12),b.line(ae([[2,-88],[16,-98],[34,-98],[44,-92]],!1),3.4),b.line(ae([[7,-76],[-2,-72],[-8,-66]],!1),2.2),b.disc(43,-101,3,D.red,1),b.line(ae([[40,-45],[48,-43],[57,-44]],!1),2),W.fillStyle=D.red,W.fill(Vn(ae([[42,-45],[51,-52],[59,-46],[58,-42],[50,-38],[43,-42]]))),b.line(ae([[40,-45],[50,-44.5],[58,-45]],!1),1.4),b.line(ae([[53,-58],[56,-62],[54,-67]],!1),1.5);for(let a=0;a<6;a++){let o=a/6*Ft;b.dot(24+Math.cos(o)*4.6,-52+Math.sin(o)*4.6,.9)}b.dot(24,-52,1),W.lineWidth=1.8,W.strokeStyle=D.black,W.beginPath(),W.arc(56,-55,6.5,-.4,3.6),W.stroke(),b.disc(56,-48.5,2.2,D.red,.8),b.disc(-10,-64,9,D.skin,1.8),b.disc(-10,-44,16,D.gold,2.2),b.rosette(-10,-44,14.5,10,{});for(let a=-1;a<2;a++)b.petal(-10+a*8,-29-Math.abs(a)*3,1.57,12,7),W.fillStyle=a?D.red:D.green,W.fill(),W.lineWidth=1.2,W.strokeStyle=D.black,W.stroke(),b.dot(-10+a*8,-22-Math.abs(a)*3,1.3);b.line(ae([[-10,-72],[6,-90],[18,-108]],!1),1.4),Tt(ae([[-10,-72],[6,-90],[16,-106]],!1),5,(a,o)=>b.disc(a,o,1.7,D.gold,.8)),b.band(ae([[-20,-3],[0,3],[17,0]],!1),6,D.gold,"dot",{gap:6})});pt("dancerBraid",[-30,-14,30,196],()=>{let i=ae([[-9,-6],[-14,30],[-12,90],[-6,146],[0,158,1],[6,146],[12,90],[14,30],[9,-6]]);b.paint(i,D.black,{line:2});for(let e=0;e<7;e++){let t=12+e*20,n=10.5-e*.75;b.disc(0,t,n,e%2?D.red:D.gold,1.6),b.rosette(0,t,n-1,6,{ring:!1,rot:.5});for(let s of[-1,1])b.cutPetal(s*3,t+13.5,s>0?-.35:Math.PI+.35,7,3)}for(let e=-2;e<=2;e++){let t=ae([[e*1.6,150],[e*5,170],[e*7.5,186]],!1);b.line(t,4,D.black),b.disc(e*7.6,187,3.6,e%2?D.gold:D.red,1.2),b.dot(e*7.6,187,1)}b.disc(0,152,7,D.green,1.6),b.dot(0,152,2)});pt("dancerArmU",[-24,-18,24,104],()=>{let i=ae([[-10,-8],[0,-13],[11,-7],[14,12],[12,42],[10,72],[8,88],[0,94],[-8,88],[-11,70],[-14,40],[-14,12]]);b.paint(i,D.skin,{line:2.8});let e=ae([[-10,-8],[0,-13],[11,-7],[15,12],[14,30,1],[0,34],[-15,30,1],[-15,12]]);b.paint(e,D.green,{line:2}),b.tile(e,9,8,(t,n)=>b.dot(t,n,1.2)),b.band([[-15,30],[15,30]],6,D.gold,"dot",{gap:6}),b.disc(0,50,9.5,D.red,1.8),b.rosette(0,50,8.5,8,{ring:!1}),b.band([[-13,50],[-8,50]],4,D.gold,"x"),b.band([[8,50],[13,50]],4,D.gold,"x"),b.perf(i,3.4,7,.8,{from:.3,to:.7}),b.dot(0,0,1.8),b.dot(0,84,1.8)});pt("dancerArmL",[-34,-14,40,152],()=>{let i=ae([[-8,-5],[0,-9],[8,-5],[10,20],[8,52],[7,76],[-7,76],[-9,50],[-10,20]]);b.paint(i,D.skin,{line:2.8});let e=ae([[-7,72,1],[-10,88],[-12,100],[-18,118],[-20,130],[-16,132],[-10,120],[-9,134],[-7,143],[-3,143],[-2,128],[1,140],[4,147],[8,145],[6,126],[11,136],[15,139],[18,135],[13,116],[14,104],[22,98],[30,92],[30,86],[22,85],[12,86],[7,72,1]]);b.paint(e,D.skin,{line:2.4}),b.disc(1,101,6,D.red,1),b.rosette(1,101,5.4,6,{ring:!1});for(let[t,n]of[[-17,129],[-5,141],[6,144],[15,137],[28,89]])b.disc(t,n,2.7,D.red,.8);for(let t=0;t<4;t++)b.band([[-9,48+t*8],[9,48+t*8]],4.4,[D.red,D.gold,D.green,D.gold][t],"dot",{gap:5,line:1.2});b.vine([[0,8],[0,40]],6.5,6.5,{stem:1}),b.dot(0,0,1.8)});pt("dancerLeg",[-26,-12,50,98],()=>{let i=ae([[-11,-6],[11,-6],[12,24],[9,56],[12,66],[30,72],[44,78],[45,86],[30,88],[4,88],[-10,86],[-12,70],[-10,50],[-12,24]]);b.paint(i,D.skin,{line:2.8}),b.band([[-13,50],[12,50]],7,D.gold,"dot",{gap:6}),b.band([[-12,60],[12,60]],6,D.red,"dot",{gap:6});for(let e=-2;e<3;e++)b.disc(e*5.4,67.5,2.7,D.gold,1),b.dot(e*5.4,68,.8);b.line(ae([[14,85.5],[28,84],[43,83]],!1),3,D.red),b.disc(26,77,3.4,D.red,.8),b.dot(26,77,1),b.dot(0,0,1.8)});var Kr=(i,e,t)=>{for(let n=0;n<6;n++){let s=n/6*Ft+.3;b.dot(i+Math.cos(s)*t,e+Math.sin(s)*t,t*.36)}b.dot(i,e,t*.3)};pt("deerBody",[-118,-62,104,66],()=>{let i=ae([[-96,-34],[-60,-44],[-14,-34],[34,-38],[72,-50],[92,-30],[94,2],[80,30],[46,36],[6,34],[-34,28],[-58,34],[-88,32],[-106,8],[-106,-18]]);b.paint(i,D.orange,{line:3}),b.clip(i,()=>{let t=ae([[-60,60,1],[-52,24],[0,24],[50,22],[86,22],[100,60,1]]);b.paint(t,D.pale,{line:1.8}),b.band(ae([[-104,-24],[-60,-36],[-14,-26],[34,-30],[78,-44]],!1),8,D.deep,"slit",{gap:7})});for(let[t,n,s]of[[-86,-10,5],[-70,6,5.6],[-54,-14,5.2],[-88,16,4],[-40,6,5.4],[62,-14,5.2],[74,8,5],[50,8,5]])Kr(t,n,s);let e=ae([[-30,-38,1],[0,-34],[36,-40,1],[44,0],[40,22,1],[28,28],[16,22],[4,29],[-8,22],[-20,28],[-32,20,1],[-34,-6]]);b.paint(e,D.green,{line:2.4}),b.clip(e,()=>{b.band(ae([[-28,-31],[2,-27],[34,-33]],!1),6,D.gold,"dot",{gap:6}),b.band(ae([[-34,14],[4,19],[42,14]],!1),8,D.red,"diamond",{gap:9})}),b.disc(4,-7,14,D.red,2),b.rosette(4,-7,13,8,{});for(let t of[-1,1])b.rosette(4+t*23,-8,7,6,{ring:!1});b.dot(80,-30,1.8)});pt("deerHead",[-52,-236,104,30],()=>{let i=(n,s,r)=>{let a=ae([[22+n,-106],[2+n,-134],[0+n,-176],[26+n,-214],[52+n,-222]],!1),o=9,c=(l,u,h,d=11)=>{let f=a[Math.floor(l*(a.length-1))];b.petal(f[0],f[1],h,u,d),W.fillStyle=s,W.fill(),W.lineWidth=2,W.strokeStyle=D.black,W.stroke(),b.cutPetal(f[0]+Math.cos(h)*u*.3,f[1]+Math.sin(h)*u*.3,h,u*.4,3)};c(.2,34,-.35),c(.42,40,-.6),c(.64,38,-.95),c(.34,26,-2.75),c(.56,28,-2.5),c(.8,26,-2),b.lineB(a,o+3.6,D.black),b.lineB(a,o,s),Tt(a,8,(l,u)=>b.dot(l,u,1.6)),b.disc(54+n,-222,5,D.red,1.6),b.dot(54+n,-222,1.4)};i(-16,D.ochre),i(6,D.gold);let e=ae([[-22,6],[-24,-24],[-10,-62],[-4,-86],[4,-104],[18,-112],[34,-108],[48,-94],[66,-80],[82,-72],[86,-62],[80,-54],[62,-52],[44,-54],[32,-50],[26,-34],[24,-10],[24,14],[8,24],[-12,20]]);b.paint(e,D.orange,{line:3}),b.clip(e,()=>{let n=ae([[40,-52],[26,-44],[16,-16],[14,30],[60,30,1],[60,-40,1]]);b.paint(n,D.pale,{line:1.6}),b.paint(ae([[70,-84],[66,-66],[72,-48],[100,-46,1],[100,-90,1]]),D.black,{line:0})});let t=ae([[10,-98],[-12,-112],[-34,-116],[-24,-98],[-4,-88]]);b.paint(t,D.orange,{line:2.4}),b.cutPetal(-4,-99,3.35,22,8),b.eye(38,-80,.92),b.line(ae([[24,-92],[36,-96],[50,-90]],!1),2.2),b.dot(80,-68,1.7),b.line(ae([[62,-56],[72,-60],[80,-60]],!1),1.6),b.disc(20,-100,3.4,D.red,1),b.band(ae([[-22,-30],[0,-24],[24,-32]],!1),11,D.red,"flower",{gap:11}),b.band(ae([[-24,-20],[0,-14],[24,-22]],!1),4,D.gold,"x");for(let n=0;n<5;n++){let s=-18+n*9.4,r=-8+(n===0||n===4?-4:0);b.disc(s,r,4,D.gold,1.3),b.dot(s,r+.6,1.2)}Kr(-4,4,4.4),Kr(-2,-46,4),Kr(8,-66,3.4),b.dot(0,10,1.6)});var x_=(i,e,t,n)=>{pt(i+"LegU",[-26,-20,24,58],()=>{b.paint(ae(t),e,{line:2.6}),b.perf(ae(t),4,6.5,1),b.dot(0,0,1.6)}),pt(i+"LegL",[-14,-8,18,66],()=>{b.paint(ae(n),e,{line:2.4}),b.clip(ae(n),()=>{W.fillStyle=D.black,W.fillRect(-20,46,50,30)}),b.band([[-8,34],[8,34]],5,D.gold,"dot",{gap:5,line:1.2});for(let s=0;s<3;s++)b.dot(0,8+s*8,1)})};x_("deer",D.orange,[[-18,-12],[2,-16],[18,-10],[18,8],[8,32],[6,50],[0,54],[-7,50],[-8,32],[-18,8]],[[-6,-4],[6,-4],[5,20],[4,44],[10,56],[12,61],[-6,61],[-4,44],[-5,20]]);pt("deerTail",[-34,-10,8,40],()=>{let i=ae([[4,-5],[-10,-6],[-24,6],[-30,30],[-18,34],[-6,20],[4,6]]);b.paint(i,D.pale,{line:2.4}),b.vine(ae([[0,0],[-14,8],[-22,26]],!1),6,6)});pt("mother",[-150,-172,150,66],()=>{let i=ae([[-130,40],[-138,10],[-120,-24],[-80,-44],[-30,-40],[20,-36],[56,-50],[70,-84],[76,-112],[92,-124],[110,-114],[124,-98],[142,-88],[144,-76],[130,-70],[112,-72],[102,-60],[100,-24],[92,10],[96,34],[120,44],[118,54],[60,56],[0,54],[-70,58],[-120,56]]);b.paint(i,D.orange,{line:3}),b.clip(i,()=>{b.paint(ae([[108,-72],[92,-50],[84,0],[70,34],[30,30],[-10,40],[-10,80,1],[140,80,1],[140,-60,1]]),D.pale,{line:1.8}),b.band(ae([[-130,-8],[-80,-34],[-30,-30],[20,-26],[58,-42],[76,-90]],!1),8,D.deep,"slit",{gap:7})});for(let[t,n,s]of[[-112,12,6],[-90,-8,6],[-66,10,6.5],[-44,-10,6],[-40,22,6],[-86,34,6],[40,-10,5.5],[60,-26,5],[-14,4,6.5],[14,-8,6]])Kr(t,n,s);let e=ae([[70,20],[40,30],[8,40],[-6,52],[10,56],[40,52],[80,46]]);b.paint(e,D.orange,{line:2.2}),b.perf(e,4,7,1),b.paint(ae([[-120,30],[-90,26],[-60,40],[-40,54],[-80,58],[-120,52]]),D.orange,{line:2.2});for(let t of[0,1]){let n=ae([[84-t*6,-112],[66-t*14,-134-t*8],[52-t*14,-152-t*6],[76-t*10,-150],[94-t*6,-122]]);b.paint(n,D.orange,{line:2.4}),b.cutPetal(84-t*7,-118,4.05-t*.1,26,8)}b.eye(104,-96,.86),b.disc(140,-84,5,D.black,0),b.dot(141,-85,1.3),b.line(ae([[116,-74],[128,-78],[138,-76]],!1),1.6),b.band(ae([[70,-62],[86,-52],[102,-58]],!1),9,D.red,"flower",{gap:9}),b.disc(95,-112,3.4,D.red,1)});var js=(i,e,t,n,s,r=.3)=>{let a=Math.cos(t),o=Math.sin(t),c=(u,h)=>[i+u*a-h*o,e+u*o+h*a],l=ae([[...c(0,0),1],c(n*.3,-s*.5+r*n*.25),c(n*.7,-s*.35+r*n*.25),[...c(n,0),1],c(n*.7,s*.5+r*n*.25),c(n*.3,s*.6+r*n*.25)]);b.paint(l,D.black,{line:0}),b.cutPetal(...c(n*.28,r*n*.24),t+.04,n*.42,s*.34)};pt("tigerBody",[-214,-100,190,96],()=>{let i=ae([[-196,-30],[-176,-66],[-128,-78],[-70,-62],[-14,-58],[44,-68],[104,-84],[150,-74],[176,-36],[176,12],[150,52],[104,66],[48,58],[-10,48],[-60,40],[-104,56],[-150,64],[-188,40],[-200,4]]);b.paint(i,D.ochre,{line:3.6}),b.clip(i,()=>{b.paint(ae([[-110,90,1],[-96,44],[-40,26],[20,34],[80,44],[130,40],[170,24],[190,90,1]]),D.pale,{line:2.2}),b.band(ae([[-190,-44],[-128,-68],[-70,-52],[-14,-48],[44,-58],[104,-73],[156,-60]],!1),9,D.deep,"diamond",{gap:10});for(let[e,t,n,s,r]of[[-176,-44,1.3,66,14],[-150,-56,1.45,84,16],[-122,-60,1.6,86,16],[-94,-56,1.7,80,15],[-66,-48,1.75,72,15],[-38,-44,1.7,70,14],[-10,-44,1.6,72,15],[18,-48,1.5,78,16],[48,-54,1.45,86,16],[80,-62,1.4,92,17],[112,-66,1.5,96,17],[142,-58,1.65,84,16]])js(e,t,n,s,r,n>1.55?.35:-.35);for(let[e,t,n,s]of[[-80,46,-1.4,34],[-46,40,-1.5,32],[-14,46,-1.55,34],[20,50,-1.6,36],[52,58,-1.6,38],[86,62,-1.6,38],[118,60,-1.5,34]])js(e,t,n,s,9,.2)}),b.perf(i,5.5,6.5,1.25),b.disc(-146,4,17,D.red,2.2),b.rosette(-146,4,15.5,10,{}),b.disc(128,6,20,D.red,2.2),b.rosette(128,6,18.5,12,{}),b.dot(156,-30,2)});pt("tigerHead",[-96,-122,146,104],()=>{for(let e=0;e<19;e++){let t=1.25+e/18*3.75,n=2+Math.cos(t)*44,s=-10+Math.sin(t)*52,r=38+e%2*11;b.petal(n,s,t,r,23),W.fillStyle=e%2?D.red:D.ochre,W.fill(),W.lineWidth=2,W.strokeStyle=D.black,W.stroke(),b.cutPetal(n+Math.cos(t)*r*.34,s+Math.sin(t)*r*.34,t,r*.42,7)}let i=ae([[-40,26],[-50,-12],[-38,-52],[-8,-76],[30,-76],[58,-60],[84,-46],[112,-40],[126,-26],[124,-8],[112,0],[92,4],[74,8],[60,18],[54,34],[40,52],[8,62],[-24,50]]);b.paint(i,D.ochre,{line:3.4});{let e=ae([[-26,-58],[-30,-92],[-10,-104],[14,-92],[18,-66]]);b.paint(e,D.ochre,{line:3.2}),b.paint(ae([[-16,-62],[-18,-84],[-7,-92],[6,-84],[8,-66]]),D.red,{line:1.8}),b.vine([[-6,-64],[-6,-88]],7,9,{stem:1.2})}b.clip(i,()=>{b.paint(ae([[70,30,1],[62,4],[74,-14],[96,-26],[140,-34,1],[140,30,1]]),D.pale,{line:1.8});for(let[e,t,n,s,r]of[[-44,-30,.15,40,11],[-48,-8,0,42,11],[-44,14,-.12,42,11],[-34,36,-.35,40,10],[2,-72,1.2,26,9],[36,-72,1.6,22,8]])js(e,t,n,s,r,.12)});for(let[e,t,n]of[[116,9,5],[108,8,5],[98,25,10],[86,8,5],[78,8,5]])W.beginPath(),W.moveTo(e-n/2,0),W.lineTo(e+n/2,-1),W.lineTo(e-1,t),W.closePath(),W.fillStyle="#fff3cf",W.fill(),W.lineWidth=1.4,W.strokeStyle=D.black,W.stroke();b.paint(ae([[108,-42],[122,-40],[129,-28],[122,-22],[112,-28]]),D.black,{line:1}),b.dot(121,-31,1.5),b.eye(54,-38,1.5),b.line(ae([[28,-48],[48,-62],[74,-54]],!1),4.6),b.line(ae([[62,-14],[82,-8],[104,-10],[120,-14]],!1),2);for(let e=0;e<3;e++)for(let t=0;t<4;t++)b.dot(84+t*7,-20+e*5-t*1.6,1);for(let e=0;e<4;e++)b.line(ae([[94+e*3,-16+e*4],[82-e*2,14+e*3],[60-e,32+e*9]],!1),1.1);b.disc(8,8,15,D.red,2),b.rosette(8,8,13.5,8,{}),b.band(ae([[-38,50],[0,66],[44,54]],!1),10,D.red,"flower",{gap:11});for(let e=0;e<6;e++)b.disc(-28+e*13,68+Math.sin(e/5*Math.PI)*8,5.6,D.gold,1.6),b.dot(-28+e*13,69+Math.sin(e/5*Math.PI)*8,1.6)});pt("tigerJaw",[-16,-34,76,34],()=>{let i=ae([[-10,-10],[6,-8],[26,0],[44,4],[62,0],[68,8],[60,18],[36,24],[10,20],[-8,8]]);b.paint(ae([[8,-2],[28,-10],[50,-10],[64,-2],[50,4],[26,4]]),D.red,{line:2}),b.paint(i,D.pale,{line:3});for(let[e,t,n,s]of[[60,2,18,8],[50,5,7,5],[40,5,7,5]])W.beginPath(),W.moveTo(e-s/2,t),W.lineTo(e+s/2,t),W.lineTo(e+1,t-n),W.closePath(),W.fillStyle="#fff3cf",W.fill(),W.lineWidth=1.4,W.strokeStyle=D.black,W.stroke();b.perf(i,5,6,1.1)});pt("tigerLegU",[-42,-34,42,96],()=>{let i=ae([[-32,-20],[0,-28],[30,-18],[34,14],[22,50],[16,82],[0,90],[-16,82],[-18,50],[-34,14]]);b.paint(i,D.ochre,{line:3.2}),b.clip(i,()=>{for(let e=0;e<5;e++)js(-34,-12+e*20,.15,34,9,.1),js(34,-4+e*20,Math.PI-.15,30,9,-.1)}),b.perf(i,4.4,7,1.1),b.dot(0,0,2)});pt("tigerLegL",[-24,-14,60,94],()=>{let i=ae([[-14,-8],[14,-8],[13,26],[14,46],[30,48],[46,58],[50,74],[40,84],[14,86],[-12,85],[-20,70],[-15,40]]);b.paint(i,D.ochre,{line:3}),b.clip(i,()=>{for(let e=0;e<2;e++)js(-14,8+e*16,.1,24,7,.1)}),b.band([[-15,44],[15,44]],8,D.red,"diamond",{gap:9});for(let e=0;e<3;e++)b.line(ae([[12+e*12,62],[17+e*12,70],[14+e*12,84]],!1),2);for(let e=0;e<4;e++)b.petal(8+e*11.5,78-e,.75,14,7),W.fillStyle="#fff3cf",W.fill(),W.lineWidth=1.3,W.strokeStyle=D.black,W.stroke();b.dot(0,0,1.8)});pt("tigerTail",[-190,-64,16,26],()=>{let i=ae([[4,0],[-40,8],[-90,4],[-130,-18],[-152,-44]],!1);b.lineB(i,21,D.black),b.lineB(i,15,D.ochre),Tt(i,17,(e,t,n,s)=>{s<1||(W.save(),W.translate(e,t),W.rotate(n+.25),W.fillStyle=D.black,W.fillRect(-3.4,-9,6.8,18),b.dot(0,-3,1.3),b.dot(0,3,1.3),W.restore())});for(let e=0;e<5;e++)b.petal(-150,-40,-2.5+e*.42,26,12),W.fillStyle=e%2?D.red:D.black,W.fill(),W.lineWidth=1.4,W.strokeStyle=D.black,W.stroke(),b.cutPetal(-150+Math.cos(-2.5+e*.42)*9,-40+Math.sin(-2.5+e*.42)*9,-2.5+e*.42,11,3.6)});pt("manBody",[-150,-160,150,214],()=>{let i=ae([[-46,-6,1],[0,2],[46,-6,1],[84,60],[98,130],[92,178,1],[60,190],[28,170,1],[10,96],[0,78],[-10,96],[-28,170,1],[-60,190],[-92,178,1],[-98,130],[-84,60]]);b.paint(i,D.pale,{line:3}),b.clip(i,()=>{for(let s of[-1,1])for(let r=0;r<6;r++){let a=ae([[s*6,4],[s*(20+r*12),70],[s*(24+r*15),190]],!1);b.line(a,1.5),Tt(a,11,(o,c,l,u)=>u>1&&b.cutPetal(o+s*5,c,l,7,3.4))}b.band(ae([[-100,158],[-60,172],[-20,152]],!1),15,D.red,"petal",{gap:10}),b.band(ae([[100,158],[60,172],[20,152]],!1),15,D.red,"petal",{gap:10})}),b.line([...i,i[0]],3);let e=ae([[-16,0,1],[16,0,1],[24,70],[30,150],[14,166,1],[0,156],[-14,166,1],[-30,150],[-24,70]]);b.paint(e,D.green,{line:2.4}),b.vine([[0,14],[0,136]],11,13,{stem:1.6}),b.band(ae([[-28,142],[0,146],[28,142]],!1),9,D.gold,"dot",{gap:8});let t=ae(Wc([[0,-146],[17,-146,1],[22,-134],[58,-130],[78,-116],[76,-98],[58,-84],[52,-56],[44,-22],[44,4,1],[0,8]]));b.paint(t,D.skin,{line:3});for(let s of[-1,1]){let r=ae([[s*22,-134,1],[s*58,-130],[s*77,-115],[s*75,-98],[s*58,-83],[s*53,-56],[s*46,-14,1],[s*20,-10,1],[s*14,-70],[s*16,-110]]);b.paint(r,D.red,{line:2.4}),b.clip(r,()=>{b.band(ae([[s*24,-138],[s*18,-110],[s*18,-70],[s*24,-6]],!1),9,D.gold,"dot",{gap:8})});for(let[a,o,c]of[[44,-108,11],[42,-78,9],[38,-50,8],[35,-28,6]])b.rosette(s*a,o,c,8,{ring:!1});b.perf(r,4,6.5,1)}Tt(Ai(0,-146,28,.3,Math.PI-.3,60),8,(s,r,a,o)=>{b.disc(s,r,3.6,o%2?D.green:D.gold,1.2),b.dot(s,r,1)}),b.dot(0,-38,2);let n=ae([[-104,6,1],[-60,-20],[0,-26],[60,-20],[104,6,1],[104,40,1],[60,58],[0,62],[-60,58],[-104,40,1]]);b.paint(n,D.ochre,{line:3}),b.clip(n,()=>{for(let s=-8;s<=8;s++)b.line([[s*12-6,-30],[s*12+6,66]],1.5),b.line([[s*12+6,-30],[s*12-6,66]],1.5);b.band([[0,-30],[0,66]],24,D.deep,"flower",{gap:19});for(let s of[-1,1])b.band([[s*62,-28],[s*62,66]],10,D.green,"dot",{gap:9})});for(let s of[-1,1]){let r=Ai(s*106,23,9,0,Ft,26);b.paint(r,D.black,{line:2}),b.hole(()=>{W.beginPath(),W.ellipse(s*106,23,4,14,0,0,Ft),W.fill()})}});pt("manHead",[-84,-180,84,24],()=>{let i=ae([[-52,-84],[-62,-112],[-44,-140],[-6,-152],[34,-142],[54,-118],[52,-98],[30,-98],[0,-92],[-30,-82]]);b.petal(-6,-140,-1.75,38,26),W.fillStyle=D.green,W.fill(),W.lineWidth=2,W.strokeStyle=D.black,W.stroke(),b.vine([[-8,-146],[-13,-170]],6,7,{stem:1});let e=ae([[-22,14,1],[-22,-10],[-30,-30],[-44,-60],[-44,-92],[-20,-118],[20,-120],[42,-106],[46,-92],[49,-84],[64,-68],[70,-58],[64,-53],[52,-52],[51,-46],[58,-41],[56,-36],[52,-34],[55,-28],[50,-16],[36,-6],[20,-4],[18,4],[22,16,1],[0,20]]);b.paint(e,D.skin,{line:3}),b.paint(ae([[-46,-62],[-48,-92],[-20,-100],[-12,-92],[-18,-70],[-14,-52],[-26,-34]]),D.black,{line:1}),b.paint(i,D.red,{line:3});for(let n=0;n<5;n++){let s=ae([[-54+n*3,-88-n*9],[-6+n*4,-104-n*9],[50-n*3,-106-n*7]],!1);b.line(s,1.8),Tt(s,8.5,(r,a,o)=>b.cutPetal(r,a-5,o,6,3))}b.band(ae([[-52,-84],[-24,-92],[16,-100],[53,-102]],!1),8,D.gold,"diamond",{gap:9}),b.disc(28,-116,10,D.green,2),b.rosette(28,-116,9,8,{}),b.eye(26,-76,1.12),b.line(ae([[4,-88],[20,-97],[44,-88]],!1),4.4);let t=ae([[60,-52],[48,-52],[34,-46],[18,-48],[8,-60],[4,-54],[12,-40],[32,-36],[52,-42]]);b.paint(t,D.black,{line:1}),Tt(ae([[14,-48],[32,-42],[52,-47]],!1),5,(n,s)=>b.dot(n,s,.8)),W.fillStyle=D.red,W.fill(Vn(ae([[46,-40],[58,-42],[57,-36],[48,-34]]))),b.line(ae([[62,-59],[65,-64],[62,-70]],!1),1.6),b.line([[34,-101],[38,-92]],3.4,D.red),b.disc(-12,-62,8,D.skin,1.8),b.disc(-12,-46,9,D.gold,1.8),b.rosette(-12,-46,8,6,{ring:!1})});pt("peacock",[-330,-236,150,130],()=>{for(let s=3;s>=0;s--){let r=8+s,a=118+s*52;for(let o=0;o<r;o++){let c=Math.PI*.93+o/(r-1)*1.12+(s%2?.04:0),l=40+Math.cos(c)*a*1.12,u=6+Math.sin(c)*a*.92;b.petal(40,6,Math.atan2(u-6,l-40),Math.hypot(l-40,u-6)+14,40),W.fillStyle=[D.green,D.leaf,D.green,D.leaf][s],W.fill(),W.lineWidth=1.8,W.strokeStyle=D.black,W.stroke();let h=Math.atan2(u-6,l-40);b.disc(l,u,15.5,D.gold,1.8),b.disc(l,u,10.5,D.blue,1.4),b.dot(l,u,4.6);for(let d=0;d<9;d++)b.dot(l+Math.cos(d/9*Ft)*13,u+Math.sin(d/9*Ft)*13,1);for(let d=1;d<5;d++)for(let f of[-1,1])b.cutPetal(l-Math.cos(h)*(18+d*9),u-Math.sin(h)*(18+d*9),h+f*1,8,3.4)}}let t=ae([[-64,22],[-20,-28],[30,-40],[58,-70],[62,-116],[70,-146],[88,-160],[106,-152],[112,-140],[134,-134],[112,-128],[104,-118],[106,-74],[104,-20],[76,26],[30,48],[-24,46]]);b.paint(t,D.blue,{line:3}),b.tile(t,13,9,(s,r)=>{b.hole(()=>{W.lineWidth=1.7,W.beginPath(),W.arc(s,r,4.6,.3,Math.PI-.3),W.stroke()})});let n=ae([[-52,18],[-10,-20],[40,-22],[62,2],[30,28],[-16,34]]);b.paint(n,D.red,{line:2.4}),b.clip(n,()=>{for(let s=0;s<6;s++)b.band(ae([[56-s*18,-24],[44-s*18,4],[50-s*20,36]],!1),6,s%2?D.gold:D.green,"dot",{gap:6,line:1.2})}),b.eye(96,-142,.55);for(let s=-2;s<=2;s++){let r=-1.75+s*.26;b.line([[86,-158],[86+Math.cos(r)*34,-158+Math.sin(r)*34]],1.8),b.disc(86+Math.cos(r)*36,-158+Math.sin(r)*36,4.4,D.blue,1.4),b.dot(86+Math.cos(r)*36,-158+Math.sin(r)*36,1.4)}b.band(ae([[62,-78],[84,-68],[106,-78]],!1),9,D.gold,"flower",{gap:9});for(let s of[22,50]){b.line([[s,44],[s+4,108]],6.5,D.black),b.line([[s,46],[s+4,106]],3,D.ochre);for(let r of[-.1,.5,2.7])b.line([[s+4,108],[s+4+Math.cos(r)*20,110+Math.sin(r)*14]],3.4)}},.9);var v_=(i,e,t,n,s=9)=>{for(let r=0;r<s;r++){let a=r/s*Ft+t;b.petal(i+Math.cos(a)*t*.25,e+Math.sin(a)*t*.25,a,t,t*.5),W.fillStyle=n,W.fill(),W.lineWidth=1.7,W.strokeStyle=D.black,W.stroke(),b.cutPetal(i+Math.cos(a)*t*.5,e+Math.sin(a)*t*.5,a,t*.52,t*.14)}b.disc(i,e,t*.3,D.red,1.6),b.rosette(i,e,t*.27,6,{ring:!1})};pt("tree",[-240,-600,240,8],()=>{let i=ae([[-58,4,1],[-34,-20],[-26,-90],[-36,-180],[-70,-250],[-110,-290],[-90,-300],[-50,-276],[-18,-232],[-10,-330],[6,-330],[16,-226],[50,-280],[92,-310],[108,-298],[70,-250],[36,-180],[26,-90],[34,-20],[58,4,1]]);b.paint(i,D.deep,{line:3}),b.vine(ae([[0,-8],[6,-90],[-4,-170],[0,-300]],!1),15,17,{stem:2}),b.perf(i,5,8,1.4),[[-150,-300,62],[-92,-380,66],[-168,-410,56],[0,-350,60],[88,-380,66],[152,-306,62],[168,-412,56],[-60,-476,64],[58,-478,64],[0,-548,52],[-124,-492,50],[126,-494,50],[0,-430,58]].forEach(([t,n,s],r)=>v_(t,n,s,r%3===0?D.leaf:D.green,10));for(let[t,n]of[[-124,-346],[44,-420],[124,-350],[-30,-412],[-110,-440],[104,-446]])b.disc(t,n,11,D.gold,2),b.rosette(t,n,9.5,6,{ring:!1})},.7);pt("hedge",[-330,-560,330,12],()=>{let i=[[-322,8,1],[-318,-120],[-324,-260],[-296,-380],[-230,-470],[-130,-530],[0,-552],[130,-530],[230,-470],[296,-380],[324,-260],[318,-120],[322,8,1]],e=ae([...i,[146,8,1],[148,-180],[120,-282],[60,-324],[0,-332],[-60,-324],[-120,-282],[-148,-180],[-146,8,1]]);b.paint(e,D.green,{line:3.4}),b.clip(e,()=>{for(let t=0;t<3;t++){let n=1+t*.34,s=ae([[-172*n,20],[-176*n,-180*n**.5],[-140*n,-304*n**.8],[-66*n,-356*n**.9],[0,-364*n**.9],[66*n,-356*n**.9],[140*n,-304*n**.8],[176*n,-180*n**.5],[172*n,20]],!1);b.lineB(s,15,D.black),b.lineB(s,9.5,D.deep),Tt(s,12,(r,a)=>b.dot(r,a,1.5)),Tt(s,29,(r,a,o,c)=>{for(let l of[-1,1]){let u=o+l*(1.2+c%2*.3);b.petal(r+Math.cos(u)*5,a+Math.sin(u)*5,u,30,11),W.fillStyle=D.black,W.fill(),b.cutPetal(r+Math.cos(u)*8,a+Math.sin(u)*8,u,13,3)}}),Tt(s,58,(r,a,o,c)=>{c%2===t%2&&(b.disc(r,a,19,c%4<2?D.red:D.ochre,2.2),b.rosette(r,a,19-1.5,8,{}))})}}),b.perf(e,6,8,1.6),b.line([...e,e[0]],3.4),Tt(e.slice(0,Math.floor(e.length*.66)),26,(t,n,s,r)=>{n<-6&&(b.petal(t,n,s+Math.PI/2+(r%2?.4:-.4)+Math.PI,22,10),W.fillStyle=D.black,W.fill())})},.72);pt("water",[-480,-70,480,60],()=>{let i=[];for(let t=0;t<=64;t++)i.push([-474+t*14.8,-34-9*Math.abs(Math.sin(t*Math.PI/4))]);let e=[...i,[474,54],[-474,54]];b.paint(e,D.blue,{line:3}),b.clip(e,()=>{for(let t=0;t<4;t++){let n=[];for(let s=0;s<=120;s++)n.push([-480+s*8,-16+t*20+5*Math.sin(s*.62+t*1.7)]);b.line(n,1.6),Tt(n,15,(s,r,a)=>b.cutPetal(s,r+6,a,10,3.6))}});for(let[t,n]of[[-330,1],[-90,-1],[150,1],[370,-1]]){W.save(),W.translate(t,20),W.scale(n,1);let s=ae([[-40,-14,1],[-30,0],[-40,14,1],[-18,6],[6,15],[32,8],[44,0],[32,-9],[6,-16],[-18,-6]]);b.paint(s,D.ochre,{line:2.2}),b.tile(s,9,7,(r,a)=>r<14&&b.hole(()=>{W.lineWidth=1.4,W.beginPath(),W.arc(r,a,3.4,-1.2,1.2),W.stroke()})),b.disc(29,-2,4,D.pale,1.4),b.disc(30,-2,1.6,D.black,0),W.restore()}b.line(i,3)},.8);pt("petal",[-34,-106,34,10],()=>{let i=ae([[0,4],[-20,-18],[-27,-50],[-14,-84],[0,-102,1],[14,-84],[27,-50],[20,-18]]);b.paint(i,"#d8306a",{line:2.6}),b.clip(i,()=>{b.paint(ae([[0,-110,1],[-22,-74],[-10,-60],[0,-52],[10,-60],[22,-74]]),D.pale,{line:1.6})});for(let e of[-1,0,1])Tt(ae([[0,-4],[e*9,-28],[e*11,-50]],!1),7,(t,n,s)=>b.cutPetal(t,n,s,5.4,2.8));b.rosette(0,-72,7,6,{ring:!1})});pt("pad",[-90,-22,90,22],()=>{let i=ae([[-84,0],[-50,-14],[0,-17],[50,-14],[84,0],[50,13],[0,17],[-50,13]]);b.paint(i,D.green,{line:2.6});for(let e=-3;e<=3;e++)b.cutPetal(e*6,4-Math.abs(e),e<0?Math.PI+.1:e>0?-.1:-1.57,e?20+Math.abs(e)*14:12,5);b.perf(i,4,8,1.2)});pt("night",[-900,-420,900,252],()=>{let i=[[-890,-410],[890,-410]];for(let s=0;s<=178;s++)i.push([890-s*10,222+9*Math.sin(s*.5)+8*Math.sin(s*.13)]);b.paint(i,"#2f5fd6",{line:0});let e=(s,r,a,o=6)=>b.hole(()=>{W.beginPath();for(let c=0;c<o*2;c++){let l=c/o*Math.PI,u=c%2?a*.42:a;W.lineTo(s+Math.cos(l)*u,r+Math.sin(l)*u)}W.fill()});for(let s=0;s<150;s++){let r=-870+In()*1740,a=-400+In()*600;Math.hypot(r,a+60)<150||e(r,a,3+In()*In()*9,s%3?4:6)}let t=0,n=-60;b.dot(t,n,84),W.save(),W.lineWidth=3.2,W.strokeStyle="#16307c";for(let s=0;s<28;s++){let r=s/28*Ft;b.petal(t+Math.cos(r)*92,n+Math.sin(r)*92,r,s%2?26:38,15),W.fillStyle="#16307c",W.fill(),b.cutPetal(t+Math.cos(r)*97,n+Math.sin(r)*97,r,s%2?15:24,5.5)}W.beginPath(),W.arc(t,n,86,0,Ft),W.stroke(),W.lineWidth=1.8;for(let s of[66,40])W.beginPath(),W.arc(t,n,s,0,Ft),W.stroke();for(let s=0;s<12;s++){let r=s/12*Ft;b.petal(t+Math.cos(r)*42,n+Math.sin(r)*42,r,23,11),W.fillStyle="rgba(240,170,60,.75)",W.fill(),W.stroke()}for(let s=0;s<8;s++)b.petal(t,n,s/8*Ft,38,17),W.fillStyle="rgba(250,205,110,.6)",W.fill(),W.stroke();W.restore()},.42);var Jr=(i,e,t=[])=>pt("L"+i,[-104,-250,104,12],()=>{let n=e.map(s=>ae(s));for(let s of n)b.paint(s,D.red,{line:5});for(let s of n)W.fillStyle=D.red,W.fill(Vn(s));for(let s of t){let r=ae(s);b.hole(()=>W.fill(Vn(r))),b.line([...r,r[0]],3)}n.forEach((s,r)=>{if(b.perf(s,6.5,8.5,1.7),i==="O")return;let a=1e9,o=-1e9,c=1e9,l=-1e9;for(let[p,_]of s)a=Math.min(a,p),o=Math.max(o,p),c=Math.min(c,_),l=Math.max(l,_);let u=l-c>o-a,h=(a+o)/2,d=(c+l)/2,f=u?[[h,c+18],[h,l-18]]:[[a+16,d],[o-16,d]];b.band(f,26,r%2?D.ochre:D.green,"flower",{gap:24})})},.62),xs=(i,e,t,n,s=6)=>t-i<n-e?[[i-s,e,1],[t+s,e,1],[t,e+22],[t,n-22],[t+s,n,1],[i-s,n,1],[i,n-22],[i,e+22]]:[[i,e-s,1],[i+22,e],[t-22,e],[t,e-s,1],[t,n+s,1],[t-22,n],[i+22,n],[i,n+s,1]];Jr("T",[xs(-27,-205,27,-4),xs(-90,-240,90,-188)]);Jr("H",[xs(-90,-240,-38,-4),xs(38,-240,90,-4),xs(-46,-148,46,-98,0)]);Jr("O",[Ai(0,-122,96,0,Ft*.98,118,40)],[Ai(0,-122,40,0,Ft*.98,62,30)]);{let i=Zr.LO.draw;Zr.LO.draw=()=>{i();for(let e=0;e<18;e++){let t=e/18*Ft,n=Math.cos(t)*68,s=-122+Math.sin(t)*90;b.disc(n,s,14,e%2?D.green:D.ochre,2),b.rosette(n,s,12.5,7,{ring:!1})}}}Jr("L",[xs(-80,-240,-26,-4),xs(-80,-54,84,-4)]);Jr("U",[[[-92,-240,1],[-32,-240,1],[-36,-210],[-36,-90],[-26,-62],[0,-52],[26,-62],[36,-90],[36,-210],[32,-240,1],[92,-240,1],[88,-210],[88,-84],[64,-26],[0,-2],[-64,-26],[-88,-84],[-88,-210]]]);Zr.LU.draw=()=>{let i=ae([[-92,-240,1],[-32,-240,1],[-36,-210],[-36,-90],[-26,-62],[0,-52],[26,-62],[36,-90],[36,-210],[32,-240,1],[92,-240,1],[88,-210],[88,-84],[64,-26],[0,-2],[-64,-26],[-88,-84],[-88,-210]]);b.paint(i,D.red,{line:5}),b.perf(i,6.5,8.5,1.7),b.band(ae([[-62,-224],[-62,-90],[-46,-44],[0,-27],[46,-44],[62,-90],[62,-224]],!1),26,D.ochre,"flower",{gap:24})};pt("stick",[-12,-12,12,12],()=>{W.fillStyle="#4a2208",W.fillRect(-12,-12,24,24)});pt("blob",[-14,-14,14,14],()=>{W.fillStyle="#2a1008",W.beginPath(),W.arc(0,0,12,0,Ft),W.fill()});function rd(i=4096,e=2.7,t){let n=document.createElement("canvas");n.width=n.height=i,W=n.getContext("2d"),b=sd(W);let s=14*i/4096,r={};e*=i/4096;let a=Object.values(Zr).filter(l=>!t||t.includes(l.name)).map(l=>({p:l,w:Math.ceil((l.box[2]-l.box[0])*e*l.s+s*2),h:Math.ceil((l.box[3]-l.box[1])*e*l.s+s*2)})).sort((l,u)=>u.h-l.h),o=[[0,0,i]],c=(l,u)=>{let h=null;for(let p=0;p<o.length;p++){let _=o[p][0];if(_+l>i)break;let m=0;for(let g=p,v=l;v>0&&g<o.length;g++)m=Math.max(m,o[g][1]),v=_+l-(o[g][0]+o[g][2]);m+u<=i&&(!h||m+u<h.y+u)&&(h={x:_,y:m})}if(!h)return null;let d=[],f=h.x+l;for(let[p,_,m]of o){if(p+m<=h.x||p>=f){d.push([p,_,m]);continue}p<h.x&&d.push([p,_,h.x-p]),p+m>f&&d.push([f,_,p+m-f])}return d.push([h.x,h.y+u,l]),o=d.sort((p,_)=>p[0]-_[0]),h};for(let{p:l,w:u,h}of a){let d=c(u,h);if(!d){console.warn("atlas full at "+l.name);continue}let f=e*l.s,p=s/f;W.save(),W.beginPath(),W.rect(d.x+1,d.y+1,u-2,h-2),W.clip(),W.translate(d.x+s-l.box[0]*f,d.y+s-l.box[1]*f),W.scale(f,f),id(11+l.name.length*7),l.draw(),W.globalCompositeOperation="source-atop";let _=l.box[2]-l.box[0],m=l.box[3]-l.box[1];for(let g=0;g<_*m/900;g++){let v=l.box[0]+In()*_,E=l.box[1]+In()*m,y=5+In()*16,A=In()<.55,R=W.createRadialGradient(v,E,0,v,E,y);R.addColorStop(0,A?"rgba(60,20,0,.13)":"rgba(255,220,140,.12)"),R.addColorStop(1,A?"rgba(60,20,0,0)":"rgba(255,220,140,0)"),W.fillStyle=R,W.fillRect(v-y,E-y,y*2,y*2)}W.lineWidth=.35;for(let g=0;g<_*m/2600;g++){let v=l.box[0]+In()*_,E=l.box[1]+In()*m,y=In()*Ft;W.strokeStyle="rgba(70,20,0,.22)",W.beginPath(),W.moveTo(v,E);for(let A=0;A<5;A++)y+=(In()-.5)*.9,v+=Math.cos(y)*5,E+=Math.sin(y)*5,W.lineTo(v,E);W.stroke()}W.restore(),r[l.name]={x:d.x,y:d.y,w:u,h,box:[l.box[0]-p,l.box[1]-p,l.box[2]+p,l.box[3]+p]}}return{canvas:n,rect:r,size:i}}var y_=Math.PI/180,Qs=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Xc=i=>Math.atan2(Math.sin(i),Math.cos(i)),ke=(i,e,t,n,s=0,r=0,a=0,o={})=>({part:i,parent:e,x:t,y:n,rest:s*y_,swing:r,layer:a,...o}),M_={dancer:{h:[-342,322],stick:[0,40,330],arm:[6,0,104],joints:[ke("dancerBody",-1,0,0),ke("dancerBraid",0,-52,-196,4,.8,-2,{l:160}),ke("dancerLeg",0,22,224,0,.8,-1,{l:80,gait:0}),ke("dancerLeg",0,-24,224,0,.8,-1.5,{l:80,gait:Math.PI}),ke("dancerArmU",0,-58,-118,24,.25,1,{l:150}),ke("dancerArmL",4,0,84,-46,.3,2,{l:120}),ke("dancerArmU",0,58,-118,-46,0,1),ke("dancerArmL",6,0,84,-70,0,2),ke("dancerHead",0,4,-148,0,0,3)],ik:[6,7,84,104]},man:{h:[-324,280],stick:[0,40,300],joints:[ke("manBody",-1,0,0),ke("dancerLeg",0,34,182,0,.8,-1,{l:80,gait:0}),ke("dancerLeg",0,-40,182,0,.8,-1.5,{l:80,gait:3.1}),ke("dancerArmU",0,-66,-112,52,0,1,{beat:1}),ke("dancerArmL",3,0,84,-92,0,2,{beat:1}),ke("dancerArmU",0,66,-112,-52,0,1,{beat:-1}),ke("dancerArmL",5,0,84,92,0,2,{beat:-1}),ke("manHead",0,0,-144,0,0,3)]},deer:{h:[-256,146],stick:[-6,20,170],joints:[ke("deerTail",1,-98,-14,0,.5,-1,{l:30}),ke("deerBody",-1,0,0),ke("deerLegU",1,66,16,-8,.5,-1,{l:90,gait:0}),ke("deerLegL",2,0,50,6,.4,-1.2,{l:60}),ke("deerLegU",1,80,18,10,.5,1,{l:90,gait:Math.PI}),ke("deerLegL",4,0,50,-4,.4,.9,{l:60}),ke("deerLegU",1,-84,16,10,.5,-1,{l:90,gait:2}),ke("deerLegL",6,0,50,8,.4,-1.2,{l:60}),ke("deerLegU",1,-70,18,-6,.5,1,{l:90,gait:5.1}),ke("deerLegL",8,0,50,4,.4,.9,{l:60}),ke("deerHead",1,80,-28,0,0,2)],neck:10,body:1},tiger:{h:[-150,236],stick:[0,30,250],joints:[ke("tigerTail",1,-188,-26,8,.3,-1,{l:150}),ke("tigerBody",-1,0,0),ke("tigerLegU",1,118,36,-10,.4,-1,{l:160,gait:0}),ke("tigerLegL",2,0,82,6,.3,-1.2,{l:80}),ke("tigerLegU",1,140,38,12,.4,1,{l:160,gait:Math.PI}),ke("tigerLegL",4,0,82,-6,.3,.9,{l:80}),ke("tigerLegU",1,-150,34,10,.4,-1,{l:160,gait:2}),ke("tigerLegL",6,0,82,6,.3,-1.2,{l:80}),ke("tigerLegU",1,-126,36,-8,.4,1,{l:160,gait:5.1}),ke("tigerLegL",8,0,82,4,.3,.9,{l:80}),ke("tigerJaw",11,36,34,8,0,1.8),ke("tigerHead",1,158,-32,0,0,2)],neck:11,jaw:10,body:1},mother:{h:[-172,58],joints:[ke("mother",-1,0,0)]},peacock:{h:[-200,112],stick:[30,10,200],joints:[ke("peacock",-1,0,0)]},tree:{h:[-600,4],joints:[ke("tree",-1,0,0)]},hedge:{h:[-555,8],joints:[ke("hedge",-1,0,0)]},water:{h:[-46,54],joints:[ke("water",-1,0,0)]},night:{h:[-410,410],joints:[ke("night",-1,0,0)]},lotus:{h:[-104,20],joints:[...[-1,1,-.66,.66,-.33,.33,0].map((i,e)=>ke("petal",-1,i*7,0,0,0,e,{fan:i})),ke("pad",-1,0,12,0,0,8)]},LT:{h:[-246,0],joints:[ke("LT",-1,0,0)]},LH:{h:[-246,0],joints:[ke("LH",-1,0,0)]},LO:{h:[-246,0],joints:[ke("LO",-1,0,0)]},LL:{h:[-246,0],joints:[ke("LL",-1,0,0)]},LU:{h:[-246,0],joints:[ke("LU",-1,0,0)]}},ul=class{constructor(e,t=1){let n=this.K=M_[e];this.kind=e,this.scale=t,this.on=!1,this.p=new B(0,1.5,.3),this.yaw=0,this.pitch=0,this.roll=0,this.a=n.joints.map(s=>s.rest),this.w=n.joints.map(()=>0),this.last=null,this.v=new B,this.acc=new B,this.gait=0,this.walk=0,this.neck=0,this.jaw=.25,this.open=0,this.beat=0,this.arm=null,this.armTo=null,this.hand=null,this.hand2=null,this.noStick=!n.stick,this.order=n.joints.map((s,r)=>r).sort((s,r)=>this.depth(s)-this.depth(r)),this.M=n.joints.map(()=>({O:new B,X:new B,Y:new B})),this.X=new B,this.Y=new B,this.N=new B,this.pose()}depth(e){let t=0;for(;this.K.joints[e].parent>=0;)e=this.K.joints[e].parent,t++;return t}get height(){return(this.K.h[1]-this.K.h[0])*.001*this.scale}basis(){let e=new En(this.pitch,this.yaw,this.roll,"YXZ");this.X.set(1,0,0).applyEuler(e),this.Y.set(0,-1,0).applyEuler(e),this.N.crossVectors(this.Y,this.X).normalize()}step(e){if(this.last){let o=this.p.clone().sub(this.last).divideScalar(Math.max(e,.001)),c=Math.min(1,e*14),l=o.clone().sub(this.v).multiplyScalar(c);this.v.add(l),this.acc.copy(l).divideScalar(Math.max(e,.001)),this.acc.clampLength(0,26)}this.last=this.p.clone(),this.basis();let t=this.acc.dot(this.X),n=Math.hypot(this.v.x,this.v.y*.4);this.walk+=(Qs(n*2.2)-this.walk)*Math.min(1,e*7),this.gait+=e*(4+7*this.walk)*(this.walk>.05?1:0)*(this.v.dot(this.X)>=0?1:-1);let s=Math.atan2(this.X.y,Math.hypot(this.X.x,this.X.z)),r=2,a=e/r;for(let o=0;o<r;o++)this.K.joints.forEach((c,l)=>{if(!c.swing)return;let u=this.a[l]-c.rest-s,h=c.gait!==void 0?Math.sin(this.gait+c.gait)*.5*this.walk:0,d=c.parent>=0&&this.K.joints[c.parent].swing?(this.a[c.parent]-this.K.joints[c.parent].rest)*.55:0,p=-(9.8/((c.l||90)*.001*1.5))*.62*(u-h+d*.5)+t/((c.l||90)*.001)*.38*c.swing-this.w[l]*(4.2+5*(1-c.swing));this.w[l]=Qs(this.w[l]+p*a,-22,22),this.a[l]=Qs(this.a[l]+this.w[l]*a,c.rest-1.25,c.rest+1.25)});if(this.K.neck!==void 0){let o=this.K.neck,c=this.K.joints[o];this.a[o]+=(c.rest+this.neck-this.a[o])*Math.min(1,e*9)}this.K.jaw!==void 0&&(this.a[this.K.jaw]+=(this.K.joints[this.K.jaw].rest+this.jaw-this.a[this.K.jaw])*Math.min(1,e*14)),this.beat&&this.K.joints.forEach((o,c)=>{o.beat&&(this.a[c]=o.rest+Math.max(0,Math.sin(this.beat*6.283+(o.beat>0?0:3.14)))*.22*o.beat*(c%2?1:-1))}),this.K.ik&&this.reach(e),this.pose()}reach(e){let[t,n,s,r]=this.K.ik,a=this.K.joints[t],o,c;if(this.armTo){let m=this.armTo.clone().sub(this.p);o=m.dot(this.X)/(.001*this.scale)-a.x,c=m.dot(this.Y)/(.001*this.scale)-a.y}else o=78+Math.sin(this.gait*.5)*10,c=-40+this.v.y*-30;let l=Qs(Math.hypot(o,c),40,s+r-3),u=Math.atan2(-o,c),h=Qs((s*s+l*l-r*r)/(2*s*l),-1,1),d=Qs((s*s+r*r-l*l)/(2*s*r),-1,1),f=u+Math.acos(h),p=-(Math.PI-Math.acos(d)),_=Math.min(1,e*(this.armTo?26:5));this.a[t]+=Xc(f-this.a[t])*_,this.a[n]+=Xc(p-this.a[n])*_}pose(){this.basis();let e=.001*this.scale;for(let t of this.order){let n=this.K.joints[t],s=this.M[t],r=this.a[t];n.fan!==void 0&&(r=this.a[t]=n.fan*(.16+1.42*this.open)+n.rest);let a=Math.cos(r),o=Math.sin(r);if(n.parent<0){let c=this.X,l=this.Y;s.X.copy(c).multiplyScalar(a).addScaledVector(l,o),s.Y.copy(l).multiplyScalar(a).addScaledVector(c,-o),s.O.copy(this.p).addScaledVector(c,n.x*e).addScaledVector(l,n.y*e)}else{let c=this.M[n.parent],l=1/e;s.X.copy(c.X).multiplyScalar(a*l).addScaledVector(c.Y,o*l),s.Y.copy(c.Y).multiplyScalar(a*l).addScaledVector(c.X,-o*l),s.O.copy(c.O).addScaledVector(c.X,n.x).addScaledVector(c.Y,n.y)}s.X.multiplyScalar(e),s.Y.multiplyScalar(e)}}at(e,t,n,s=new B){let r=this.M[e];return s.copy(r.O).addScaledVector(r.X,t).addScaledVector(r.Y,n)}get palm(){return this.K.ik?this.at(this.K.ik[1],0,104):null}save(){return[this.on?1:0,this.p.x,this.p.y,this.p.z,this.yaw,this.pitch,this.roll,this.open,...this.a]}load(e,t,n){let s=r=>e[r]+(t[r]-e[r])*n;if(this.on=!!e[0]&&!!t[0],!!this.on){this.p.set(s(1),s(2),s(3)),this.yaw=s(4),this.pitch=s(5),this.roll=s(6),this.open=s(7);for(let r=0;r<this.a.length;r++)this.a[r]=e[8+r]+Xc(t[8+r]-e[8+r])*n;this.pose()}}},dl=class{constructor(e,t=260){this.atlas=e,this.max=t,this.n=0;let n=r=>new oi(new Float32Array(t*r),r).setUsage(Gr);this.O=n(3),this.X=n(3),this.Y=n(3),this.R=n(4),this.B=n(4),this.F=n(2);let s=this.geo=new ds;s.setAttribute("position",new kt(new Float32Array([0,0,0,1,0,0,1,1,0,0,1,0]),3)),s.setIndex([0,1,2,0,2,3]);for(let[r,a]of Object.entries({aO:this.O,aX:this.X,aY:this.Y,aR:this.R,aB:this.B,aF:this.F}))s.setAttribute(r,a);s.instanceCount=0,this.list=[],this.sticks=[]}put(e,t,n,s,r,a,o=1,c=1){if(this.n>=this.max)return;let l=this.atlas.rect[e],u=this.atlas.size,h=this.n++;this.O.setXYZ(h,t.x+a.x*r,t.y+a.y*r,t.z+a.z*r),this.X.setXYZ(h,n.x,n.y,n.z),this.Y.setXYZ(h,s.x,s.y,s.z),this.R.setXYZW(h,l.x/u,l.y/u,(l.x+l.w)/u,(l.y+l.h)/u),this.B.setXYZW(h,...l.box),this.F.setXY(h,o,c)}stick(e,t,n,s,r=1,a=1){let o=t.clone().sub(e);if(o.length()<.004)return;let l=o.clone().cross(s.clone().sub(e)).normalize().multiplyScalar(n/24);o.divideScalar(24),this.put("stick",e.clone().add(t).multiplyScalar(.5),l,o,0,e,r,a)}blob(e,t,n,s=0){let r=n.clone().sub(e).normalize(),a=new B(0,1,0).cross(r).normalize().multiplyScalar(t/12),o=r.clone().cross(a);this.put("blob",e,a,o.multiplyScalar(1),0,r,s,1)}update(e,t){this.n=0;let n=new B;for(let s of this.list){if(!s.on||Math.abs(s.p.x)>1.98&&s.kind!=="hedge"||Math.abs(s.p.x)>2.2)continue;let r=s.K.joints.map((o,c)=>c).sort((o,c)=>s.K.joints[o].layer-s.K.joints[c].layer),a=s.N.z<0?-1:1;for(let o of r){let c=s.K.joints[o];n.copy(s.M[o].O),this.put(c.part,n,s.M[o].X,s.M[o].Y,(c.layer*.0011+.003)*a*(s.p.z<.03?.5:1),s.N,s.kind==="night"?.4:1,s.kind==="lotus"?.42+.2*s.open:1)}if(!s.noStick){let[o,c,l]=s.K.stick,u=s.scale*.001,h=s.p.clone().addScaledVector(s.X,o*u).addScaledVector(s.Y,c*u).addScaledVector(s.N,.006*a),d=s.hand?s.hand.clone():s.p.clone().addScaledVector(s.Y,l*u+.14).add(new B(.01,-.12,.1));this.stick(h,d,.007,e),s.K.ik&&(s.hand2||s.armTo)&&this.stick(s.palm,s.hand2||s.palm.clone().add(new B(.03,-.42,.1)),.0045,e),s.K.neck!==void 0&&s.kind==="deer"&&s.hand2&&this.stick(s.at(s.K.neck,6,-20),s.hand2,.0045,e)}}t&&t(this,e),this.geo.instanceCount=this.n;for(let s of[this.O,this.X,this.Y,this.R,this.B,this.F])s.clearUpdateRanges(),s.addUpdateRange(0,this.n*s.itemSize),s.needsUpdate=!0}};var Mt={x:1.55,y0:.66,y1:2.46,cy:1.56},di={uL:{value:new B(-.28,1.78,.92)},uI:{value:1},uTex:{value:null},uT:{value:null},uTime:{value:0},uAmb:{value:1},uR:{value:new ze(.008,.013)},uCl:{value:new bt(Mt.x,Mt.y0,Mt.y1,0)}},er=`
const vec3 LAMP=vec3(1.,.55,.17); const vec3 NIGHT=vec3(.0036,.0105,.0115);
vec3 fin(vec3 c){ c=1.-exp(-c*1.35); return pow(c,vec3(1./2.2)); }
float h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float ns(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
`,qc=`
uniform sampler2D uT; uniform vec3 uL; uniform float uI, uAmb; uniform vec4 uCl;
vec3 cloth(vec3 P, vec3 eye, float front, float bias){
  vec2 uv=vec2(P.x/uCl.x*.5+.5,(P.y-uCl.y)/(uCl.z-uCl.y)); vec3 q=texture(uT,uv,bias).rgb, Tr=q*q;
  vec3 d=uL-P; float r2=dot(d,d), cs=max(0.,uL.z)/sqrt(r2), E=uI*pow(cs/r2,.8)*.80;
  float ex=uCl.x-abs(P.x), ey=min(P.y-uCl.y,uCl.z-P.y), e=min(ex,ey);
  float fold=1.+.05*sin(P.x*7.+sin(P.y*3.)*.8)*sin(P.y*2.2+1.)+.05*(ns(P.xy*vec2(5.,2.))-.5); E*=fold*mix(.72,1.,smoothstep(0.,.35,e));
  float w=fwidth(P.x)*900.; float wv=mix(sin(P.x*2600.)*sin(P.y*2600.),0.,clamp(w*.55,0.,1.)); E*=1.+.09*wv;
  // seams where the widths of cloth are sewn together, and a printed border
  float sx=abs(abs(P.x)-.52); E*=1.-.2*smoothstep(.0032,.0012,sx)*step(.3,fract(P.y*55.)); vec3 tint=vec3(1.);
  if(e<.062){ float along=ex<ey?P.y:P.x; float u=fract(along/.045)-.5, v=(e-.031)/.031; float dia=step(abs(u)*2.+abs(v)*1.35,.8), ln=step(.82,abs(v)); tint=mix(vec3(.62,.035,.02),vec3(1.,.72,.25),dia); tint=mix(tint,vec3(.05,.02,.015),ln); dia=step(abs(u)*2.+abs(v)*1.35,.32); tint=mix(tint,vec3(.62,.035,.02),dia); }
  // near the flame the cloth is pale gold, far from it a deep red amber; a blue-dyed sheet keeps some of its blue
  vec3 lp=mix(vec3(1.,.27,.024),vec3(1.,.58,.17),smoothstep(.10,1.35,E)); float bl=max(0.,Tr.b-Tr.r); vec3 c;
  if(front>.5){ vec3 vd=normalize(P-eye), ld=normalize(d); float a=max(0.,dot(vd,ld)); float g=1.+1.5*pow(a,60.)+.45*pow(a,9.); c=(lp*pow(Tr,vec3(.9))+vec3(0.,.035,.30)*bl)*E*g*1.75; }
  else c=(lp*vec3(1.,.97,.9)*Tr+vec3(0.,.03,.26)*bl)*E*1.42;
  return c*tint+vec3(.003,.009,.010)*uAmb*(.6+.4*Tr);
}`,S_=`
attribute vec3 aO,aX,aY; attribute vec4 aR,aB; attribute vec2 aF; varying vec2 vU; varying vec3 vP,vN; varying float vA;
void main(){ vec2 l=mix(aB.xy,aB.zw,position.xy); vec3 p=aO+aX*l.x+aY*l.y; vU=mix(aR.xy,aR.zw,position.xy); vP=p; vN=normalize(cross(aY,aX)); vA=aF.x; gl_Position=aF.x>0.?projectionMatrix*viewMatrix*vec4(p,1.):vec4(2.,2.,2.,1.); }`,b_=er+qc+`
uniform sampler2D uTex; varying vec2 vU; varying vec3 vP,vN; varying float vA;
void main(){ vec4 t=texture(uTex,vU); float a=t.a, fa=fwidth(a); if(a<.01)discard; vec3 V=normalize(cameraPosition-vP), N=vN; if(dot(N,V)<0.)N=-N;
  vec3 pt=t.rgb/max(a,.02); vec3 alb=pow(pt,vec3(2.1)); vec3 d=uL-vP; float r2=dot(d,d); vec3 L=d/sqrt(r2); float nl=dot(N,L), E=uI/(.30+1.3*r2);
  float grain=.86+.28*ns(vU*900.); vec3 c=LAMP*E*alb*grain*(max(nl,0.)*.85+.10)*1.5;
  c+=LAMP*E*pow(pt,vec3(1.6))*max(-nl,0.)*1.25;                                   // light coming through the leather
  float toC=max(0.,-N.z)+.25; c+=LAMP*alb*uI*.20*toC;    // glow back from the cloth
  vec3 H=normalize(L+V); c+=LAMP*E*pow(max(dot(N,H),1e-4),46.)*.26*step(0.,nl)*(.6+.8*ns(vU*420.)); c+=alb*NIGHT*2.5*uAmb;
  if(vA<.9){ if(a<.01)discard; float sh=pow(max(dot(N,H),0.),30.); gl_FragColor=vec4(fin(vec3(.003,.016,.10)*(1.+E)+LAMP*sh*.05),a*.52); return; }   // the thin blue sheet: you see through it
  a=clamp((a-.5)/max(fa,.02)+.5,0.,1.); if(a<.02)discard; gl_FragColor=vec4(fin(c),a); }`,T_=`
attribute vec3 aO,aX,aY; attribute vec4 aR,aB; attribute vec2 aF; uniform vec3 uL; uniform vec2 uR; uniform vec4 uCl; varying vec2 vU; varying float vK,vS; varying vec2 vPx;
flat varying vec4 vR;
void main(){ vec2 mm=vec2(length(aX),length(aY)); float k=clamp(aO.z/uL.z,0.,1.); vec2 m=uR.y*k/mm*1.3; vec4 b=aB+vec4(-m,m); vec2 l=mix(b.xy,b.zw,position.xy); vec3 P=aO+aX*l.x+aY*l.y; P.z=max(P.z,.0004);
  vU=mix(aR.xy,aR.zw,(l-aB.xy)/(aB.zw-aB.xy)); vPx=(aR.zw-aR.xy)/(aB.zw-aB.xy)/mm; vR=aR; vK=P.z/uL.z; vS=aF.y;
  float w=uL.z-P.z; vec2 q=uL.xy*w+(P.xy-uL.xy)*uL.z; gl_Position=vec4(q.x/uCl.x,(q.y-uCl.y*w)/(uCl.z-uCl.y)*2.-w,0.,w); if(aF.y<=0.||w<.01)gl_Position=vec4(2.,2.,2.,1.); }`,w_=`
uniform sampler2D uTex; uniform vec2 uR; uniform float uS; varying vec2 vU; varying float vK,vS; varying vec2 vPx; flat varying vec4 vR;
vec3 tr(vec2 u,float lod){ if(u.x<vR.x||u.y<vR.y||u.x>vR.z||u.y>vR.w)return vec3(1.); vec4 t=textureLod(uTex,u,lod); return 1.-t.a+pow(t.rgb,vec3(1.95)); }
void main(){ vec2 r=uR*vK*vPx; float px=max(r.x,r.y)*uS; vec2 dx=dFdx(vU)*uS, dy=dFdy(vU)*uS; float base=max(0.,.5*log2(max(dot(dx,dx),dot(dy,dy))+1e-6)-.35);
  vec3 c; if(px<1.2){ c=tr(vU,base); } else { float lod=max(base,log2(px*.62)); lod=min(lod,5.); c=vec3(0.); const int N=TAPS; for(int i=0;i<N;i++){ float a=float(i)*2.39996, q=sqrt((float(i)+.5)/float(N)); c+=tr(vU+vec2(cos(a),sin(a))*q*r,lod); } c/=float(N); }
  gl_FragColor=vec4(sqrt(mix(vec3(1.),c,vS)),1.); }`;function ad(i,e,{lite:t}={}){let n=new Bi(e.atlas.canvas);n.flipY=!1,n.premultiplyAlpha=!0,n.colorSpace=_n,n.generateMipmaps=!0,n.minFilter=kn,n.anisotropy=t?2:8,di.uTex.value=n;let s=t?1536:2048,r=Math.round(s*(Mt.y1-Mt.y0)/(2*Mt.x)),a=new gn(s,r,{depthBuffer:!1,generateMipmaps:!0,minFilter:kn,magFilter:tn,colorSpace:_n});di.uT.value=a.texture;let o=new Nt({uniforms:{...Yi("uL","uTex","uR","uCl"),uS:{value:e.atlas.size}},defines:{TAPS:t?6:9},vertexShader:T_,fragmentShader:w_,depthTest:!1,depthWrite:!1,side:cn,transparent:!0,blending:ps,blendEquation:Ti,blendSrc:xo,blendDst:_o}),c=new as,l=new us,u=new ft(e.geo,o);u.frustumCulled=!1,c.add(u);let h=new je;return{rt:a,tex:n,render(){let d=i.getRenderTarget(),f=i.xr.enabled,p=i.autoClear;i.getClearColor(h);let _=i.getClearAlpha();i.xr.enabled=!1,i.setRenderTarget(a),i.setClearColor(16777215,1),i.autoClear=!0,i.render(c,l),i.setRenderTarget(d),i.setClearColor(h,_),i.autoClear=p,i.xr.enabled=f}}}var Yi=(...i)=>Object.fromEntries(i.map(e=>[e,di[e]]));function od(i,e=!0){let t=new Nt({uniforms:Yi("uL","uI","uTex","uT","uAmb","uCl"),vertexShader:S_,fragmentShader:b_,side:cn,transparent:!0,depthWrite:!0,blending:ps,blendSrc:Lr,blendDst:Nr,blendSrcAlpha:Xi,blendDstAlpha:Xi}),n=new ft(i.geo,t);return n.frustumCulled=!1,n.renderOrder=3,n}function ld(){let i=new Pt(Mt.x*2,Mt.y1-Mt.y0).translate(0,Mt.cy,0),e=new Nt({uniforms:Yi("uL","uI","uT","uAmb","uCl"),side:cn,vertexShader:"varying vec3 vP; void main(){ vP=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:er+qc+"varying vec3 vP; void main(){ gl_FragColor=vec4(fin(cloth(vP,cameraPosition,cameraPosition.z<0.?1.:0.,-.4)),1.); }"});return new ft(i,e)}function cd(i=.52){let e=i*(Mt.y1-Mt.y0)/(2*Mt.x),t=new Pt(i+.03,e+.03),n=new Nt({uniforms:{...Yi("uL","uI","uT","uAmb","uCl"),uD:{value:new ze((i+.03)/i,(e+.03)/e)},uA:{value:1}},transparent:!0,depthTest:!0,vertexShader:"varying vec2 vV; uniform vec2 uD; void main(){ vV=(uv-.5)*uD+.5; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:er+qc+"varying vec2 vV; uniform float uA; void main(){ vec2 u=vV; vec3 P=vec3((.5-u.x)*2.*uCl.x,mix(uCl.y,uCl.z,u.y),0.); vec3 c=cloth(P,vec3(.2,1.5,-3.),1.,0.); vec2 o=max(-u,u-1.); if(max(o.x,o.y)>0.){ float k=step(.5,fract((u.x+u.y)*22.)); c=mix(vec3(.30,.02,.012),vec3(.62,.32,.05),k); } gl_FragColor=vec4(fin(c),uA); }"}),s=new ft(t,n);return s.userData.h=e,s}function ud(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new Lt;c.morphTargetsRelative=o;let l=0;for(let u=0;u<i.length;++u){let h=i[u],d=0,f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(h.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,u),l+=p}}if(t){let u=0,h=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)h.push(f.getX(p)+u);u+=i[d].attributes.position.count}c.setIndex(h)}for(let u in r){let h=hd(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in a){let h=a[u][0].length;if(h!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let d=0;d<h;++d){let f=[];for(let _=0;_<a[u].length;++_)f.push(a[u][_][d]);let p=hd(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(p)}}}return c}function hd(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),o=new kt(a,t,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let d=0,f=u.count;d<f;d++)for(let p=0;p<t;p++){let _=u.getComponent(d,p);o.setComponent(d+h,p,_)}}else a.set(u.array,c);c+=u.count*t}return s!==void 0&&(o.gpuType=s),o}var fe=(i=0,e=0,t=0)=>new B(i,e,t);var qt=Math.PI,dd=5,Ln=()=>(dd=dd*16807%2147483647)/2147483647,vn=-.36,Ki=2.6,A_=er+`
uniform vec3 uL; uniform float uI,uAmb,uTime; varying vec3 vP,vN,vC; varying float vK;
void main(){ vec3 V=normalize(cameraPosition-vP), N=normalize(vN); if(dot(N,V)<0.)N=-N; vec3 alb=vC; float sp=0.; vec3 em=vec3(0.);
  if(vK<.5){ alb*=.8+.4*ns(vP.xy*40.+vP.z*31.); }
  else if(vK<1.5){ float g=ns(vec2(dot(vP,vec3(9.,3.,11.)),dot(vP,vec3(70.,7.,60.)))); alb*=.65+.6*g; sp=.12; }                       // wood and bamboo
  else if(vK<2.5){ vec2 q=(abs(N.x)>.6?vP.zy:vP.xy)*vec2(16.); vec2 w=vec2(q.x+q.y,q.x-q.y); vec2 f=fract(w)-.5, id=floor(w); float o=mod(id.x+id.y,2.); float s=o>.5?f.x:f.y, l=o>.5?f.y:f.x; float st=.55+.45*cos(s*3.14159)*(.8+.2*cos(l*6.)); st*=.82+.3*ns(vec2(s*14.+id.x*7.,l*2.+id.y*3.)); alb*=st; sp=.05; } // woven palm leaf
  else if(vK<3.5){ float n=ns(vP.xz*3.)*.6+ns(vP.xz*21.)*.4; alb*=.6+.7*n; }                                                          // earth
  else if(vK<4.5){ sp=.8; alb*=.9; }                                                                                               // brass
  else if(vK<5.5){ em=vC*1.6; alb=vec3(0.); }                                                                                       // little flames, windows
  else if(vK<6.5){ float s=step(.5,fract((abs(N.x)>.6?vP.z:vP.x)*3.2)); alb=mix(vec3(.55,.42,.3),vec3(.42,.03,.02),s)*(.75+.4*ns(vP.xy*18.)); }     // red and white stripes
  else { vec2 q=vP.xz*vec2(5.,14.); float s=step(.5,fract(q.y*.5))*.5+step(.8,fract(q.x*.7)); alb*=.55+.5*s+.2*ns(vP.xz*60.); }                       // mats
  vec3 d=uL-vP; float r2=dot(d,d); vec3 L=d/sqrt(r2); float side=smoothstep(-.02,.05,vP.z)+step(1.75,abs(vP.x))*.0; float E=uI*side/(.26+1.5*r2);
  vec3 c=LAMP*alb*E*(max(dot(N,L),0.)*.95+.04)*1.35;
  // the glowing cloth is a large soft light for both sides
  vec3 g=vec3(clamp(vP.x,-1.1,1.1),clamp(vP.y,1.,2.1),0.)-vP; float g2=dot(g,g); vec3 G=g/sqrt(g2+1e-4); float f=abs(G.z)*.8+.2; c+=vec3(1.,.42,.11)*alb*uI*(vP.z<0.?4.6:.8)*f*max(dot(N,G)*.8+.2,0.)/(.7+g2);
  if(sp>0.){ vec3 H=normalize(L+V); c+=LAMP*E*sp*pow(max(dot(N,H),0.),40.)*mix(vec3(1.),alb*3.,.6); H=normalize(G+V); c+=vec3(1.,.42,.11)*uI*sp*.25*pow(max(dot(N,H),0.),14.)/(.7+g2); }
  c+=alb*NIGHT*(2.2+1.6*N.y)*uAmb*1.5+em; float fg=1.-exp(-max(0.,length(cameraPosition-vP)-4.)*.045); c=mix(c,vec3(.004,.014,.017)*uAmb,fg*(1.-step(4.5,vK)*step(vK,5.5)*.8)); gl_FragColor=vec4(fin(c),1.); }`,E_=`attribute vec3 color; attribute float aK; varying vec3 vP,vN,vC; varying float vK; void main(){ vec4 p=vec4(position,1.); vec3 n=normal;
#ifdef USE_INSTANCING
 p=instanceMatrix*p; n=mat3(instanceMatrix)*n;
#endif
 p=modelMatrix*p; vP=p.xyz; vN=normalize(mat3(modelMatrix)*n); vC=color;
#ifdef USE_INSTANCING_COLOR
 vC=aK>8.5?color:color*instanceColor;
#endif
 vK=aK>8.5?0.:aK; gl_Position=projectionMatrix*viewMatrix*p; }`,C_=()=>new Nt({uniforms:Yi("uL","uI","uAmb","uTime"),vertexShader:E_,fragmentShader:A_,side:cn}),Ye=(i,e=[0,0,0],t=[1,1,1])=>new at().compose(i,new Gt().setFromEuler(new En(...e)),new B(...Array.isArray(t)?t:[t,t,t]));function Zi(){let i=[],e=(n,s,r=0,a)=>{n=n.index?n.toNonIndexed():n,a&&n.applyMatrix4(a);let o=n.attributes.position.count,c=new je(s),l=new Float32Array(o*3),u=new Float32Array(o).fill(r);for(let h=0;h<o;h++)l.set([c.r,c.g,c.b],h*3);n.setAttribute("color",new kt(l,3)),n.setAttribute("aK",new kt(u,1)),n.deleteAttribute("uv"),n.attributes.normal||n.computeVertexNormals(),i.push(n)};return{add:e,rod:(n,s,r,a,o=1,c=7)=>{let l=s.clone().sub(n),u=l.length();e(new ki(r,r,u,c,1),a,o,new at().compose(n.clone().add(s).multiplyScalar(.5),new Gt().setFromUnitVectors(fe(0,1,0),l.normalize()),fe(1,1,1)))},done:()=>ud(i)}}function fd(i,e,{lite:t}={}){let n=new as,s={scene:n},r=new ft(new Vt(60,24,12),new Nt({side:Ht,depthWrite:!1,uniforms:Yi("uAmb"),vertexShader:"varying vec3 vD; void main(){ vD=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:er+"uniform float uAmb; varying vec3 vD; void main(){ vec3 d=normalize(vD); float h=clamp(d.y,0.,1.); vec3 c=mix(vec3(.006,.019,.019),vec3(.001,.005,.008),pow(h,.5)); vec2 q=vec2(atan(d.x,d.z)*26.,d.y*48.); vec2 i=floor(q); float r=h21(i); vec2 f=fract(q)-.5-(vec2(h21(i+7.),h21(i+3.))-.5)*.7; float s=step(.86,r)*smoothstep(.09,.0,length(f*vec2(sqrt(max(.05,1.-d.y*d.y)),1.)))*(r-.84)*6.; c+=s*vec3(.6,.75,.7)*smoothstep(.02,.3,d.y); gl_FragColor=vec4(fin(c*uAmb),1.); }"}));r.renderOrder=-2,n.add(r);let a=Zi(),{add:o,rod:c}=a,l="#8a5a24",u="#6d4419";o(new zi(30,40).rotateX(-qt/2),"#5a4128",3,Ye(fe(0,vn,0))),o(new Zn(5.2,-vn,3.5),"#5b3a1c",6,Ye(fe(0,vn/2-.004,1.38))),o(new Pt(5.2,3.5).rotateX(-qt/2),"#6b4626",1,Ye(fe(0,0,1.38)));for(let P=-8;P<=8;P++)o(new Pt(.008,3.5).rotateX(-qt/2),"#1a0d05",0,Ye(fe(P*.3,.002,1.38)));o(new Pt(1.9,1.3).rotateX(-qt/2),"#a5722d",7,Ye(fe(.1,.004,1.35)));let h=Mt.x+.075;for(let P of[-1,1]){c(fe(P*h,vn,0),fe(P*h,Ki+.18,0),.034,l),c(fe(P*2.35,0,2.6),fe(P*2.35,2.45,2.6),.034,u),c(fe(P*h,Ki-.02,0),fe(P*2.35,2.42,2.6),.026,u),c(fe(P*2.42,vn,-.02),fe(P*2.42,Ki-.1,-.02),.03,u);for(let C=0;C<9;C++)for(let N of[.5,1,1.55,2.1])C<6&&o(new Jn(.036,.0035,4,10).rotateX(qt/2),"#c9a066",0,Ye(fe(P*h,N+C*.008,0)))}c(fe(-2.55,Ki,0),fe(2.55,Ki,0),.036,l),c(fe(-2.55,2.44,2.6),fe(2.55,2.44,2.6),.03,u),c(fe(-h,Mt.y0-.02,0),fe(h,Mt.y0-.02,0),.018,l),c(fe(-1.9,2.52,.92),fe(1.9,2.52,.92),.022,u);for(let P=0;P<=24;P++){let C=-Mt.x+P/24*2*Mt.x;c(fe(C,Mt.y1,0),fe(C+(P%2?.03:-.03),Ki,0),.0025,"#e8d7b0",0,3)}for(let P of[-1,1])for(let C=0;C<=14;C++){let N=Mt.y0+C/14*(Mt.y1-Mt.y0);c(fe(P*Mt.x,N,0),fe(P*h,N+(C%2?.02:-.02),0),.0025,"#e8d7b0",0,3)}{let P=new Pt(h*2,Mt.y0-.03-vn,60,1),C=P.attributes.position;for(let N=0;N<C.count;N++)C.setZ(N,Math.sin(C.getX(N)*21)*.012+Math.sin(C.getX(N)*9.3)*.012);P.computeVertexNormals(),o(P,"#1c1512",0,Ye(fe(0,(Mt.y0-.03+vn)/2,0)))}for(let P of[-1,1]){let C=P<0?2.45:.92;o(new Pt(2.62,C).rotateY(P*-qt/2),"#b98a45",2,Ye(fe(P*2.36,C/2,1.3))),P>0&&c(fe(2.36,C,0),fe(2.36,C,2.62),.022,l),o(new Pt(.74,2.95),"#a87a3a",2,Ye(fe(P*2,2.56/2-.2,-.012)))}o(new Pt(4.8,.72,1,1).rotateX(qt/2-.55),"#a87a3a",2,Ye(fe(0,2.8,-.12)));for(let P=0;P<=44;P++){let C=-1.62+P/44*3.24,N=.05*Math.abs(Math.sin(P/44*qt*5));for(let F of[-.05,.05])P%2&&o(new zi(.5,6).scale(.036,.13,1),P%4===1?"#3f7a24":"#2f6420",0,Ye(fe(C,Ki-.1-N,F),[0,Ln()-.5,(Ln()-.5)*.3])),o(new Ws(.024,0),P%3?"#f08a12":"#e8c020",0,Ye(fe(C,Ki-.035-N,F),[Ln()*3,Ln()*3,0]))}o(new Zn(1.3,.42,.5),"#a07434",2,Ye(fe(-1.5,.22,2.25),[0,.12,0])),o(new Zn(1.34,.05,.54),"#7a5220",1,Ye(fe(-1.52,.62,2.47),[-1.2,.12,0]));{let P=[[.085,-.33],[.1,-.3],[.145,-.1],[.15,.02],[.125,.2],[.095,.32],[.08,.33]].map(([C,N])=>new ze(C,N));o(new bi(P,16).rotateZ(qt/2),"#7b3a18",1,Ye(fe(1.55,.17,2),[0,.5,0])),o(new zi(.09,16).rotateY(qt/2),"#e4cfa4",0,Ye(fe(1.55+Math.cos(.5)*.332,.17,2-Math.sin(.5)*.332),[0,.5,0]))}let d=[[0,0],[.09,.005],[.15,.07],[.16,.14],[.12,.21],[.07,.235],[.085,.26],[.095,.265]].map(([P,C])=>new ze(P,C));for(let[P,C,N,F,K]of[[1.95,1.1,1,"#9a4a22",0],[2.05,1.5,.8,"#8a3f1c",0],[-2,1,.75,"#c98a2c",4]])o(new bi(d,18),F,K,Ye(fe(P,0,C),[0,0,0],N));let f=[[0,0],[.03,0],[.05,.02],[.054,.028],[.045,.024],[0,.012]].map(([P,C])=>new ze(P,C));s.diyas=[];for(let P=0;P<9;P++){let C=-2.2+P*.55;o(new bi(f,10),"#8a3f1c",0,Ye(fe(C,0,-.26))),s.diyas.push(fe(C,.058,-.26))}for(let[P,C,N,F]of[[-1.4,-2,2.2,.9],[1.35,-2.05,2.2,.9],[0,-3.2,3.6,.9],[-2.7,-3.4,1.4,.9]])o(new Pt(N,F).rotateX(-qt/2),"#9a6a30",7,Ye(fe(P,vn+.006,C),[0,Ln()*.1-.05,0]));for(let[P,C,N,F]of[[-9,-11,1.3,.5],[-4.5,-15,1.5,.1],[5.5,-14,1.4,-.3],[10.5,-9,1.3,-.8],[9,9,1.4,2.4],[-9,10,1.3,3.6]]){let K=Ye(fe(P,vn,C),[0,F,0],N),S=(L,z,k,j)=>o(L.translate(...j),z,k,K.clone());S(new Zn(2.4,1.5,2),"#4a3322",0,[0,.75,0]),S(new hs(2.15,1.35,4,1).rotateY(qt/4),"#4b3a1e",2,[0,2.1,0]),S(new Pt(.42,.85),"#e08a2a",5,[.35,.45,1.012]),S(new Pt(.3,.3),"#c87420",5,[-.6,.85,1.012])}let p=(P,C,N,F)=>{let K=Ln()*.8-.4,S=fe(P+K,vn+N,C);c(fe(P,vn,C),S,.09*F,"#2c241a",1,6);for(let L=0;L<13;L++){let z=L/13*qt*2+Ln()*.3,k=.5-L%3*.55,j=new zi(.62*F,9,-.95,1.9);o(j,L%2?"#1c3a22":"#16301e",0,new at().compose(S.clone().add(fe(Math.cos(z)*.35,k*.35,Math.sin(z)*.35).multiplyScalar(F)),new Gt().setFromUnitVectors(fe(1,0,0),fe(Math.cos(z),k,Math.sin(z)).normalize()),fe(1.5,1,1)))}};for(let[P,C,N,F]of[[-6.5,-8,5.6,1.5],[-7.6,-9.4,6.6,1.6],[7.2,-7.8,6.2,1.6],[3.4,-17,7,1.7],[-12,-4,6,1.6],[12.5,-2,6.4,1.6],[6.5,7.5,6,1.5],[-6,8.5,6.4,1.6],[1.5,13,7,1.7]])p(P,C,N,F);{let P=fe(4.8,vn,-4.6);c(P,P.clone().add(fe(-.25,2.3,0)),.24,"#2a1f16",1,8),c(P.clone().add(fe(-.2,1.9,0)),P.clone().add(fe(-1.4,3.4,.2)),.12,"#2a1f16",1,6),c(P.clone().add(fe(-.2,1.9,0)),P.clone().add(fe(1,3.5,-.3)),.12,"#2a1f16",1,6);for(let C=0;C<26;C++){let N=Ln()*6.28,F=Ln();o(new Ws(.5+Ln()*.55,1),C%2?"#1d3a20":"#152c1a",0,Ye(P.clone().add(fe(Math.cos(N)*1.7*F-.2,3.2+Ln()*1.7,Math.sin(N)*1.5*F)),[Ln()*3,Ln()*3,0],[1,.7,1]))}}let _=new ft(a.done(),C_());_.frustumCulled=!1,n.add(_),s.still=_,s.mat=_.material,s.cloth=ld(),n.add(s.cloth);let m=Zi();{let P=[[0,-.075],[.03,-.072],[.028,-.06],[.05,-.05],[.075,-.03],[.082,-.012],[.076,-.008],[.05,-.018],[0,-.026]].map(([C,N])=>new ze(C,N));m.add(new bi(P,22),"#c98a2c",4),m.add(new Vt(.016,8,6),"#c98a2c",4,Ye(fe(0,-.085,0)));for(let C=0;C<3;C++){let N=C/3*6.283+.5,F=fe(Math.cos(N)*.078,-.01,Math.sin(N)*.078);m.rod(F,fe(0,.2,0),.0022,"#d9a040",4,4),m.add(new hs(.012,.02,6),"#c98a2c",4,Ye(F.clone().add(fe(0,.004,0))))}m.add(new Jn(.016,.004,6,12),"#d9a040",4,Ye(fe(0,.212,0))),m.rod(fe(0,-.02,0),fe(0,-.004,0),.004,"#2a1a10",0,5)}s.lamp=new Kn;let g=new ft(m.done(),s.mat);s.lamp.add(g),n.add(s.lamp);let v=Zi();v.rod(fe(0,0,0),fe(0,1,0),.003,"#b98a4a",0,5),s.cord=new ft(v.done(),s.mat),n.add(s.cord),s.lampM=g;let E=new ds;E.setAttribute("position",new kt(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),E.setIndex([0,1,2,0,2,3]);let y=new oi(new Float32Array(56),4).setUsage(Gr);E.setAttribute("aP",y),E.instanceCount=0,s.flames=new ft(E,new Nt({transparent:!0,depthWrite:!1,blending:ps,blendSrc:Xi,blendDst:Xi,uniforms:Yi("uTime"),vertexShader:"attribute vec4 aP; varying vec2 vV; varying float vS; void main(){ vV=position.xy; vS=aP.w; vec4 p=viewMatrix*vec4(aP.xyz,1.); p.xy+=position.xy*vec2(1.,1.)*aP.w*4.2; p.z+=.012; gl_Position=projectionMatrix*p; }",fragmentShader:"varying vec2 vV; varying float vS; uniform float uTime; void main(){ vec2 p=vV*4.2; float t=uTime*7.+vS*900.; p.x+=sin(t+p.y*1.3)*.10*max(0.,p.y+.6); float y=(p.y+.95)/2.5; float w=.46*sqrt(max(0.,y))*(1.-y)*2.; float d=abs(p.x)-w; float f=smoothstep(.10,-.16,d)*step(0.,y)*step(y,1.); vec3 c=mix(vec3(1.,.42,.08),vec3(1.,.93,.62),smoothstep(.02,-.30,d)*smoothstep(1.05,.2,y))*f*1.2; c+=vec3(.12,.25,.9)*.35*smoothstep(.22,.0,y)*f; float r=length(vV); c+=vec3(1.,.50,.14)*pow(max(0.,1.-r),2.6)*.42; gl_FragColor=vec4(c,1.); }"})),s.flames.frustumCulled=!1,s.flames.renderOrder=9,n.add(s.flames),s.people=R_(s.mat,n);let A=P=>{let C=Zi(),N="#7a4526",F=(S,L,z)=>fe(S*P,L,z),K=(...S)=>{for(let L=0;L<S.length-2;L+=2){let[z,k]=[S[L],S[L+1]],j=S[L+2];C.rod(z,j,k,N,0,8),C.add(new Vt(k*1.04,8,6),N,0,Ye(j))}};return C.add(new Vt(1,14,10).scale(.031,.0155,.036),N,0,Ye(F(0,0,.012))),C.add(new Vt(1,10,8).scale(.014,.015,.026),N,0,Ye(F(-.021,-.009,.01))),C.add(new Vt(1,10,8).scale(.02,.0145,.024),N,0,Ye(F(0,0,.046))),C.add(new Vt(1,12,9).scale(.0205,.0162,.04),N,0,Ye(F(0,0,.066))),[[-.022,-.024],[-.0075,-.031],[.0075,-.03],[.021,-.022]].forEach(([S,L],z)=>{let k=F(S,.005,L+.01),j=F(S*.95,-.004,L-.016),X=F(S*.8,-.024,L-.013),Q=F(S*.7,-.027,L+.006);z===0?K(k,.0088,F(-.016,0,-.044),.0078,F(-.006,-.01,-.062),.0068,F(-.002,-.013,-.07),.006):K(k,.0086,j,.008,X,.0072,Q,.0066)}),K(F(-.024,-.01,.012),.01,F(-.026,-.018,-.022),.0088,F(-.01,-.02,-.054),.0076,F(-.006,-.019,-.06),.007),C.add(new Jn(.0235,.0032,6,18).scale(1,.78,1),"#e0a838",4,Ye(fe(0,0,.07))),C.add(new Jn(.0245,.0028,6,18).scale(1,.78,1),"#b3201a",4,Ye(fe(0,0,.078))),C.done()};s.handGeo=A(1),s.handGeoL=A(-1);let R=Zi();R.add(new ki(.0185,.029,.3,14).rotateX(qt/2).scale(1,.84,1),"#7a4526",0,Ye(fe(0,0,.195))),R.add(new ki(.04,.056,.4,16,1,!0).rotateX(qt/2),"#8f1f18",0,Ye(fe(0,0,.47)));for(let[P,C]of[[.272,.04],[.288,.041]])R.add(new Jn(C,.0035,6,20),"#d89a30",4,Ye(fe(0,0,P)));s.armGeo=R.done();let x=Zi();x.rod(fe(0,-.26,0),fe(0,0,0),.0045,"#c79a5a",1,6),x.add(new Vt(.009,6,5),"#3a2210",0),s.taper=new ft(x.done(),s.mat),s.taper.visible=!1,n.add(s.taper);let w=0;return s.flick=1,s.lampPos=fe(-.28,1.78,.92),s.lit=0,s.taperPos=fe(.3,1.45,.8),s.taperOn=0,s.update=P=>{w+=P,di.uTime.value=w;let C=1+.035*Math.sin(w*11.3)+.03*Math.sin(w*17.9+1)+.025*Math.sin(w*5.1);s.flick=C;let N=s.lit>.02,F=N?s.lampPos:s.taperPos;di.uL.value.set(F.x+.0022*Math.sin(w*9.1)+.0014*Math.sin(w*23),F.y+.0026*Math.sin(w*12.7),F.z+.0018*Math.sin(w*7.3)),di.uI.value=(N?s.lit:s.taperOn*.6)*C,s.lamp.position.copy(s.lampPos).add(fe(0,-.022,0)),s.cord.position.copy(s.lampPos).add(fe(0,.2,0)),s.cord.scale.y=Math.max(.02,2.52-s.lampPos.y-.2),s.cord.rotation.set((s.lampPos.z-.92)*0,0,0),s.taper.visible=s.taperOn>.02,s.taper.position.copy(s.taperPos).add(fe(0,-.018,0));let K=0,S=(L,z)=>{y.setXYZW(K++,L.x,L.y,L.z,z)};s.lit>.01&&S(s.lampPos,.026*(.5+.5*s.lit)*(1+(C-1)*1.5)),s.taperOn>.02&&S(s.taperPos,.014*C),s.diyas.forEach((L,z)=>S(L,.0125*(1+.1*Math.sin(w*8+z*2)))),E.instanceCount=K,y.needsUpdate=!0,s.people.update(w,P)},s}function R_(i,e){let t=p=>p.map(([_,m])=>new ze(_,m)),n=p=>{p.add(new Vt(1,14,8).scale(.3,.12,.26),"#ffffff",0,Ye(fe(0,.1,.06))),p.add(new bi(t([[.2,.08],[.19,.2],[.16,.34],[.185,.46],[.17,.54],[.09,.6],[.05,.63]]),14).scale(1.05,1,.72),"#ffffff",0);for(let _ of[-1,1])p.add(new cs(.045,.2,3,8),"#ffffff",0,Ye(fe(_*.2,.4,.03),[.25,0,_*.28])),p.add(new cs(.034,.17,3,8),"#5a3018",9,Ye(fe(_*.19,.25,.14),[1.25,_*-.4,0]));p.add(new cs(.045,.05,3,8),"#5a3018",9,Ye(fe(0,.645,0))),p.add(new Vt(.088,14,10).scale(.9,1.12,1),"#5a3018",9,Ye(fe(0,.765,.01))),p.add(new hs(.014,.035,5).rotateX(qt/2),"#5a3018",9,Ye(fe(0,.755,.1)))},s=Zi();n(s),s.add(new Vt(.096,14,10,0,qt*2,0,qt*.58).scale(.95,1.12,1.02),"#0d0806",9,Ye(fe(0,.775,-.012),[-.45,0,0])),s.add(new Vt(.05,10,8),"#0d0806",9,Ye(fe(0,.74,-.105))),s.add(new Jn(.05,.012,5,12),"#f3e6cf",9,Ye(fe(0,.74,-.1)));let r=Zi();n(r);for(let p=0;p<4;p++)r.add(new Jn(.082-p*.012,.026,6,16).rotateX(qt/2),"#e9dcc4",9,Ye(fe(0,.83+p*.024,0),[-.18+p*.05,0,p*.12]));let a=["#9c2016","#c98a1e","#256b4a","#7a1f45","#d0c0a0","#b0481a","#2c5a6a","#8a7a30"],o=[[-2.1,-1.95],[-1.45,-1.85],[-.85,-2.1],[.9,-1.95],[1.5,-2.1],[2.15,-1.9],[-1.5,-3.1],[-.75,-3.25],[.75,-3.2],[1.5,-3.05],[-2.6,-3.3],[2.7,-3],[-3.1,-2.4],[3.2,-2.3],[-.45,-1.65],[1.15,-1.62]],c=[[],[]];o.forEach((p,_)=>c[(_*5+(_>>2))%2].push([p,_]));let l=[s,r].map((p,_)=>{let m=c[_],g=new os(p.done(),i,m.length);return g.frustumCulled=!1,m.forEach(([,v],E)=>g.setColorAt(E,new je(a[(v*3+_)%a.length]))),e.add(g),g}),u=new at,h=new Gt,d=new En,f={clap:0,awe:0,spot:o,mesh:l,update(p){c.forEach((_,m)=>{_.forEach(([g,v],E)=>{let y=v>=14?.68:.94+v*37%11*.012;d.set(f.awe*-.1+.05*Math.sin(p*.5+v*1.7)+f.clap*.05*Math.sin(p*9+v),Math.atan2(-g[0]*.6,2.4)+.05*Math.sin(p*.31+v),.035*Math.sin(p*.43+v*2.1)),h.setFromEuler(d),u.compose(fe(g[0],vn+Math.abs(Math.sin(p*7+v))*.012*f.clap,g[1]),h,fe(y,y,y)),l[m].setMatrixAt(E,u)}),l[m].instanceMatrix.needsUpdate=!0})}};return f}var _t=(i=0,e=0,t=0)=>new B(i,e,t),Ot=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Yt=(i,e,t)=>{let n=Ot((t-i)/(e-i));return n*n*(3-2*n)},Qt=(i,e,t)=>i+(e-i)*t,Yc=_t(-.28,1.78,.92),Ji=.985;function pd(i,{lite:e,atlas:t=4096,emit:n=()=>{}}={}){let s=rd(t),r=new dl(s),a=fd(i,r,{lite:e}),o=ad(i,r,{lite:e}),c=od(r);a.scene.add(c);let l=(G,H)=>{let J=new ul(G,H);return r.list.push(J),J},u={};for(let[G,H,J]of[["peacock","peacock",.8],["tree","tree",1.42],["mother","mother",.8],["hedge","hedge",1.1],["water","water",2.6],["lotus0","lotus",1.15],["lotus1","lotus",1.15],["lotus2","lotus",1.15],["man","man",.92],["tiger","tiger",1.02],["deer","deer",.8],["dancer","dancer",.85],["T","LT",1.55],["H","LH",1.55],["O","LO",1.55],["L","LL",1.55],["U","LU",1.55],["night","night",1.04]])u[G]=l(H,J);let h={step:"intro",t:0,held:null,goal:0,lotus:0,wins:0,front:!1,rec:!0,moon:_t(),block:0,danced:0,armPath:0,hold:0},d={body:null,roll:0,pitch:0,yaw:0,arm:null,lamp:null,taper:null,hand:null,hand2:null},f={S:h,P:u,st:a,sh:o,tr:r,view:c,want:d,scene:a.scene},p=()=>a.lampPos;f.L=p,f.ray=(G,H,J)=>{let le=p(),pe=1-J/le.z;return _t(le.x+(G-le.x)*pe,le.y+(H-le.y)*pe,J)},f.cast=G=>{let H=p(),J=H.z/Math.max(.01,H.z-G.z);return _t(H.x+(G.x-H.x)*J,H.y+(G.y-H.y)*J,0)},f.mag=G=>p().z/Math.max(.02,p().z-G),f.shadowH=G=>G.height*f.mag(G.p.z);let _=(G,H)=>Ji+G.K.h[1]*.001*G.scale*f.mag(H);f.stand=(G,H,J)=>f.ray(H,_(G,J),J);let m=[],g=(G,H,J,le={})=>{let pe=G.p.clone(),Re=G.yaw;for(let Ue=m.length-1;Ue>=0;Ue--)m[Ue].p===G&&m.splice(Ue,1);m.push({p:G,from:pe,to:H,dur:J,t:-(le.wait||0),y0:Re,yaw:le.yaw??Re,end:le.end,hop:le.hop||0,ease:le.ease!==!1})},v=(G,H)=>m.push({t:0,dur:G,end:H}),E=(G,H,J,le,pe=0)=>{G.on=!0,G.p.set(H,J,le),G.yaw=pe,G.last=null,G.v.set(0,0,0)},y=G=>n("say",G),A=(G,H)=>n("snd",G,H),R=0,x=0,w=0,P=0,C=0,N=f.REC=[],F=["T","H","O","L","U"];f.letters=F;function K(){F.forEach((G,H)=>E(u[G],-.8+H*.4,1.52,.022+H%2*.008)),a.taperOn=1,a.taperPos.set(0,1.5,.85),a.lampPos.set(-.28,2.26,.92),E(u.man,1.22,1.32,.02,Math.PI),E(u.peacock,-1.16,1.06,.015)}K();function S(G){h.step=G,h.t=0,h.goal=0,h.hold=0,n("step",G)}f.begin=()=>{h.step==="intro"&&(F.forEach((G,H)=>g(u[G],u[G].p.clone().add(_t(0,1.6,.1)),1.4,{wait:H*.12,end:()=>{u[G].on=!1}})),A("whoosh"),S("lamp"),y("lamp"))};let L=(G,H)=>{h.held=G;let J=u[G];d.body=null,d.arm=null,J.hand=J.hand2=null,f.z0=H,n("hold",G)};function z(){a.lit=.02,A("light"),S("lit"),y("lit")}let k={far(){E(u.dancer,1.9,1.5,.34),g(u.dancer,f.ray(.42,1.42,.3),1.4,{end:()=>L("dancer",.3)}),A("bells",1),y("far")},near(){y("near")},arm(){h.armPath=0,f.armLast=null,y("arm")},tale(){h.held=null,n("hold",null),u.dancer.armTo=u.dancer.hand=u.dancer.hand2=null,g(u.dancer,_t(2.1,1.6,.3),1.6,{end:()=>{u.dancer.on=!1}}),g(u.man,_t(2.1,1.4,.03),1.5,{end:()=>{u.man.on=!1}}),g(u.peacock,_t(-2.2,1.1,.02),1.5,{end:()=>{u.peacock.on=!1}}),E(u.tree,2.3,Ji-.02,.01),g(u.tree,_t(1.16,Ji-.02,.01),1.6,{wait:.7}),E(u.water,0,.3,.008),g(u.water,_t(0,.842,.008),1.6,{wait:.9}),E(u.deer,2.1,1.3,.1,Math.PI),x=R=Math.PI,g(u.deer,f.stand(u.deer,.5,.1),3,{wait:1.6,end:()=>{L("deer",.1),S("big"),k.big()}}),y("tale"),A("gong")},big(){E(u.tiger,-2.3,1.2,.2,0);let G=f.stand(u.tiger,-.78,.2);u.tiger.p.y=G.y,g(u.tiger,G,2.6),h.fear=0,h.near=0,P=1.2,y("big"),A("growl")},moon(){h.held=null,n("hold",null);let G=1.768;E(u.night,0,2.95,.6),g(u.night,_t(0,G,.6),2.4),A("whoosh"),[.4,-.02,-.44].forEach((H,J)=>{let le=u["lotus"+J];E(le,H,.55,.014+J*6e-4),le.open=0,g(le,_t(H,.93,.014+J*6e-4),1.2,{wait:.8+J*.25})}),g(u.deer,f.stand(u.deer,.72,.06),1.6),u.deer.hand2=null,h.lotus=0,y("moon"),n("lamp",!0)},home(){d.lamp=null,n("lamp",!1),g(u.night,_t(0,3,.6),2.2,{end:()=>{u.night.on=!1}});for(let G=0;G<3;G++)g(u["lotus"+G],_t(u["lotus"+G].p.x,.5,.015),1.2,{end:()=>{u["lotus"+G].on=!1}});E(u.hedge,-2.3,Ji,.006),g(u.hedge,_t(-.42,Ji,.006),1.8,{wait:.5}),E(u.mother,-2.4,Ji+.05,.008),g(u.mother,_t(-1.06,Ji+.05,.008),1.8,{wait:.8}),g(u.deer,f.stand(u.deer,.55,.34),1.8,{wait:.3,end:()=>L("deer",.34)}),h.said=0,y("home"),A("whoosh")},bow(){h.held=null,n("hold",null),g(u.hedge,_t(-2.4,Ji,.006),1.6,{wait:1.2,end:()=>{u.hedge.on=!1}}),E(u.dancer,2,1.4,.03),g(u.dancer,_t(-.02,1.27,.03),1.6,{wait:1.4,yaw:0}),E(u.man,2.4,1.36,.02,Math.PI),g(u.man,_t(.5,1.27,.02),1.6,{wait:1.8,yaw:Math.PI}),A("home")}};f.jump=G=>{S(G),k[G]?.()};let j={intro(G,H){d.taper?a.taperPos.lerp(d.taper,1-Math.exp(-G*10)):a.taperPos.set(.62*Math.sin(H*.42),1.62+.16*Math.sin(H*.61+1),.86)},lamp(G,H){d.taper?a.taperPos.lerp(d.taper,1-Math.exp(-G*16)):a.taperPos.lerp(_t(.3,1.42+.02*Math.sin(H),.84),1-Math.exp(-G*3));let J=a.taperPos.distanceTo(a.lampPos);h.goal=Ot(1-(J-.05)/.5),h.hold=J<.085?h.hold+G:0,h.hold>.22&&z()},lit(G,H){a.lit=Math.min(1,Yt(0,1.6,h.t)),a.taperOn=1-Yt(.3,1.2,h.t),h.t>5.2&&(S("far"),k.far())},far(G){if(h.held!=="dancer")return;let H=f.mag(u.dancer.p.z);h.goal=Ot((H-1.4)/1.25),h.hold=H>2.5?h.hold+G:Math.max(0,h.hold-G),h.hold>1&&(A("good",0),h.wins++,S("near"),k.near())},near(G){let H=u.dancer.p.z;h.goal=Ot(1-(H-.03)/.4),h.hold=H<.045?h.hold+G:Math.max(0,h.hold-G),h.hold>1.4&&(A("good",1),h.wins++,S("arm"),k.arm())},arm(G){let H=u.dancer.armTo;if(H&&f.armLast){let J=H.clone().sub(u.dancer.p).distanceTo(f.armLast);h.armPath+=Math.min(J,.06),J>.012&&(h.jing=(h.jing||0)-G)<0&&(A("bells",0),h.jing=.22)}f.armLast=H?H.clone().sub(u.dancer.p):null,h.goal=Ot(h.armPath/1.5),h.armPath>1.5&&h.t>3&&(A("good",2),h.wins++,S("tale"),k.tale())},tale(){},big(G,H){let J=u.deer,le=u.tiger,pe=f.shadowH(J)/f.shadowH(le);h.ratio=pe,h.goal=h.won?1:Ot((pe-.7)/.62);let Re=h.fear=Qt(h.fear,h.won?1:Yt(.95,1.3,pe),1-Math.exp(-G*4));if(le.jaw=Qt(.42+.12*Math.sin(H*3),-.04,Re),le.neck=Qt(.1*Math.sin(H*1.1),.42,Re),!h.won){if(h.t>2.6){let Ue=-.78+.34*(1-Re)*Yt(3,9,h.t)-.22*Re,Ie=f.stand(le,Ue+.02*Math.sin(H*.9),.2);le.p.lerp(_t(Ie.x,Ie.y-.05*Re,.2),1-Math.exp(-G*2)),Re>.3&&(le.p.x+=Math.sin(H*47)*.0016*Re)}P-=G,P<0&&(P=3.6,A(Re>.5?"whine":"growl")),h.hold=pe>1.3&&h.t>2.6?h.hold+G:Math.max(0,h.hold-G),h.hold>1.3&&(h.won=!0,h.wins++,y("bigwin"),A("roar"),g(le,le.p.clone().add(_t(-.02,.05,0)),.5,{yaw:Math.PI,end:()=>{A("run"),g(le,_t(-2.5,le.p.y,.2),1.5,{hop:.1,yaw:Math.PI,end:()=>{le.on=!1}})}}),v(3.6,()=>{h.won=!1,S("moon"),k.moon()}))}},moon(G,H){let J=a.lampPos,le=u.night,pe=J.z/(J.z-.6),Re=le.p.x,Ue=le.p.y+.06*1.04;h.moon.set(J.x+(Re-J.x)*pe,J.y+(Ue-J.y)*pe,0),h.t>2.4&&d.lamp&&(d.lamp.x=Ot(d.lamp.x,-.52,.52),d.lamp.y=Ot(d.lamp.y,1.7,1.86),d.lamp.z=Ot(d.lamp.z,.86,.98));let Ie=h.lotus,ct=u["lotus"+Math.min(2,Ie)];for(let Ke=0;Ke<3;Ke++){let Bt=u["lotus"+Ke];Bt.open=Qt(Bt.open,Ke<Ie?1:Ke===Ie?h.hold*.5:0,1-Math.exp(-G*3))}if(h.goal=(Ie+Ot(1-Math.abs(h.moon.x-ct.p.x)/.5))/3,Ie<3&&h.t>3){let Ke=Math.abs(h.moon.x-ct.p.x)<.13;h.hold=Ke?h.hold+G:Math.max(0,h.hold-G),h.hold>.55&&(A("lotus",Ie),h.lotus++,h.hold=0,h.lotus===3&&(y("moonwin"),h.wins++,v(3,()=>{S("home"),k.home()})))}let Qe=[.72,.4,-.02,-.3][h.lotus],ut=u.deer;if(h.t>1.8){let Ke=f.stand(ut,Qe,.06),Bt=Ke.x-ut.p.x;ut.p.x+=Ot(Bt,-G*.16,G*.16),ut.p.y=Ke.y+.006*Math.abs(Math.sin(H*5))*(Math.abs(Bt)>.01?1:0),ut.p.z=Ke.z,ut.neck=Qt(ut.neck,-.12+.1*Math.sin(H*.8),1-Math.exp(-G*2))}},home(G){if(h.held!=="deer")return;let H=u.deer,J=f.cast(H.p),le=f.mag(H.p.z);h.goal=Ot((.55-J.x)/1.35)*.6+.4*Ot(1-(le-1.1)/.6),J.x<-.8&&H.p.z<.14&&(h.held=null,n("hold",null),h.wins++,y("homewin"),A("good",2),g(H,f.stand(H,-.84,.03),1),H.neck=.5,g(u.mother,u.mother.p.clone(),.1),S("bow"),k.bow())},bow(G,H){if(u.mother.roll=.03*Math.sin(H*1.4),u.deer.neck=.55+.06*Math.sin(H*2),h.t>3.4){let J=Yt(3.6,4.4,h.t)*(1-Yt(5.2,6,h.t));u.dancer.roll=-.16*J,u.man.roll=.14*J,u.dancer.armTo=u.dancer.p.clone().add(_t(.02,.1+.05*Math.sin(H*6),0))}u.man.beat=(u.man.beat||0)+G*2.2,h.t>6.6&&(h.rec=!1,S("walk"),y("walk"))},walk(){},front(){},replay(G){he(G)},end(){}},X={lamp:2.2,lit:3.2,far:4,near:3.4,arm:4.5,tale:4.8,big:9.5,moon:12,home:8,bow:6},Q=r.list,te=()=>({s:h.step,t:h.t,l:a.lampPos.toArray(),lit:a.lit,tp:a.taperPos.toArray(),to:a.taperOn,q:Q.map(G=>G.save())});f.KEEP=X;let ce=null,xe=0;f.reelLength=()=>ce?ce.at(-1).at:0;function $(){let G=[],H=0;for(let J of Object.keys(X)){let le=N.filter(ct=>ct.s===J);if(!le.length)continue;let pe=le.at(-1).abs,Re=Math.max(le[0].abs,pe-X[J]),Ue=J==="moon"?Math.max(1,Math.min(2,(pe-le[0].abs)/X[J])):1;Re=Math.max(le[0].abs,pe-X[J]*Ue);let Ie=le.filter(ct=>ct.abs>=Re);Ie.forEach((ct,Qe)=>G.push({...ct,at:H+(ct.abs-Ie[0].abs)/Ue,cut:Qe===0})),H=G.at(-1).at+.05}return G}function he(G){if(xe+=G,!ce||!ce.length)return;let H=ce.findIndex(Ue=>Ue.at>xe);if(H<0){f.finish();return}H=Math.max(1,H);let J=ce[H-1],le=ce[H],pe=le.cut?0:Ot((xe-J.at)/Math.max(.001,le.at-J.at));Q.forEach((Ue,Ie)=>{Ue.hand=Ue.hand2=null,Ue.armTo=null,Ue.load(J.q[Ie],le.cut?J.q[Ie]:le.q[Ie],pe)}),a.lampPos.fromArray(J.l).lerp(_t().fromArray(le.l),pe),a.lit=Qt(J.lit,le.lit,pe),a.taperPos.fromArray(J.tp).lerp(_t().fromArray(le.tp),pe),a.taperOn=J.to,h.rstep!==J.s&&(h.rstep=J.s,n("replay",J.s)),h.goal=xe/ce.at(-1).at;let Re=ce.length>40?Math.min(xe/.5,1):1;a.dim=Re}f.toFront=()=>{h.step==="walk"&&(h.front=!0,S("front"))},f.replay=()=>{ce=$(),xe=0,h.rstep=null,h.rec=!1,S("replay"),y("replay"),n("hold",null)},f.finish=()=>{Q.forEach(G=>{G.on=!1,G.hand=G.hand2=null}),a.lampPos.copy(Yc),a.lit=1,a.taperOn=0,F.forEach((G,H)=>{E(u[G],-(-.76+H*.38),3.2,.1,Math.PI),g(u[G],_t(-(-.76+H*.38),1.6,.1),1.2,{wait:.15*H,yaw:Math.PI})}),E(u.dancer,-1.2,1.32,.02,0),E(u.man,1.22,1.32,.02,Math.PI),a.people.clap=1,A("clap"),S("end"),y("end")};let Se=0;return f.update=G=>{Se+=G,h.t+=G;let H=Se;f.time=H;for(let J=m.length-1;J>=0;J--){let le=m[J];if(!le||(le.t+=G,le.t<0))continue;let pe=Ot(le.t/le.dur),Re=le.ease?pe*pe*(3-2*pe):pe;if(le.p&&(le.p.p.lerpVectors(le.from,le.to,Re),le.hop&&(le.p.p.y+=le.hop*Math.abs(Math.sin(pe*9))),le.p.yaw=Qt(le.y0,le.yaw,Re)),pe>=1){let Ue=m.indexOf(le);Ue>=0&&m.splice(Ue,1),le.end?.()}}if(j[h.step]?.(G,H),h.step!=="replay"&&h.step!=="intro"&&a.lampPos.lerp(h.step==="moon"&&d.lamp?d.lamp:h.step==="moon"&&h.t>1?a.lampPos.clone():Yc,1-Math.exp(-G*(h.step==="moon"?9:2.2))),h.held&&h.step!=="replay"){let J=u[h.held],le=d.body||f.ray(f.rest?.x??.42,f.rest?.y??(h.held==="deer"?_(J,f.z0):1.42),f.z0),pe=p(),Re=le.clone();if(Re.z=Ot(Re.z,.009,pe.z-.24),h.held==="deer"){let Qe=f.cast(Re),ut=f.mag(Re.z),Ke=_(J,Re.z);if(Qe.x=Ot(Qe.x,-1.3,1.3),Qe.y=Ke+Ot((Qe.y-Ke)*.3,-.015,h.step==="home"?.03:.1),h.step==="home"){let Ct=-.245+.14*ut,dn=ut<1.17;h.blocked=!dn&&Qe.x<Ct,!dn&&f.cast(J.p).x<Ct-.06?(Qe.x=Math.min(Qe.x,Ct),Re.z=Math.min(Re.z,.13)):h.blocked&&(Qe.x=Ct,(w-=G)<0&&(w=.5,A("rustle")),h.said||(h.said=1,y("thorns")))}Re.copy(f.ray(Qe.x,Qe.y,Re.z));let Bt=J.v.x;Bt<-.1?x=Math.PI:Bt>.14&&(x=0),R+=(x-R)*(1-Math.exp(-G*7))}J.p.lerp(Re,1-Math.exp(-G*13));let Ue=Yt(.02,.1,J.p.z),Ie=1-Math.exp(-G*12);J.roll+=(d.roll*Qt(.8,1,Ue)-J.roll)*Ie,J.pitch+=(d.pitch*Ue-J.pitch)*Ie;let ct=h.held==="deer"?R:h.turn||0;if(J.yaw=h.held==="deer"?ct+d.yaw*Ue:J.yaw+(ct+d.yaw*Ue-J.yaw)*Ie,J.hand=d.hand,J.hand2=d.hand2,h.held==="dancer")J.armTo=d.arm;else{let Qe=d.arm?Ot((d.arm.y-J.p.y-.12)*-2.4,-.5,.7):(h.step==="big"?-.14:.05)+.05*Math.sin(H*1.3);J.neck+=(Qe-J.neck)*Ie}J.walk>.25&&h.held==="deer"&&(h.stepT=(h.stepT||0)-G*(1+J.walk),h.stepT<0&&(h.stepT=.34,A("hoof")))}else for(let J of["deer","dancer"])u[J].hand=u[J].hand2=null,J==="deer"&&u.deer.on&&h.step!=="replay"&&h.held!=="deer"&&(R=u.deer.yaw=u.deer.yaw+(Math.PI-u.deer.yaw)*(1-Math.exp(-G*4)),x=Math.PI);if(h.step!=="replay")for(let J of r.list)J.on&&J.step(G);if(a.people.awe=Qt(a.people.awe,h.step==="big"&&h.won?1:0,1-Math.exp(-G*3)),a.people.clap=Math.max(h.step==="end"?1-Yt(3.5,6,h.t):0,0),a.update(G),h.rec&&h.step!=="intro"&&(C+=G)>=1/24-1e-4){C=0;let J=te();J.abs=H,N.push(J),N.length>24*420&&N.splice(0,200)}},f.draw=G=>{r.update(di.uL.value,G),o.render()},f.auto=(G,H=!0)=>{if(!H){d.taper=d.body=d.arm=d.lamp=null;return}let J=h.step,le=h.t;if(J==="lamp"&&(d.taper=_t(.3,1.42,.84).lerp(a.lampPos,Yt(.3,1.8,le))),J==="far"&&(d.body=f.ray(Qt(.42,.3,Yt(0,2.5,le)),1.42+.1*Yt(0,2.5,le),Qt(.3,.6,Yt(.6,3,le)))),J==="near"&&(d.body=f.ray(Qt(.3,.34,Yt(0,2,le)),1.45,Qt(.6,.012,Yt(.2,2.4,le)))),J==="arm"&&(d.body=f.ray(.34+.06*Math.sin(le*1.7),1.45+.02*Math.abs(Math.sin(le*5)),Qt(.012,.14,Yt(0,1,le))),d.arm=u.dancer.p.clone().add(_t(.12+.05*Math.sin(le*3.1),.1+.1*Math.sin(le*4.3),.01))),J==="big"&&(d.arm=null,d.body=f.ray(Qt(.5,.36,Yt(2.6,6,le)),1.6,Qt(.1,.585,Yt(3,7,le)))),J==="moon"){let pe=u["lotus"+Math.min(2,h.lotus)].p.x,Re=p().z/(p().z-.6),Ue=(pe-u.night.p.x*Re)/(1-Re);if(le>2.6){let Ie=d.lamp||a.lampPos.clone();d.lamp=Ie.clone(),d.lamp.x+=Ot(Ue-Ie.x,-.0036,.0036),d.lamp.y=1.78+.02*Math.sin(le),d.lamp.z=.92}}if(J==="home"){d.lamp=null,d.arm=null;let pe=Yt(.4,2.2,f.autoHome=(f.autoHome||0)+1/60);d.body=f.ray(Qt(.55,-.92,Yt(2,5.5,f.autoHome)),1.3,Qt(.34,.03,pe))}else f.autoHome=0},f}var P_=0;var $r=[0,2,4,7,9],I_=[0,3,5,8,10],tr=(i,e=$r)=>146.83*2**(Math.floor(i/5)+e[(i%5+5)%5]/12),L_={dance:[16,$r,[[0,5,1],[1,6,.5],[1.5,7,.5],[2,8,1],[3,7,.5],[3.5,6,.5],[4,7,1.5],[5.5,6,.5],[6,5,1.8],[8,8,1],[9,9,.5],[9.5,10,.5],[10,9,1],[11,8,.5],[11.5,7,.5],[12,8,.5],[12.5,7,.5],[13,6,1],[14,5,1.8]]],tale:[16,$r,[[0,5,2],[2,7,1],[3,8,2.5],[6,7,1],[7,6,1],[8,5,1.5],[9.5,4,.5],[10,5,3],[13,3,1],[14,4,2]]],tiger:[8,I_,[[0,0,1.4],[1.5,1,.5],[2,0,1.4],[4,3,1],[5,2,.5],[5.5,1,.5],[6,0,1.8]]],moon:[16,$r,[[0,7,3],[3,8,1],[4,9,3.4],[8,10,2],[10,9,1],[11,8,1],[12,7,3.6]]],home:[16,$r,[[0,5,1],[1,7,1],[2,8,1.8],[4,7,1],[5,6,1],[6,5,1.8],[8,3,1],[9,5,1],[10,6,1.8],[12,7,.8],[13,6,.8],[14,5,2]]]},fl={intro:[null,0,72,"................",0],lamp:[null,0,72,"................",0],lit:["tale","pluck",76,"T...K...T...K.K.",0],far:["dance","reed",84,"T.K.N.K.T.KKN.K.",1],near:["dance","reed",84,"T.K.N.K.T.KKN.K.",1],arm:["dance","reed",100,"T.KKN.KKTNKKN.KK",2],tale:["tale","pluck",76,"T.......N...K...",1],big:["tiger","reed",92,"T..T..T.T..TT.TT",0],moon:["moon","flute",60,"................",1],home:["home","pluck",80,"T...K...N...K.K.",1],bow:["dance","reed",104,"T.KKN.KKTNKKNNKK",2],walk:["tale","pluck",72,"T.......N.......",0],front:["tale","pluck",72,"T.......N.......",0],end:["dance","reed",104,"T.KKN.KKTNKKNNKK",2]};function md(i,e){let t=null,n,s,r,a=!0,o,c,l,u,h="intro",d=0,f=0,p=1,_=0,m=()=>Math.random(),g=()=>{if(t){t.resume?.();return}t=i||new AudioContext,n=t.createGain(),n.gain.value=a?1:0;let S=t.createDynamicsCompressor();S.threshold.value=-9,S.ratio.value=6,n.connect(S).connect(e||t.destination);let L=Math.floor(t.sampleRate*1.7),z=t.createBuffer(2,L,t.sampleRate);for(let xe=0;xe<2;xe++){let $=z.getChannelData(xe);for(let he=0;he<L;he++)$[he]=(m()*2-1)*Math.pow(1-he/L,3.4)}let k=t.createConvolver();k.buffer=z,s=t.createGain(),s.gain.value=.26,s.connect(k).connect(n),r=t.createGain(),r.gain.value=.8,r.connect(n),r.connect(s),o=t.createBuffer(1,t.sampleRate*3,t.sampleRate);{let xe=o.getChannelData(0);for(let $=0;$<xe.length;$++)xe[$]=m()*2-1}c=t.createGain(),c.gain.value=0;let j=t.createBiquadFilter();j.type="lowpass",j.frequency.value=620,j.connect(c).connect(r);for(let[xe,$]of[[146.83/2,.5],[146.83/2*1.003,.4],[146.83*.75,.3],[146.83,.3],[146.83*1.502,.12]]){let he=t.createOscillator(),Se=t.createGain();he.type="sawtooth",he.frequency.value=xe,Se.gain.value=$,he.connect(Se).connect(j),he.start()}let X=t.createOscillator(),Q=t.createGain();X.frequency.value=.17,Q.gain.value=130,X.connect(Q).connect(j.frequency),X.start(),l=t.createGain(),l.gain.value=.011;for(let[xe,$,he]of[[4300,13,-.6],[3900,11.3,.5]]){let Se=t.createOscillator(),G=t.createGain(),H=t.createOscillator(),J=t.createGain(),le=t.createOscillator(),pe=t.createGain(),Re=t.createGain(),Ue=t.createStereoPanner();Se.frequency.value=xe,H.type="square",H.frequency.value=$,J.gain.value=.5,G.gain.value=.5,H.connect(J).connect(G.gain),le.frequency.value=.37+he*.1,pe.gain.value=.5,Re.gain.value=.5,le.connect(pe).connect(Re.gain),Ue.pan.value=he,Se.connect(G).connect(Re).connect(Ue).connect(l),Se.start(),H.start(),le.start()}l.connect(n),u=t.createGain(),u.gain.value=0;let te=t.createBufferSource(),ce=t.createBiquadFilter();te.buffer=o,te.loop=!0,ce.type="bandpass",ce.frequency.value=520,ce.Q.value=.5,te.connect(ce).connect(u).connect(n),te.start()},v=S=>S??t.currentTime,E=(S,L,z,k,j=n,X=!0)=>{let Q=t.createGain();return Q.gain.setValueAtTime(0,S),Q.gain.linearRampToValueAtTime(z,S+L),Q.gain.exponentialRampToValueAtTime(1e-4,S+k),Q.connect(j),X&&j===n&&Q.connect(s),Q},y=(S,L,z,k,j="sine",X=.004,Q,te)=>{let ce=t.createOscillator();return ce.type=j,ce.frequency.setValueAtTime(S,L),Q&&ce.frequency.exponentialRampToValueAtTime(Q,L+z*.7),ce.connect(E(L,X,k,z,te)),ce.start(L),ce.stop(L+z+.05),ce},A=(S,L,z,k,j=1,X="bandpass",Q=.003,te,ce)=>{let xe=t.createBufferSource(),$=t.createBiquadFilter();xe.buffer=o,$.type=X,$.frequency.setValueAtTime(k,S),ce&&$.frequency.exponentialRampToValueAtTime(ce,S+L),$.Q.value=j,xe.connect($).connect(E(S,Q,z,L,te)),xe.start(S,m()*2),xe.stop(S+L+.05)},R=(S,L,z,k)=>{let j=t.createBiquadFilter();j.type="lowpass",j.frequency.value=1500+S;let X=t.createGain();X.gain.setValueAtTime(0,L),X.gain.linearRampToValueAtTime(k,L+.05),X.gain.setValueAtTime(k*.9,L+Math.max(.06,z-.06)),X.gain.linearRampToValueAtTime(0,L+z+.05),j.connect(X).connect(r);for(let[Q,te,ce]of[[1,"sawtooth",.5],[1.004,"sawtooth",.4],[2.001,"square",.13]]){let xe=t.createOscillator(),$=t.createGain();xe.type=te,xe.frequency.value=S*Q,$.gain.value=ce,xe.connect($).connect(j),xe.start(L),xe.stop(L+z+.1)}},x=(S,L,z,k)=>{for(let[j,X,Q]of[[1,1,1],[2.003,.45,.6],[3.01,.22,.4],[4.02,.1,.28]]){let te=t.createOscillator();te.type=j===1?"triangle":"sine",te.frequency.setValueAtTime(S*j*.985,L),te.frequency.linearRampToValueAtTime(S*j,L+.05),z>1&&(te.frequency.setValueAtTime(S*j,L+.28),te.frequency.linearRampToValueAtTime(S*j*1.02,L+.36),te.frequency.linearRampToValueAtTime(S*j,L+.46)),te.connect(E(L,.004,k*X,(1.1+z*.8)*Q,r)),te.start(L),te.stop(L+3.2)}A(L,.03,k*.4,2400,1,"bandpass",.001,r)},w=(S,L,z,k)=>{let j=t.createOscillator(),X=t.createOscillator(),Q=t.createOscillator(),te=t.createGain(),ce=t.createGain(),xe=t.createGain();j.frequency.setValueAtTime(S*.96,L),j.frequency.linearRampToValueAtTime(S,L+.12),X.frequency.value=S*2,xe.gain.value=.16,Q.frequency.value=4.8,te.gain.setValueAtTime(0,L),te.gain.linearRampToValueAtTime(S*.01,L+Math.min(z,.9)),Q.connect(te).connect(j.frequency),ce.gain.setValueAtTime(0,L),ce.gain.linearRampToValueAtTime(k,L+.14),ce.gain.setValueAtTime(k*.85,L+Math.max(.15,z-.2)),ce.gain.linearRampToValueAtTime(0,L+z+.18),j.connect(ce),X.connect(xe).connect(ce),ce.connect(r);for(let $ of[j,X,Q])$.start(L),$.stop(L+z+.3);A(L,z,k*.12,S*2,2,"bandpass",.1,r)},P={T:(S,L)=>{y(98,S,.42,L*1,"sine",.003,66,r),y(196,S,.12,L*.25,"triangle",.002,130,r),A(S,.04,L*.25,500,.8,"lowpass",.002,r)},N:(S,L)=>{for(let[z,k,j]of[[1,.5,.38],[2,.32,.26],[3.01,.16,.16]])y(294*z,S,j,L*k,"sine",.002,void 0,r);A(S,.02,L*.35,3e3,1,"bandpass",.001,r)},K:(S,L)=>{A(S,.05,L*.4,1700,2.2,"bandpass",.001,r),y(420,S,.06,L*.2,"triangle",.001,300,r)}},C=(S,L,z)=>{for(let k of[2093,3322,4710,6270])y(k*(1+(m()-.5)*.004),S,z?1.1:.16,L*(z?.05:.035),"sine",.001,void 0,r);A(S,.03,L*.08,7e3,1,"bandpass",.001,r)},N=(S,L=7,z=.05)=>{for(let k=0;k<L;k++){let j=3400+m()*2600,X=S+m()*.16;y(j,X,.14+m()*.16,z*(.4+m()*.6),"sine",.001),y(j*1.51,X,.08,z*.3,"sine",.001)}},F=(S,L,z,k,j,X=27)=>{let Q=t.createOscillator(),te=t.createOscillator(),ce=t.createOscillator(),xe=t.createGain(),$=t.createGain(),he=t.createGain(),Se=t.createBiquadFilter(),G=t.createBiquadFilter();Q.type=te.type="sawtooth",Q.frequency.setValueAtTime(z,S),Q.frequency.linearRampToValueAtTime(k,S+L),te.frequency.setValueAtTime(z*1.51,S),te.frequency.linearRampToValueAtTime(k*1.47,S+L),ce.frequency.value=X,xe.gain.value=.45,he.gain.value=.55,ce.connect(xe).connect(he.gain),Se.type="lowpass",Se.frequency.setValueAtTime(260,S),Se.frequency.linearRampToValueAtTime(760,S+L*.35),Se.frequency.linearRampToValueAtTime(240,S+L),G.type="peaking",G.frequency.value=420,G.gain.value=9,$.gain.setValueAtTime(0,S),$.gain.linearRampToValueAtTime(j,S+L*.25),$.gain.linearRampToValueAtTime(0,S+L),Q.connect(he),te.connect(he),he.connect(Se).connect(G).connect($),$.connect(n),$.connect(s);for(let H of[Q,te,ce])H.start(S),H.stop(S+L+.05);A(S,L,j*.5,480,.7,"bandpass",L*.3)},K={tick:S=>{A(S,.04,.16,1900,2),y(520,S,.06,.05,"triangle")},whoosh:S=>{A(S,1,.1,300,.6,"bandpass",.35,void 0,1500),A(S+.1,.7,.03,2600,.8,"bandpass",.3)},light:S=>{A(S,.7,.22,500,.5,"lowpass",.05,void 0,1800),A(S,1.6,.05,2400,.7,"bandpass",.05),[5,7,8,10].forEach((L,z)=>x(tr(L),S+.25+z*.13,1.4,.11)),N(S+.7,6,.03)},bells:(S,L)=>N(S,L?16:6,L?.035:.045),good:(S,L=0)=>{[[5,7,10],[7,8,11],[8,10,12]][L].forEach((z,k)=>x(tr(z),S+k*.11,1.6,.13)),C(S+.33,1.4,1),N(S+.3,8,.03)},gong:S=>{for(let[L,z,k]of[[.5,.5,4.5],[1,.5,3.6],[1.34,.3,3],[1.98,.22,2.4],[2.71,.14,1.8],[3.9,.07,1.2]])y(131*L,S,k,z*.16,"sine",.006);A(S,.2,.06,900,.8)},growl:S=>F(S,1.5,74,58,.2),whine:S=>F(S,.9,150,96,.09,16),roar:S=>{F(S,1.9,96,52,.3,31)},run:S=>{for(let L=0;L<9;L++)y(74,S+L*.15,.12,.16*(1-L*.08),"sine",.003,48),A(S+L*.15,.08,.07*(1-L*.08),700,.8,"lowpass")},hoof:S=>{A(S,.035,.1,1500,2.4),y(310,S,.04,.05,"triangle",.001,210),N(S+.01,2,.012)},lotus:(S,L=0)=>{[[7,9],[8,10],[10,12,14]][L].forEach((z,k)=>{y(tr(z)*2,S+k*.14,2.2,.06,"sine",.01),y(tr(z)*4.01,S+k*.14,1.1,.018,"sine",.01)}),A(S,.5,.03,3e3,.8,"bandpass",.15)},rustle:S=>{for(let L=0;L<5;L++)A(S+L*.05+m()*.03,.07,.1,2600+m()*2400,1.4)},home:S=>{[5,7,8,10,12].forEach((L,z)=>x(tr(L),S+z*.16,2,.11)),N(S+.8,14,.03)},clap:S=>{for(let L=0;L<150;L++){let z=m(),k=S+.1+z*4.4,j=.055*(1-z*.7);A(k,.035+m()*.03,j,1e3+m()*1500,1.4,"bandpass",.001)}}};return{init:g,get ac(){return t},toggle(){return a=!a,n&&(n.gain.value=a?1:0),a},play(S,L,z){t&&K[S]&&K[S](v(z),L)},get mood(){return h},set mood(S){if(S==="replay"||S===h||!fl[S])return;let L=fl[h],z=fl[S];h=S,L[0]!==z[0]&&(f=0),_=0},tick(S,L,z,k){if(!t)return;let j=v(k),[X,Q,te,ce,xe]=fl[h];_+=S;let $=L?L.step!=="intro"&&L.step!=="lamp":1;c.gain.setTargetAtTime(h==="intro"?.028:h==="big"?.08:h==="moon"?.038:.042,j,.8),u.gain.setTargetAtTime($?.01:.004,j,.4),p-=S,p<0&&(p=.3+m()*1.6,$&&A(j,.012,.03+m()*.05,1800+m()*2600,3,"bandpass",.001));let he=30/te;for(d<j-.5&&(d=j+.05);d<j+.16;){let Se=f/2,G=f%16,H=ce[G],J=h==="big"?.17+.1*(L?.goal||0):h==="arm"||h==="bow"||h==="end"?.22:.15;if(P[H]&&P[H](d,J*(H==="K"?.55:1)*(.85+m()*.3)),xe&&(xe===2?G%4===0:G%8===0)&&C(d,.7,G%8===0),xe===2&&G%4===2&&C(d,.5,0),X){let[le,pe,Re]=L_[X],Ue=Se%le;for(let[Ie,ct,Qe]of Re)if(Math.abs(Ie-Ue)<.01){let ut=tr(ct,pe),Ke=Qe*he*2*.96;Q==="reed"?R(ut,d,Ke,h==="big"?.1:.072):Q==="flute"?w(ut*2,d,Ke,.075):x(ut,d,Ke,.12),Q==="reed"&&(h==="bow"||h==="end"||h==="arm")&&R(ut/2,d,Ke,.03)}}f++,d+=he}}}}var gd={lamp:[0,"Wake the lamp","You are behind the cloth of a shadow theatre. Bring the small flame to the hanging lamp.","You are behind the cloth of a shadow theatre. You hold a small flame. Touch it to the hanging lamp."],lit:[0,"","Tholu bommalata is the leather shadow puppet theatre of Andhra Pradesh and Telangana. The audience sits on the other side."],far:[1,"Near the lamp","Take the dancer to the lamp. Watch her shadow grow, and go soft.","Take the dancer by her stick. Bring her close to the lamp and watch her shadow grow."],near:[1,"On the cloth","Now press her to the cloth. Small, sharp, and full of colour: the light comes through the painted skin."],arm:[1,"The second stick","Her arm has its own stick. Take her hand and make her dance.","Her arm has its own stick. Take it in your other hand and make her dance."],tale:[2,"The small deer","A tale of our own, made for this lamp. A small deer comes to drink at dusk."],big:[2,"Grow","A tiger. The deer cannot fight, but her shadow can grow. Bring her to the lamp until she is bigger than he is."],bigwin:[2,"","The tiger has never seen a deer that size."],moon:[2,"Carry the moon","It is dark. The moon is only a hole in blue leather. Move the lamp, and the moon walks the other way. Open the lotuses.","It is dark. The moon is only a hole in blue leather. Take the lamp and move it: the moon walks the other way. Open the lotuses."],moonwin:[2,"","Three lotuses, and the deer has found her way."],home:[2,"Be small","The gap in the thorns is low. Press her to the cloth to make her small, then take her through to her mother."],thorns:[2,"","Too big, the thorns catch her. Closer to the cloth."],homewin:[2,"Home","Too big for a tiger, small enough for home."],walk:[3,"The other side","You have only seen the back. Walk round, and see what they saw."],replay:[3,"","This is your own performance, as the audience saw it."],end:[3,"Tholu","Tholu means leather. The shadows were yours."]},jr={walk:"Walk round to the front",again:"Play again",skip:"Do it for me"};var xt=i=>document.querySelector(i),yn=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),nt=(i=0,e=0,t=0)=>new B(i,e,t),vd=(i,e,t)=>{let n=yn((t-i)/(e-i));return n*n*(3-2*n)};await Promise.all([document.fonts.load("40px Head","Aa"),document.fonts.load("40px Body"),document.fonts.load("600 40px Body")]);var Kc=navigator.userAgent,$c=/OculusBrowser|Quest|Pico|Wolvic|Android|iPhone|iPad/i.test(Kc)||location.search.includes("lite"),N_=/Android|iPhone|iPad/i.test(Kc)&&!/OculusBrowser|Quest|Pico/i.test(Kc),It=new ll({antialias:!0,powerPreference:"high-performance"});It.setClearColor(132613);var mt=new pn(50,innerWidth/innerHeight,.03,120),ti=new Kn;ti.add(mt);xt("#view").append(It.domElement);It.xr.enabled=!0;It.xr.setFramebufferScaleFactor($c?.9:1);It.xr.setFoveation(1);await new Promise(i=>setTimeout(i,30));var Kt=md(),wt=pd(It,{lite:$c,atlas:N_?3072:4096,emit:(i,e,t)=>B_(i,e,t)}),{S:De,P:sn,st:ni,want:tt}=wt;wt.scene.add(ti);var D_=matchMedia("(pointer:coarse)").matches,jc=()=>{It.xr.isPresenting||(It.setPixelRatio(Math.min(devicePixelRatio,1.5)),It.setSize(innerWidth,innerHeight),mt.aspect=innerWidth/innerHeight,mt.updateProjectionMatrix())};addEventListener("resize",jc);jc();var un=cd(.62);un.visible=!1;un.renderOrder=20;wt.scene.add(un);var sa=!1,vl=document.createElement("canvas");vl.width=1024;vl.height=400;var yl=new Bi(vl);yl.colorSpace=_n;yl.anisotropy=4;var aa=new Oi({map:yl,transparent:!0,toneMapped:!1,depthTest:!1});aa.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <colorspace_fragment>","")};var Nn=new ft(new Pt(.86,.336),aa);Nn.visible=!1;Nn.renderOrder=21;wt.scene.add(Nn);var ta=0,Ms=new ft(new Pt(.62,.022),new Nt({transparent:!0,depthTest:!1,uniforms:{k:{value:0}},vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 v; uniform float k; void main(){ float x=v.x*24.; float d=length(vec2(fract(x)-.5,(v.y-.5)*.9)); float on=step(floor(x)+.5,k*24.); vec3 c=mix(vec3(.30,.10,.05),vec3(1.,.78,.28),on); gl_FragColor=vec4(c,smoothstep(.40,.30,d)*mix(.65,1.,on)); }"}));Ms.renderOrder=22;Ms.position.set(0,-.15,.002);Nn.add(Ms);var U_=(i,e,t)=>{let n=[],s="";for(let r of e.split(" "))s&&i.measureText(s+" "+r).width>t?(n.push(s),s=r):s=s?s+" "+r:r;return n.push(s),n};function yd(i,e,t,n,s){i.fillStyle="#160503",i.beginPath(),i.roundRect(e,t,n,s,14),i.fill(),i.fillStyle="#3d0c07",i.beginPath(),i.roundRect(e+6,t+6,n-12,s-12,10),i.fill(),i.fillStyle="#f0b03a";for(let r=e+20;r<e+n-14;r+=14)for(let a of[t+15,t+s-15])i.beginPath(),i.arc(r,a,2.6,0,7),i.fill();for(let r=t+30;r<t+s-24;r+=14)for(let a of[e+15,e+n-15])i.beginPath(),i.arc(a,r,2.6,0,7),i.fill()}var Dn=!1,Md="";function Sd(i){let e=gd[i];if(!e)return;Md=i;let[t,n,s,r]=e,a=Dn&&r?r:s,o=vl.getContext("2d");o.clearRect(0,0,1024,400),o.font="40px Body";let c=U_(o,a,920),l=(n?82:26)+c.length*50+62;yd(o,2,2,1020,l),o.textBaseline="alphabetic",n&&(o.fillStyle="#f7c04a",o.font="54px Head",o.fillText(n,48,74)),o.fillStyle="#fff1d2",o.font="40px Body",c.forEach((h,d)=>o.fillText(h,48,(n?128:70)+d*50)),yl.needsUpdate=!0,Ms.position.y=.168-(l-30)/400*.336,ta=0,xt("#cap b").textContent=n,xt("#cap span").textContent=a;let u=xt("#cap");u.classList.remove("on"),u.offsetWidth,u.classList.add("on"),document.querySelectorAll("#steps li").forEach((h,d)=>{h.classList.toggle("now",d===t),h.classList.toggle("past",d<t)})}var F_={lamp:["Move the mouse. The flame follows it.","Drag the small flame up to the lamp."],far:["Mouse: move her shadow. Wheel: towards the lamp, or towards the cloth.","Drag to move her. Pinch, or use the slider, to bring her to the lamp."],near:["Roll the wheel up to push her to the cloth.","Slide down to the cloth."],arm:["Move the mouse: her hand follows.","Drag: her hand follows your finger."],big:["Wheel down, towards the lamp.","Pinch out, or slide up to the lamp."],moon:["Hold the mouse button and drag the lamp.","Drag the lamp."],home:["Wheel up to press her to the cloth, then move left.","Slide down to the cloth, then drag her left."]},O_=i=>{let e=F_[i];xt("#hint").textContent=e?e[D_?1:0]:"",xt("#skip").hidden=!e};function B_(i,e,t){if(i==="say")Sd(e);else if(i==="snd")Kt.play(e,t),(e==="good"||e==="lotus"||e==="light")&&bn.forEach(n=>ir(n,.6,60)),e==="rustle"&&bn.forEach(n=>ir(n,.9,40));else if(i==="step"){Mn=!1,wt.auto(0,!1),e!=="home"&&(wt.autoHome=0),O_(e),sa=["far","near","arm","tale","big","moon","home","bow"].includes(e),xt("#aud").hidden=!sa;let n=["far","near","big","home"].includes(e);xt("#zed").hidden=!n,xt("#act").hidden=!(e==="walk"||e==="end"),xt("#act").textContent=e==="end"?jr.again:jr.walk,Kt.mood=e,Rd(e),(e==="lamp"||e==="lit")&&(wt.rest=null)}else i==="hold"?(Sn.set(sn[e]?.p?wt.cast(sn[e].p).x:0,sn[e]?.p?wt.cast(sn[e].p).y:0),e&&(Ei=sn[e].p.z,rr(Ei)),bn.forEach(n=>{n.body=!1,n.arm=null})):i==="replay"?Kt.mood=e:i==="lamp"&&bn.forEach(n=>n.lampOff=null)}var Sn=new ze(.4,1.4),Ei=.3,Mn=!1,oa=!1,Zc=.66,rr=i=>{Ei=yn(i,.009,Zc),xt("#z").value=Ei/Zc*100};xt("#z").addEventListener("input",i=>{Kt.init(),rr(+i.target.value/100*Zc),oa=!0,Mn=!1});var ji=It.domElement,$i=new Map,xl=new Pr,Qr=(i,e)=>{xl.setFromCamera(new ze(i.clientX/innerWidth*2-1,1-i.clientY/innerHeight*2),mt);let t=xl.ray,n=(e-t.origin.z)/t.direction.z;return t.origin.clone().addScaledVector(t.direction,n)},na=0,bd=(i,e,t)=>{if(Dn)return;let n=De.step,s={clientX:i.clientX-e,clientY:i.clientY-t},r=o=>Qr(i,o).sub(Qr(s,o)),a=i.pointerType==="touch";if(!De.front){if(n==="intro"||n==="lamp")Mn=!1,tt.taper=Qr(i,.92),tt.taper.z=n==="intro"?.86:.92;else if(n==="moon"){if($i.size){Mn=!1;let o=r(.92);tt.lamp||=ni.lampPos.clone(),tt.lamp.x+=o.x,tt.lamp.y+=o.y}}else if(De.held==="dancer"&&(n==="arm"||i.buttons===2||i.shiftKey)){Mn=!1;let o=Qr(i,sn.dancer.p.z);tt.arm=o}else if(De.held){if(Mn=!1,oa=!0,tt.arm=null,a){let o=r(0);Sn.x+=o.x,Sn.y+=o.y}else{let o=Qr(i,0);Sn.set(o.x,o.y)}Sn.x=yn(Sn.x,-1.35,1.35),Sn.y=yn(Sn.y,.8,2.3)}}};ji.addEventListener("pointerdown",i=>{Kt.init(),$i.set(i.pointerId,i);try{ji.setPointerCapture(i.pointerId)}catch{}$i.size===1&&bd(i,0,0),na=0,ji.style.cursor="grabbing"});ji.addEventListener("pointermove",i=>{let e=$i.get(i.pointerId);if(i.pointerType==="touch"&&!e)return;let t=e?i.clientX-e.clientX:0,n=e?i.clientY-e.clientY:0;if(e&&$i.set(i.pointerId,i),$i.size>=2){let[s,r]=[...$i.values()],a=Math.hypot(s.clientX-r.clientX,s.clientY-r.clientY);na&&(rr(Ei+(a-na)*.0022),oa=!0),na=a;return}bd(i,t,n)});var Td=i=>{$i.delete(i.pointerId),na=0,ji.style.cursor=""};ji.addEventListener("pointerup",Td);ji.addEventListener("pointercancel",Td);ji.addEventListener("contextmenu",i=>i.preventDefault());addEventListener("wheel",i=>{!De.held||Dn||(Mn=!1,oa=!0,rr(Ei+yn(i.deltaY,-120,120)*42e-5))},{passive:!0});var ei=new Set;addEventListener("keydown",i=>{xt("#about").open||!document.body.classList.contains("in")||i.target.closest?.("button,input")||(Kt.init(),ei.add(i.code),i.code==="Space"&&!i.repeat&&(i.preventDefault(),wd()),i.code==="KeyT"&&De.held==="dancer"&&(De.turn=De.turn?0:Math.PI))});addEventListener("keyup",i=>ei.delete(i.code));var wd=()=>{if(De.step==="walk")return la();Mn=!0};xt("#skip").onclick=()=>{Kt.init(),wd()};function z_(i){if(!ei.size)return;let e=(ei.has("ArrowRight")||ei.has("KeyD")?1:0)-(ei.has("ArrowLeft")||ei.has("KeyA")?1:0),t=(ei.has("ArrowUp")||ei.has("KeyW")?1:0)-(ei.has("ArrowDown")||ei.has("KeyS")?1:0);!e&&!t||(Mn=!1,De.step==="moon"?(tt.lamp||=ni.lampPos.clone(),tt.lamp.x+=e*i*.4):De.step==="lamp"?(tt.taper||=ni.taperPos.clone(),tt.taper.add(nt(e*i*.5,t*i*.5,0)),tt.taper.z=.92):De.step==="arm"?(tt.arm||=sn.dancer.palm,tt.arm.add(nt(e*i*.8,t*i*.8,0))):De.held&&(oa=!0,Sn.x=yn(Sn.x+e*i*.7,-1.35,1.35),rr(Ei-t*i*.3)))}var vs=-1;function la(){De.step==="walk"&&(wt.toFront(),Kt.play("whoosh"),Dn?(gl=1,nr="front"):vs=0)}xt("#act").onclick=()=>{Kt.init(),De.step==="end"?Ad():la()};var Ad=()=>{let i=It.xr.getSession();i?i.end().then(()=>location.reload()):location.reload()};xt("#go").onclick=()=>{Kt.init(),document.body.classList.add("in"),wt.begin()};xt("#snd").onclick=()=>{Kt.init();let i=Kt.toggle();xt("#snd").textContent=i?"Sound on":"Sound off",xt("#snd").setAttribute("aria-pressed",i)};xt("#info").onclick=()=>xt("#about").showModal();xt("#about").onclick=i=>{(i.target.id==="about"||i.target.dataset.x!==void 0)&&xt("#about").close()};var ra=new ft(new Vt(.25,12,8),new Oi({color:66307,transparent:!0,opacity:0,side:Ht,depthTest:!1}));ra.renderOrder=99;ra.visible=!1;mt.add(ra);var ys=0,gl=0,nr=null,bn=[0,1].map(i=>{let e=It.xr.getController(i),t=It.xr.getControllerGrip(i),n=It.xr.getHand(i);ti.add(e,t,n);let s=new ft(ni.handGeo,ni.mat);s.visible=!1,t.add(s);let r=new os(new Vt(1,10,8),new Oi({color:6041111}),26);r.frustumCulled=!1,r.visible=!1,n.add(r);let a=new Tr(new Lt().setFromPoints([nt(),nt(0,0,-1)]),new Hs({color:16767120,transparent:!0,opacity:.55}));a.visible=!1,e.add(a);let o={i,ray:e,grip:t,hand:n,pad:s,J:r,line:a,src:null,down:!1,body:!1,arm:null,lampOff:null,p:nt(),q:new Gt,joints:[]};e.addEventListener("connected",u=>{o.src=u.data,s.geometry=u.data.handedness==="left"?ni.handGeoL:ni.handGeo,s.visible=!u.data.hand}),e.addEventListener("disconnected",()=>{o.src=null,o.down=o.body=!1,o.arm=o.lampOff=null,s.visible=r.visible=a.visible=!1});let c=()=>{Kt.init(),o.src&&(o.down=!0,k_(o))},l=()=>{o.down=!1,o.arm=null,o.lampOff=null};return e.addEventListener("selectstart",c),e.addEventListener("selectend",l),e.addEventListener("squeezestart",()=>{o.down||c()}),e.addEventListener("squeezeend",l),o}),ir=(i,e=.5,t=35)=>i?.src?.gamepad?.hapticActuators?.[0]?.pulse?.(e,t);function k_(i){if(Mn=!1,De.step==="walk"||De.step==="end"){nn.visible&&Pd(i)&&(ir(i),De.step==="end"?Ad():la());return}if(De.step==="moon"){i.lampOff=ni.lampPos.clone().sub(i.p),bn.forEach(e=>{e!==i&&(e.lampOff=null)}),ir(i,.4),Kt.play("tick");return}if(De.held){let e=bn.find(t=>t.body);if(!e)i.body=!0,i.z0=G_(),i.off=sn[De.held].p.clone().sub(Cd(i)),i.pit=Ed(i),i.bias=0,ir(i,.5),Kt.play("tick");else if(e!==i){let t=De.held==="dancer"?sn.dancer.palm:sn.deer.p.clone().add(nt(-.1,.2,0));i.arm=t.sub(i.p),ir(i,.4),Kt.play("tick")}}}var G_=()=>mt.getWorldPosition(nt()).z,_l=(i,e,t,n)=>nt(e,t,n).applyQuaternion(i.q),Ed=i=>Math.asin(yn(_l(i,0,0,-1).y,-1,1)),Cd=i=>{let e=i.p.z-i.z0;return nt(sr+(i.p.x-sr)*1.2,i.p.y+(De.held==="deer"?.16:.27),.34+(e+.38)*1.45)},sr=.12,Ml=document.createElement("canvas");Ml.width=640;Ml.height=160;var Qc=new Bi(Ml);Qc.colorSpace=_n;var eh=aa.clone();eh.map=Qc;eh.onBeforeCompile=aa.onBeforeCompile;var nn=new ft(new Pt(.52,.13),eh);nn.renderOrder=23;nn.visible=!1;wt.scene.add(nn);function Rd(i){let e=i==="walk"||i==="end";if(nn.visible=e&&Dn,!e)return;let t=Ml.getContext("2d");t.clearRect(0,0,640,160),yd(t,2,2,636,156),t.fillStyle="#f7c04a",t.font="50px Head",t.textAlign="center",t.fillText(i==="end"?jr.again:jr.walk,320,96),t.textAlign="left",Qc.needsUpdate=!0}var Pd=i=>{nn.updateMatrixWorld();let e=i.ray.getWorldPosition(nt()),t=nt(0,0,-1).applyQuaternion(i.ray.getWorldQuaternion(new Gt));return xl.set(e,t),xl.intersectObject(nn)[0]||(i.p.distanceTo(nn.position)<.2?{distance:.1}:null)};function _d(i){let e=mt.position;i==="front"?(ti.rotation.y=Math.PI,ti.position.set(.15+e.x,vn,-2.45+e.z),Nn.position.set(.15,0,0)):(ti.rotation.y=0,ti.position.set(sr-e.x,0,1.36-e.z))}var Id=xt("#vr");navigator.xr?.isSessionSupported("immersive-vr").then(i=>{i&&(Id.hidden=!1,xt("#novr").hidden=!0)}).catch(()=>{});Id.onclick=async()=>{Kt.init();let i=await navigator.xr.requestSession("immersive-vr",{optionalFeatures:["local-floor","hand-tracking"]});It.xr.setReferenceSpaceType("local-floor"),await It.xr.setSession(i),Dn=!0,i.supportedFrameRates?.includes?.(72)&&i.updateTargetFrameRate?.(72).catch(()=>{}),document.body.classList.add("in","vr"),mt.position.set(0,0,0),mt.quaternion.identity(),Jc=0,Nn.visible=!0,Rd(De.step),De.step==="intro"?setTimeout(()=>wt.begin(),2600):Sd(Md),i.addEventListener("end",()=>{Dn=!1,document.body.classList.remove("vr"),Nn.visible=nn.visible=!1,ti.position.set(0,0,0),ti.rotation.set(0,0,0),jc()})};var Jc=0,ea=nt(.4,1.55,3.1),pl=nt(0,1.55,0),V_=new Cr([nt(.62,1.62,3),nt(2,1.75,3.7),nt(3.7,1.7,2.9),nt(4.1,1.6,.7),nt(3.3,1.55,-2.6),nt(0,1.5,-4.6)]);function H_(i){if(window.__cam){let e=window.__cam;mt.position.set(e[0],e[1],e[2]),mt.lookAt(e[3],e[4],e[5]),mt.fov=e[6]||50,mt.updateProjectionMatrix()}else{let e=innerWidth<innerHeight*.9,t=1-Math.exp(-i*2.2),n,s,r,a=nt(Math.sin(ia*.23)*.05,Math.sin(ia*.31)*.02,0);if(De.front){if(vs>=0&&vs<1){vs=Math.min(1,vs+i/5.2);let o=vd(0,1,vs),c=V_.getPoint(o);ea.copy(c),pl.set(0,1.45,.3*(1-o)),e&&(ea.z+=o*-.5),vs>=1&&wt.replay()}else s=nt(0,1.5,e?-5:-4.6).add(a),r=nt(0,e?1.2:1.24,0),ea.lerp(s,t),pl.lerp(r,t);n=e?58:46}else{let o=De.held?wt.cast(sn[De.held].p):De.step==="moon"?De.moon:nt(0,1.5,0),c=De.step==="moon",l=e?c?(o.x+ni.lampPos.x)*.45:yn(o.x*.8,-.75,.75):0;s=De.step==="intro"?nt(e?0:.25,1.55,e?4.7:3.05):nt(e?l*.7+.28:.6,1.62,e?c?4.1:3.5:2.86),s.add(a),r=nt(e?l:.02,e?De.step==="intro"?1.35:1.32:De.step==="intro"?1.36:1.3,0),ea.lerp(s,t),pl.lerp(r,t),n=e?60:52}mt.position.copy(ea),mt.lookAt(pl),Math.abs(mt.fov-n)>.02&&(mt.fov+=(n-mt.fov)*Math.min(1,t*1.5),mt.updateProjectionMatrix())}if(un.visible=sa,sa){let e=innerWidth<innerHeight*.9,t=.5,n=Math.tan(mt.fov*Math.PI/360)*t,s=n*mt.aspect,r=e?s*1.06:Math.min(s*.52,.235),a=r/.65,o=14/innerHeight*2*n;un.scale.setScalar(a),mt.updateMatrixWorld(),un.material.depthTest=!1;let c=(e?92:62)/innerHeight*2*n;un.position.set(s-r/2-o,n-c-un.userData.h*a/2,-t).applyMatrix4(mt.matrixWorld),un.quaternion.copy(mt.quaternion);let l=innerHeight/(2*n);xt("#aud").style.width=r*l+"px",xt("#aud").style.right="14px",xt("#aud").style.top=(e?66:36)+"px"}if(!Mn&&De.held&&(tt.body=wt.ray(Sn.x,Sn.y,Ei),tt.roll=yn(-sn[De.held].v.x*.16,-.3,.3),tt.pitch=0,tt.yaw=yn(sn[De.held].v.x*.3,-.5,.5),tt.hand=null,tt.hand2=null),Mn){if(wt.auto(ia),De.held){let e=wt.cast(sn[De.held].p);Sn.set(e.x,e.y),rr(sn[De.held].p.z)}tt.roll=tt.yaw=0}}function W_(i){Jc<3&&mt.position.y!==0&&++Jc===3&&_d("back"),(gl||ys>0)&&(ys=yn(ys+(gl?1:-1)*i*1.5),ra.visible=ys>0,ra.material.opacity=ys,ys>=1&&nr&&(_d(nr),nr=null,gl=0,setTimeout(()=>wt.replay(),900))),ti.updateMatrixWorld();for(let l of bn){if(!l.src)continue;if(l.grip.getWorldPosition(l.p),l.ray.getWorldQuaternion(l.q),l.joints.length=0,l.src.hand){let h=Object.values(l.hand.joints||{});l.J.visible=h.length>0;let d=new at;if(h.slice(0,25).forEach(f=>l.joints.push(f.getWorldPosition(nt()))),h.length>24){Ld.forEach(([p,_],m)=>{let g=h[p].position,v=h[_].position,E=((h[p].jointRadius||.009)+(h[_].jointRadius||.009))*.5,y=v.clone().sub(g),A=y.length();A<1e-5||l.J.setMatrixAt(m,d.compose(g.clone().add(v).multiplyScalar(.5),new Gt().setFromUnitVectors(nt(0,0,1),y.divideScalar(A)),nt(E,E,A*.5+E*.8)))});let f=h[0].position.clone().lerp(h[11].position,.55);l.J.setMatrixAt(24,d.compose(f,h[11].quaternion,nt(.036,.014,.042))),l.J.setMatrixAt(25,d.compose(h[0].position,h[0].quaternion,nt(.026,.019,.034)))}l.J.instanceMatrix.needsUpdate=!0,h.length&&l.p.copy(l.joints[0]).lerp(l.joints[9]||l.joints[0],.6)}l.pad.visible=!l.src.hand&&l.p.distanceTo(mt.getWorldPosition(Nd))>.2;let u=nn.visible&&Pd(l);l.line.visible=!!u||De.step==="moon"&&!l.down,l.line.scale.z=u?u.distance:.5}let e=bn.find(l=>l.src?.handedness==="right")||bn.find(l=>l.src);if((De.step==="lamp"||De.step==="intro")&&e&&!Mn){let l=_l(e,0,.62,-.78);ni.taper.quaternion.setFromUnitVectors(nt(0,1,0),l),tt.taper=e.p.clone().addScaledVector(l,.27)}tt.hand=tt.hand2=tt.arm=null;let t=bn.find(l=>l.body&&l.src);if(De.held&&t){let l=t.src.gamepad?.axes;l&&Math.abs(l[3]||0)>.2&&(t.bias=yn(t.bias+l[3]*i*.35,-.5,.5)),t.off.multiplyScalar(Math.exp(-i*3));let u=Cd(t).add(t.off);u.z+=t.bias,tt.body=u;let h=_l(t,1,0,0),d=_l(t,0,0,-1);tt.roll=Math.atan2(h.y,Math.hypot(h.x,h.z))*.9,tt.yaw=yn(Math.atan2(-d.x,-d.z)*.7,-1,1),tt.pitch=yn((Ed(t)-t.pit)*.5,-.5,.5),tt.hand=t.p.clone()}else De.held&&!Mn&&(tt.body=null,tt.roll=tt.yaw=tt.pitch=0);let n=bn.find(l=>l.arm&&l.src);n&&De.held&&(tt.arm=n.p.clone().add(n.arm),tt.hand2=n.p.clone());let s=bn.find(l=>l.lampOff);De.step==="moon"&&s&&(tt.lamp=s.p.clone().add(s.lampOff)),Mn&&wt.auto(ia),ta+=i;let r=1-Math.exp(-i*5),a=vd(4.2,5.4,ta),o=De.front&&!nr?nt(.15,.3,-.42):nt(sr,1.08,.58).lerp(nt(sr,.66,.44),a);Nn.position.distanceTo(o)>1.2&&Nn.position.copy(o),Nn.position.lerp(o,r);let c=mt.getWorldPosition(nt());Nn.lookAt(c),Nn.scale.setScalar(De.front&&!nr?1.75:1),Ms.visible=["lamp","far","near","arm","big","moon","home"].includes(De.step),Ms.material.uniforms.k.value+=(De.goal-Ms.material.uniforms.k.value)*r,aa.opacity=De.step==="replay"&&ta>6?Math.max(0,1-(ta-6)):1,un.visible=sa&&!De.front,un.visible&&(un.material.depthTest=!0,un.scale.setScalar(1),un.position.set(1.02,1.45,.66),un.lookAt(c)),nn.visible=De.step==="walk"||De.step==="end",nn.visible&&(De.front?nn.position.set(-.95,.3,-.55):nn.position.set(sr,1.36,.6),nn.scale.setScalar(De.front?1.6:1),nn.lookAt(c))}var Ld=[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[8,9],[0,10],[10,11],[11,12],[12,13],[13,14],[0,15],[15,16],[16,17],[17,18],[18,19],[0,20],[20,21],[21,22],[22,23],[23,24]],X_=(i,e)=>{if(Dn){for(let t of bn)if(!(!t.src||t.p.z>e.z-.12||t.p.z<0))if(t.joints.length===25)for(let[n,s]of Ld)t.joints[n].z<e.z-.1&&t.joints[s].z<e.z-.1&&i.stick(t.joints[n],t.joints[s],.017,e,0);else{i.blob(t.p,.036,e);let n=t.p.clone().add(nt(0,-.16,.14));n.z<e.z-.1&&i.stick(t.p,n,.038,e,0)}}},Nd=nt(),xd=0,ia=0,ml=0,Dd=[];function q_(i){let e=i/1e3,t=yn(e-xd,.001,.05);xd=e,ia+=t,Dn=It.xr.isPresenting,Dn?W_(t):(z_(t),H_(t)),wt.view.visible=!(De.front&&mt.getWorldPosition(Nd).z<-.6),wt.update(t),Kt.tick(t,De,sn),wt.draw(X_),It.render(wt.scene,mt),De.step==="walk"&&De.t>25&&la();let n=xt("#goal i");!Dn&&n&&(n.style.width=(De.goal*100).toFixed(0)+"%"),window.__ft&&Dd.push(i),Dn||(t>.034?++ml>90&&(ml=0,It.setPixelRatio(Math.max(.6,It.getPixelRatio()*.85))):ml=Math.max(0,ml-.5))}It.setAnimationLoop(q_);document.body.classList.add("ready");window.__w={W:wt,S:De,P:sn,st:ni,rd:It,cam:mt,rig:ti,hands:bn,btn:nn,board:Nn,aud:un,snd:Kt,FT:Dd,front:la,get Q(){return Sn},get zed(){return Ei},get vr(){return Dn},get fade(){return ys}};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
